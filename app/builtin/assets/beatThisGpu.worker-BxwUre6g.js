//#region src/services/analysis/beatThisWgsl/kernels.ts
/** Exact GELU through erf, Abramowitz & Stegun 7.1.26 (|error| < 1.5e-7) - the form ORT's own WGSL uses. */
const GELU$1 = `
fn erf_f32(v: f32) -> f32 {
  let a = abs(v);
  let x = 1.0 / (1.0 + 0.3275911 * a);
  let y = 1.0 - ((((1.061405429 * x - 1.453152027) * x + 1.421413741) * x - 0.284496736) * x + 0.254829592) * x * exp(-a * a);
  return select(-y, y, v >= 0.0);
}
fn gelu(v: f32) -> f32 { return 0.5 * v * (1.0 + erf_f32(v * 0.7071067811865476)); }
`;
/** Eval-mode BatchNorm1d over the 128 mel bins, written as the [F=128, T, C=1] input of the stem conv. */
const STEM_BN = `
struct P { frames: u32, bins: u32 }
@group(0) @binding(0) var<storage, read> mel: array<f32>;      // [T, bins]
@group(0) @binding(1) var<storage, read> scale: array<f32>;
@group(0) @binding(2) var<storage, read> shift: array<f32>;
@group(0) @binding(3) var<storage, read_write> out: array<f32>; // [bins, T]
@group(0) @binding(4) var<uniform> p: P;
@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  let i = id.x;
  if (i >= p.frames * p.bins) { return; }
  let f = i / p.frames;
  let t = i % p.frames;
  out[i] = mel[t * p.bins + f] * scale[f] + shift[f];
}
`;
/**
* Conv2d with kernel (kf, 3), stride (kf, 1), padding (0, 1), BatchNorm folded into the weights, then
* GELU. [Fin, T, Cin] -> [Fin / kf, T, Cout], computed as an implicit GEMM: rows are output tokens
* (fo, t), K runs over (df, dt, ci) and the A tile is gathered straight from the input (zero where
* the time tap falls off either end), so no im2col buffer exists. Same 64x64 tiling as MATMUL.
*/
const CONV_GELU = `
${GELU$1}
struct P { fout: u32, frames: u32, cin: u32, cout: u32, kf: u32 }
@group(0) @binding(0) var<storage, read> x: array<f32>;
@group(0) @binding(1) var<storage, read> w: array<f32>;   // [kf, 3, cin, cout] = [K, cout]
@group(0) @binding(2) var<storage, read> b: array<f32>;
@group(0) @binding(3) var<storage, read_write> y: array<f32>;
@group(0) @binding(4) var<uniform> p: P;
var<workgroup> as_: array<f32, 1024>; // [64 rows][16 k]
var<workgroup> bs_: array<f32, 1024>; // [16 k][64 cols]

fn gather(row: u32, k: u32) -> f32 {
  let ci = k % p.cin;
  let tap = k / p.cin;
  let dt = tap % 3u;
  let df = tap / 3u;
  let t = row % p.frames;
  let fo = row / p.frames;
  let ti = i32(t) + i32(dt) - 1;
  if (ti < 0 || ti >= i32(p.frames)) { return 0.0; }
  return x[((fo * p.kf + df) * p.frames + u32(ti)) * p.cin + ci];
}

@compute @workgroup_size(16, 16)
fn main(@builtin(workgroup_id) wg: vec3u, @builtin(local_invocation_id) l: vec3u, @builtin(local_invocation_index) li: u32) {
  let m = p.fout * p.frames;
  let kTotal = p.kf * 3u * p.cin;
  let row0 = wg.y * 64u;
  let col0 = wg.x * 64u;
  var acc: array<array<f32, 4>, 4>;
  for (var k0 = 0u; k0 < kTotal; k0 += 16u) {
    for (var i = 0u; i < 4u; i++) {
      let idx = li + i * 256u;
      let ar = row0 + idx / 16u;
      let ak = k0 + idx % 16u;
      var av = 0.0;
      if (ar < m && ak < kTotal) { av = gather(ar, ak); }
      as_[idx] = av;
      let bk = k0 + idx / 64u;
      let bc = col0 + idx % 64u;
      var bv = 0.0;
      if (bk < kTotal && bc < p.cout) { bv = w[bk * p.cout + bc]; }
      bs_[idx] = bv;
    }
    workgroupBarrier();
    for (var kk = 0u; kk < 16u; kk++) {
      var a: array<f32, 4>;
      var bb: array<f32, 4>;
      for (var i = 0u; i < 4u; i++) { a[i] = as_[(l.y * 4u + i) * 16u + kk]; }
      for (var j = 0u; j < 4u; j++) { bb[j] = bs_[kk * 64u + l.x * 4u + j]; }
      for (var i = 0u; i < 4u; i++) {
        for (var j = 0u; j < 4u; j++) { acc[i][j] += a[i] * bb[j]; }
      }
    }
    workgroupBarrier();
  }
  for (var i = 0u; i < 4u; i++) {
    let r = row0 + l.y * 4u + i;
    if (r >= m) { continue; }
    for (var j = 0u; j < 4u; j++) {
      let c = col0 + l.x * 4u + j;
      if (c >= p.cout) { continue; }
      y[r * p.cout + c] = gelu(acc[i][j] + b[c]);
    }
  }
}
`;
/**
* Y[M, N] = X[M, K] . W[K, N] + bias, with optional fused steps picked by `flags`:
* - NORM: RMSNorm of each X row folded in. The gamma is already in W's rows (export_weights.py),
*   so the row only needs scaling by 1/max(||x||, 1e-12); the sum of squares is gathered from the
*   A elements this workgroup loads anyway, so the normalised input is never written out.
* - ROPE: interleaved rotary embedding on the q and k columns (the first 2 * dmodel), applied after
*   the bias. An invocation's four adjacent columns hold two whole (even, odd) pairs. The row's
*   position along the attended axis is (row / posDiv) % posMod; cos/sin come from a CPU-built
*   table with torch's f32 angle (position * freq), so large positions round alike.
* - GELU, then RESIDUAL: add into Y (the residual stream, updated in place).
* 64x64 output tile per workgroup, 4x4 per invocation, K in steps of 16 through workgroup memory.
* The A tile is stored transposed so an invocation's four rows are one vec4 read, and its four
* columns of B another: two workgroup-memory reads per 16 FMAs.
* W rows are padded to `wStride` (a multiple of 4) columns at export, so each column quad of B is
* one aligned load: a vec4f from the f32 export (MATMUL), two packed u32 from the --f16 export
* (MATMUL_F16W, unpacked to f32; the arithmetic is the same).
*
* The shader-f16 variants (--f16 export) keep both tiles in workgroup memory as f16, which halves
* the tile traffic. MATMUL_F16 converts them back and does the FMAs in f32 (M4 Pro: 53.3 -> 49.1 ms
* per chunk with the attention unchanged, logits ~80 dB against f32). MATMUL_F16_MATH multiplies in
* f16 too, summing each 16-deep K step in f16 and that partial into the f32 accumulator (47.1 ms,
* ~75 dB) - only worth it where f16 math has twice the f32 rate, which Apple GPUs do not. X stays
* f32 in memory and its sum of squares is taken in f32 before rounding. With NORM the A elements
* are the raw residual stream (|x| up to ~200 times |w| up to ~9), so they are scaled by 1/64
* (exact) on the way to f16 and the row scale takes the 64 back.
*/
const matmulSource = (weights, mode = "f32") => {
	const f16 = mode !== "f32";
	return `
${f16 ? "enable f16;" : ""}
${GELU$1}
struct P { m: u32, n: u32, k: u32, flags: u32, posDiv: u32, posMod: u32, dmodel: u32, wStride: u32 }
@group(0) @binding(0) var<storage, read> x: array<f32>;
${weights}
@group(0) @binding(2) var<storage, read> bias: array<f32>;
@group(0) @binding(3) var<storage, read_write> y: array<f32>;
@group(0) @binding(4) var<storage, read> table: array<f32>; // [pos][16][cos, sin]
@group(0) @binding(5) var<uniform> p: P;
${f16 ? `var<workgroup> as_: array<vec4h, 256>; // [16 k][16 row quads]
var<workgroup> bs_: array<vec4h, 256>; // [16 k][16 col quads]
var<workgroup> sums_: array<vec4f, 256>; // per-loader row sums of squares
const A_SCALE = 64.0;` : `var<workgroup> as_: array<vec4f, 256>; // [16 k][16 row quads]; afterwards the per-loader row sums of squares
var<workgroup> bs_: array<vec4f, 256>; // [16 k][16 col quads]`}
@compute @workgroup_size(16, 16)
fn main(@builtin(workgroup_id) wg: vec3u, @builtin(local_invocation_id) l: vec3u, @builtin(local_invocation_index) li: u32) {
  let row0 = wg.y * 64u;
  let col0 = wg.x * 64u;
  var acc: array<vec4f, 4>; // acc[j] = rows 4*l.y..+3 of column 4*l.x + j
  // Loader roles: A - invocation li reads k = li % 16 of row quad li / 16; B - k = li / 16, col quad li % 16.
  let aK = li % 16u;
  let aQuad = li / 16u;
  let bK = li / 16u;
  let bQuad = li % 16u;
  var squares = vec4f(0.0);
  for (var k0 = 0u; k0 < p.k; k0 += 16u) {
    var av = vec4f(0.0);
    let ak = k0 + aK;
    if (ak < p.k) {
      for (var r = 0u; r < 4u; r++) {
        let row = row0 + aQuad * 4u + r;
        if (row < p.m) { av[r] = x[row * p.k + ak]; }
      }
    }
    squares = fma(av, av, squares);
    as_[aK * 16u + aQuad] = ${f16 ? "vec4h(select(av, av / A_SCALE, (p.flags & 4u) != 0u))" : "av"};
    var bv = ${f16 ? "vec4h" : "vec4f"}(0.0);
    let bk = k0 + bK;
    let bc = col0 + bQuad * 4u;
    if (bk < p.k && bc < p.n) { bv = weightQuad((bk * p.wStride + bc) / 4u); }
    bs_[bK * 16u + bQuad] = bv;
    workgroupBarrier();
${f16 ? `${mode === "math" ? "    var part: array<vec4h, 4>;\n" : ""}    for (var kk = 0u; kk < 16u; kk++) {
      let a = as_[kk * 16u + l.y];
      let b = bs_[kk * 16u + l.x];
${mode === "math" ? `      part[0] = fma(a, vec4h(b.x), part[0]);
      part[1] = fma(a, vec4h(b.y), part[1]);
      part[2] = fma(a, vec4h(b.z), part[2]);
      part[3] = fma(a, vec4h(b.w), part[3]);
    }
    for (var j = 0u; j < 4u; j++) { acc[j] += vec4f(part[j]); }` : `      let af = vec4f(a);
      let bf = vec4f(b);
      acc[0] = fma(af, vec4f(bf.x), acc[0]);
      acc[1] = fma(af, vec4f(bf.y), acc[1]);
      acc[2] = fma(af, vec4f(bf.z), acc[2]);
      acc[3] = fma(af, vec4f(bf.w), acc[3]);
    }`}` : `    for (var kk = 0u; kk < 16u; kk++) {
      let a = as_[kk * 16u + l.y];
      let b = bs_[kk * 16u + l.x];
      acc[0] = fma(a, vec4f(b.x), acc[0]);
      acc[1] = fma(a, vec4f(b.y), acc[1]);
      acc[2] = fma(a, vec4f(b.z), acc[2]);
      acc[3] = fma(a, vec4f(b.w), acc[3]);
    }`}
    workgroupBarrier();
  }
  // The 16 loaders of row quad q are invocations 16q..16q+15; their partial sums meet in ${f16 ? "sums_" : "as_"}.
  ${f16 ? "sums_" : "as_"}[li] = squares;
  workgroupBarrier();
  var rowScale = vec4f(1.0);
  if ((p.flags & 4u) != 0u) {
    var total = vec4f(0.0);
    for (var t = 0u; t < 16u; t++) { total += ${f16 ? "sums_" : "as_"}[l.y * 16u + t]; }
    rowScale = ${f16 ? "A_SCALE" : "1.0"} / max(sqrt(total), vec4f(1e-12));
  }
  for (var i = 0u; i < 4u; i++) {
    let r = row0 + l.y * 4u + i;
    if (r >= p.m) { continue; }
    var v: array<f32, 4>;
    for (var j = 0u; j < 4u; j++) {
      let c = min(col0 + l.x * 4u + j, p.n - 1u);
      v[j] = acc[j][i] * rowScale[i] + bias[c];
    }
    let c0 = col0 + l.x * 4u;
    if ((p.flags & 8u) != 0u && c0 < 2u * p.dmodel) {
      let pos = (r / p.posDiv) % p.posMod;
      for (var pair = 0u; pair < 2u; pair++) {
        let t = (pos * 16u + ((c0 + 2u * pair) % 32u) / 2u) * 2u;
        let cs = table[t];
        let sn = table[t + 1u];
        let x0 = v[2u * pair];
        let x1 = v[2u * pair + 1u];
        v[2u * pair] = x0 * cs - x1 * sn;
        v[2u * pair + 1u] = x1 * cs + x0 * sn;
      }
    }
    for (var j = 0u; j < 4u; j++) {
      let c = c0 + j;
      if (c >= p.n) { continue; }
      var res = v[j];
      let o = r * p.n + c;
      if ((p.flags & 1u) != 0u) { res = gelu(res); }
      if ((p.flags & 2u) != 0u) { res += y[o]; }
      y[o] = res;
    }
  }
}
`;
};
const MATMUL = matmulSource(`
@group(0) @binding(1) var<storage, read> w: array<vec4f>;
fn weightQuad(i: u32) -> vec4f { return w[i]; }`);
const MATMUL_F16W = matmulSource(`
@group(0) @binding(1) var<storage, read> w: array<vec2u>; // four fp16 columns per element
fn weightQuad(i: u32) -> vec4f { let q = w[i]; return vec4f(unpack2x16float(q.x), unpack2x16float(q.y)); }`);
const F16_WEIGHTS = `
@group(0) @binding(1) var<storage, read> w: array<vec4h>;
fn weightQuad(i: u32) -> vec4h { return w[i]; }`;
const MATMUL_F16 = matmulSource(F16_WEIGHTS, "storage");
const MATMUL_F16_MATH = matmulSource(F16_WEIGHTS, "math");
/**
* Gated multi-head attention, head dim 32, FlashAttention-style: keys and values stream through
* workgroup memory in tiles of 32, and each tile is handled as a block - all 32 scores first, one
* max, one rescale of the running sum and accumulator, then the 32 weighted values - so the
* 1500x1500 score matrix is never stored and the exp/rescale cost is per tile, not per key.
* One invocation per query, 64 queries of one (batch, head) per workgroup, vec4 throughout the
* inner loops. Query row = batch * batchStride + index * seqStride.
*
* ATTENTION_F16 keeps the K and V tiles in workgroup memory as f16; scores, softmax and the P.V
* sums stay f32, since one head of the last layer magnifies score errors ~25 dB on frames next to a
* beat (M4 Pro: 23.1 -> 18.7 ms, logits ~79 dB against f32 with MATMUL_F16). ATTENTION_F16_MATH
* also does P.V in f16, each tile's 32 terms summed in f16 then added to the f32 accumulator
* (18.0 ms, ~77 dB). K in f16 with V in f32 is slower than all-f32: the conversions cost more than
* the halved tile saves.
*/
const attentionSource = (f16) => `
${f16 ? "enable f16;" : ""}
struct P { n: u32, heads: u32, width: u32, dmodel: u32, seqStride: u32, batchStride: u32 }
@group(0) @binding(0) var<storage, read> qkv: array<f32>;
@group(0) @binding(1) var<storage, read_write> o: array<f32>; // [rows, dmodel]
@group(0) @binding(2) var<uniform> p: P;
const TILE = 32u;
var<workgroup> ks: array<${f16?.k ? "vec4h" : "vec4f"}, 256>; // [TILE keys][8 x vec4]
var<workgroup> vs: array<${f16 ? "vec4h" : "vec4f"}, 256>;
@compute @workgroup_size(64)
fn main(@builtin(workgroup_id) wg: vec3u, @builtin(local_invocation_id) l: vec3u) {
  let b = wg.z;
  let h = wg.y;
  let qi = wg.x * 64u + l.x;
  let valid = qi < p.n;
  let qrow = b * p.batchStride + min(qi, p.n - 1u) * p.seqStride;
  var q: array<vec4f, 8>;
  var acc: array<vec4f, 8>;
  let qBase = qrow * p.width + h * 32u;
  for (var d = 0u; d < 8u; d++) {
    q[d] = vec4f(qkv[qBase + 4u * d], qkv[qBase + 4u * d + 1u], qkv[qBase + 4u * d + 2u], qkv[qBase + 4u * d + 3u]) * 0.17677669529663687;
    acc[d] = vec4f(0.0);
  }
  var m = -3.0e38;
  var sum = 0.0;
  for (var k0 = 0u; k0 < p.n; k0 += TILE) {
    // 32 keys x 8 vec4 = 256 vec4 each for K and V, four per invocation.
    for (var i = 0u; i < 4u; i++) {
      let idx = l.x + i * 64u;
      let kj = k0 + idx / 8u;
      var kv = vec4f(0.0);
      var vv = vec4f(0.0);
      if (kj < p.n) {
        let base = (b * p.batchStride + kj * p.seqStride) * p.width + h * 32u + (idx % 8u) * 4u;
        let kb = base + p.dmodel;
        let vb = base + 2u * p.dmodel;
        kv = vec4f(qkv[kb], qkv[kb + 1u], qkv[kb + 2u], qkv[kb + 3u]);
        vv = vec4f(qkv[vb], qkv[vb + 1u], qkv[vb + 2u], qkv[vb + 3u]);
      }
      ks[idx] = ${f16?.k ? "vec4h(kv)" : "kv"};
      vs[idx] = ${f16 ? "vec4h(vv)" : "vv"};
    }
    workgroupBarrier();
    // Constant trip counts so the compiler unrolls and keeps s[] in registers; keys past the end
    // of the sequence get a score of -3e38, whose exp is exactly 0.
    var s: array<f32, 32>;
    var tileMax = -3.0e38;
    for (var j = 0u; j < TILE; j++) {
      var dotv = vec4f(0.0);
      for (var d = 0u; d < 8u; d++) { dotv = fma(q[d], ${f16?.k ? "vec4f(ks[j * 8u + d])" : "ks[j * 8u + d]"}, dotv); }
      s[j] = select(-3.0e38, dotv.x + dotv.y + dotv.z + dotv.w, k0 + j < p.n);
      tileMax = max(tileMax, s[j]);
    }
    let mNew = max(m, tileMax);
    let r = exp(m - mNew);
    sum *= r;
    for (var d = 0u; d < 8u; d++) { acc[d] *= r; }
    m = mNew;
${f16?.pv ? `    var part: array<vec4h, 8>;
    for (var j = 0u; j < TILE; j++) {
      let e = exp(s[j] - m);
      sum += e;
      let eh = vec4h(f16(e));
      for (var d = 0u; d < 8u; d++) { part[d] = fma(eh, vs[j * 8u + d], part[d]); }
    }
    for (var d = 0u; d < 8u; d++) { acc[d] += vec4f(part[d]); }` : `    for (var j = 0u; j < TILE; j++) {
      let e = exp(s[j] - m);
      sum += e;
      for (var d = 0u; d < 8u; d++) { acc[d] = fma(vec4f(e), ${f16 ? "vec4f(vs[j * 8u + d])" : "vs[j * 8u + d]"}, acc[d]); }
    }`}
    workgroupBarrier();
  }
  if (!valid) { return; }
  let gate = 1.0 / (1.0 + exp(-qkv[qrow * p.width + 3u * p.dmodel + h]));
  let scale = gate / sum;
  let oBase = qrow * p.dmodel + h * 32u;
  for (var d = 0u; d < 8u; d++) {
    let v = acc[d] * scale;
    o[oBase + 4u * d] = v.x;
    o[oBase + 4u * d + 1u] = v.y;
    o[oBase + 4u * d + 2u] = v.z;
    o[oBase + 4u * d + 3u] = v.w;
  }
}
`;
const ATTENTION = attentionSource(null);
const ATTENTION_F16 = attentionSource({
	k: true,
	pv: false
});
const ATTENTION_F16_MATH = attentionSource({
	k: true,
	pv: true
});
/** [F, T, C] -> [T, F * C]: the frontend's final flatten, in the (f c) order the exported linear expects. */
const FLATTEN = `
struct P { freqs: u32, frames: u32, channels: u32 }
@group(0) @binding(0) var<storage, read> x: array<f32>;
@group(0) @binding(1) var<storage, read_write> y: array<f32>;
@group(0) @binding(2) var<uniform> p: P;
@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  let i = id.x;
  if (i >= p.freqs * p.frames * p.channels) { return; }
  let c = i % p.channels;
  let t = (i / p.channels) % p.frames;
  let f = i / (p.channels * p.frames);
  y[(t * p.freqs + f) * p.channels + c] = x[i];
}
`;
/** SumHead: [T, 2] logits -> beat = l0 + l1, downbeat = l1, written as [2, T]. */
const SUM_HEAD = `
struct P { frames: u32 }
@group(0) @binding(0) var<storage, read> l: array<f32>;
@group(0) @binding(1) var<storage, read_write> out: array<f32>;
@group(0) @binding(2) var<uniform> p: P;
@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  let t = id.x;
  if (t >= p.frames) { return; }
  out[t] = l[t * 2u] + l[t * 2u + 1u];
  out[p.frames + t] = l[t * 2u + 1u];
}
`;
//#endregion
//#region src/services/analysis/gpuSlices.ts
/** One slice at a time, each waited for: what a run without pacing does. */
const SERIAL_PACING = {
	sliceMs: Infinity,
	inFlight: 1
};
/** A paced run's pacing when none is given: quarter-frame slices at 120 Hz, one at a time. */
const DEFAULT_PACING = {
	sliceMs: 2,
	inFlight: 1
};
/**
* Submits slices under `pacing`: with inFlight 1 each is waited for before the next; above that the
* next is let go once the last is done or the next frame comes, while no more than inFlight are on
* the GPU. A `last` slice waits for all of them.
*/
const createSliceQueue = (queue, pacing = SERIAL_PACING) => {
	const inFlight = Math.max(1, Math.floor(pacing.inFlight));
	const pending = [];
	const roundTrips = [];
	let unfinished = 0;
	let slices = 0;
	let waitedMs = 0;
	return {
		async submit(commands, last = false) {
			const started = performance.now();
			queue.submit([commands]);
			slices += 1;
			unfinished += 1;
			const done = queue.onSubmittedWorkDone().then(() => {
				unfinished -= 1;
				roundTrips.push(performance.now() - started);
			});
			done.catch(() => void 0);
			pending.push(done);
			try {
				if (last) {
					await Promise.all(pending.splice(0));
					return;
				}
				if (inFlight > 1 && pacing.frame) await Promise.race([done, pacing.frame()]);
				else if (inFlight === 1) await done;
				while (unfinished >= inFlight) await pending.shift();
			} finally {
				waitedMs += performance.now() - started;
			}
		},
		get slices() {
			return slices;
		},
		get waitedMs() {
			return waitedMs;
		},
		get roundTrips() {
			return roundTrips;
		}
	};
};
/**
* The dispatches a new slice starts at: walking the costs in order, a slice is closed before the
* dispatch that would take it past `sliceMs`. A dispatch longer than that is a slice of its own -
* only splitting the kernel would get under it.
*/
const planCuts = (costs, sliceMs) => {
	const cuts = /* @__PURE__ */ new Set();
	let sum = 0;
	for (let index = 0; index < costs.length; index += 1) {
		const cost = costs[index];
		if (sum > 0 && sum + cost > sliceMs) {
			cuts.add(index);
			sum = 0;
		}
		sum += cost;
	}
	return cuts;
};
/** How many profiled runs a cost table averages; it is used from the first on. */
const PROFILE_RUNS = 2;
/**
* One graph's GPU time per dispatch, from timestamp queries over its first PROFILE_RUNS runs
* (averaged: Chromium quantises timestamps to 100 µs, so a minimum would read low). The first run
* is cut at its stage boundaries and profiled; from the second on the table cuts, the second still
* profiled into the average. A first table that comes back empty or broken (a driver answering
* zeros) is given up on: the graph then stays cut at its stage boundaries. A broken later run is
* dropped and the table kept. Runtimes keep one per graph and device (not per model instance), so a
* model released while idle and loaded again is not profiled again.
*/
var DispatchCosts = class {
	constructor(dispatches) {
		this.dispatches = dispatches;
		this.sums = null;
		this.runs = 0;
		this.broken = false;
		this.cuts = null;
	}
	/** Whether the next run should be profiled. */
	get wanted() {
		return !this.broken && this.runs < PROFILE_RUNS;
	}
	/** The averaged costs once ready (after one profiled run), else null. */
	get costs() {
		if (this.broken || this.runs === 0 || !this.sums) return null;
		return this.sums.map((sum) => sum / this.runs);
	}
	/** Whether this graph will never get a table (timestamps unusable): cut at stage boundaries for good. */
	get unusable() {
		return this.broken;
	}
	/** One profiled run's durations, ms per dispatch in order. */
	record(durations) {
		if (this.broken || this.runs >= PROFILE_RUNS) return;
		let total = 0;
		let valid = durations.length === this.dispatches;
		for (let index = 0; valid && index < durations.length; index += 1) {
			const ms = durations[index];
			if (!Number.isFinite(ms) || ms < 0) valid = false;
			total += ms;
		}
		if (!valid || total <= 0) {
			if (this.runs === 0) this.broken = true;
			return;
		}
		this.sums ??= new Float64Array(this.dispatches);
		for (let index = 0; index < durations.length; index += 1) this.sums[index] += durations[index];
		this.runs += 1;
		this.cuts = null;
	}
	/** Marks the table unusable, for a device without timestamp-query (or a graph past its query limit). */
	giveUp() {
		this.broken = true;
	}
	/** The dispatches a slice starts at for `sliceMs`, or null while there is no table. */
	cutsFor(sliceMs) {
		const costs = this.costs;
		if (!costs) return null;
		if (this.cuts?.sliceMs !== sliceMs) this.cuts = {
			sliceMs,
			at: planCuts(costs, sliceMs)
		};
		return this.cuts.at;
	}
};
/** Durations, ms, from a resolved timestamp query set written as begin/end pairs per dispatch. */
const durationsFromTicks = (ticks, dispatches) => {
	const durations = new Float64Array(dispatches);
	for (let index = 0; index < dispatches; index += 1) durations[index] = Number(ticks[index * 2 + 1] - ticks[index * 2]) / 1e6;
	return durations;
};
/** The median of some values, 0 for none. */
const median = (values) => {
	if (!values.length) return 0;
	const sorted = [...values].sort((a, b) => a - b);
	return sorted[sorted.length >> 1];
};
/** The cost summary a run reports when its table has just become ready, for slices of `sliceMs`. */
const costSummary = (costs, sliceMs) => {
	let total = 0;
	let longest = 0;
	for (const ms of costs) {
		total += ms;
		longest = Math.max(longest, ms);
	}
	return {
		dispatches: costs.length,
		totalMs: total,
		longestMs: longest,
		slices: planCuts(costs, sliceMs).size + 1
	};
};
/**
* A display-frame clock for a worker: `next()` resolves at the next animation frame (one shared
* request however many wait), and `frameMs` is the shortest interval seen between consecutive
* frames lately - the display's refresh, once a few frames have been asked for in a row. Without
* requestAnimationFrame (a hidden page throttles it to nothing, which is fine: a slice is let go at
* its completion as well) nothing resolves from here.
*/
const createFrameClock = (raf) => {
	let waiting = null;
	let lastAt = 0;
	const intervals = [];
	return {
		next: () => {
			const request = raf;
			if (!request) return new Promise(() => void 0);
			waiting ??= new Promise((resolve) => {
				try {
					request((at) => {
						if (lastAt && at > lastAt) {
							intervals.push(at - lastAt);
							if (intervals.length > 32) intervals.shift();
						}
						lastAt = at;
						waiting = null;
						resolve();
					});
				} catch {
					raf = void 0;
				}
			});
			return waiting;
		},
		/** The shortest recent frame interval, ms, or null before two frames in a row. */
		get frameMs() {
			return intervals.length ? Math.min(...intervals) : null;
		}
	};
};
/** The slice size for a display frame of `frameMs`: a quarter of it, within 1-4 ms of GPU. */
const sliceMsForFrame = (frameMs) => {
	return Math.min(4, Math.max(1, (frameMs && frameMs > 0 ? frameMs : 1e3 / 120) / 4));
};
//#endregion
//#region src/services/analysis/beatThisWgsl/runtime.ts
const BEAT_THIS_WGSL_FRAMES = 1500;
const MEL_BINS$1 = 128;
const HEAD_DIM = 32;
const product$1 = (shape) => shape.reduce((a, b) => a * b, 1);
/**
* The full-chunk graph's cost table by device and variant (f32 or an f16 mode): kept past a model
* released while idle and loaded again on the same device. A short chunk's graph, built for one
* track's last chunk, gets a table of its own that goes with it.
*/
const costTables$1 = /* @__PURE__ */ new WeakMap();
/** Short kernel names for profiling labels. */
const KERNEL_NAMES = /* @__PURE__ */ new Map([
	[STEM_BN, "stem_bn"],
	[CONV_GELU, "conv"],
	[MATMUL, "matmul"],
	[MATMUL_F16W, "matmul"],
	[MATMUL_F16, "matmul"],
	[MATMUL_F16_MATH, "matmul"],
	[ATTENTION, "attention"],
	[ATTENTION_F16, "attention"],
	[ATTENTION_F16_MATH, "attention"],
	[FLATTEN, "flatten"],
	[SUM_HEAD, "sum_head"]
]);
var BeatThisWgsl = class BeatThisWgsl {
	constructor(device, build, melBuffer, outBuffer, owned, variant) {
		this.device = device;
		this.build = build;
		this.melBuffer = melBuffer;
		this.outBuffer = outBuffer;
		this.owned = owned;
		this.variant = variant;
		this.graphs = /* @__PURE__ */ new Map();
		this.reported = false;
	}
	/** GPU memory this model holds (weights and every graph built), bytes: for a residency budget. */
	get bytes() {
		let sum = this.owned.reduce((total, buffer) => total + buffer.size, 0);
		for (const graph of this.graphs.values()) sum += graph.owned.reduce((total, buffer) => total + buffer.size, 0);
		return sum;
	}
	graph(frames) {
		let found = this.graphs.get(frames);
		if (!found) {
			for (const [length, old] of this.graphs) {
				if (length === 1500) continue;
				old.owned.forEach((buffer) => buffer.destroy());
				this.graphs.delete(length);
			}
			const built = this.build(frames);
			const dispatches = built.steps.filter((step) => step.kind === "dispatch").length;
			let costs = new DispatchCosts(dispatches);
			if (frames === 1500) {
				let tables = costTables$1.get(this.device);
				if (!tables) costTables$1.set(this.device, tables = /* @__PURE__ */ new Map());
				const kept = tables.get(this.variant);
				if (kept) costs = kept;
				else tables.set(this.variant, costs);
			}
			found = {
				...built,
				dispatches,
				costs
			};
			this.graphs.set(frames, found);
		}
		return found;
	}
	/**
	* Uploads the weights (the .bin as written, f32 or --f16) and builds the whole fixed graph for one
	* 1500-frame chunk; shorter chunks get theirs on first use. `f16` (device created with 'shader-f16'): 'storage' keeps matmul and attention
	* tiles in f16 with f32 arithmetic, 'math' multiplies in f16 too (see kernels.ts for what each
	* costs). Without it the fp16 weights are unpacked and everything is computed in f32.
	*/
	static async create(device, weights, manifest, options = {}) {
		if (options.f16 && !device.features.has("shader-f16")) throw new Error("beat_this f16: device lacks shader-f16");
		const T = BEAT_THIS_WGSL_FRAMES;
		const owned = [];
		const storage = (floats, extra = 0) => {
			const buffer = device.createBuffer({
				size: Math.max(16, floats * 4),
				usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_SRC | GPUBufferUsage.COPY_DST | extra
			});
			owned.push(buffer);
			return buffer;
		};
		const weightBuffer = storage(Math.ceil(weights.byteLength / 4));
		device.queue.writeBuffer(weightBuffer, 0, weights.buffer, weights.byteOffset, weights.byteLength);
		const entry = (name) => {
			const found = manifest.tensors[name];
			if (!found) throw new Error(`beat_this weights: missing tensor ${name}`);
			return found;
		};
		const tensor = (name) => {
			const { byte_offset: offset, shape, dtype, stride } = entry(name);
			const elements = stride ? shape[0] * stride : product$1(shape);
			return {
				buffer: weightBuffer,
				offset,
				size: elements * (dtype === "f16" ? 2 : 4)
			};
		};
		const shape = (name) => manifest.tensors[name].shape;
		const dim = manifest.hyper_parameters.transformer_dim;
		const stem = manifest.hyper_parameters.stem_dim;
		const ffMult = manifest.hyper_parameters.ff_mult;
		const tokens0 = MEL_BINS$1 / 4 * T;
		const maxWidth = (c) => 3 * c + c / HEAD_DIM;
		const melBuffer = storage(T * MEL_BINS$1);
		const stemIn = storage(T * MEL_BINS$1);
		const x = [storage(tokens0 * stem), storage(tokens0 * stem)];
		const qkv = storage(Math.max(tokens0 * maxWidth(stem), T * maxWidth(dim)));
		const o = storage(tokens0 * stem);
		const u = storage(Math.max(tokens0 * stem * ffMult, T * dim * ffMult));
		const flat = storage(T * 4 * stem * 8);
		const logits = storage(T * 2);
		const outBuffer = storage(T * 2);
		const zeros = storage(4096);
		const freqsAt = weights.byteOffset + entry("rope.freqs").byte_offset;
		const freqs = new Float32Array(weights.buffer.slice(freqsAt, freqsAt + HEAD_DIM / 2 * 4));
		const table = new Float32Array(T * 16 * 2);
		for (let pos = 0; pos < T; pos += 1) for (let i = 0; i < 16; i += 1) {
			const angle = Math.fround(Math.fround(pos) * freqs[i]);
			table[(pos * 16 + i) * 2] = Math.cos(angle);
			table[(pos * 16 + i) * 2 + 1] = Math.sin(angle);
		}
		const ropeTable = storage(table.length);
		device.queue.writeBuffer(ropeTable, 0, table);
		const pipelines = /* @__PURE__ */ new Map();
		const pipeline = (code) => {
			let found = pipelines.get(code);
			if (!found) {
				found = device.createComputePipeline({
					layout: "auto",
					compute: {
						module: device.createShaderModule({ code }),
						entryPoint: "main"
					}
				});
				pipelines.set(code, found);
			}
			return found;
		};
		/**
		* The graph for one chunk length. Every kernel takes its sizes from uniforms and the
		* activations above are sized for the longest chunk, so a shorter one (a whole track under
		* 30 s) only needs its own uniforms, bind groups and dispatch counts.
		*/
		const build = (T) => {
			const graphOwned = [];
			const uniform = (values) => {
				const data = new Uint32Array(Math.ceil(values.length / 4) * 4);
				data.set(values);
				const buffer = device.createBuffer({
					size: data.byteLength,
					usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
				});
				device.queue.writeBuffer(buffer, 0, data);
				graphOwned.push(buffer);
				return buffer;
			};
			const steps = [];
			let scope = "stem";
			const dispatch = (code, bindings, params, count, detail = "") => {
				const compute = pipeline(code);
				const entries = [...bindings, { buffer: uniform(params) }].map((resource, binding) => ({
					binding,
					resource
				}));
				const label = `${scope} ${KERNEL_NAMES.get(code)}${detail ? ` ${detail}` : ""}`;
				steps.push({
					kind: "dispatch",
					label,
					pipeline: compute,
					group: device.createBindGroup({
						layout: compute.getBindGroupLayout(0),
						entries
					}),
					count
				});
			};
			const groups = (invocations) => [
				Math.ceil(invocations / 64),
				1,
				1
			];
			const stage = (name, buffer, floats) => steps.push({
				kind: "stage",
				name,
				buffer,
				floats
			});
			/** `flags`: MATMUL_* from kernels.ts; `rope` only matters with MATMUL_ROPE. */
			const matmul = (input, weight, bias, output, m, flags, rope = {
				posDiv: 1,
				posMod: 1,
				dmodel: 0
			}) => {
				const [k, n] = shape(weight);
				const { dtype, stride } = entry(weight);
				if (!stride) throw new Error(`beat_this weights: ${weight} has no row stride (re-export the weights)`);
				const f16Kernel = options.f16 === "math" ? MATMUL_F16_MATH : MATMUL_F16;
				dispatch(dtype !== "f16" ? MATMUL : options.f16 ? f16Kernel : MATMUL_F16W, [
					{ buffer: input },
					tensor(weight),
					bias ? tensor(bias) : { buffer: zeros },
					{ buffer: output },
					{ buffer: ropeTable }
				], [
					m,
					n,
					k,
					flags,
					rope.posDiv,
					rope.posMod,
					rope.dmodel,
					stride
				], [
					Math.ceil(n / 64),
					Math.ceil(m / 64),
					1
				], weight.split(".").slice(-2).join("."));
			};
			/**
			* One pre-norm attention + feed-forward pair on the residual stream `stream` ([rows, c]).
			* `n`/`seqStride`/`batchStride`/`batches` say which axis is attended; RoPE positions follow it.
			*/
			const transformerPair = (stream, prefix, rows, c, axis) => {
				const heads = c / HEAD_DIM;
				const width = 3 * c + heads;
				scope = prefix;
				matmul(stream, `${prefix}.attn.qkvg.w`, `${prefix}.attn.qkvg.b`, qkv, rows, 12, {
					posDiv: axis.posDiv,
					posMod: axis.n,
					dmodel: c
				});
				dispatch(!options.f16 ? ATTENTION : options.f16 === "math" ? ATTENTION_F16_MATH : ATTENTION_F16, [{ buffer: qkv }, { buffer: o }], [
					axis.n,
					heads,
					width,
					c,
					axis.seqStride,
					axis.batchStride
				], [
					Math.ceil(axis.n / 64),
					heads,
					axis.batches
				]);
				matmul(o, `${prefix}.attn.out.w`, null, stream, rows, 2);
				matmul(stream, `${prefix}.ff.w1`, `${prefix}.ff.b1`, u, rows, 5);
				matmul(u, `${prefix}.ff.w2`, `${prefix}.ff.b2`, stream, rows, 2);
			};
			dispatch(STEM_BN, [
				{ buffer: melBuffer },
				tensor("stem.bn.scale"),
				tensor("stem.bn.shift"),
				{ buffer: stemIn }
			], [T, MEL_BINS$1], groups(T * MEL_BINS$1));
			let freqs_ = MEL_BINS$1 / 4;
			let channels = stem;
			dispatch(CONV_GELU, [
				{ buffer: stemIn },
				tensor("stem.conv.w"),
				tensor("stem.conv.b"),
				{ buffer: x[0] }
			], [
				freqs_,
				T,
				1,
				channels,
				4
			], [
				Math.ceil(channels / 64),
				Math.ceil(freqs_ * T / 64),
				1
			]);
			let cur = 0;
			stage("stem", x[cur], freqs_ * T * channels);
			for (let block = 0; block < 3; block += 1) {
				const rows = freqs_ * T;
				transformerPair(x[cur], `block${block}.freq`, rows, channels, {
					n: freqs_,
					seqStride: T,
					batchStride: 1,
					batches: T,
					posDiv: T
				});
				stage(`block${block}_freq`, x[cur], rows * channels);
				transformerPair(x[cur], `block${block}.time`, rows, channels, {
					n: T,
					seqStride: 1,
					batchStride: T,
					batches: freqs_,
					posDiv: 1
				});
				stage(`block${block}_time`, x[cur], rows * channels);
				const next = 1 - cur;
				scope = `block${block}`;
				dispatch(CONV_GELU, [
					{ buffer: x[cur] },
					tensor(`block${block}.conv.w`),
					tensor(`block${block}.conv.b`),
					{ buffer: x[next] }
				], [
					freqs_ / 2,
					T,
					channels,
					channels * 2,
					2
				], [
					Math.ceil(channels * 2 / 64),
					Math.ceil(freqs_ / 2 * T / 64),
					1
				]);
				cur = next;
				freqs_ /= 2;
				channels *= 2;
				stage(`block${block}_conv`, x[cur], freqs_ * T * channels);
			}
			scope = "frontend";
			dispatch(FLATTEN, [{ buffer: x[cur] }, { buffer: flat }], [
				freqs_,
				T,
				channels
			], groups(freqs_ * T * channels));
			cur = 1 - cur;
			matmul(flat, "frontend.linear.w", "frontend.linear.b", x[cur], T, 0);
			stage("frontend", x[cur], T * dim);
			for (let layer = 0; layer < manifest.hyper_parameters.n_layers; layer += 1) {
				transformerPair(x[cur], `layer${layer}`, T, dim, {
					n: T,
					seqStride: 1,
					batchStride: T,
					batches: 1,
					posDiv: 1
				});
				stage(`layer${layer}`, x[cur], T * dim);
			}
			scope = "head";
			matmul(x[cur], "head.w", "head.b", logits, T, 4);
			dispatch(SUM_HEAD, [{ buffer: logits }, { buffer: outBuffer }], [T], groups(T));
			stage("logits", outBuffer, T * 2);
			return {
				steps,
				owned: graphOwned
			};
		};
		const model = new BeatThisWgsl(device, build, melBuffer, outBuffer, owned, options.f16 ?? "f32");
		model.graph(T);
		await device.queue.onSubmittedWorkDone();
		return model;
	}
	/**
	* One chunk. `mel` is [T, 128] frame-major, T from 1 to 1500, the layout beatThis.ts produces. `profile` puts every
	* dispatch in its own pass with timestamps (needs a device created with 'timestamp-query'); the
	* extra passes cost a little, so profiled totals run slightly above unprofiled ones.
	*
	* `slice` cuts the chunk into several submits so another user of the GPU (the visualizer) can get
	* frames in between: 'stage' submits at every stage boundary (stem, each frontend half-block and
	* conv, frontend, each transformer layer), 'dispatch' after every dispatch. Each slice waits for
	* the GPU to finish and then for `between`, if given, before the next is submitted - unless
	* `inFlight` allows more than one slice queued at once, in which case the run only waits when
	* that many are outstanding. The GPU only switches work between command buffers, so a slice is
	* the smallest unit anything else can wait behind. Results are identical whatever the slicing:
	* same dispatches, same order.
	*
	* 'paced' cuts into slices of about `pacing.sliceMs` of GPU time by the measured cost of each
	* dispatch, and lets them go as gpuSlices.ts' createSliceQueue does (`inFlight` and `between`
	* are then ignored). Each chunk length's graph is profiled on its first paced runs and cut at
	* its stage boundaries until then - for good on a device without timestamp-query, and for the
	* short last chunk of a track, whose graph is built anew for each length.
	*/
	async run(mel, options = {}) {
		const T = mel.length / MEL_BINS$1;
		if (!Number.isInteger(T) || T < 1 || T > 1500) throw new Error(`beat_this chunk must be 1..${BEAT_THIS_WGSL_FRAMES} frames x ${MEL_BINS$1}, got ${mel.length} values`);
		const graph = this.graph(T);
		const { steps } = graph;
		const { device } = this;
		device.queue.writeBuffer(this.melBuffer, 0, mel.buffer, mel.byteOffset, mel.byteLength);
		const slice = options.slice ?? "none";
		const paced = slice === "paced";
		const pacing = paced ? options.pacing ?? DEFAULT_PACING : {
			sliceMs: Infinity,
			inFlight: Math.max(1, options.inFlight ?? 1)
		};
		const timestampable = device.features.has("timestamp-query") && graph.dispatches * 2 <= 4096;
		let noTimestamps = false;
		if (paced && graph.costs.wanted && !timestampable) {
			graph.costs.giveUp();
			noTimestamps = true;
		}
		const querySet = timestampable && (Boolean(options.profile) || paced && graph.costs.wanted) ? device.createQuerySet({
			type: "timestamp",
			count: graph.dispatches * 2
		}) : null;
		const cuts = paced ? graph.costs.cutsFor(pacing.sliceMs) : null;
		const queue = createSliceQueue(device.queue, paced && !cuts ? {
			...pacing,
			inFlight: 1
		} : pacing);
		const between = paced ? void 0 : options.between;
		let encoder = device.createCommandEncoder();
		const readbacks = [];
		let pass = null;
		/** Whether the encoder holds anything since the last submit. */
		let recorded = false;
		const submit = async (last = false) => {
			pass?.end();
			pass = null;
			const commands = encoder.finish();
			encoder = device.createCommandEncoder();
			recorded = false;
			await queue.submit(commands, last);
		};
		let index = 0;
		const wallStarted = performance.now();
		for (const step of steps) {
			if (slice === "dispatch" && pass) {
				await submit();
				await between?.();
			}
			if (step.kind === "dispatch") {
				if (cuts?.has(index) && recorded) await submit();
				if (querySet) {
					pass?.end();
					pass = encoder.beginComputePass({ timestampWrites: {
						querySet,
						beginningOfPassWriteIndex: index * 2,
						endOfPassWriteIndex: index * 2 + 1
					} });
				}
				pass ??= encoder.beginComputePass();
				pass.setPipeline(step.pipeline);
				pass.setBindGroup(0, step.group);
				pass.dispatchWorkgroups(...step.count);
				index += 1;
				recorded = true;
				continue;
			}
			if ((slice === "stage" || paced && !cuts) && step.name !== "logits" && recorded) {
				await submit();
				await between?.();
			}
			if (!options.stages && step.name !== "logits") continue;
			pass?.end();
			pass = null;
			const readback = device.createBuffer({
				size: step.floats * 4,
				usage: GPUBufferUsage.MAP_READ | GPUBufferUsage.COPY_DST
			});
			encoder.copyBufferToBuffer(step.buffer, 0, readback, 0, step.floats * 4);
			readbacks.push({
				name: step.name,
				buffer: readback
			});
		}
		pass?.end();
		pass = null;
		let timestamps = null;
		let resolved = null;
		if (querySet) {
			const bytes = graph.dispatches * 16;
			resolved = device.createBuffer({
				size: bytes,
				usage: GPUBufferUsage.QUERY_RESOLVE | GPUBufferUsage.COPY_SRC
			});
			timestamps = device.createBuffer({
				size: bytes,
				usage: GPUBufferUsage.MAP_READ | GPUBufferUsage.COPY_DST
			});
			encoder.resolveQuerySet(querySet, 0, graph.dispatches * 2, resolved, 0);
			encoder.copyBufferToBuffer(resolved, 0, timestamps, 0, bytes);
		}
		await submit(true);
		const wallMs = performance.now() - wallStarted;
		resolved?.destroy();
		querySet?.destroy();
		const stages = {};
		for (const { name, buffer } of readbacks) {
			await buffer.mapAsync(GPUMapMode.READ);
			stages[name] = new Float32Array(buffer.getMappedRange().slice(0));
			buffer.destroy();
		}
		let profile;
		let costs;
		if (timestamps) {
			await timestamps.mapAsync(GPUMapMode.READ);
			const durations = durationsFromTicks(new BigInt64Array(timestamps.getMappedRange()), graph.dispatches);
			timestamps.destroy();
			if (options.profile) profile = steps.filter((step) => step.kind === "dispatch").map((step, at) => ({
				label: step.label,
				ms: durations[at]
			}));
			graph.costs.record(durations);
		}
		const table = paced && T === 1500 ? graph.costs.costs : null;
		if (table && !this.reported) {
			costs = costSummary(table, pacing.sliceMs);
			this.reported = true;
		}
		if (paced && graph.costs.unusable) noTimestamps = true;
		const out = stages.logits;
		return {
			beat: out.subarray(0, T),
			downbeat: out.subarray(T, 2 * T),
			gpuMs: queue.waitedMs,
			wallMs,
			slices: queue.slices,
			...paced ? { paced: {
				slices: queue.slices,
				sliceMs: pacing.sliceMs,
				byCosts: cuts !== null,
				inFlight: cuts ? pacing.inFlight : 1,
				pacedInFlight: pacing.inFlight,
				roundTripMs: median(queue.roundTrips),
				...costs ? { costs } : {},
				...noTimestamps ? { noTimestamps } : {}
			} } : {},
			...options.stages ? { stages } : {},
			...profile ? { profile } : {}
		};
	}
	destroy() {
		this.owned.forEach((buffer) => buffer.destroy());
		this.graphs.forEach((graph) => graph.owned.forEach((buffer) => buffer.destroy()));
	}
};
//#endregion
//#region src/services/analysis/beatThisWgsl/percussive.ts
const MEL_BINS = 128;
const WORKGROUP = 64;
const SLICE_FRAMES = 1024;
const PERCUSSIVE_WGSL = `
struct Params { frames: u32, first: u32, count: u32 }
@group(0) @binding(0) var<storage, read> mel: array<f32>;
@group(0) @binding(1) var<storage, read_write> energy: array<f32>;
@group(0) @binding(2) var<uniform> p: Params;

const BANDS: i32 = ${MEL_BINS};
const HALF: i32 = 8;
const TAPS: i32 = 17;

fn magnitude(frame: i32, band: i32) -> f32 {
  if (frame < 0 || frame >= i32(p.frames) || band < 0 || band >= BANDS) { return 0.0; }
  let v = mel[u32(frame * BANDS + band)];
  // expm1 without its cancellation near 0.
  if (v < 1e-3) { return max(0.0, v + 0.5 * v * v); }
  return exp(v) - 1.0;
}

fn median(values: ptr<function, array<f32, 17>>) -> f32 {
  for (var i = 1; i < TAPS; i++) {
    let value = (*values)[i];
    var j = i - 1;
    while (j >= 0 && (*values)[j] > value) {
      (*values)[j + 1] = (*values)[j];
      j--;
    }
    (*values)[j + 1] = value;
  }
  return (*values)[HALF];
}

@compute @workgroup_size(${WORKGROUP})
fn main(@builtin(global_invocation_id) id: vec3<u32>) {
  if (id.x >= p.count) { return; }
  let at = p.first + id.x;
  let frame = i32(at);
  var percussive = 0.0;
  var total = 0.0;
  var taps: array<f32, 17>;
  for (var band = 0; band < BANDS; band++) {
    for (var k = 0; k < TAPS; k++) { taps[k] = magnitude(frame + k - HALF, band); }
    let harmonic = median(&taps);
    for (var k = 0; k < TAPS; k++) { taps[k] = magnitude(frame, band + k - HALF); }
    let hit = median(&taps);
    let value = magnitude(frame, band);
    let e = value * value;
    let hh = harmonic * harmonic;
    let pp = hit * hit;
    if (hh + pp > 0.0) { percussive += e * pp / (hh + pp); }
    total += e;
  }
  energy[2u * at] = percussive;
  energy[2u * at + 1u] = total;
}
`;
const pipelines = /* @__PURE__ */ new WeakMap();
/**
* The percussive and total energy of every frame of `mel` ([frames, 128], row-major). Its slices are
* let go under `pacing` (gpuSlices.ts), one at a time and each waited for without it.
*/
const runPercussiveEnergy = async (device, mel, frames, pacing = SERIAL_PACING) => {
	if (frames < 1 || mel.length < frames * MEL_BINS) throw new Error(`percussive: ${mel.length} floats for ${frames} frames`);
	let pipeline = pipelines.get(device);
	if (!pipeline) {
		pipeline = await device.createComputePipelineAsync({
			layout: "auto",
			compute: {
				module: device.createShaderModule({ code: PERCUSSIVE_WGSL }),
				entryPoint: "main"
			}
		});
		pipelines.set(device, pipeline);
	}
	const input = device.createBuffer({
		size: frames * MEL_BINS * 4,
		usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
	});
	const output = device.createBuffer({
		size: frames * 2 * 4,
		usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_SRC
	});
	const slices = Math.ceil(frames / SLICE_FRAMES);
	const params = device.createBuffer({
		size: slices * 256,
		usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
	});
	const readback = device.createBuffer({
		size: frames * 2 * 4,
		usage: GPUBufferUsage.MAP_READ | GPUBufferUsage.COPY_DST
	});
	try {
		device.queue.writeBuffer(input, 0, mel.buffer, mel.byteOffset, frames * MEL_BINS * 4);
		const queue = createSliceQueue(device.queue, pacing);
		for (let slice = 0; slice < slices; slice += 1) {
			const first = slice * SLICE_FRAMES;
			const count = Math.min(SLICE_FRAMES, frames - first);
			device.queue.writeBuffer(params, slice * 256, new Uint32Array([
				frames,
				first,
				count,
				0
			]));
			const group = device.createBindGroup({
				layout: pipeline.getBindGroupLayout(0),
				entries: [
					{
						binding: 0,
						resource: { buffer: input }
					},
					{
						binding: 1,
						resource: { buffer: output }
					},
					{
						binding: 2,
						resource: {
							buffer: params,
							offset: slice * 256,
							size: 16
						}
					}
				]
			});
			const encoder = device.createCommandEncoder();
			const pass = encoder.beginComputePass();
			pass.setPipeline(pipeline);
			pass.setBindGroup(0, group);
			pass.dispatchWorkgroups(Math.ceil(count / WORKGROUP));
			pass.end();
			if (slice === slices - 1) encoder.copyBufferToBuffer(output, 0, readback, 0, frames * 2 * 4);
			await queue.submit(encoder.finish(), slice === slices - 1);
		}
		await readback.mapAsync(GPUMapMode.READ);
		const interleaved = new Float32Array(readback.getMappedRange().slice(0));
		readback.unmap();
		const percussive = new Float32Array(frames);
		const total = new Float32Array(frames);
		for (let frame = 0; frame < frames; frame += 1) {
			percussive[frame] = interleaved[2 * frame];
			total[frame] = interleaved[2 * frame + 1];
		}
		return {
			percussive,
			total
		};
	} finally {
		input.destroy();
		output.destroy();
		params.destroy();
		readback.destroy();
	}
};
//#endregion
//#region src/services/analysis/htdemucsWgsl/kernels.ts
/** Exact GELU through erf, Abramowitz & Stegun 7.1.26 (|error| < 1.5e-7), as in beatThisWgsl/kernels.ts. */
const GELU = `
fn erf_f32(v: f32) -> f32 {
  let a = abs(v);
  let x = 1.0 / (1.0 + 0.3275911 * a);
  let y = 1.0 - ((((1.061405429 * x - 1.453152027) * x + 1.421413741) * x - 0.284496736) * x + 0.254829592) * x * exp(-a * a);
  return select(-y, y, v >= 0.0);
}
fn gelu(v: f32) -> f32 { return 0.5 * v * (1.0 + erf_f32(v * 0.7071067811865476)); }
`;
/** The weight read, from an f32 export or from fp16 pairs packed in u32 (the --f16 export). */
const weightRead = (f16) => f16 ? `
@group(0) @binding(1) var<storage, read> w: array<u32>;
fn wload(e: u32) -> f32 {
  let pair = unpack2x16float(w[e >> 1u]);
  return select(pair.x, pair.y, (e & 1u) == 1u);
}` : `
@group(0) @binding(1) var<storage, read> w: array<f32>;
fn wload(e: u32) -> f32 { return w[e]; }`;
/**
* The 16-deep K step shared by every GEMM here: tiles `as_` ([16 k][16 row quads]) and `bs_` ([16 k]
* [16 column quads]) in workgroup memory, so an invocation's four rows are one vector read and its
* four columns another - two reads per 16 FMAs. `acc` is the invocation's 4 x 4 block, a vec4f per row.
* Each invocation fills one whole vector of each tile (4 x 256 = 1024 values): a write to one lane of
* a shared vector is a read-modify-write of all four on Metal, and four invocations writing the lanes
* of one vector race.
* In f32 these are the scalar loop's FMAs in the same order, though Metal no longer returns them bit for
* bit (red_line.py: the same 0.0006 dB and the same SNR against the graph).
*/
const tiles = (mode) => `
var<workgroup> as_: array<${mode === "f16" ? "vec4h" : "vec4f"}, 256>;
var<workgroup> bs_: array<${mode === "f16" ? "vec4h" : "vec4f"}, 256>;`;
const tileVector = (mode, value) => `${mode === "f16" ? "vec4h" : "vec4f"}(${value})`;
const kStep = (mode) => mode === "f16" ? `
    var part: array<vec4h, 4>;
    for (var kk = 0u; kk < 16u; kk++) {
      let a = as_[kk * 16u + l.y];
      let bb = bs_[kk * 16u + l.x];
      for (var i = 0u; i < 4u; i++) { part[i] = fma(vec4h(a[i]), bb, part[i]); }
    }
    for (var i = 0u; i < 4u; i++) { acc[i] += vec4f(part[i]); }` : `
    for (var kk = 0u; kk < 16u; kk++) {
      let a = as_[kk * 16u + l.y];
      let bb = bs_[kk * 16u + l.x];
      for (var i = 0u; i < 4u; i++) { acc[i] = fma(vec4f(a[i]), bb, acc[i]); }
    }`;
const enableF16 = (mode) => mode === "f16" ? "enable f16;" : "";
/**
* The shared body of GEMM and GEMM_TR: Y[M, N] = W[M, K] . B[K, N] + bias[M], B gathered from the input
* by `gather(k, n)` (no im2col buffer), each result written by `store(row, col, value)`. 64 x 64
* output tile per workgroup, 4 x 4 per invocation, K in steps of 16 through workgroup memory.
*/
const gemmBody = (columns, mode) => `
${tiles(mode)}
@compute @workgroup_size(16, 16)
fn main(@builtin(workgroup_id) wg: vec3u, @builtin(local_invocation_id) l: vec3u, @builtin(local_invocation_index) li: u32) {
  let n = ${columns};
  let row0 = wg.y * 64u;
  let col0 = wg.x * 64u;
  var acc: array<vec4f, 4>;
  for (var k0 = 0u; k0 < p.k; k0 += 16u) {
    // Invocation li: rows 4 (li / 16).. at k li % 16 of A, columns 4 (li % 16).. at k li / 16 of B.
    let ak = k0 + li % 16u;
    var av = vec4f(0.0);
    let bk = k0 + li / 16u;
    var bv = vec4f(0.0);
    for (var c = 0u; c < 4u; c++) {
      let ar = row0 + (li / 16u) * 4u + c;
      if (ar < p.m && ak < p.k) { av[c] = wload(ar * p.k + ak); }
      let bc = col0 + (li % 16u) * 4u + c;
      if (bk < p.k && bc < n) { bv[c] = gather(bk, bc); }
    }
    as_[(li % 16u) * 16u + li / 16u] = ${tileVector(mode, "av")};
    bs_[li] = ${tileVector(mode, "bv")};
    workgroupBarrier();${kStep(mode)}
    workgroupBarrier();
  }
  for (var i = 0u; i < 4u; i++) {
    let r = row0 + l.y * 4u + i;
    if (r >= p.m) { continue; }
    for (var j = 0u; j < 4u; j++) {
      let c = col0 + l.x * 4u + j;
      if (c >= n) { continue; }
      store(r, c, acc[i][j]);
    }
  }
}
`;
/**
* Conv2d as an implicit GEMM: [cin, hin, win] -> [m, hout, wout], weights [m, cin * kh * kw] (ONNX's
* own order), any stride / padding / dilation per axis. Bias, then GELU (GEMM_GELU), then either
* written or added into y scaled by side[row] (GEMM_RESIDUAL). A 1x1 over [cin, 1, tokens] is a Linear.
*/
const gemmSource = (f16, mode = "f32") => `
${enableF16(mode)}
${GELU}
struct P { m: u32, k: u32, cin: u32, kh: u32, kw: u32, sh: u32, sw: u32, ph: u32, pw: u32, dh: u32, dw: u32, hin: u32, win: u32, hout: u32, wout: u32, flags: u32 }
@group(0) @binding(0) var<storage, read> x: array<f32>;
${weightRead(f16)}
@group(0) @binding(2) var<storage, read> b: array<f32>;
@group(0) @binding(3) var<storage, read> side: array<f32>;
@group(0) @binding(4) var<storage, read_write> y: array<f32>;
@group(0) @binding(5) var<uniform> p: P;

fn gather(k: u32, n: u32) -> f32 {
  let taps = p.kh * p.kw;
  let ci = k / taps;
  let r = k - ci * taps;
  let a = r / p.kw;
  let c = r - a * p.kw;
  let ho = n / p.wout;
  let wo = n - ho * p.wout;
  let hi = i32(ho * p.sh + a * p.dh) - i32(p.ph);
  let wi = i32(wo * p.sw + c * p.dw) - i32(p.pw);
  if (hi < 0 || hi >= i32(p.hin) || wi < 0 || wi >= i32(p.win)) { return 0.0; }
  return x[(ci * p.hin + u32(hi)) * p.win + u32(wi)];
}

fn store(r: u32, c: u32, sum: f32) {
  var v = sum + b[r];
  if ((p.flags & 1u) != 0u) { v = gelu(v); }
  let o = r * p.hout * p.wout + c;
  if ((p.flags & 2u) != 0u) { y[o] = y[o] + side[r] * v; } else { y[o] = v; }
}
${gemmBody("p.hout * p.wout", mode)}
`;
/**
* ConvTranspose (kernel 8, stride 4) along H (axis 0) or W (axis 1), then the graph's crop of 2 at
* either end: [cin, hin, win] -> [cout, 4 hin, win] or [cout, hin, 4 win]. Rows are (co, phase),
* K is (ci, t): output 4q + ph reads input q - t through tap ph + 4t, so the columns run over
* q = 0..len (one more than the input, for the taps that reach past its end) and the crop drops what
* falls outside. Bias, then GELU if GEMM_GELU.
*/
const gemmTrSource = (f16, mode = "f32") => `
${enableF16(mode)}
${GELU}
struct P { m: u32, k: u32, cin: u32, hin: u32, win: u32, axis: u32, flags: u32 }
@group(0) @binding(0) var<storage, read> x: array<f32>;
${weightRead(f16)}
@group(0) @binding(2) var<storage, read> b: array<f32>;
@group(0) @binding(3) var<storage, read_write> y: array<f32>;
@group(0) @binding(4) var<uniform> p: P;

fn gather(k: u32, n: u32) -> f32 {
  let ci = k / 2u;
  let t = k - ci * 2u;
  if (p.axis == 0u) {
    let q = n / p.win;
    let w = n - q * p.win;
    if (q < t || q - t >= p.hin) { return 0.0; }
    return x[(ci * p.hin + q - t) * p.win + w];
  }
  let h = n / (p.win + 1u);
  let q = n - h * (p.win + 1u);
  if (q < t || q - t >= p.win) { return 0.0; }
  return x[(ci * p.hin + h) * p.win + q - t];
}

fn store(r: u32, c: u32, sum: f32) {
  let co = r / 4u;
  let ph = r - co * 4u;
  var v = sum + b[co];
  if ((p.flags & 1u) != 0u) { v = gelu(v); }
  if (p.axis == 0u) {
    let q = c / p.win;
    let w = c - q * p.win;
    let o = 4u * q + ph;
    if (o < 2u || o - 2u >= 4u * p.hin) { return; }
    y[(co * 4u * p.hin + o - 2u) * p.win + w] = v;
  } else {
    let h = c / (p.win + 1u);
    let q = c - h * (p.win + 1u);
    let o = 4u * q + ph;
    if (o < 2u || o - 2u >= 4u * p.win) { return; }
    y[(co * p.hin + h) * 4u * p.win + o - 2u] = v;
  }
}
${gemmBody("select(p.hin * (p.win + 1u), (p.hin + 1u) * p.win, p.axis == 0u)", mode)}
`;
/**
* First pass of a mean or a variance over groups: workgroup (part, group) sums its share of the
* group's n = c * inner values, element (ch, i) at x[ch * cs + group * gs + i]. Mode 0 sums the
* values; mode 1 sums squared deviations from the group's mean, already in stats[group * 4].
*/
const STATS_PARTIAL = `
struct P { parts: u32, c: u32, inner: u32, cs: u32, gs: u32, mode: u32 }
@group(0) @binding(0) var<storage, read> x: array<f32>;
@group(0) @binding(1) var<storage, read> stats: array<f32>;
@group(0) @binding(2) var<storage, read_write> partial: array<f32>;
@group(0) @binding(3) var<uniform> p: P;
var<workgroup> sums: array<f32, 256>;
@compute @workgroup_size(256)
fn main(@builtin(workgroup_id) wg: vec3u, @builtin(local_invocation_index) li: u32) {
  let g = wg.y;
  let n = p.c * p.inner;
  let chunk = (n + p.parts - 1u) / p.parts;
  let lo = wg.x * chunk;
  let hi = min(n, lo + chunk);
  let mean = stats[g * 4u];
  var s = 0.0;
  for (var e = lo + li; e < hi; e += 256u) {
    let ch = e / p.inner;
    let v = x[ch * p.cs + g * p.gs + e - ch * p.inner];
    if (p.mode == 0u) { s += v; } else { let d = v - mean; s = fma(d, d, s); }
  }
  sums[li] = s;
  workgroupBarrier();
  for (var span = 128u; span > 0u; span >>= 1u) {
    if (li < span) { sums[li] += sums[li + span]; }
    workgroupBarrier();
  }
  if (li == 0u) { partial[g * p.parts + wg.x] = sums[0]; }
}
`;
/**
* Second pass: one workgroup per group adds up its partials. Mode 0 writes the mean (stats[g*4]);
* mode 1 the GroupNorm / LayerNorm reciprocal 1/sqrt(var + 1e-5) (stats[g*4+1]); mode 2 the
* graph's input normalisation, 1/(std + 1e-5) with the unbiased std (stats[g*4+1], and the std
* itself in stats[g*4+2], to scale the output back).
*/
const STATS_FINAL = `
struct P { parts: u32, n: u32, mode: u32 }
@group(0) @binding(0) var<storage, read> partial: array<f32>;
@group(0) @binding(1) var<storage, read_write> stats: array<f32>;
@group(0) @binding(2) var<uniform> p: P;
var<workgroup> sums: array<f32, 256>;
@compute @workgroup_size(256)
fn main(@builtin(workgroup_id) wg: vec3u, @builtin(local_invocation_index) li: u32) {
  let g = wg.x;
  var s = 0.0;
  for (var i = li; i < p.parts; i += 256u) { s += partial[g * p.parts + i]; }
  sums[li] = s;
  workgroupBarrier();
  for (var span = 128u; span > 0u; span >>= 1u) {
    if (li < span) { sums[li] += sums[li + span]; }
    workgroupBarrier();
  }
  if (li != 0u) { return; }
  let total = sums[0];
  let n = f32(p.n);
  if (p.mode == 0u) {
    stats[g * 4u] = total / n;
  } else if (p.mode == 1u) {
    stats[g * 4u + 1u] = 1.0 / sqrt(total / n + 1e-5);
  } else {
    let sd = sqrt(total / (n - 1.0));
    stats[g * 4u + 1u] = 1.0 / (sd + 1e-5);
    stats[g * 4u + 2u] = sd;
  }
}
`;
/**
* GroupNorm's normalise-and-affine in place on [c, h, w], then GELU if `gelu`; stats per h row when
* `perH` (the frequency branch's DConv, whose groups are one frequency each), else one group.
*/
const GN_INPLACE = `
${GELU}
struct P { c: u32, h: u32, w: u32, perH: u32, gelu: u32 }
@group(0) @binding(0) var<storage, read_write> x: array<f32>;
@group(0) @binding(1) var<storage, read> stats: array<f32>;
@group(0) @binding(2) var<storage, read> gamma: array<f32>;
@group(0) @binding(3) var<storage, read> beta: array<f32>;
@group(0) @binding(4) var<uniform> p: P;
@compute @workgroup_size(256)
fn main(@builtin(global_invocation_id) id: vec3u, @builtin(num_workgroups) groups: vec3u) {
  let i = id.x + id.y * groups.x * 256u;
  let plane = p.h * p.w;
  if (i >= p.c * plane) { return; }
  let ch = i / plane;
  let g = select(0u, (i - ch * plane) / p.w, p.perH == 1u);
  var v = (x[i] - stats[g * 4u]) * stats[g * 4u + 1u] * gamma[ch] + beta[ch];
  if (p.gelu == 1u) { v = gelu(v); }
  x[i] = v;
}
`;
/**
* The second half of a DConv layer: GroupNorm over [2c, h, w], GLU over the channel halves, then
* res += scale[ch] * that (LayerScale and the residual), for res's [c, h, w].
*/
const GN_GLU_RESIDUAL = `
struct P { c: u32, h: u32, w: u32, perH: u32 }
@group(0) @binding(0) var<storage, read> x: array<f32>;
@group(0) @binding(1) var<storage, read> stats: array<f32>;
@group(0) @binding(2) var<storage, read> gamma: array<f32>;
@group(0) @binding(3) var<storage, read> beta: array<f32>;
@group(0) @binding(4) var<storage, read> scale: array<f32>;
@group(0) @binding(5) var<storage, read_write> res: array<f32>;
@group(0) @binding(6) var<uniform> p: P;
@compute @workgroup_size(256)
fn main(@builtin(global_invocation_id) id: vec3u, @builtin(num_workgroups) groups: vec3u) {
  let i = id.x + id.y * groups.x * 256u;
  let plane = p.h * p.w;
  if (i >= p.c * plane) { return; }
  let ch = i / plane;
  let at = i - ch * plane;
  let g = select(0u, at / p.w, p.perH == 1u);
  let mean = stats[g * 4u];
  let rstd = stats[g * 4u + 1u];
  let a = (x[i] - mean) * rstd * gamma[ch] + beta[ch];
  let gch = ch + p.c;
  let gate = (x[gch * plane + at] - mean) * rstd * gamma[gch] + beta[gch];
  res[i] = res[i] + scale[ch] * (a / (1.0 + exp(-gate)));
}
`;
/** GLU over the channel halves of [2c, h, w] -> [c, h, w]; with `emb`, plus emb[ch, row] (the frequency embedding). */
const GLU = `
struct P { c: u32, h: u32, w: u32, emb: u32 }
@group(0) @binding(0) var<storage, read> x: array<f32>;
@group(0) @binding(1) var<storage, read> emb: array<f32>;
@group(0) @binding(2) var<storage, read_write> y: array<f32>;
@group(0) @binding(3) var<uniform> p: P;
@compute @workgroup_size(256)
fn main(@builtin(global_invocation_id) id: vec3u, @builtin(num_workgroups) groups: vec3u) {
  let i = id.x + id.y * groups.x * 256u;
  let plane = p.h * p.w;
  if (i >= p.c * plane) { return; }
  var v = x[i] / (1.0 + exp(-x[i + p.c * plane]));
  if (p.emb == 1u) {
    let ch = i / plane;
    v += emb[ch * p.h + (i - ch * plane) / p.w];
  }
  y[i] = v;
}
`;
/** x += y, elementwise (a decoder's skip connection). */
const ADD = `
struct P { n: u32 }
@group(0) @binding(0) var<storage, read_write> x: array<f32>;
@group(0) @binding(1) var<storage, read> y: array<f32>;
@group(0) @binding(2) var<uniform> p: P;
@compute @workgroup_size(256)
fn main(@builtin(global_invocation_id) id: vec3u, @builtin(num_workgroups) groups: vec3u) {
  let i = id.x + id.y * groups.x * 256u;
  if (i < p.n) { x[i] = x[i] + y[i]; }
}
`;
/** (x - mean) / (std + 1e-5) in place, from stats[0..1] (STATS_FINAL mode 2): the graph's input normalisation. */
const NORMALIZE = `
struct P { n: u32 }
@group(0) @binding(0) var<storage, read_write> x: array<f32>;
@group(0) @binding(1) var<storage, read> stats: array<f32>;
@group(0) @binding(2) var<uniform> p: P;
@compute @workgroup_size(256)
fn main(@builtin(global_invocation_id) id: vec3u, @builtin(num_workgroups) groups: vec3u) {
  let i = id.x + id.y * groups.x * 256u;
  if (i < p.n) { x[i] = (x[i] - stats[0]) * stats[1]; }
}
`;
/**
* LayerNorm down each column of a channel-major [c, n] (each token's c features), one invocation per
* token, two-pass; with `pos`, plus pos[ch, token] after the affine (the positional embedding).
*/
const LAYER_NORM = `
struct P { c: u32, n: u32, pos: u32 }
@group(0) @binding(0) var<storage, read> x: array<f32>;
@group(0) @binding(1) var<storage, read> gamma: array<f32>;
@group(0) @binding(2) var<storage, read> beta: array<f32>;
@group(0) @binding(3) var<storage, read> pos: array<f32>;
@group(0) @binding(4) var<storage, read_write> y: array<f32>;
@group(0) @binding(5) var<uniform> p: P;
@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  let t = id.x;
  if (t >= p.n) { return; }
  var s = 0.0;
  for (var ch = 0u; ch < p.c; ch++) { s += x[ch * p.n + t]; }
  let mean = s / f32(p.c);
  var q = 0.0;
  for (var ch = 0u; ch < p.c; ch++) { let d = x[ch * p.n + t] - mean; q = fma(d, d, q); }
  let rstd = 1.0 / sqrt(q / f32(p.c) + 1e-5);
  for (var ch = 0u; ch < p.c; ch++) {
    var v = (x[ch * p.n + t] - mean) * rstd * gamma[ch] + beta[ch];
    if (p.pos == 1u) { v += pos[ch * p.n + t]; }
    y[ch * p.n + t] = v;
  }
}
`;
/**
* Attention, step 1 of 3, as a batched GEMM: scores s[head, i, j] = q_i . k_j over one head's 64 rows,
* for heads head0.. (the dispatch's z) - q rows qr0.. of a channel-major [*, nq] buffer, already scaled
* by 1/8 at export, k rows kr0.. of a [*, nk] buffer (the same buffer for self-attention). The
* scores are written for the dispatch's heads only, [z, nq, nk].
*/
const attnScoresSource = (mode = "f32") => `
${enableF16(mode)}
struct P { nq: u32, nk: u32, qr0: u32, kr0: u32, head0: u32 }
@group(0) @binding(0) var<storage, read> q: array<f32>;
@group(0) @binding(1) var<storage, read> kv: array<f32>;
@group(0) @binding(2) var<storage, read_write> s: array<f32>;
@group(0) @binding(3) var<uniform> p: P;
${tiles(mode)} // [16 d][16 query quads], [16 d][16 key quads]
@compute @workgroup_size(16, 16)
fn main(@builtin(workgroup_id) wg: vec3u, @builtin(local_invocation_id) l: vec3u, @builtin(local_invocation_index) li: u32) {
  let h = p.head0 + wg.z;
  let row0 = wg.y * 64u;
  let col0 = wg.x * 64u;
  var acc: array<vec4f, 4>;
  for (var d0 = 0u; d0 < 64u; d0 += 16u) {
    // Invocation li: queries and keys 4 (li % 16).. at dimension li / 16.
    let d = d0 + li / 16u;
    var av = vec4f(0.0);
    var bv = vec4f(0.0);
    for (var c = 0u; c < 4u; c++) {
      let e = (li % 16u) * 4u + c;
      let i = row0 + e;
      let j = col0 + e;
      av[c] = select(0.0, q[(p.qr0 + h * 64u + d) * p.nq + min(i, p.nq - 1u)], i < p.nq);
      bv[c] = select(0.0, kv[(p.kr0 + h * 64u + d) * p.nk + min(j, p.nk - 1u)], j < p.nk);
    }
    as_[li] = ${tileVector(mode, "av")};
    bs_[li] = ${tileVector(mode, "bv")};
    workgroupBarrier();${kStep(mode)}
    workgroupBarrier();
  }
  for (var i = 0u; i < 4u; i++) {
    let r = row0 + l.y * 4u + i;
    if (r >= p.nq) { continue; }
    for (var j = 0u; j < 4u; j++) {
      let c = col0 + l.x * 4u + j;
      if (c < p.nk) { s[(wg.z * p.nq + r) * p.nk + c] = acc[i][j]; }
    }
  }
}
`;
/** Attention, step 2 of 3: softmax along each row of the scores, in place, one workgroup per row. */
const ATTN_SOFTMAX = `
struct P { nk: u32 }
@group(0) @binding(0) var<storage, read_write> s: array<f32>;
@group(0) @binding(1) var<uniform> p: P;
var<workgroup> red: array<f32, 256>;
@compute @workgroup_size(256)
fn main(@builtin(workgroup_id) wg: vec3u, @builtin(num_workgroups) groups: vec3u, @builtin(local_invocation_index) li: u32) {
  let base = (wg.x + wg.y * groups.x) * p.nk;
  var m = -3.0e38;
  for (var j = li; j < p.nk; j += 256u) { m = max(m, s[base + j]); }
  red[li] = m;
  workgroupBarrier();
  for (var span = 128u; span > 0u; span >>= 1u) {
    if (li < span) { red[li] = max(red[li], red[li + span]); }
    workgroupBarrier();
  }
  m = red[0];
  workgroupBarrier();
  var sum = 0.0;
  for (var j = li; j < p.nk; j += 256u) {
    let e = exp(s[base + j] - m);
    s[base + j] = e;
    sum += e;
  }
  red[li] = sum;
  workgroupBarrier();
  for (var span = 128u; span > 0u; span >>= 1u) {
    if (li < span) { red[li] += red[li + span]; }
    workgroupBarrier();
  }
  let inv = 1.0 / red[0];
  for (var j = li; j < p.nk; j += 256u) { s[base + j] *= inv; }
}
`;
/**
* Attention, step 3 of 3: out[head * 64 + d, i] = sum over j of probabilities[head, i, j] v_j[d], v rows
* vr0.. of the [*, nk] buffer. A GEMM with rows = queries, columns = the head's 64 dimensions,
* K = keys; both tiles are read sixteen keys at a time, contiguous in memory.
*/
const attnOutSource = (mode = "f32") => `
${enableF16(mode)}
struct P { nq: u32, nk: u32, vr0: u32, head0: u32 }
@group(0) @binding(0) var<storage, read> s: array<f32>;
@group(0) @binding(1) var<storage, read> kv: array<f32>;
@group(0) @binding(2) var<storage, read_write> o: array<f32>;
@group(0) @binding(3) var<uniform> p: P;
${tiles(mode)} // [16 keys][16 query quads], [16 keys][16 d quads]
@compute @workgroup_size(16, 16)
fn main(@builtin(workgroup_id) wg: vec3u, @builtin(local_invocation_id) l: vec3u, @builtin(local_invocation_index) li: u32) {
  let h = p.head0 + wg.z;
  let row0 = wg.y * 64u;
  var acc: array<vec4f, 4>;
  for (var j0 = 0u; j0 < p.nk; j0 += 16u) {
    // Invocation li: queries and dimensions 4 (li / 16).. at key li % 16.
    let jj = li % 16u;
    let j = j0 + jj;
    var a = vec4f(0.0);
    var b = vec4f(0.0);
    for (var c = 0u; c < 4u; c++) {
      let r = (li / 16u) * 4u + c;
      let i = row0 + r;
      if (j < p.nk) {
        if (i < p.nq) { a[c] = s[(wg.z * p.nq + i) * p.nk + j]; }
        b[c] = kv[(p.vr0 + h * 64u + r) * p.nk + j];
      }
    }
    as_[jj * 16u + li / 16u] = ${tileVector(mode, "a")};
    bs_[jj * 16u + li / 16u] = ${tileVector(mode, "b")};
    workgroupBarrier();${kStep(mode)}
    workgroupBarrier();
  }
  for (var i = 0u; i < 4u; i++) {
    let r = row0 + l.y * 4u + i;
    if (r >= p.nq) { continue; }
    for (var j = 0u; j < 4u; j++) {
      let d = l.x * 4u + j;
      o[(h * 64u + d) * p.nq + r] = acc[i][j];
    }
  }
}
`;
/**
* The twiddles both DFT stages use: cos/sin of 2 pi j / 4096 for j < 4096 (an entry every 64 serves
* the 64-point stage too), built in float64 on the CPU.
*/
const TWIDDLE_N = 4096;
/**
* STFT stage A, per (frame s = ch * frames + f, k1, n2): sum over n1 of the windowed sample
* 64 n1 + n2 of STFT frame f + 2 times e^(-2 pi i k1 n1 / 64), times e^(-2 pi i k1 n2 / 4096). The
* sample index folds the graph's two reflect pads (hop * 3 / 2, then n_fft / 2) back into the mix.
*/
const STFT_A = `
struct P { frames: u32, len: u32 }
@group(0) @binding(0) var<storage, read> mix: array<f32>;      // [2, len]
@group(0) @binding(1) var<storage, read> win: array<f32>;
@group(0) @binding(2) var<storage, read> tw: array<vec2f>;
@group(0) @binding(3) var<storage, read_write> y: array<vec2f>;  // [2 frames, 64 k1, 64 n2]
@group(0) @binding(4) var<uniform> p: P;
fn reflect(i: i32, n: i32) -> i32 {
  var j = select(i, -i, i < 0);
  return select(j, 2 * (n - 1) - j, j >= n);
}
@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  let n2 = id.x;
  let k1 = id.y;
  let s = id.z;
  if (n2 >= 64u || k1 >= 64u || s >= 2u * p.frames) { return; }
  let ch = s / p.frames;
  let f = s - ch * p.frames;
  let padded = i32(p.len) + 3072;
  var acc = vec2f(0.0);
  for (var n1 = 0u; n1 < 64u; n1++) {
    let n = n1 * 64u + n2;
    let at = reflect(reflect(i32((f + 2u) * 1024u + n) - 2048, padded) - 1536, i32(p.len));
    let v = mix[ch * p.len + u32(at)] * win[n];
    let t = tw[((k1 * n1) % 64u) * 64u];
    acc += v * vec2f(t.x, -t.y);
  }
  let t = tw[k1 * n2];
  y[(s * 64u + k1) * 64u + n2] = vec2f(acc.x * t.x + acc.y * t.y, acc.y * t.x - acc.x * t.y);
}
`;
/**
* STFT stage B, per (s, k1, k2 < 32): bin k1 + 64 k2 = sum over n2 of stage A times e^(-2 pi i k2 n2 / 64),
* written as the graph's complex-as-channels spectrogram [ch * 2 + (re, im), 2048, frames].
*/
const STFT_B = `
struct P { frames: u32 }
@group(0) @binding(0) var<storage, read> y: array<vec2f>;
@group(0) @binding(1) var<storage, read> tw: array<vec2f>;
@group(0) @binding(2) var<storage, read_write> spec: array<f32>;
@group(0) @binding(3) var<uniform> p: P;
@compute @workgroup_size(32)
fn main(@builtin(global_invocation_id) id: vec3u) {
  let k2 = id.x;
  let k1 = id.y;
  let s = id.z;
  if (k2 >= 32u || k1 >= 64u || s >= 2u * p.frames) { return; }
  var acc = vec2f(0.0);
  for (var n2 = 0u; n2 < 64u; n2++) {
    let v = y[(s * 64u + k1) * 64u + n2];
    let t = tw[((k2 * n2) % 64u) * 64u];
    acc += vec2f(v.x * t.x + v.y * t.y, v.y * t.x - v.x * t.y);
  }
  let ch = s / p.frames;
  let f = s - ch * p.frames;
  let k = k1 + 64u * k2;
  spec[((ch * 2u) * 2048u + k) * p.frames + f] = acc.x;
  spec[((ch * 2u + 1u) * 2048u + k) * p.frames + f] = acc.y;
}
`;
/**
* iSTFT stage A, per (s = ch * frames + f, k1, n2): sum over k2 of the full spectrum's bin k1 + 64 k2
* times e^(+2 pi i k2 n2 / 64), times e^(+2 pi i k1 n2 / 4096). The spectrum is one source's four
* channels of the decoder's output (`source`), scaled back by the input spectrogram's std and mean
* (stats[0], stats[2]); bin 2048 is zero (the graph's pad) and the upper half its Hermitian mirror.
*/
const ISTFT_A = `
struct P { frames: u32, source: u32 }
@group(0) @binding(0) var<storage, read> z: array<f32>;     // [16, 2048, frames]
@group(0) @binding(1) var<storage, read> stats: array<f32>;
@group(0) @binding(2) var<storage, read> tw: array<vec2f>;
@group(0) @binding(3) var<storage, read_write> y: array<vec2f>;
@group(0) @binding(4) var<uniform> p: P;
fn bin(ch: u32, f: u32, k: u32) -> vec2f {
  let kk = select(k, 4096u - k, k > 2048u);
  if (kk == 2048u) { return vec2f(0.0); }
  let base = (p.source * 4u + ch * 2u) * 2048u + kk;
  let re = z[base * p.frames + f] * stats[2] + stats[0];
  let im = z[(base + 2048u) * p.frames + f] * stats[2] + stats[0];
  return select(vec2f(re, im), vec2f(re, -im), k > 2048u);
}
@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  let n2 = id.x;
  let k1 = id.y;
  let s = id.z;
  if (n2 >= 64u || k1 >= 64u || s >= 2u * p.frames) { return; }
  let ch = s / p.frames;
  let f = s - ch * p.frames;
  var acc = vec2f(0.0);
  for (var k2 = 0u; k2 < 64u; k2++) {
    let v = bin(ch, f, k1 + 64u * k2);
    let t = tw[((k2 * n2) % 64u) * 64u];
    acc += vec2f(v.x * t.x - v.y * t.y, v.x * t.y + v.y * t.x);
  }
  let t = tw[k1 * n2];
  y[(s * 64u + k1) * 64u + n2] = vec2f(acc.x * t.x - acc.y * t.y, acc.x * t.y + acc.y * t.x);
}
`;
/** iSTFT stage B, per (s, n = 64 n1 + n2): Re sum over k1 of stage A times e^(+2 pi i k1 n1 / 64), / 4096, times the window. */
const ISTFT_B = `
struct P { frames: u32 }
@group(0) @binding(0) var<storage, read> y: array<vec2f>;
@group(0) @binding(1) var<storage, read> tw: array<vec2f>;
@group(0) @binding(2) var<storage, read> win: array<f32>;
@group(0) @binding(3) var<storage, read_write> out: array<f32>;  // [2 frames, 4096]
@group(0) @binding(4) var<uniform> p: P;
@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  let n2 = id.x;
  let n1 = id.y;
  let s = id.z;
  if (n2 >= 64u || n1 >= 64u || s >= 2u * p.frames) { return; }
  var acc = 0.0;
  for (var k1 = 0u; k1 < 64u; k1++) {
    let v = y[(s * 64u + k1) * 64u + n2];
    let t = tw[((k1 * n1) % 64u) * 64u];
    acc += v.x * t.x - v.y * t.y;
  }
  let n = n1 * 64u + n2;
  out[s * 4096u + n] = acc / 4096.0 * win[n];
}
`;
/**
* The output, per (ch, sample j): the overlap-add of the iSTFT frames at padded position
* 2048 + 1536 + j (frames f + 2, hop 1024), over the window-sum normaliser, plus the time branch's
* same source scaled back by the mix's std and mean (tstats[2], tstats[0]).
*/
const OVERLAP_ADD = `
struct P { frames: u32, len: u32, source: u32, out_at: u32 }
@group(0) @binding(0) var<storage, read> fr: array<f32>;
@group(0) @binding(1) var<storage, read> env: array<f32>;
@group(0) @binding(2) var<storage, read> xt: array<f32>;      // [8, len]
@group(0) @binding(3) var<storage, read> tstats: array<f32>;
@group(0) @binding(4) var<storage, read_write> out: array<f32>; // [2, len] at out_at (one per source asked for)
@group(0) @binding(5) var<uniform> p: P;
@compute @workgroup_size(256)
fn main(@builtin(global_invocation_id) id: vec3u, @builtin(num_workgroups) groups: vec3u) {
  let i = id.x + id.y * groups.x * 256u;
  if (i >= 2u * p.len) { return; }
  let ch = i / p.len;
  let j = i - ch * p.len;
  let pos = 3584u + j;
  var acc = 0.0;
  let last = pos / 1024u;
  for (var jj = select(0u, last - 3u, last >= 3u); jj <= last; jj++) {
    if (jj < 2u || jj >= p.frames + 2u) { continue; }
    let n = pos - jj * 1024u;
    if (n < 4096u) { acc += fr[(ch * p.frames + jj - 2u) * 4096u + n]; }
  }
  let t = xt[(p.source * 2u + ch) * p.len + j] * tstats[2] + tstats[0];
  out[p.out_at + i] = acc / env[1536u + j] + t;
}
`;
//#endregion
//#region src/services/analysis/htdemucsWgsl/runtime.ts
const HTDEMUCS_SEGMENT = 172032;
/** htdemucs' sources, in the graph's order. */
const HTDEMUCS_SOURCES = [
	"drums",
	"bass",
	"other",
	"vocals"
];
const FRAMES = 168;
const BINS = 2048;
const DIM = 512;
const HEADS = 8;
/**
* Heads per attention dispatch, whose scores ([heads, tokens, tokens]) go through one buffer: four
* heads of the frequency branch's 1344 tokens is 29 MB, and a run of dispatches short enough to cut.
*/
const HEADS_PER_DISPATCH = 4;
const product = (shape) => shape.reduce((a, b) => a * b, 1);
/**
* Cost tables by device and graph (the sources and GEMM mode it was built for): kept past a model
* released while idle and loaded again on the same device, so each load is not profiled anew.
*/
const costTables = /* @__PURE__ */ new WeakMap();
var HtdemucsWgsl = class HtdemucsWgsl {
	constructor(device, steps, mixBuffer, outBuffer, owned, graphKey) {
		this.device = device;
		this.steps = steps;
		this.mixBuffer = mixBuffer;
		this.outBuffer = outBuffer;
		this.owned = owned;
		this.reported = false;
		this.dispatches = steps.filter((step) => step.kind === "dispatch").length;
		let tables = costTables.get(device);
		if (!tables) costTables.set(device, tables = /* @__PURE__ */ new Map());
		let costs = tables.get(graphKey);
		if (!costs) tables.set(graphKey, costs = new DispatchCosts(this.dispatches));
		this.costs = costs;
	}
	/** GPU memory this model holds (weights, activations, uniforms), bytes: for a residency budget. */
	get bytes() {
		return this.owned.reduce((sum, buffer) => sum + buffer.size, 0);
	}
	/**
	* Uploads the weights (the .bin as written, f32 or --f16) and builds the whole graph. `source` is
	* which stem a run returns (an index into HTDEMUCS_SOURCES); `sources`, which several (all four
	* for automix), the first returned as left/right.
	*/
	static async create(device, weights, manifest, options = {}) {
		if (manifest.segment !== 172032) throw new Error(`htdemucs weights are for a ${manifest.segment}-sample segment, not ${HTDEMUCS_SEGMENT}`);
		if (options.f16 && !device.features.has("shader-f16")) throw new Error("htdemucs f16 needs a device opened with shader-f16");
		const sources = options.sources ?? [options.source ?? 0];
		if (sources.length === 0 || sources.some((source) => !(source >= 0 && source < HTDEMUCS_SOURCES.length))) throw new Error(`htdemucs sources must be indices into ${HTDEMUCS_SOURCES.join(", ")}, got ${sources.join(", ")}`);
		const mode = options.f16 ? "f16" : "f32";
		const ATTN_SCORES = attnScoresSource(mode);
		const ATTN_OUT = attnOutSource(mode);
		device.pushErrorScope("validation");
		const L = HTDEMUCS_SEGMENT;
		const owned = [];
		const storage = (floats) => {
			const buffer = device.createBuffer({
				size: Math.max(16, Math.ceil(floats) * 4),
				usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_SRC | GPUBufferUsage.COPY_DST
			});
			owned.push(buffer);
			return buffer;
		};
		const weightBuffer = storage(Math.ceil(weights.byteLength / 4));
		device.queue.writeBuffer(weightBuffer, 0, weights.buffer, weights.byteOffset, weights.byteLength);
		const entry = (name) => {
			const found = manifest.tensors[name];
			if (!found) throw new Error(`htdemucs weights: missing tensor ${name}`);
			return found;
		};
		const tensor = (name) => {
			const { byte_offset: offset, shape, dtype } = entry(name);
			const bytes = product(shape) * (dtype === "f16" ? 2 : 4);
			return {
				buffer: weightBuffer,
				offset,
				size: Math.ceil(bytes / 4) * 4
			};
		};
		const isHalf = (name) => entry(name).dtype === "f16";
		const rows = (name) => entry(name).shape[0];
		const twiddles = new Float32Array(TWIDDLE_N * 2);
		for (let j = 0; j < TWIDDLE_N; j += 1) {
			twiddles[j * 2] = Math.cos(2 * Math.PI * j / TWIDDLE_N);
			twiddles[j * 2 + 1] = Math.sin(2 * Math.PI * j / TWIDDLE_N);
		}
		const tw = storage(twiddles.length);
		device.queue.writeBuffer(tw, 0, twiddles);
		const top = 48 * (BINS / 4) * FRAMES;
		const mixBuffer = storage(2 * L);
		const outBuffer = storage(2 * L * sources.length);
		const mixStats = storage(4);
		const specStats = storage(4);
		const scratchStats = storage(4 * BINS);
		const partial = storage(4096);
		const zeros = storage(64);
		const dft = storage(2752512);
		const xin = storage(4 * BINS * FRAMES);
		const stream = storage(top);
		const hidden = storage(top / 8);
		const wide = storage(2 * top);
		const ping = [storage(16 * BINS * FRAMES), storage(16 * BINS * FRAMES)];
		const freqOut = storage(16 * BINS * FRAMES);
		const timeOut = storage(8 * L);
		const frames = storage(1376256);
		const skips = [];
		const tskips = [];
		for (let i = 0; i < 4; i += 1) {
			skips.push(storage(48 * 2 ** i * (BINS / 4 ** (i + 1)) * FRAMES));
			tskips.push(storage(48 * 2 ** i * (L / 4 ** (i + 1))));
		}
		const nf = 1344;
		const nt = L / 256;
		const xf = storage(DIM * nf);
		const xt = storage(DIM * nt);
		const normF = storage(DIM * nf);
		const normT = storage(DIM * nt);
		const otherF = storage(DIM * nf);
		const otherT = storage(DIM * nt);
		const qkvF = storage(3 * DIM * nf);
		const qkvT = storage(3 * DIM * nt);
		const kvF = storage(2 * DIM * nt);
		const kvT = storage(2 * DIM * nf);
		const attF = storage(DIM * nf);
		const attT = storage(DIM * nt);
		const ff = storage(4 * DIM * nf);
		const scores = storage(HEADS_PER_DISPATCH * nf * nf);
		const pipelines = /* @__PURE__ */ new Map();
		const pipeline = (code) => {
			let found = pipelines.get(code);
			if (!found) {
				found = device.createComputePipeline({
					layout: "auto",
					compute: {
						module: device.createShaderModule({ code }),
						entryPoint: "main"
					}
				});
				pipelines.set(code, found);
			}
			return found;
		};
		const uniform = (values) => {
			const data = new Uint32Array(Math.ceil(values.length / 4) * 4);
			data.set(values);
			const buffer = device.createBuffer({
				size: data.byteLength,
				usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
			});
			device.queue.writeBuffer(buffer, 0, data);
			owned.push(buffer);
			return buffer;
		};
		const steps = [];
		/** Where in the network the next dispatches belong, for timing labels ("enc2", "tf3"...). */
		let scope = "input";
		const kernelNames = /* @__PURE__ */ new Map([
			[ADD, "add"],
			[ATTN_OUT, "attn_out"],
			[ATTN_SCORES, "attn_scores"],
			[ATTN_SOFTMAX, "softmax"],
			[GLU, "glu"],
			[GN_GLU_RESIDUAL, "gn_glu"],
			[GN_INPLACE, "gn"],
			[ISTFT_A, "istft_a"],
			[ISTFT_B, "istft_b"],
			[LAYER_NORM, "layer_norm"],
			[NORMALIZE, "normalize"],
			[OVERLAP_ADD, "overlap_add"],
			[STATS_FINAL, "stats_final"],
			[STATS_PARTIAL, "stats"],
			[STFT_A, "stft_a"],
			[STFT_B, "stft_b"]
		]);
		const dispatch = (code, bindings, params, count, detail = "") => {
			const compute = pipeline(code);
			const entries = [...bindings, uniform(params)].map((resource, binding) => ({
				binding,
				resource: resource instanceof GPUBuffer ? { buffer: resource } : resource
			}));
			const label = `${scope} ${kernelNames.get(code) ?? "gemm"}${detail ? ` ${detail}` : ""}`;
			steps.push({
				kind: "dispatch",
				label,
				pipeline: compute,
				group: device.createBindGroup({
					layout: compute.getBindGroupLayout(0),
					entries
				}),
				count
			});
		};
		/** Workgroups of 256 for n elements, folded into two dimensions past the per-dimension limit. */
		const flat = (n) => {
			const groups = Math.ceil(n / 256);
			const x = Math.min(groups, 32768);
			return [
				x,
				Math.ceil(groups / x),
				1
			];
		};
		const stage = (name, buffer, floats) => steps.push({
			kind: "stage",
			name,
			buffer,
			floats
		});
		/** Mean and spread of `groups` groups of c x inner values (element (ch, i) of group g at ch*cs + g*gs + i) into `target`. */
		const statsOf = (input, target, groups, c, inner, cs, gs, final) => {
			const n = c * inner;
			const parts = Math.max(1, Math.min(256, Math.floor(4096 / groups), Math.ceil(n / 16384)));
			dispatch(STATS_PARTIAL, [
				input,
				target,
				partial
			], [
				parts,
				c,
				inner,
				cs,
				gs,
				0
			], [
				parts,
				groups,
				1
			]);
			dispatch(STATS_FINAL, [partial, target], [
				parts,
				n,
				0
			], [
				groups,
				1,
				1
			]);
			dispatch(STATS_PARTIAL, [
				input,
				target,
				partial
			], [
				parts,
				c,
				inner,
				cs,
				gs,
				1
			], [
				parts,
				groups,
				1
			]);
			dispatch(STATS_FINAL, [partial, target], [
				parts,
				n,
				final
			], [
				groups,
				1,
				1
			]);
		};
		/** GroupNorm statistics of [c, h, w]: per h row (`perH`) or of the whole tensor. */
		const groupStats = (input, c, h, w, perH) => {
			if (perH) statsOf(input, scratchStats, h, c, w, h * w, w, 1);
			else statsOf(input, scratchStats, 1, 1, c * h * w, 0, 0, 1);
		};
		/** Conv2d `name` ([cout, cin*kh*kw]) over [cin, hin, win]; returns the output's [h, w]. */
		const conv = (input, name, output, g, flags = 0, side = zeros) => {
			const { sh = 1, sw = 1, ph = 0, pw = 0, dh = 1, dw = 1 } = g;
			const m = rows(`${name}.w`);
			const k = entry(`${name}.w`).shape[1];
			const cin = k / (g.kh * g.kw);
			const hout = Math.floor((g.hin + 2 * ph - dh * (g.kh - 1) - 1) / sh) + 1;
			const wout = Math.floor((g.win + 2 * pw - dw * (g.kw - 1) - 1) / sw) + 1;
			dispatch(gemmSource(isHalf(`${name}.w`), mode), [
				input,
				tensor(`${name}.w`),
				tensor(`${name}.b`),
				side,
				output
			], [
				m,
				k,
				cin,
				g.kh,
				g.kw,
				sh,
				sw,
				ph,
				pw,
				dh,
				dw,
				g.hin,
				g.win,
				hout,
				wout,
				flags
			], [
				Math.ceil(hout * wout / 64),
				Math.ceil(m / 64),
				1
			], name.split(".").slice(1).join("."));
			return [hout, wout];
		};
		/** ConvTranspose `name` along H (axis 0) or W (axis 1) of [cin, hin, win], cropped as the graph does. */
		const convTr = (input, name, output, hin, win, axis, flags) => {
			const m = rows(`${name}.w`);
			const k = entry(`${name}.w`).shape[1];
			const n = axis === 0 ? (hin + 1) * win : hin * (win + 1);
			dispatch(gemmTrSource(isHalf(`${name}.w`), mode), [
				input,
				tensor(`${name}.w`),
				tensor(`${name}.b`),
				output
			], [
				m,
				k,
				k / 2,
				hin,
				win,
				axis,
				flags
			], [
				Math.ceil(n / 64),
				Math.ceil(m / 64),
				1
			], "tr");
		};
		/** DConv's two residual layers on `stream` [c, h, w]; per-h GroupNorm for the frequency branch. */
		const dconv = (prefix, c, h, w, perH) => {
			for (let j = 0; j < 2; j += 1) {
				const p = `${prefix}.dc${j}`;
				const d = 2 ** j;
				const hid = rows(`${p}.c1.w`);
				conv(stream, `${p}.c1`, hidden, {
					hin: h,
					win: w,
					kh: 1,
					kw: 3,
					pw: d,
					dw: d
				});
				groupStats(hidden, hid, h, w, perH);
				dispatch(GN_INPLACE, [
					hidden,
					scratchStats,
					tensor(`${p}.n1.g`),
					tensor(`${p}.n1.b`)
				], [
					hid,
					h,
					w,
					perH ? 1 : 0,
					1
				], flat(hid * h * w));
				conv(hidden, `${p}.c2`, wide, {
					hin: h,
					win: w,
					kh: 1,
					kw: 1
				});
				groupStats(wide, 2 * c, h, w, perH);
				dispatch(GN_GLU_RESIDUAL, [
					wide,
					scratchStats,
					tensor(`${p}.n2.g`),
					tensor(`${p}.n2.b`),
					tensor(`${p}.ls`),
					stream
				], [
					c,
					h,
					w,
					perH ? 1 : 0
				], flat(c * h * w));
			}
		};
		const tIn = timeOut;
		statsOf(mixBuffer, mixStats, 1, 1, 2 * L, 0, 0, 2);
		steps.push({
			kind: "copy",
			from: mixBuffer,
			to: tIn,
			bytes: 2 * L * 4
		});
		dispatch(NORMALIZE, [tIn, mixStats], [2 * L], flat(2 * L));
		dispatch(STFT_A, [
			mixBuffer,
			tensor("stft.window"),
			tw,
			dft
		], [FRAMES, L], [
			1,
			64,
			336
		]);
		dispatch(STFT_B, [
			dft,
			tw,
			xin
		], [FRAMES], [
			1,
			64,
			336
		]);
		statsOf(xin, specStats, 1, 1, 4 * BINS * FRAMES, 0, 0, 2);
		dispatch(NORMALIZE, [xin, specStats], [4 * BINS * FRAMES], flat(4 * BINS * FRAMES));
		stage("norm_spec", xin, 4 * BINS * FRAMES);
		let tCur = tIn;
		let fCur = xin;
		let tLen = L;
		let fBins = BINS;
		for (let i = 0; i < 4; i += 1) {
			const c = 48 * 2 ** i;
			scope = `tenc${i}`;
			const [, tl] = conv(tCur, `tenc${i}.conv`, stream, {
				hin: 1,
				win: tLen,
				kh: 1,
				kw: 8,
				sw: 4,
				pw: 2
			}, 1);
			tLen = tl;
			dconv(`tenc${i}`, c, 1, tLen, false);
			conv(stream, `tenc${i}.rw`, wide, {
				hin: 1,
				win: tLen,
				kh: 1,
				kw: 1
			});
			dispatch(GLU, [
				wide,
				zeros,
				tskips[i]
			], [
				c,
				1,
				tLen,
				0
			], flat(c * tLen));
			stage(`tenc${i}`, tskips[i], c * tLen);
			tCur = tskips[i];
			scope = `enc${i}`;
			const [fb] = conv(fCur, `enc${i}.conv`, stream, {
				hin: fBins,
				win: FRAMES,
				kh: 8,
				kw: 1,
				sh: 4,
				ph: 2
			}, 1);
			fBins = fb;
			dconv(`enc${i}`, c, fBins, FRAMES, true);
			conv(stream, `enc${i}.rw`, wide, {
				hin: fBins,
				win: FRAMES,
				kh: 1,
				kw: 1
			});
			dispatch(GLU, [
				wide,
				i === 0 ? tensor("freq_emb") : zeros,
				skips[i]
			], [
				c,
				fBins,
				FRAMES,
				i === 0 ? 1 : 0
			], flat(c * fBins * FRAMES));
			stage(`enc${i}`, skips[i], c * fBins * FRAMES);
			fCur = skips[i];
		}
		scope = "tf_in";
		conv(skips[3], "up", normF, {
			hin: 1,
			win: nf,
			kh: 1,
			kw: 1
		});
		conv(tskips[3], "up_t", normT, {
			hin: 1,
			win: nt,
			kh: 1,
			kw: 1
		});
		dispatch(LAYER_NORM, [
			normF,
			tensor("norm_in.g"),
			tensor("norm_in.b"),
			tensor("pos"),
			xf
		], [
			DIM,
			nf,
			1
		], [
			Math.ceil(nf / 64),
			1,
			1
		]);
		dispatch(LAYER_NORM, [
			normT,
			tensor("norm_in_t.g"),
			tensor("norm_in_t.b"),
			tensor("pos_t"),
			xt
		], [
			DIM,
			nt,
			1
		], [
			Math.ceil(nt / 64),
			1,
			1
		]);
		stage("tf_in", xf, DIM * nf);
		stage("tf_in_t", xt, DIM * nt);
		const layerNorm = (input, name, output, n) => dispatch(LAYER_NORM, [
			input,
			tensor(`${name}.g`),
			tensor(`${name}.b`),
			zeros,
			output
		], [
			DIM,
			n,
			0
		], [
			Math.ceil(n / 64),
			1,
			1
		]);
		const linear = (input, name, output, n, flags = 0, side = zeros) => conv(input, name, output, {
			hin: 1,
			win: n,
			kh: 1,
			kw: 1
		}, flags, side);
		/** Scores, softmax and weighted sum, HEADS_PER_DISPATCH heads at a time through `scores`. */
		const attention = (q, kv, out, nq, nk, rowsQ, rowsK, rowsV) => {
			for (let head = 0; head < HEADS; head += HEADS_PER_DISPATCH) {
				const heads = `heads ${head}-${head + HEADS_PER_DISPATCH - 1}`;
				dispatch(ATTN_SCORES, [
					q,
					kv,
					scores
				], [
					nq,
					nk,
					rowsQ,
					rowsK,
					head
				], [
					Math.ceil(nk / 64),
					Math.ceil(nq / 64),
					HEADS_PER_DISPATCH
				], heads);
				const rowCount = HEADS_PER_DISPATCH * nq;
				const x = Math.min(rowCount, 32768);
				dispatch(ATTN_SOFTMAX, [scores], [nk], [
					x,
					Math.ceil(rowCount / x),
					1
				], heads);
				dispatch(ATTN_OUT, [
					scores,
					kv,
					out
				], [
					nq,
					nk,
					rowsV,
					head
				], [
					1,
					Math.ceil(nq / 64),
					HEADS_PER_DISPATCH
				], heads);
			}
		};
		/** The feed-forward half and norm_out of layer `p` on stream x. */
		const feedForward = (x, p, n, norm) => {
			layerNorm(x, `${p}.nf`, norm, n);
			linear(norm, `${p}.ff1`, ff, n, 1);
			linear(ff, `${p}.ff2`, x, n, 2, tensor(`${p}.g2`));
			statsOf(x, scratchStats, 1, 1, DIM * n, 0, 0, 1);
			dispatch(GN_INPLACE, [
				x,
				scratchStats,
				tensor(`${p}.no.g`),
				tensor(`${p}.no.b`)
			], [
				DIM,
				1,
				n,
				0,
				0
			], flat(DIM * n));
		};
		for (let layer = 0; layer < 5; layer += 1) {
			const pf = `tf${layer}`;
			const pt = `tft${layer}`;
			scope = pf;
			if (layer % 2 === 0) for (const [x, p, n, norm, qkv, att] of [[
				xf,
				pf,
				nf,
				normF,
				qkvF,
				attF
			], [
				xt,
				pt,
				nt,
				normT,
				qkvT,
				attT
			]]) {
				layerNorm(x, `${p}.n1`, norm, n);
				linear(norm, `${p}.qkv`, qkv, n);
				attention(qkv, qkv, att, n, n, 0, DIM, 2 * DIM);
				linear(att, `${p}.out`, x, n, 2, tensor(`${p}.g1`));
				feedForward(x, p, n, norm);
			}
			else {
				layerNorm(xf, `${pf}.n1`, normF, nf);
				linear(normF, `${pf}.q`, qkvF, nf);
				layerNorm(xt, `${pf}.nkv`, otherT, nt);
				linear(otherT, `${pf}.kv`, kvF, nt);
				layerNorm(xt, `${pt}.n1`, normT, nt);
				linear(normT, `${pt}.q`, qkvT, nt);
				layerNorm(xf, `${pt}.nkv`, otherF, nf);
				linear(otherF, `${pt}.kv`, kvT, nf);
				attention(qkvF, kvF, attF, nf, nt, 0, 0, DIM);
				attention(qkvT, kvT, attT, nt, nf, 0, 0, DIM);
				linear(attF, `${pf}.out`, xf, nf, 2, tensor(`${pf}.g1`));
				linear(attT, `${pt}.out`, xt, nt, 2, tensor(`${pt}.g1`));
				feedForward(xf, pf, nf, normF);
				feedForward(xt, pt, nt, normT);
			}
			stage(`tf${layer}`, xf, DIM * nf);
			stage(`tft${layer}`, xt, DIM * nt);
		}
		let cur = ping[0];
		scope = "dec0";
		linear(xf, "down", cur, nf);
		for (let i = 0; i < 4; i += 1) {
			const c = 48 * 2 ** (3 - i);
			scope = `dec${i}`;
			const plane = fBins * FRAMES;
			dispatch(ADD, [cur, skips[3 - i]], [c * plane], flat(c * plane));
			conv(cur, `dec${i}.rw`, wide, {
				hin: fBins,
				win: FRAMES,
				kh: 3,
				kw: 3,
				ph: 1,
				pw: 1
			});
			dispatch(GLU, [
				wide,
				zeros,
				stream
			], [
				c,
				fBins,
				FRAMES,
				0
			], flat(c * plane));
			dconv(`dec${i}`, c, fBins, FRAMES, true);
			const next = i === 3 ? freqOut : ping[(i + 1) % 2];
			convTr(stream, `dec${i}.tr`, next, fBins, FRAMES, 0, i === 3 ? 0 : 1);
			fBins *= 4;
			stage(`dec${i}`, next, rows(`dec${i}.tr.w`) / 4 * fBins * FRAMES);
			cur = next;
		}
		cur = ping[0];
		scope = "tdec0";
		linear(xt, "down_t", cur, nt);
		for (let i = 0; i < 4; i += 1) {
			const c = 48 * 2 ** (3 - i);
			scope = `tdec${i}`;
			dispatch(ADD, [cur, tskips[3 - i]], [c * tLen], flat(c * tLen));
			conv(cur, `tdec${i}.rw`, wide, {
				hin: 1,
				win: tLen,
				kh: 1,
				kw: 3,
				pw: 1
			});
			dispatch(GLU, [
				wide,
				zeros,
				stream
			], [
				c,
				1,
				tLen,
				0
			], flat(c * tLen));
			dconv(`tdec${i}`, c, 1, tLen, false);
			const next = i === 3 ? timeOut : ping[(i + 1) % 2];
			convTr(stream, `tdec${i}.tr`, next, 1, tLen, 1, i === 3 ? 0 : 1);
			tLen *= 4;
			stage(`tdec${i}`, next, rows(`tdec${i}.tr.w`) / 4 * tLen);
			cur = next;
		}
		scope = "output";
		sources.forEach((source, index) => {
			dispatch(ISTFT_A, [
				freqOut,
				specStats,
				tw,
				dft
			], [FRAMES, source], [
				1,
				64,
				336
			], HTDEMUCS_SOURCES[source]);
			dispatch(ISTFT_B, [
				dft,
				tw,
				tensor("istft.window"),
				frames
			], [FRAMES], [
				1,
				64,
				336
			], HTDEMUCS_SOURCES[source]);
			dispatch(OVERLAP_ADD, [
				frames,
				tensor("istft.env"),
				timeOut,
				mixStats,
				outBuffer
			], [
				FRAMES,
				L,
				source,
				index * 2 * L
			], flat(2 * L), HTDEMUCS_SOURCES[source]);
			if (index < sources.length - 1) stage(`out_${HTDEMUCS_SOURCES[source]}`, outBuffer, 2 * L * (index + 1));
		});
		stage("out", outBuffer, 2 * L * sources.length);
		const invalid = await device.popErrorScope();
		if (invalid) {
			owned.forEach((buffer) => buffer.destroy());
			throw new Error(`htdemucs graph rejected: ${invalid.message}`);
		}
		const model = new HtdemucsWgsl(device, steps, mixBuffer, outBuffer, owned, `${sources.join(",")}|${mode}`);
		await device.queue.onSubmittedWorkDone();
		return model;
	}
	/**
	* One segment: `left` and `right` of exactly HTDEMUCS_SEGMENT samples at 44.1 kHz. `slice` cuts
	* the run into several submits so the visualizer gets frames in between (the GPU only switches
	* work between command buffers): 'stage' at every stage boundary, 'dispatch' after every
	* dispatch, each waited for; 'paced' into slices of about `pacing.sliceMs` of GPU time by the
	* measured cost of each dispatch, let go as gpuSlices.ts' createSliceQueue does. A paced run
	* before the cost table is ready (and every one on a device without timestamp-query) is cut at
	* the stage boundaries instead, and profiled. Results are identical whatever the slicing.
	*/
	async run(left, right, options = {}) {
		const L = HTDEMUCS_SEGMENT;
		if (left.length !== L || right.length !== L) throw new Error(`htdemucs segment must be ${L} samples per channel, got ${left.length} and ${right.length}`);
		const { device } = this;
		device.queue.writeBuffer(this.mixBuffer, 0, left.buffer, left.byteOffset, left.byteLength);
		device.queue.writeBuffer(this.mixBuffer, L * 4, right.buffer, right.byteOffset, right.byteLength);
		const slice = options.slice ?? "none";
		const paced = slice === "paced";
		const pacing = paced ? options.pacing ?? DEFAULT_PACING : SERIAL_PACING;
		let noTimestamps = false;
		if (paced && this.costs.wanted && (!device.features.has("timestamp-query") || this.dispatches * 2 > 4096)) {
			this.costs.giveUp();
			noTimestamps = true;
		}
		const querySet = paced && this.costs.wanted ? device.createQuerySet({
			type: "timestamp",
			count: this.dispatches * 2
		}) : null;
		const cuts = paced ? this.costs.cutsFor(pacing.sliceMs) : null;
		const queue = createSliceQueue(device.queue, paced && !cuts ? {
			...pacing,
			inFlight: 1
		} : pacing);
		let encoder = device.createCommandEncoder();
		let pass = null;
		/** Whether the encoder holds anything since the last submit. */
		let recorded = false;
		const readbacks = [];
		const submit = async (last = false) => {
			pass?.end();
			pass = null;
			const commands = encoder.finish();
			encoder = device.createCommandEncoder();
			recorded = false;
			const started = performance.now();
			await queue.submit(commands, last);
			return performance.now() - started;
		};
		const timings = [];
		let lastLabel = "";
		let index = 0;
		const wallStarted = performance.now();
		for (const step of this.steps) {
			if (slice === "dispatch" && pass) {
				const took = await submit();
				if (options.timings) timings.push({
					label: lastLabel,
					ms: took
				});
			}
			if (step.kind === "dispatch") {
				if (cuts?.has(index) && recorded) await submit();
				lastLabel = step.label;
				if (querySet) {
					pass?.end();
					pass = encoder.beginComputePass({ timestampWrites: {
						querySet,
						beginningOfPassWriteIndex: index * 2,
						endOfPassWriteIndex: index * 2 + 1
					} });
				}
				pass ??= encoder.beginComputePass();
				pass.setPipeline(step.pipeline);
				pass.setBindGroup(0, step.group);
				pass.dispatchWorkgroups(...step.count);
				index += 1;
				recorded = true;
				continue;
			}
			if (step.kind === "copy") {
				pass?.end();
				pass = null;
				encoder.copyBufferToBuffer(step.from, 0, step.to, 0, step.bytes);
				recorded = true;
				continue;
			}
			if ((slice === "stage" || paced && !cuts) && step.name !== "out" && recorded) await submit();
			if (!options.stages && step.name !== "out") continue;
			pass?.end();
			pass = null;
			const readback = device.createBuffer({
				size: step.floats * 4,
				usage: GPUBufferUsage.MAP_READ | GPUBufferUsage.COPY_DST
			});
			encoder.copyBufferToBuffer(step.buffer, 0, readback, 0, step.floats * 4);
			readbacks.push({
				name: step.name,
				buffer: readback
			});
		}
		let timestamps = null;
		if (querySet) {
			pass?.end();
			pass = null;
			const bytes = this.dispatches * 16;
			const resolved = device.createBuffer({
				size: bytes,
				usage: GPUBufferUsage.QUERY_RESOLVE | GPUBufferUsage.COPY_SRC
			});
			timestamps = device.createBuffer({
				size: bytes,
				usage: GPUBufferUsage.MAP_READ | GPUBufferUsage.COPY_DST
			});
			encoder.resolveQuerySet(querySet, 0, this.dispatches * 2, resolved, 0);
			encoder.copyBufferToBuffer(resolved, 0, timestamps, 0, bytes);
			await submit(true);
			resolved.destroy();
			querySet.destroy();
		} else await submit(true);
		const wallMs = performance.now() - wallStarted;
		let costs;
		if (timestamps) {
			await timestamps.mapAsync(GPUMapMode.READ);
			this.costs.record(durationsFromTicks(new BigInt64Array(timestamps.getMappedRange()), this.dispatches));
			timestamps.destroy();
		}
		const table = paced ? this.costs.costs : null;
		if (table && !this.reported) {
			costs = costSummary(table, pacing.sliceMs);
			this.reported = true;
		}
		if (paced && this.costs.unusable) noTimestamps = true;
		const stages = {};
		for (const { name, buffer } of readbacks) {
			await buffer.mapAsync(GPUMapMode.READ);
			stages[name] = new Float32Array(buffer.getMappedRange().slice(0));
			buffer.destroy();
		}
		const out = stages.out;
		if (!options.stages) delete stages.out;
		const stems = Array.from({ length: out.length / (2 * L) }, (_, index) => ({
			left: out.subarray(index * 2 * L, index * 2 * L + L),
			right: out.subarray(index * 2 * L + L, (index + 1) * 2 * L)
		}));
		return {
			left: stems[0].left,
			right: stems[0].right,
			stems,
			gpuMs: queue.waitedMs,
			wallMs,
			slices: queue.slices,
			...paced ? { paced: {
				slices: queue.slices,
				sliceMs: pacing.sliceMs,
				byCosts: cuts !== null,
				inFlight: cuts ? pacing.inFlight : 1,
				pacedInFlight: pacing.inFlight,
				roundTripMs: median(queue.roundTrips),
				...costs ? { costs } : {},
				...noTimestamps ? { noTimestamps } : {}
			} } : {},
			...options.stages ? { stages } : {},
			...options.timings ? { timings } : {}
		};
	}
	destroy() {
		this.owned.forEach((buffer) => buffer.destroy());
	}
};
//#endregion
//#region src/workers/beatThisGpu.worker.ts
const models = /* @__PURE__ */ new Map();
let htdemucs = null;
let device = null;
let deviceLabel = "";
/** The adapter's vendor and architecture alone, without deviceLabel's precision suffix. */
let deviceName = "";
let f16 = false;
/** Why the device went away, once it has; every later request is answered with it. */
let lost = null;
/** The display's frames, as this worker sees them: what a paced slice is let go at, and sized by. */
const frames = createFrameClock(typeof self.requestAnimationFrame === "function" ? (callback) => self.requestAnimationFrame(callback) : void 0);
/**
* Slices queued on the GPU at once. On macOS (Metal) a slice's completion comes back as soon as the
* GPU is done, so one at a time, each waited for, costs next to nothing and keeps the picture's
* share largest (the M4 numbers in beatThisGpu.ts). Elsewhere - Dawn on D3D12 measured, Vulkan
* assumed alike - the completion can come back frames late while the visualizer presents, so up to
* four are kept queued and the next goes at the next frame instead of waiting for it.
*/
const IN_FLIGHT = /Mac/.test(navigator.platform) ? 1 : 4;
/** The pacing for the next run, sized by the display frame seen so far. */
const pacing = () => ({
	sliceMs: sliceMsForFrame(frames.frameMs),
	inFlight: IN_FLIGHT,
	frame: frames.next
});
/** The device, made on the first load. A failure here is the machine's, not a model's. */
const openDevice = async () => {
	if (device) return device;
	if (!navigator.gpu) throw new Error("no WebGPU in this worker");
	const adapter = await navigator.gpu.requestAdapter({ powerPreference: "high-performance" });
	if (!adapter) throw new Error("no WebGPU adapter");
	f16 = adapter.features.has("shader-f16");
	const requiredFeatures = [];
	if (f16) requiredFeatures.push("shader-f16");
	if (adapter.features.has("timestamp-query")) requiredFeatures.push("timestamp-query");
	const opened = await adapter.requestDevice({ requiredFeatures });
	opened.lost.then((info) => {
		lost = `device lost (${info.reason}): ${info.message}`;
		models.clear();
		htdemucs = null;
	});
	deviceName = `${adapter.info.vendor} ${adapter.info.architecture}`;
	deviceLabel = `${deviceName}${f16 ? " f16" : ""}`;
	device = opened;
	return opened;
};
self.onmessage = async (event) => {
	const request = event.data;
	try {
		if (request.kind === "load") {
			let opened;
			try {
				opened = await openDevice();
			} catch (error) {
				self.postMessage({
					id: request.id,
					error: String(error?.message ?? error),
					scope: "device"
				});
				return;
			}
			if (request.model === "htdemucs") {
				if (!htdemucs) try {
					htdemucs = await HtdemucsWgsl.create(opened, request.weights, request.manifest, { sources: [
						0,
						1,
						2,
						3
					] });
				} catch (error) {
					self.postMessage({
						id: request.id,
						error: String(error?.message ?? error),
						scope: "model"
					});
					return;
				}
				self.postMessage({
					id: request.id,
					result: `${deviceName} f32`,
					bytes: htdemucs?.bytes
				});
				return;
			}
			if (!models.has(request.model)) try {
				models.set(request.model, await BeatThisWgsl.create(opened, request.weights, request.manifest, { f16: f16 ? "storage" : void 0 }));
			} catch (error) {
				self.postMessage({
					id: request.id,
					error: String(error?.message ?? error),
					scope: "model"
				});
				return;
			}
			self.postMessage({
				id: request.id,
				result: deviceLabel,
				bytes: models.get(request.model)?.bytes
			});
			return;
		}
		if (request.kind === "percussive") {
			let opened;
			try {
				opened = await openDevice();
			} catch (error) {
				self.postMessage({
					id: request.id,
					error: String(error?.message ?? error),
					scope: "device"
				});
				return;
			}
			if (lost) throw new Error(lost);
			const energy = await runPercussiveEnergy(opened, request.mel, request.frames, pacing());
			self.postMessage({
				id: request.id,
				result: energy
			}, { transfer: [energy.percussive.buffer, energy.total.buffer] });
			return;
		}
		if (request.kind === "separate") {
			if (lost) throw new Error(lost);
			if (!htdemucs) throw new Error("htdemucs not loaded");
			const result = await htdemucs.run(request.left, request.right, {
				slice: "paced",
				pacing: pacing()
			});
			const { stems } = result;
			self.postMessage({
				id: request.id,
				result: {
					stems,
					paced: result.paced
				}
			}, { transfer: [stems[0].left.buffer] });
			return;
		}
		if (request.kind === "unload") {
			if (request.model === "htdemucs") {
				htdemucs?.destroy();
				htdemucs = null;
			} else {
				models.get(request.model)?.destroy();
				models.delete(request.model);
			}
			self.postMessage({
				id: request.id,
				result: true
			});
			return;
		}
		if (request.kind === "dispose") {
			for (const model of models.values()) model.destroy();
			models.clear();
			htdemucs?.destroy();
			htdemucs = null;
			device?.destroy();
			self.postMessage({
				id: request.id,
				result: true
			});
			return;
		}
		const model = models.get(request.model);
		const beat = [];
		const downbeat = [];
		/** The first chunk's pacing, or the one whose run completed the cost table: for the page's log. */
		let paced;
		for (const chunk of request.chunks) {
			if (lost) throw new Error(lost);
			if (!model) throw new Error(`${request.model} not loaded`);
			const result = await model.run(chunk, {
				slice: "paced",
				pacing: pacing()
			});
			if (!paced || result.paced?.costs) paced = result.paced;
			beat.push(result.beat.slice());
			downbeat.push(result.downbeat.slice());
		}
		let percussive;
		if (request.percussive && device && !lost) try {
			percussive = await runPercussiveEnergy(device, request.percussive.mel, request.percussive.frames, pacing());
		} catch (error) {
			console.warn(`[beat-this-gpu] percussive energy failed: ${error?.message ?? error}`);
		}
		const tracks = [
			...beat,
			...downbeat,
			...percussive ? [percussive.percussive, percussive.total] : []
		];
		self.postMessage({
			id: request.id,
			result: {
				beat,
				downbeat,
				percussive,
				paced
			}
		}, { transfer: tracks.map((track) => track.buffer) });
	} catch (error) {
		self.postMessage({
			id: request.id,
			error: String(error?.message ?? error)
		});
	}
};
//#endregion
