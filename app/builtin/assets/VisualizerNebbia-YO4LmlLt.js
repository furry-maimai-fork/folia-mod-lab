import { r as __toESM } from "./rolldown-runtime-DC62tzP2.js";
import { t as require_react } from "./react-DGJh82ui.js";
import { Mt as require_jsx_runtime, Nt as useTranslation } from "./urlBackground-DWGA5EF_.js";
import { r as parseColorChannels } from "./colorMix-18bH04yK.js";
import { r as getLineRenderEndTime } from "./renderHints-Pal4_3Wz.js";
import { r as getDrumHits } from "./drumHits-c3jXkrFr.js";
import { u as resolveLyricPixelRatio } from "./lyricRenderQuality-DBrYt9RT.js";
import { a as beatEffectPartId, n as BEAT_EFFECT_IDS } from "./beatEffects-C9kXXtqz.js";
import { i as mixVisualizerSeed, r as hashVisualizerSeed, t as createVisualizerRng } from "./visualizerSeedHash-QUinXl6C.js";
import { t as buildLineGraphemeTimeline } from "./graphemeTiming-IA4FA-oV.js";
import { Bn as getBeatFxHeard, Dt as nebbiaSeesThrough, F as resolveThemeFontStack, G as segmentLyricWords, I as resolveThemeFontWeight, In as getBeatEffectStrength, J as getVocalEnvelope, Jn as isBeatFxReady, Kn as isBeatEffectPlaying, Q as loadLucideIcons, Rn as getBeatFxEvents, et as resolveLucideIconNames, kt as DEFAULT_NEBBIA_TUNING, nt as useFirstFrameDrawn, rt as ARRIVING_MARK, tt as resolveLucideIconNode } from "./stage-BQwVm3pe.js";
import { a as useVisualizerRuntime } from "./runtime-C_wMBAjk.js";
import { t as VisualizerShell } from "./VisualizerShell-DnxgBb7T.js";
import { t as useLyricRenderQuality } from "./useLyricRenderQuality-BTAps2mZ.js";
import { t as VisualizerSubtitleOverlay } from "./VisualizerSubtitleOverlay-DslAeK0B.js";
import { t as resolveSubtitleFontSizes } from "./subtitleFontSizes-DrbwP1Zd.js";
import { t as useVisualizerSongCommit } from "./songHandover-DcCWhlD9.js";
import { _ as smooth, a as NebbiaSnowGl, c as buildFlakeAtlas, d as NebbiaSegments, f as segDist, g as clamp, h as NEBBIA_FIXED, i as NebbiaFireflies, l as buildFlakeKind, m as MASK_SCALE, n as canRenderFogToFloat, o as FLAKE_FILL, p as makeTex, r as NebbiaFireflyGl, s as FLAKE_R, t as NebbiaProgramBuild, u as NebbiaMaskGl } from "./nebbiaPrograms-CVh2T4Fj.js";
//#region src/components/visualizer/nebbia/nebbiaChars.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var ICON_PREFIX = "icon:";
var isIconChar = (ch) => ch.startsWith(ICON_PREFIX);
var EMOJI_ICON = {
	"❤": "Heart",
	"♥": "Heart",
	"💗": "Heart",
	"⭐": "Star",
	"★": "Star",
	"☆": "Star",
	"🌙": "Moon",
	"☀": "Sun",
	"🌞": "Sun",
	"🎵": "Music",
	"♪": "Music2",
	"🎶": "Music",
	"🌸": "Flower",
	"✿": "Flower2",
	"🌷": "Flower2",
	"✨": "Sparkles",
	"☁": "Cloud",
	"🌧": "CloudRain",
	"☂": "Umbrella",
	"☔": "Umbrella",
	"🐱": "Cat",
	"😊": "Smile",
	"🙂": "Smile",
	"❄": "Snowflake",
	"🍃": "Leaf",
	"🌿": "Leaf",
	"🪶": "Feather"
};
/** 主题没有给图标时，句尾随手画的图标从这里挑。 */
var NEBBIA_DEFAULT_DOODLES = [
	"Heart",
	"Star",
	"Moon",
	"Music",
	"Flower",
	"Sparkles",
	"CloudRain",
	"Umbrella",
	"Smile",
	"Leaf"
];
/** 歌词里出现的 emoji 要用到的图标名（换歌前先加载好）。 */
var collectEmojiIcons = (lines) => {
	const out = /* @__PURE__ */ new Set();
	for (const line of lines) for (const ch of line.fullText.replace(/[️‍]/g, "")) if (EMOJI_ICON[ch]) out.add(EMOJI_ICON[ch]);
	return [...out];
};
var toChar = (grapheme) => {
	const bare = grapheme.replace(/[️‍]/g, "");
	return EMOJI_ICON[bare] ? ICON_PREFIX + EMOJI_ICON[bare] : bare;
};
var groupWords = (line, graphemes, chars) => {
	const starts = [];
	let offset = 0;
	for (const g of graphemes) {
		starts.push(offset);
		offset += g.length;
	}
	const indexAt = (unit) => {
		let k = 0;
		while (k + 1 < starts.length && starts[k + 1] <= unit) k += 1;
		return k;
	};
	const words = [];
	for (const seg of segmentLyricWords(line)) {
		if (!seg.segment.trim()) continue;
		const from = indexAt(seg.index), to = indexAt(seg.index + seg.segment.length - 1);
		let run = [];
		for (let k = from; k <= to; k += 1) {
			if (!chars[k].ch.trim()) continue;
			if (isIconChar(chars[k].ch)) {
				if (run.length) words.push(run);
				words.push([k]);
				run = [];
			} else run.push(k);
		}
		if (run.length) words.push(run);
	}
	return words;
};
/**
* 整首歌的逐字序列。seed 决定哪些句子句尾画图标、画哪个；doodle 是概率；doodles 是可用的图标名
* （主题的，或默认的），空的时候不画。
*/
var buildNebbiaLines = (lines, seed, doodle, doodles) => {
	const base = hashVisualizerSeed(String(seed));
	return lines.map((line, index) => {
		const timeline = buildLineGraphemeTimeline(line);
		const chars = timeline.map((g) => ({
			ch: toChar(g.char),
			t: g.startTime,
			d: Math.max(0, g.endTime - g.startTime)
		}));
		const words = groupWords(line, timeline.map((g) => g.char), chars);
		const end = Math.max(line.startTime, getLineRenderEndTime(line));
		const next = lines[index + 1]?.startTime ?? Infinity;
		const rng = createVisualizerRng(base + Math.imul(index + 1, 977) + 31 >>> 0);
		const last = chars[chars.length - 1];
		if (last && doodles.length && !chars.some((c) => isIconChar(c.ch)) && rng() < doodle) {
			const at = last.t + last.d;
			chars.push({
				ch: " ",
				t: at,
				d: 0
			}, {
				ch: ICON_PREFIX + doodles[Math.floor(rng() * doodles.length)],
				t: at + .08,
				d: 1.1
			});
			words.push([chars.length - 1]);
		}
		return {
			chars,
			words,
			t: line.startTime,
			end,
			next
		};
	});
};
//#endregion
//#region src/components/visualizer/nebbia/nebbiaCredits.ts
/** 最后一句唱完后多久开写曲名。 */
var CREDITS_DELAY = 2.5;
var graphemes = (text) => {
	const seg = typeof Intl !== "undefined" && "Segmenter" in Intl ? new Intl.Segmenter(void 0, { granularity: "grapheme" }) : null;
	return seg ? [...seg.segment(text)].map((s) => s.segment) : [...text];
};
/**
* 一段文字的词：按 Intl 分词（中日文曲名中间没有空格，只按空格切会只有一块，排版就没法分两行），
* 没有分词器时按空格切。返回每个词的字素下标。
*/
var wordsOf = (text, chars) => {
	const starts = [];
	let offset = 0;
	for (const g of chars) {
		starts.push(offset);
		offset += g.length;
	}
	const words = [];
	const seg = typeof Intl !== "undefined" && "Segmenter" in Intl ? new Intl.Segmenter(void 0, { granularity: "word" }) : null;
	const pieces = seg ? [...seg.segment(text)].map((p) => ({
		at: p.index,
		text: p.segment
	})) : [...text.matchAll(/\S+/g)].map((m) => ({
		at: m.index ?? 0,
		text: m[0]
	}));
	for (const p of pieces) {
		if (!p.text.trim()) continue;
		const run = starts.flatMap((u, i) => u >= p.at && u < p.at + p.text.length && chars[i].trim() ? [i] : []);
		if (run.length) words.push(run);
	}
	return words;
};
/** 一段文字做成一句：字间隔开一点时间（真正的书写节奏由场景排）。 */
var creditLine = (text, t, credits) => {
	const gs = graphemes(text);
	const chars = gs.map((ch, i) => ({
		ch,
		t: t + i * .1,
		d: .5
	}));
	const last = chars[chars.length - 1];
	return {
		chars,
		words: wordsOf(text, gs),
		t,
		end: last ? last.t + last.d : t,
		next: Infinity,
		credits
	};
};
/** 在整首歌词后面接上片尾两句（没有歌词或没有曲名时不加）。歌手写在曲名写完之后，由场景对齐。 */
var appendNebbiaCredits = (source, title, artist) => {
	const name = title?.trim();
	if (!source.length || !name) return source;
	const at = Math.max(...source.map((l) => l.end)) + CREDITS_DELAY;
	const out = source.map((l, i) => i === source.length - 1 ? {
		...l,
		next: Math.min(l.next, at)
	} : l);
	const titleLine = creditLine(name, at, "title");
	out.push(titleLine);
	const by = artist?.trim();
	if (by) out.push(creditLine(by, titleLine.end + .2, "artist"));
	return out;
};
//#endregion
//#region src/components/visualizer/nebbia/nebbiaDropSpring.ts
/** 振子对应的可见半径（CSS 像素）和固有频率（Hz）。 */
var RADII = [
	1.5,
	3,
	5,
	8
];
var FREQ = [
	11,
	8,
	5.5,
	3.6
];
var ZETA = .18;
/** 玻璃位移在屏幕上只有车身位移的 0.35（nebbiaFrameUniforms.ts 的 glassShift），水珠被甩开的幅度放大一点才看得出。 */
var GLASS = .35;
var PIN_R = 2.5;
/** 积分步长和二阶差分的间隔（秒）。 */
var STEP$1 = 1 / 480;
var NebbiaDropSpring = class {
	constructor() {
		this.u = RADII.map(() => [0, 0]);
		this.v = RADII.map(() => [0, 0]);
		this.last = -1;
	}
	/** 推进到 now：`shakeAt(t)` 是车身在 t 时刻的位移。frozen 时只记下时刻。 */
	step(now, frozen, shakeAt) {
		const from = this.last;
		this.last = now;
		if (frozen || from < 0 || now <= from) return;
		let t = Math.max(from, now - .1);
		while (t < now) {
			const h = Math.min(STEP$1, now - t);
			const g0 = shakeAt(t - STEP$1), g1 = shakeAt(t), g2 = shakeAt(t + STEP$1);
			for (let axis = 0; axis < 2; axis += 1) {
				const acc = -3 * GLASS * (g2[axis] - 2 * g1[axis] + g0[axis]) / (STEP$1 * STEP$1);
				RADII.forEach((_, i) => {
					const w = FREQ[i] * Math.PI * 2;
					const a = acc - 2 * ZETA * w * this.v[i][axis] - w * w * this.u[i][axis];
					this.v[i][axis] += a * h;
					this.u[i][axis] += this.v[i][axis] * h;
				});
			}
			t += h;
		}
	}
	/** 半径 r 的水珠这一帧相对玻璃的偏移 [dx, dy]，和顺着甩动方向的拉长量（正 = 竖着拉长）。 */
	offset(r) {
		let i = 0;
		while (i < RADII.length - 2 && r > RADII[i + 1]) i += 1;
		const f = clamp((r - RADII[i]) / (RADII[i + 1] - RADII[i]));
		const free = clamp((r - PIN_R) / 3.5);
		const dx = (this.u[i][0] + (this.u[i + 1][0] - this.u[i][0]) * f) * free;
		const dy = (this.u[i][1] + (this.u[i + 1][1] - this.u[i][1]) * f) * free;
		return [
			dx,
			dy,
			clamp((Math.abs(dy) - Math.abs(dx) * .5) / Math.max(r, 1) * .12, -.25, .35)
		];
	}
};
//#endregion
//#region src/components/visualizer/nebbia/nebbiaDrops.ts
/** 偏移超过这么多像素才算甩出印子（每颗水珠都算，印子宽跟着水珠大小走）；回到这么近以内算停下。 */
var SMEAR_MIN = .6;
var SMEAR_REST = .3;
/** 风把下淌的水珠往后推：每往下 1 像素横向挪多少。 */
var windDrift = (dy, busSpeed) => -dy * NEBBIA_FIXED.wind * busSpeed;
var NebbiaGlassMotion = class {
	constructor() {
		this.drops = [];
		this.trails = [];
		this.smears = [];
		this.fieldDrops = [];
		this.bumps = [];
		this.nextBump = 0;
		this.rng = createVisualizerRng(777);
		this.now = 0;
		this.H = 0;
		this.lastTrigger = -Infinity;
		this.spring = new NebbiaDropSpring();
		this.bump = 1;
	}
	/** 雾上的凝结水珠：下半部分略多略大。 */
	buildField(W, H) {
		const rnd = createVisualizerRng(4242), n = Math.round(W * H / 2200 * NEBBIA_FIXED.fieldDrops);
		this.fieldDrops = [];
		for (let i = 0; i < n; i += 1) {
			const w = rnd() < .12 ? 40 + rnd() * 34 : 14 + rnd() ** 1.4 * 22;
			const sp = rnd() * .25;
			const x = rnd() * W, y = H * (1 - rnd() ** 1.25);
			this.fieldDrops.push({
				x,
				y,
				hx: x,
				hy: y,
				w: w * (1 + sp * .5),
				h: w * (1 + sp),
				phase: rnd() * 6.28,
				fall: null,
				smear: null
			});
		}
		this.trails.length = 0;
		this.smears.length = 0;
		this.H = H;
	}
	/** 每帧开头：清空实例，按时间偶尔颠一下（`randomBumps` 为 false 时颠簸跟鼓点，由外面 trigger）。paused 时不颠。 */
	beginFrame(now, paused, randomBumps = true) {
		this.now = now;
		this.drops.length = 0;
		this.spring.step(now, paused, (t) => this.shakeAt(t));
		if (paused || !randomBumps || this.bump <= 0 || NEBBIA_FIXED.bumpRate <= 0) return;
		if (now > this.nextBump) {
			if (this.nextBump > 0) this.trigger(now, .5 + this.rng() * .7);
			this.nextBump = now + (3 + this.rng() * 9) / NEBBIA_FIXED.bumpRate;
		}
	}
	/** 颠一下：越大的水珠越容易被震落。 */
	trigger(now, a) {
		this.bumps.push({
			t: now,
			a
		});
		while (this.bumps.length && now - this.bumps[0].t > 3) this.bumps.shift();
		const fallShare = clamp((now - this.lastTrigger) / 7.5);
		this.lastTrigger = now;
		for (const d of this.fieldDrops) {
			if (d.fall || d.w < 26) continue;
			if (this.rng() < NEBBIA_FIXED.bumpFall * a * fallShare * (d.w - 24) / 45) {
				if (d.smear && d.smear.end === null) d.smear.end = now;
				d.smear = null;
				const trail = {
					x: d.x,
					y0: d.y - d.h * .05,
					y1: d.y,
					w: d.w,
					end: null,
					seed: this.rng() * 100
				};
				d.fall = {
					t0: now + this.rng() * .12,
					y0: d.y,
					len: (30 + this.rng() * 150) * d.w / 50,
					dur: 1 + this.rng() * 2.2,
					trail
				};
				this.trails.push(trail);
			}
		}
	}
	/** 这一帧的车身位移（CSS 像素）。 */
	shake() {
		return this.shakeAt(this.now);
	}
	/** t 时刻的车身位移：先往下一沉，再阻尼回弹，横向带一点。 */
	shakeAt(t) {
		let x = 0, y = 0;
		for (const b of this.bumps) {
			const dt = t - b.t;
			if (dt < 0) continue;
			const k = b.a * this.bump;
			y += k * 7 * Math.exp(-dt * 4.5) * Math.sin(dt * Math.PI * 2 * 3.8);
			x += k * 2 * Math.exp(-dt * 5.5) * Math.sin(dt * Math.PI * 2 * 2.7 + 1.2) * (1 - Math.exp(-dt * 60));
		}
		return [x, y];
	}
	/** 水珠表面的细颤：颠簸后自己来回压扁、拉长几下（被甩开的拉长另算，见 nebbiaDropSpring.ts）。 */
	wobble(phase) {
		let w = 0;
		for (const b of this.bumps) {
			const dt = this.now - b.t;
			if (dt >= 0) w += b.a * this.bump * .07 * Math.exp(-dt * 3.2) * Math.sin(dt * Math.PI * 2 * 7 + phase);
		}
		return w;
	}
	/** 放一颗水珠：r 是看得见的半径，sx / sy 压扁拉长。 */
	put(x, y, r, alpha, sx = 1, sy = 1) {
		if (r < .5 || alpha <= .01) return;
		const [dx, dy, st] = this.spring.offset(r);
		const wb = this.wobble(x * .05 + y * .03) - st;
		const w = r * 8 * sx * (1 + wb), h = r * 8 * sy * (1 - wb);
		this.drops.push(x + dx, y + dy, w, h, w / 100, Math.min(1, alpha));
	}
	/** 雾上水珠这一帧的实例：晃动，掉落中的往下走走停停并拉长。 */
	fieldInstances(out, busSpeed) {
		out.length = 0;
		for (const d of this.fieldDrops) {
			let x = d.x, y = d.y, stretch = 0;
			if (d.fall) {
				const f = d.fall, tr = f.trail, u = clamp((this.now - f.t0) / f.dur);
				y = f.y0 + f.len * (u - Math.sin(u * 6 * Math.PI) / (6 * Math.PI));
				x = tr.x + Math.sin(y * .07 + tr.seed) * 1.4 + Math.sin(y * .021 + tr.seed * 2) * 2.2 + windDrift(y - tr.y0, busSpeed);
				stretch = .4 * (1 - Math.cos(u * 6 * Math.PI)) * (u < 1 ? 1 : 0);
				tr.y1 = y;
				if (u >= 1) {
					tr.end = this.now;
					d.fall = null;
					if (y - d.h / 8 > this.H) {
						d.x = d.hx;
						d.y = d.hy;
					} else {
						d.x = x;
						d.y = y;
					}
				}
			}
			const [dx, dy, st] = this.spring.offset(d.w / 8);
			if (!d.fall) this.trackSmear(d, dx, dy);
			const wb = this.wobble(d.phase) - st;
			out.push(x + dx, y + dy, d.w * (1 + wb), d.h * (1 - wb + stretch), d.w / 100, 1);
		}
		return out;
	}
	/** 记下一颗水珠甩过的范围：沿着甩动方向的两头，甩得更远就往外扩；停下后由 nebbiaMask.ts 慢慢回雾。 */
	trackSmear(d, dx, dy) {
		const far = Math.hypot(dx, dy);
		let m = d.smear;
		if (far < SMEAR_REST) {
			if (m && m.end === null) m.end = this.now;
			return;
		}
		if (m?.gone) m = null;
		if (!m) {
			if (far < SMEAR_MIN) return;
			m = {
				x: d.x,
				y: d.y,
				w: d.w,
				ax: 0,
				ay: 0,
				bx: 0,
				by: 0,
				end: null
			};
			d.smear = m;
			this.smears.push(m);
		}
		m.end = null;
		if (dy < m.ay) {
			m.ax = dx;
			m.ay = dy;
		}
		if (dy > m.by) {
			m.bx = dx;
			m.by = dy;
		}
	}
};
//#endregion
//#region src/components/visualizer/nebbia/nebbiaRaindrop.png
var nebbiaRaindrop_default = new URL("nebbiaRaindrop-DNADElS4.png", import.meta.url).href;
//#endregion
//#region src/components/visualizer/nebbia/nebbiaBuildingCache.ts
/** 三档模糊和各自要存的纵向范围（屏高比例）：上面高过最高的天线，下面过了楼底以后每行都一样（取样夹到边上）。 */
var LEVELS = [
	{
		b: .0012,
		y0: .03,
		y1: .63,
		fog: false
	},
	{
		b: .03,
		y0: 0,
		y1: .66,
		fog: true
	},
	{
		b: .09,
		y0: -.06,
		y1: .73,
		fog: true
	}
];
/** 远近两层的平移速度，和着色器 building() 里的一样。 */
var SPEED = [.02, .035];
/** 清晰那档相对画布的分辨率。 */
var SHARP_SCALE = .5;
/** 屏幕左右各多留的宽度（颠簸会取到屏外一点），和环形缓存比需要的多出的宽度。 */
var MARGIN = .15;
var SLACK = .2;
/**
* 世界横坐标 [a, b) 落在宽 w 像素、周期 span 的环形缓存上的列：起始世界坐标 x0（着色器按它把每列换回世界坐标）
* 和一到两段 [起始列, 列数]（折回开头时两段）。x0 取在列的边界上，每列中心离 [x0, x0 + span) 两端都有半列，
* 单精度的 fract 不会把哪一列算到另一个周期去。
*/
var ringColumns = (a, b, span, w) => {
	const ca = Math.floor(a / span * w), n = Math.min(w, Math.ceil(b / span * w) - ca);
	const start = (ca % w + w) % w, first = Math.min(Math.max(n, 0), w - start);
	const runs = n <= 0 ? [] : n > first ? [[start, first], [0, n - first]] : [[start, n]];
	return {
		x0: ca * span / w,
		runs
	};
};
/** 补画程序的 uniform。 */
var BLD_FILL_UNIFORMS = [
	"uFillB",
	"uFillLayer",
	"uFillX0",
	"uFillGeo",
	"uFillSize"
];
var NebbiaBuildingCache = class {
	constructor(gl, firstUnit) {
		this.gl = gl;
		this.caches = [];
		this.span = 1;
		this.aspect = 1;
		LEVELS.forEach((_, level) => SPEED.forEach((__, layer) => {
			const tex = makeTex(gl, firstUnit + level * 2 + layer);
			gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
			this.caches.push({
				tex,
				fb: gl.createFramebuffer(),
				level,
				layer,
				w: 1,
				h: 1,
				lo: 0,
				hi: 0,
				valid: false
			});
		}));
	}
	/** 用缓存的程序（编好后）：采样器 uBld0..5 指到各自的单元。 */
	bindSamplers(prog) {
		const { gl } = this;
		gl.useProgram(prog);
		this.caches.forEach((c, i) => gl.uniform1i(gl.getUniformLocation(prog, `uBld${i}`), c.tex.unit));
	}
	/** 配色变了：全部重画。 */
	invalidate() {
		for (const c of this.caches) c.valid = false;
	}
	/** 画布、雾的预渲染的像素高度（fogH 是 1/4 分辨率那张的高）。 */
	resize(canvasW, canvasH, fogH) {
		const { gl } = this;
		this.aspect = canvasW / canvasH;
		this.span = this.aspect + 2 * MARGIN + SLACK;
		const maxSize = gl.getParameter(gl.MAX_TEXTURE_SIZE);
		for (const c of this.caches) {
			const L = LEVELS[c.level];
			const dens = Math.min(L.fog ? fogH : canvasH * SHARP_SCALE, maxSize / this.span);
			c.w = Math.max(1, Math.ceil(this.span * dens));
			c.h = Math.max(1, Math.ceil((L.y1 - L.y0) * dens));
			gl.activeTexture(gl.TEXTURE0 + c.tex.unit);
			gl.bindTexture(gl.TEXTURE_2D, c.tex.t);
			gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, c.w, c.h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
			gl.bindFramebuffer(gl.FRAMEBUFFER, c.fb);
			gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, c.tex.t, 0);
			c.valid = false;
		}
		gl.bindFramebuffer(gl.FRAMEBUFFER, null);
	}
	/**
	* 每帧在雾的预渲染之前调（全屏四边形已绑好），t = uTime × uBus：用补画程序 `prog`（uniform 位置 `F`）补画缓存，
	* 返回取样要的 uBldOn、uBldGeo。调完当前程序可能是补画程序。
	*/
	update(t, prog, F) {
		const { gl } = this;
		let fullLevel = -1, drawing = false;
		for (const c of this.caches) {
			const off = t * SPEED[c.layer], lo = off - MARGIN, hi = off + this.aspect + MARGIN;
			if (c.valid && lo >= c.lo && hi <= c.hi) continue;
			const ahead = c.valid && lo >= c.lo && hi - c.hi < this.span / 2;
			if (!ahead && fullLevel >= 0 && fullLevel !== c.level) {
				c.valid = false;
				continue;
			}
			if (!drawing) {
				gl.useProgram(prog);
				gl.enable(gl.SCISSOR_TEST);
				drawing = true;
			}
			if (ahead) {
				const next = hi + SLACK / 4;
				this.fill(c, c.hi, next, F);
				c.hi = next;
				c.lo = next - this.span;
			} else {
				fullLevel = c.level;
				c.lo = lo - SLACK / 4;
				c.hi = c.lo + this.span;
				this.fill(c, c.lo, c.hi, F);
				c.valid = true;
			}
		}
		if (drawing) {
			gl.disable(gl.SCISSOR_TEST);
			gl.bindFramebuffer(gl.FRAMEBUFFER, null);
		}
		const on = LEVELS.map((_, level) => this.caches[level * 2].valid && this.caches[level * 2 + 1].valid ? 1 : 0);
		return {
			on: [
				on[0],
				on[1],
				on[2]
			],
			geo: LEVELS.flatMap((L) => [
				L.y0,
				L.y1,
				this.span
			])
		};
	}
	fill(c, a, b, U) {
		const { gl } = this;
		const L = LEVELS[c.level];
		const { x0, runs } = ringColumns(a, b, this.span, c.w);
		if (!runs.length) return;
		gl.activeTexture(gl.TEXTURE0 + c.tex.unit);
		gl.bindTexture(gl.TEXTURE_2D, null);
		gl.bindFramebuffer(gl.FRAMEBUFFER, c.fb);
		gl.viewport(0, 0, c.w, c.h);
		gl.uniform1f(U.uFillB, L.b);
		gl.uniform1f(U.uFillLayer, c.layer);
		gl.uniform1f(U.uFillX0, x0);
		gl.uniform3f(U.uFillGeo, L.y0, L.y1, this.span);
		gl.uniform2f(U.uFillSize, c.w, c.h);
		for (const [start, n] of runs) {
			gl.scissor(start, 0, n, c.h);
			gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
		}
		gl.bindTexture(gl.TEXTURE_2D, c.tex.t);
	}
};
//#endregion
//#region src/components/visualizer/nebbia/nebbiaFogGl.ts
/** 清晰那层的分辨率（画布的几分之一）：模糊半径 0.006 屏高在 2K 屏上约 11 像素，1/4 的一格只有 4 像素，同一帧放大对比看不出差别。 */
var SHARP_DIV = 4;
var NebbiaFogGl = class {
	constructor(gl, unit, ok, sharpUnit = null) {
		this.gl = gl;
		this.ok = ok;
		this.layers = [{
			tex: makeTex(gl, unit),
			fb: ok ? gl.createFramebuffer() : null,
			div: 4,
			b: .03,
			w: 1,
			h: 1
		}, {
			tex: makeTex(gl, unit + 1),
			fb: ok ? gl.createFramebuffer() : null,
			div: 8,
			b: .09,
			w: 1,
			h: 1
		}];
		if (ok && sharpUnit !== null) this.layers.push({
			tex: makeTex(gl, sharpUnit),
			fb: gl.createFramebuffer(),
			div: SHARP_DIV,
			b: .006,
			w: 1,
			h: 1
		});
	}
	/** 画布的像素尺寸。帧缓冲能不能拼起来在建上下文时已经试过，这里不再同步查状态。 */
	resize(canvasW, canvasH) {
		const { gl } = this;
		if (!this.ok) return;
		for (const L of this.layers) {
			L.w = Math.max(1, Math.ceil(canvasW / L.div));
			L.h = Math.max(1, Math.ceil(canvasH / L.div));
			gl.activeTexture(gl.TEXTURE0 + L.tex.unit);
			gl.bindTexture(gl.TEXTURE_2D, L.tex.t);
			gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, L.w, L.h, 0, gl.RGBA, gl.HALF_FLOAT, null);
			gl.bindFramebuffer(gl.FRAMEBUFFER, L.fb);
			gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, L.tex.t, 0);
		}
		gl.bindFramebuffer(gl.FRAMEBUFFER, null);
	}
	/**
	* 每帧在主画面之前调：雾的预渲染程序是当前程序、街景 uniform 已设好、全屏四边形已绑好；`uFogB` 是那个程序里模糊半径的位置。
	* 预渲染程序只采样楼群缓存，画进雾纹理不会和采样单元成反馈环。
	*/
	draw(uFogB) {
		const { gl } = this;
		if (!this.ok) return;
		for (const L of this.layers) {
			gl.bindFramebuffer(gl.FRAMEBUFFER, L.fb);
			gl.viewport(0, 0, L.w, L.h);
			gl.uniform1f(uFogB, L.b);
			gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
		}
		gl.bindFramebuffer(gl.FRAMEBUFFER, null);
	}
};
//#endregion
//#region src/components/visualizer/nebbia/nebbiaNoiseTex.ts
var NebbiaNoiseTex = class {
	constructor(gl, unit) {
		this.gl = gl;
		this.w = 1;
		this.h = 1;
		this.ok = false;
		this.dirty = false;
		this.tex = makeTex(gl, unit);
		this.fb = gl.createFramebuffer();
	}
	/** 画布的像素尺寸。 */
	resize(w, h) {
		const { gl } = this;
		const max = gl.getParameter(gl.MAX_TEXTURE_SIZE);
		this.w = w;
		this.h = h;
		this.ok = w <= max && h <= max;
		if (!this.ok) return;
		gl.activeTexture(gl.TEXTURE0 + this.tex.unit);
		gl.bindTexture(gl.TEXTURE_2D, this.tex.t);
		gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
		gl.bindFramebuffer(gl.FRAMEBUFFER, this.fb);
		gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, this.tex.t, 0);
		gl.bindFramebuffer(gl.FRAMEBUFFER, null);
		this.dirty = true;
	}
	/**
	* 每帧在主画面之前调（全屏四边形已绑好）：改过尺寸就用 `prog`（NEBBIA_NOISE_FS）重算一次；返回主画面能不能取纹理（uNoiseOn）。
	* 调完当前程序可能是 `prog`。
	*/
	update(prog) {
		const { gl } = this;
		if (this.ok && this.dirty) {
			gl.activeTexture(gl.TEXTURE0 + this.tex.unit);
			gl.bindTexture(gl.TEXTURE_2D, null);
			gl.useProgram(prog);
			gl.bindFramebuffer(gl.FRAMEBUFFER, this.fb);
			gl.viewport(0, 0, this.w, this.h);
			gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
			gl.bindFramebuffer(gl.FRAMEBUFFER, null);
			gl.bindTexture(gl.TEXTURE_2D, this.tex.t);
			this.dirty = false;
		}
		return this.ok;
	}
};
//#endregion
//#region src/components/visualizer/nebbia/nebbiaGl.ts
var PALETTE_UNIFORMS = [
	"uSky0",
	"uSky1",
	"uLa",
	"uLb",
	"uLc"
];
var SCENE_UNIFORMS = [
	"uRes",
	"uSceneShift",
	"uTime",
	"uBus",
	"uNeon",
	...PALETTE_UNIFORMS,
	"uSpotSrc",
	"uSpotSrc2",
	"uSpotTgt",
	"uSpotR",
	"uSpotI",
	"uScenery",
	"uBldOn",
	"uBldGeo",
	"uJelly",
	"uJellyC",
	"uJellyN",
	"uBubbles",
	"uSway",
	"uBurst",
	"uBurstN",
	"uBeatRows",
	"uWeedIdle"
];
var MAIN_UNIFORMS = [
	...SCENE_UNIFORMS,
	"uDewGlint",
	"uMist",
	"uEdge",
	"uRefract",
	"uGlint",
	"uGlassShift",
	"uBreathOn",
	"uBreathThick",
	"uNoiseOn",
	"uSeeThrough",
	"uMistTint"
];
/** uScenery 里楼群那一位（nebbiaFrameUniforms.ts 的 SCENERY_BITS），和关着时给着色器的楼群缓存状态。 */
var SCN_BUILDINGS = 1;
var NO_BUILDINGS = {
	on: [
		0,
		0,
		0
	],
	geo: [
		0,
		1,
		1,
		0,
		1,
		1,
		0,
		1,
		1
	]
};
var locate = (gl, prog, names) => Object.fromEntries(names.map((n) => [n, gl.getUniformLocation(prog, n)]));
var NebbiaGl = class {
	constructor(canvas, seeThrough = false, scene = "night", glass = "rain") {
		this.canvas = canvas;
		this.seeThrough = seeThrough;
		this.U = {};
		this.F = {};
		this.B = {};
		this.uView = null;
		this.uFogB = null;
		this.linked = false;
		this.W = 1;
		this.H = 1;
		this.spriteReady = false;
		this.breathVersion = -1;
		this.breathW = 0;
		this.breathH = 0;
		this.fieldValid = false;
		this.instData = /* @__PURE__ */ new Float32Array(0);
		this.palette = null;
		this.mistTint = [
			.07,
			.08,
			.1
		];
		this.onSpriteReady = null;
		const gl = canvas.getContext("webgl2", {
			antialias: false,
			alpha: seeThrough,
			preserveDrawingBuffer: false
		});
		if (!gl) throw new Error("Nebbia: WebGL2 unavailable");
		this.gl = gl;
		this.fogOK = canRenderFogToFloat(gl);
		this.build = new NebbiaProgramBuild(gl, this.fogOK, scene, glass);
		this.quadVao = gl.createVertexArray();
		gl.bindVertexArray(this.quadVao);
		gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
		gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([
			-1,
			-1,
			1,
			-1,
			-1,
			1,
			1,
			1
		]), gl.STATIC_DRAW);
		gl.enableVertexAttribArray(0);
		gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
		this.mask = new NebbiaMaskGl(gl, 2);
		this.drop = makeTex(gl, 3);
		this.field = makeTex(gl, 4);
		this.sprite = makeTex(gl, 5);
		this.fogGl = new NebbiaFogGl(gl, 6, this.fogOK, glass === "dew" && !seeThrough ? 1 : null);
		this.breath = makeTex(gl, 8);
		this.bld = scene === "night" ? new NebbiaBuildingCache(gl, 9) : null;
		this.noise = new NebbiaNoiseTex(gl, 15);
		this.snow = glass === "snow" ? new NebbiaSnowGl(gl, 1) : null;
		this.fireflies = glass === "dew" ? new NebbiaFireflyGl(gl) : null;
		this.spriteVao = gl.createVertexArray();
		gl.bindVertexArray(this.spriteVao);
		gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
		gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([
			0,
			0,
			1,
			0,
			0,
			1,
			1,
			1
		]), gl.STATIC_DRAW);
		gl.enableVertexAttribArray(0);
		gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
		this.instBuf = gl.createBuffer();
		gl.bindBuffer(gl.ARRAY_BUFFER, this.instBuf);
		gl.enableVertexAttribArray(1);
		gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 24, 0);
		gl.vertexAttribDivisor(1, 1);
		gl.enableVertexAttribArray(2);
		gl.vertexAttribPointer(2, 2, gl.FLOAT, false, 24, 16);
		gl.vertexAttribDivisor(2, 1);
		gl.bindVertexArray(null);
		this.loadSprite();
	}
	get isContextLost() {
		return this.gl.isContextLost();
	}
	/** 着色器编好了没有（没编好不等）；编好的那一次取 uniform 位置、指好采样器。链接失败时抛错。 */
	get ready() {
		if (this.linked) return true;
		if (!this.build.poll()) return false;
		const { gl } = this;
		const { main, fog, sprite, mask, bldFill, flake, firefly } = this.build.programs;
		this.mask.attach(mask);
		this.U = locate(gl, main, MAIN_UNIFORMS);
		gl.useProgram(main);
		const [fogBlur, fogGlow, fogSharp] = this.fogGl.layers;
		const samplers = [
			["uMask", this.mask.tex],
			["uDrop", this.drop],
			["uField", this.field],
			["uFogBlur", fogBlur.tex],
			["uFogGlow", fogGlow.tex],
			["uBreath", this.breath],
			["uNoise", this.noise.tex]
		];
		if (fogSharp) samplers.push(["uFogSharp", fogSharp.tex]);
		for (const [name, tex] of samplers) gl.uniform1i(gl.getUniformLocation(main, name), tex.unit);
		gl.uniform1f(this.U.uBreathThick, NEBBIA_FIXED.breathThick);
		gl.uniform1i(this.U.uSeeThrough, this.seeThrough ? 1 : 0);
		this.bld?.bindSamplers(main);
		if (fog) {
			this.F = locate(gl, fog, SCENE_UNIFORMS);
			this.uFogB = gl.getUniformLocation(fog, "uFogB");
			this.bld?.bindSamplers(fog);
		}
		if (bldFill) this.B = locate(gl, bldFill, [...PALETTE_UNIFORMS, ...BLD_FILL_UNIFORMS]);
		if (flake) this.snow?.attach(flake, fogGlow.tex.unit, fogBlur.tex.unit, this.fogOK && !this.seeThrough);
		if (firefly) this.fireflies?.attach(firefly, fogGlow.tex.unit, this.fogOK && !this.seeThrough);
		gl.useProgram(sprite);
		this.uView = gl.getUniformLocation(sprite, "uView");
		gl.uniform1i(gl.getUniformLocation(sprite, "uSprite"), this.sprite.unit);
		this.linked = true;
		if (this.palette) this.applyPalette(this.palette);
		return true;
	}
	loadSprite() {
		const img = new Image();
		img.onload = () => {
			const { gl } = this;
			if (gl.isContextLost()) return;
			gl.activeTexture(gl.TEXTURE0 + this.sprite.unit);
			gl.bindTexture(gl.TEXTURE_2D, this.sprite.t);
			gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
			gl.generateMipmap(gl.TEXTURE_2D);
			gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
			this.spriteReady = true;
			this.onSpriteReady?.();
		};
		img.src = nebbiaRaindrop_default;
	}
	/** 主题配色：天色两档、三个灯光色，0..1 的 RGB。 */
	setPalette(sky0, sky1, la, lb, lc) {
		this.palette = [
			sky0,
			sky1,
			la,
			lb,
			lc
		];
		if (this.linked) this.applyPalette(this.palette);
	}
	applyPalette([sky0, sky1, la, lb, lc]) {
		const { gl } = this;
		const { main, fog, bldFill } = this.build.programs;
		for (const [prog, L] of [
			[main, this.U],
			[fog, this.F],
			[bldFill, this.B]
		]) {
			if (!prog) continue;
			gl.useProgram(prog);
			gl.uniform3fv(L.uSky0, sky0);
			gl.uniform3fv(L.uSky1, sky1);
			gl.uniform3fv(L.uLa, la);
			gl.uniform3fv(L.uLb, lb);
			gl.uniform3fv(L.uLc, lc);
		}
		this.bld?.invalidate();
	}
	/** W、H 是 CSS 像素（水珠纹理用这个分辨率），dpr 是画布的像素比。 */
	resize(W, H, dpr) {
		const { gl } = this;
		this.W = Math.max(1, Math.round(W));
		this.H = Math.max(1, Math.round(H));
		this.canvas.width = Math.max(1, Math.round(W * dpr));
		this.canvas.height = Math.max(1, Math.round(H * dpr));
		this.mask.resize(W, H);
		this.fieldValid = false;
		for (const tex of [this.drop, this.field]) {
			gl.activeTexture(gl.TEXTURE0 + tex.unit);
			gl.bindTexture(gl.TEXTURE_2D, tex.t);
			gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, this.W, this.H, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
			if (!tex.fb) tex.fb = gl.createFramebuffer();
			gl.bindFramebuffer(gl.FRAMEBUFFER, tex.fb);
			gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex.t, 0);
		}
		gl.bindFramebuffer(gl.FRAMEBUFFER, null);
		this.fogGl.resize(this.canvas.width, this.canvas.height);
		this.noise.resize(this.canvas.width, this.canvas.height);
		this.bld?.resize(this.canvas.width, this.canvas.height, Math.max(1, Math.ceil(this.canvas.height / 4)));
	}
	renderDrops(tex, inst) {
		const { gl } = this;
		gl.bindFramebuffer(gl.FRAMEBUFFER, tex.fb);
		gl.viewport(0, 0, this.W, this.H);
		gl.clearColor(0, 0, 0, 0);
		gl.clear(gl.COLOR_BUFFER_BIT);
		if (inst.length && this.spriteReady) {
			let data;
			if (inst instanceof Float32Array) data = inst;
			else {
				if (this.instData.length < inst.length) this.instData = new Float32Array(Math.ceil(inst.length * 1.5));
				this.instData.set(inst);
				data = this.instData.subarray(0, inst.length);
			}
			gl.useProgram(this.build.programs.sprite);
			gl.bindVertexArray(this.spriteVao);
			gl.bindBuffer(gl.ARRAY_BUFFER, this.instBuf);
			gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW);
			gl.uniform2f(this.uView, this.W, this.H);
			gl.enable(gl.BLEND);
			gl.blendFuncSeparate(gl.ONE_MINUS_DST_COLOR, gl.ONE_MINUS_SRC_COLOR, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
			gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, inst.length / 6);
			gl.disable(gl.BLEND);
			gl.bindVertexArray(null);
		}
		gl.bindFramebuffer(gl.FRAMEBUFFER, null);
	}
	setScene(L, u) {
		const { gl } = this;
		gl.uniform2f(L.uRes, this.canvas.width, this.canvas.height);
		gl.uniform1f(L.uTime, u.time);
		gl.uniform1f(L.uBus, u.bus);
		gl.uniform1f(L.uNeon, u.neon);
		gl.uniform2fv(L.uSceneShift, u.sceneShift);
		gl.uniform2fv(L.uSpotSrc, u.spotSrc);
		gl.uniform2fv(L.uSpotSrc2, u.spotSrc2);
		gl.uniform2fv(L.uSpotTgt, u.spotTgt);
		gl.uniform1f(L.uSpotR, u.spotR);
		gl.uniform1f(L.uSpotI, u.spotI);
		gl.uniform1i(L.uScenery, u.scenery);
		gl.uniform1f(L.uDewGlint, u.dewGlint);
		if (u.aqua) {
			gl.uniform4fv(L.uJelly, u.aqua.jelly);
			gl.uniform4fv(L.uJellyC, u.aqua.jellyColor);
			gl.uniform1i(L.uJellyN, u.aqua.count);
			gl.uniform1f(L.uBubbles, u.aqua.bubbles);
			gl.uniform4fv(L.uSway, u.aqua.sway);
			gl.uniform4fv(L.uBurst, u.aqua.bursts);
			gl.uniform1i(L.uBurstN, u.aqua.burstCount);
			gl.uniform1f(L.uBeatRows, u.aqua.beatRows);
			gl.uniform1f(L.uWeedIdle, u.aqua.weedIdle);
		}
	}
	setBuildings(L, s) {
		const { gl } = this;
		gl.uniform3i(L.uBldOn, s.on[0], s.on[1], s.on[2]);
		gl.uniform3fv(L.uBldGeo, s.geo);
	}
	/**
	* 画一帧（`ready` 为真之后才调）：擦痕遮罩，白气遮罩上传（这一帧有哈气、且画布重画过才传，`breath` 为 null 就不传），
	* 两张水珠纹理，补画楼群缓存，静态噪声纹理（改尺寸后算一次），雾的预渲染，主画面。
	*/
	render(mask, breath, drops, field, u, fieldChanged = true) {
		const { gl, U } = this;
		const { main, fog, bldFill, noise } = this.build.programs;
		this.mask.draw(mask);
		if (breath && breath.version !== this.breathVersion) {
			const { canvas: c } = breath;
			gl.activeTexture(gl.TEXTURE0 + this.breath.unit);
			gl.bindTexture(gl.TEXTURE_2D, this.breath.t);
			if (c.width === this.breathW && c.height === this.breathH) gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, gl.RGBA, gl.UNSIGNED_BYTE, c);
			else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c);
			this.breathVersion = breath.version;
			this.breathW = c.width;
			this.breathH = c.height;
		}
		this.renderDrops(this.drop, drops);
		if (fieldChanged || !this.fieldValid) {
			this.renderDrops(this.field, field);
			this.fieldValid = this.spriteReady;
		}
		gl.bindVertexArray(this.quadVao);
		const buildings = u.scenery & SCN_BUILDINGS && !this.seeThrough && bldFill && this.bld ? this.bld.update(u.time * u.bus, bldFill, this.B) : NO_BUILDINGS;
		const noiseOn = this.noise.update(noise);
		if (fog && !this.seeThrough) {
			gl.useProgram(fog);
			this.setScene(this.F, u);
			this.setBuildings(this.F, buildings);
			this.fogGl.draw(this.uFogB);
		}
		gl.useProgram(main);
		this.setScene(U, u);
		this.setBuildings(U, buildings);
		gl.uniform1f(U.uMist, u.mist);
		gl.uniform1f(U.uEdge, u.edge);
		gl.uniform1f(U.uRefract, u.refract);
		gl.uniform1f(U.uGlint, u.glint);
		gl.uniform2fv(U.uGlassShift, u.glassShift);
		gl.uniform1i(U.uBreathOn, breath ? 1 : 0);
		gl.uniform1i(U.uNoiseOn, noiseOn ? 1 : 0);
		gl.uniform3fv(U.uMistTint, this.mistTint);
		gl.viewport(0, 0, this.canvas.width, this.canvas.height);
		gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
		gl.bindVertexArray(null);
	}
	/** 雪花图集（雪窗才有）。 */
	setFlakeAtlas(canvas, rows) {
		this.snow?.setAtlas(canvas, rows);
	}
	/** render 之后叠上雪花：count 片，shift 是这一帧的玻璃颠簸（uniform 里的 glassShift）。 */
	drawFlakes(data, count, shift) {
		this.snow?.draw(data, count, this.W, this.H, [-shift[0] * this.W, -shift[1] * this.H]);
	}
	/** render 之后叠上凝露玻璃上的萤虫：count 只（nebbiaFireflies.ts 排好的实例）。 */
	drawFireflies(data, count) {
		this.fireflies?.draw(data, count, this.W, this.H);
	}
	destroy() {
		this.gl.getExtension("WEBGL_lose_context")?.loseContext();
	}
};
//#endregion
//#region src/components/visualizer/nebbia/nebbiaSkeleton.ts
var SK = 96;
var canvas = null;
var ctx = null;
var thin = (img) => {
	const at = (x, y) => x < 0 || y < 0 || x >= SK || y >= SK ? 0 : img[y * SK + x];
	let changed = true;
	while (changed) {
		changed = false;
		for (let pass = 0; pass < 2; pass += 1) {
			const del = [];
			for (let y = 0; y < SK; y += 1) for (let x = 0; x < SK; x += 1) {
				if (!img[y * SK + x]) continue;
				const n = [
					at(x, y - 1),
					at(x + 1, y - 1),
					at(x + 1, y),
					at(x + 1, y + 1),
					at(x, y + 1),
					at(x - 1, y + 1),
					at(x - 1, y),
					at(x - 1, y - 1)
				];
				const b = n.reduce((s, v) => s + v, 0);
				if (b < 2 || b > 6) continue;
				let a = 0;
				for (let i = 0; i < 8; i += 1) if (!n[i] && n[(i + 1) % 8]) a += 1;
				if (a !== 1) continue;
				if (pass === 0 ? n[0] * n[2] * n[4] || n[2] * n[4] * n[6] : n[0] * n[2] * n[6] || n[0] * n[4] * n[6]) continue;
				del.push(y * SK + x);
			}
			for (const i of del) img[i] = 0;
			if (del.length) changed = true;
		}
	}
};
var trace = (img) => {
	const N = [
		[1, 0],
		[0, 1],
		[-1, 0],
		[0, -1],
		[1, 1],
		[-1, 1],
		[-1, -1],
		[1, -1]
	];
	const on = (x, y) => x >= 0 && y >= 0 && x < SK && y < SK && img[y * SK + x] === 1;
	const deg = (x, y) => N.reduce((s, [dx, dy]) => s + (on(x + dx, y + dy) ? 1 : 0), 0);
	const seen = /* @__PURE__ */ new Uint8Array(9216);
	const polys = [];
	const walk = (sx, sy) => {
		let x = sx, y = sy;
		const p = [[x, y]];
		seen[y * SK + x] = 1;
		let dir = null;
		for (;;) {
			let best = null, bestScore = -9;
			for (const [dx, dy] of N) {
				const nx = x + dx, ny = y + dy;
				if (!on(nx, ny) || seen[ny * SK + nx]) continue;
				const score = dir ? (dx * dir[0] + dy * dir[1]) / Math.hypot(dx, dy) : 0;
				if (score > bestScore) {
					bestScore = score;
					best = [
						nx,
						ny,
						dx,
						dy
					];
				}
			}
			if (!best) break;
			[x, y] = best;
			dir = [best[2], best[3]];
			seen[y * SK + x] = 1;
			p.push([x, y]);
		}
		if (p.length >= 4) polys.push(p);
		else if (isolated(p)) polys.push(p.length > 1 ? p : [p[0], [p[0][0] + 1, p[0][1] + 1]]);
	};
	const isolated = (p) => p.every(([px, py]) => N.every(([dx, dy]) => !on(px + dx, py + dy) || p.some(([qx, qy]) => qx === px + dx && qy === py + dy)));
	for (let y = 0; y < SK; y += 1) for (let x = 0; x < SK; x += 1) if (img[y * SK + x] && deg(x, y) === 1 && !seen[y * SK + x]) walk(x, y);
	for (let y = 0; y < SK; y += 1) for (let x = 0; x < SK; x += 1) if (img[y * SK + x] && !seen[y * SK + x]) walk(x, y);
	return polys;
};
var rdp = (pts, eps) => {
	if (pts.length < 3) return pts;
	const a = pts[0], b = pts[pts.length - 1];
	const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
	let idx = 0, dmax = 0;
	for (let i = 1; i < pts.length - 1; i += 1) {
		const d = Math.abs((b[0] - a[0]) * (a[1] - pts[i][1]) - (a[0] - pts[i][0]) * (b[1] - a[1])) / L;
		if (d > dmax) {
			dmax = d;
			idx = i;
		}
	}
	return dmax > eps ? [...rdp(pts.slice(0, idx + 1), eps).slice(0, -1), ...rdp(pts.slice(idx), eps)] : [a, b];
};
var chaikin = (input, iterations) => {
	let pts = input;
	for (let k = 0; k < iterations && pts.length > 2; k += 1) {
		const o = [pts[0]];
		for (let i = 0; i < pts.length - 1; i += 1) {
			const p = pts[i], q = pts[i + 1];
			o.push([p[0] * .75 + q[0] * .25, p[1] * .75 + q[1] * .25], [p[0] * .25 + q[0] * .75, p[1] * .25 + q[1] * .75]);
		}
		o.push(pts[pts.length - 1]);
		pts = o;
	}
	return pts;
};
/** 一个字的骨架笔画（em 坐标 0..1，y 向下），fontFamily / fontWeight 是主题字体；画不出来时 null。 */
var skeletonPolys = (ch, fontFamily, fontWeight) => {
	if (typeof document === "undefined") return null;
	if (!canvas) {
		canvas = document.createElement("canvas");
		canvas.width = canvas.height = SK;
		ctx = canvas.getContext("2d", { willReadFrequently: true });
	}
	if (!ctx) return null;
	ctx.fillStyle = "#000";
	ctx.fillRect(0, 0, SK, SK);
	ctx.fillStyle = "#fff";
	ctx.textAlign = "center";
	ctx.textBaseline = "alphabetic";
	ctx.font = `${fontWeight} ${SK * .78}px ${fontFamily}`;
	ctx.fillText(ch, SK / 2, SK * .8);
	const data = ctx.getImageData(0, 0, SK, SK).data;
	const img = /* @__PURE__ */ new Uint8Array(9216);
	for (let i = 0; i < 9216; i += 1) img[i] = data[i * 4] > 110 ? 1 : 0;
	thin(img);
	const polys = trace(img).map((p) => chaikin(rdp(p, 1.2), 2).map(([x, y]) => [x / SK, y / SK]));
	for (const p of polys) if (p[0][1] + p[0][0] * .6 > p[p.length - 1][1] + p[p.length - 1][0] * .6) p.reverse();
	const minOf = (p, axis) => p.reduce((m, q) => Math.min(m, q[axis]), Infinity);
	polys.sort((a, b) => (minOf(a, 1) - minOf(b, 1)) * .6 + (minOf(a, 0) - minOf(b, 0)));
	return polys.length ? polys : null;
};
//#endregion
//#region src/components/visualizer/nebbia/nebbiaStrokes.ts
var STROKES_URL = `./nebbia-strokes.json`;
var loading = null;
var loaded = null;
/** 读笔顺数据，只读一次；失败不重试，整个会话都用骨架。 */
var loadNebbiaStrokes = () => {
	if (!loading) loading = fetch(STROKES_URL).then((response) => response.ok ? response.json() : null).catch(() => null).then((data) => {
		loaded = data && typeof data === "object" ? data : null;
		return loaded;
	});
	return loading;
};
/** 已经读到的一个字的笔画中线；没读到、没有这个字时 null。 */
var getNebbiaStrokeMedians = (ch) => loaded?.[ch] ?? null;
//#endregion
//#region src/components/visualizer/nebbia/nebbiaGlyphs.ts
/** 量出每一笔的累计弧长；太短的笔画丢掉。 */
var measureGlyph = (polys) => {
	let total = 0;
	const strokes = polys.filter((p) => p.length > 1).map((pts) => {
		const cum = [0];
		for (let i = 1; i < pts.length; i += 1) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
		total += cum[cum.length - 1];
		return {
			pts,
			cum,
			len: cum[cum.length - 1]
		};
	}).filter((s) => s.len > .005);
	return strokes.length ? {
		strokes,
		total
	} : null;
};
var catmull = (pts, n) => {
	if (pts.length < 3) return pts;
	const out = [];
	for (let i = 0; i < pts.length - 1; i += 1) {
		const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
		for (let k = 0; k < n; k += 1) {
			const t = k / n, t2 = t * t, t3 = t2 * t;
			const at = (j) => .5 * (2 * p1[j] + (-p0[j] + p2[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * t3);
			out.push([at(0), at(1)]);
		}
	}
	out.push(pts[pts.length - 1]);
	return out;
};
var iconSvg = null;
var iconPolys = (name) => {
	const nodes = resolveLucideIconNode(name);
	if (!nodes || typeof document === "undefined") return null;
	if (!iconSvg) {
		iconSvg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
		iconSvg.setAttribute("viewBox", "0 0 24 24");
		iconSvg.style.cssText = "position:absolute;width:24px;height:24px;left:-99px;top:-99px;visibility:hidden;pointer-events:none";
		document.body.appendChild(iconSvg);
	}
	const polys = [];
	for (const [tag, attrs] of nodes) {
		const el = document.createElementNS("http://www.w3.org/2000/svg", tag);
		for (const [k, v] of Object.entries(attrs)) if (k !== "key") el.setAttribute(k, String(v));
		iconSvg.appendChild(el);
		const len = typeof el.getTotalLength === "function" ? el.getTotalLength() : 0, step = .35;
		let cur = [], prev = null;
		for (let l = 0; len > 0 && l <= len + 1e-6; l += step) {
			const p = el.getPointAtLength(Math.min(l, len)), q = [p.x / 24, p.y / 24];
			if (prev && Math.hypot(q[0] - prev[0], q[1] - prev[1]) > step * 3 / 24) {
				if (cur.length > 1) polys.push(cur);
				cur = [];
			}
			cur.push(q);
			prev = q;
		}
		if (cur.length > 1) polys.push(cur);
		el.remove();
	}
	return polys.length ? polys : null;
};
/**
* 字形缓存，按字体分开（骨架跟主题字体走）。笔顺数据或图标晚到时调 clear()，下次重新取。
*/
var NebbiaGlyphCache = class {
	constructor(fontFamily, fontWeight) {
		this.fontFamily = fontFamily;
		this.fontWeight = fontWeight;
		this.cache = /* @__PURE__ */ new Map();
		this.font = "";
		this.font = `${fontWeight} ${fontFamily}`;
	}
	/** 换字体时清空缓存；返回字体是否真的变了。 */
	setFont(fontFamily, fontWeight) {
		const font = `${fontWeight} ${fontFamily}`;
		if (font === this.font) return false;
		this.fontFamily = fontFamily;
		this.fontWeight = fontWeight;
		this.font = font;
		this.cache.clear();
		return true;
	}
	clear() {
		this.cache.clear();
	}
	/** 主题字体是否已经能用（没在等加载）；没有 FontFaceSet 时当作能用。 */
	fontReady() {
		try {
			return document.fonts?.check(`${this.fontWeight} 16px ${this.fontFamily}`) ?? true;
		} catch {
			return true;
		}
	}
	get(ch) {
		const hit = this.cache.get(ch);
		if (hit !== void 0) return hit;
		let polys = null;
		const medians = getNebbiaStrokeMedians(ch);
		if (ch.startsWith("icon:")) polys = iconPolys(ch.slice(ICON_PREFIX.length));
		else if (medians) polys = medians.map((m) => catmull(m.map(([x, y]) => [x / 1024, y / 1024]), 6));
		else if (ch.trim()) polys = skeletonPolys(ch, this.fontFamily, this.fontWeight);
		const glyph = polys ? measureGlyph(polys) : null;
		this.cache.set(ch, glyph);
		return glyph;
	}
};
/**
* 手写变形：整字有点斜、有点扁或瘦、带一点弯；每一笔各自偏一点、转一点、长短不一，沿笔画还有一点手抖。
* j 是变形幅度；笔画多的字每笔的偏移收小，部件位置还对。
*/
var warpGlyph = (g, rnd, j) => {
	if (j <= 0) return g;
	const r = () => rnd() * 2 - 1;
	const shear = r() * .16 * j, sx = 1 + r() * .1 * j, sy = 1 + r() * .1 * j;
	const bx = r() * .035 * j, by = r() * .035 * j, px = rnd() * 6.28, py = rnd() * 6.28;
	const whole = ([x, y]) => {
		let u = (x - .5) * sx, v = (y - .5) * sy;
		u += v * shear;
		u += bx * Math.sin(v * Math.PI * 1.6 + px);
		v += by * Math.sin(u * Math.PI * 1.6 + py);
		return [u + .5, v + .5];
	};
	const sj = clamp(8 / g.strokes.length, .35, 1);
	return measureGlyph(g.strokes.map((st) => {
		const pts = st.pts, n = pts.length;
		const cx = pts.reduce((a, p) => a + p[0], 0) / n, cy = pts.reduce((a, p) => a + p[1], 0) / n;
		const rot = r() * .09 * j * sj, len = 1 + r() * .1 * j * sj, ox = r() * .022 * j * sj, oy = r() * .022 * j * sj;
		const cr = Math.cos(rot), sr = Math.sin(rot), [x0, y0] = pts[0];
		const tremor = .006 * j, tf = 18 + rnd() * 14, tp = rnd() * 6.28;
		return pts.map(([x, y], i) => {
			let u = x0 + (x - x0) * len, v = y0 + (y - y0) * len;
			const du = u - cx, dv = v - cy;
			u = cx + du * cr - dv * sr + ox;
			v = cy + du * sr + dv * cr + oy;
			const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)];
			const tx = b[0] - a[0], ty = b[1] - a[1], tl = Math.hypot(tx, ty) || 1;
			const k = Math.sin(st.cum[i] * tf + tp) * tremor;
			return whole([u - ty / tl * k, v + tx / tl * k]);
		});
	})) ?? g;
};
/** 折线上弧长 s 处的点和法线：[x, y, nx, ny]。 */
var pointAt = (st, s) => {
	const { pts, cum } = st;
	let i = 1;
	while (i < pts.length - 1 && cum[i] < s) i += 1;
	const a = pts[i - 1], b = pts[i], L = Math.max(1e-6, cum[i] - cum[i - 1]), k = clamp((s - cum[i - 1]) / L);
	const dx = (b[0] - a[0]) / L, dy = (b[1] - a[1]) / L;
	return [
		a[0] + (b[0] - a[0]) * k,
		a[1] + (b[1] - a[1]) * k,
		-dy,
		dx
	];
};
//#endregion
//#region src/components/visualizer/nebbia/nebbiaBlocks.ts
var CJK = /[぀-ヿ㐀-鿿豈-﫿가-힯]/;
var PUNCT = /^[，。、！？!?,.・…]$/;
var TURN_IN_VERTICAL = /^[ー—～〜…-]$/;
var PARTICLES = /* @__PURE__ */ new Set([..."的了着过吗呢吧啊呀嘛之与和是也都就还又被把给のがをにはへとでやもねよなかしてたっ"]);
var ROLE_SCALE = {
	hero: 2,
	semi: 1.35,
	support: 1,
	particle: .78
};
/** 快歌的主次差小一点，读起来更稳。 */
var ROLE_SCALE_FAST = {
	hero: 1.55,
	semi: 1.18,
	support: 1,
	particle: .85
};
/** 同一行（列）里词和词之间、行和行之间的空。 */
var FLOW_GAP = .3;
var STACK_GAP = .32;
var isWideChar = (ch) => /[　-鿿＀-￯]/.test(ch);
/** 横排时一个字占的宽度（× 字号）。 */
var advanceOf = (ch) => {
	if (isIconChar(ch)) return 1.1;
	if (ch === " ") return .32;
	if (/[，。、・．]/.test(ch)) return .5;
	if (isWideChar(ch)) return 1;
	if (/[il.,'!|:;]/.test(ch)) return .3;
	if (/[mwMW]/.test(ch)) return .72;
	return .5;
};
/** 标点粘到前一个词上；分词器把一串片假名切开的（パ｜ラジクロロ）再并回去。 */
var mergeWords = (chars, words) => {
	const out = [];
	const kata = (w) => w.every((k) => /^[゠-ヿ]$/.test(chars[k].ch));
	for (const w of words) {
		const last = out[out.length - 1];
		if (last && (w.every((k) => PUNCT.test(chars[k].ch)) || kata(w) && kata(last) && w[0] === last[last.length - 1] + 1)) last.push(...w);
		else out.push([...w]);
	}
	return out;
};
var scoreWord = (chars, w) => {
	const len = w.filter((k) => chars[k].ch.trim()).length;
	const t0 = chars[w[0]].t, last = chars[w[w.length - 1]];
	return Math.min(len, 8) * 14 + clamp(last.t + last.d - t0, 0, 2.5) * 18;
};
/** 每个词的角色：主词一个；词数 ≥ 4 时挑一个离主词至少隔一个词、分数 ≥ 主词 35% 的副主词；单字虚词缩小。 */
var assignRoles = (chars, words) => {
	const scores = words.map((w) => scoreWord(chars, w));
	let hero = 0;
	scores.forEach((s, i) => {
		if (s > scores[hero]) hero = i;
	});
	let semi = -1;
	if (words.length >= 4) words.forEach((w, i) => {
		if (i === hero || Math.abs(i - hero) < 2 || w.length < 2 || scores[i] < scores[hero] * .35) return;
		if (semi < 0 || scores[i] > scores[semi]) semi = i;
	});
	return words.map((w, i) => {
		if (i === hero && words.length > 1) return "hero";
		if (i === semi) return "semi";
		if (w.length === 1 && PARTICLES.has(chars[w[0]].ch)) return "particle";
		return "support";
	});
};
var isCjkWord = (chars, w) => w.every((k) => CJK.test(chars[k].ch) || PUNCT.test(chars[k].ch));
/** 把词并成至多 maxBlocks 块：虚词先并到前一块；还多就把相邻、都不是主次词、合起来最短的两块并起来。 */
var makeBlocks = (chars, words, roles, scales, maxBlocks) => {
	const blocks = [];
	words.forEach((w, i) => {
		const role = roles[i], word = {
			idx: w,
			scale: scales[role],
			cjk: isCjkWord(chars, w)
		};
		const last = blocks[blocks.length - 1];
		if (role === "particle" && last && last.role !== "hero" && last.role !== "semi") last.words.push(word);
		else blocks.push({
			role,
			words: [word]
		});
	});
	const len = (b) => b.words.reduce((s, w) => s + w.idx.length, 0);
	const strong = (b) => b.role === "hero" || b.role === "semi";
	while (blocks.length > maxBlocks) {
		let bi = -1, bl = Infinity;
		for (let i = 0; i < blocks.length - 1; i += 1) {
			if (strong(blocks[i]) || strong(blocks[i + 1])) continue;
			if (len(blocks[i]) + len(blocks[i + 1]) < bl) {
				bl = len(blocks[i]) + len(blocks[i + 1]);
				bi = i;
			}
		}
		if (bi < 0) break;
		blocks[bi] = {
			role: "support",
			words: [...blocks[bi].words, ...blocks[bi + 1].words]
		};
		blocks.splice(bi + 1, 1);
	}
	return blocks;
};
var gapOf = (a, b) => a.cjk && b.cjk ? .04 : .24;
/**
* 笔画多的字单独放大（10 笔起，19 笔以上到 1.25 倍），字号小也看得清；本来就大的词（主词）放大得少。
* 只看笔顺数据里的笔数：没有数据的字（拉丁字母、数据还没加载）不放大。
*/
var complexScale = (ch, scale) => {
	const n = getNebbiaStrokeMedians(ch)?.length ?? 0;
	return 1 + .25 * clamp((n - 9) / 10) / Math.max(1, scale);
};
/** 量一块：'h' 横排，'v' 竖排。items 是沿排列方向各字的偏移。 */
var measureBlock = (block, chars, dir) => {
	const items = [];
	let pen = 0, thick = 0;
	block.words.forEach((w, wi) => {
		if (wi > 0) pen += gapOf(block.words[wi - 1], w) * (dir === "v" && w.cjk ? 0 : 1);
		for (const k of w.idx) {
			const ch = chars[k].ch;
			const vertCjk = dir === "v" && w.cjk;
			const a = vertCjk ? PUNCT.test(ch) ? .55 : 1.02 : advanceOf(ch);
			const rot = dir === "v" && (!w.cjk || TURN_IN_VERTICAL.test(ch)) ? Math.PI / 2 : 0;
			const s = w.scale * (w.cjk ? complexScale(ch, w.scale) : 1);
			items.push({
				k,
				off: pen + a * s / 2,
				s,
				rot,
				punct: vertCjk && PUNCT.test(ch)
			});
			pen += a * s;
			thick = Math.max(thick, s);
		}
	});
	return dir === "h" ? {
		dir,
		items,
		w: pen,
		h: thick
	} : {
		dir,
		items,
		w: thick,
		h: pen
	};
};
/** 量好的块放到中心 (cx, cy)：横排底边对齐，竖排中线对齐，竖排的句读点放在格子右上。 */
var emitBlock = (m, cx, cy, out) => {
	for (const it of m.items) if (m.dir === "h") out.push({
		k: it.k,
		x: cx - m.w / 2 + it.off,
		y: cy + m.h / 2 - it.s / 2,
		s: it.s,
		rot: 0
	});
	else out.push({
		k: it.k,
		x: cx + (it.punct ? it.s * .3 : 0),
		y: cy - m.h / 2 + it.off - (it.punct ? it.s * .2 : 0),
		s: it.s,
		rot: it.rot
	});
};
var hasTurned = (m) => m.items.some((it) => it.rot) ? 1 : 0;
//#endregion
//#region src/components/visualizer/nebbia/nebbiaCompositions.ts
var M = (ctx, i, dir) => measureBlock(ctx.blocks[i], ctx.chars, dir);
/** 几行块：行内底边对齐，行与行按真实行高叠起来，shifts 是每行横向错开（× 最宽行宽）。 */
var flowRows = (ctx, rows, shifts) => {
	const out = [];
	const rowMs = rows.map((r) => r.map((i) => M(ctx, i, "h")));
	const rowW = rowMs.map((ms) => ms.reduce((s, m) => s + m.w, 0) + FLOW_GAP * (ms.length - 1));
	const widest = Math.max(...rowW);
	let y = 0;
	rowMs.forEach((ms, ri) => {
		const rh = Math.max(...ms.map((m) => m.h));
		let x = -rowW[ri] / 2 + shifts[ri] * widest;
		ms.forEach((m) => {
			emitBlock(m, x + m.w / 2, y + rh - m.h / 2, out);
			x += m.w + FLOW_GAP;
		});
		y += rh + STACK_GAP;
	});
	return {
		items: out,
		vRot: 0
	};
};
var COMPOSITIONS = {
	ribbon: (ctx) => flowRows(ctx, [ctx.blocks.map((_, i) => i)], [0]),
	lines2(ctx) {
		const n = ctx.blocks.length;
		if (n < 2) return null;
		const ms = ctx.blocks.map((_, i) => M(ctx, i, "h")), total = ms.reduce((s, m) => s + m.w, 0);
		let acc = 0, cut = 1, best = Infinity;
		ms.forEach((m, i) => {
			acc += m.w;
			if (i < n - 1 && Math.abs(acc - total / 2) < best) {
				best = Math.abs(acc - total / 2);
				cut = i + 1;
			}
		});
		return flowRows(ctx, [[...Array(cut).keys()], [...Array(n - cut).keys()].map((i) => i + cut)], [-.12, .12]);
	},
	lines3(ctx) {
		const n = ctx.blocks.length;
		if (n < 3) return null;
		const ms = ctx.blocks.map((_, i) => M(ctx, i, "h")), total = ms.reduce((s, m) => s + m.w, 0);
		const rows = [[]];
		let acc = 0;
		ms.forEach((m, i) => {
			if (rows[rows.length - 1].length && rows.length < 3 && (acc + m.w / 2 > total / 3 * rows.length || n - i <= 3 - rows.length)) rows.push([]);
			rows[rows.length - 1].push(i);
			acc += m.w;
		});
		return rows.length === 3 ? flowRows(ctx, rows, [
			-.14,
			.1,
			-.04
		]) : null;
	},
	cross(ctx) {
		const { blocks, h } = ctx, n = blocks.length;
		if (n < 3 || n > 7) return null;
		const top = Math.floor(h / 2), right = Math.ceil((n - 1 - h) / 2);
		if (top === 0 && h + right + 1 >= n) return null;
		const out = [], hm = M(ctx, h, "h");
		emitBlock(hm, 0, 0, out);
		let vRot = 0;
		let x = -hm.w / 2 - STACK_GAP;
		for (let i = h - 1; i >= top; i -= 1) {
			const m = M(ctx, i, "h");
			emitBlock(m, x - m.w / 2, (hm.h - m.h) / 2, out);
			x -= m.w + FLOW_GAP;
		}
		let y = -hm.h / 2 - STACK_GAP;
		for (let i = top - 1; i >= 0; i -= 1) {
			const m = M(ctx, i, "v");
			vRot += hasTurned(m);
			emitBlock(m, 0, y - m.h / 2, out);
			y -= m.h + STACK_GAP;
		}
		x = hm.w / 2 + STACK_GAP;
		for (let i = h + 1; i <= h + right; i += 1) {
			const m = M(ctx, i, "h");
			emitBlock(m, x + m.w / 2, (hm.h - m.h) / 2, out);
			x += m.w + FLOW_GAP;
		}
		y = hm.h / 2 + STACK_GAP;
		for (let i = h + right + 1; i < n; i += 1) {
			const m = M(ctx, i, "v");
			vRot += hasTurned(m);
			emitBlock(m, 0, y + m.h / 2, out);
			y += m.h + STACK_GAP;
		}
		return {
			items: out,
			vRot
		};
	},
	pillar(ctx) {
		const { blocks, h } = ctx, n = blocks.length;
		if (n < 2 || n > 6) return null;
		const out = [], hm = M(ctx, h, "v");
		let vRot = hasTurned(hm);
		emitBlock(hm, 0, 0, out);
		const top = -hm.h / 2 + .15;
		const side = (from, to, dirX) => {
			const cols = [[]];
			let y = top;
			for (let i = from; i !== to; i += 1) {
				const m = M(ctx, i, "v");
				vRot += hasTurned(m);
				if (y + m.h > hm.h / 2 + .6 && cols[cols.length - 1].length) {
					cols.push([]);
					y = top;
				}
				cols[cols.length - 1].push(m);
				y += m.h + STACK_GAP;
			}
			let colX = dirX * (hm.w / 2 + FLOW_GAP);
			for (const col of dirX > 0 ? cols : [...cols].reverse()) {
				y = top;
				for (const m of col) {
					emitBlock(m, colX + dirX * m.w / 2, y + m.h / 2, out);
					y += m.h + STACK_GAP;
				}
				colX += dirX * (Math.max(0, ...col.map((m) => m.w)) + FLOW_GAP);
			}
		};
		side(0, h, -1);
		side(h + 1, n, 1);
		return {
			items: out,
			vRot
		};
	},
	header(ctx) {
		const { blocks, h } = ctx, n = blocks.length;
		if (n < 3 || n - 1 - h < 2) return null;
		const out = [], hm = M(ctx, h, "h");
		emitBlock(hm, 0, 0, out);
		if (h > 0) {
			const ms = blocks.slice(0, h).map((_, i) => M(ctx, i, "h"));
			const rowW = ms.reduce((s, m) => s + m.w, 0) + FLOW_GAP * (h - 1), rowH = Math.max(...ms.map((m) => m.h));
			let x = -rowW / 2;
			const y = -hm.h / 2 - STACK_GAP - rowH / 2;
			ms.forEach((m) => {
				emitBlock(m, x + m.w / 2, y + (rowH - m.h) / 2, out);
				x += m.w + FLOW_GAP;
			});
		}
		let y = hm.h / 2 + STACK_GAP;
		const L = -hm.w * .22 - FLOW_GAP / 2, R = hm.w * .22 + FLOW_GAP / 2;
		for (let i = h + 1; i < n; i += 2) {
			const a = M(ctx, i, "h"), b = i + 1 < n ? M(ctx, i + 1, "h") : null;
			const rh = Math.max(a.h, b ? b.h : 0);
			emitBlock(a, L - a.w / 2, y + rh - a.h / 2, out);
			if (b) emitBlock(b, R + b.w / 2, y + rh - b.h / 2, out);
			y += rh + STACK_GAP;
		}
		return {
			items: out,
			vRot: 0
		};
	},
	badge(ctx) {
		const { blocks, h } = ctx, n = blocks.length;
		if (n < 3 || n > 7 || h !== 0) return null;
		const out = [], hm = M(ctx, 0, "v");
		const ms = blocks.slice(1).map((_, i) => M(ctx, i + 1, "h"));
		const colW = Math.max(Math.max(...ms.map((m) => m.w)), hm.h * .9);
		emitBlock(hm, hm.w / 2, hm.h / 2, out);
		let x = hm.w + FLOW_GAP, y = 0, rowH = 0;
		const left = () => y < hm.h ? hm.w + FLOW_GAP : 0;
		ms.forEach((m) => {
			if (x > left() && x + m.w > hm.w + .3 + colW) {
				y += rowH + STACK_GAP;
				x = left();
				rowH = 0;
			}
			emitBlock(m, x + m.w / 2, y + m.h / 2, out);
			x += m.w + FLOW_GAP;
			rowH = Math.max(rowH, m.h);
		});
		return {
			items: out,
			vRot: hasTurned(hm)
		};
	},
	columns(ctx) {
		const { blocks } = ctx, n = blocks.length;
		if (n < 2 || n > 5 || blocks.some((b) => b.words.some((w) => !w.cjk))) return null;
		const out = [];
		let x = 0;
		blocks.forEach((_, i) => {
			const m = M(ctx, i, "v");
			emitBlock(m, x + m.w / 2, m.h / 2 + i % 2 * .5, out);
			x += m.w + STACK_GAP;
		});
		return {
			items: out,
			vRot: 0
		};
	},
	orbit(ctx) {
		const { blocks, h } = ctx, n = blocks.length;
		if (n < 4 || n > 7) return null;
		const out = [], hm = M(ctx, h, "h");
		emitBlock(hm, 0, 0, out);
		const rects = [{
			x0: -hm.w / 2,
			x1: hm.w / 2,
			y0: -hm.h / 2,
			y1: hm.h / 2
		}];
		const sep = (a, b) => Math.max(a.x0 - b.x1, b.x0 - a.x1, a.y0 - b.y1, b.y0 - a.y1);
		let ang = -Math.PI * .75, vRot = 0;
		const base = Math.hypot(hm.w, hm.h) / 2 + STACK_GAP;
		for (let i = 0; i < n; i += 1) {
			if (i === h) continue;
			let r = base, a = ang, rect = null, m = M(ctx, i, "h");
			for (let tries = 0; tries < 600 && !rect; tries += 1) {
				m = M(ctx, i, Math.abs(Math.cos(a)) > .75 ? "v" : "h");
				const cx = Math.cos(a) * r * 1.25, cy = Math.sin(a) * r * .8;
				const c = {
					x0: cx - m.w / 2,
					x1: cx + m.w / 2,
					y0: cy - m.h / 2,
					y1: cy + m.h / 2
				};
				if (rects.every((q) => sep(q, c) >= .3)) rect = c;
				else {
					a += .08;
					if (tries % 80 === 79) r += .5;
				}
			}
			if (!rect) return null;
			rects.push(rect);
			vRot += hasTurned(m);
			emitBlock(m, (rect.x0 + rect.x1) / 2, (rect.y0 + rect.y1) / 2, out);
			ang = a + .5;
		}
		return {
			items: out,
			vRot
		};
	}
};
/** 构图的额外偏好分（越小越常用）：十字、竖柱、刊头是商籁的招牌，多用；横条、两行最稳；环绕、徽章偶尔。 */
var COMPOSITION_BIAS = {
	ribbon: 12,
	lines2: 10,
	lines3: 14,
	cross: 0,
	pillar: 1,
	header: 1,
	badge: 4,
	columns: 2,
	orbit: 4
};
var SIMPLE_COMPOSITIONS = /* @__PURE__ */ new Set([
	"ribbon",
	"lines2",
	"lines3"
]);
//#endregion
//#region src/components/visualizer/nebbia/nebbiaLayout.ts
/** 多留着的句子占地方的权重：有空地就别压上去，但不为它缩小字号。 */
var LINGER_WEIGHT = .03;
var bboxOf = (items) => {
	let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
	for (const it of items) {
		x0 = Math.min(x0, it.x - it.s / 2);
		x1 = Math.max(x1, it.x + it.s / 2);
		y0 = Math.min(y0, it.y - it.s / 2);
		y1 = Math.max(y1, it.y + it.s / 2);
	}
	return {
		x0,
		x1,
		y0,
		y1,
		w: x1 - x0,
		h: y1 - y0
	};
};
var overlapArea = (a, b) => Math.max(0, Math.min(a.x1, b.x1) - Math.max(a.x0, b.x0)) * Math.max(0, Math.min(a.y1, b.y1) - Math.max(a.y0, b.y0));
/** 排整首歌：每句一个数组，和 chars 一一对应（空格也有位置，但不画）。 */
var layoutNebbiaSong = (lines, opts) => {
	const { W, H, jitter, layouts, fontScale, visibleUntil, fogAt, lingerUntil } = opts;
	const mx = W * .05, my = H * .07;
	const Smin = Math.max(26, H * .065) * fontScale, Smax = H * .14 * fontScale;
	const placed = [];
	const recent = [];
	let prev = null;
	let titleBox = null;
	const creditsCandidate = (ctx, kind) => {
		const res = (kind === "title" ? null : COMPOSITIONS.ribbon(ctx)) ?? pickWide(ctx);
		const bb = bboxOf(res.items);
		const cap = kind === "title" ? Smax * 1.15 : Smax * .55;
		const S = Math.min(cap, (W - mx * 2) * .8 / bb.w, H * .32 / bb.h);
		const bw = bb.w * S, bh = bb.h * S;
		const cy = kind === "title" || !titleBox ? H * .42 : titleBox.y1 + bh / 2 + S * .6;
		const box = {
			x0: W / 2 - bw / 2,
			x1: W / 2 + bw / 2,
			y0: cy - bh / 2,
			y1: cy + bh / 2
		};
		if (kind === "title") titleBox = box;
		return {
			score: 0,
			name: "ribbon",
			items: res.items,
			bb,
			S,
			cx: W / 2,
			cy,
			box
		};
	};
	const pickWide = (ctx) => {
		const one = COMPOSITIONS.ribbon(ctx), bb = bboxOf(one.items);
		return (Math.min(Smax * 1.15, (W - mx * 2) * .8 / bb.w) >= Smin ? null : COMPOSITIONS.lines2(ctx)) ?? one;
	};
	return lines.map((line, li) => {
		const { chars } = line;
		const rnd = createVisualizerRng(hashVisualizerSeed(chars.map((c) => c.ch).join("")) + li * 7919 >>> 0);
		const visible = chars.filter((c) => c.ch.trim());
		const fast = visible.length > 0 && (line.end - line.t) / visible.length < .22;
		const words = mergeWords(chars, line.words);
		if (!words.length) return chars.map(() => ({
			x: W / 2,
			y: H / 2,
			s: Smin,
			rot: 0
		}));
		const roles = assignRoles(chars, words);
		const RS = fast ? ROLE_SCALE_FAST : ROLE_SCALE;
		const busy = placed.filter((p) => p.linger > line.t - .3).map((p) => ({
			box: p.box,
			w: p.until <= line.t - .3 ? LINGER_WEIGHT : line.t <= p.fogAt ? 1 : .6 + .4 * clamp((p.until - line.t) / Math.max(.001, p.until - p.fogAt))
		}));
		let best = line.credits ? creditsCandidate({
			blocks: makeBlocks(chars, words, words.map(() => "support"), ROLE_SCALE, 9),
			h: 0,
			chars
		}, line.credits) : null;
		if (!best) for (const maxBlocks of [5, 7]) {
			const blocks = makeBlocks(chars, words, roles, RS, maxBlocks);
			const ctx = {
				blocks,
				h: Math.max(0, blocks.findIndex((b) => b.role === "hero")),
				chars
			};
			for (const name of Object.keys(COMPOSITIONS)) {
				if (!layouts.includes(name)) continue;
				const res = COMPOSITIONS[name](ctx);
				if (!res || !res.items.length) continue;
				const bb = bboxOf(res.items);
				const maxH = H * (name === "ribbon" ? .28 : .5), maxW = (W - mx * 2) * (SIMPLE_COMPOSITIONS.has(name) ? .94 : .68);
				const Sfit = Math.min(maxW / bb.w, maxH / bb.h, Smax);
				if (Sfit < Smin * .75) continue;
				for (const S of [
					Sfit,
					Sfit * .8,
					Sfit * .64,
					Sfit * .5
				].filter((v, i) => i === 0 || v >= Smin * .75)) {
					const bw = bb.w * S, bh = bb.h * S;
					for (const fx of [
						.5,
						.3,
						.7
					]) for (const fy of [
						.25,
						.42,
						.58,
						.75
					]) {
						const cx = clamp(fx * W, mx + bw / 2, W - mx - bw / 2), cy = clamp(fy * H, my + bh / 2, H - my - bh / 2);
						const box = {
							x0: cx - bw / 2,
							x1: cx + bw / 2,
							y0: cy - bh / 2,
							y1: cy + bh / 2
						};
						const pad = S * .3, padBox = {
							x0: box.x0 - pad,
							x1: box.x1 + pad,
							y0: box.y0 - pad,
							y1: box.y1 + pad
						};
						let score = 0;
						for (const b of busy) score += overlapArea(padBox, b.box) / (bw * bh) * 1e3 * b.w;
						score -= S / H * 100;
						if (S < Smin) score += 40 + (Smin - S) / Smin * 200;
						score += COMPOSITION_BIAS[name];
						score += res.vRot * (fast ? 10 : 4);
						if (fast && !SIMPLE_COMPOSITIONS.has(name)) score += 6;
						if (maxBlocks === 7 && blocks.length <= 5) score += 100;
						const rep = recent.lastIndexOf(name);
						if (rep >= 0) score += [
							18,
							9,
							4
						][recent.length - 1 - rep];
						if (prev && Math.abs(prev.cx - cx) < W * .08 && Math.abs(prev.cy - cy) < H * .08) score += 8;
						score += Math.abs(cy - H * .5) / H * 8;
						score += rnd() * 8;
						if (!best || score < best.score) best = {
							score,
							name,
							items: res.items,
							bb,
							S,
							cx,
							cy,
							box
						};
					}
				}
			}
		}
		if (!best) {
			const ctx = {
				blocks: makeBlocks(chars, words, roles, ROLE_SCALE_FAST, 9),
				h: 0,
				chars
			};
			const res = COMPOSITIONS.lines3(ctx) ?? COMPOSITIONS.lines2(ctx) ?? COMPOSITIONS.ribbon(ctx);
			const bb = bboxOf(res.items);
			const S = Math.min(Smax, (W - mx * 2) / bb.w, (H - my * 2) / bb.h);
			best = {
				score: 0,
				name: "lines3",
				items: res.items,
				bb,
				S,
				cx: W / 2,
				cy: H / 2,
				box: {
					x0: W / 2 - bb.w * S / 2,
					x1: W / 2 + bb.w * S / 2,
					y0: H / 2 - bb.h * S / 2,
					y1: H / 2 + bb.h * S / 2
				}
			};
		}
		const chosen = best;
		placed.push({
			box: chosen.box,
			until: visibleUntil(li),
			fogAt: fogAt(li),
			linger: Math.max(visibleUntil(li), lingerUntil?.(li) ?? 0)
		});
		recent.push(chosen.name);
		if (recent.length > 3) recent.shift();
		prev = chosen;
		const { bb, S, cx, cy } = chosen;
		const tilt = (rnd() - .5) * .04 * jitter;
		const byK = new Map(chosen.items.map((it) => [it.k, it]));
		let lastPos = {
			x: cx,
			y: cy,
			s: S,
			rot: 0
		};
		return chars.map((_, k) => {
			const it = byK.get(k);
			if (!it) return {
				...lastPos,
				rot: 0
			};
			const x = cx + (it.x - (bb.x0 + bb.x1) / 2) * S, y0 = cy + (it.y - (bb.y0 + bb.y1) / 2) * S;
			const s = it.s * S * (1 + (rnd() - .5) * .08 * jitter);
			lastPos = {
				x: x + (rnd() - .5) * S * .04 * jitter,
				y: y0 + (x - cx) * tilt + (rnd() - .5) * S * .05 * jitter,
				s,
				rot: it.rot + (rnd() - .5) * .08 * jitter + tilt
			};
			return lastPos;
		});
	});
};
//#endregion
//#region src/components/visualizer/nebbia/nebbiaScene.ts
/** 一句的消失方式：两种都开就按种子随机。 */
var lineModeOf = (fade, idx, seed) => fade.length === 1 ? fade[0] : createVisualizerRng(seed + idx * 977 + 3 >>> 0)() < .5 ? "fog" : "fingers";
/** 写完后开始起雾的时刻：下一句开始（最多唱完 6 秒）后再保持 hold 秒。 */
var fogStartOf = (end, next, hold) => Math.min(next, end + 6) + hold;
/** 屏上还空着时，一句最多比 fogStartOf 多留几秒；也最多留到后面第 LINGER_LINES 句开始后 hold 秒。 */
var LINGER_MAX = 16;
var LINGER_LINES = 3;
/** 一个字挑水珠：每一笔沿边缘零星凝出小水珠，少数笔画底部会淌下一颗。 */
var decorate = (c, base, rnd, warp) => {
	const g = warpGlyph(base, createVisualizerRng(Math.floor(rnd() * 1e9)), warp);
	c.glyph = g;
	c.beads = g.strokes.map((st) => {
		const out = [], step = 7 / c.s;
		for (let s = step * rnd(); s < st.len; s += step * (.5 + rnd())) {
			if (rnd() > NEBBIA_FIXED.beads) continue;
			const [x, y, nx, ny] = pointAt(st, s), side = rnd() < .5 ? -1 : 1;
			out.push({
				s,
				x,
				y,
				nx: nx * side,
				ny: ny * side,
				r: 1.6 + rnd() ** 2.2 * 3.6,
				j: rnd()
			});
		}
		return out;
	});
	c.drips = g.strokes.map(() => rnd() < NEBBIA_FIXED.drip * .22 ? {
		delay: .3 + rnd() * 1.6,
		len: 30 + rnd() * 130,
		dur: 2 + rnd() * 3.5,
		r: 3.2 + rnd() * 2.6,
		seed: rnd() * 100
	} : null);
	c.ends = g.strokes.map(() => ({
		h: rnd(),
		j: rnd()
	}));
};
/** 自然书写一个字要几秒。 */
var naturalWriteTime = (g, speed) => (g.total * .28 + (g.strokes.length - 1) * .06) / speed;
/** 按速度系数 k（用时 = 自然用时 × k）一个接一个写，返回每个字的开始时刻和写完的时刻。 */
var scheduleWrite = (cs, nat, k) => {
	let end = -Infinity;
	return {
		starts: cs.map((c, i) => {
			const t0 = Math.max(c.t, end);
			end = t0 + nat[i] * k;
			return t0;
		}),
		end
	};
};
/**
* 一句的出现方式和书写节奏：写字不必跟着每个字唱的那一点，可以一直写到下一句开唱（或这句唱完，取晚的）。
* 字照顺序一个接一个写，不早于开唱；整句统一一个速度系数，正好写完，最慢是自然速度、最快压到 0.3 倍。
* 书写的两种（手指书写、哈气后书写）开着几种就按种子挑一种；慢慢显现也开着时，压到 0.3 倍都写不完的句子改成慢慢显现，
* 只开慢慢显现就句句显现。
*/
var applyAppear = (line, tuning, idx, seed) => {
	const kinds = tuning.appear.filter((a) => a !== "fade");
	const canFade = tuning.appear.includes("fade");
	const kind = kinds.length ? kinds[Math.floor(createVisualizerRng(seed + idx * 613 + 11 >>> 0)() * kinds.length)] : null;
	const cs = line.chars.filter((c) => c.glyph);
	const nat = cs.map((c) => naturalWriteTime(c.glyph, tuning.writeSpeed));
	const until = Math.max(line.next, line.end);
	let k = 1;
	if (scheduleWrite(cs, nat, 1).end > until) {
		let lo = .3, hi = 1;
		for (let n = 0; n < 14; n += 1) {
			const m = (lo + hi) / 2;
			if (scheduleWrite(cs, nat, m).end > until) hi = m;
			else lo = m;
		}
		k = lo;
	}
	const plan = scheduleWrite(cs, nat, k);
	const fade = !kind || canFade && cs.length > 0 && plan.end > until + .001;
	cs.forEach((c, i) => {
		c.wt = plan.starts[i];
		c.wd = nat[i] * k;
	});
	if (kind === "breath" && !fade && cs.length) {
		line.appearBreathAt = cs[0].wt - NEBBIA_FIXED.breathSpread - .3;
		line.appearBreathUntil = line.end + NEBBIA_FIXED.breathHold;
	}
	for (const c of line.chars) c.appearDur = fade ? clamp(c.d * 3, .35, 1.2) : 0;
};
/** 片尾的歌手等曲名写完再写：整句的书写时刻往后挪到曲名最后一个字写完后 0.4 秒。 */
var alignCredits = (laid, source) => {
	const ti = source.findIndex((l) => l.credits === "title"), ai = source.findIndex((l) => l.credits === "artist");
	if (ti < 0 || ai < 0) return;
	const written = laid[ti].chars.filter((c) => c.glyph);
	const last = written[written.length - 1];
	if (!last) return;
	const first = laid[ai].chars.find((c) => c.glyph);
	const shift = first ? Math.max(0, last.wt + last.wd + .4 - first.wt) : 0;
	for (const c of laid[ai].chars) c.wt += shift;
};
var lineRect = (line) => {
	let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity, S = 0;
	for (const c of line.chars) if (c.glyph) {
		x0 = Math.min(x0, c.x - c.s / 2);
		x1 = Math.max(x1, c.x + c.s / 2);
		y0 = Math.min(y0, c.y - c.s / 2);
		y1 = Math.max(y1, c.y + c.s / 2);
		S = Math.max(S, c.s);
	}
	return {
		x0,
		x1,
		y0,
		y1,
		S
	};
};
/** 排一首歌：source 来自 buildNebbiaLines，glyphs 是按主题字体的字形缓存。 */
var buildNebbiaScene = (source, glyphs, tuning, size, seed) => {
	const seedHash = hashVisualizerSeed(String(seed));
	const modes = source.map((l, i) => l.credits ? "fog" : lineModeOf(tuning.fade, i, seedHash));
	const fadeOf = (i) => tuning.refog + (modes[i] === "fog" ? 0 : 2.5);
	const creditsAt = source.find((l) => l.credits)?.t ?? Infinity;
	const beforeCredits = (i) => Math.max(source[i].end + .5, creditsAt - fadeOf(i) * .6);
	const fogAt = (i) => source[i].credits ? Infinity : Math.min(fogStartOf(source[i].end, source[i].next, tuning.hold), beforeCredits(i));
	const lingerAt = (i) => Math.max(fogAt(i), Math.min(fogAt(i) + LINGER_MAX, (source[i + LINGER_LINES]?.t ?? Infinity) + tuning.hold, beforeCredits(i)));
	const goneAt = (i) => fogAt(i) + fadeOf(i);
	const pos = layoutNebbiaSong(source, {
		W: size.W,
		H: size.H,
		jitter: tuning.jitter,
		layouts: tuning.layouts,
		fontScale: size.fontScale,
		visibleUntil: goneAt,
		fogAt,
		lingerUntil: (i) => lingerAt(i) + fadeOf(i)
	});
	const laid = source.map((line, li) => ({
		t: line.t,
		end: line.end,
		next: line.next,
		mode: modes[li],
		fogAt: fogAt(li),
		yieldAt: Infinity,
		breathAt: Infinity,
		breathUntil: Infinity,
		breathDur: NEBBIA_FIXED.breathSpread,
		appearBreathAt: Infinity,
		appearBreathUntil: Infinity,
		chars: line.chars.map((c, i) => {
			const p = pos[li][i], wide = isWideChar(c.ch) || isIconChar(c.ch);
			const out = {
				...c,
				x: p.x,
				y: p.y,
				s: p.s * (wide ? 1 : 1.15),
				rot: p.rot,
				glyph: null,
				beads: [],
				drips: [],
				ends: [],
				appearDur: 0,
				wt: c.t,
				wd: 0
			};
			const base = glyphs.get(c.ch);
			if (base) decorate(out, base, createVisualizerRng(li * 131 + i * 17 + 5 >>> 0), tuning.warp);
			return out;
		})
	}));
	laid.forEach((line, li) => applyAppear(line, tuning, li, seedHash));
	alignCredits(laid, source);
	const rects = laid.map(lineRect);
	const { breathSpread, breathHold } = NEBBIA_FIXED;
	laid.forEach((line, i) => {
		if (source[i].credits) return;
		const gone = lingerAt(i) + fadeOf(i);
		let by = -1;
		for (let j = i + 1; j < laid.length && laid[j].t < gone; j += 1) {
			const a = rects[i], b = rects[j];
			if (Math.min(a.x1, b.x1) > Math.max(a.x0, b.x0) && Math.min(a.y1, b.y1) > Math.max(a.y0, b.y0)) {
				line.yieldAt = yieldMoment(laid[j].t, line);
				by = j;
				break;
			}
		}
		line.fogAt = Math.max(fogAt(i), Math.min(lingerAt(i), line.yieldAt - fadeOf(i)));
		if (by >= 0 && !source[by].credits && line.yieldAt < line.fogAt + fadeOf(i)) {
			const from = Math.max(line.yieldAt - breathSpread - .3, writtenAt(line) + YIELD_READ);
			line.breathAt = from;
			line.breathDur = Math.max(.3, line.yieldAt - .3 - from);
			line.breathUntil = laid[by].end + breathHold;
		} else if (by >= 0 && line.mode === "fingers") laid[by].appearBreathAt = Infinity;
	});
	return laid;
};
/** 让位前多少秒开始收（快速起雾从让位前 0.6 秒起，哈气从 breathSpread + 0.3 秒起），和写完后至少留着看清的秒数。 */
var YIELD_LEAD = .6;
var YIELD_READ = .3;
/**
* 这句最早什么时候让位：后面那句开写的时刻，但不早于这句最后一个字写完（慢慢显现的显出一半）再留 YIELD_READ 秒。
* 不然唱得快、屏上又挤时，后面那句一压上来，这句写到一半就被哈气盖掉了（比如一句只唱一秒多，后半句没写就没了）。
*/
var yieldMoment = (nextT, line) => Math.max(nextT, writtenAt(line) + YIELD_READ + YIELD_LEAD);
/** 这句最后一个字写完（慢慢显现的显出一半）的时刻。 */
var writtenAt = (line) => {
	let done = line.t;
	for (const c of line.chars) if (c.glyph) done = Math.max(done, c.wd > 0 ? c.wt + c.wd : c.t + Math.min(c.appearDur, .5));
	return done;
};
/** 让位的句子在后面那句开写前 0.6 秒起用 1 秒快速起雾；屏上满了要哈气盖掉的，在白气鼓开的这一下里没了。 */
var yieldFactor = (line, T) => line.breathAt < Infinity ? 1 - smooth(clamp(((T - line.breathAt) / line.breathDur - .15) / .7)) : 1 - smooth(clamp((T - line.yieldAt + YIELD_LEAD) / 1));
/** 哈气盖掉的旧字在擦痕遮罩上留到多少：比起雾的阈值低，不再透出窗外，只让白气在那儿薄一点（着色器），留个浅浅的印子。 */
var BREATH_GHOST = .08;
/** 擦痕遮罩用的让位系数：哈气盖掉的不降到 0，留 BREATH_GHOST 的印子，跟着这句自己慢慢起雾一起淡掉。水珠还是用 yieldFactor。 */
var yieldMask = (line, T) => {
	const yf = yieldFactor(line, T);
	return line.breathAt < Infinity ? Math.max(yf, BREATH_GHOST) : yf;
};
//#endregion
//#region src/components/visualizer/nebbia/nebbiaHits.ts
/** 一格 20 毫秒，正好是人声包络的一帧。 */
var BUCKET = 1 / 50;
/** 升序数组里第一个不小于 v 的位置。 */
var lowerBound = (sorted, v) => {
	let lo = 0, hi = sorted.length;
	while (lo < hi) {
		const m = lo + hi >> 1;
		if (sorted[m] < v) lo = m + 1;
		else hi = m;
	}
	return lo;
};
/**
* 人声轨逐帧能量 0..1：按 ±1.5 秒内唱着的帧（高于 top − 28 dB）的 10%–95% 范围归一，再 ^1.2。按包络缓存。
* 窗口是一个随帧滑动的有序数组，进一帧插一个、出一帧删一个，不再每帧重排（结果逐位相同）。
*/
var energies = /* @__PURE__ */ new WeakMap();
var vocalEnvelopeEnergy = (env) => {
	const known = energies.get(env);
	if (known) return known;
	const { db, top, fps } = env;
	const n = db.length, reach = Math.round(1.5 * fps), floor = top - 28;
	const e = new Float32Array(n);
	const win = [];
	for (let j = 0; j < Math.min(n, reach); j += 1) if (db[j] > floor) win.splice(lowerBound(win, db[j]), 0, db[j]);
	for (let i = 0; i < n; i += 1) {
		if (i > 0) {
			const enter = i + reach - 1, leave = i - reach - 1;
			if (enter < n && db[enter] > floor) win.splice(lowerBound(win, db[enter]), 0, db[enter]);
			if (leave >= 0 && db[leave] > floor) win.splice(lowerBound(win, db[leave]), 1);
		}
		if (db[i] <= floor) continue;
		const a = win[Math.floor(win.length * .1)], b = Math.max(a + 3, win[Math.floor(win.length * .95)]);
		e[i] = clamp((db[i] - a) / (b - a)) ** 1.2;
	}
	energies.set(env, e);
	return e;
};
/**
* 整首歌唱得多响，乘在人声轨的小雨点密度上：上面的逐帧能量只看前后几秒的起伏，一首从头喊到尾的和轻声的慢歌
* 平均下来雨一样大。按人声轨的 `top`（响的那一档）算：−17.4 dB（郑润泽《你》）为 1 倍，每响 8 dB 翻一倍，
* 夹在 0.5–3 倍（《凤舞九天》的 −3.8 dB 约 3 倍）。
*/
var songLoudness = (top) => clamp(2 ** ((top + 17.4) / 8), .5, 3);
/** 某时刻正在唱的那句（原型 activeRect：开唱前 0.3 秒到唱完后 1 秒）。 */
var activeLine = (laid, t) => laid.find((line) => t >= line.t - .3 && t <= line.end + 1) ?? null;
/** 人声频段的自适应归一：峰值慢慢回落、底慢慢抬升，大约对应原型的「±1.5 秒内的人声范围」。 */
var VocalEnergy = class {
	constructor() {
		this.floor = 0;
		this.peak = 1;
		this.value = 0;
	}
	update(raw, dt) {
		const k = 1 - Math.exp(-dt / 3);
		this.peak = Math.max(raw, this.peak + (raw - this.peak) * k * .5);
		this.floor = Math.min(raw, this.floor + (raw - this.floor) * k * .3);
		this.value = clamp((raw - this.floor) / Math.max(this.peak - this.floor, 8)) ** 1.2;
		return this.value;
	}
};
var NebbiaHits = class {
	constructor(seed) {
		this.seed = seed;
		this.big = [];
		this.small = [];
		this.lastBucket = -1;
		this.vocal = null;
		this.vocalFrom = 0;
		this.loud = 1;
	}
	/**
	* 排好整首的大雨点，W、H 是 CSS 像素，大小按 1 倍排、画的时候再乘（`draw` 的 size），拖强度滑杆不用重排。
	* 有人声轨（`env`）时砸在起音上，否则砸在词开唱处；小雨点也改用人声轨逐格的能量。
	*/
	buildBig(laid, words, W, H, env = null) {
		this.big = [];
		this.small = [];
		this.lastBucket = -1;
		this.vocal = env && env.fps === 50 ? vocalEnvelopeEnergy(env) : null;
		this.vocalFrom = this.vocal ? env?.from ?? 0 : 0;
		this.loud = env && this.vocal ? songLoudness(env.top) : 1;
		const rnd = createVisualizerRng(mixVisualizerSeed(this.seed, 911));
		const k = Math.min(W, H) / 720;
		const add = (t, line) => {
			const rect = line ? lineRect(line) : null;
			let x = 0, y = 0;
			for (let tries = 0; tries < 8; tries += 1) {
				x = W * (.03 + .94 * rnd());
				y = H * (.03 + .94 * rnd());
				if (!rect || x < rect.x0 - 20 || x > rect.x1 + 20 || y < rect.y0 - 20 || y > rect.y1 + 20) break;
			}
			const R = (7 + rnd() * 6) * k;
			const sat = Array.from({ length: 4 + Math.floor(rnd() * 5) }, () => {
				const a = rnd() * 6.28, d = R * (1.5 + rnd() * 1.4);
				return [
					Math.cos(a) * d,
					Math.sin(a) * d * .85 + R * .2,
					(1 + rnd() * 1.6) * k
				];
			});
			this.big.push({
				t,
				x,
				y,
				R,
				big: true,
				sat,
				seed: rnd() * 100
			});
		};
		const vocalStart = env && this.vocal ? this.vocalFrom / env.fps : Infinity;
		laid.forEach((line, li) => {
			for (const w of words[li] ?? []) {
				const t = line.chars[w[0]].t;
				if (t < vocalStart && rnd() < .6) add(t, line);
			}
		});
		if (env && this.vocal) {
			const e = this.vocal;
			for (const o of env.onsets) if (e[o] > .15 || rnd() < .3) add(o / env.fps, activeLine(laid, o / env.fps));
		}
		this.big.sort((a, b) => a.t - b.t);
	}
	/**
	* 补上新到的格子里的小雨点；拖进度时只补最近 life 秒。有人声轨时每格用那一格的能量，
	* 否则用这一帧播放器频段的 `energy`。
	*/
	advance(T, energy, density, life, W, H) {
		const bucket = Math.floor(T / BUCKET);
		if (bucket < this.lastBucket || bucket - this.lastBucket > life / BUCKET) {
			this.small = [];
			this.lastBucket = bucket - Math.ceil(life / BUCKET);
		}
		if (density > 0) {
			const k = Math.min(W, H) / 720, vocal = this.vocal;
			const rateOf = (e) => (.15 + 7 * e * e) * density * BUCKET;
			const live = rateOf(energy);
			for (let b = this.lastBucket + 1; b <= bucket; b += 1) {
				const rnd = createVisualizerRng(mixVisualizerSeed(this.seed + b, 23249));
				if (rnd() >= (vocal && (b < 0 || b >= this.vocalFrom) ? rateOf(b >= 0 && b < vocal.length ? vocal[b] : 0) * this.loud : live)) continue;
				this.small.push({
					t: (b + rnd()) * BUCKET,
					x: W * (.03 + .94 * rnd()),
					y: H * (.03 + .94 * rnd()),
					R: (2 + rnd() * 3.5) * k,
					big: false,
					sat: null,
					seed: rnd() * 100
				});
			}
		}
		this.lastBucket = bucket;
		while (this.small.length && this.small[0].t < T - life) this.small.shift();
	}
	/** 画还活着的雨点：清点进遮罩，水珠进 motion。`size` 乘大雨点的半径和溅开的距离，半径不到 1 像素的不画。 */
	draw(ctx, motion, T, refog, beadHold, size) {
		const fogT = refog * .3, life = .4 + fogT + beadHold * .5 + refog;
		let lo = 0, hi = this.big.length;
		while (lo < hi) {
			const m = lo + hi >> 1;
			if (this.big[m].t < T - life) lo = m + 1;
			else hi = m;
		}
		ctx.setTransform(MASK_SCALE, 0, 0, MASK_SCALE, 0, 0);
		const one = (h, s) => {
			const R = h.R * s;
			const age = T - h.t;
			const v = 1 - smooth(clamp((age - .4) / fogT));
			const bv = 1 - smooth(clamp((age - .4 - beadHold * .5) / refog));
			if (h.big && v > .002) {
				for (let j = 0; j < 7; j += 1) {
					const a = h.seed + j * .9, d = R * .3;
					const x = h.x + Math.cos(a) * d, y = h.y + Math.sin(a * 1.3) * d;
					ctx.moveTo(x, y);
					ctx.lineTo(x + .1, y);
				}
				ctx.stroke(R * 1.3, v);
			}
			if (bv > .01) {
				const sq = Math.exp(-age / .05);
				motion.put(h.x, h.y + R * .1, R * .9 * (.6 + .4 * bv), bv, 1 + .5 * sq, 1 - .35 * sq);
				if (h.sat) for (const [dx0, dy0, r] of h.sat) {
					const out = clamp(age / .08), dx = dx0 * s, dy = dy0 * s;
					motion.put(h.x + dx * out, h.y + dy * out, r * (.55 + .45 * bv), bv * out);
				}
			}
		};
		if (size > 0) {
			for (let i = lo; i < this.big.length && this.big[i].t <= T; i += 1) if (this.big[i].R * size >= 1) one(this.big[i], size);
		}
		for (const h of this.small) if (h.t <= T) one(h, 1);
		ctx.setTransform(1, 0, 0, 1, 0, 0);
	}
	/** 排好的大雨点和还留着的小雨点（单测读）。 */
	scheduled() {
		return {
			big: this.big,
			small: this.small
		};
	}
	/** 一颗雨点从落下到完全消失要几秒。 */
	static lifeOf(refog, beadHold) {
		return .4 + refog * .3 + beadHold * .5 + refog;
	}
};
//#endregion
//#region src/components/visualizer/nebbia/nebbiaBreath.ts
var BREATH_SCALE = .25;
/** 一句的白气：贴着整句外框的椭圆，再在四周叠几团大圆，边缘不齐。 */
var buildBreath = (line, idx) => {
	const rnd = createVisualizerRng(idx * 6151 + 29 >>> 0);
	const { x0, x1, y0, y1, S } = lineRect(line);
	if (!Number.isFinite(x0)) return null;
	const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, rx = (x1 - x0) / 2 + S * .3, ry = (y1 - y0) / 2 + S * .3;
	const lobes = [{
		x: cx,
		y: cy,
		rx: rx * .95,
		ry: ry * .95
	}];
	const n = 5 + Math.floor(rnd() * 2), r0 = Math.min(rx, ry);
	for (let k = 0; k < n; k += 1) {
		const a = (k + rnd() * .6) / n * Math.PI * 2, r = r0 * (.45 + rnd() * .25);
		lobes.push({
			x: cx + Math.cos(a) * rx * .6,
			y: cy + Math.sin(a) * ry * .6,
			rx: r,
			ry: r
		});
	}
	return {
		lobes,
		cx,
		cy,
		ry
	};
};
var samePuffs = (a, b) => a.length === b.length && a.every((p, i) => p.b === b[i].b && p.c0 === b[i].c0 && p.g0 === b[i].g0 && p.b0 === b[i].b0 && p.u === b[i].u);
var NebbiaBreathMask = class {
	constructor() {
		this.canvas = document.createElement("canvas");
		this.active = false;
		this.version = 0;
		this.puffs = [];
		this.drawn = [];
		const ctx = this.canvas.getContext("2d");
		if (!ctx) throw new Error("Nebbia: no 2D context for the breath mask");
		this.ctx = ctx;
	}
	resize(W, H) {
		this.canvas.width = Math.max(1, Math.round(W * BREATH_SCALE));
		this.canvas.height = Math.max(1, Math.round(H * BREATH_SCALE));
		this.drawn = [];
		this.version += 1;
	}
	/** 每帧开头：重新记这一帧的几口气。 */
	begin() {
		this.puffs = [];
	}
	/**
	* 一句外框上的一口白气：`t0` 起在 `spread` 秒里从中线鼓开（要写的那句 0.3 秒后开写），到 `until`
	* 再用 breathFade 秒慢慢散。字照常写（nebbiaMask.ts），写过的地方在白气上擦开。这里只记下，end() 时才画。
	* `melt`：让位时盖掉旧句的那口气才把底下的字糊开（B 通道）；「哈气后书写」的出场白气不糊旁边的字。
	*/
	drawLine(line, idx, T, t0, until, spread, melt) {
		const { breathFade } = NEBBIA_FIXED;
		if (T < t0) return;
		const s = 1 - smooth(clamp((T - Math.max(until, t0 + spread)) / breathFade));
		if (s <= .002) return;
		if (line.breath === void 0) line.breath = buildBreath(line, idx);
		const b = line.breath;
		if (!b) return;
		const u = clamp((T - t0) / spread);
		const g0 = Math.round(255 * smooth(clamp(u * 1.4)));
		const b0 = melt ? Math.round(255 * smooth(clamp(u * 2.5)) * (1 - smooth(clamp((u - .8) / .2)))) : 0;
		this.puffs.push({
			b,
			c0: Math.round(255 * s),
			g0,
			b0,
			u
		});
	}
	/** 每帧结尾：和上一帧画的一样就不动画布，不一样才清掉重画。 */
	end() {
		const { puffs } = this;
		this.active = puffs.length > 0;
		if (samePuffs(puffs, this.drawn)) return;
		const { ctx } = this;
		if (this.drawn.length) {
			ctx.setTransform(1, 0, 0, 1, 0, 0);
			ctx.globalCompositeOperation = "source-over";
			ctx.fillStyle = "#000";
			ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
		}
		for (const p of puffs) this.paint(p);
		this.drawn = puffs;
		this.version += 1;
	}
	paint({ b, c0, g0, b0, u }) {
		const e = 1 - (1 - u) ** 3;
		const kx = .7 + .3 * e, ky = .08 + .92 * e;
		const { ctx } = this;
		ctx.globalCompositeOperation = "lighten";
		for (const lb of b.lobes) {
			const x = b.cx + (lb.x - b.cx) * kx, y = b.cy + (lb.y - b.cy) * ky;
			ctx.setTransform(BREATH_SCALE * lb.rx * kx, 0, 0, BREATH_SCALE * Math.max(lb.ry * ky, 4), BREATH_SCALE * x, BREATH_SCALE * y);
			const gr = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
			gr.addColorStop(0, `rgb(${c0},${g0},${b0})`);
			gr.addColorStop(.45, `rgb(${Math.round(c0 * .7)},${g0},${b0})`);
			gr.addColorStop(.999, `rgb(0,${g0},${b0})`);
			gr.addColorStop(1, "rgb(0,0,0)");
			ctx.fillStyle = gr;
			ctx.beginPath();
			ctx.arc(0, 0, 1, 0, Math.PI * 2);
			ctx.fill();
		}
		ctx.setTransform(1, 0, 0, 1, 0, 0);
	}
};
//#endregion
//#region src/components/visualizer/nebbia/nebbiaSnowGrid.ts
var NebbiaSnowGrid = class {
	constructor() {
		this.cells = [];
		this.gw = 1;
		this.gh = 1;
		this.size = 30;
	}
	reset(W, H, size) {
		this.size = size;
		this.gw = Math.ceil(W / size) + 1;
		this.gh = Math.ceil(H / size) + 1;
		this.cells = Array.from({ length: this.gw * this.gh }, () => []);
	}
	gx(x) {
		return Math.min(this.gw - 1, Math.max(0, Math.floor(x / this.size)));
	}
	gy(y) {
		return Math.min(this.gh - 1, Math.max(0, Math.floor(y / this.size)));
	}
	place(d) {
		if (!this.cells.length) return;
		const c = this.gx(d.x) + this.gy(d.y) * this.gw;
		if (c === d.cell) return;
		this.unplace(d);
		this.cells[c].push(d);
		d.cell = c;
	}
	unplace(d) {
		if (d.cell < 0) return;
		const a = this.cells[d.cell], j = a.indexOf(d);
		if (j >= 0) {
			a[j] = a[a.length - 1];
			a.pop();
		}
		d.cell = -1;
	}
	/** 挨着线段（每段 5 个数：x0、y0、x1、y1、宽）的：边（半径 radius）进到线段两边 pad 以内就 hit；reach 是最大的半径。 */
	alongSegments(segs, pad, reach, radius, hit) {
		for (let p = 0; p < segs.length; p += 5) {
			const hw = segs[p + 4] / 2, m = hw + pad + reach;
			const x0 = this.gx(Math.min(segs[p], segs[p + 2]) - m), x1 = this.gx(Math.max(segs[p], segs[p + 2]) + m);
			const y0 = this.gy(Math.min(segs[p + 1], segs[p + 3]) - m), y1 = this.gy(Math.max(segs[p + 1], segs[p + 3]) + m);
			for (let gy = y0; gy <= y1; gy += 1) for (let gx = x0; gx <= x1; gx += 1) for (const d of this.cells[gx + gy * this.gw]) if (!d.dead && segDist(d.x, d.y, segs, p) < hw + pad + radius(d)) hit(d);
		}
	}
	/** (x, y) 落在谁上：半径再加 extra 以内的第一个（只查周围一圈格子），没有返回 null。 */
	at(x, y, extra, radius) {
		if (!this.cells.length) return null;
		const cx = this.gx(x), cy = this.gy(y);
		for (let gy = Math.max(0, cy - 1); gy <= Math.min(this.gh - 1, cy + 1); gy += 1) for (let gx = Math.max(0, cx - 1); gx <= Math.min(this.gw - 1, cx + 1); gx += 1) for (const d of this.cells[gx + gy * this.gw]) if (!d.dead && Math.hypot(d.x - x, d.y - y) < radius(d) + extra) return d;
		return null;
	}
};
//#endregion
//#region src/components/visualizer/nebbia/nebbiaSnowTrails.ts
/** 走过多远才记一个点；擦掉多少（1 = 全擦开）。 */
var MOVE_MIN = 3;
var WIPE_CLEAR = .5;
var NebbiaSnowTrails = class {
	constructor() {
		this.list = [];
	}
	clear() {
		this.list.length = 0;
	}
	/** 水珠走到 (x, y)，擦痕宽 w：接着它正在擦的那一道往下记，没有就开一道新的。 */
	track(wipe, x, y, w) {
		if (!wipe) {
			const n = {
				pts: [x, y],
				w,
				end: null
			};
			this.list.push(n);
			return n;
		}
		const p = wipe.pts;
		wipe.w = Math.max(wipe.w * .98, w);
		if (Math.hypot(x - p[p.length - 2], y - p[p.length - 1]) > MOVE_MIN) p.push(x, y);
		return wipe;
	}
	/** 画进擦痕遮罩：time 是水的时钟。 */
	draw(ctx, time, hold, refog) {
		ctx.setTransform(MASK_SCALE, 0, 0, MASK_SCALE, 0, 0);
		for (let i = this.list.length - 1; i >= 0; i -= 1) {
			const wp = this.list[i];
			const v = wp.end === null ? 1 : 1 - smooth(clamp((time - wp.end - hold * .5) / (refog * .6)));
			if (v <= .002) {
				this.list.splice(i, 1);
				continue;
			}
			const p = wp.pts;
			if (p.length < 4) continue;
			ctx.moveTo(p[0], p[1]);
			for (let j = 2; j < p.length; j += 2) ctx.lineTo(p[j], p[j + 1]);
			ctx.stroke(wp.w, v * WIPE_CLEAR);
		}
		ctx.setTransform(1, 0, 0, 1, 0, 0);
	}
};
//#endregion
//#region src/components/visualizer/nebbia/nebbiaSnowWater.ts
/**
* 结冰的参数：停多久开始冻、多久冻透（秒）；往下挪多快（画面高 1000 时每秒像素）；多大的水珠才冻（看得见的半径，画面高 1000 时）；
* 冻透时看得见的半径是原来的几倍（grow，水的透镜收成更小更实的冰珠，小于 1）；看得见的半径大于 spinR（画面高 1000 时）的冰珠滑的时候左右来回转，最多转 spin 弧度。
*/
var iceParams = {
	freezeAfter: 1.5,
	freezeDur: 3,
	slide: 3,
	minR: 2.5,
	grow: .75,
	spinR: 7.5,
	spin: .35,
	maxIce: 200,
	off: false
};
/** 冻到多少开始往下挪。 */
var SLIDE_AT = .3;
/** 开始冻、冻透的时间按水珠大小（取对数）放长：看得见的半径刚到 minR 的照 freezeAfter、freezeDur 的秒数，大一倍的约 1.7 倍、大三倍的约 2.4 倍（大水珠难冻一些）。r 是看得见的半径，k 是画面高 / 1000。 */
var iceSizeScale = (r, k) => 1 + Math.log(Math.max(1, r / (Math.max(.5, iceParams.minR) * k)));
/** 窗上最多留多少颗小冰点（冰珠上限 iceParams.maxIce 的几倍）：冻住的蒸发得慢，一颗能挂二十来秒，不封顶会攒到几千颗。到顶了滑的就先不留，旧的化掉再留。 */
var SPECKS_PER_ICE = 1.5;
var rand$4 = (a, b) => a + Math.random() * (b - a);
/** 没有水珠在走时，水珠纹理多久重画一次（秒）。 */
var FIELD_EVERY = .05;
var NebbiaSnowWater = class {
	constructor() {
		this.drops = [];
		this.trails = new NebbiaSnowTrails();
		this.woken = [];
		this.changed = true;
		this.urgent = true;
		this.fieldAt = -Infinity;
		this.maxR = 40;
		this.grid = new NebbiaSnowGrid();
		this.W = 1;
		this.H = 1;
		this.k = 1;
		this.time = 0;
		this.specks = 0;
		this.frozen = 0;
		this.slip = 0;
		this.stick = 1600;
		this.evapTau = 150;
		this.evapEdge = 2.6;
		this.maxSize = 72;
	}
	resize(W, H) {
		if (W === this.W && H === this.H) return;
		this.W = W;
		this.H = H;
		this.k = H / 1e3;
		this.grid.reset(W, H, 70 * this.k * .3);
		this.drops.length = 0;
		this.trails.clear();
		this.woken = [];
		this.urgent = true;
		this.maxR = 40 * this.k;
	}
	/** 放一颗水珠：size 是精灵边长（看得见的半径约 size/4）。 */
	spawn(x, y, size, density = 1, spread = .5) {
		const d = {
			x,
			y,
			vx: 0,
			vy: 0,
			mass: (size * density) ** 2,
			density,
			sx: spread,
			sy: spread,
			resist: 0,
			shift: 0,
			nextMotion: 0,
			lastTx: x,
			lastTy: y,
			nextTrail: rand$4(20, 30) * this.k,
			parent: null,
			dead: false,
			pin: null,
			wipe: null,
			awake: false,
			cell: -1,
			wokeMass: 0,
			wokeX: 0,
			wokeY: 0,
			still: 0,
			ice: 0,
			iceV: 1,
			iceDur: 1,
			rot: Math.random() * Math.PI * 2,
			speck: false,
			slid: 0,
			tilt: 0
		};
		this.drops.push(d);
		this.grid.place(d);
		this.wake(d);
		return d;
	}
	/** 变大了（外面加了水）或刚放下：这一帧查合并。 */
	wake(d) {
		if (!d.awake && !d.dead) {
			d.awake = true;
			d.wokeMass = d.mass;
			d.wokeX = d.x;
			d.wokeY = d.y;
			this.woken.push(d);
		}
	}
	/**
	* 慢慢变大（还在化的雪往底下钉住的水珠里一点点加水）：比上次查合并时重了 5% 以上才再查。
	* 合并距离和半径成正比，每帧长那一点点碰不上新的水珠，不用每帧都查。
	*/
	grew(d) {
		if (d.mass > d.wokeMass * 1.05) this.wake(d);
	}
	/** 外面直接拿走一颗（雪被抹掉时它底下的水珠）：水珠纹理立刻重画。 */
	kill(d) {
		d.dead = true;
		this.urgent = true;
	}
	/** 精灵边长（横、竖）。 */
	size(d) {
		return [this.sizeX(d), (d.sy + 1) * Math.sqrt(Math.max(0, d.mass)) / d.density];
	}
	/** 精灵横向边长（热路径用，不分配数组）。 */
	sizeX(d) {
		return (d.sx + 1) * Math.sqrt(Math.max(0, d.mass)) / d.density;
	}
	step(dt) {
		if (dt <= 0) return;
		this.time += dt;
		const spread = .01 ** dt;
		for (let i = 0; i < this.drops.length; i += 1) if (!this.drops[i].dead) this.move(this.drops[i], dt, spread);
		this.collide();
		let specks = 0, frozen = 0;
		for (const d of this.drops) if (d.speck) specks += 1;
		else if (d.ice > 0) frozen += 1;
		this.specks = specks;
		this.frozen = frozen;
		for (let i = this.drops.length - 1; i >= 0; i -= 1) {
			const d = this.drops[i];
			if (!d.dead) continue;
			this.endWipe(d);
			this.grid.unplace(d);
			this.drops[i] = this.drops[this.drops.length - 1];
			this.drops.pop();
		}
	}
	move(d, dt, spread) {
		const k = this.k;
		d.mass = Math.min(d.mass, this.massCap(d));
		d.mass -= (this.evapEdge * k * Math.sqrt(Math.max(0, d.mass)) + d.mass / this.evapTau) * dt * (1 - .85 * d.ice);
		if (d.mass <= 0) {
			d.dead = true;
			return;
		}
		d.sx *= spread;
		d.sy *= spread;
		if (d.pin) {
			d.x = d.pin.x;
			d.y = d.pin.y;
			d.vx = d.vy = 0;
			d.still = 0;
			return;
		}
		if (this.freeze(d, dt)) return;
		if (d.vy === 0 && d.mass < this.stick * k * k) {
			if (d.wipe) this.endWipe(d);
			return;
		}
		if (this.time >= d.nextMotion) {
			d.nextMotion = this.time + rand$4(.1, .4);
			const maxResist = (30 + 40 * (1 - this.slip)) ** 2 * k * k * 4;
			d.resist = Math.random() * 2400 * k * maxResist;
			d.shift = Math.random() * rand$4(0, .1);
			if (d.mass < this.stick * k * k) d.resist = Math.max(d.resist, 4800 * k * d.mass);
		}
		const acc = (2400 * k * d.mass - d.resist) / d.mass;
		d.vy = Math.max(0, d.vy + acc * dt);
		d.vx = d.vy * d.shift;
		d.x += d.vx * dt;
		d.y += d.vy * dt;
		d.sy = Math.max(d.sy, .6 * Math.atan(d.vy * .005) / Math.PI);
		if (d.y > this.H + 100) {
			d.dead = true;
			return;
		}
		this.grid.place(d);
		if (d.vy > 8 * k) {
			d.wipe = this.trails.track(d.wipe, d.x, d.y, this.sizeX(d) * .3);
			this.wake(d);
			this.urgent = true;
		} else this.endWipe(d);
		if (Math.hypot(d.x - d.lastTx, d.y - d.lastTy) > d.nextTrail) this.split(d);
	}
	/** 结冰：停够了开始冻、冻着的往下挪；挪动由这里管了返回 true（不再走库的受力）。 */
	freeze(d, dt) {
		const p = iceParams, k = this.k;
		if (d.speck) {
			d.ice = 1;
			return true;
		}
		if (d.ice === 0) {
			if (p.off || d.vy > 0 || this.sizeX(d) / 4 < p.minR * k) {
				d.still = 0;
				return false;
			}
			d.still += dt;
			const scale = iceSizeScale(this.sizeX(d) / 4, k);
			if (d.still < p.freezeAfter * scale || this.frozen >= p.maxIce) return false;
			this.frozen += 1;
			d.ice = .001;
			d.iceV = rand$4(.65, 1.35);
			d.iceDur = Math.max(1, p.freezeDur * scale);
		}
		if (d.ice < 1) d.mass = Math.min(this.massCap(d), d.mass * Math.max(.25, p.grow) ** (2 * dt / d.iceDur));
		d.ice = Math.min(1, d.ice + dt / d.iceDur);
		if (d.ice < SLIDE_AT) {
			d.vx = d.vy = 0;
			return true;
		}
		const v = p.slide * k * d.iceV * Math.min(1, (d.ice - SLIDE_AT) / .15);
		d.vy += (v - d.vy) * Math.min(1, dt * 2);
		d.vx = Math.sin(this.time * .7 + d.rot * 5) * d.vy * .15;
		d.x += d.vx * dt;
		d.y += d.vy * dt;
		if (d.y > this.H + 100) {
			d.dead = true;
			return true;
		}
		d.slid += d.vy * dt;
		const over = this.sizeX(d) / 4 / k - p.spinR;
		const amp = over > 0 ? p.spin * Math.min(1, over / 6) : 0;
		d.tilt += (amp * Math.sin(d.slid / (14 * k) + d.rot * 3) - d.tilt) * Math.min(1, dt * 3);
		this.grid.place(d);
		if (Math.abs(d.x - d.wokeX) + Math.abs(d.y - d.wokeY) > k) this.wake(d);
		else this.grew(d);
		if (d.vy * FIELD_EVERY > .25 * k) this.urgent = true;
		if (Math.hypot(d.x - d.lastTx, d.y - d.lastTy) > d.nextTrail && d.mass > 300 * k * k && this.specks < p.maxIce * SPECKS_PER_ICE) {
			const t = this.spawn(d.x + rand$4(-1.5, 1.5) * k, d.y - this.sizeX(d) / 4, this.sizeX(d) * rand$4(.18, .3), 1, 0);
			t.speck = true;
			t.ice = 1;
			t.parent = d;
			d.mass -= t.mass;
			d.lastTx = d.x;
			d.lastTy = d.y;
			d.nextTrail = rand$4(10, 18) * k;
			this.specks += 1;
		}
		return true;
	}
	split(d) {
		if (d.mass < 1e3 * this.k * this.k) return;
		const [w, h] = this.size(d);
		const t = this.spawn(d.x + rand$4(-5, 5) * this.k, d.y - h / 4, w * rand$4(.3, .5), .2, 0);
		t.sx = .1;
		t.sy = d.vy * .01 * .6;
		t.parent = d;
		d.mass -= t.mass;
		d.lastTx = d.x;
		d.lastTy = d.y;
		d.nextTrail = rand$4(20, 30) * this.k;
	}
	endWipe(d) {
		if (d.wipe && d.wipe.end === null) d.wipe.end = this.time;
		d.wipe = null;
	}
	collide() {
		const { cells, gw, gh, size: cell } = this.grid, list = this.woken;
		this.woken = [];
		for (const d of list) {
			d.awake = false;
			if (d.dead) continue;
			const cx = Math.floor(d.x / cell), cy = Math.floor(d.y / cell), md = this.mergeDistance(d);
			for (let gy = cy - 1; gy <= cy + 1; gy += 1) for (let gx = cx - 1; gx <= cx + 1; gx += 1) {
				if (gx < 0 || gy < 0 || gx >= gw || gy >= gh) continue;
				for (const o of cells[gx + gy * gw]) {
					if (o === d || o.dead || o.parent === d || d.parent === o || d.parent && d.parent === o.parent) continue;
					if (Math.hypot(d.x - o.x, d.y - o.y) >= md + this.mergeDistance(o)) continue;
					const [big, small] = d.mass >= o.mass ? [d, o] : [o, d];
					const m = big.mass + small.mass;
					big.vx = (big.vx * big.mass + small.vx * small.mass) / m;
					big.vy = (big.vy * big.mass + small.vy * small.mass) / m;
					big.density = (big.density * big.mass + small.density * small.mass) / m;
					big.mass = Math.min(m, this.massCap(big));
					big.ice = big.ice > 0 ? (big.ice * (m - small.mass) + small.ice * small.mass) / m : 0;
					if (big.ice < .001) big.ice = 0;
					big.speck = big.speck && small.speck;
					small.dead = true;
					this.urgent = true;
					this.wake(big);
					if (small === d) break;
				}
				if (d.dead) break;
			}
		}
	}
	/**
	* 吸走挨着这些线段的水珠（每段 5 个数：x0、y0、x1、y1、宽）：水珠边碰到线段两边 pad 以内就算。
	* 只查线段附近几格；吸走的这一帧不再画，下一次 step 清掉。
	*/
	absorb(segs, pad) {
		this.grid.alongSegments(segs, pad, this.maxR, (d) => this.sizeX(d) / 4, (d) => this.kill(d));
	}
	/** (x, y) 落在哪颗水珠上：看得见的半径再加 extra 以内的第一颗，没有返回 null。 */
	near(x, y, extra) {
		return this.grid.at(x, y, extra, (d) => this.sizeX(d) / 4);
	}
	massCap(d) {
		return (this.maxSize * this.k * d.density) ** 2;
	}
	mergeDistance(d) {
		return this.sizeX(d) * (1 + d.sx) * .16;
	}
	/** 水珠走过的地方把雾擦薄（nebbiaSnowTrails.ts）。 */
	drawFog(ctx, hold, refog) {
		this.trails.draw(ctx, this.time, hold, refog);
	}
	/** 水珠实例（nebbiaDrops.ts 的格式：x、y、宽、高、折射强度、alpha）：看得见的半径 size/4，四边形是它的 8 倍。 */
	/** 没变到要重画时原样返回 out、changed 为 false。 */
	instances(out) {
		this.changed = this.urgent || this.time - this.fieldAt >= FIELD_EVERY;
		if (!this.changed) return out;
		this.urgent = false;
		this.fieldAt = this.time;
		out.length = 0;
		let maxR = 0;
		for (const d of this.drops) {
			const s = Math.sqrt(Math.max(0, d.mass)) / d.density, w = (d.sx + 1) * s, h = (d.sy + 1) * s;
			if (w < 2 || d.dead) continue;
			out.push(d.x, d.y, w * 2, h * 2, w / 50, 1);
			maxR = Math.max(maxR, w / 4);
		}
		this.maxR = maxR + 2 * this.k;
		return out;
	}
};
//#endregion
//#region src/components/visualizer/nebbia/nebbiaInkIce.ts
var hash = (s) => {
	const x = Math.sin(s * 12.9898 + 78.233) * 43758.5453;
	return x - Math.floor(x);
};
/** 冰芯放在水滴下面圆的那团（重心）上：比水珠的位置往下 0.42 个半径。 */
var pushCore = (out, x, y, r, ice, rot, alpha) => {
	out.push(x, y + r * .42, r * 1.05, ice, rot, alpha);
};
/**
* 放一颗写字留下的水珠：age 是它留下了多少秒（还在写、还没停住时传负数），seed 定它的早晚、转角。
* 不是雪窗、关着、太小、还没到时候的照常放；冻了的放在原地（坠一点），冰芯记进 ink.ice。
*/
var putInkBead = (ink, x, y, r, alpha, age, seed, sx = 1, sy = 1) => {
	const ice = ink.ice, p = iceParams;
	if (!ice || p.off || age < 0 || r < p.minR * ice.k) {
		ink.motion.put(x, y, r, alpha, sx, sy);
		return;
	}
	const h = hash(seed), k = ice.k;
	const scale = iceSizeScale(r, k);
	const t = age - p.freezeAfter * scale * (.7 + .6 * h);
	if (t <= 0) {
		ink.motion.put(x, y, r, alpha, sx, sy);
		return;
	}
	const dur = Math.max(1, p.freezeDur * scale), frozen = Math.min(1, t / dur);
	const R = r * Math.max(.25, p.grow) ** frozen;
	const sag = Math.min(2 * k, .5 * k * Math.max(0, R / (p.minR * k) - 1)) * frozen * frozen * (3 - 2 * frozen);
	ink.motion.put(x, y + sag, R, alpha, sx, sy);
	pushCore(ice.out, x, y + sag, R, frozen, h * Math.PI * 2, alpha);
};
//#endregion
//#region src/components/visualizer/nebbia/nebbiaInk.ts
/** 水珠流下来的水痕：宽度接近水珠本身，边缘起伏，越往上越细；wob(y) 是 y 处的横向偏移，和水珠头同一条。 */
var strokeTrail = (ctx, x, y0, y1, width, v, seed, wob) => {
	if (y1 - y0 < 2) return;
	for (let y = y0; y < y1; y += 4) {
		const ye = Math.min(y1, y + 5);
		const w = width * (.72 + .28 * ((y - y0) / Math.max(1, y1 - y0))) * (.85 + .3 * (.5 + .5 * Math.sin(y * .19 + seed * 3)));
		ctx.moveTo(x + wob(y), y);
		ctx.lineTo(x + wob(ye), ye);
		ctx.stroke(w, v);
	}
};
var partialPath = (p, st, l) => {
	const { pts, cum } = st;
	p.moveTo(pts[0][0], pts[0][1]);
	for (let i = 1; i < pts.length; i += 1) {
		if (cum[i] >= l) {
			const k = (l - cum[i - 1]) / Math.max(1e-6, cum[i] - cum[i - 1]);
			p.lineTo(pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * k, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * k);
			return;
		}
		p.lineTo(pts[i][0], pts[i][1]);
	}
};
var toScreen = (c, u, v) => {
	const cs = Math.cos(c.rot), sn = Math.sin(c.rot), lx = (u - .5) * c.s, ly = (v - .5) * c.s;
	return [c.x + cs * lx - sn * ly, c.y + sn * lx + cs * ly];
};
/** 正在写的这一笔：笔尖和它身后 PEN_TAIL 像素那一段记进 sweeps（一帧笔尖能走好几像素，只记笔尖会漏掉路过的雪）。 */
var PEN_TAIL = 24;
var pushPen = (pens, c, st, drawn, width) => {
	const [ux, uy] = pointAt(st, drawn), [vx, vy] = pointAt(st, Math.max(0, drawn - PEN_TAIL / c.s));
	const [x1, y1] = toScreen(c, ux, uy), [x0, y0] = toScreen(c, vx, vy);
	pens.push(x0, y0, x1, y1, width * c.s);
};
/** 这一笔已经写出来的部分，按屏幕坐标一段段记进 wet（宽是笔画宽）。 */
var pushWet = (wet, c, st, drawn, width) => {
	const { pts, cum } = st;
	let [x0, y0] = toScreen(c, pts[0][0], pts[0][1]);
	for (let i = 1; i < pts.length && cum[i - 1] < drawn; i += 1) {
		const [u, v] = cum[i] > drawn ? pointAt(st, drawn) : pts[i];
		const [x1, y1] = toScreen(c, u, v);
		wet.push(x0, y0, x1, y1, width * c.s);
		x0 = x1;
		y0 = y1;
	}
};
var drawDrip = (ink, c, st, d, age, width, clarity, beadV, alive) => {
	let bx = 0, by = -1e9;
	for (const q of st.pts) {
		const [x, y] = toScreen(c, q[0], q[1]);
		if (y > by) {
			bx = x;
			by = y;
		}
	}
	by += width * c.s * .35;
	const u = clamp(age / d.dur), f = u - Math.sin(u * 6 * Math.PI) / (6 * Math.PI);
	const dist = d.len * f, r = d.r * (1 - .35 * u);
	const wob = (y) => Math.sin(y * .07 + d.seed) * 1.6 + Math.sin(y * .023 + d.seed * 2) * 2.5 + windDrift(y, ink.busSpeed);
	if (dist > 1 && clarity > .002) strokeTrail(ink.ctx, bx, by, by + dist, r * 1.5, clarity * .95, d.seed, (y) => wob(y - by));
	if (beadV <= .002) return;
	const speed = 1 - Math.cos(u * 6 * Math.PI);
	for (let y = 14 + d.seed % 7 * 2; y < dist - r * 2; y += 18 + (y * 7 + d.seed * 13) % 11) {
		const x = bx + wob(y), v = alive ? beadV * alive(x, by + y) : beadV;
		if (v > .002) ink.motion.put(x, by + y, r * (.3 + .2 * ((y + d.seed) * .37 % 1)), v);
	}
	const ex = bx + wob(dist), ey = by + dist + r * .3, ev = alive ? beadV * alive(ex, ey) : beadV;
	if (ev > .002) putInkBead(ink, ex, ey, r, ev, u < 1 ? -1 : age - d.dur, d.seed + .5, 1, 1 + .35 * speed * (u < 1 ? 1 : 0));
	if (ink.sweeps && u < 1 && dist > 1 && beadV > .3) {
		const ya = Math.max(0, dist - r * 3);
		ink.sweeps.push(bx + wob(ya), by + ya, bx + wob(dist), by + dist + r * .3, r * 2.4);
	}
};
/**
* 画一个字到时刻 T：从 c.wt 起用 c.wd 秒写完（整句的书写节奏在 nebbiaScene.ts 的 applyAppear）。clarity 管擦痕，beadV 管擦痕边的水珠
* （水珠比擦痕晚很久才被雾吞掉）；alive(x, y) 为 0 的地方水珠已经被手指抹走。慢慢显现的字一次画全，不带水珠。
*/
var drawChar = (ink, c, T, clarityIn, beadIn = clarityIn, alive = null) => {
	const g = c.glyph;
	const fadeIn = c.appearDur > 0;
	if (!g || T < (fadeIn ? c.t : c.wt)) return;
	const { ctx, motion } = ink;
	let clarity = clarityIn, beadV = beadIn;
	if (fadeIn) {
		const a = smooth(clamp((T - c.t) / c.appearDur));
		clarity *= a;
		beadV *= a;
	}
	const wd = c.wd;
	const gap = Math.min(.06 / ink.writeSpeed, wd * .08);
	const inkTime = wd - gap * (g.strokes.length - 1);
	let local = T - (fadeIn ? c.t : c.wt);
	const k = MASK_SCALE, cs = Math.cos(c.rot), sn = Math.sin(c.rot);
	ctx.setTransform(cs * c.s * k, sn * c.s * k, -sn * c.s * k, cs * c.s * k, (c.x - c.s / 2 * (cs - sn)) * k, (c.y - c.s / 2 * (sn + cs)) * k);
	const thin = clamp(Math.sqrt(9 / g.strokes.length), .55, 1);
	const width = Math.max(ink.strokeWidth * thin, .6 / (MASK_SCALE * c.s));
	const drips = [];
	g.strokes.forEach((st, si) => {
		const dur = fadeIn ? 0 : inkTime * st.len / g.total;
		if (local <= 0) return;
		const p = dur > 0 ? clamp(local / dur) : 1;
		const drawn = (p * .4 + smooth(p) * .6) * st.len;
		if (clarity > .002) {
			partialPath(ctx, st, drawn);
			ctx.stroke(width, clarity);
		}
		if (ink.sweeps && !fadeIn && p > 0 && p < 1) pushPen(ink.sweeps, c, st, drawn, width);
		if (ink.wet && !fadeIn && drawn > 0 && beadV > .3) pushWet(ink.wet, c, st, drawn, width);
		if (!fadeIn) {
			for (const b of c.beads[si]) {
				if (b.s > drawn) break;
				const off = width / 2 + (b.r * .7 + b.j * 1.5) / c.s;
				const [x, y] = toScreen(c, b.x + b.nx * off, b.y + b.ny * off);
				const bv = alive && beadV > .002 ? beadV * alive(x, y) : beadV;
				if (bv <= .002) continue;
				putInkBead(ink, x, y, b.r * (.55 + .45 * bv), bv, p >= 1 ? local - dur : -1, b.x * 131.7 + b.y * 71.3 + si, 1 + b.j * .25, 1 + (1 - b.j) * .3);
			}
			if (NEBBIA_FIXED.endBead > 0 && drawn > 0 && c.s >= NEBBIA_FIXED.endBeadMin) {
				const e = c.ends[si];
				const [ux, uy] = pointAt(st, drawn), [vx, vy] = pointAt(st, Math.max(0, drawn - 2 / c.s));
				let dx = ux - vx, dy = uy - vy;
				const dl = Math.hypot(dx, dy) || 1;
				dx /= dl;
				dy /= dl;
				const r = c.s * (.031 + .018 * e.h) * NEBBIA_FIXED.endBead * (.5 + .5 * smooth(p));
				const [x, y] = toScreen(c, ux + dx * r * .35 / c.s, uy + (dy * r * .35 + r * .15) / c.s);
				const ev = alive && beadV > .002 ? beadV * alive(x, y) : beadV;
				if (ev > .002) putInkBead(ink, x, y, r * (.6 + .4 * ev), ev, p >= 1 ? local - dur : -1, c.x * 3.1 + c.y * 5.7 + si * 11, 1, 1.12 + e.j * .12);
			}
			const d = c.drips[si];
			if (d && p >= 1 && local - dur > d.delay) drips.push([
				st,
				d,
				local - dur - d.delay
			]);
		}
		local -= dur + (fadeIn ? 0 : gap);
	});
	ctx.setTransform(MASK_SCALE, 0, 0, MASK_SCALE, 0, 0);
	for (const [st, d, age] of drips) drawDrip(ink, c, st, d, age, width, clarity, beadV, alive);
	ctx.setTransform(1, 0, 0, 1, 0, 0);
};
//#endregion
//#region src/components/visualizer/nebbia/nebbiaWipe.ts
var buildWipe = (line, idx) => {
	const rnd = createVisualizerRng(idx * 4241 + 77 >>> 0);
	const { x0, x1, y0, y1, S } = lineRect(line);
	if (!Number.isFinite(x0)) return null;
	const fw = Math.max(14, S * .28), n = 2, gap = fw * .8;
	const handW = gap + fw, cy = (y0 + y1) / 2, pad = S * .3;
	const fingers = [{
		w: fw * (.92 + rnd() * .08),
		lenK: .88 + rnd() * .04
	}, {
		w: fw * (.97 + rnd() * .08),
		lenK: 1
	}];
	const bowDir = rnd() < .5 ? 1 : -1, phase = rnd() * Math.PI * 2, swing = .45 + rnd() * .15;
	const len = y1 - y0 + pad * 2, slant = Math.sin(swing) * len * .5, xs = x0 - pad - slant, xe = x1 + pad + slant;
	const rubs = Math.max(6, Math.ceil((xe - xs) / (handW * .5)));
	const streaks = [];
	for (let k = 0; k < rubs; k += 1) {
		const hx = xs + (xe - xs) * (k + .5) / rubs, down = k % 2 === 0 ? 1 : -1, pair = Math.floor(k / 2);
		const ang = swing * Math.sin(phase + pair * .5) + (rnd() - .5) * .06, ca = Math.cos(ang), sa = Math.sin(ang);
		const L = len * (.95 + rnd() * .1), bow = bowDir * S * (.08 + rnd() * .03);
		const a = k / rubs * .96, b = Math.min(1, (k + 1) / rubs * .96 + .04);
		for (let f = 0; f < n; f += 1) {
			const off = (f - 1 / 2) * gap, { w: fwk, lenK } = fingers[f];
			const pts = [];
			for (let i = 0; i <= 12; i += 1) {
				const t = i / 12, u = 2 * t - 1, v = down * (t - .5) * L * lenK, w = off + bow * (1 - u * u);
				pts.push([hx + sa * v + ca * w, cy + ca * v - sa * w]);
			}
			const r = fwk * .7, xsP = pts.map((q) => q[0]), ysP = pts.map((q) => q[1]);
			streaks.push({
				pts,
				w: fwk,
				a,
				b,
				box: [
					Math.min(...xsP) - r,
					Math.min(...ysP) - r,
					Math.max(...xsP) + r,
					Math.max(...ysP) + r
				]
			});
		}
	}
	const beads = [];
	for (const st of streaks.slice(-2)) {
		const [ex, ey] = st.pts[st.pts.length - 1];
		beads.push({
			x: ex,
			y: ey,
			r: st.w * .22 + 1.5 * rnd()
		});
		if (rnd() < .6) beads.push({
			x: ex - (st.pts[1][0] - st.pts[0][0]) * .6 + (rnd() - .5) * st.w * .6,
			y: ey - (st.pts[1][1] - st.pts[0][1]) * .6,
			r: 1.5 + rnd() * 2.5
		});
	}
	return {
		streaks,
		beads,
		dur: Math.min(.08 * rubs, 1.6)
	};
};
/** 拖痕在整体进度 ue 下画到哪：0..1。 */
var streakProgress = (st, ue) => clamp((ue - st.a) / (st.b - st.a));
/** (x, y) 处字边的水珠是否已经被手指带走：离哪条拖痕已经画到的那段足够近。 */
var isSwept = (wipe, ue, x, y) => wipe.streaks.some((st) => {
	const lp = streakProgress(st, ue);
	if (lp <= 0) return false;
	const bx = st.box;
	if (x < bx[0] || x > bx[2] || y < bx[1] || y > bx[3]) return false;
	const pts = st.pts, last = lp * (pts.length - 1), r = st.w * .7, r2 = r * r;
	for (let i = 0; i < last; i += 1) {
		const [ax, ay] = pts[i], b = pts[i + 1], f = Math.min(1, last - i);
		const dx = (b[0] - ax) * f, dy = (b[1] - ay) * f;
		const t = clamp(((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1));
		const ex = x - ax - dx * t, ey = y - ay - dy * t;
		if (ex * ex + ey * ey < r2) return true;
	}
	return false;
});
//#endregion
//#region src/components/visualizer/nebbia/nebbiaMask.ts
/** 水珠甩出的印子停下后保持几秒、回雾用时是 refog 的几倍。 */
var SMEAR_HOLD = 8;
var SMEAR_REFOG = 2.5;
/** 写好的笔画多久重收一次（秒）。 */
var WET_EVERY = .05;
var NebbiaMask = class {
	constructor() {
		this.ctx = new NebbiaSegments();
		this.breath = new NebbiaBreathMask();
		this.H = 1;
		this.sweeps = null;
		this.wet = null;
		this.ice = null;
		this.wetAt = -Infinity;
	}
	resize(W, H) {
		this.H = H;
		this.breath.resize(W, H);
	}
	/** `rainSize` 是大雨点的大小倍数（tuning.rainBig × 雨点强度）。 */
	draw(laid, T, now, tuning, motion, hits, rainSize) {
		const { ctx } = this;
		ctx.clear();
		this.breath.begin();
		if (this.sweeps) this.sweeps.length = 0;
		if (this.ice) this.ice.length = 0;
		const wetDue = !!this.wet && now - this.wetAt >= WET_EVERY;
		if (wetDue) {
			this.wet.length = 0;
			this.wetAt = now;
		}
		const ink = {
			ctx,
			motion,
			strokeWidth: tuning.strokeWidth,
			writeSpeed: tuning.writeSpeed,
			busSpeed: tuning.busSpeed,
			sweeps: this.sweeps,
			wet: wetDue ? this.wet : null,
			ice: this.ice ? {
				out: this.ice,
				k: this.H / 1e3,
				H: this.H
			} : null
		};
		laid.forEach((line, i) => {
			if (line.breathAt < Infinity) this.breath.drawLine(line, i, T, line.breathAt, line.breathUntil, line.breathDur, true);
			if (line.appearBreathAt < Infinity) this.breath.drawLine(line, i, T, line.appearBreathAt, line.appearBreathUntil, NEBBIA_FIXED.breathSpread, false);
			if (T >= line.t - .5) this.drawLine(ink, line, i, T, tuning);
		});
		this.breath.end();
		hits.draw(ctx, motion, T, tuning.refog, NEBBIA_FIXED.beadHold, rainSize);
		this.drawTrails(motion, now, tuning);
	}
	drawLine(ink, line, idx, T, tuning) {
		const { refog } = tuning, beadHold = NEBBIA_FIXED.beadHold;
		const { fogAt } = line;
		const yf = yieldFactor(line, T), ym = yieldMask(line, T);
		if (line.mode === "fog" || line.breathAt < Infinity) {
			const v = (1 - smooth(clamp((T - fogAt) / refog))) * ym;
			const vb = (1 - smooth(clamp((T - fogAt - beadHold) / (refog * 3)))) * yf;
			if (vb > .002 || v > .002) for (const c of line.chars) drawChar(ink, c, T, v, vb);
			return;
		}
		if (line.wipe === void 0) line.wipe = buildWipe(line, idx);
		const w = line.wipe;
		if (!w) return;
		const early = line.yieldAt - w.dur - .9;
		const t0 = fogAt > early && early >= line.end ? early : fogAt;
		const ue = clamp((T - t0) / w.dur);
		const back = 1 - smooth(clamp((T - t0 - w.dur - .5) / refog)), vw = back * ym;
		const vs = back * yf;
		const vbw = (1 - smooth(clamp((T - t0 - w.dur - .5 - beadHold) / (refog * 3)))) * yf;
		if (vbw <= .002 && vw <= .002) return;
		const alive = ue <= 0 ? null : (x, y) => isSwept(w, ue, x, y) ? 0 : 1;
		for (const c of line.chars) drawChar(ink, c, T, ue <= 0 ? ym : vw, ue <= 0 ? yf : vbw, alive);
		if (ue <= 0) return;
		const { ctx } = ink;
		ctx.setTransform(MASK_SCALE, 0, 0, MASK_SCALE, 0, 0);
		if (vs > .002) for (const st of w.streaks) {
			const lp = streakProgress(st, ue);
			if (lp <= 0) continue;
			const pts = st.pts, n = pts.length - 1, f = lp * n, i = Math.floor(f);
			ctx.moveTo(pts[0][0], pts[0][1]);
			for (let k = 1; k <= Math.min(i, n); k += 1) ctx.lineTo(pts[k][0], pts[k][1]);
			if (i < n) {
				const a = pts[i], b = pts[i + 1], r = f - i;
				ctx.lineTo(a[0] + (b[0] - a[0]) * r, a[1] + (b[1] - a[1]) * r);
			}
			ctx.stroke(st.w, vs);
			if (ink.sweeps && lp < 1) {
				const [ax, ay] = pts[Math.max(0, i - 1)], b = pts[Math.min(n, i + 1)];
				ink.sweeps.push(ax, ay, b[0], b[1], st.w);
			}
		}
		ctx.setTransform(1, 0, 0, 1, 0, 0);
		if (ue >= 1 && vbw > .002) for (const b of w.beads) ink.motion.put(b.x, b.y, b.r * (.55 + .45 * vbw), vbw);
	}
	drawTrails(motion, now, tuning) {
		const { ctx } = this;
		const smears = motion.smears;
		ctx.setTransform(MASK_SCALE, 0, 0, MASK_SCALE, 0, 0);
		for (let i = smears.length - 1; i >= 0; i -= 1) {
			const m = smears[i];
			const v = m.end === null ? 1 : 1 - smooth(clamp((now - m.end - SMEAR_HOLD) / (tuning.refog * SMEAR_REFOG)));
			if (v <= .002) {
				m.gone = true;
				smears.splice(i, 1);
				continue;
			}
			ctx.moveTo(m.x + m.ax, m.y + m.ay);
			ctx.lineTo(m.x + m.bx, m.y + m.by);
			ctx.stroke(m.w * .14, v * .9);
		}
		const trails = motion.trails;
		for (let i = trails.length - 1; i >= 0; i -= 1) {
			const tr = trails[i];
			const v = tr.end === null ? 1 : 1 - smooth(clamp((now - tr.end - tuning.hold) / tuning.refog));
			if (v <= .002) {
				trails.splice(i, 1);
				continue;
			}
			if (tr.y1 - tr.y0 < 2 || tr.y0 > this.H) continue;
			ctx.setTransform(MASK_SCALE, 0, 0, MASK_SCALE, 0, 0);
			const wob = (y) => Math.sin(y * .07 + tr.seed) * 1.4 + Math.sin(y * .021 + tr.seed * 2) * 2.2 + windDrift(y - tr.y0, tuning.busSpeed);
			strokeTrail(ctx, tr.x, tr.y0, tr.y1, tr.w * .18, v * .95, tr.seed, wob);
			for (let y = tr.y0 + 10 + tr.seed % 9; y < tr.y1 - tr.w * .25; y += 16 + (y * 7 + tr.seed * 13) % 13) motion.put(tr.x + wob(y), y, tr.w * (.03 + .03 * ((y + tr.seed) * .37 % 1)), v);
		}
		ctx.setTransform(1, 0, 0, 1, 0, 0);
	}
};
//#endregion
//#region src/components/visualizer/nebbia/nebbiaPalette.ts
var rgbOf = (color, fallback) => {
	const c = color ? parseColorChannels(color) : null;
	return c ? [
		c.r / 255,
		c.g / 255,
		c.b / 255
	] : fallback;
};
var toHsl = ([r, g, b]) => {
	const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2, d = max - min;
	if (d === 0) return [
		0,
		0,
		l
	];
	const s = d / (1 - Math.abs(2 * l - 1));
	return [
		(max === r ? ((g - b) / d + 6) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4) / 6,
		s,
		l
	];
};
var fromHsl = ([h, s, l]) => {
	const k = (n) => (n + h * 12) % 12, a = s * Math.min(l, 1 - l);
	const f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, 9 - k(n), 1));
	return [
		f(0),
		f(8),
		f(4)
	];
};
var asLight = (rgb) => {
	const [h, s, l] = toHsl(rgb);
	return fromHsl([
		h,
		Math.max(.55, s),
		Math.min(.78, Math.max(.6, l))
	]);
};
var asSky = (rgb, lightness) => {
	const [h, s] = toHsl(rgb);
	return fromHsl([
		h,
		Math.min(.55, s),
		lightness
	]);
};
var resolveNebbiaPalette = (theme) => {
	const accent = rgbOf(theme.accentColor, [
		1,
		.81,
		.54
	]);
	const bg = rgbOf(theme.backgroundColor, [
		.04,
		.06,
		.09
	]);
	const vivid = [
		theme.secondaryColor,
		theme.primaryColor,
		...(theme.wordColors ?? []).map((w) => w.color)
	].map((c) => rgbOf(c, [
		0,
		0,
		0
	])).filter((c) => toHsl(c)[1] > .3 && toHsl(c)[2] > .25 && toHsl(c)[2] < .9);
	const [ah, as, al] = toHsl(accent);
	const lb = vivid[0] ?? fromHsl([
		(ah + .55) % 1,
		as,
		al
	]);
	const lc = vivid[1] ?? fromHsl([
		(ah + .9) % 1,
		as,
		al
	]);
	return {
		sky0: asSky(bg, .05),
		sky1: asSky(bg.map((v, i) => v * .7 + accent[i] * .3), .14),
		la: asLight(accent),
		lb: asLight(lb),
		lc: asLight(lc)
	};
};
//#endregion
//#region src/components/visualizer/nebbia/nebbiaSpot.ts
var startOf = (c) => c.appearDur > 0 ? c.t : c.wt;
var doneOf = (c) => startOf(c) + (c.appearDur > 0 ? c.appearDur : c.wd);
var doneAt = /* @__PURE__ */ new WeakMap();
var lineDoneOf = (line) => {
	let end = doneAt.get(line);
	if (end === void 0) {
		end = line.end;
		for (const c of line.chars) if (c.glyph) end = Math.max(end, doneOf(c));
		doneAt.set(line, end);
	}
	return end;
};
var currentWritingChar = (laid, T) => {
	for (let li = laid.length - 1; li >= 0; li -= 1) {
		const line = laid[li];
		if (T < line.t - .05 || T > lineDoneOf(line) + .8) continue;
		let k = -1;
		line.chars.forEach((c, i) => {
			if (c.glyph && startOf(c) <= T && (k < 0 || startOf(c) >= startOf(line.chars[k]))) k = i;
		});
		if (k < 0) continue;
		let next = null;
		for (let i = k + 1; i < line.chars.length && !next; i += 1) if (line.chars[i].glyph) next = line.chars[i];
		return {
			c: line.chars[k],
			next
		};
	}
	return null;
};
var NebbiaSpot = class {
	constructor() {
		this.x = 0;
		this.y = 0;
		this.r = 0;
		this.i = 0;
		this.vx = 0;
		this.vy = 0;
		this.vr = 0;
		this.t = 0;
		this.init = false;
	}
	/** 一帧：T 是播放时间，dt 是真实流逝的秒数（暂停时 0）。 */
	update(laid, T, dt) {
		this.t += dt;
		if (Math.abs(T - this.t) > .25 || dt === 0) this.t = T;
		else this.t += (T - this.t) * (1 - Math.exp(-dt / .3));
		const cur = currentWritingChar(laid, this.t);
		if (cur) {
			const { c, next } = cur;
			const u = next ? smooth(clamp((this.t - startOf(c)) / Math.max(.05, startOf(next) - startOf(c)))) : 0;
			const gx = next ? c.x + (next.x - c.x) * u : c.x, gy = next ? c.y + (next.y - c.y) * u : c.y, gr = next ? c.s + (next.s - c.s) * u : c.s;
			if (!this.init || dt === 0) {
				this.x = gx;
				this.y = gy;
				this.r = gr;
				this.vx = this.vy = this.vr = 0;
				this.init = true;
			}
			const n = Math.ceil(dt / .008);
			for (let j = 0; j < n; j += 1) {
				const h = dt / n;
				this.vx += (100 * (gx - this.x) - 20 * this.vx) * h;
				this.x += this.vx * h;
				this.vy += (100 * (gy - this.y) - 20 * this.vy) * h;
				this.y += this.vy * h;
				this.vr += (100 * (gr - this.r) - 20 * this.vr) * h;
				this.r += this.vr * h;
			}
		}
		if (dt === 0) this.i = cur ? 1 : 0;
		else this.i += ((cur ? 1 : 0) - this.i) * (1 - Math.exp(-dt / (cur ? .15 : .5)));
	}
	reset() {
		this.init = false;
		this.i = 0;
	}
};
//#endregion
//#region src/components/visualizer/nebbia/nebbiaDrumBumps.ts
var MIN_STRENGTH = .35;
var MIN_GAP = .3;
/** 一帧里时间往前走超过这么多秒就当作跳了进度。 */
var MAX_STEP$1 = .5;
var NebbiaDrumBumps = class {
	constructor() {
		this.list = null;
		this.key = null;
		this.next = 0;
		this.lastT = -Infinity;
		this.lastBump = -Infinity;
	}
	/**
	* 走到 `T`（歌里的秒），返回这一段里要颠的幅度（0 = 不颠，取这一段里最响的一下）。
	* `hits` 是这首歌的鼓点（还在分离时带 `until`）。
	*/
	step(hits, key, T) {
		if (hits !== this.list || key !== this.key) {
			this.list = hits;
			this.key = key;
			this.seek(T);
			return 0;
		}
		if (T < this.lastT || T - this.lastT > MAX_STEP$1) {
			this.seek(T);
			return 0;
		}
		let amount = 0;
		const { times, strengths, kinds } = hits;
		for (; this.next < times.length && times[this.next] <= T; this.next += 1) {
			const at = times[this.next];
			if (kinds[this.next] !== 0 || strengths[this.next] < MIN_STRENGTH || at - this.lastBump < MIN_GAP) continue;
			this.lastBump = at;
			amount = Math.max(amount, .3 + .7 * strengths[this.next]);
		}
		this.lastT = T;
		return amount;
	}
	/** 不在跟鼓点（没开、没鼓点）：下次有了从那时起算。 */
	reset() {
		this.list = null;
		this.key = null;
	}
	seek(T) {
		const times = this.list?.times;
		let lo = 0, hi = times?.length ?? 0;
		while (lo < hi) {
			const m = lo + hi >> 1;
			if (times[m] <= T) lo = m + 1;
			else hi = m;
		}
		this.next = lo;
		this.lastT = T;
		this.lastBump = -Infinity;
	}
};
//#endregion
//#region src/components/visualizer/nebbia/nebbiaDrizzleRide.ts
var DRIZZLE_RIDE = BEAT_EFFECT_IDS.nebbiaDrizzleRide;
var DRIZZLE_RIDE_RAIN = beatEffectPartId(DRIZZLE_RIDE, "rain");
var DRIZZLE_RIDE_BUMP = beatEffectPartId(DRIZZLE_RIDE, "bump");
var NebbiaDrizzleRide = class {
	constructor() {
		this.drumBumps = new NebbiaDrumBumps();
		this.env = null;
		this.rain = 1;
	}
	/**
	* 开一帧的玻璃运动并读这一帧的效果：这首有鼓点就由底鼓颠（没鼓、没分析完的照旧随机颠），强度乘颠簸幅度
	* `bump`；`env`、`rain` 随后读。`bumps` 为 false（水族箱里车不颠）时只读雨点那份。
	*/
	step(motion, now, T, frozen, bump, bumps = true) {
		const on = isBeatEffectPlaying(DRIZZLE_RIDE);
		const key = on ? getBeatFxHeard().key : null;
		const drums = on && bumps ? getDrumHits(key) : null;
		motion.beginFrame(now, frozen, bumps && !drums);
		if (drums && !frozen) {
			const jolt = this.drumBumps.step(drums, key, T);
			const strength = getBeatEffectStrength(DRIZZLE_RIDE_BUMP);
			if (jolt > 0 && strength > 0 && bump > 0) motion.trigger(now, jolt * strength);
		} else if (!drums) this.drumBumps.reset();
		this.rain = on ? getBeatEffectStrength(DRIZZLE_RIDE_RAIN) : 1;
		this.env = on ? getVocalEnvelope(key) : null;
	}
};
//#endregion
//#region src/components/visualizer/nebbia/nebbiaFrameUniforms.ts
/** 窗外各样在 uScenery 里的位，和 nebbiaSceneGlsl.ts 的 SCN_* 一致；聚光灯不占位，关掉时强度给 0。 */
var SCENERY_BITS = {
	buildings: 1,
	lights: 2,
	cars: 4,
	road: 8
};
/** 雨：下（16）、斜着落（32）。 */
var RAIN_BITS = {
	slant: 48,
	straight: 16,
	off: 0
};
var nebbiaFrameUniforms = (t, [sx, sy], spot, W, H, time, aqua = null) => {
	const asp = W / H;
	const srcY = aqua ? -.04 : .595;
	return {
		time,
		mist: t.mist,
		edge: NEBBIA_FIXED.edge,
		refract: NEBBIA_FIXED.refract,
		bus: t.busSpeed,
		glint: NEBBIA_FIXED.glint,
		neon: t.neon,
		glassShift: [-sx * .35 / W, -sy * .35 / H],
		sceneShift: [-sx / W, -sy / H],
		spotSrc: [t.spotX * asp, srcY],
		spotSrc2: [(1 - t.spotX) * asp, srcY],
		spotTgt: [spot.x / W * asp, spot.y / H],
		spotR: Math.max(.02, spot.r / H * .75) * (aqua?.spotScale ?? 1),
		spotI: t.scenery.includes("spot") ? spot.i * t.spot : 0,
		scenery: t.scenery.reduce((bits, part) => bits | (SCENERY_BITS[part] ?? 0), t.glass === "snow" && !aqua ? 0 : RAIN_BITS[t.rain]),
		dewGlint: t.dewGlint,
		aqua
	};
};
//#endregion
//#region src/components/visualizer/nebbia/nebbiaSceneClock.ts
var SCENE_RESET = 1e3;
var SCENE_WRAP = 3600;
var NebbiaSceneClock = class {
	constructor() {
		this.time = 0;
		this.last = 0;
	}
	/** 走一帧，返回这一帧的 dt（暂停时 0，最多 0.1 秒）。`now` 是秒。 */
	tick(now, paused) {
		const dt = paused ? 0 : clamp(now - this.last, 0, .1);
		this.time = (this.time + dt) % SCENE_WRAP;
		this.last = now;
		return dt;
	}
	songChanged() {
		if (this.time > SCENE_RESET) this.time = 0;
	}
};
//#endregion
//#region src/components/visualizer/nebbia/nebbiaCondensation.ts
/** 多少为 1 时每这么多平方 CSS 像素一颗；滑杆最多拉到 MAX_DEW 倍，先按最多的铺好。 */
var AREA_PER_DROP = 81;
var MAX_DEW = 1.5;
/** 刚换尺寸时这么多秒里陆续凝出来；之后每颗凝出、缩没各用的秒数。 */
var FIRST_FILL = 10;
var GROW = 6;
var FADE = 4;
/** 每颗挂多久（不算凝出、缩没）。 */
var LIFE_MIN = 12.5;
var LIFE_SPAN = 25;
/** 实例隔这么多秒才更新一次：水珠长得很慢（一帧不到 0.02 像素），每 50 毫秒变一下看不出一顿一顿，水珠纹理也不用每帧重画。 */
var UPDATE_EVERY = .05;
/** 查擦掉的网格边长（CSS 像素）；擦掉后过多久在原地重新凝（秒）。 */
var CELL = 24;
var REGROW_MIN = 2;
var REGROW_SPAN = 4;
var NebbiaCondensation = class {
	constructor() {
		this.list = [];
		this.inst = /* @__PURE__ */ new Float32Array(0);
		this.rng = createVisualizerRng(9191);
		this.W = 0;
		this.H = 0;
		this.time = 0;
		this.sinceUpdate = 0;
		this.lastSize = -1;
		this.lastCount = -1;
		this.dirty = true;
		this.changed = true;
		this.cells = [];
		this.cellOf = /* @__PURE__ */ new Int32Array(0);
		this.gw = 1;
		this.wetAt = -Infinity;
	}
	/** 换尺寸时重铺：全部从头陆续凝出来。 */
	build(W, H) {
		this.W = W;
		this.H = H;
		this.time = 0;
		this.wetAt = -Infinity;
		const n = Math.round(W * H / AREA_PER_DROP * MAX_DEW);
		this.list = Array.from({ length: n }, () => this.spawn(this.rng() * FIRST_FILL));
		this.inst = new Float32Array(n * 6);
		this.gw = Math.ceil(W / CELL) + 1;
		this.cells = Array.from({ length: this.gw * (Math.ceil(H / CELL) + 1) }, () => []);
		this.cellOf = new Int32Array(n);
		this.list.forEach((d, i) => {
			this.cellOf[i] = this.cellAt(d.x, d.y);
			this.cells[this.cellOf[i]].push(i);
		});
		this.dirty = true;
	}
	cellAt(x, y) {
		const gh = this.cells.length / this.gw;
		return Math.min(this.gw - 1, Math.max(0, Math.floor(x / CELL))) + Math.min(gh - 1, Math.max(0, Math.floor(y / CELL))) * this.gw;
	}
	/** 每帧：扫过的几段（笔尖、手指、往下淌的水珠头）每帧擦；写好的笔画段多，跟实例一样每 UPDATE_EVERY 秒擦一次。 */
	touchInk(sweeps, wet, size) {
		if (sweeps.length) this.wipe(sweeps, 0, size);
		if (!wet.length || this.time - this.wetAt < UPDATE_EVERY) return;
		this.wetAt = this.time;
		this.wipe(wet, 2, size);
	}
	/**
	* 擦掉挨着这些线段（每段 5 个数：x0、y0、x1、y1、宽）的小水珠：水珠边进到线段两边 pad 以内就算。
	* 擦掉的那颗下一次更新时不再显示，REGROW_MIN–REGROW_MIN+REGROW_SPAN 秒后在原地重新凝出；快到时还被擦着就再往后推。只擦正在画的（滑杆没拉满时后面那些不管）。
	*/
	wipe(segs, pad, size = 1) {
		const { gw, cells, list, time } = this, gh = cells.length / gw;
		for (let p = 0; p < segs.length; p += 5) {
			const m = segs[p + 4] / 2 + pad + 5 * size;
			const x0 = Math.max(0, Math.floor((Math.min(segs[p], segs[p + 2]) - m) / CELL)), x1 = Math.min(gw - 1, Math.floor((Math.max(segs[p], segs[p + 2]) + m) / CELL));
			const y0 = Math.max(0, Math.floor((Math.min(segs[p + 1], segs[p + 3]) - m) / CELL)), y1 = Math.min(gh - 1, Math.floor((Math.max(segs[p + 1], segs[p + 3]) + m) / CELL));
			for (let gy = y0; gy <= y1; gy += 1) for (let gx = x0; gx <= x1; gx += 1) for (const i of cells[gx + gy * gw]) {
				const d = list[i];
				if (i >= this.lastCount || d.born > time + REGROW_MIN * .5 || segDist(d.x, d.y, segs, p) >= segs[p + 4] / 2 + pad + d.r * size) continue;
				if (d.born <= time) d.full = false;
				d.born = time + REGROW_MIN + this.rng() * REGROW_SPAN;
			}
		}
	}
	/** 在随机位置凝一颗：半径 1.2–3 像素为主，少数 3–4.2 像素，越往下越密、越大。 */
	spawn(born) {
		const { rng } = this;
		const y = this.H * (1 - rng() ** 1.4), low = y / Math.max(1, this.H);
		const r = rng() < .06 + .08 * low ? 3 + rng() * (.55 + .7 * low) : 1.2 + rng() ** 1.5 * (1.35 + .4 * low);
		return {
			x: rng() * this.W,
			y,
			r,
			sy: 1 + rng() * .2,
			born,
			life: LIFE_MIN + rng() * LIFE_SPAN,
			full: false
		};
	}
	/**
	* 走 dt 秒（暂停、静止时 0），返回这一帧的水珠实例：每颗固定一格（还没凝出来、缩没了的那格宽高为 0），同一块内存的前 n 格。
	* dew 是多少（× 默认）：只画铺好的前面那一部分，拉多时多出来的那些早过了寿命，会从头慢慢凝出来；size 是大小（× 默认）。
	* 每 UPDATE_EVERY 秒才更新一次，只改正在凝出、缩没、被歌词的水擦掉的那些格，长足挂着的不动；没改时 changed 为 false。
	*/
	instances(dt, dew = 1, size = 1) {
		const out = this.inst;
		this.time += Math.min(dt, .1);
		this.sinceUpdate += Math.min(dt, .1);
		const now = this.time;
		const n = Math.min(this.list.length, Math.round(this.list.length * dew / MAX_DEW));
		const resized = size !== this.lastSize;
		let changed = this.dirty || resized || n !== this.lastCount;
		if (!changed && this.sinceUpdate < UPDATE_EVERY) {
			this.changed = false;
			return out.subarray(0, n * 6);
		}
		this.sinceUpdate = 0;
		if (resized) for (const d of this.list) d.full = false;
		for (let i = 0; i < n; i += 1) {
			let d = this.list[i];
			if (now - d.born > GROW + d.life + FADE) {
				d = this.list[i] = this.spawn(now + this.rng() * 3);
				const c = this.cellAt(d.x, d.y), old = this.cells[this.cellOf[i]];
				old.splice(old.indexOf(i), 1);
				this.cells[c].push(i);
				this.cellOf[i] = c;
			}
			const age = now - d.born;
			const full = age >= GROW && age <= GROW + d.life;
			if (full && d.full) continue;
			const grow = Math.min(1, Math.max(0, age / GROW)), fade = Math.min(1, Math.max(0, (GROW + d.life + FADE - age) / FADE));
			const r = d.r * size * Math.sqrt(grow) * Math.sqrt(fade);
			const w = r < .5 ? 0 : r * 8, o = i * 6;
			out[o] = d.x;
			out[o + 1] = d.y;
			out[o + 2] = w;
			out[o + 3] = w * d.sy;
			out[o + 4] = w / 100;
			out[o + 5] = 1;
			d.full = full;
			changed = true;
		}
		this.lastSize = size;
		this.lastCount = n;
		this.dirty = false;
		this.changed = changed;
		return out.subarray(0, n * 6);
	}
};
//#endregion
//#region src/components/visualizer/nebbia/nebbiaSnowDraw.ts
/**
* 排一片雪的实例（FLAKE_FLOATS 个数，写到 out 的 o 处）：从远处飘过来，按透视变大：先是窗外远层那么小、那么淡、那么糊的一点，跟着窗外的雪往下落，
* 越近长得越快，最后一下子变大、变清楚、贴上；一路转着、轻轻晃，快到时慢下来；
* 贴上去轻轻压扁一下再回来，不弹；化的时候冰往上缩一点，水在底下积。
*/
/** 飘过来时出发的地方离玻璃是贴上时的几倍远（出发时看着是贴上时的 1/这个，和窗外远层的雪差不多大）。 */
var APPROACH_Z = 5;
var packFlake = (f, out, o) => {
	let x = f.x, y = f.y, r = f.r, scx = 1, scy = 1, alpha = .92, focus = 1;
	const p = Math.min(1, f.age / f.app);
	if (p < 1) {
		const q = (1 - p) ** 1.2, bend = Math.sin(Math.PI * p) * f.curl, fl = f.fa * q;
		x += f.ox * q - f.oy * bend + Math.sin(f.age * f.ff + f.fp) * fl;
		y += f.oy * q + f.ox * bend + Math.cos(f.age * f.ff * .7 + f.fp) * fl;
		const s = 1 / (1 + 4 * (1 - p));
		r *= s;
		focus = (s - 1 / APPROACH_Z) / (1 - 1 / APPROACH_Z);
		alpha *= Math.min(1, p / .15) * (.35 + .65 * focus);
	} else {
		const e = Math.exp(-(f.age - f.app) * 14);
		scx = 1 + .07 * e;
		scy = 1 - .08 * e;
		y -= f.r * .1 * f.melt;
	}
	out[o] = x;
	out[o + 1] = y;
	out[o + 2] = r;
	out[o + 3] = f.rot;
	out[o + 4] = Math.min(f.melt * 15, 14.999);
	out[o + 5] = f.kind.row;
	out[o + 6] = alpha;
	out[o + 7] = focus;
	out[o + 8] = scx;
	out[o + 9] = scy;
};
/** 全部雪排进 buf 的第 start 片起（前面留给窗外的雪；不够大时换一个更大的），返回用到的那个。 */
var packFlakes = (flakes, buf, start = 0) => {
	const n = start + flakes.length;
	if (buf.length < n * 10) buf = new Float32Array(Math.ceil(n * 1.5) * 10);
	for (let i = 0; i < flakes.length; i += 1) packFlake(flakes[i], buf, (start + i) * 10);
	return buf;
};
/**
* 结了冰的水珠的冰芯（nebbiaSnowWater.ts 的 ice > 0）排在 buf 的第 start 片起：冰芯和看得见的水珠差不多大、放在水滴下面圆的那团（重心）上，冻得越透阶段越靠前
* （bead 贴图的阶段倒过来用，冰芯从中间往外长），跟着水珠被拉长的样子压扁；返回用到的 buf 和排了几颗。
*/
var packIce = (drops, radius, beads, buf, start) => {
	let n = 0;
	for (const d of drops) if (d.ice > 0 && !d.dead) n += 1;
	if (buf.length < (start + n) * 10) {
		const next = new Float32Array(Math.ceil((start + n) * 1.5) * 10);
		next.set(buf.subarray(0, start * 10));
		buf = next;
	}
	let o = start * 10;
	for (const d of drops) {
		if (!(d.ice > 0) || d.dead) continue;
		const kind = beads[Math.floor(d.rot * 10) % beads.length];
		const r = radius(d);
		buf[o] = d.x;
		buf[o + 1] = d.y + r * (.42 + .2 * d.sy);
		buf[o + 2] = r * 1.05;
		buf[o + 3] = d.rot + d.tilt;
		buf[o + 4] = Math.min((1 - d.ice) * 15, 14.999);
		buf[o + 5] = kind.row;
		buf[o + 6] = .9 * Math.min(1, d.ice * 5);
		buf[o + 7] = 1;
		buf[o + 8] = 1 + d.sx * .5;
		buf[o + 9] = 1 + d.sy * .5;
		o += 10;
	}
	return [buf, n];
};
/** 写字留下的水珠结的冰芯（nebbiaInkIce.ts 收的，ICE_FLOATS 个数一颗，位置已经放好）排在 buf 的第 start 片起；返回用到的 buf 和排了几颗。 */
var packInkIce = (ice, beads, buf, start) => {
	const n = ice.length / 6;
	if (buf.length < (start + n) * 10) {
		const next = new Float32Array(Math.ceil((start + n) * 1.5) * 10);
		next.set(buf.subarray(0, start * 10));
		buf = next;
	}
	for (let i = 0; i < n; i += 1) {
		const q = i * 6, o = (start + i) * 10, frozen = ice[q + 3];
		buf[o] = ice[q];
		buf[o + 1] = ice[q + 1];
		buf[o + 2] = ice[q + 2];
		buf[o + 3] = ice[q + 4];
		buf[o + 4] = Math.min((1 - frozen) * 15, 14.999);
		buf[o + 5] = beads[Math.floor(Math.abs(ice[q + 4]) * 10) % beads.length].row;
		buf[o + 6] = .9 * Math.min(1, frozen * 5) * ice[q + 5];
		buf[o + 7] = 1;
		buf[o + 8] = 1;
		buf[o + 9] = 1;
	}
	return [buf, n];
};
//#endregion
//#region src/components/visualizer/nebbia/nebbiaSnowFall.ts
/** 两层：画面 1280×720、雪量 1 时几片，半径、下落速度（画面高 1000 时），透明度，糊的程度（飘过来的进度，越小越糊），左右晃的幅度。 */
var LAYERS = [{
	n: 240,
	r: [.9, 1.7],
	vy: [45, 75],
	alpha: .3,
	p: .2,
	sway: [1, 3]
}, {
	n: 70,
	r: [2, 3.2],
	vy: [95, 140],
	alpha: .5,
	p: .55,
	sway: [2, 5]
}];
var rand$3 = (a, b) => a + Math.random() * (b - a);
/** 车速带的风：比车速涨得快（和贴玻璃的雪用同一个）。 */
var gustOf = (wind) => wind * (1 + .5 * (wind - 1));
/** 风把雪往后（画面左边）带：每往下落 1 像素横着走几像素。 */
var slantOf = (wind) => -.45 * Math.max(0, gustOf(wind));
var NebbiaSnowFall = class {
	constructor(rows) {
		this.rows = rows;
		this.layers = LAYERS.map(() => []);
		this.W = 0;
		this.H = 0;
		this.k = 1;
	}
	resize(W, H) {
		this.W = W;
		this.H = H;
		this.k = H / 1e3;
		for (const l of this.layers) l.length = 0;
	}
	get count() {
		return this.layers[0].length + this.layers[1].length;
	}
	/** 走 dt 秒：amount 是雪量（tuning.snow，0 = 不下），wind 是车速；片数按画面大小和雪量补足、多了从末尾去掉。 */
	step(dt, amount, wind) {
		const { W, H, k } = this, slant = slantOf(wind), area = W * H / 921600;
		LAYERS.forEach((spec, li) => {
			const list = this.layers[li], want = Math.round(spec.n * amount * area);
			while (list.length < want) list.push(this.make(li, Math.random() * H));
			if (list.length > want) list.length = want;
			const m = 20 * k;
			for (const f of list) {
				f.y += f.vy * dt;
				f.x += f.vy * slant * dt;
				f.rot += f.spin * dt;
				if (f.y > H + m) Object.assign(f, this.make(li, -m));
				if (f.x < -m) f.x += W + 2 * m;
				else if (f.x > W + m) f.x -= W + 2 * m;
			}
		});
	}
	make(li, y) {
		const spec = LAYERS[li], k = this.k;
		return {
			x: Math.random() * this.W,
			y,
			r: rand$3(spec.r[0], spec.r[1]) * k,
			rot: Math.random() * Math.PI * 2,
			spin: rand$3(-.6, .6),
			row: Math.floor(Math.random() * this.rows),
			vy: rand$3(spec.vy[0], spec.vy[1]) * k,
			sa: rand$3(spec.sway[0], spec.sway[1]) * k,
			sf: rand$3(.8, 1.6),
			sp: Math.random() * Math.PI * 2
		};
	}
	/** 排进 out（从第 0 片起）：远层在前（先画、在底下）。 */
	pack(out, t) {
		let o = 0;
		LAYERS.forEach((spec, li) => {
			for (const f of this.layers[li]) {
				out[o] = f.x + Math.sin(t * f.sf + f.sp) * f.sa;
				out[o + 1] = f.y;
				out[o + 2] = f.r;
				out[o + 3] = f.rot;
				out[o + 4] = 0;
				out[o + 5] = f.row;
				out[o + 6] = spec.alpha;
				out[o + 7] = spec.p;
				out[o + 8] = 1;
				out[o + 9] = 1;
				o += 10;
			}
		});
	}
};
/** 备几种贴图（图集一行一种）；每片雪先按 TYPE_ODDS 抽类型，再在这类里随便挑一种。 */
var KIND_TYPES = [
	"clump",
	"clump",
	"clump",
	"clump",
	"clump",
	"clump",
	"clump",
	"star",
	"star",
	"star",
	"star",
	"star"
];
var TYPE_ODDS = [["clump", .6], ["star", 1]];
/** 落在水上的雪几秒化完。 */
var QUICK_MELT = .25;
var rand$2 = (a, b) => a + Math.random() * (b - a);
/**
* 一片雪化完的水（质量）：水珠看得见的半径和雪花半径是对数关系，常见大小（2.5–6，画面高 1000 时）差不多等于雪花半径，
* 雪花调大时水只慢慢多（半径 12 的雪只化出半径 8 的水珠），不会一下子满屏大水。size 是精灵边长，看得见的半径是它的 1/4。
*/
var waterOf = (r, k) => (18 * Math.log(1 + r / k / 2.5) * k) ** 2;
var TAU = Math.PI * 2;
var NebbiaSnow = class {
	constructor() {
		this.kinds = KIND_TYPES.map(buildFlakeKind);
		this.beads = [
			0,
			1,
			2
		].map((i) => buildFlakeKind("bead", KIND_TYPES.length + i));
		this.byType = new Map(TYPE_ODDS.map(([type]) => [type, this.kinds.filter((k) => k.type === type)]));
		this.inst = /* @__PURE__ */ new Float32Array(0);
		this.water = new NebbiaSnowWater();
		this.fall = new NebbiaSnowFall(KIND_TYPES.length);
		this.flakes = [];
		this.spawnAcc = 0;
		this.W = 0;
		this.H = 0;
		this.k = 1;
		this.clock = 0;
		this.wetAt = -Infinity;
		this.sweepBox = [
			0,
			0,
			0,
			0
		];
	}
	/** 尺寸真变了才清空玻璃上的雪和水（只换像素比、渲染倍数时不清）。 */
	resize(W, H) {
		if (W === this.W && H === this.H) return;
		this.W = W;
		this.H = H;
		this.k = H / 1e3;
		this.water.resize(W, H);
		this.fall.resize(W, H);
		this.flakes = [];
	}
	/**
	* 全部贴图拼成的图集（nebbiaSnowFlakes.ts），和有几行。只在建运行时调一次：拼完就放掉各阶段的贴图（共约 4 MB），
	* 之后只用图集里的行号和水先渗出的几处（lumps）；WebGL 上下文丢了是整个运行时重建，连这里一起重新生成。
	*/
	atlas() {
		const all = [...this.kinds, ...this.beads];
		const canvas = buildFlakeAtlas(all);
		for (const kind of all) kind.stages = [];
		return [canvas, all.length];
	}
	/**
	* 走 dt 秒（暂停、静止时 0）：落新雪、化雪、长水；sweeps 是这一帧扫过的几段（抹雪、吸水），wet 是写好的笔画（只吸水），暂停时也照样算。
	* wind 是车速带的风（雨夜街景里是 tuning.busSpeed，水族箱里 0）；outside 为假（水族箱）时窗外不下雪，只有贴上玻璃的。
	*/
	step(dt, t, sweeps, wet, wind, outside = true) {
		this.fall.step(dt, outside ? t.snow : 0, wind);
		this.spawnAcc += dt * t.snow * 25 * this.W * this.H / 921600;
		for (; this.spawnAcc >= 1; this.spawnAcc -= 1) this.flakes.push(this.newFlake(t, wind));
		this.boxOf(sweeps);
		for (let i = this.flakes.length - 1; i >= 0; i -= 1) {
			const f = this.flakes[i];
			const landing = f.age < f.app;
			f.age += dt;
			if (f.age < f.app) {
				f.rot += f.spin * (1 - f.age / f.app) * dt;
				continue;
			}
			if (landing && this.landsInWater(f, sweeps, wet)) f.quick = true;
			if (f.quick) f.melt = Math.min(1, f.melt + dt / QUICK_MELT);
			if (f.quick ? f.melt >= 1 : this.wiped(f, sweeps) || f.age >= f.app + f.hold && this.melt(f, dt * t.snowMelt)) {
				this.flakes[i] = this.flakes[this.flakes.length - 1];
				this.flakes.pop();
			}
		}
		this.water.step(dt);
		this.clock += dt;
		if (sweeps.length) this.water.absorb(sweeps, 0);
		if (wet.length && this.clock - this.wetAt >= .05) {
			this.wetAt = this.clock;
			this.water.absorb(wet, 3 * this.k);
		}
	}
	newFlake(t, wind) {
		const { k } = this;
		const u = Math.random(), type = TYPE_ODDS.find(([, p]) => u < p)[0], pool = this.byType.get(type);
		const r = (Math.random() < .3 ? rand$2(4.5, 6) : rand$2(2.5, 4.5)) * k * t.snowSize;
		const app = rand$2(2, 3.2) / (.75 + .25 * wind), fall = rand$2(45, 75) * k * app, calm = 1 / (.6 + .4 * wind);
		return {
			x: Math.random() * this.W,
			y: Math.random() * this.H,
			r,
			rot: Math.random() * TAU,
			spin: rand$2(-1.33, 1.33) * (.7 + .3 * wind),
			kind: pool[Math.floor(Math.random() * pool.length)],
			app,
			ox: rand$2(-15, 15) * k - slantOf(wind) * fall,
			oy: -fall,
			curl: rand$2(-.2, .2) * calm,
			ff: rand$2(1.5, 3.5),
			fa: rand$2(1, 4) * k * calm,
			fp: Math.random() * TAU,
			age: 0,
			hold: .3 + Math.random() ** 2.5 * 7,
			dur: rand$2(2.5, 4.5) + r / k * .18,
			melt: 0,
			water: 0,
			drops: null,
			quick: false
		};
	}
	/** 化 rate × dt / dur：水从疙瘩渗出来、按比例分给还在的那几颗水珠；化完放开水珠，返回 true。 */
	melt(f, amount) {
		f.melt = Math.min(1, f.melt + amount / f.dur);
		const total = waterOf(f.r, this.k) * f.melt, delta = total - f.water;
		f.water = total;
		if (!f.drops && f.melt > .12) f.drops = f.kind.lumps.map((l) => {
			const [x, y] = this.lumpAt(f, l), d = this.water.spawn(x, y, Math.sqrt(Math.max(1, total * l.w)), 1, 0);
			d.pin = {
				x,
				y
			};
			return d;
		});
		else if (f.drops) {
			const lumps = f.kind.lumps, drops = f.drops;
			let sw = 0;
			for (let j = 0; j < drops.length; j += 1) {
				const d = drops[j];
				if (d?.dead) drops[j] = null;
				else if (d) sw += lumps[j].w;
			}
			for (let j = 0; j < drops.length; j += 1) {
				const d = drops[j];
				if (d) {
					d.mass += delta * lumps[j].w / (sw || 1);
					this.water.grew(d);
				}
			}
		}
		if (f.melt < 1) return false;
		for (const d of f.drops ?? []) if (d) d.pin = null;
		return true;
	}
	/** 疙瘩的位置转过雪花的角度，再往下挪一点（水往下坠）。 */
	lumpAt(f, l) {
		const s = f.r * 2 / (64 * FLAKE_FILL) * FLAKE_R, c = Math.cos(f.rot), sn = Math.sin(f.rot);
		return [f.x + (l.x * c - l.y * sn) * s, f.y + (l.x * sn + l.y * c) * s + f.r * .25];
	}
	/** 刚落下就沾到水：歌词的水（扫过的、写好的笔画）或一颗水珠；沾到水珠的话雪的水并进那颗。 */
	landsInWater(f, sweeps, wet) {
		if (this.touches(f, sweeps) || this.touches(f, wet)) return true;
		const d = this.water.near(f.x, f.y, f.r * .6);
		if (d) {
			d.mass += waterOf(f.r, this.k);
			this.water.wake(d);
		}
		return d !== null;
	}
	touches(f, segs) {
		for (let p = 0; p < segs.length; p += 5) if (segDist(f.x, f.y, segs, p) < segs[p + 4] / 2 + f.r * .6) return true;
		return false;
	}
	/** 这一帧扫过的几段合起来的外框（含线宽的一半）：框外的雪不用一段段算距离。 */
	boxOf(segs) {
		const b = this.sweepBox;
		b[0] = b[1] = Infinity;
		b[2] = b[3] = -Infinity;
		for (let p = 0; p < segs.length; p += 5) {
			const hw = segs[p + 4] / 2;
			b[0] = Math.min(b[0], segs[p] - hw, segs[p + 2] - hw);
			b[1] = Math.min(b[1], segs[p + 1] - hw, segs[p + 3] - hw);
			b[2] = Math.max(b[2], segs[p] + hw, segs[p + 2] + hw);
			b[3] = Math.max(b[3], segs[p + 1] + hw, segs[p + 3] + hw);
		}
	}
	/** 扫到这片雪：雪当帧化开，水（包括底下已经化出的水珠）当作并进了歌词的水，不在玻璃上留下。 */
	wiped(f, sweeps) {
		const b = this.sweepBox, m = f.r * .6;
		if (f.x + m < b[0] || f.x - m > b[2] || f.y + m < b[1] || f.y - m > b[3]) return false;
		for (let p = 0; p < sweeps.length; p += 5) {
			if (segDist(f.x, f.y, sweeps, p) > sweeps[p + 4] / 2 + f.r * .6) continue;
			for (const d of f.drops ?? []) if (d) this.water.kill(d);
			return true;
		}
		return false;
	}
	/** 水珠走过的地方擦开雾（画进擦痕遮罩），停下后保持 hold 秒、用 refog 秒回雾。 */
	drawFog(ctx, t) {
		this.water.drawFog(ctx, t.hold, t.refog);
	}
	/** 水珠实例，画进水珠纹理（和雨窗的凝结水珠同一个位置）。 */
	instances(out) {
		return this.water.instances(out);
	}
	/** 上一次 instances() 改没改水珠（没改时水珠纹理不用重画）。 */
	get changed() {
		return this.water.changed;
	}
	/**
	* 这一帧的雪花实例（nebbiaSnowDraw.ts 排、nebbiaSnowGl.ts 画）：窗外的雪在前（画在底下），再是贴玻璃的，最后是结了冰的水珠的冰芯
	* （雪化成的水珠，和写字留下的水珠：inkIce 是 nebbiaInkIce.ts 收的冰芯数据）；数据和片数。
	*/
	flakeInstances(inkIce = []) {
		const n = this.fall.count;
		this.inst = packFlakes(this.flakes, this.inst, n);
		this.fall.pack(this.inst, this.clock);
		let count = n + this.flakes.length, more;
		[this.inst, more] = packIce(this.water.drops, (d) => this.water.sizeX(d) / 4, this.beads, this.inst, count);
		count += more;
		[this.inst, more] = packInkIce(inkIce, this.beads, this.inst, count);
		return [this.inst, count + more];
	}
};
//#endregion
//#region src/components/visualizer/nebbia/nebbiaBeatCursor.ts
/** 一帧里歌的时间往前走超过这么多秒就当作跳了进度。 */
var MAX_STEP = .5;
var NebbiaBeatCursor = class {
	constructor() {
		this.events = null;
		this.cursor = 0;
		this.lastT = -Infinity;
		this.hits = [];
	}
	/** 走到歌里的 T 秒；events 为 null（不跟拍）时忘掉游标，返回空。 */
	step(events, T) {
		const { hits } = this;
		hits.length = 0;
		if (!events) {
			this.events = null;
			return hits;
		}
		const jumped = events !== this.events || T < this.lastT || T - this.lastT > MAX_STEP;
		this.lastT = T;
		if (jumped) {
			this.events = events;
			let lo = 0, hi = events.length;
			while (lo < hi) {
				const m = lo + hi >> 1;
				if (events[m].t <= T) lo = m + 1;
				else hi = m;
			}
			this.cursor = lo;
			return hits;
		}
		for (; this.cursor < events.length && events[this.cursor].t <= T; this.cursor += 1) {
			const e = events[this.cursor];
			if (e.rhythmic === false) continue;
			hits.push({
				index: this.cursor,
				gain: Math.max(.35, e.impact ?? 1),
				down: e.kind === "downbeat"
			});
		}
		return hits;
	}
};
//#endregion
//#region src/components/visualizer/nebbia/nebbiaJellies.ts
var VIVID = [
	[
		1,
		.35,
		.72
	],
	[
		.35,
		.8,
		1
	],
	[
		.72,
		.5,
		1
	],
	[
		1,
		.72,
		.35
	]
];
/** 浮到这里（画面上沿外）就从 BOTTOM 再来。 */
var TOP = -.35;
var BOTTOM = 1.35;
/** 跟拍时自己那份节奏留多少。 */
var OWN_WITH_BEATS = .4;
/** 普通拍收多紧（小节第一拍按 1）。 */
var WEAK_BEAT = .6;
/** 0..1 的伪随机，只由 n 决定。 */
var rand$1 = (n) => {
	const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
	return x - Math.floor(x);
};
/** 跟拍那一下的收缩：从 from（上一下还没舒张完的）70 毫秒收紧到 kick，再慢慢舒张。 */
var kickLevel = (j) => j.kickAge < .07 ? j.kickFrom + (j.kick - j.kickFrom) * j.kickAge / .07 : j.kick * Math.exp(-(j.kickAge - .07) / .3);
/** 跟拍开关时自己那份节奏在这么多秒里过渡，不突变。 */
var OWN_EASE = 1.5;
var spawn = (i, seed, y) => ({
	xf: rand$1(seed * 3.1 + i),
	y,
	depth: rand$1(seed * 5.7 + i * 1.3),
	rate: 1.6 + .9 * rand$1(seed * 2.3 + i),
	phase: rand$1(seed + i * 7.3) * Math.PI * 2,
	rise: .012 + .012 * rand$1(seed * 9.1 + i),
	hue: rand$1(seed * 4.4 + i * 11),
	kick: 0,
	kickFrom: 0,
	kickAge: 10,
	seed
});
var NebbiaJellies = class {
	constructor() {
		this.list = Array.from({ length: 24 }, (_, i) => spawn(i, i + 1, TOP + rand$1(i * 13.7) * 1.7000000000000002));
		this.palette = [
			[
				1,
				.81,
				.54
			],
			[
				.54,
				.8,
				1
			],
			[
				.8,
				.54,
				1
			]
		];
		this.own = 1;
	}
	/** 主题的三个灯光色（nebbiaPalette.ts 的 la、lb、lc）。 */
	setPalette(la, lb, lc) {
		this.palette = [
			la,
			lb,
			lc
		];
	}
	/**
	* 走一帧：dt 是窗外时钟走的秒数（暂停时 0），time 是窗外时钟，aspect 是画面宽高比；fired 是这一帧走过的拍，
	* strength 是水母这一项的强度（0 就是不跟拍）。写进 out 的水母几项（jelly、jellyColor、count）。
	*/
	step(out, dt, time, aspect, tuning, fired, strength) {
		const count = Math.round(tuning.jellies);
		const target = strength > 0 ? OWN_WITH_BEATS : 1;
		this.own += Math.sign(target - this.own) * Math.min(Math.abs(target - this.own), dt * .6 / OWN_EASE);
		const { own } = this;
		const { jelly, jellyColor } = out;
		for (let i = 0; i < count; i += 1) {
			let j = this.list[i];
			j.phase += dt * j.rate;
			const swim = Math.max(Math.sin(j.phase), 0);
			for (const beat of fired) {
				if (strength <= 0) break;
				j.kickFrom = kickLevel(j);
				j.kick = Math.max(j.kickFrom, beat.gain * strength * (beat.down ? 1 : WEAK_BEAT));
				j.kickAge = 0;
			}
			j.kickAge += dt;
			const kick = kickLevel(j);
			j.y -= dt * (j.rise * (1 + .9 * swim * own) + .06 * kick);
			if (j.y < TOP) j = this.list[i] = spawn(i, j.seed + 24, BOTTOM);
			const x = (j.xf + .02 * Math.sin(time * .15 + j.hue * 10)) * (aspect + .2) - .1;
			const o = i * 4;
			jelly[o] = x;
			jelly[o + 1] = j.y;
			jelly[o + 2] = (.03 + .055 * j.depth) * tuning.jellySize;
			jelly[o + 3] = Math.min(1.3, Math.max(swim ** 3 * own, kick));
			const vivid = VIVID[Math.floor(j.hue * 4) % 4], theme = this.palette[Math.floor(j.hue * 3.7 % 1 * 3)];
			const shade = .45 + .55 * j.depth;
			for (let c = 0; c < 3; c += 1) jellyColor[o + c] = (vivid[c] * .65 + theme[c] * .35) * shade;
			jellyColor[o + 3] = j.phase;
		}
		out.count = count;
	}
};
//#endregion
//#region src/components/visualizer/nebbia/nebbiaWeedSway.ts
/** 弹簧：约每秒摆 2 下，阻尼比 0.3。 */
var OMEGA = 2 * Math.PI * 2;
var DAMP = .6 * OMEGA;
/** 推一下给的速度：一下满力的推，最大偏到约 ±1。 */
var KICK_V = OMEGA * 1.25;
var STEP = 1 / 120;
/** 历史：着色器取现在、0.05、0.1、0.15 秒前（每隔 SPACING 步）。 */
var SPACING = 6;
var HISTORY = 19;
var NebbiaWeedSway = class {
	constructor() {
		this.x = 0;
		this.v = 0;
		this.side = 1;
		this.carry = 0;
		this.history = new Float32Array(HISTORY);
		this.head = 0;
	}
	/** 推一下：amount 是这一拍的力度乘强度（0..2）。 */
	kick(amount) {
		this.side = -this.side;
		this.v = this.side * amount * KICK_V;
	}
	/** 走 dt 秒（暂停时 0），把现在、0.05、0.1、0.15 秒前的位置写进 out。 */
	step(dt, out) {
		this.carry += Math.min(dt, .1);
		while (this.carry >= STEP) {
			this.carry -= STEP;
			this.v += (-OMEGA * OMEGA * this.x - DAMP * this.v) * STEP;
			this.x += this.v * STEP;
			this.head = (this.head + 1) % HISTORY;
			this.history[this.head] = this.x;
		}
		for (let k = 0; k < 4; k += 1) out[k] = this.history[(this.head - k * SPACING + 38) % HISTORY];
	}
};
//#endregion
//#region src/components/visualizer/nebbia/nebbiaAquarium.ts
/** 一排泡留多久（秒）：这么久早浮出画面了，之后那一格可以给新的一排。 */
var BURST_LIFE = 6;
/** 聚光灯跟拍：一下满力的拍光斑放大多少，60 毫秒放大、再 0.25 秒缩回。 */
var SPOT_GROW = .45;
var SPOT_ATTACK = .06;
var SPOT_DECAY = .25;
var rand = (n) => {
	const x = Math.sin(n * 91.7 + 47.3) * 43758.5453;
	return x - Math.floor(x);
};
var NebbiaAquarium = class {
	constructor() {
		this.jellies = new NebbiaJellies();
		this.cursor = new NebbiaBeatCursor();
		this.out = {
			jelly: /* @__PURE__ */ new Float32Array(96),
			jellyColor: /* @__PURE__ */ new Float32Array(96),
			count: 0,
			bubbles: 0,
			sway: /* @__PURE__ */ new Float32Array(4),
			weedIdle: 1,
			bursts: /* @__PURE__ */ new Float32Array(48),
			burstCount: 0,
			beatRows: 0,
			spotScale: 1
		};
		this.spotKick = 0;
		this.spotFrom = 0;
		this.spotAge = 10;
		this.weed = new NebbiaWeedSway();
		this.nextBurst = 0;
	}
	setPalette(la, lb, lc) {
		this.jellies.setPalette(la, lb, lc);
	}
	/**
	* 走一帧：dt 是窗外时钟走的秒数（暂停时 0），time 是窗外时钟，aspect 是画面宽高比；
	* beats 为 null 时不跟拍。返回这一帧给着色器的水族箱 uniform（同一个对象，每帧改写）。
	*/
	step(dt, time, aspect, tuning, beats) {
		const { out } = this;
		const hits = this.cursor.step(beats?.events ?? null, beats?.heard ?? 0);
		this.jellies.step(out, dt, time, aspect, tuning, hits, beats?.jelly ?? 0);
		out.bubbles = tuning.bubbles;
		const { sway, bursts } = out;
		for (const hit of hits) {
			const weed = beats?.weed ?? 0, bubble = beats?.bubble ?? 0;
			if (weed > 0) this.weed.kick(hit.gain * weed * (hit.down ? 1 : .7));
			const spot = beats?.spot ?? 0;
			if (spot > 0) {
				this.spotFrom = this.spotLevel();
				this.spotKick = Math.max(this.spotFrom, Math.min(1.5, hit.gain * spot * (hit.down ? 1 : .7)));
				this.spotAge = 0;
			}
			if (bubble > 0) {
				const o = this.nextBurst * 4;
				bursts[o] = .17 + rand(hit.index) * Math.max(0, aspect - .34);
				bursts[o + 1] = time;
				bursts[o + 2] = Math.min(1, hit.gain * bubble * (hit.down ? 1 : .75));
				bursts[o + 3] = rand(hit.index * 3.3 + 1) * 100;
				this.nextBurst = (this.nextBurst + 1) % 12;
			}
		}
		out.beatRows = beats && beats.bubble > 0 ? 1 : 0;
		this.spotAge += dt;
		out.spotScale = 1 + SPOT_GROW * this.spotLevel();
		this.weed.step(dt, sway);
		const idle = beats && beats.weed > 0 ? 0 : 1;
		out.weedIdle += (idle - out.weedIdle) * (1 - Math.exp(-dt / .6));
		let n = 0;
		for (let i = 0; i < 12; i += 1) {
			const age = time - bursts[i * 4 + 1];
			if (bursts[i * 4 + 2] > 0 && age >= 0 && age < BURST_LIFE) n = i + 1;
			else bursts[i * 4 + 2] = 0;
		}
		out.burstCount = n;
		return out;
	}
	spotLevel() {
		const a = this.spotAge;
		return a < SPOT_ATTACK ? this.spotFrom + (this.spotKick - this.spotFrom) * a / SPOT_ATTACK : this.spotKick * Math.exp(-(a - SPOT_ATTACK) / SPOT_DECAY);
	}
};
//#endregion
//#region src/components/visualizer/nebbia/createNebbiaRuntime.ts
var AQUA_BEAT = BEAT_EFFECT_IDS.nebbiaAquaBeat;
var AQUA_JELLY = beatEffectPartId(AQUA_BEAT, "jelly");
var AQUA_WEED = beatEffectPartId(AQUA_BEAT, "weed");
var AQUA_BUBBLE = beatEffectPartId(AQUA_BEAT, "bubble");
var AQUA_SPOT = beatEffectPartId(AQUA_BEAT, "spot");
var LAYOUT_KEYS = [
	"appear",
	"fade",
	"layouts",
	"credits",
	"jitter",
	"warp",
	"hold",
	"refog",
	"writeSpeed",
	"doodle"
];
var sameValue = (a, b) => Array.isArray(a) && Array.isArray(b) ? a.join() === b.join() : a === b;
var NebbiaRuntime = class {
	constructor(input, theme, tuning, renderScale = 1) {
		this.input = input;
		this.canvas = document.createElement("canvas");
		this.mask = new NebbiaMask();
		this.motion = new NebbiaGlassMotion();
		this.spot = new NebbiaSpot();
		this.energy = new VocalEnergy();
		this.fieldInst = [];
		this.snow = null;
		this.observer = null;
		this.hits = new NebbiaHits(0);
		this.laid = [];
		this.words = [];
		this.vocalEnv = null;
		this.drizzleRide = new NebbiaDrizzleRide();
		this.clock = new NebbiaSceneClock();
		this.aquaBeatsOut = {
			events: [],
			heard: 0,
			jelly: 0,
			weed: 0,
			bubble: 0,
			spot: 0
		};
		this.song = {
			lines: [],
			seed: "nebbia"
		};
		this.fontScale = 1;
		this.showText = true;
		this.paused = false;
		this.still = false;
		this.W = 0;
		this.H = 0;
		this.raf = 0;
		this.buildToken = 0;
		this.firstDrawn = false;
		this.dead = false;
		this.fontReady = true;
		this.startedAt = performance.now();
		this.shadersLogged = false;
		this.handleContextLost = (event) => {
			event.preventDefault();
			cancelAnimationFrame(this.raf);
			this.dead = true;
			this.input.onFailed();
		};
		this.handleContextRestored = () => {
			this.input.onRestored();
		};
		this.handleFontsLoaded = () => {
			if (this.dead) return;
			const ready = this.glyphs.fontReady();
			const arrived = ready && !this.fontReady;
			this.fontReady = ready;
			if (!arrived) return;
			this.glyphs.clear();
			this.rebuild();
		};
		this.frame = () => {
			this.raf = 0;
			if (this.dead || this.gl.isContextLost || !this.shadersReady()) return;
			if (!this.W || !this.H) return;
			const now = performance.now() / 1e3;
			const frozen = this.paused || this.still;
			const dt = this.clock.tick(now, this.paused);
			const T = this.input.currentTime.get();
			const t = this.tuning;
			const ride = this.drizzleRide;
			const rainGlass = this.input.glass === "rain";
			if (rainGlass || !this.aquarium) ride.step(this.motion, now, T, frozen, t.bump, !this.aquarium);
			else this.motion.beginFrame(now, frozen, false);
			const vocalStrength = rainGlass ? ride.rain : 0;
			if (rainGlass && ride.env !== this.vocalEnv) {
				this.vocalEnv = ride.env;
				this.rebuildHits();
			}
			const e = this.energy.update(this.input.vocal.get(), Math.max(dt, 1 / 60));
			this.hits.advance(T, e, this.still ? 0 : t.rainHit * vocalStrength, NebbiaHits.lifeOf(t.refog, NEBBIA_FIXED.beadHold), this.W, this.H);
			this.mask.draw(this.laid, T, now, t, this.motion, this.hits, t.rainBig * vocalStrength);
			this.spot.update(this.laid, T, dt);
			const aqua = this.aquarium?.step(dt, this.clock.time, this.W / this.H, t, this.aquaBeats()) ?? null;
			if (this.snow) {
				this.snow.step(frozen ? 0 : dt, t, this.mask.sweeps ?? [], this.mask.wet ?? [], this.aquarium ? 0 : t.busSpeed, !this.aquarium);
				this.snow.drawFog(this.mask.ctx, t);
			} else if (this.condensation) this.condensation.touchInk(this.mask.sweeps ?? [], this.mask.wet ?? [], t.dewSize);
			const field = this.condensation ? this.condensation.instances(frozen ? 0 : dt, t.dew, t.dewSize) : this.snow ? this.snow.instances(this.fieldInst) : this.motion.fieldInstances(this.fieldInst, t.busSpeed);
			const u = nebbiaFrameUniforms(t, this.motion.shake(), this.spot, this.W, this.H, this.clock.time, aqua);
			this.gl.render(this.mask.ctx, this.mask.breath.active ? this.mask.breath : null, this.motion.drops, field, u, this.condensation?.changed ?? this.snow?.changed ?? true);
			if (this.snow) this.gl.drawFlakes(...this.snow.flakeInstances(this.mask.ice ?? []), u.glassShift);
			if (this.fireflies) this.gl.drawFireflies(...this.fireflies.step(frozen ? 0 : dt));
			if (!this.firstDrawn) {
				this.firstDrawn = true;
				this.input.onFirstFrame();
			}
			if (!this.paused) this.raf = requestAnimationFrame(this.frame);
		};
		this.theme = theme;
		this.tuning = tuning;
		this.renderScale = renderScale;
		this.aquarium = input.scene === "aquarium" ? new NebbiaAquarium() : null;
		this.condensation = input.glass === "dew" ? new NebbiaCondensation() : null;
		this.fireflies = input.glass === "dew" ? new NebbiaFireflies() : null;
		if (input.glass !== "rain") {
			this.mask.sweeps = [];
			this.mask.wet = [];
		}
		if (input.glass === "snow") this.mask.ice = [];
		this.motion.bump = tuning.bump;
		this.canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block";
		this.glyphs = new NebbiaGlyphCache(resolveThemeFontStack(theme), resolveThemeFontWeight(theme, 600));
		input.host.appendChild(this.canvas);
		try {
			this.gl = new NebbiaGl(this.canvas, input.seeThrough, input.scene, input.glass);
			this.gl.onSpriteReady = () => this.requestFrame();
			if (input.glass === "snow") {
				this.snow = new NebbiaSnow();
				this.gl.setFlakeAtlas(...this.snow.atlas());
			}
			this.canvas.addEventListener("webglcontextlost", this.handleContextLost);
			this.canvas.addEventListener("webglcontextrestored", this.handleContextRestored);
			this.observer = new ResizeObserver(() => this.resize());
			this.observer.observe(input.host);
			this.applyTheme();
			this.resize();
		} catch (error) {
			this.dead = true;
			this.observer?.disconnect();
			this.canvas.removeEventListener("webglcontextlost", this.handleContextLost);
			this.canvas.removeEventListener("webglcontextrestored", this.handleContextRestored);
			this.canvas.getContext("webgl2")?.getExtension("WEBGL_lose_context")?.loseContext();
			this.canvas.remove();
			throw error;
		}
		this.fontReady = this.glyphs.fontReady();
		document.fonts?.addEventListener("loadingdone", this.handleFontsLoaded);
		loadNebbiaStrokes().then((data) => {
			if (data && !this.dead) {
				this.glyphs.clear();
				this.rebuild();
			}
		});
	}
	setSong(song) {
		if (song.seed !== this.song.seed) this.clock.songChanged();
		this.song = song;
		this.rebuild();
	}
	setFontScale(scale) {
		if (scale !== this.fontScale) {
			this.fontScale = scale;
			this.rebuild();
		}
	}
	setShowText(show) {
		if (show !== this.showText) {
			this.showText = show;
			this.rebuild();
		}
	}
	/** 透明时雾的颜色跟主题日夜：日间乳白，夜间深色（像夜里起雾的车窗）。 */
	setDaylight(daylight) {
		this.gl.mistTint = daylight ? [
			.86,
			.89,
			.92
		] : [
			.07,
			.08,
			.1
		];
		this.requestFrame();
	}
	setTheme(theme) {
		const iconsChanged = String(resolveLucideIconNames(theme.lyricsIcons)) !== String(resolveLucideIconNames(this.theme.lyricsIcons));
		this.theme = theme;
		const fontChanged = this.glyphs.setFont(resolveThemeFontStack(theme), resolveThemeFontWeight(theme, 600));
		if (fontChanged) this.fontReady = this.glyphs.fontReady();
		this.applyTheme();
		if (fontChanged || iconsChanged) this.rebuild();
		else this.requestFrame();
	}
	setTuning(tuning) {
		const prev = this.tuning;
		this.tuning = tuning;
		this.motion.bump = tuning.bump;
		if (LAYOUT_KEYS.some((k) => !sameValue(prev[k], tuning[k]))) this.rebuild();
		this.requestFrame();
	}
	/** 分辨率倍数变了：就地换画布和缓冲的尺寸，不重建上下文。 */
	setRenderScale(scale) {
		if (scale === this.renderScale) return;
		this.renderScale = scale;
		this.resize();
	}
	setPlayback(paused, still) {
		this.paused = paused;
		this.still = still;
		this.requestFrame();
	}
	/** 补画一帧（暂停时拖进度）；在跑循环时什么都不做。 */
	requestFrame() {
		if (!this.raf && !this.dead) this.raf = requestAnimationFrame(this.frame);
	}
	destroy() {
		this.dead = true;
		cancelAnimationFrame(this.raf);
		this.observer?.disconnect();
		document.fonts?.removeEventListener("loadingdone", this.handleFontsLoaded);
		this.canvas.removeEventListener("webglcontextlost", this.handleContextLost);
		this.canvas.removeEventListener("webglcontextrestored", this.handleContextRestored);
		this.gl.destroy();
		this.canvas.remove();
	}
	applyTheme() {
		const p = resolveNebbiaPalette(this.theme);
		this.gl.setPalette(p.sky0, p.sky1, p.la, p.lb, p.lc);
		this.aquarium?.setPalette(p.la, p.lb, p.lc);
		this.fireflies?.setPalette(p.la, p.lb, p.lc);
	}
	/** 「舞潮踏拍」：开着、节拍表装好、不是静态模式时给的节拍表和三项强度。 */
	aquaBeats() {
		if (this.still || !isBeatFxReady() || !isBeatEffectPlaying(AQUA_BEAT)) return null;
		const heard = getBeatFxHeard().time;
		if (heard === null) return null;
		const out = this.aquaBeatsOut;
		out.events = getBeatFxEvents();
		out.heard = heard;
		out.jelly = getBeatEffectStrength(AQUA_JELLY);
		out.weed = getBeatEffectStrength(AQUA_WEED);
		out.bubble = getBeatEffectStrength(AQUA_BUBBLE);
		out.spot = getBeatEffectStrength(AQUA_SPOT);
		return out;
	}
	resize() {
		const { clientWidth: width, clientHeight: height } = this.input.host;
		if (width < 1 || height < 1) return;
		const sized = width !== this.W || height !== this.H;
		this.W = width;
		this.H = height;
		const dpr = resolveLyricPixelRatio(Math.min(2, window.devicePixelRatio || 1), this.renderScale);
		this.gl.resize(this.W, this.H, dpr);
		this.mask.resize(this.W, this.H);
		this.snow?.resize(this.W, this.H);
		this.fireflies?.resize(this.W, this.H);
		if (sized) {
			if (this.condensation) this.condensation.build(this.W, this.H);
			else if (!this.snow) this.motion.buildField(this.W, this.H);
			this.rebuild();
		}
		this.requestFrame();
	}
	rebuild() {
		const token = ++this.buildToken;
		const { lines, seed, title, artist } = this.song;
		const themeIcons = resolveLucideIconNames(this.theme.lyricsIcons);
		const doodles = themeIcons.length ? themeIcons : NEBBIA_DEFAULT_DOODLES;
		loadLucideIcons([...doodles, ...collectEmojiIcons(lines)]).catch(() => void 0).then(() => {
			if (token !== this.buildToken || this.dead || !this.W) return;
			const source = this.showText ? appendNebbiaCredits(buildNebbiaLines(lines, seed, this.tuning.doodle, doodles), this.tuning.credits ? title : null, artist) : [];
			this.laid = buildNebbiaScene(source, this.glyphs, this.tuning, {
				W: this.W,
				H: this.H,
				fontScale: this.fontScale
			}, seed);
			this.hits = new NebbiaHits(hashVisualizerSeed(String(seed)));
			this.words = source.map((l) => l.words);
			this.rebuildHits();
			this.spot.reset();
			this.requestFrame();
		});
	}
	rebuildHits() {
		this.hits.buildBig(this.laid, this.words, this.W, this.H, this.vocalEnv);
	}
	shadersReady() {
		try {
			if (this.gl.ready) {
				if (!this.shadersLogged) {
					this.shadersLogged = true;
					console.info(`[Nebbia] shaders ready ${Math.round(performance.now() - this.startedAt)} ms after start`);
				}
				return true;
			}
		} catch (error) {
			console.warn("[Nebbia] shaders failed to build", error);
			this.dead = true;
			this.input.onFailed();
			return false;
		}
		this.raf = requestAnimationFrame(this.frame);
		return false;
	}
};
//#endregion
//#region src/components/visualizer/nebbia/VisualizerNebbia.tsx
var import_jsx_runtime = require_jsx_runtime();
var EMPTY_LINES = [];
var VisualizerNebbia = (props) => {
	const { currentTime, currentLineIndex, lines, theme, audioPower, audioBands, showText = true, lyricsFontScale = 1, staticMode = false, paused = false, seed = "nebbia", songTitle, songArtist, isPlayerChromeHidden = false, hideTranslationSubtitle = false, isPreviewMode = false, subtitleOverlayLayout, subtitleTheme, subtitleFontScale, subtitleOverlayOpacity, subtitleOverlayBackground, subtitleUpcomingLyricsBlur, isDaylight = false, nebbiaTuning = DEFAULT_NEBBIA_TUNING } = props;
	const { t } = useTranslation();
	const hostRef = (0, import_react.useRef)(null);
	const runtimeRef = (0, import_react.useRef)(null);
	const [failed, setFailed] = (0, import_react.useState)(false);
	const [generation, setGeneration] = (0, import_react.useState)(0);
	const [drawn, setDrawn] = (0, import_react.useState)(false);
	const firstFrameDrawn = useFirstFrameDrawn();
	const renderQuality = useLyricRenderQuality(nebbiaTuning.render);
	const renderScale = isPreviewMode ? 1 : renderQuality.scale;
	const seeThrough = nebbiaSeesThrough(nebbiaTuning, props.background, props.isPreviewMode);
	const scene = nebbiaTuning.behind === "aquarium" ? "aquarium" : "night";
	const glass = nebbiaTuning.glass;
	const committed = useVisualizerSongCommit({
		seed,
		lines,
		currentTime,
		readyGraceMs: 3e3
	});
	const committedLines = committed.isInstrumental ? EMPTY_LINES : committed.lines;
	const song = (0, import_react.useMemo)(() => ({
		lines: committedLines,
		seed: committed.seed ?? "nebbia",
		title: songTitle,
		artist: songArtist
	}), [
		committedLines,
		committed.seed,
		songTitle,
		songArtist
	]);
	const latest = (0, import_react.useRef)({
		theme,
		tuning: nebbiaTuning,
		renderScale,
		song,
		lyricsFontScale,
		showText,
		isDaylight,
		paused,
		staticMode,
		firstFrameDrawn
	});
	latest.current = {
		theme,
		tuning: nebbiaTuning,
		renderScale,
		song,
		lyricsFontScale,
		showText,
		isDaylight,
		paused,
		staticMode,
		firstFrameDrawn
	};
	(0, import_react.useEffect)(() => {
		const host = hostRef.current;
		if (!host) return void 0;
		let runtime;
		try {
			const l = latest.current;
			runtime = new NebbiaRuntime({
				host,
				seeThrough,
				scene,
				glass,
				currentTime,
				vocal: audioBands.vocal,
				onFirstFrame: () => {
					setDrawn(true);
					latest.current.firstFrameDrawn();
				},
				onFailed: () => {
					setFailed(true);
					setDrawn(true);
					latest.current.firstFrameDrawn();
				},
				onRestored: () => setGeneration((value) => value + 1)
			}, l.theme, l.tuning, l.renderScale);
			runtime.setFontScale(l.lyricsFontScale);
			runtime.setShowText(l.showText);
			runtime.setDaylight(l.isDaylight);
			runtime.setPlayback(l.paused, l.staticMode);
			runtime.setSong(l.song);
		} catch (error) {
			console.warn("[Nebbia] runtime failed to start", error);
			setFailed(true);
			setDrawn(true);
			latest.current.firstFrameDrawn();
			return;
		}
		runtimeRef.current = runtime;
		setFailed(false);
		return () => {
			runtimeRef.current = null;
			runtime.destroy();
		};
	}, [
		audioBands.vocal,
		currentTime,
		generation,
		glass,
		scene,
		seeThrough
	]);
	(0, import_react.useEffect)(() => {
		runtimeRef.current?.setSong(song);
	}, [song]);
	(0, import_react.useEffect)(() => {
		runtimeRef.current?.setTuning(nebbiaTuning);
	}, [nebbiaTuning]);
	(0, import_react.useEffect)(() => {
		runtimeRef.current?.setRenderScale(renderScale);
	}, [renderScale]);
	(0, import_react.useEffect)(() => {
		runtimeRef.current?.setTheme(theme);
	}, [theme]);
	(0, import_react.useEffect)(() => {
		runtimeRef.current?.setFontScale(lyricsFontScale);
	}, [lyricsFontScale]);
	(0, import_react.useEffect)(() => {
		runtimeRef.current?.setShowText(showText);
	}, [showText]);
	(0, import_react.useEffect)(() => {
		runtimeRef.current?.setDaylight(isDaylight);
	}, [isDaylight]);
	(0, import_react.useEffect)(() => {
		runtimeRef.current?.setPlayback(paused, staticMode);
	}, [paused, staticMode]);
	(0, import_react.useEffect)(() => currentTime.on("change", () => {
		if (paused) runtimeRef.current?.requestFrame();
	}), [currentTime, paused]);
	const { activeLine, recentCompletedLine, nextLines } = useVisualizerRuntime({
		currentTime,
		currentLineIndex,
		lines,
		getLineEndTime: getLineRenderEndTime
	});
	const subtitleFontSizes = resolveSubtitleFontSizes(lyricsFontScale);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(VisualizerShell, {
		theme,
		audioPower,
		audioBands,
		sharedProps: props,
		renderBackground: seeThrough,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "pointer-events-none absolute inset-0 z-10 overflow-hidden",
			style: { background: seeThrough ? void 0 : "#05070a" },
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				ref: hostRef,
				className: "absolute inset-0",
				"aria-hidden": "true",
				...drawn ? {} : { [ARRIVING_MARK]: "" }
			}), failed && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute inset-0 flex items-center justify-center px-10 text-center",
				style: {
					color: theme.primaryColor,
					fontFamily: resolveThemeFontStack(theme),
					fontWeight: resolveThemeFontWeight(theme, 600),
					fontSize: `clamp(2rem, ${5.4 * lyricsFontScale}vw, 5.6rem)`
				},
				children: showText && !committed.isInstrumental ? activeLine?.fullText || t("ui.waitingForMusic") : null
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VisualizerSubtitleOverlay, {
			showText,
			activeLine,
			recentCompletedLine,
			nextLines,
			theme,
			subtitleTheme,
			translationFontSize: subtitleFontSizes.translationFontSize,
			upcomingFontSize: subtitleFontSizes.upcomingFontSize,
			subtitleFontScale,
			subtitleOverlayOpacity,
			subtitleOverlayBackground,
			subtitleUpcomingLyricsBlur,
			isPlayerChromeHidden,
			hideTranslationSubtitle,
			subtitleOverlayLayout
		})]
	});
};
//#endregion
export { VisualizerNebbia as default };
