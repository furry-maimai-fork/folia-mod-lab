import { r as parseColorChannels } from "./colorMix-18bH04yK.js";
import { u as resolveLyricPixelRatio } from "./lyricRenderQuality-DBrYt9RT.js";
import { n as BEAT_EFFECT_IDS } from "./beatEffects-C9kXXtqz.js";
import { t as createVisualizerRng } from "./visualizerSeedHash-QUinXl6C.js";
import { r as splitLyricGraphemes, t as buildLineGraphemeTimeline } from "./graphemeTiming-IA4FA-oV.js";
import { D as resolveTokenColorMap, E as prepareWordColorMatchers, F as resolveThemeFontStack, G as segmentLyricWords, Gn as getBeatFxTrackScale, I as resolveThemeFontWeight, In as getBeatEffectStrength, Jn as isBeatFxReady, K as segmentTextWords, Rn as getBeatFxEvents, T as buildWordColorRangesFromMatchers, Xn as resolveBeatFxAccentGain } from "./stage-SVrsjqvh.js";
import { A as DynamicDrawUsage, D as DataTexture, Dt as WebGLRenderTarget, F as HalfFloatType, G as LinearMipmapLinearFilter, M as Float32BufferAttribute, R as InstancedBufferGeometry, St as UnsignedByteType, Tt as Vector3, V as InterleavedBufferAttribute, W as LinearFilter, X as Mesh, _ as BufferGeometry, d as WebGLRenderer, et as OrthographicCamera, ft as Scene, g as BufferAttribute, pt as ShaderMaterial, st as RGBAFormat, tt as PerspectiveCamera, wt as Vector2, z as InstancedInterleavedBuffer } from "./three-Clta95do.js";
//#region src/utils/whenIdle.ts
/** 页面空下来时跑 run，最晚 timeout 毫秒后。返回的函数把它撤掉。 */
var whenIdle = (run, timeout = 500) => {
	if (typeof window.requestIdleCallback !== "function") {
		const timer = window.setTimeout(run, 50);
		return () => window.clearTimeout(timer);
	}
	const idle = window.requestIdleCallback(run, { timeout });
	return () => window.cancelIdleCallback(idle);
};
var METAPHOR_SHAPE_CAPACITY = 1024;
/** 一个 cue 的规划最多这么多个，剩下的留给对撞和字放出的粒子。 */
var PLAN_LIMIT = 80;
var TAU$1 = Math.PI * 2;
/** 「流体」能调到的最大倍数（types.ts 的 METAPHOR_LIMITS.flow.max）：摆墨团时按它留白。 */
var MAX_FLOW = 2;
/** 一个不漂、不鼓的图形（线稿用）。 */
var staticMetaphorShape = (shape, patch) => ({
	shape,
	x: 0,
	y: 0,
	sx: 1,
	sy: 1,
	param: 0,
	born: 0,
	rot: 0,
	ink: 0,
	tone: 0,
	accent: 0,
	ampX: 0,
	ampY: 0,
	w1: 0,
	w2: 0,
	p1: 0,
	p2: 0,
	parent: -1,
	orbit: 0,
	orbitSpeed: 0,
	steady: false,
	pulse: 0,
	...patch
});
var make = (rng, shape, patch) => ({
	shape,
	x: 0,
	y: 0,
	sx: 1,
	sy: 1,
	param: 0,
	born: 0,
	rot: 0,
	ink: 0,
	tone: 0,
	accent: 0,
	ampX: 0,
	ampY: 0,
	w1: .06 + rng() * .1,
	w2: .06 + rng() * .1,
	p1: rng() * TAU$1,
	p2: rng() * TAU$1,
	parent: -1,
	orbit: 0,
	orbitSpeed: 0,
	steady: false,
	pulse: 0,
	...patch
});
var stageOf = (bounds) => {
	const halfW = (bounds.x1 - bounds.x0) / 2;
	const halfH = (bounds.y1 - bounds.y0) / 2;
	return {
		halfW,
		halfH,
		reach: Math.max(halfW, halfH, 2)
	};
};
/** 从中心朝随机方向走到字的包围盒外面 pad 这么远，再往外 0..far：落点离字至少 pad。 */
var outsidePoint = (stage, rng, pad, far) => {
	const angle = rng() * TAU$1;
	const cos = Math.cos(angle);
	const sin = Math.sin(angle);
	const radius = Math.min((stage.halfW + pad) / Math.max(.001, Math.abs(cos)), (stage.halfH + pad) / Math.max(.001, Math.abs(sin))) + rng() * far;
	return {
		x: cos * radius,
		y: sin * radius
	};
};
/**
* 一个 cue 的图形规划。墨团都摆在字的包围盒外面（墨压墨就看不见字了）；压在字上的只有强调色融球，
* 显影时墨画在它上面，字照样读得出来。amount 是设置里「融球」的倍数，interlude 时更多、可以进到舞台中间。
*/
var planMetaphorShapes = (bounds, rng, amount, interlude) => {
	const shapes = [];
	const stage = stageOf(bounds);
	const { halfW, halfH, reach } = stage;
	const scale = amount * (interlude ? 1.5 : 1);
	const count = (base) => Math.round(base * scale + rng() * .6 * Math.min(1, scale));
	const span = (min, max) => min + rng() * (max - min);
	const around = (min, max) => {
		const angle = rng() * TAU$1;
		const radius = span(min, max);
		return {
			x: Math.cos(angle) * radius * (halfW / reach + .6),
			y: Math.sin(angle) * radius * (halfH / reach + .6)
		};
	};
	for (let index = count(4); index > 0; index -= 1) {
		const radius = span(.5, 1.4) * reach;
		shapes.push(make(rng, 0, {
			...around(reach * .5, reach * 2.4),
			sx: radius,
			sy: radius,
			tone: span(.5, 1),
			ampX: span(.3, 1.2),
			ampY: span(.3, 1),
			pulse: .5
		}));
	}
	for (let index = interlude ? Math.min(2, count(1.2)) : count(3); index > 0; index -= 1) {
		const radius = (interlude ? span(.1, .24) : span(.25, .7)) * reach;
		const ampX = span(.2, .9);
		const ampY = span(.2, .8);
		const place = interlude ? around(reach * .2, reach * 1.6) : outsidePoint(stage, rng, radius * 1.4 + .2 + Math.max(ampX, ampY) * MAX_FLOW, reach);
		const parent = shapes.length;
		shapes.push(make(rng, 0, {
			...place,
			sx: radius,
			sy: radius,
			ink: 1,
			tone: .6,
			ampX,
			ampY,
			pulse: 1
		}));
		for (let drop = 2 + Math.floor(rng() * 2); drop > 0; drop -= 1) {
			const small = radius * span(.12, .3);
			shapes.push(make(rng, 0, {
				sx: small,
				sy: small,
				ink: 1,
				parent,
				orbit: radius * span(.55, .85),
				orbitSpeed: (rng() < .5 ? -1 : 1) * span(.08, .22),
				pulse: .4
			}));
		}
	}
	if (!interlude) for (let index = count(4); index > 0; index -= 1) {
		const radius = span(.18, .45);
		const side = Math.floor(rng() * 4);
		const along = span(-1, 1);
		const out = span(.35, .9);
		shapes.push(make(rng, 0, {
			x: side < 2 ? along * halfW : (side === 2 ? -1 : 1) * (halfW + out),
			y: side < 2 ? (side === 0 ? -1 : 1) * (halfH + out) : along * halfH,
			sx: radius,
			sy: radius,
			ink: 1,
			ampX: span(.1, .45),
			ampY: span(.1, .45),
			pulse: .8
		}));
	}
	for (let index = count(1.6); index > 0; index -= 1) {
		const radius = span(.9, 1.5) * Math.min(1.6, Math.max(.45, Math.min(halfW, halfH) * .9));
		shapes.push(make(rng, 0, {
			x: span(-.9, .9) * halfW,
			y: span(-.9, .9) * halfH,
			sx: radius,
			sy: radius,
			accent: 1,
			tone: .4,
			ampX: span(.3, .9) * Math.min(1.5, halfW),
			ampY: span(.2, .6) * Math.min(1.5, halfH),
			pulse: 1
		}));
	}
	for (let index = count(.8); index > 0; index -= 1) {
		const radius = span(.5, 1.5) * reach;
		const accent = rng() < .35;
		shapes.push(make(rng, 1, {
			...around(0, reach * 2),
			sx: radius,
			sy: radius,
			ink: accent ? 0 : 1,
			accent: accent ? 1 : 0,
			ampX: span(0, .4),
			ampY: span(0, .4)
		}));
	}
	return shapes.slice(0, PLAN_LIMIT);
};
/**
* 几份规划拼成一份。小墨滴的 parent 是它在自己那份里的下标：拼在别的几份后面时要加上前面的长度，
* 不然它绕着的是排在前面的别的图形（版面的网点、方格线），会转到字上去。
*/
var joinMetaphorShapes = (...groups) => {
	const joined = [];
	for (const group of groups) {
		const base = joined.length;
		for (const shape of group) joined.push(shape.parent >= 0 && base > 0 ? {
			...shape,
			parent: shape.parent + base
		} : shape);
	}
	return joined;
};
/** 往实例数据里写一个图形，返回下一个写在第几个；满了就不写。 */
var putMetaphorShape = (out, count, shape, x, y, sx, sy, rot, ink, tone, accent, param = 0) => {
	if (count >= 1024) return count;
	const at = count * 10;
	out[at] = x;
	out[at + 1] = y;
	out[at + 2] = sx;
	out[at + 3] = sy;
	out[at + 4] = rot;
	out[at + 5] = ink;
	out[at + 6] = tone;
	out[at + 7] = accent;
	out[at + 8] = shape;
	out[at + 9] = param;
	return count + 1;
};
/**
* 把规划在 time 这一刻的样子写进实例数据，返回写了几个。audio 是 0..1 的音量，flow 是「流体」的倍数（漂移的幅度）。
* 绕着大墨团转的小墨滴时远时近：近了和大墨团融在一起，远了又断开。since 是 cue 开始了多久：还没到 born 的图形不写。
* 最多写 limit 个（默认留出 METAPHOR_DYNAMIC_RESERVE 给后面现算的那些）。
*/
var writeMetaphorShapes = (shapes, time, audio, flow, out, since = Number.POSITIVE_INFINITY, limit = 640) => {
	let count = 0;
	const xs = [];
	const ys = [];
	for (const shape of shapes) {
		if (count >= limit) break;
		let x = shape.x + shape.ampX * flow * Math.sin(time * shape.w1 + shape.p1);
		let y = shape.y + shape.ampY * flow * Math.cos(time * shape.w2 + shape.p2);
		if (shape.orbit > 0) {
			const angle = time * shape.orbitSpeed + shape.p1;
			const radius = shape.steady ? shape.orbit : shape.orbit * (.8 + .35 * Math.sin(time * .3 + shape.p2));
			x = (shape.parent >= 0 ? xs[shape.parent] : x) + Math.cos(angle) * radius;
			y = (shape.parent >= 0 ? ys[shape.parent] : y) + Math.sin(angle) * radius;
		}
		xs.push(x);
		ys.push(y);
		if (shape.born > since) continue;
		const swell = 1 + shape.pulse * (.06 * Math.sin(time * .4 + shape.p2) + .14 * audio);
		count = putMetaphorShape(out, count, shape.shape, x, y, shape.sx * swell, shape.sy * swell, shape.rot, shape.ink, shape.tone, shape.accent, shape.param);
	}
	return count;
};
/** 两颗墨球从出发到撞上用多久：开头几乎不动，越来越快。 */
var METAPHOR_COLLISION_APPROACH = 2.6;
/** 撞完以后碎片最多还活多久。 */
var METAPHOR_COLLISION_LIFE = 6.5;
var TRAIL_DOTS = 5;
var TRAIL_GAP = .3;
/**
* 一个 cue 里的几次对撞：times 是撞上的时刻（调用方挑好的词开唱时刻，或间奏里隔几秒一个）。
* 撞的地方在字的包围盒外面（interlude 时在舞台中间），碎片只有小点那么大，飞过字边上也不遮字。
*/
var planMetaphorCollisions = (bounds, rng, times, amount, interlude) => {
	if (amount <= 0) return [];
	const stage = stageOf(bounds);
	const span = (min, max) => min + rng() * (max - min);
	return times.map((time) => {
		const unit = Math.max(1, stage.reach * .32) * span(.8, 1.2);
		const place = interlude ? {
			x: span(-.5, .5) * stage.halfW,
			y: span(-.5, .5) * stage.halfH
		} : outsidePoint(stage, rng, unit * .9, stage.reach * .5);
		const total = Math.max(3, Math.round(span(5, 9) * Math.min(1.5, amount)));
		const fragments = [];
		for (let index = 0; index < total; index += 1) {
			const size = span(.05, .15);
			fragments.push({
				dir: rng() * TAU$1,
				curl: (rng() < .5 ? -1 : 1) * span(.5, 1.2) * (.16 / (size + .04)),
				range: unit * span(1.2, 3.2),
				size: unit * size,
				life: span(3.5, METAPHOR_COLLISION_LIFE)
			});
		}
		return {
			time,
			...place,
			angle: rng() * TAU$1,
			unit,
			fragments
		};
	});
};
/** 接着 offset 把对撞在 time 这一刻的样子写进实例数据，返回写到第几个。 */
var writeMetaphorCollisions = (collisions, time, out, offset) => {
	let count = offset;
	for (const hit of collisions) {
		const since = time - hit.time;
		if (since < -2.6 || since >= 6.5) continue;
		const cos = Math.cos(hit.angle);
		const sin = Math.sin(hit.angle);
		if (since < 0) {
			for (let dot = 0; dot <= 3; dot += 1) {
				const u = 1 + since / METAPHOR_COLLISION_APPROACH - dot * .035;
				if (u < 0) continue;
				const left = hit.unit * 5 * (1 - u * u * u);
				const radius = hit.unit * (dot === 0 ? .22 : .13 - dot * .025);
				count = putMetaphorShape(out, count, 0, hit.x + cos * left, hit.y + sin * left, radius, radius, 0, 1, .3, 0);
				count = putMetaphorShape(out, count, 0, hit.x - cos * left, hit.y - sin * left, radius, radius, 0, 1, .3, 0);
			}
			continue;
		}
		const burst = hit.unit * .95 * Math.exp(-since * 1.6);
		if (burst > hit.unit * .04) count = putMetaphorShape(out, count, 0, hit.x, hit.y, burst, burst, 0, 1, .8, 0);
		if (since < 4) {
			const ring = hit.unit * (.35 + 2.6 * (1 - Math.exp(-since * .55)));
			count = putMetaphorShape(out, count, 1, hit.x, hit.y, ring, ring, 0, since < 2.2 ? 1 : 0, 1, 0);
		}
		for (const fragment of hit.fragments) for (let dot = 0; dot <= TRAIL_DOTS; dot += 1) {
			const age = since - dot * TRAIL_GAP;
			if (age < 0 || age >= fragment.life) continue;
			const travelled = fragment.range * (1 - Math.exp(-age * .6));
			const angle = fragment.dir + fragment.curl * travelled / hit.unit;
			const fade = 1 - age / fragment.life;
			const radius = fragment.size * fade * (dot === 0 ? 1 : .6 - dot * .07);
			count = putMetaphorShape(out, count, 0, hit.x + Math.cos(angle) * travelled, hit.y + Math.sin(angle) * travelled, radius, radius, 0, 1, .25, 0);
		}
	}
	return count;
};
var PAIR_LIFE = 3.6;
/**
* 刚唱到的字放出一对粒子：朝相反的方向出发、各往相反的一边打转，越走越慢越小。
* 接着 offset 写进实例数据，返回写到第几个。
*/
var writeMetaphorPairs = (glyphs, time, out, offset) => {
	let count = offset;
	for (const glyph of glyphs) {
		const age = time - glyph.t0;
		if (age < 0 || age >= PAIR_LIFE) continue;
		const life = age / PAIR_LIFE;
		const travelled = glyph.size * (.4 + 1.5 * (1 - Math.exp(-age * .7)));
		const radius = glyph.size * (.07 + glyph.seed * .05) * (1 - life * life);
		const curl = .9 + glyph.seed * 1.4;
		const ink = glyph.accent ? 0 : 1;
		const accent = glyph.accent ? 1 : 0;
		for (const side of [1, -1]) {
			const angle = glyph.seed * TAU$1 + (side > 0 ? 0 : Math.PI) + side * curl * travelled / glyph.size;
			count = putMetaphorShape(out, count, 0, glyph.x + Math.cos(angle) * travelled, glyph.y + Math.sin(angle) * travelled, radius, radius, 0, ink, .3, accent);
		}
	}
	return count;
};
//#endregion
//#region src/components/visualizer/metaphor/metaphorBeatFx.ts
/** 离小节第一拍多近才挪过去（秒）。 */
var SNAP_DOWNBEAT = .9;
/** 离普通的一拍多近才挪过去（秒）。 */
var SNAP_BEAT = .3;
/** 两次对撞挪完以后至少隔这么久，不然后一次不挪。 */
var SNAP_APART = .4;
/** 一圈拍上的小环活多久。整体要慢：比一拍长得多，画面上同时有三四圈。 */
var RING_LIFE = 2.2;
/** 强度拉满时最多按几倍算。 */
var STRENGTH_MAX = 2;
/** 第一个时刻不早于 time 的拍在第几个。 */
var firstAtOrAfter = (events, time) => {
	let low = 0;
	let high = events.length;
	while (low < high) {
		const mid = low + high >> 1;
		if (events[mid].t < time) low = mid + 1;
		else high = mid;
	}
	return low;
};
/** time 附近 reach 秒以内最近的一拍（只要 downbeat 时只看小节第一拍），没有就是 null。没有节奏的小节里的拍不算。 */
var nearestBeat = (events, time, reach, downbeat) => {
	let best = null;
	for (let index = firstAtOrAfter(events, time - reach); index < events.length && events[index].t <= time + reach; index += 1) {
		const event = events[index];
		if (event.rhythmic === false || downbeat && event.kind !== "downbeat") continue;
		if (best === null || Math.abs(event.t - time) < Math.abs(best - time)) best = event.t;
	}
	return best;
};
/**
* 把一个 cue 的对撞挪到拍上，返回新的一组（挪不动的原样）。earliest 是最早能撞的时刻（cue 开始的时刻：不挪到上一句里去）。
* 时间都是歌里的秒：循环的 cue（时间会折回去）不要调这个。
*/
var snapMetaphorCollisions = (collisions, events, earliest = Number.NEGATIVE_INFINITY) => {
	if (events.length === 0) return [...collisions];
	const taken = [];
	return collisions.map((hit) => {
		const free = (time) => time !== null && time >= earliest && taken.every((other) => Math.abs(other - time) >= SNAP_APART);
		const bar = nearestBeat(events, hit.time, SNAP_DOWNBEAT, true);
		const beat = nearestBeat(events, hit.time, SNAP_BEAT, false);
		const time = free(bar) ? bar : free(beat) ? beat : hit.time;
		taken.push(time);
		return time === hit.time ? hit : {
			...hit,
			time
		};
	});
};
/**
* 接着 offset 把拍上的小环在 time 这一刻的样子写进实例数据，返回写到第几个。
* time 是歌里的秒；shift 是 cue 里的时间减去歌里的秒（循环的 cue 不是 0）；strength 是这个效果的强度（0..2，1 是调好的样子）。
*/
var writeMetaphorBeatRings = (collisions, events, time, shift, strength, trackScale, out, offset) => {
	let count = offset;
	if (collisions.length === 0 || strength <= 0) return count;
	const scale = Math.min(STRENGTH_MAX, strength);
	for (let index = firstAtOrAfter(events, time - RING_LIFE); index < events.length && events[index].t <= time; index += 1) {
		const event = events[index];
		const gain = resolveBeatFxAccentGain(event, trackScale);
		if (gain <= 0) continue;
		const at = event.t + shift;
		let site = null;
		for (const hit of collisions) {
			const since = at - hit.time;
			if (since < -2.6 || since >= 6.5) continue;
			if (!site || Math.abs(since) < Math.abs(at - site.time)) site = hit;
		}
		if (!site || Math.abs(at - site.time) < .05) continue;
		const age = time - event.t;
		const fade = 1 - age / RING_LIFE;
		const reach = (event.kind === "downbeat" ? 1.5 : 1) * (.5 + .9 * gain) * scale;
		const radius = site.unit * (.16 + reach * (1 - Math.exp(-age * 1.1)));
		count = putMetaphorShape(out, count, 1, site.x, site.y, radius, radius, 0, age < .25 ? 1 : 0, fade, 0);
	}
	return count;
};
//#endregion
//#region src/components/visualizer/metaphor/metaphorProgram.ts
/** 歌词出现得比开唱早这么多：先是一层网点的影子。 */
var METAPHOR_PREROLL = .6;
/** 句间空这么久才插一段间奏。 */
var INTERLUDE_MIN = 2.4;
var MIN_SHOT = .6;
var MIN_CUE = .15;
var LOOP_SECONDS = 48;
/** 长的间奏（纯音乐整首都是）切成一段一段，每段是自己的一个 cue：换一版线稿、版面和对撞，不然同一张图要看到底。 */
var INTERLUDE_SEGMENT = 24;
/** 比这还长的间奏才切。 */
var INTERLUDE_SPLIT = 36;
/** 没有尽头的间奏（纯音乐、最后一句以后）切到这么远，再往后是一个循环的 cue。 */
var INTERLUDE_HORIZON = 720;
var INTENSITY_PACE = {
	calm: .75,
	normal: 1,
	chaotic: 1.3
};
/** 两句开唱隔得比这还近（对唱、和声同时进）：只排先来的那句，后一句没有自己的画面。 */
var SAME_ONSET = .3;
var SCREEN_ANGLES = [
	.26,
	.52,
	.79,
	1.31
];
var CJK = /[぀-ヿ㐀-鿿가-힯ｦ-ﾟ]/u;
var pick = (rng, weights, avoid) => {
	const entries = Object.entries(weights).filter(([key, weight]) => weight > 0 && key !== avoid);
	const pool = entries.length > 0 ? entries : Object.entries(weights);
	const total = pool.reduce((sum, [, weight]) => sum + weight, 0);
	let roll = rng() * total;
	for (const [key, weight] of pool) {
		roll -= weight;
		if (roll <= 0) return key;
	}
	return pool[pool.length - 1][0];
};
var FIRST_SHOT = {
	wide: 3,
	close: 2,
	dutch: 1.5,
	void: .8,
	follow: 1.5
};
var MIDDLE_SHOT = {
	close: 3,
	follow: 2,
	macro: 2,
	dutch: 1.5,
	wide: 1,
	void: .6
};
var INTERLUDE_SHOT = {
	void: 3,
	macro: 2,
	pullback: 1.5,
	wide: 1.5,
	dutch: 1
};
var span$1 = (rng, min, max) => min + rng() * (max - min);
var sign = (rng) => rng() < .5 ? -1 : 1;
/** 一个镜头的角度和偏移：每种机位自己的范围。 */
var shotPose = (kind, rng) => {
	switch (kind) {
		case "wide": return {
			roll: span$1(rng, -.05, .05),
			offsetX: 0,
			offsetY: 0
		};
		case "close": return {
			roll: span$1(rng, -.07, .07),
			offsetX: span$1(rng, -.08, .08),
			offsetY: span$1(rng, -.05, .05)
		};
		case "follow": return {
			roll: span$1(rng, -.03, .03),
			offsetX: 0,
			offsetY: 0
		};
		case "macro": return {
			roll: sign(rng) * span$1(rng, .25, .6),
			offsetX: span$1(rng, -.12, .12),
			offsetY: span$1(rng, -.12, .12)
		};
		case "dutch": return {
			roll: sign(rng) * span$1(rng, .2, .4),
			offsetX: span$1(rng, -.1, .1),
			offsetY: 0
		};
		case "void": return {
			roll: span$1(rng, -.04, .04),
			offsetX: sign(rng) * span$1(rng, .18, .3),
			offsetY: sign(rng) * span$1(rng, .1, .22)
		};
		case "pullback": return {
			roll: span$1(rng, -.1, .1),
			offsetX: 0,
			offsetY: 0
		};
		case "pushin": return {
			roll: span$1(rng, -.12, .12),
			offsetX: 0,
			offsetY: 0
		};
	}
};
var makeShot = (context, start, end, kind) => {
	const { rng } = context;
	const chance = context.negative ? context.chorus ? .34 : .2 : 0;
	const roll = rng();
	const invert = context.inverted < 2 && roll < chance;
	context.inverted = invert ? context.inverted + 1 : 0;
	context.lastKind = kind;
	let angle = SCREEN_ANGLES[Math.floor(rng() * SCREEN_ANGLES.length)];
	if (angle === context.lastAngle) angle = SCREEN_ANGLES[(SCREEN_ANGLES.indexOf(angle) + 1) % SCREEN_ANGLES.length];
	context.lastAngle = angle;
	return {
		start,
		end,
		kind,
		...shotPose(kind, rng),
		invert,
		screenAngle: angle,
		seed: rng()
	};
};
/** 切点：先按节奏均分，再吸到最近的词开唱时刻上。 */
var planCuts = (start, end, count, onsets) => {
	const cuts = [];
	const spacing = (end - start) / count;
	for (let index = 1; index < count; index += 1) {
		const ideal = start + spacing * index;
		const near = onsets.reduce((best, onset) => Math.abs(onset - ideal) < Math.abs(best - ideal) ? onset : best, Number.POSITIVE_INFINITY);
		const at = Math.abs(near - ideal) <= spacing * .4 ? near : ideal;
		if (at - (cuts.length > 0 ? cuts[cuts.length - 1] : start) >= MIN_SHOT && end - at >= MIN_SHOT) cuts.push(at);
	}
	return cuts;
};
var lineShots = (context, cue, line, pace) => {
	const duration = cue.end - cue.start;
	const count = Math.max(1, Math.min(7, Math.round(duration * pace * (context.chorus ? 1.25 : 1) / 2.6)));
	const onsets = line.words.map((word) => word.startTime).filter((time) => time > cue.start + MIN_SHOT && time < cue.end - MIN_SHOT);
	const edges = [
		cue.start,
		...planCuts(cue.start, cue.end, count, onsets),
		cue.end
	];
	return edges.slice(0, -1).map((start, index) => {
		const end = edges[index + 1];
		const last = index === edges.length - 2;
		let weights = index === 0 ? FIRST_SHOT : MIDDLE_SHOT;
		if (index === 0 && cue.transition === "smash") return makeShot(context, start, end, "pushin");
		if (last && index > 0 && end - start >= 1.4) weights = {
			...weights,
			pullback: 5
		};
		if (context.chorus) weights = {
			...weights,
			macro: (weights.macro ?? 0) + 1.5,
			dutch: (weights.dutch ?? 0) + 1
		};
		return makeShot(context, start, end, pick(context.rng, weights, context.lastKind));
	});
};
var interludeShots = (context, start, end, pace) => {
	const shots = [];
	let at = start;
	while (end - at > .01) {
		const length = span$1(context.rng, 4.5, 8) / pace;
		const next = end - (at + length) < 2.5 ? end : at + length;
		shots.push(makeShot(context, at, next, pick(context.rng, INTERLUDE_SHOT, context.lastKind)));
		at = next;
	}
	return shots;
};
var pickComposition = (rng, text, previous) => {
	const chars = Array.from(text.replace(/\s+/gu, ""));
	const cjk = chars.filter((char) => CJK.test(char)).length / Math.max(1, chars.length);
	const words = cjk > .5 ? chars.length / 2 : text.trim().split(/\s+/u).length;
	return pick(rng, {
		block: 2,
		justify: words >= 3 ? 3 : 0,
		stair: chars.length >= 6 ? 2 : 0,
		hero: words >= 2 ? 2.5 : 0,
		column: cjk > .7 && chars.length >= 2 && chars.length <= 16 ? 2 : 0,
		scatter: words >= 3 ? 1.5 : 0
	}, previous);
};
var pickTransition = (rng, enabled, intoChorus) => {
	if (!enabled) return "cut";
	return intoChorus ? pick(rng, {
		flood: 3,
		smash: 3,
		cut: 1.5
	}) : pick(rng, {
		cut: 5.5,
		flood: 1.5,
		smash: 1.2
	});
};
/** 按开唱时间排（同时的保持原来的先后），去掉和前一句（留下的那句）几乎同时开唱的、只有标点的。 */
var sungLines = (lines) => {
	const kept = [];
	lines.map((line, lineIndex) => ({
		line,
		lineIndex
	})).filter(({ line }) => /[\p{L}\p{N}]/u.test(line.fullText) && Number.isFinite(line.startTime)).sort((a, b) => a.line.startTime - b.line.startTime || a.lineIndex - b.lineIndex).forEach((entry) => {
		const previous = kept.at(-1);
		if (!previous || entry.line.startTime - previous.line.startTime >= SAME_ONSET) kept.push(entry);
	});
	return kept;
};
/**
* 整首编成分镜表。lines 为空（纯音乐、还没歌词）时整首是一段一段的间奏，曲名在第一段上。
* 构图、转场、间奏的切点、镜头各用自己的一串随机数：改切换快慢、开关反相或转场时，只有那一样跟着变，
* 各句的构图（屏上正在唱的那句的排法）不动。
*/
var compileMetaphorProgram = (lines, options) => {
	const rng = createVisualizerRng(`metaphor:${options.seed}`);
	const composeRng = createVisualizerRng(`metaphor:${options.seed}:compose`);
	const transitionRng = createVisualizerRng(`metaphor:${options.seed}:transition`);
	const splitRng = createVisualizerRng(`metaphor:${options.seed}:split`);
	const pace = options.cutPace * (INTENSITY_PACE[options.intensity] ?? 1);
	const context = {
		rng,
		negative: options.negative,
		chorus: false,
		inverted: 0,
		lastKind: null,
		lastAngle: -1
	};
	const cues = [];
	const title = options.title?.trim() ?? "";
	const pushInterludeCue = (start, end, text, loop = 0) => {
		context.chorus = false;
		const shotsEnd = loop > 0 ? start + loop : end;
		cues.push({
			lineIndex: -1,
			start,
			end,
			singStart: start,
			singEnd: end,
			composition: "block",
			shots: interludeShots(context, start, shotsEnd, pace),
			transition: cues.length === 0 ? "cut" : pickTransition(transitionRng, options.transitions, false),
			chorus: false,
			text,
			loop
		});
	};
	const pushInterlude = (start, end, text) => {
		const endless = !Number.isFinite(end);
		const stop = endless ? start + INTERLUDE_HORIZON : end;
		const length = stop - start;
		const count = length > INTERLUDE_SPLIT ? Math.round(length / INTERLUDE_SEGMENT) : 1;
		let from = start;
		for (let index = 1; index <= count; index += 1) {
			const to = index === count ? stop : start + length * index / count + (splitRng() - .5) * 6;
			pushInterludeCue(from, to, index === 1 ? text : "");
			from = to;
		}
		if (endless) pushInterludeCue(stop, Number.POSITIVE_INFINITY, "", LOOP_SECONDS);
	};
	const sung = sungLines(lines);
	if (sung.length === 0) {
		pushInterlude(0, Number.POSITIVE_INFINITY, title);
		return { cues };
	}
	let cursor = 0;
	let composition = null;
	sung.forEach(({ line, lineIndex }, order) => {
		const begin = Math.max(cursor, line.startTime - METAPHOR_PREROLL);
		if (begin - cursor >= INTERLUDE_MIN || order === 0 && begin - cursor >= 1.2) {
			pushInterlude(cursor, begin, order === 0 ? title : "");
			cursor = begin;
		}
		const start = cursor;
		const next = sung.at(order + 1)?.line;
		const singEnd = Number.isFinite(line.endTime) ? Math.max(line.endTime, line.startTime + .2) : line.startTime + .2;
		const hold = singEnd + 2;
		const nextBegin = next ? next.startTime - METAPHOR_PREROLL : Number.POSITIVE_INFINITY;
		const end = nextBegin - hold >= INTERLUDE_MIN ? hold : Math.max(nextBegin, start);
		if (end - start < MIN_CUE) return;
		const chorus = Boolean(line.isChorus);
		const transition = cues.length === 0 ? "cut" : pickTransition(transitionRng, options.transitions, chorus && !context.chorus);
		context.chorus = chorus;
		composition = pickComposition(composeRng, line.fullText, composition);
		const cue = {
			lineIndex,
			start,
			end,
			singStart: line.startTime,
			singEnd,
			composition,
			shots: [],
			transition,
			chorus,
			text: "",
			loop: 0
		};
		cue.shots = lineShots(context, cue, line, pace);
		cues.push(cue);
		cursor = end;
	});
	pushInterlude(cursor, Number.POSITIVE_INFINITY, "");
	return { cues };
};
/** time 落在哪个 cue 上（二分）；第一个 cue 之前算第一个。 */
var findMetaphorCue = (program, time) => {
	const { cues } = program;
	let low = 0;
	let high = cues.length - 1;
	while (low < high) {
		const middle = low + high + 1 >> 1;
		if (cues[middle].start <= time) low = middle;
		else high = middle - 1;
	}
	return low;
};
/** cue 里的时间：循环的 cue 折回它的循环长度里。 */
var resolveMetaphorCueTime = (cue, time) => cue.loop > 0 ? cue.start + ((time - cue.start) % cue.loop + cue.loop) % cue.loop : time;
/** cueTime 落在 cue 的哪个镜头上。 */
var findMetaphorShot = (cue, cueTime) => {
	const { shots } = cue;
	for (let index = shots.length - 1; index > 0; index -= 1) if (shots[index].start <= cueTime) return shots[index];
	return shots[0];
};
/** 间奏没有字：留给融球的舞台。 */
var METAPHOR_EMPTY_STAGE = {
	x0: -4.5,
	y0: -2.6,
	x1: 4.5,
	y1: 2.6
};
var clamp01 = (value) => Math.min(1, Math.max(0, value));
var lerp = (from, to, amount) => from + (to - from) * amount;
var easeOutCubic = (u) => 1 - (1 - u) ** 3;
var rectFocus = (rect) => ({
	x: (rect.x0 + rect.x1) / 2,
	y: (rect.y0 + rect.y1) / 2,
	width: Math.max(1.6, rect.x1 - rect.x0),
	height: Math.max(1.2, rect.y1 - rect.y0)
});
/** time 这一刻正在唱（或刚唱过）的词；还没开唱是第一个。 */
var wordIndexAt = (layout, time) => {
	let found = 0;
	let latest = Number.NEGATIVE_INFINITY;
	layout.words.forEach((word, index) => {
		if (word.t0 <= time && word.t0 >= latest) {
			latest = word.t0;
			found = index;
		}
	});
	return found;
};
/** 没有字时（间奏）：舞台里按镜头的随机数挑的一小块。 */
var emptyFocus = (bounds, seed) => {
	const width = bounds.x1 - bounds.x0;
	const height = bounds.y1 - bounds.y0;
	return {
		x: bounds.x0 + width * (.2 + .6 * seed),
		y: bounds.y0 + height * (.2 + .6 * (seed * 7.31 % 1)),
		width: width * .3,
		height: height * .3
	};
};
/** 正在唱的词：换词时直接跳过去，不滑。 */
var wordFocus = (layout, time, seed) => layout.words.length === 0 ? emptyFocus(layout.bounds, seed) : rectFocus(layout.words[wordIndexAt(layout, time)]);
/** time 这一刻正在唱（或刚唱过）的字；还没开唱是第一个。 */
var glyphAt = (layout, time) => {
	let found = layout.glyphs[0];
	for (const glyph of layout.glyphs) if (glyph.t0 <= time && glyph.t0 >= found.t0) found = glyph;
	return found;
};
var glyphFocus = (layout, time, seed) => {
	if (layout.glyphs.length === 0) return emptyFocus(layout.bounds, seed);
	const found = glyphAt(layout, time);
	return {
		x: found.x,
		y: found.y,
		width: found.size * .9,
		height: found.size * .9
	};
};
/** 大特写对准的字所在的那个词（镜头开头那一刻的字）；没有字是 -1。 */
var macroWord = (layout, shot) => layout.glyphs.length === 0 ? -1 : glyphAt(layout, shot.start).word;
/**
* 大特写对准的那个词唱完、后面的词开唱以后，正在唱的词（还没到是 -1）：大特写的画面只装得下约一个字，
* 后面的词改用特写的取景一个词一个词地跳，不然它们都在画外唱。
*/
var macroFollowWord = (layout, shot, time) => {
	const anchor = macroWord(layout, shot);
	if (anchor < 0) return -1;
	const current = wordIndexAt(layout, time);
	return current !== anchor && layout.words[current].t0 > layout.words[anchor].t0 ? current : -1;
};
var fitDistance = (focus, margin, aspect) => Math.max(focus.height / 2, focus.width / (2 * Math.max(.2, aspect))) * margin / Math.tan(30 * Math.PI / 360);
/**
* 一个镜头分几档跳切时，time 这一刻跳到了第几档（0..steps）。跳的时刻取镜头里词开唱的时刻（卡在词上）；
* 镜头里的词不够就按时间均分。
*/
var stepAt = (shot, layout, time, steps) => {
	const onsets = [...new Set(layout.words.map((word) => word.t0))].filter((onset) => onset > shot.start + .3 && onset < shot.end - .3).sort((a, b) => a - b);
	const times = [];
	if (onsets.length >= steps) for (let index = 0; index < steps; index += 1) times.push(onsets[Math.floor(index * onsets.length / steps)]);
	else for (let index = 1; index <= steps; index += 1) times.push(shot.start + (shot.end - shot.start) * index / (steps + 1));
	return times.filter((at) => at <= time).length;
};
/** 极慢的漂：十几秒才晃一个来回。 */
var wobble = (time, phase) => Math.sin(time * .23 + phase) * .6 + Math.sin(time * .37 + phase * 2.3) * .4;
/** 全景里整句占画面的几分之一的倒数：字尽量大，四周只留一圈边。 */
var WIDE_MARGIN$1 = 1.1;
var PULLBACK_STEPS = 3;
var PUSHIN_STEPS = 3;
/** 大特写只框住一个字的一部分（比 1 小）。 */
var MACRO_MARGIN = .8;
var CLOSE_MARGIN = 1.3;
/** 大特写换成特写跟词以后，斜度留几成（大特写斜 0.25～0.6，特写在 0.07 以内）。 */
var MACRO_FOLLOW_ROLL = .12;
/** 冲镜的三档隔这么久跳一格。 */
var PUSHIN_BEAT = .16;
/** 一个镜头按分镜在 time 这一刻的机位（还没管正在唱的字在不在画里）。 */
var plannedPose = ({ shot, layout, time, aspect, motion }) => {
	const u = clamp01((time - shot.start) / Math.max(.001, shot.end - shot.start));
	const creep = 1 - .035 * motion * u;
	const whole = rectFocus(layout.bounds);
	let focus = whole;
	let distance;
	let { roll } = shot;
	switch (shot.kind) {
		case "wide":
			distance = fitDistance(whole, WIDE_MARGIN$1, aspect) * creep;
			break;
		case "close":
			focus = wordFocus(layout, shot.start, shot.seed);
			distance = fitDistance(focus, CLOSE_MARGIN, aspect) * creep;
			break;
		case "follow":
			focus = wordFocus(layout, time, shot.seed);
			distance = fitDistance(focus, 1.45, aspect);
			break;
		case "macro": {
			const following = macroFollowWord(layout, shot, time);
			if (following >= 0) {
				focus = rectFocus(layout.words[following]);
				distance = fitDistance(focus, CLOSE_MARGIN, aspect) * creep;
				roll *= MACRO_FOLLOW_ROLL;
				break;
			}
			focus = glyphFocus(layout, shot.start, shot.seed);
			distance = fitDistance(focus, MACRO_MARGIN, aspect) * creep;
			roll += .03 * motion * (u - .5);
			break;
		}
		case "dutch":
			distance = fitDistance(whole, 1.1, aspect) * creep;
			break;
		case "void":
			distance = fitDistance(whole, 1.85, aspect) * (2 - creep);
			break;
		case "pullback": {
			const near = wordFocus(layout, shot.start, shot.seed);
			const out = stepAt(shot, layout, time, PULLBACK_STEPS) / PULLBACK_STEPS;
			focus = {
				x: lerp(near.x, whole.x, out),
				y: lerp(near.y, whole.y, out),
				width: whole.width,
				height: whole.height
			};
			distance = lerp(fitDistance(near, 1.15, aspect), fitDistance(whole, 1.4, aspect), out);
			break;
		}
		case "pushin": {
			const near = wordFocus(layout, shot.start, shot.seed);
			const into = Math.min(PUSHIN_STEPS, Math.floor(Math.max(0, time - shot.start) / PUSHIN_BEAT)) / PUSHIN_STEPS;
			focus = {
				x: lerp(whole.x, near.x, into),
				y: lerp(whole.y, near.y, into),
				width: near.width,
				height: near.height
			};
			distance = lerp(fitDistance(whole, 3.2, aspect), fitDistance(near, 1.3, aspect), into) * creep;
			break;
		}
	}
	const visible = 2 * distance * Math.tan(30 * Math.PI / 360);
	const phase = shot.seed * 40;
	const drift = .008 * motion * visible;
	return {
		x: focus.x - shot.offsetX * visible + wobble(time, phase) * drift,
		y: focus.y - shot.offsetY * visible + wobble(time, phase + 11) * drift,
		distance,
		roll: roll + wobble(time, phase + 23) * .004 * motion,
		fov: 30
	};
};
/** 正在唱的字跑出这一圈（视口半宽半高的几成）就切；切过去把它摆进更里面的一圈，机位蠕动一阵也不会马上又出去。 */
var KEEP_OUT = .97;
var KEEP_IN = .9;
/** 算出来要挪的比这还小（画面短边的几成）就不切：这么小的硬切看着像画面抖了一下，字也只差一点点。 */
var MIN_SHIFT = .06;
/** 这几种镜头切过去时连同后面紧接着要唱、还装得下的词一起摆进画里，不然一个词一切。 */
var LOOK_AHEAD = /* @__PURE__ */ new Set(["close", "pushin"]);
/** 没有唱的时长（逐句歌词的字、曲名卡）的字，开唱后这么久内仍算在唱。 */
var MIN_SUNG = .3;
/** at 这一刻正在唱的那个（和 wordIndexAt 一样取最近开唱的）；已经唱完或还没开唱是 null。 */
var sungUnitAt = (units, at) => {
	let found = null;
	for (const unit of units) if (unit.t0 <= at && (!found || unit.t0 >= found.t0)) found = unit;
	return found && at < Math.max(found.t1, found.t0 + MIN_SUNG) ? found : null;
};
/** 视口的半宽半高（乘上 inner），和 rect 在画面坐标（转过滚转）里的范围。 */
var frame = (pose, rect, aspect, inner) => {
	const halfHeight = pose.distance * Math.tan(pose.fov * Math.PI / 360);
	const half = [halfHeight * aspect * inner, halfHeight * inner];
	const cos = Math.cos(pose.roll);
	const sin = Math.sin(pose.roll);
	const low = [Infinity, Infinity];
	const high = [-Infinity, -Infinity];
	for (const x of [rect.x0, rect.x1]) for (const y of [rect.y0, rect.y1]) {
		const dx = x - pose.x;
		const dy = y - pose.y;
		const along = [dx * cos + dy * sin, -dx * sin + dy * cos];
		for (const axis of [0, 1]) {
			low[axis] = Math.min(low[axis], along[axis]);
			high[axis] = Math.max(high[axis], along[axis]);
		}
	}
	return {
		half,
		low,
		high
	};
};
/** rect 整个（不论摆在哪）装不装得进视口的 inner 那一圈。 */
var fitsWithin = (pose, rect, aspect, inner) => {
	const { half, low, high } = frame(pose, rect, aspect, inner);
	return high[0] - low[0] <= 2 * half[0] && high[1] - low[1] <= 2 * half[1];
};
/**
* 切过去时要摆进画里的范围：正在唱的词，特写和冲镜再连同紧接着要唱（按开唱先后）、在这一段的机位里还装得下的几个词。
* 只摆当前这个词的话它总落在画边上，下一个词一开唱就又出去。
*/
var placeTarget = (shot, order, unit, poses, aspect) => {
	if (!LOOK_AHEAD.has(shot.kind)) return unit;
	let target = unit;
	for (let index = order.indexOf(unit) + 1; index < order.length; index += 1) {
		const next = order[index];
		const grown = {
			x0: Math.min(target.x0, next.x0),
			y0: Math.min(target.y0, next.y0),
			x1: Math.max(target.x1, next.x1),
			y1: Math.max(target.y1, next.y1)
		};
		if (!poses.every((pose) => fitsWithin(pose, grown, aspect, KEEP_IN))) break;
		target = grown;
	}
	return target;
};
/**
* 机位要挪多少（画面坐标，转过滚转的）才能把 unit 摆进视口的 inner 那一圈；本来就在里面是 0。
* 比整个视口还大的一边（竖屏特写里的长词）只要求它的中心落在中间一半里。
*/
var fitShift = (pose, unit, aspect, inner, out) => {
	const { half, low, high } = frame(pose, unit, aspect, inner);
	const shift = [0, 0];
	for (const axis of [0, 1]) {
		const size = high[axis] - low[axis];
		if (size > 2 * (half[axis] / inner)) {
			const room = half[axis] * .5;
			const center = (low[axis] + high[axis]) / 2;
			shift[axis] = center > room ? center - room : center < -room ? center + room : 0;
		} else {
			const limit = Math.max(half[axis], size / 2);
			shift[axis] = high[axis] > limit ? high[axis] - limit : low[axis] < -limit ? low[axis] + limit : 0;
		}
	}
	out.x = shift[0];
	out.y = shift[1];
	return out;
};
/** 机位这一刻会变的时刻（升序，第一个是镜头开头）：词开唱、拉远跳档、冲镜落定。在这些时刻上检查正在唱的在不在画里。 */
var checkpoints = (shot, units) => {
	const times = units.map((unit) => unit.t0);
	if (shot.kind === "pullback") for (let step = 1; step <= PULLBACK_STEPS; step += 1) times.push(shot.start + (shot.end - shot.start) * step / 4);
	if (shot.kind === "pushin") times.push(shot.start + PUSHIN_STEPS * PUSHIN_BEAT);
	const after = [...new Set(times)].filter((at) => at > shot.start).sort((a, b) => a - b);
	return [shot.start, ...after];
};
var tracks = /* @__PURE__ */ new WeakMap();
var trackFor = (input) => {
	const { shot, layout, time, aspect, motion } = input;
	const track = tracks.get(layout);
	if (track && track.shot === shot && track.aspect === aspect && track.motion === motion && time >= (track.next > 0 ? track.times[track.next - 1] : shot.start)) return track;
	const units = layout.words;
	const anchor = shot.kind === "macro" ? macroWord(layout, shot) : -1;
	const fresh = {
		shot,
		aspect,
		motion,
		units,
		skip: anchor >= 0 ? units[anchor] : null,
		order: [...units].sort((a, b) => a.t0 - b.t0),
		times: checkpoints(shot, units),
		next: 0,
		still: null,
		shiftX: 0,
		shiftY: 0
	};
	tracks.set(layout, fresh);
	return fresh;
};
var shiftPose = (pose, shiftX, shiftY) => {
	if (shiftX === 0 && shiftY === 0) return pose;
	const cos = Math.cos(pose.roll);
	const sin = Math.sin(pose.roll);
	return {
		...pose,
		x: pose.x + shiftX * cos - shiftY * sin,
		y: pose.y + shiftX * sin + shiftY * cos
	};
};
var outside = (pose, unit, aspect, out) => {
	fitShift(pose, unit, aspect, KEEP_OUT, out);
	return out.x !== 0 || out.y !== 0;
};
var need = {
	x: 0,
	y: 0
};
/** 处理一个检查点：分镜自己跳了就清掉偏移；正在唱的在这一刻或到下一个检查点（或它唱完）之前会出画，就切。 */
var advance = (track, input) => {
	const { shot, aspect } = input;
	const at = track.times[track.next];
	track.next += 1;
	const still = plannedPose({
		...input,
		time: at,
		motion: 0
	});
	const previous = track.still;
	track.still = still;
	if (previous && (still.x !== previous.x || still.y !== previous.y || still.distance !== previous.distance)) {
		track.shiftX = 0;
		track.shiftY = 0;
	}
	const unit = sungUnitAt(track.units, at);
	if (!unit || unit === track.skip) return;
	const planned = plannedPose({
		...input,
		time: at
	});
	const until = Math.min(track.times[track.next] ?? shot.end, Math.max(unit.t1, unit.t0 + MIN_SUNG), shot.end) - .001;
	const later = until > at ? plannedPose({
		...input,
		time: until
	}) : planned;
	if (!outside(shiftPose(planned, track.shiftX, track.shiftY), unit, aspect, need) && !outside(shiftPose(later, track.shiftX, track.shiftY), unit, aspect, need)) return;
	fitShift(planned, placeTarget(shot, track.order, unit, [planned, later], aspect), aspect, KEEP_IN, need);
	if (outside(shiftPose(later, need.x, need.y), unit, aspect, {
		x: 0,
		y: 0
	})) fitShift(later, unit, aspect, KEEP_IN, need);
	const visible = 2 * planned.distance * Math.tan(planned.fov * Math.PI / 360) * Math.min(1, aspect);
	if (Math.hypot(need.x - track.shiftX, need.y - track.shiftY) < MIN_SHIFT * visible) return;
	track.shiftX = need.x;
	track.shiftY = need.y;
};
/**
* 一个镜头在 time 这一刻的机位：按分镜的机位，只在正在唱的词跑出画面时硬切过去——
* 机位平移到刚好把它摆进画里，远近和滚转不动，之后一直这么偏着，直到下一个出画的再切，或者分镜自己跳档。
* 只在开唱、跳档的时刻上判断，偏多少完全由时间决定，拖进度也一样。
*/
var resolveMetaphorPose = (input) => {
	const pose = plannedPose(input);
	const { shot, layout, time } = input;
	if (time < shot.start || layout.words.length === 0 && layout.glyphs.length === 0) return pose;
	const track = trackFor(input);
	while (track.next < track.times.length && track.times[track.next] <= time) advance(track, input);
	return shiftPose(pose, track.shiftX, track.shiftY);
};
/** 静态模式：每句一个锁死的全景。 */
var resolveMetaphorStillPose = (layout, aspect) => {
	const whole = rectFocus(layout.bounds);
	return {
		x: whole.x,
		y: whole.y,
		distance: fitDistance(whole, WIDE_MARGIN$1, aspect),
		roll: 0,
		fov: 30
	};
};
var FLOOD_IN = .7;
var FLOOD_OUT = .9;
/** 转场在 time 这一刻的量：进当前 cue 的那一半，和出到下一个 cue 的那一半。 */
var resolveMetaphorTransitionFx = (program, cueIndex, time, out) => {
	out.flood = 0;
	const cue = program.cues[cueIndex];
	const since = time - cue.start;
	if (since >= 0 && cue.transition === "flood" && since < FLOOD_OUT) out.flood = 1.15 * (1 - easeOutCubic(since / FLOOD_OUT));
	if (cueIndex + 1 < program.cues.length) {
		const next = program.cues[cueIndex + 1];
		const until = next.start - time;
		if (next.transition === "flood" && until < FLOOD_IN) out.flood = Math.max(out.flood, 1.15 * (1 - until / FLOOD_IN) ** 2);
	}
	return out;
};
/** 一句歌词的影子出现到几成（开唱前的预告）。 */
var resolveMetaphorReveal = (cue, time) => clamp01((time - cue.start) / .5 + (cue.lineIndex < 0 ? 1 : 0));
/** 一句歌词化开到几成：只有唱完后还留着一段尾巴的才化，紧跟下一句的直接硬切。 */
var resolveMetaphorMelt = (cue, time) => {
	if (cue.lineIndex < 0 || cue.end - cue.singEnd < 1.2) return 0;
	const from = Math.max(cue.singEnd + .3, cue.end - 1.5);
	return clamp01((time - from) / Math.max(.05, cue.end - from));
};
//#endregion
//#region src/components/visualizer/metaphor/metaphorFigures.ts
var METAPHOR_FIGURE_KINDS = [
	"orbit",
	"starmap",
	"lattice",
	"cell",
	"molecule",
	"detector",
	"feynman",
	"paths",
	"draft",
	"shower",
	"decay",
	"bubble",
	"spectrum",
	"penguin",
	"box",
	"collider",
	"potential",
	"running",
	"cherenkov"
];
/** 一张图、一层版面各自最多这么多个图形。 */
var FIGURE_LIMIT = 240;
var BACKDROP_LIMIT = 48;
var TAU = Math.PI * 2;
/** 线的半宽（世界单位）。 */
var STROKE = .016;
/** 融球阈值以上的那块是它半轴的多少（metaphorShaders.ts 的融球：k³ × 1.45 过 0.5）。 */
var BLOB_CORE = .55;
/** 弧画在它那一格的多少处（metaphorShaders.ts 的 ARC_AT）。 */
var ARC_AT = .9;
/** 波浪线的振幅是它那一格半高的多少（metaphorShaders.ts 的 WAVE_AMP）。 */
var WAVE_AMP = .75;
/** 一支笔：在一张图自己的坐标里画（图大约占半径 1），落到世界里时平移、缩放、转一个角度。 */
var Pen = class {
	constructor(cx, cy, scale, rot, delay, mix = {
		ink: 1,
		tone: 0,
		accent: 0
	}, heavy = 1) {
		this.cx = cx;
		this.cy = cy;
		this.scale = scale;
		this.rot = rot;
		this.delay = delay;
		this.mix = mix;
		this.heavy = heavy;
		this.shapes = [];
		this.notes = [];
		this.stroke = 0;
		this.cos = Math.cos(rot);
		this.sin = Math.sin(rot);
	}
	at(x, y) {
		return [this.cx + (x * this.cos - y * this.sin) * this.scale, this.cy + (x * this.sin + y * this.cos) * this.scale];
	}
	/** 三笔一组，一组比上一组晚 0.2 秒。 */
	born() {
		const born = this.delay + Math.floor(this.stroke / 3) * .2;
		this.stroke += 1;
		return born;
	}
	line(x0, y0, x1, y1, dashes = 0, weight = 1) {
		const [ax, ay] = this.at(x0, y0);
		const [bx, by] = this.at(x1, y1);
		this.shapes.push(staticMetaphorShape(2, {
			x: (ax + bx) / 2,
			y: (ay + by) / 2,
			sx: Math.hypot(bx - ax, by - ay) / 2,
			sy: STROKE * weight * this.heavy,
			rot: Math.atan2(by - ay, bx - ax),
			param: dashes,
			born: this.born(),
			...this.mix
		}));
	}
	/** 两点之间的波浪线：halfWaves 个半波（两头都落在点上），amp 是振幅。 */
	wave(x0, y0, x1, y1, halfWaves, amp) {
		const [ax, ay] = this.at(x0, y0);
		const [bx, by] = this.at(x1, y1);
		this.shapes.push(staticMetaphorShape(4, {
			x: (ax + bx) / 2,
			y: (ay + by) / 2,
			sx: Math.hypot(bx - ax, by - ay) / 2,
			sy: amp * this.scale / WAVE_AMP + STROKE * 3,
			rot: Math.atan2(by - ay, bx - ax),
			param: halfWaves,
			born: this.born(),
			...this.mix,
			tone: this.mix.tone + (this.heavy > 1 ? .2 : 0)
		}));
	}
	/** 圆弧：圆心、半径、弧的中点方向和半张角（默认整圆）。 */
	arc(x, y, radius, mid = 0, half = Math.PI, weight = 1) {
		const [cx, cy] = this.at(x, y);
		const size = radius * this.scale / ARC_AT;
		this.shapes.push(staticMetaphorShape(3, {
			x: cx,
			y: cy,
			sx: size,
			sy: weight * this.heavy,
			rot: mid + this.rot,
			param: Math.min(1, half / Math.PI),
			born: this.born(),
			...this.mix
		}));
	}
	dot(x, y, radius) {
		const [cx, cy] = this.at(x, y);
		const size = radius * this.scale / BLOB_CORE;
		this.shapes.push(staticMetaphorShape(0, {
			x: cx,
			y: cy,
			sx: size,
			sy: size,
			born: this.born(),
			...this.mix
		}));
	}
	/** 绕着一个点匀速转的点（行星）。 */
	orbiter(x, y, orbit, radius, speed, phase) {
		const [cx, cy] = this.at(x, y);
		const size = radius * this.scale / BLOB_CORE;
		this.shapes.push(staticMetaphorShape(0, {
			x: cx,
			y: cy,
			sx: size,
			sy: size,
			orbit: orbit * this.scale,
			orbitSpeed: speed,
			p1: phase,
			steady: true,
			born: this.born(),
			...this.mix
		}));
	}
	/** 带箭头的线：箭头在线上 at 处，朝终点。 */
	arrow(x0, y0, x1, y1, at = .55) {
		this.line(x0, y0, x1, y1);
		const angle = Math.atan2(y1 - y0, x1 - x0);
		const hx = x0 + (x1 - x0) * at;
		const hy = y0 + (y1 - y0) * at;
		for (const side of [.45, -.45]) this.line(hx, hy, hx - Math.cos(angle + side) * .11, hy - Math.sin(angle + side) * .11);
	}
	note(text, x, y, size, align = 0, rot = 0) {
		const [ax, ay] = this.at(x, y);
		this.notes.push({
			text,
			x: ax,
			y: ay,
			size: size * this.scale,
			rot: rot + this.rot,
			align,
			born: this.born()
		});
	}
};
var span = (rng, min, max) => min + rng() * (max - min);
var choose = (rng, items) => items[Math.min(items.length - 1, Math.floor(rng() * items.length))];
var shuffle = (rng, items) => {
	const list = [...items];
	for (let index = list.length - 1; index > 0; index -= 1) {
		const other = Math.floor(rng() * (index + 1));
		[list[index], list[other]] = [list[other], list[index]];
	}
	return list;
};
/** 行星轨道：太阳、几圈轨道和轨道上慢慢走的行星（外圈走得慢），一条量半长轴的虚线。 */
var drawOrbit = (pen, rng) => {
	const rings = 3 + Math.floor(rng() * 2);
	pen.dot(0, 0, .085);
	for (let index = 0; index < rings; index += 1) {
		const radius = .3 + index * .7 / (rings - 1);
		pen.arc(0, 0, radius);
		pen.orbiter(0, 0, radius, span(rng, .03, .055), (rng() < .85 ? 1 : -1) * .1 / radius ** 1.5, rng() * TAU);
	}
	const angle = span(rng, .2, 1.2);
	pen.line(0, 0, Math.cos(angle), Math.sin(angle), 9);
	pen.arc(0, 0, .16, angle / 2, angle / 2);
	pen.note(choose(rng, [
		"T² ∝ a³",
		"a = 1.52 AU",
		"e = 0.0167",
		"v² = GM/r"
	]), Math.cos(angle) * 1.08, Math.sin(angle) * 1.08, .15);
	pen.arc(span(rng, -.4, .4), span(rng, .9, 1.3), 1.5, -Math.PI / 2, .55);
};
/** 星图：几颗星连成的星座，一颗圈起来标了名，一颗打了十字，一段带刻度的赤经弧。 */
var drawStarmap = (pen, rng) => {
	const stars = [];
	for (let tries = 0; stars.length < 7 && tries < 60; tries += 1) {
		const angle = rng() * TAU;
		const radius = Math.sqrt(rng()) * .85;
		const x = Math.cos(angle) * radius;
		const y = Math.sin(angle) * radius;
		if (stars.every(([sx, sy]) => Math.hypot(sx - x, sy - y) > .32)) stars.push([x, y]);
	}
	stars.sort((a, b) => a[0] - b[0]);
	stars.forEach(([x, y], index) => {
		pen.dot(x, y, span(rng, .03, .07));
		if (index > 0) pen.line(stars[index - 1][0], stars[index - 1][1], x, y);
	});
	const [named, crossed] = [stars[1] ?? stars[0], stars.at(-1) ?? stars[0]];
	pen.arc(named[0], named[1], .14);
	pen.note(choose(rng, [
		"α",
		"β",
		"γ",
		"δ"
	]), named[0] + .18, named[1] + .14, .17);
	for (const [dx, dy] of [
		[1, 0],
		[-1, 0],
		[0, 1],
		[0, -1]
	]) pen.line(crossed[0] + dx * .1, crossed[1] + dy * .1, crossed[0] + dx * .24, crossed[1] + dy * .24);
	const mid = span(rng, .9, 2.2);
	pen.arc(0, 0, 1.08, mid, .5);
	for (let tick = -2; tick <= 2; tick += 1) {
		const angle = mid + tick * .22;
		pen.line(Math.cos(angle) * 1.08, Math.sin(angle) * 1.08, Math.cos(angle) * 1.16, Math.sin(angle) * 1.16);
	}
	pen.note(choose(rng, [
		"δ −05° 23′",
		"RA 05h 35m",
		"z = 0.0073",
		"d = 4.2 ly"
	]), -.95, -1.05, .14);
};
/** 晶格：斜的二维点阵和键，一个描粗的原胞，两条基矢的名字，布拉格条件。 */
var drawLattice = (pen, rng) => {
	const gamma = choose(rng, [
		Math.PI / 3,
		Math.PI / 2,
		1.3
	]);
	const pitch = .46;
	const bx = Math.cos(gamma) * pitch;
	const by = Math.sin(gamma) * pitch;
	const at = (column, row) => [(column - 1.5) * pitch + (row - 1) * bx, (row - 1) * by];
	for (let row = 0; row < 3; row += 1) for (let column = 0; column < 4; column += 1) {
		const [x, y] = at(column, row);
		if (column < 3) pen.line(x, y, ...at(column + 1, row));
		if (row < 2) pen.line(x, y, ...at(column, row + 1));
		pen.dot(x, y, .045);
	}
	const [ox, oy] = at(1, 0);
	pen.line(ox, oy, ...at(2, 0), 0, 2.2);
	pen.line(ox, oy, ...at(1, 1), 0, 2.2);
	pen.note("a", ox + pitch / 2, oy - .14, .16, .5);
	pen.note("b", ox + bx / 2 - .14, oy + by / 2, .16, .5);
	for (let column = 0; column < 3; column += 1) {
		const [x, y] = at(column, 1);
		pen.arc(x + (pitch + bx) / 2, y + by / 2, .05);
	}
	pen.note(choose(rng, [
		"nλ = 2d sinθ",
		"a = 5.43 Å",
		"(1 1 1)",
		"G · R = 2πn"
	]), -.9, -.82, .15);
};
/** 晶胞：斜着看的立方体（后面的棱是虚线），角上的原子，面心或体心。 */
var drawCell = (pen, rng) => {
	const front = [
		[-.72, -.66],
		[.32, -.66],
		[.32, .38],
		[-.72, .38]
	];
	const back = front.map(([x, y]) => [x + .44, y + .32]);
	for (let index = 0; index < 4; index += 1) {
		const next = (index + 1) % 4;
		pen.line(...front[index], ...front[next]);
		pen.line(...back[index], ...back[next], index === 0 || index === 3 ? 7 : 0);
		pen.line(...front[index], ...back[index], index === 0 ? 5 : 0);
		pen.dot(...front[index], .055);
		pen.dot(...back[index], .045);
	}
	const faceCentred = rng() < .5;
	if (faceCentred) {
		for (const face of [front, back]) pen.arc((face[0][0] + face[2][0]) / 2, (face[0][1] + face[2][1]) / 2, .06);
		for (const index of [
			0,
			1,
			2,
			3
		]) {
			const next = (index + 1) % 4;
			pen.arc((front[index][0] + back[next][0]) / 2, (front[index][1] + back[next][1]) / 2, .05);
		}
	} else {
		pen.dot(.02, .02, .075);
		pen.line(...front[0], ...back[2], 9);
	}
	pen.note(faceCentred ? "fcc" : "bcc", -.72, .9, .18);
	pen.note(choose(rng, [
		"a = 3.61 Å",
		"a = 2.87 Å",
		"[1 0 0]",
		"Z = 4"
	]), -.72, -.88, .14);
};
/** 分子：苯环的骨架式（带取代基），或者球棍式的小分子（标着键角）。 */
var drawMolecule = (pen, rng) => {
	if (rng() < .55) {
		const vertex = (index, radius) => [Math.cos(Math.PI / 6 + index * Math.PI / 3) * radius, Math.sin(Math.PI / 6 + index * Math.PI / 3) * radius];
		for (let index = 0; index < 6; index += 1) {
			pen.line(...vertex(index, .5), ...vertex(index + 1, .5));
			if (index % 2 === 0) {
				const [ax, ay] = vertex(index, .39);
				const [bx, by] = vertex(index + 1, .39);
				pen.line(ax + (bx - ax) * .12, ay + (by - ay) * .12, bx + (ax - bx) * .12, by + (ay - by) * .12);
			}
		}
		const groups = shuffle(rng, [
			"OH",
			"NH₂",
			"CH₃",
			"Cl",
			"COOH"
		]);
		shuffle(rng, [
			0,
			1,
			2,
			3,
			4,
			5
		]).slice(0, 1 + Math.floor(rng() * 2)).forEach((index, order) => {
			const [x, y] = vertex(index, .5);
			const [ex, ey] = vertex(index, .86);
			pen.line(x, y, ex, ey);
			pen.note(groups[order], ...vertex(index, 1.02), .16, .5);
		});
		pen.note(choose(rng, [
			"C₆H₆",
			"sp²",
			"π",
			"1.39 Å"
		]), 0, -1.05, .15, .5);
		return;
	}
	const [arms, angle, formula] = choose(rng, [
		[
			2,
			104.5,
			"H₂O"
		],
		[
			3,
			120,
			"BF₃"
		],
		[
			4,
			109.5,
			"CH₄"
		],
		[
			2,
			180,
			"CO₂"
		]
	]);
	const spread = arms === 2 ? angle * Math.PI / 180 : TAU / arms;
	const start = Math.PI / 2 - (arms === 2 ? spread / 2 : 0);
	pen.dot(0, 0, .13);
	for (let index = 0; index < arms; index += 1) {
		const direction = start + index * spread;
		pen.line(Math.cos(direction) * .14, Math.sin(direction) * .14, Math.cos(direction) * .62, Math.sin(direction) * .62, 0, 1.6);
		pen.dot(Math.cos(direction) * .7, Math.sin(direction) * .7, .08);
	}
	if (angle < 180) {
		pen.arc(0, 0, .3, start + spread / 2, spread / 2);
		pen.note(`${angle}°`, Math.cos(start + spread / 2) * .42, Math.sin(start + spread / 2) * .42, .13, .5);
	}
	pen.note(formula, 0, -.95, .18, .5);
};
/** 探测器的截面：几层探测器，从对撞点出来、在磁场里弯的径迹，外面一圈量能器的能量柱。 */
var drawDetector = (pen, rng) => {
	pen.arc(0, 0, .32);
	pen.arc(0, 0, .62);
	pen.arc(0, 0, 1, 0, Math.PI, 1.6);
	pen.dot(0, 0, .035);
	for (let track = 5 + Math.floor(rng() * 4); track > 0; track -= 1) {
		const bend = span(rng, .55, 2.4);
		const direction = rng() * TAU;
		const side = rng() < .5 ? 1 : -1;
		const reach = rng() < .3 ? .62 : 1;
		const centre = direction + side * Math.PI / 2;
		const half = Math.asin(Math.min(1, reach / (2 * bend)));
		pen.arc(Math.cos(centre) * bend, Math.sin(centre) * bend, bend, centre + Math.PI + side * half, half);
	}
	const jets = [rng() * TAU, rng() * TAU];
	for (let tower = 7 + Math.floor(rng() * 4); tower > 0; tower -= 1) {
		const angle = choose(rng, jets) + span(rng, -.35, .35);
		const height = span(rng, .05, .3);
		pen.line(Math.cos(angle) * 1.04, Math.sin(angle) * 1.04, Math.cos(angle) * (1.04 + height), Math.sin(angle) * (1.04 + height), 0, 2.4);
	}
	pen.note(choose(rng, [
		"√s = 13 TeV",
		"pT > 20 GeV",
		"|η| < 2.5",
		"B = 3.8 T"
	]), -1, -1.3, .14);
};
/** 费曼图：s 道湮灭、t 道交换，或者传播子上的一个圈。 */
var drawFeynman = (pen, rng) => {
	const variant = Math.floor(rng() * 3);
	if (variant === 0) {
		const [inA, inB, boson, outA, outB] = choose(rng, [
			[
				"e⁻",
				"e⁺",
				"γ",
				"μ⁻",
				"μ⁺"
			],
			[
				"u",
				"d",
				"W",
				"e",
				"ν"
			],
			[
				"q",
				"q",
				"g",
				"t",
				"t"
			]
		]);
		pen.arrow(-1, .6, -.35, 0);
		pen.arrow(-.35, 0, -1, -.6);
		pen.wave(-.35, 0, .35, 0, 7, .07);
		pen.arrow(.35, 0, 1, .6);
		pen.arrow(1, -.6, .35, 0);
		pen.dot(-.35, 0, .04);
		pen.dot(.35, 0, .04);
		pen.note(inA, -1.02, .78, .17, .5);
		pen.note(inB, -1.02, -.78, .17, .5);
		pen.note(boson, 0, .22, .17, .5);
		pen.note(outA, 1.02, .78, .17, .5);
		pen.note(outB, 1.02, -.78, .17, .5);
	} else if (variant === 1) {
		for (const y of [.45, -.45]) {
			pen.arrow(-1, y, 0, y);
			pen.arrow(0, y, 1, y);
			pen.dot(0, y, .04);
		}
		pen.wave(0, .45, 0, -.45, 9, .07);
		pen.note("e⁻", -1.02, .64, .17, .5);
		pen.note("p", -1.02, -.66, .17, .5);
		pen.note("γ", .2, 0, .17, .5);
		pen.note("−ie γμ", .2, .68, .13);
	} else {
		pen.wave(-1, 0, -.4, 0, 7, .07);
		pen.arc(0, 0, .4);
		pen.wave(.4, 0, 1, 0, 7, .07);
		pen.dot(-.4, 0, .04);
		pen.dot(.4, 0, .04);
		pen.line(0, .4, -.1, .46);
		pen.line(0, .4, -.1, .34);
		pen.line(0, -.4, .1, -.34);
		pen.line(0, -.4, .1, -.46);
		pen.note("γ", -.72, .2, .17, .5);
		pen.note("k", 0, .6, .15, .5);
		pen.note("O(α²)", .5, -.66, .14);
	}
	pen.line(-.9, -1, .9, -1, 0, .8);
	pen.line(.9, -1, .8, -.95, 0, .8);
	pen.line(.9, -1, .8, -1.05, 0, .8);
	pen.note("t", 1, -1, .14);
};
/** 路径积分：两点之间所有可能的路径——一条直的经典路径和一族越绕越远的。 */
var drawPaths = (pen, rng) => {
	pen.dot(-.9, 0, .06);
	pen.dot(.9, 0, .06);
	pen.line(-.9, 0, .9, 0, 0, 1.5);
	for (let halfWaves = 1; halfWaves <= 6; halfWaves += 1) pen.wave(-.9, 0, .9, 0, halfWaves, span(rng, .12, .6) / Math.sqrt(halfWaves));
	pen.note("A", -1.08, 0, .17, .5);
	pen.note("B", 1.08, 0, .17, .5);
	pen.note(choose(rng, [
		"Z = ∫Dφ exp(iS/ħ)",
		"δS = 0",
		"S = ∫ L dt",
		"⟨B|A⟩ = Σ exp(iS/ħ)"
	]), -.9, -.85, .15);
};
var FORMULAS = [
	"E² = p²c² + m²c⁴",
	"S = ∫ L d⁴x",
	"∇·E = ρ/ε₀",
	"Δx Δp ≥ ħ/2",
	"r = 2GM/c²",
	"1/(p² − m² + iε)",
	"∫ d⁴k/(2π)⁴",
	"α ≈ 1/137",
	"Σ 1/n² = π²/6",
	"H ψ = E ψ",
	"∂μ Fμν = Jν",
	"T = 2.725 K",
	"F = G m₁m₂/r²",
	"dS ≥ 0",
	"β = −11 + 2n/3"
];
/** 演算草稿：几行公式，一行划掉、一行底下划线、一行框起来；旁边一张小图，共振峰上落着数据点。 */
var drawDraft = (pen, rng) => {
	const lines = shuffle(rng, FORMULAS).slice(0, 4);
	const struck = Math.floor(rng() * 2);
	const boxed = 3;
	lines.forEach((text, row) => {
		const y = .85 - row * .3;
		const width = Array.from(text).length * .085;
		pen.note(text, -1, y, .16);
		if (row === struck) pen.line(-1.04, y - .03, -1 + width + .04, y + .04);
		if (row === 2) pen.line(-1, y - .12, -1 + width, y - .12);
		if (row === boxed) {
			const [x0, x1, y0, y1] = [
				-1.08,
				-1 + width + .08,
				y - .14,
				y + .14
			];
			pen.line(x0, y0, x1, y0);
			pen.line(x1, y0, x1, y1);
			pen.line(x1, y1, x0, y1);
			pen.line(x0, y1, x0, y0);
		}
	});
	const [ox, oy] = [-.2, -1.1];
	pen.line(ox, oy, ox + 1.2, oy);
	pen.line(ox, oy, ox, oy + .62);
	const peak = span(rng, .45, .8);
	for (let index = 0; index < 11; index += 1) {
		const x = .08 + index * .1;
		const offset = (x - peak) / .11;
		pen.dot(ox + x, oy + .06 + .5 / (1 + offset * offset) + span(rng, -.025, .025), .022);
	}
	pen.line(ox + peak, oy, ox + peak, oy + .6, 7);
	pen.note(choose(rng, [
		"m = 125 GeV",
		"Γ",
		"m₀",
		"σ(E)"
	]), ox + peak + .06, oy + .64, .13);
	pen.note(choose(rng, [
		"∴",
		"= 0 ?",
		"→ ∞",
		"+ h.c.",
		"QED"
	]), .55, .55, .2);
};
/** 电磁簇射：一个电子进来，每过一个辐射长度一分为二（电子辐射出光子，光子变成电子对），四代以后是一把刷子。 */
var drawShower = (pen, rng) => {
	pen.arrow(-1.05, 0, -.6, 0);
	pen.note("e⁻", -1.05, .16, .16);
	let layer = [{
		x: -.6,
		y: 0,
		photon: false
	}];
	for (let generation = 0; generation < 4; generation += 1) {
		const spread = .42 / 2 ** generation;
		const next = [];
		if (generation > 0) pen.line(layer[0].x, -.95, layer[0].x, .95, 11);
		for (const node of layer) {
			pen.dot(node.x, node.y, .022);
			for (const side of [1, -1]) {
				const child = {
					x: node.x + .38,
					y: node.y + side * spread * span(rng, .8, 1.15),
					photon: node.photon ? false : side > 0
				};
				if (child.photon) pen.wave(node.x, node.y, child.x, child.y, 5, .028);
				else pen.line(node.x, node.y, child.x, child.y);
				next.push(child);
			}
		}
		layer = next;
	}
	pen.note("X₀", -.22, -1.08, .15, .5);
	pen.note(choose(rng, [
		"N ≈ 2ⁿ",
		"E/2ⁿ < Ec",
		"tmax ∝ ln E"
	]), .2, 1.1, .14);
};
/** 衰变链：一个重粒子衰变成两个玻色子，各自再衰变成一对，末态四个粒子。 */
var drawDecay = (pen, rng) => {
	const [parent, boson, a, b, c, d, tail] = choose(rng, [
		[
			"H",
			"Z",
			"μ⁺",
			"μ⁻",
			"e⁺",
			"e⁻",
			"m = 125 GeV"
		],
		[
			"H",
			"W",
			"ℓ",
			"ν",
			"q",
			"q",
			"BR ≈ 21%"
		],
		[
			"t t",
			"W",
			"b",
			"ℓν",
			"b",
			"jj",
			"m = 173 GeV"
		]
	]);
	pen.dot(-.95, 0, .07);
	pen.line(-.95, 0, -.4, 0, 5);
	pen.dot(-.4, 0, .035);
	pen.note(parent, -.95, .2, .18, .5);
	const leaves = [[a, b], [c, d]];
	[1, -1].forEach((side, branch) => {
		const y = side * .52;
		pen.wave(-.4, 0, .2, y, 7, .045);
		pen.dot(.2, y, .035);
		pen.note(boson, -.16, y * .5 + side * .2, .16, .5);
		[1, -1].forEach((fork, leaf) => {
			const end = y + fork * .3;
			pen.arrow(.2, y, .9, end);
			pen.note(leaves[branch][leaf], 1.04, end, .16, .5);
		});
	});
	pen.note(tail, -1, -1, .14);
};
/** 一条越卷越紧的螺旋：几段半圆接起来，圆心在两个点之间来回换，每换一次半径小一截。flip 是 -1 时上下反过来卷。 */
var spiral = (pen, x, y, radius, shrink, direction, flip) => {
	for (let turn = 0; turn < 5 && radius - turn * shrink > .03; turn += 1) {
		const centre = x + direction * (radius - (turn % 2 === 0 ? 0 : shrink));
		pen.arc(centre, y, radius - turn * shrink, (turn % 2 === 0 ? 1 : -1) * flip * (Math.PI / 2), Math.PI / 2);
	}
};
/** 气泡室照片：一条看不见的中性粒子飞进来，在一点上变出一对电荷相反、在磁场里往两边卷的螺旋，再带几条直的径迹和定位十字。 */
var drawBubble = (pen, rng) => {
	const [vx, vy] = [span(rng, -.15, .15), span(rng, -.25, .05)];
	pen.line(-1.1, vy - .25, vx, vy, 9);
	pen.dot(vx, vy, .03);
	spiral(pen, vx, vy, span(rng, .3, .42), .07, -1, 1);
	spiral(pen, vx, vy, span(rng, .36, .5), .085, 1, -1);
	for (let track = 2 + Math.floor(rng() * 2); track > 0; track -= 1) {
		const angle = span(rng, -.5, .5);
		pen.line(vx, vy, vx + Math.cos(angle) * 1.1, vy + Math.sin(angle) * 1.1);
	}
	for (let bubble = 0; bubble < 7; bubble += 1) pen.dot(-.95 + bubble * (.2 - bubble * .012), .75 + bubble * .03, .02);
	for (const [cx, cy] of [[-.85, -.85], [.85, .8]]) {
		pen.line(cx - .1, cy, cx + .1, cy);
		pen.line(cx, cy - .1, cx, cy + .1);
	}
	pen.note("γ → e⁺e⁻", vx - .5, vy - .62, .15);
	pen.note(choose(rng, [
		"B = 2 T",
		"p = 0.3 B r",
		"Λ → p π⁻"
	]), .3, -1, .14);
};
/** 不变质量谱：指数下降的本底上鼓起一个峰；每个 bin 一段台阶、一个带误差棒的数据点。 */
var drawSpectrum = (pen, rng) => {
	const [ox, oy] = [-.9, -.8];
	pen.line(ox, oy, 1, oy);
	pen.line(ox, oy, ox, .85);
	const peak = 6 + Math.floor(rng() * 4);
	const bins = 14;
	const width = 1.8 / bins;
	for (let bin = 0; bin < bins; bin += 1) {
		const offset = (bin - peak) / .9;
		const height = 1.35 * Math.exp(-bin * .2) + .3 * Math.exp(-offset * offset) + .05;
		const x = ox + .05 + bin * width;
		pen.line(x, oy + height, x + width, oy + height);
		const point = oy + height + span(rng, -.06, .06);
		pen.dot(x + width / 2, point, .022);
		pen.line(x + width / 2, point - .07, x + width / 2, point + .07);
	}
	const px = ox + .05 + (peak + .5) * width;
	pen.line(px, oy, px, oy + .95, 7);
	pen.note(choose(rng, [
		"125",
		"91.2",
		"3.1"
	]), px, oy - .14, .14, .5);
	pen.note(choose(rng, [
		"m(γγ)  GeV",
		"m(μμ)  GeV",
		"m(4ℓ)  GeV"
	]), 1, oy - .14, .14, 1);
	pen.note("Events", ox - .14, .85, .14, 1, Math.PI / 2);
	pen.note(choose(rng, [
		"5σ",
		"S/√B",
		"χ²/ndf = 1.1"
	]), px + .12, oy + 1.02, .16);
};
/** 企鹅图：b 夸克借一个 W 圈变成 s 夸克，圈上掉下来一个胶子，再变成一对夸克。 */
var drawPenguin = (pen, rng) => {
	pen.arrow(-1.05, .15, -.45, .15);
	pen.arrow(-.45, .15, .45, .15, .3);
	pen.arrow(.45, .15, 1.05, .15);
	pen.arc(0, .15, .45, Math.PI / 2, Math.PI / 2);
	pen.dot(-.45, .15, .035);
	pen.dot(.45, .15, .035);
	pen.dot(0, .15, .035);
	pen.wave(0, .15, 0, -.5, 9, .05);
	pen.dot(0, -.5, .035);
	pen.arrow(0, -.5, .75, -.3);
	pen.arrow(.75, -.8, 0, -.5);
	pen.note("b", -1.05, .33, .17, .5);
	pen.note("s", 1.05, .33, .17, .5);
	pen.note("W", 0, .76, .17, .5);
	pen.note(choose(rng, ["t", "u, c, t"]), -.22, .02, .14, .5);
	pen.note("g", .18, -.2, .16, .5);
	pen.note("q", .88, -.28, .15, .5);
	pen.note("q", .88, -.84, .15, .5);
	pen.note(choose(rng, [
		"b → s g",
		"Vtb V*ts",
		"O(GF αs)"
	]), -1, -.95, .14);
};
/** 箱图：中性介子和自己的反粒子互相变——两条夸克线、两条 W，围成一个方框。 */
var drawBox = (pen, rng) => {
	const [meson, upper, lower] = choose(rng, [
		[
			"K⁰",
			"s",
			"d"
		],
		[
			"B⁰",
			"b",
			"d"
		],
		[
			"D⁰",
			"c",
			"u"
		]
	]);
	pen.arrow(-1.05, .38, -.42, .38);
	pen.arrow(-.42, .38, .42, .38);
	pen.arrow(.42, .38, 1.05, .38);
	pen.arrow(1.05, -.38, .42, -.38);
	pen.arrow(.42, -.38, -.42, -.38);
	pen.arrow(-.42, -.38, -1.05, -.38);
	pen.wave(-.42, .38, -.42, -.38, 7, .05);
	pen.wave(.42, .38, .42, -.38, 7, .05);
	for (const x of [-.42, .42]) {
		pen.dot(x, .38, .035);
		pen.dot(x, -.38, .035);
	}
	pen.note(upper, -.75, .56, .16, .5);
	pen.note(lower, -.75, -.58, .16, .5);
	pen.note(lower, .75, .56, .16, .5);
	pen.note(upper, .75, -.58, .16, .5);
	pen.note("u, c, t", 0, .56, .13, .5);
	pen.note("W", -.62, 0, .16, .5);
	pen.note("W", .62, 0, .16, .5);
	pen.note(meson, -1.25, 0, .18, .5);
	pen.note(choose(rng, [
		"Δm",
		"ΔF = 2",
		"ε ≈ 2.2×10⁻³"
	]), -.3, -1, .15);
};
/** 加速器：直线加速器、增强器、注入环一级一级送进大环，大环上四个对撞点，两束粒子相向而行。 */
var drawCollider = (pen, rng) => {
	pen.arc(.15, .1, .85, 0, Math.PI, 1.4);
	pen.arc(.15, .1, .79);
	pen.arc(-.52, -.68, .27);
	pen.arc(-.92, -.9, .1);
	pen.line(-1.3, -1.02, -1, -.96, 0, 2.2);
	pen.line(-.84, -.84, -.72, -.86);
	pen.line(-.33, -.49, -.42, -.52);
	const turn = rng() * .6;
	for (let point = 0; point < 4; point += 1) {
		const angle = turn + point * Math.PI / 2;
		const [cos, sin] = [Math.cos(angle), Math.sin(angle)];
		pen.dot(.15 + cos * .82, .1 + sin * .82, .05);
		pen.line(.15 + cos * .7, .1 + sin * .7, .15 + cos * .95, .1 + sin * .95, 0, 1.6);
		pen.note(`IP${[
			1,
			2,
			5,
			8
		][point]}`, .15 + cos * 1.12, .1 + sin * 1.12, .13, .5);
	}
	for (const [angle, radius, way] of [[
		turn + .8,
		.85,
		1
	], [
		turn + .8 + Math.PI,
		.79,
		-1
	]]) {
		const [x, y] = [.15 + Math.cos(angle) * radius, .1 + Math.sin(angle) * radius];
		const along = angle + way * Math.PI / 2;
		for (const side of [.5, -.5]) pen.line(x, y, x - Math.cos(along + side) * .12, y - Math.sin(along + side) * .12);
	}
	pen.note(choose(rng, [
		"27 km",
		"C = 26.7 km",
		"2808 bunches"
	]), .15, .1, .16, .5);
	pen.note(choose(rng, [
		"√s = 13.6 TeV",
		"L = 2×10³⁴",
		"B = 8.3 T"
	]), .15, -.14, .13, .5);
	pen.note("LINAC", -1.3, -1.18, .12);
};
/** 希格斯势：中间鼓、两边有谷的那条曲线；小球从顶上滚进一边的谷底，对称就破了。 */
var drawPotential = (pen, rng) => {
	const curve = (x) => 3.2 * (x * x - .5) ** 2 - .6;
	pen.line(-1.15, -.78, 1.15, -.78);
	pen.line(0, -.9, 0, .9);
	const steps = 22;
	for (let step = 0; step < steps; step += 1) {
		const x0 = -1.05 + step * 2.1 / steps;
		const x1 = -1.05 + (step + 1) * 2.1 / steps;
		pen.line(x0, curve(x0), x1, curve(x1), 0, 1.3);
	}
	const side = rng() < .5 ? 1 : -1;
	const valley = side * Math.SQRT1_2;
	pen.arc(0, curve(0) + .07, .06);
	pen.dot(valley, curve(valley) + .07, .065);
	pen.line(side * .1, curve(0) + .02, valley - side * .12, curve(valley) + .24, 6);
	pen.line(valley, -.78, valley, curve(valley), 5);
	pen.note("V(φ)", .08, .92, .16);
	pen.note("φ", 1.2, -.92, .16, .5);
	pen.note("v", valley, -.92, .15, .5);
	pen.note(choose(rng, [
		"v = 246 GeV",
		"μ² < 0",
		"V = μ²φ² + λφ⁴",
		"mH² = 2λv²"
	]), -1.1, -1.12, .14);
};
/** 跑动耦合常数：三种相互作用强度的倒数随能量走的三条直线，在很高的能量上差一点交到一起。 */
var drawRunning = (pen, rng) => {
	const [ox, oy] = [-.9, -.8];
	pen.line(ox, oy, 1.05, oy);
	pen.line(ox, oy, ox, .85);
	for (let tick = 1; tick <= 6; tick += 1) pen.line(ox + tick * .28, oy, ox + tick * .28, oy + (tick % 2 === 0 ? .08 : .05));
	const meet = span(rng, .5, .7);
	const gap = rng() < .5 ? .09 : .02;
	[
		.62,
		.05,
		-.5
	].forEach((start, index) => {
		const slope = (-.02 + (index - 1) * -gap - start) / (meet - ox);
		pen.line(ox, start, 1, start + slope * (1 - ox), 0, index === 2 ? 1.6 : 1);
		pen.note(`α${[
			"₁",
			"₂",
			"₃"
		][index]}⁻¹`, ox + .08, start + .13, .15);
	});
	pen.line(meet, oy, meet, .6, 9);
	pen.note(choose(rng, [
		"10¹⁶ GeV",
		"MGUT",
		"Λ"
	]), meet, oy - .14, .14, .5);
	pen.note("log Q", 1.05, oy - .14, .14, 1);
	pen.note(choose(rng, [
		"β₀ = 11 − 2n/3",
		"dα/d ln Q = β(α)",
		"SUSY ?"
	]), 0, .92, .14);
};
/** 切伦科夫光：带电粒子跑得比介质里的光快，一路发出的球面波叠成一个锥面。 */
var drawCherenkov = (pen, rng) => {
	const sine = span(rng, .42, .6);
	const angle = Math.asin(sine);
	pen.arrow(-1.1, 0, 1.05, 0, .92);
	for (let wave = 0; wave < 6; wave += 1) {
		const x = -.85 + wave * .3;
		pen.arc(x, 0, (.9 - x) * sine);
		pen.dot(x, 0, .02);
	}
	const reach = 1.75 * Math.cos(angle);
	for (const side of [1, -1]) {
		pen.line(.9, 0, .9 - Math.cos(angle) * reach, side * Math.sin(angle) * reach, 0, 1.5);
		const [fx, fy] = [.9 - Math.cos(angle) * reach * .55, side * Math.sin(angle) * reach * .55];
		pen.wave(fx, fy, fx + Math.sin(angle) * .5, fy + side * Math.cos(angle) * .5, 6, .035);
	}
	pen.arc(.9, 0, .3, Math.PI - angle / 2, angle / 2);
	pen.note("θ", .5, .1, .15, .5);
	pen.note("cos θ = 1/nβ", -1.1, -1.12, .15);
	pen.note(choose(rng, [
		"β > 1/n",
		"n = 1.33",
		"v > c/n"
	]), .35, 1.02, .14);
};
var DRAW = {
	orbit: drawOrbit,
	starmap: drawStarmap,
	lattice: drawLattice,
	cell: drawCell,
	molecule: drawMolecule,
	detector: drawDetector,
	feynman: drawFeynman,
	paths: drawPaths,
	draft: drawDraft,
	shower: drawShower,
	decay: drawDecay,
	bubble: drawBubble,
	spectrum: drawSpectrum,
	penguin: drawPenguin,
	box: drawBox,
	collider: drawCollider,
	potential: drawPotential,
	running: drawRunning,
	cherenkov: drawCherenkov
};
/** 垫在字后面的那张：只进半调，线粗到网点画得出来。 */
var TONE_MIX = {
	ink: 0,
	tone: .75,
	accent: 0
};
var TONE_HEAVY = 2.6;
/** 一张图单独画出来：中心在 (x, y)，大小 scale。toned 时画成垫在字后面的那种（只进半调、粗线、不带注记）。 */
var drawMetaphorFigure = (kind, rng, x = 0, y = 0, scale = 1, rot = 0, delay = 0, toned = false) => {
	const pen = toned ? new Pen(x, y, scale, rot, delay, TONE_MIX, TONE_HEAVY) : new Pen(x, y, scale, rot, delay);
	DRAW[kind](pen, rng);
	if (toned) return {
		shapes: pen.shapes,
		notes: []
	};
	return {
		shapes: pen.shapes,
		notes: pen.notes
	};
};
/** 间奏时图摆在舞台的这几处（半宽、半高的倍数）。 */
var STAGE_SLOTS = [
	[-.72, .3],
	[.72, -.3],
	[0, -.1]
];
/** 一张图连注记大约占它 scale 的多少倍。 */
var FIGURE_REACH = 1.35;
/** 全景镜头留的边（metaphorCamera.ts 的 WIDE_MARGIN）；图往画面外再多排这么多，远一点的镜头里也有东西。 */
var WIDE_MARGIN = 1.1;
var FRAME_SPILL = 1.15;
/**
* 歌词的图摆在哪：把全景镜头看得见的那一块（按画面的宽高比算）切成几个大格，去掉碰到字的，剩下的格子里挑一半左右，
* 一格一张。字偏在一边、另一边空着一大片时，空的那片也分得到图；但只挑一部分格子，画面不会四处都匀匀地摆满。
* 画面太窄、字块外面没有整格时返回空（调用方改成贴着字块的四边摆）。
*/
var freeCells = (halfW, halfH, aspect, rng) => {
	const frameH = Math.max(halfH, .6, Math.max(halfW, .8) / aspect) * WIDE_MARGIN * FRAME_SPILL;
	const frameW = frameH * aspect;
	const cell = Math.min(5, Math.max(2.4, Math.min(frameW, frameH) / 1.1));
	const columns = Math.max(1, Math.round(frameW * 2 / cell));
	const rows = Math.max(1, Math.round(frameH * 2 / cell));
	const cellW = frameW * 2 / columns;
	const cellH = frameH * 2 / rows;
	const cells = [];
	for (let row = 0; row < rows; row += 1) for (let column = 0; column < columns; column += 1) {
		const x0 = -frameW + column * cellW;
		const y0 = -frameH + row * cellH;
		if (x0 < halfW + .15 && x0 + cellW > -halfW - .15 && y0 < halfH + .15 && y0 + cellH > -halfH - .15) continue;
		cells.push({
			x: x0 + cellW / 2,
			y: y0 + cellH / 2,
			scale: Math.min(2.4, Math.min(cellW, cellH) / (2 * FIGURE_REACH))
		});
	}
	return shuffle(rng, cells);
};
/**
* 一个 cue 的几张图。歌词：摆在字的包围盒外面、画面里空着的地方（aspect 是画面的宽高比），不压字。间奏：在舞台里排开。
* amount 是设置里「融球」的倍数（0 就没有）。
*/
var planMetaphorFigures = (bounds, rng, amount, interlude, aspect = 1.6) => {
	const figures = {
		shapes: [],
		notes: []
	};
	if (amount <= 0) return figures;
	const halfW = (bounds.x1 - bounds.x0) / 2;
	const halfH = (bounds.y1 - bounds.y0) / 2;
	const reach = Math.max(halfW, halfH, 2);
	const cells = interlude ? [] : freeCells(halfW, halfH, Math.min(4, Math.max(.25, aspect)), rng);
	const wanted = cells.length > 0 ? cells.length * .5 * Math.min(1.5, amount) + rng() * .6 : 1.6 * amount + rng() * .9;
	const total = interlude ? Math.min(STAGE_SLOTS.length, 1 + Math.round(amount)) : Math.min(4, Math.max(1, Math.round(wanted)));
	const kinds = shuffle(rng, METAPHOR_FIGURE_KINDS);
	const sides = shuffle(rng, [
		0,
		1,
		2,
		3
	]);
	const under = drawMetaphorFigure(kinds[total], rng, span(rng, -.35, .35) * halfW, span(rng, -.35, .35) * halfH, reach * (interlude ? .6 : .85) * span(rng, .85, 1.2), span(rng, -.3, .3), 0, true);
	figures.shapes.push(...under.shapes);
	for (let index = 0; index < total; index += 1) {
		let scale = (interlude ? 1.2 : Math.min(2, Math.max(1, reach * .36))) * span(rng, .85, 1.15);
		let x;
		let y;
		if (interlude) {
			const [slotX, slotY] = STAGE_SLOTS[index % STAGE_SLOTS.length];
			x = slotX * halfW + span(rng, -.25, .25);
			y = slotY * halfH + span(rng, -.3, .3);
		} else if (index < cells.length) {
			const cell = cells[index];
			const fit = span(rng, .7, .95);
			scale = Math.max(.8, cell.scale * fit);
			x = cell.x + span(rng, -1, 1) * cell.scale * (1 - fit) * FIGURE_REACH;
			y = cell.y + span(rng, -1, 1) * cell.scale * (1 - fit) * FIGURE_REACH;
		} else {
			const out = scale * FIGURE_REACH + .2;
			const side = sides[index];
			const along = span(rng, -.7, .7);
			x = side < 2 ? along * halfW : (side === 2 ? -1 : 1) * (halfW + out);
			y = side < 2 ? (side === 0 ? 1 : -1) * (halfH + out) : along * halfH;
		}
		const figure = drawMetaphorFigure(kinds[index % kinds.length], rng, x, y, scale, span(rng, -.12, .12), .3 + index * .7);
		figures.shapes.push(...figure.shapes);
		figures.notes.push(...figure.notes);
	}
	figures.shapes.length = Math.min(figures.shapes.length, FIGURE_LIMIT);
	return figures;
};
var pad2 = (value) => String(Math.max(0, Math.floor(value))).padStart(2, "0");
var timecode = (seconds) => `${pad2(seconds / 60)}:${pad2(seconds % 60)}`;
/**
* 一个 cue 的版面：字后面的一层网点，和贴着字块的规线、裁切标记、行号与时间码（只有歌词有）。
* 网点那层只进半调，不是墨，压在字后面不碍着读字。
*/
var planMetaphorBackdrop = (bounds, rng, amount, interlude, info) => {
	const halfW = (bounds.x1 - bounds.x0) / 2;
	const halfH = (bounds.y1 - bounds.y0) / 2;
	const reach = Math.max(halfW, halfH, 2);
	const shapes = [];
	const tone = (shape, patch) => shapes.push(staticMetaphorShape(shape, {
		ink: 0,
		accent: 0,
		...patch
	}));
	if (amount > 0) {
		const layer = choose(rng, [
			"band",
			"band",
			"grid",
			"arcs",
			"dots",
			"plain"
		]);
		if (layer === "band") {
			const upright = rng() < .3;
			const half = (upright ? halfW : halfH) * span(rng, .3, .75);
			const shift = (upright ? halfW : halfH) * span(rng, -.7, .7);
			tone(2, {
				x: upright ? shift : 0,
				y: upright ? 0 : shift,
				sx: reach * 9,
				sy: half,
				tone: span(rng, .3, .5),
				rot: (upright ? Math.PI / 2 : 0) + (rng() < .4 ? span(rng, -.2, .2) : 0)
			});
		} else if (layer === "grid") {
			const pitch = Math.max(1, reach / 3.5);
			const columns = Math.min(7, Math.ceil((halfW + pitch * 2) / pitch));
			const rows = Math.min(5, Math.ceil((halfH + pitch * 2) / pitch));
			for (let column = -columns; column <= columns; column += 1) tone(2, {
				x: column * pitch,
				sx: rows * pitch,
				sy: .022,
				rot: Math.PI / 2,
				tone: column === 0 ? .8 : .4
			});
			for (let row = -rows; row <= rows; row += 1) tone(2, {
				y: row * pitch,
				sx: columns * pitch,
				sy: .022,
				tone: row === 0 ? .8 : .4
			});
		} else if (layer === "arcs") {
			const cx = (rng() < .5 ? -1 : 1) * (halfW + reach * .6);
			const cy = (rng() < .5 ? -1 : 1) * (halfH + reach * .4);
			for (let ring = 1; ring <= 5; ring += 1) tone(3, {
				x: cx,
				y: cy,
				sx: reach * .7 * ring / ARC_AT,
				sy: 2.5,
				param: 1,
				tone: .55
			});
		} else if (layer === "dots") {
			const pitch = Math.max(.9, reach / 3);
			const skew = rng() < .5 ? .5 : 0;
			for (let row = -2; row <= 2; row += 1) for (let column = -3; column <= 3; column += 1) tone(0, {
				x: (column + (row % 2 === 0 ? 0 : skew)) * pitch,
				y: row * pitch * .87,
				sx: .2,
				sy: .2,
				tone: 1
			});
		}
	}
	shapes.length = Math.min(shapes.length, BACKDROP_LIMIT);
	if (interlude) return {
		shapes,
		notes: []
	};
	const pen = new Pen(0, 0, 1, 0, 0);
	const furniture = choose(rng, [
		"rules",
		"rules",
		"crop",
		"margin",
		"none"
	]);
	const left = -halfW - .1;
	const right = halfW + .1;
	const size = Math.min(.34, Math.max(.2, reach * .07));
	if (furniture === "rules") {
		pen.line(left, halfH + .3, right, halfH + .3, 0, 2.6);
		pen.line(left, -halfH - .3, right, -halfH - .3);
		pen.note(pad2(info.index), left, halfH + .3 + size * .95, size);
		pen.note(timecode(info.time), right, -halfH - .3 - size * .95, size, 1);
	} else if (furniture === "crop") {
		for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
			const x = sx * (halfW + .3);
			const y = sy * (halfH + .3);
			pen.line(x + sx * .12, y, x + sx * .5, y);
			pen.line(x, y + sy * .12, x, y + sy * .5);
		}
		pen.note(`${pad2(info.index)} — ${timecode(info.time)}`, 0, -halfH - .3 - size * 1.1, size, .5);
	} else if (furniture === "margin") {
		const x = left - .3;
		pen.line(x, -halfH, x, halfH, 0, 1.8);
		for (let tick = 0; tick <= 4; tick += 1) {
			const y = -halfH + tick * halfH / 2;
			pen.line(x, y, x + (tick % 2 === 0 ? .22 : .12), y);
		}
		pen.note(`${pad2(info.index)} / ${timecode(info.time)}`, x - size * .9, halfH, size, 1, Math.PI / 2);
	}
	return {
		shapes: [...shapes, ...pen.shapes],
		notes: pen.notes
	};
};
/** 注记排成一个个字：按量出来的字宽沿注记的方向排开。 */
var layoutMetaphorNotes = (notes, measure) => {
	const glyphs = [];
	for (const note of notes) {
		const chars = Array.from(note.text);
		const advances = chars.map((char) => measure(char) * note.size);
		const total = advances.reduce((sum, advance) => sum + advance, 0);
		const cos = Math.cos(note.rot);
		const sin = Math.sin(note.rot);
		let pen = -total * note.align;
		chars.forEach((char, index) => {
			const along = pen + advances[index] / 2;
			pen += advances[index];
			if (char.trim() === "") return;
			glyphs.push({
				char,
				x: note.x + along * cos,
				y: note.y + along * sin,
				size: note.size,
				rot: note.rot,
				born: note.born
			});
		});
	}
	return glyphs;
};
/** 一格在世界里的边长：字高的多少倍。 */
var METAPHOR_GLYPH_WORLD = 128 / 72;
var CELL = 128;
var TIGHT_RADIUS = 1;
var WIDE_RADIUS = 6;
var WIDE_GAIN = 1.5;
/** 笔画密的字：字重最多到这一档，宽通道乘这么多。 */
var DENSE_WEIGHT = 500;
var DENSE_WIDE = .6;
var DENSE_CHAR = /[\u2E80-\u2FDF\u3040-\u30FF\u3400-\u4DBF\u4E00-\u9FFF\uAC00-\uD7AF\uF900-\uFAFF]/u;
var CACHE_LIMIT = 400;
var NOTE_FONT = `italic 500 72px "Cambria Math", "STIX Two Math", Cambria, Georgia, "Times New Roman", serif`;
var ATLAS_COLUMNS = 8;
/** 一个方向上的盒式模糊（滑动窗口求和，边界外当 0）。 */
var blurLines = (source, target, radius, step, lineStep) => {
	const window = radius * 2 + 1;
	for (let line = 0; line < CELL; line += 1) {
		const base = line * lineStep;
		let sum = 0;
		for (let index = 0; index <= radius; index += 1) sum += source[base + index * step];
		for (let index = 0; index < CELL; index += 1) {
			target[base + index * step] = sum / window;
			const add = index + radius + 1;
			const drop = index - radius;
			if (add < CELL) sum += source[base + add * step];
			if (drop >= 0) sum -= source[base + drop * step];
		}
	}
};
/** 三遍盒式模糊，近似高斯；结果留在 buffer 里，scratch 是工作区。 */
var blur = (buffer, scratch, radius) => {
	for (let pass = 0; pass < 3; pass += 1) {
		blurLines(buffer, scratch, radius, 1, CELL);
		blurLines(scratch, buffer, radius, CELL, 1);
	}
};
var MetaphorGlyphSource = class {
	constructor(stack, weight) {
		this.canvas = document.createElement("canvas");
		this.cells = /* @__PURE__ */ new Map();
		this.advances = /* @__PURE__ */ new Map();
		this.work = /* @__PURE__ */ new Float32Array(16384);
		this.wide = /* @__PURE__ */ new Float32Array(16384);
		this.scratch = /* @__PURE__ */ new Float32Array(16384);
		this.font = "";
		this.denseFont = "";
		this.measure = (char) => this.advance(char, char, this.font);
		this.measureNote = (char) => this.advance("" + char, char, NOTE_FONT);
		this.canvas.width = CELL;
		this.canvas.height = CELL;
		const context = this.canvas.getContext("2d", { willReadFrequently: true });
		if (!context) throw new Error("2D canvas is unavailable");
		this.context = context;
		this.setFont(stack, weight);
	}
	/** 换字体或字重：变了返回 true，缓存作废。 */
	setFont(stack, weight) {
		const font = `${weight} 72px ${stack}`;
		if (font === this.font) return false;
		this.font = font;
		this.denseFont = `${Math.min(weight, DENSE_WEIGHT)} 72px ${stack}`;
		this.clear();
		return true;
	}
	clear() {
		this.cells.clear();
		this.advances.clear();
	}
	/** 主题字体加载好了没有（没好时画的是回退字体）。 */
	fontReady() {
		try {
			return document.fonts.check(this.font);
		} catch {
			return true;
		}
	}
	advance(key, char, font) {
		let advance = this.advances.get(key);
		if (advance === void 0) {
			this.context.font = font;
			advance = Math.max(.2, this.context.measureText(char).width / 72);
			if (this.advances.size >= CACHE_LIMIT * 2) this.advances.clear();
			this.advances.set(key, advance);
		}
		return advance;
	}
	/** 一个字的一格：CELL × CELL，每像素两个字节（紧、宽）。key 是字本身，或者 METAPHOR_NOTE_PREFIX 加字。 */
	cell(key) {
		const cached = this.cells.get(key);
		if (cached) return cached;
		const { context, work, wide, scratch } = this;
		const note = key.startsWith("");
		const char = note ? key.slice(1) : key;
		const dense = !note && DENSE_CHAR.test(char);
		const wideGain = dense ? WIDE_GAIN * DENSE_WIDE : WIDE_GAIN;
		context.clearRect(0, 0, CELL, CELL);
		context.font = note ? NOTE_FONT : dense ? this.denseFont : this.font;
		context.textAlign = "center";
		context.textBaseline = "alphabetic";
		context.fillStyle = "#fff";
		context.fillText(char, CELL / 2, 89.92);
		const pixels = context.getImageData(0, 0, CELL, CELL).data;
		for (let index = 0; index < work.length; index += 1) {
			work[index] = pixels[index * 4 + 3] / 255;
			wide[index] = work[index];
		}
		blur(work, scratch, TIGHT_RADIUS);
		blur(wide, scratch, WIDE_RADIUS);
		const cell = /* @__PURE__ */ new Uint8Array(32768);
		for (let index = 0; index < work.length; index += 1) {
			cell[index * 2] = Math.round(Math.min(1, work[index]) * 255);
			cell[index * 2 + 1] = Math.round(Math.min(1, wide[index] * wideGain) * 255);
		}
		if (this.cells.size >= CACHE_LIMIT) this.cells.clear();
		this.cells.set(key, cell);
		return cell;
	}
};
/** 把几个字的格子拼成一张 RGBA 图集（R 紧、G 宽）；同一个字只占一格。 */
var buildMetaphorAtlas = (source, chars) => {
	const unique = Array.from(new Set(chars));
	const columns = Math.max(1, Math.min(ATLAS_COLUMNS, unique.length));
	const rows = Math.max(1, Math.ceil(unique.length / columns));
	const width = columns * CELL;
	const height = rows * CELL;
	const data = new Uint8Array(width * height * 4);
	const rects = /* @__PURE__ */ new Map();
	unique.forEach((char, order) => {
		const column = order % columns;
		const row = Math.floor(order / columns);
		const cell = source.cell(char);
		for (let y = 0; y < CELL; y += 1) {
			let to = ((row * CELL + y) * width + column * CELL) * 4;
			let from = y * CELL * 2;
			for (let x = 0; x < CELL; x += 1) {
				data[to] = cell[from];
				data[to + 1] = cell[from + 1];
				data[to + 3] = 255;
				to += 4;
				from += 2;
			}
		}
		rects.set(char, [
			column / columns,
			row / rows,
			(column + 1) / columns,
			(row + 1) / rows
		]);
	});
	return {
		data,
		width,
		height,
		rects
	};
};
//#endregion
//#region src/components/visualizer/metaphor/metaphorLayout.ts
var SPACE_ONLY = /^\s+$/u;
var LINE_HEIGHT = 1.14;
/** 一句歌词 → token：每个 token 带它那几个字各自的演唱时间。 */
var buildMetaphorTokens = (line) => {
	const timeline = buildLineGraphemeTimeline(line);
	const tokens = [];
	let cursor = 0;
	for (const part of segmentLyricWords(line)) {
		const count = splitLyricGraphemes(part.segment).length;
		const chars = timeline.slice(cursor, cursor + count).map((item) => ({
			char: item.char,
			t0: item.startTime,
			t1: item.endTime
		}));
		cursor += count;
		if (chars.length === 0) continue;
		tokens.push({
			text: part.segment,
			chars,
			wordLike: part.isWordLike,
			space: SPACE_ONLY.test(part.segment)
		});
	}
	if (cursor < timeline.length) {
		const rest = timeline.slice(cursor).map((item) => ({
			char: item.char,
			t0: item.startTime,
			t1: item.endTime
		}));
		const last = tokens.at(-1);
		if (last) last.chars.push(...rest);
		else tokens.push({
			text: rest.map((item) => item.char).join(""),
			chars: rest,
			wordLike: true,
			space: false
		});
	}
	return tokens;
};
/** 没有时间的文字（曲名卡）→ token：全部在 time 这一刻就唱完。 */
var buildMetaphorTextTokens = (text, time) => segmentTextWords(text).map((part) => ({
	text: part.segment,
	chars: splitLyricGraphemes(part.segment).map((char) => ({
		char,
		t0: time,
		t1: time
	})),
	wordLike: part.isWordLike,
	space: SPACE_ONLY.test(part.segment)
})).filter((token) => token.chars.length > 0);
var clamp = (value, min, max) => Math.min(max, Math.max(min, value));
var tokenAdvance = (token, measure) => token.chars.reduce((sum, item) => sum + measure(item.char), 0);
/** 按 token 折行：行首行尾的空白不算。 */
var wrapRows = (tokens, widths, maxWidth) => {
	const rows = [];
	let row = [];
	let width = 0;
	tokens.forEach((token, index) => {
		if (row.length === 0 && token.space) return;
		if (row.length > 0 && !token.space && width + widths[index] > maxWidth) {
			rows.push(row);
			row = [];
			width = 0;
		}
		row.push(index);
		width += widths[index];
	});
	if (row.length > 0) rows.push(row);
	return rows.map((indices) => {
		const trimmed = [...indices];
		while (trimmed.length > 0 && tokens[trimmed[trimmed.length - 1]].space) trimmed.pop();
		return trimmed;
	}).filter((indices) => indices.length > 0);
};
var rowWidth = (row, widths, sizes) => row.reduce((sum, index) => sum + widths[index] * sizes[index], 0);
/** 把一行行 token 从上往下摆：align 决定每行的左缘。 */
var placeRows = (rows, input, widths, sizes, rowLeft, tokenRot) => {
	const placed = [];
	let top = 0;
	rows.forEach((row, rowIndex) => {
		const height = Math.max(...row.map((index) => sizes[index])) * LINE_HEIGHT;
		let x = rowLeft(rowWidth(row, widths, sizes), rowIndex);
		for (const index of row) {
			const width = widths[index] * sizes[index];
			placed.push({
				token: input.tokens[index],
				index,
				x,
				y: top - height / 2,
				size: sizes[index],
				rot: tokenRot(index),
				width
			});
			x += width;
		}
		top -= height;
	});
	return placed;
};
var FLAT = () => 0;
var placeBlock = (input, widths, total) => {
	const sizes = widths.map(() => 1);
	return placeRows(wrapRows(input.tokens, widths, clamp(Math.sqrt(total * 2.2), 3.5, 11)), input, widths, sizes, (width) => -width / 2, FLAT);
};
var placeStair = (input, widths, total) => {
	const sizes = widths.map(() => 1);
	const rows = wrapRows(input.tokens, widths, clamp(Math.sqrt(total * 1.4), 3, 8));
	const step = .7 + input.rng() * .6;
	return placeRows(rows, input, widths, sizes, (_width, rowIndex) => rowIndex * step, FLAT);
};
var placeHero = (input, widths, total) => {
	const { tokens } = input;
	let hero = -1;
	tokens.forEach((token, index) => {
		if (token.wordLike && (hero < 0 || widths[index] >= widths[hero])) hero = index;
	});
	if (hero < 0) return placeBlock(input, widths, total);
	const heroSize = clamp(7 / Math.max(widths[hero], .5), 1.6, 3);
	const heroWidth = widths[hero] * heroSize;
	const sizes = widths.map((_, index) => index === hero ? heroSize : 1);
	const sideWidth = Math.max(heroWidth, 4.5);
	const before = wrapRows(tokens.slice(0, hero), widths.slice(0, hero), sideWidth);
	const after = wrapRows(tokens.slice(hero + 1), widths.slice(hero + 1), sideWidth).map((row) => row.map((index) => index + hero + 1));
	return placeRows([
		...before,
		[hero],
		...after
	], input, widths, sizes, (width, rowIndex) => rowIndex <= before.length ? 0 : heroWidth - width, FLAT);
};
var placeScatter = (input, widths, total) => {
	const sizes = input.tokens.map((token) => token.wordLike ? .8 + input.rng() * .8 : 1);
	const scaled = widths.map((width, index) => width * sizes[index]);
	const rows = wrapRows(input.tokens, scaled, clamp(Math.sqrt(total * 2), 3.5, 9));
	const rots = input.tokens.map((token) => token.space ? 0 : (input.rng() - .5) * .18);
	const shifts = rows.map(() => (input.rng() - .5) * 2.2);
	return placeRows(rows, input, widths, sizes, (width, rowIndex) => -width / 2 + shifts[rowIndex], (index) => rots[index]);
};
/** 齐行：每一行放大到和最宽的那行一样宽（短的行字就大），左右对齐成一块——海报上的排法。 */
var JUSTIFY_MAX = 2.6;
var placeJustify = (input, widths, total) => {
	const rows = wrapRows(input.tokens, widths, clamp(Math.sqrt(total * 1.5), 3, 8));
	const unit = widths.map(() => 1);
	const rowWidths = rows.map((row) => rowWidth(row, widths, unit));
	const target = Math.max(...rowWidths);
	const sizes = [...unit];
	rows.forEach((row, rowIndex) => {
		const size = clamp(target / Math.max(.5, rowWidths[rowIndex]), 1, JUSTIFY_MAX);
		for (const index of row) sizes[index] = size;
	});
	return placeRows(rows, input, widths, sizes, (width, rowIndex) => rowIndex % 2 === 0 ? -target / 2 : target / 2 - width, FLAT);
};
/** 竖排：一列最多六个字，从右往左排；每个字单独摆，不走 Placed。 */
var COLUMN_MAX = 6;
var COLUMN_PITCH = 1.08;
var COLUMN_GAP = 1.3;
/**
* 排一句：返回每个字的位置、每个词的包围盒和整句的包围盒，整句的中心在原点。
* 竖排只在调用方确认是中日文短句时才选（metaphorProgram.ts 的 pickComposition）。
*/
var buildMetaphorLayout = (input) => {
	const { tokens, measure, rng } = input;
	const widths = tokens.map((token) => tokenAdvance(token, measure));
	const total = widths.reduce((sum, width) => sum + width, 0);
	const glyphs = [];
	const words = [];
	const tints = tokens.map((token, index) => token.space ? null : input.tints?.[index] ?? null);
	const accents = tokens.map((token, index) => !token.space && (tints[index] !== null || Boolean(input.isAccent?.(token.text.trim()))));
	const pushWord = (slots, accent, tint = null) => {
		if (slots.length === 0) return;
		const word = words.length;
		const rect = {
			x0: Infinity,
			y0: Infinity,
			x1: -Infinity,
			y1: -Infinity,
			t0: Infinity,
			t1: -Infinity
		};
		for (const slot of slots) {
			rect.x0 = Math.min(rect.x0, slot.x - slot.half);
			rect.x1 = Math.max(rect.x1, slot.x + slot.half);
			rect.y0 = Math.min(rect.y0, slot.y - slot.size * .55);
			rect.y1 = Math.max(rect.y1, slot.y + slot.size * .55);
			rect.t0 = Math.min(rect.t0, slot.t0);
			rect.t1 = Math.max(rect.t1, slot.t1);
			glyphs.push({
				char: slot.char,
				x: slot.x,
				y: slot.y,
				size: slot.size,
				rot: slot.rot,
				t0: slot.t0,
				t1: slot.t1,
				word,
				accent,
				tint,
				seed: rng()
			});
		}
		words.push(rect);
	};
	if (input.composition === "column") {
		const cells = tokens.flatMap((token, index) => token.space ? [] : token.chars.map((item) => ({
			item,
			index
		})));
		const columns = Math.max(1, Math.ceil(cells.length / COLUMN_MAX));
		const perColumn = Math.ceil(cells.length / columns);
		const byToken = /* @__PURE__ */ new Map();
		cells.forEach(({ item, index }, order) => {
			const column = Math.floor(order / perColumn);
			const slot = {
				...item,
				x: -column * COLUMN_GAP,
				y: -(order % perColumn) * COLUMN_PITCH - column * .5,
				size: 1,
				rot: 0,
				half: .5
			};
			const list = byToken.get(index);
			if (list) list.push(slot);
			else byToken.set(index, [slot]);
		});
		byToken.forEach((slots, index) => pushWord(slots, accents[index], tints[index]));
	} else {
		const place = {
			block: placeBlock,
			stair: placeStair,
			hero: placeHero,
			scatter: placeScatter,
			justify: placeJustify
		}[input.composition];
		for (const placed of place(input, widths, total)) {
			if (placed.token.space) continue;
			const centerX = placed.x + placed.width / 2;
			const cos = Math.cos(placed.rot);
			const sin = Math.sin(placed.rot);
			let pen = placed.x;
			pushWord(placed.token.chars.map((item) => {
				const advance = measure(item.char) * placed.size;
				const dx = pen + advance / 2 - centerX;
				pen += advance;
				return {
					...item,
					x: centerX + dx * cos,
					y: placed.y + dx * sin,
					size: placed.size,
					rot: placed.rot,
					half: advance / 2
				};
			}), accents[placed.index], tints[placed.index]);
		}
	}
	if (words.length === 0) return {
		composition: input.composition,
		glyphs,
		words,
		bounds: {
			x0: -1,
			y0: -.5,
			x1: 1,
			y1: .5
		}
	};
	const bounds = words.reduce((box, word) => ({
		x0: Math.min(box.x0, word.x0),
		y0: Math.min(box.y0, word.y0),
		x1: Math.max(box.x1, word.x1),
		y1: Math.max(box.y1, word.y1)
	}), {
		x0: Infinity,
		y0: Infinity,
		x1: -Infinity,
		y1: -Infinity
	});
	const cx = (bounds.x0 + bounds.x1) / 2;
	const cy = (bounds.y0 + bounds.y1) / 2;
	for (const glyph of glyphs) {
		glyph.x -= cx;
		glyph.y -= cy;
	}
	for (const word of words) {
		word.x0 -= cx;
		word.x1 -= cx;
		word.y0 -= cy;
		word.y1 -= cy;
	}
	return {
		composition: input.composition,
		glyphs,
		words,
		bounds: {
			x0: bounds.x0 - cx,
			y0: bounds.y0 - cy,
			x1: bounds.x1 - cx,
			y1: bounds.y1 - cy
		}
	};
};
//#endregion
//#region src/components/visualizer/metaphor/metaphorPalette.ts
var FALLBACK = {
	paper: [
		.06,
		.06,
		.07
	],
	ink: [
		.95,
		.94,
		.9
	],
	accent: [
		.9,
		.3,
		.2
	],
	tone: [
		.5,
		.5,
		.52
	]
};
var read = (color, fallback) => {
	const channels = parseColorChannels(color);
	return channels ? [
		channels.r / 255,
		channels.g / 255,
		channels.b / 255
	] : fallback;
};
var luma = (color) => .2126 * color[0] + .7152 * color[1] + .0722 * color[2];
var mix = (from, to, amount) => [
	from[0] + (to[0] - from[0]) * amount,
	from[1] + (to[1] - from[1]) * amount,
	from[2] + (to[2] - from[2]) * amount
];
var distance = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
/** 往墨那边拉，直到和纸拉开 min 这么远（最多拉到七成）。 */
var awayFromPaper = (color, paper, ink, min) => {
	let out = color;
	for (let amount = .2; distance(out, paper) < min && amount <= .7; amount += .1) out = mix(color, ink, amount);
	return out;
};
/** 关键字的颜色：和纸分不开时往墨那边拉，读不出来的颜色（坏的色值）用强调色。 */
var resolveMetaphorKeywordColor = (color, palette) => {
	const channels = parseColorChannels(color);
	if (!channels) return palette.accent;
	return awayFromPaper([
		channels.r / 255,
		channels.g / 255,
		channels.b / 255
	], palette.paper, palette.ink, .25);
};
var resolveMetaphorPalette = (theme, flip = false) => {
	let paper = read(theme.backgroundColor, FALLBACK.paper);
	let ink = read(theme.primaryColor, FALLBACK.ink);
	if (Math.abs(luma(ink) - luma(paper)) < .18) ink = luma(paper) > .5 ? [
		.08,
		.08,
		.09
	] : [
		.95,
		.94,
		.9
	];
	if (flip) [paper, ink] = [ink, paper];
	const tone = awayFromPaper(read(theme.secondaryColor, FALLBACK.tone), paper, ink, .22);
	let accent = awayFromPaper(read(theme.accentColor, FALLBACK.accent), paper, ink, .25);
	if (distance(accent, ink) < .25) accent = mix(paper, ink, .42);
	return {
		paper,
		ink,
		accent,
		tone
	};
};
//#endregion
//#region src/components/visualizer/metaphor/metaphorShaders.ts
var METAPHOR_GLYPH_VERTEX = `
attribute vec2 aOffset;
attribute vec2 aTime;
attribute vec3 aMeta;
attribute vec3 aTint;
uniform float uTime;
uniform float uMelt;
uniform float uPop;
varying vec2 vUv;
varying vec2 vTime;
varying vec3 vMeta;
varying vec2 vWorld;
varying vec2 vQuad;
varying vec3 vTint;

void main() {
    float dt = uTime - aTime.x;
    float on = step(0.0, dt);
    // 开唱的一下鼓起来，慢慢收回去；还没唱到的略小一点
    float scale = mix(0.94, 1.0 + uPop * 0.18 * exp(-max(dt, 0.0) * 2.2), on);
    vec3 p = position;
    // 化开：各自朝自己的方向散出去（不是往下淌）
    float away = aMeta.x * 6.2832;
    p.xy += vec2(cos(away), sin(away)) * uMelt * uMelt * (0.4 + fract(aMeta.x * 7.31) * 0.9) * aMeta.z;
    scale *= 1.0 + uMelt * 0.25;
    p.xy += aOffset * scale;
    vUv = uv;
    vTime = aTime;
    vMeta = aMeta;
    vTint = aTint;
    vWorld = (modelMatrix * vec4(p, 1.0)).xy;
    // 这一格里的位置（-1..1）：四个角按左下、右下、右上、左上的顺序排
    int corner = gl_VertexID - (gl_VertexID / 4) * 4;
    vQuad = vec2(corner == 0 || corner == 3 ? -1.0 : 1.0, corner < 2 ? -1.0 : 1.0);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}
`;
var METAPHOR_GLYPH_FRAGMENT = `
uniform sampler2D uAtlas;
uniform float uTime;
uniform float uReveal;
uniform float uMelt;
uniform float uShakeTime;
uniform float uWobble;
varying vec2 vUv;
varying vec2 vTime;
varying vec3 vMeta;
varying vec2 vWorld;
varying vec2 vQuad;
varying vec3 vTint;
layout(location = 1) out highp vec4 outTint;

// 注记的字比线细，抖得比线小一点，不然笔画会断
const float NOTE_SHAKE = 0.6;
// 注记周围那圈网点往外探多远（世界单位）。字本身的那团模糊在画面上只有一两个像素，比一颗网点还小，得往外多取几下
const float NOTE_FRINGE = 0.05;

void main() {
    // 注记（结束时间是个很大的负数）和线稿是同一支笔写的：用线稿那张世界位移场把取样位置推歪（和 METAPHOR_SHAPE_FRAGMENT 里的是同一个式子）。
    float note = step(vTime.y, -10000.0);
    vec2 w = vWorld;
    vec2 shake = vec2(sin(w.y * 1.7 + uShakeTime * 0.35) + sin(w.x * 0.9 - uShakeTime * 0.2), sin(w.x * 1.3 - uShakeTime * 0.3) + sin(w.y * 1.1 + uShakeTime * 0.25)) * 0.5
        + 0.32 * vec2(sin(w.y * 7.1 + w.x * 2.3 + uShakeTime * 0.6), sin(w.x * 6.3 - w.y * 1.9 - uShakeTime * 0.5))
        + 0.12 * vec2(sin(w.y * 37.0 + w.x * 17.0) + sin(w.x * 53.0), sin(w.x * 41.0 - w.y * 13.0) + sin(w.y * 59.0));
    shake *= uWobble * NOTE_SHAKE * note;
    // 世界里的位移换成贴图坐标的位移：用屏幕上相邻像素的差解出来，字转了角度也对
    vec2 wx = dFdx(vWorld);
    vec2 wy = dFdy(vWorld);
    float det = wx.x * wy.y - wx.y * wy.x;
    float inv = abs(det) > 1e-12 ? 1.0 / det : 0.0;
    vec2 ux = dFdx(vUv);
    vec2 uy = dFdy(vUv);
    vec2 qx = dFdx(vQuad);
    vec2 qy = dFdy(vQuad);
    vec2 step2 = vec2(shake.x * wy.y - shake.y * wy.x, shake.y * wx.x - shake.x * wx.y) * inv;
    vec2 uv = vUv + ux * step2.x + uy * step2.y;
    vec2 s = texture2D(uAtlas, uv).rg;
    float fringe = 0.0;
    if (note > 0.5) {
        // 绕一圈取六下宽通道，取最浓的：字周围就有了和线两边一样宽的一圈。探出这一格的不算（那边是图集里别的字）
        for (int i = 0; i < 6; i++) {
            float a = float(i) * 1.0472 + 0.3;
            vec2 o = vec2(cos(a), sin(a)) * NOTE_FRINGE;
            vec2 k = vec2(o.x * wy.y - o.y * wy.x, o.y * wx.x - o.x * wx.y) * inv;
            vec2 q = vQuad + qx * k.x + qy * k.y;
            float inside = step(max(abs(q.x), abs(q.y)), 1.0);
            fringe = max(fringe, textureLod(uAtlas, uv + ux * k.x + uy * k.y, 0.0).g * inside);
        }
    }
    float dt = uTime - vTime.x;
    float on = step(0.0, dt);
    float age = max(dt, 0.0);
    // 墨凝出来：先是一团（宽通道），很快收紧成字形（紧通道）
    float set = on * (1.0 - exp(-age * 4.5));
    float bulge = on * exp(-age * 1.5);
    float keep = 1.0 - uMelt;
    float ink = s.r * set * keep * keep + s.g * (bulge * 1.25 + 0.3 * set + 0.9 * uMelt * set) * keep;
    // 没唱到的字只是一层网点的影子；唱过的字周围留一圈网点
    float tone = (s.r * (1.0 - set) * 0.85 + s.g * (0.3 + 0.45 * set)) * uReveal * keep;
    // 注记到时候直接出现：细的墨字，没有那一团；字周围留一圈淡的网点，和线两边的毛边是一回事
    ink = mix(ink, s.r * on * keep * keep * 1.12, note);
    tone = mix(tone, min(0.55, max(s.g, fringe) * 1.6) * on * keep, note);
    gl_FragColor = vec4(ink * (1.0 - vMeta.y), tone, ink * vMeta.y, 1.0);
    outTint = vec4(vTint * (ink * vMeta.y), ink * vMeta.y);
}
`;
var METAPHOR_SHAPE_VERTEX = `
attribute vec2 iPos;
attribute vec2 iScale;
attribute float iRot;
attribute vec3 iMix;
attribute float iShape;
attribute float iParam;
varying vec2 vL;
varying vec2 vWorld;
varying vec2 vTurn;
varying vec3 vMix;
varying float vShape;
varying float vParam;
varying vec2 vScale;

// 每一格四周多留的边（世界单位）：给抖动和线两边那圈网点留地方
const float MARGIN = 0.2;

void main() {
    // 圆弧那一格是正方的：sy 是线宽的倍数，不是半轴
    vec2 scale = iShape > 2.5 && iShape < 3.5 ? vec2(iScale.x) : iScale;
    vec2 local = position.xy * (scale + MARGIN);
    float c = cos(iRot);
    float s = sin(iRot);
    vec2 o = vec2(local.x * c - local.y * s, local.x * s + local.y * c);
    vL = local;
    vWorld = iPos + o;
    vTurn = vec2(c, s);
    vMix = iMix;
    vShape = iShape;
    vParam = iParam;
    vScale = iScale;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(iPos + o, 0.0, 1.0);
}
`;
var METAPHOR_SHAPE_FRAGMENT = `
uniform float uTime;
uniform float uWobble;
uniform vec3 uAccent;
layout(location = 1) out highp vec4 outTint;
varying vec2 vL;
varying vec2 vWorld;
varying vec2 vTurn;
varying vec3 vMix;
varying float vShape;
varying float vParam;
varying vec2 vScale;

// 线稿的线的半宽（世界单位），和 metaphorFigures.ts 的 STROKE 一致
const float STROKE = 0.016;
// 线两边那圈网点有多宽
const float FRINGE = 0.11;

void main() {
    // 手抖：整个世界共用一张位移场（大的慢慢晃、中的、细碎的三层），同一个地方的线和点挪得一样，接头不会散开。
    // 细碎的那层不随时间动：它是纸的毛糙，线的边缘靠它变毛。
    vec2 w = vWorld;
    vec2 shake = vec2(sin(w.y * 1.7 + uTime * 0.35) + sin(w.x * 0.9 - uTime * 0.2), sin(w.x * 1.3 - uTime * 0.3) + sin(w.y * 1.1 + uTime * 0.25)) * 0.5
        + 0.32 * vec2(sin(w.y * 7.1 + w.x * 2.3 + uTime * 0.6), sin(w.x * 6.3 - w.y * 1.9 - uTime * 0.5))
        + 0.12 * vec2(sin(w.y * 37.0 + w.x * 17.0) + sin(w.x * 53.0), sin(w.x * 41.0 - w.y * 13.0) + sin(w.y * 59.0));
    shake *= uWobble;
    // 位移场是世界方向的，转回这一格自己的方向
    vec2 L = vL + vec2(shake.x * vTurn.x + shake.y * vTurn.y, shake.y * vTurn.x - shake.x * vTurn.y);
    float inked = min(1.0, vMix.x + vMix.z);
    float core;
    float halo;
    if (vShape < 0.5) {
        // 融球：中间高、边上平滑落到 0，几个挨近了相加就连成一片
        vec2 q = L / vScale;
        float k = max(0.0, 1.0 - dot(q, q));
        core = k * k * k * 1.45;
        halo = k * k * 0.55;
        gl_FragColor = vec4(core * vMix.x, k * k * vMix.y * 0.6 + halo * (vMix.x + vMix.z), core * vMix.z, 1.0);
        outTint = vec4(uAccent * (core * vMix.z), core * vMix.z);
        return;
    }
    if (vShape < 1.5) {
        // 圆环：一道细的环带
        float band = abs(length(L / vScale) - 0.88);
        core = 1.0 - smoothstep(0.012, 0.03, band);
        halo = 1.0 - smoothstep(0.02, 0.12, band);
        gl_FragColor = vec4(core * vMix.x, core * vMix.y + halo * 0.35, core * vMix.z, 1.0);
        outTint = vec4(uAccent * (core * vMix.z), core * vMix.z);
        return;
    }
    // 细线、圆弧、波浪线：先算到线的中心有多远（d）和线的半宽（reach）
    float d;
    float reach = STROKE;
    float cut = 1.0;
    if (vShape < 2.5) {
        // 细线（也是版面里的色带）：一个长方形；param 大于 0 时切成那么多段虚线
        reach = vScale.y;
        d = max(abs(L.y), abs(L.x) - vScale.x + reach);
        if (vParam > 0.5) cut = step(fract((L.x / vScale.x * 0.5 + 0.5) * vParam + 0.25), 0.55);
    } else if (vShape < 3.5) {
        // 圆弧：线宽按世界单位算，不跟着半径变粗；只画转角两边 param × π 以内的那一段
        reach = STROKE * vScale.y;
        d = abs(length(L) - 0.9 * vScale.x);
        cut = step(abs(atan(L.y, L.x)), vParam * 3.14159 + 0.001);
    } else {
        // 波浪线：param 个半波，两头都落在零点上；到曲线的距离按斜率折算
        float phase = 1.5708 * vParam * (L.x / vScale.x + 1.0);
        float amp = vScale.y * 0.75;
        float slope = amp * cos(phase) * 1.5708 * vParam / vScale.x;
        d = abs(L.y - amp * sin(phase)) / sqrt(1.0 + slope * slope);
        cut = step(abs(L.x), vScale.x);
    }
    // 线的边是一道缓坡，不是一刀切：显影时阈值被噪点搅过，缓坡上切出来的边才是毛的
    float soft = min(reach, STROKE);
    core = (1.0 - smoothstep(reach - soft * 0.8, reach + soft * 1.4, d)) * cut;
    // 墨线两边一圈网点：线不是干干净净浮在纸上的
    halo = (1.0 - smoothstep(reach, reach + FRINGE, d)) * cut * max(inked * 0.55, vMix.y * 0.4);
    gl_FragColor = vec4(core * vMix.x, core * vMix.y + halo, core * vMix.z, 1.0);
    outTint = vec4(uAccent * (core * vMix.z), core * vMix.z);
}
`;
var METAPHOR_DEVELOP_VERTEX = `
varying vec2 vUv;

void main() {
    vUv = position.xy * 0.5 + 0.5;
    gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;
var METAPHOR_DEVELOP_FRAGMENT = `
uniform sampler2D uField;
uniform sampler2D uTint;
uniform vec2 uRes;
uniform float uPixelRatio;
uniform float uTime;
uniform float uFlow;
uniform float uGrain;
uniform float uDot;
uniform float uAngle;
uniform float uFlood;
uniform float uInvert;
uniform float uSeed;
uniform float uSeeThrough;
uniform vec3 uPaper;
uniform vec3 uInk;
uniform vec3 uAccent;
uniform vec3 uTone;
varying vec2 vUv;

// 坐标是整像素、数值大：用这个不带 sin 的散列，便宜的那种在大坐标上会排出一列列竖纹
float hash(vec2 p) {
    vec3 q = fract(vec3(p.xyx) * 0.1031);
    q += dot(q, q.yzx + 33.33);
    return fract((q.x + q.y) * q.z);
}

float vnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}

void main() {
    // CSS 像素：网点、颗粒的大小不跟着屏幕的像素密度变
    vec2 frag = vUv * uRes / uPixelRatio;
    float aspect = uRes.x / uRes.y;
    vec2 p = vec2(vUv.x * aspect, vUv.y);
    // 流场每秒 8 格，颗粒每秒 6 格
    float tq = floor(uTime * 8.0) / 8.0;
    float beat = floor(uTime * 6.0);

    // 流场：一层大的慢慢推，一层小的抖
    vec2 warp = (vec2(vnoise(p * 3.2 + vec2(0.0, tq * 0.16)), vnoise(p * 3.2 + vec2(17.3, -tq * 0.13))) - 0.5) * 0.024
        + (vec2(vnoise(p * 9.0 + vec2(tq * 0.3, 3.0)), vnoise(p * 9.0 + vec2(31.7, -tq * 0.27))) - 0.5) * 0.007;
    warp *= uFlow;
    warp.x /= aspect;
    vec2 uv = vUv + warp;
    vec4 field = texture2D(uField, uv);
    // 这一处强调色的墨是什么颜色（关键字各有各的）；没有墨的地方用主题的强调色
    vec4 tint = texture2D(uTint, uv);
    vec3 accentColor = tint.a > 0.002 ? clamp(tint.rgb / tint.a, 0.0, 1.0) : uAccent;

    // 阈值被噪点搅过：墨的边缘像砂纸上蹭出来的
    float rough = (vnoise(frag * 0.45 + uSeed * 91.0) - 0.5) * 0.16 + (hash(floor(frag * 0.9) + uSeed * 13.0) - 0.5) * 0.08;
    float threshold = 0.5 + rough * uGrain;
    float inkField = field.r + uFlood;
    float inkEdge = max(fwidth(inkField), 0.0001) * 0.75;
    float ink = smoothstep(threshold - inkEdge, threshold + inkEdge, inkField);
    float accentEdge = max(fwidth(field.b), 0.0001) * 0.75;
    float accent = smoothstep(threshold - accentEdge, threshold + accentEdge, field.b);

    // 半调：阈值以下的那圈模糊、没唱到的字、网点云和四角的暗角，都画成大小不一的圆点
    vec2 centered = vUv - 0.5;
    float vignette = smoothstep(0.42, 1.0, length(centered) * 1.3);
    float tone = clamp(field.g * 0.9 + (field.r + field.b) * 0.5 + vignette * 0.3, 0.0, 1.0);
    float ca = cos(uAngle);
    float sa = sin(uAngle);
    vec2 grid = vec2(frag.x * ca - frag.y * sa, frag.x * sa + frag.y * ca) / uDot;
    // 最浓的地方圆点也只是刚好相连，留着格子间的纸，不糊成一片平的灰
    float radius = sqrt(tone) * 0.58;
    float soft = 0.9 / uDot;
    float dots = (1.0 - smoothstep(radius - soft, radius + soft, length(fract(grid) - 0.5))) * step(0.015, tone);

    vec3 paper = mix(uPaper, uInk, uInvert);
    vec3 inkColor = mix(uInk, uPaper, uInvert);
    vec3 color = mix(paper, mix(paper, uTone, 0.82), dots);
    color = mix(color, accentColor, accent);
    // 强调色融球盖着还没唱到的字时：字的网点影子压在它上面，照样看得见
    color = mix(color, mix(accentColor, inkColor, 0.4), dots * accent * smoothstep(0.85, 1.0, field.g));
    // 墨最后画：强调色融球漂到字上时，字压在它上面照样读得出来
    color = mix(color, inkColor, ink);

    // 画面四角的裁切标记：钉在屏幕上，不跟着镜头走
    vec2 edge = min(frag, uRes / uPixelRatio - frag);
    float mark = max(
        step(abs(edge.x - 18.0), 0.75) * step(18.0, edge.y) * step(edge.y, 34.0),
        step(abs(edge.y - 18.0), 0.75) * step(18.0, edge.x) * step(edge.x, 34.0));
    color = mix(color, inkColor, mark * 0.85);

    // 砂纸：细颗粒每格换一次，纸的斑驳不动，再撒一点杂点（纸上是墨色的，墨里是纸色的）
    float fine = hash(floor(frag / 1.4) + beat * 7.13 + uSeed * 3.0);
    float mottle = vnoise(frag * 0.12 + uSeed * 50.0);
    float speck = step(0.988, hash(floor(frag / 2.2) + beat * 3.7 + 0.5));
    color *= 1.0 + ((fine - 0.5) * 0.22 + (mottle - 0.5) * 0.1) * uGrain;
    color = mix(color, mix(inkColor, paper, ink), speck * 0.55 * min(uGrain, 1.5));

    // 播放页透明时纸不画：只留墨、强调色和网点（反相的镜头整个是实的）
    float alpha = mix(1.0, max(max(ink, accent), max(max(dots * 0.82, mark), uInvert)), uSeeThrough);
    gl_FragColor = vec4(clamp(color, 0.0, 1.0) * alpha, alpha);
}
`;
//#endregion
//#region src/components/visualizer/metaphor/createMetaphorRuntime.ts
/** 换主题时要重排的那部分（字体、关键词、动效强度）；只改颜色不算。 */
var themeLayoutKey = (theme) => [
	resolveThemeFontStack(theme),
	resolveThemeFontWeight(theme, DEFAULT_WEIGHT),
	theme.animationIntensity,
	(theme.wordColors ?? []).map((entry) => `${entry.word}:${entry.color}`).join(",")
].join("|");
/** 注记的字在字形几何里的结束时间：着色器靠它认出注记（metaphorShaders.ts）。 */
var NOTE_END = -1e5;
/** 主题没指定字重时用的：纤细的一档（用户定的）。墨切出来本来就比字形胖一圈，细字读得更清楚。 */
var DEFAULT_WEIGHT = 300;
/** 装饰跟着一张位移场抖多远（世界单位，「流体」是 1 时）。 */
var WOBBLE = .05;
/** 提前多久把下一个 cue 备好。 */
var PREPARE_LEAD = 2.5;
/** 备下一个 cue 最多等空闲这么久（毫秒），再久就直接建：总要赶在它开始之前。 */
var PREPARE_IDLE_TIMEOUT = 1e3;
/** 网点格子的基础大小（CSS 像素）。 */
var DOT_SIZE = 7;
var DEG = Math.PI / 180;
var additive = (material) => {
	material.blending = 5;
	material.blendEquation = 100;
	material.blendSrc = 201;
	material.blendDst = 201;
	material.blendSrcAlpha = 201;
	material.blendDstAlpha = 201;
	material.depthTest = false;
	material.depthWrite = false;
	material.transparent = true;
	material.side = 2;
	return material;
};
var MetaphorRuntime = class MetaphorRuntime {
	/** 建运行时并画好第一帧（换样式的过渡等它）。 */
	static async create(options) {
		options.signal.throwIfAborted();
		const runtime = new MetaphorRuntime(options);
		try {
			if (!runtime.fontReady) await Promise.race([document.fonts.ready, new Promise((resolve) => setTimeout(resolve, 400))]);
			options.signal.throwIfAborted();
			runtime.fontReady = runtime.glyphs.fontReady();
			runtime.render();
			runtime.renderer.domElement.style.visibility = "";
			runtime.requestFrame();
		} catch (error) {
			runtime.destroy();
			throw error;
		}
		return runtime;
	}
	constructor(options) {
		this.options = options;
		this.fieldScene = new Scene();
		this.camera = new PerspectiveCamera(32, 1, .05, 400);
		this.developScene = new Scene();
		this.developCamera = new OrthographicCamera(-1, 1, 1, -1, 0, 1);
		this.shapeData = new Float32Array(METAPHOR_SHAPE_CAPACITY * 10);
		this.shapeGeometry = new InstancedBufferGeometry();
		this.developGeometry = new BufferGeometry();
		this.sets = /* @__PURE__ */ new Map();
		this.fx = { flood: 0 };
		this.shown = null;
		this.width = 0;
		this.height = 0;
		this.pixelRatio = 1;
		this.layoutAspect = 1.6;
		this.raf = 0;
		this.disposed = false;
		this.audio = 0;
		this.palette = null;
		this.paletteKey = "";
		this.audioRaw = false;
		this.audioAt = 0;
		this.debugTime = null;
		this.current = -1;
		this.generation = 0;
		this.preparing = -1;
		this.cancelPrepare = null;
		this.handleContextLost = (event) => {
			event.preventDefault();
			if (this.disposed) return;
			cancelAnimationFrame(this.raf);
			this.options.onContextLost();
		};
		this.handleFontsLoaded = () => {
			if (this.disposed) return;
			const ready = this.glyphs.fontReady();
			const arrived = ready && !this.fontReady;
			this.fontReady = ready;
			if (!arrived) return;
			this.glyphs.clear();
			this.clearSets();
			this.requestFrame();
		};
		this.frame = () => {
			this.raf = 0;
			if (this.disposed) return;
			this.render();
			if (!this.paused && this.debugTime === null) this.raf = requestAnimationFrame(this.frame);
		};
		this.song = options.song;
		this.theme = options.theme;
		this.themeKey = themeLayoutKey(options.theme);
		this.tuning = options.tuning;
		this.renderScale = options.renderScale;
		this.paused = options.paused;
		this.staticMode = options.staticMode;
		this.showText = options.showText;
		this.glyphs = new MetaphorGlyphSource(resolveThemeFontStack(options.theme), resolveThemeFontWeight(options.theme, DEFAULT_WEIGHT));
		this.fontReady = this.glyphs.fontReady();
		this.program = this.compile();
		this.renderer = new WebGLRenderer({
			antialias: false,
			alpha: options.seeThrough,
			depth: false,
			stencil: false,
			powerPreference: "high-performance"
		});
		this.renderer.autoClear = false;
		this.renderer.debug.checkShaderErrors = false;
		const canvas = this.renderer.domElement;
		canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block;visibility:hidden";
		options.host.appendChild(canvas);
		const floatTarget = this.renderer.extensions.has("EXT_color_buffer_float") || this.renderer.extensions.has("EXT_color_buffer_half_float");
		this.fieldTarget = new WebGLRenderTarget(1, 1, {
			type: floatTarget ? HalfFloatType : UnsignedByteType,
			format: RGBAFormat,
			count: 2,
			minFilter: LinearFilter,
			magFilter: LinearFilter,
			depthBuffer: false,
			stencilBuffer: false,
			generateMipmaps: false
		});
		this.glyphMaterial = additive(new ShaderMaterial({
			vertexShader: METAPHOR_GLYPH_VERTEX,
			fragmentShader: METAPHOR_GLYPH_FRAGMENT,
			uniforms: {
				uAtlas: { value: null },
				uTime: { value: 0 },
				uReveal: { value: 1 },
				uMelt: { value: 0 },
				uPop: { value: 1 },
				uShakeTime: { value: 0 },
				uWobble: { value: WOBBLE }
			}
		}));
		this.shapeMaterial = additive(new ShaderMaterial({
			vertexShader: METAPHOR_SHAPE_VERTEX,
			fragmentShader: METAPHOR_SHAPE_FRAGMENT,
			uniforms: {
				uTime: { value: 0 },
				uWobble: { value: WOBBLE },
				uAccent: { value: new Vector3() }
			}
		}));
		this.shapeGeometry.setAttribute("position", new Float32BufferAttribute([
			-1,
			-1,
			0,
			1,
			-1,
			0,
			1,
			1,
			0,
			-1,
			1,
			0
		], 3));
		this.shapeGeometry.setIndex([
			0,
			1,
			2,
			0,
			2,
			3
		]);
		this.shapeBuffer = new InstancedInterleavedBuffer(this.shapeData, 10);
		this.shapeBuffer.setUsage(DynamicDrawUsage);
		this.shapeGeometry.setAttribute("iPos", new InterleavedBufferAttribute(this.shapeBuffer, 2, 0));
		this.shapeGeometry.setAttribute("iScale", new InterleavedBufferAttribute(this.shapeBuffer, 2, 2));
		this.shapeGeometry.setAttribute("iRot", new InterleavedBufferAttribute(this.shapeBuffer, 1, 4));
		this.shapeGeometry.setAttribute("iMix", new InterleavedBufferAttribute(this.shapeBuffer, 3, 5));
		this.shapeGeometry.setAttribute("iShape", new InterleavedBufferAttribute(this.shapeBuffer, 1, 8));
		this.shapeGeometry.setAttribute("iParam", new InterleavedBufferAttribute(this.shapeBuffer, 1, 9));
		this.shapeGeometry.instanceCount = 0;
		const shapeMesh = new Mesh(this.shapeGeometry, this.shapeMaterial);
		shapeMesh.frustumCulled = false;
		this.fieldScene.add(shapeMesh);
		this.developMaterial = new ShaderMaterial({
			vertexShader: METAPHOR_DEVELOP_VERTEX,
			fragmentShader: METAPHOR_DEVELOP_FRAGMENT,
			blending: 0,
			depthTest: false,
			depthWrite: false,
			uniforms: {
				uField: { value: this.fieldTarget.textures[0] },
				uTint: { value: this.fieldTarget.textures[1] },
				uRes: { value: new Vector2(1, 1) },
				uPixelRatio: { value: 1 },
				uTime: { value: 0 },
				uFlow: { value: 1 },
				uGrain: { value: 1 },
				uDot: { value: DOT_SIZE },
				uAngle: { value: .5 },
				uFlood: { value: 0 },
				uInvert: { value: 0 },
				uSeed: { value: 0 },
				uSeeThrough: { value: options.seeThrough ? 1 : 0 },
				uPaper: { value: new Vector3() },
				uInk: { value: new Vector3() },
				uAccent: { value: new Vector3() },
				uTone: { value: new Vector3() }
			}
		});
		this.developGeometry.setAttribute("position", new Float32BufferAttribute([
			-1,
			-1,
			0,
			3,
			-1,
			0,
			-1,
			3,
			0
		], 3));
		const developMesh = new Mesh(this.developGeometry, this.developMaterial);
		developMesh.frustumCulled = false;
		this.developScene.add(developMesh);
		this.applyPalette();
		canvas.addEventListener("webglcontextlost", this.handleContextLost);
		document.fonts.addEventListener("loadingdone", this.handleFontsLoaded);
		this.resizeObserver = new ResizeObserver(() => this.resize());
		this.resizeObserver.observe(options.host);
		this.resize();
	}
	swapSong(song) {
		this.song = song;
		this.rebuildProgram();
	}
	setTheme(theme) {
		const key = themeLayoutKey(theme);
		this.theme = theme;
		this.applyPalette();
		if (key !== this.themeKey) {
			this.themeKey = key;
			if (this.glyphs.setFont(resolveThemeFontStack(theme), resolveThemeFontWeight(theme, DEFAULT_WEIGHT))) this.fontReady = this.glyphs.fontReady();
			this.rebuildProgram();
		}
		this.requestFrame();
	}
	setTuning(tuning) {
		const previous = this.tuning;
		this.tuning = tuning;
		if (previous.cutPace !== tuning.cutPace || previous.negative !== tuning.negative || previous.transitions !== tuning.transitions) this.rebuildProgram();
		else if (previous.blobs !== tuning.blobs || previous.keywordColors !== tuning.keywordColors) this.clearSets();
		if (previous.flip !== tuning.flip) this.applyPalette();
		this.requestFrame();
	}
	/** 分辨率倍数变了：就地换画布和墨场的尺寸，不重建上下文。 */
	setRenderScale(scale) {
		if (scale === this.renderScale) return;
		this.renderScale = scale;
		this.resize();
	}
	setShowText(show) {
		this.showText = show;
		this.requestFrame();
	}
	setPlayback(paused, staticMode) {
		this.paused = paused;
		this.staticMode = staticMode;
		this.requestFrame();
	}
	/** 补画一帧（暂停时拖进度）；在跑循环时什么都不做。 */
	requestFrame() {
		if (!this.raf && !this.disposed) this.raf = requestAnimationFrame(this.frame);
	}
	destroy() {
		if (this.disposed) return;
		this.disposed = true;
		cancelAnimationFrame(this.raf);
		this.resizeObserver.disconnect();
		document.fonts.removeEventListener("loadingdone", this.handleFontsLoaded);
		const canvas = this.renderer.domElement;
		canvas.removeEventListener("webglcontextlost", this.handleContextLost);
		this.clearSets();
		this.shapeGeometry.dispose();
		this.developGeometry.dispose();
		this.glyphMaterial.dispose();
		this.shapeMaterial.dispose();
		this.developMaterial.dispose();
		this.fieldTarget.dispose();
		this.renderer.dispose();
		this.renderer.forceContextLoss();
		canvas.remove();
	}
	compile() {
		return compileMetaphorProgram(this.song.lines, {
			seed: this.song.seed,
			title: this.song.title,
			cutPace: this.tuning.cutPace,
			negative: this.tuning.negative,
			transitions: this.tuning.transitions,
			intensity: this.theme.animationIntensity
		});
	}
	rebuildProgram() {
		this.program = this.compile();
		this.clearSets();
		this.requestFrame();
	}
	applyPalette() {
		const palette = resolveMetaphorPalette(this.theme, this.tuning.flip);
		const { uniforms } = this.developMaterial;
		uniforms.uPaper.value.fromArray(palette.paper);
		uniforms.uInk.value.fromArray(palette.ink);
		uniforms.uAccent.value.fromArray(palette.accent);
		this.shapeMaterial.uniforms.uAccent.value.fromArray(palette.accent);
		const key = [
			...palette.paper,
			...palette.ink,
			...palette.accent
		].join(",");
		if (this.palette && key !== this.paletteKey) this.dropSets((set) => set.tinted);
		this.paletteKey = key;
		this.palette = palette;
		uniforms.uTone.value.fromArray(palette.tone);
	}
	resize() {
		const { clientWidth: width, clientHeight: height } = this.options.host;
		if (width < 1 || height < 1) return;
		const pixelRatio = resolveLyricPixelRatio(Math.min(2, window.devicePixelRatio || 1), this.renderScale);
		if (width === this.width && height === this.height && pixelRatio === this.pixelRatio) return;
		this.width = width;
		this.height = height;
		this.pixelRatio = pixelRatio;
		this.renderer.setPixelRatio(pixelRatio);
		this.renderer.setSize(width, height, false);
		const pixelWidth = Math.max(1, Math.round(width * pixelRatio));
		const pixelHeight = Math.max(1, Math.round(height * pixelRatio));
		this.fieldTarget.setSize(pixelWidth, pixelHeight);
		this.developMaterial.uniforms.uRes.value.set(pixelWidth, pixelHeight);
		this.developMaterial.uniforms.uPixelRatio.value = pixelRatio;
		this.camera.aspect = width / height;
		if (Math.abs(Math.log(width / height / this.layoutAspect)) > .25) {
			this.layoutAspect = width / height;
			this.clearSets();
		}
		this.requestFrame();
	}
	disposeSet(set) {
		if (set.mesh) {
			this.fieldScene.remove(set.mesh);
			set.mesh.geometry.dispose();
		}
		set.texture?.dispose();
		if (this.shown === set) this.shown = null;
	}
	clearSets() {
		this.dropSets(() => true);
	}
	/** 拆掉符合条件的那几套；等着空闲时备的那一套也撤掉（它是按拆之前的样子排的）。 */
	dropSets(which) {
		this.sets.forEach((set, index) => {
			if (!which(set)) return;
			this.disposeSet(set);
			this.sets.delete(index);
		});
		this.generation += 1;
		this.cancelPrepare?.();
		this.cancelPrepare = null;
		this.preparing = -1;
	}
	/**
	* 等页面空下来再备下一个 cue 的那一套：画字形图集（每个新字一次光栅化、回读和十二遍模糊）不占画帧的时间。
	* 空闲来之前换了分镜、清过、或者拖走了，就不建了（建了会把正在画的那套挤掉）；来不及备的到时候在画帧里现建。
	*/
	prepare(cueIndex) {
		if (this.preparing === cueIndex) return;
		this.cancelPrepare?.();
		this.preparing = cueIndex;
		const generation = this.generation;
		this.cancelPrepare = whenIdle(() => {
			this.cancelPrepare = null;
			this.preparing = -1;
			if (this.disposed || generation !== this.generation || cueIndex !== this.current + 1 || this.sets.has(cueIndex)) return;
			this.ensureSet(cueIndex);
		}, PREPARE_IDLE_TIMEOUT);
	}
	/** 一个 cue 的那套东西：排版、图集、几何、融球规划。 */
	buildSet(cueIndex) {
		const cue = this.program.cues[cueIndex];
		const rng = createVisualizerRng(`metaphor:${this.song.seed}:${cueIndex}`);
		const line = cue.lineIndex >= 0 ? this.song.lines[cue.lineIndex] : null;
		const tokens = line ? buildMetaphorTokens(line) : cue.text ? buildMetaphorTextTokens(cue.text, cue.start - 10) : [];
		const layout = tokens.some((token) => !token.space) ? buildMetaphorLayout({
			tokens,
			composition: cue.composition,
			measure: this.glyphs.measure,
			rng,
			tints: line ? this.keywordTints(tokens) : void 0
		}) : {
			composition: "block",
			glyphs: [],
			words: [],
			bounds: METAPHOR_EMPTY_STAGE
		};
		const interlude = cue.lineIndex < 0;
		const blobs = planMetaphorShapes(layout.bounds, rng, this.tuning.blobs, interlude);
		const collisions = planMetaphorCollisions(layout.bounds, rng, this.collisionTimes(cue, layout, rng), this.tuning.blobs, interlude);
		const backdrop = planMetaphorBackdrop(layout.bounds, rng, this.tuning.blobs, interlude, {
			index: cue.lineIndex + 1,
			time: cue.singStart
		});
		const figures = planMetaphorFigures(layout.bounds, rng, this.tuning.blobs, interlude, this.layoutAspect);
		const shapes = joinMetaphorShapes(backdrop.shapes, blobs, figures.shapes);
		const notes = layoutMetaphorNotes([...backdrop.notes, ...figures.notes], this.glyphs.measureNote);
		const entries = [...layout.glyphs.map((glyph) => ({
			...glyph,
			key: glyph.char
		})), ...notes.map((note) => ({
			key: "" + note.char,
			x: note.x,
			y: note.y,
			size: note.size,
			rot: note.rot,
			t0: cue.start + note.born,
			t1: NOTE_END,
			accent: false,
			tint: null,
			seed: rng()
		}))];
		if (entries.length === 0) return {
			layout,
			shapes,
			collisions,
			mesh: null,
			texture: null,
			tinted: false
		};
		const atlas = buildMetaphorAtlas(this.glyphs, entries.map((entry) => entry.key));
		const texture = new DataTexture(atlas.data, atlas.width, atlas.height, RGBAFormat, UnsignedByteType);
		texture.minFilter = LinearMipmapLinearFilter;
		texture.magFilter = LinearFilter;
		texture.generateMipmaps = true;
		texture.needsUpdate = true;
		const count = entries.length;
		const positions = new Float32Array(count * 12);
		const offsets = new Float32Array(count * 8);
		const uvs = new Float32Array(count * 8);
		const times = new Float32Array(count * 8);
		const metas = new Float32Array(count * 12);
		const tints = new Float32Array(count * 12);
		const palette = this.palette ?? resolveMetaphorPalette(this.theme, this.tuning.flip);
		const tintCache = /* @__PURE__ */ new Map();
		const tintOf = (color) => {
			if (!color) return palette.accent;
			let rgb = tintCache.get(color);
			if (!rgb) tintCache.set(color, rgb = resolveMetaphorKeywordColor(color, palette));
			return rgb;
		};
		const indices = [];
		const CORNERS = [
			[-1, -1],
			[1, -1],
			[1, 1],
			[-1, 1]
		];
		entries.forEach((glyph, index) => {
			const half = glyph.size * METAPHOR_GLYPH_WORLD / 2;
			const cos = Math.cos(glyph.rot);
			const sin = Math.sin(glyph.rot);
			const [u0, v0, u1, v1] = atlas.rects.get(glyph.key) ?? [
				0,
				0,
				0,
				0
			];
			const tint = tintOf(glyph.tint);
			CORNERS.forEach(([cx, cy], corner) => {
				const vertex = index * 4 + corner;
				positions.set([
					glyph.x,
					glyph.y,
					0
				], vertex * 3);
				offsets.set([(cx * cos - cy * sin) * half, (cx * sin + cy * cos) * half], vertex * 2);
				uvs.set([cx < 0 ? u0 : u1, cy > 0 ? v0 : v1], vertex * 2);
				times.set([glyph.t0, glyph.t1], vertex * 2);
				metas.set([
					glyph.seed,
					glyph.accent ? 1 : 0,
					glyph.size
				], vertex * 3);
				tints.set(tint, vertex * 3);
			});
			indices.push(index * 4, index * 4 + 1, index * 4 + 2, index * 4, index * 4 + 2, index * 4 + 3);
		});
		const geometry = new BufferGeometry();
		geometry.setAttribute("position", new BufferAttribute(positions, 3));
		geometry.setAttribute("aOffset", new BufferAttribute(offsets, 2));
		geometry.setAttribute("uv", new BufferAttribute(uvs, 2));
		geometry.setAttribute("aTime", new BufferAttribute(times, 2));
		geometry.setAttribute("aMeta", new BufferAttribute(metas, 3));
		geometry.setAttribute("aTint", new BufferAttribute(tints, 3));
		geometry.setIndex(indices);
		const mesh = new Mesh(geometry, this.glyphMaterial);
		mesh.frustumCulled = false;
		return {
			layout,
			shapes,
			collisions,
			mesh,
			texture,
			tinted: layout.glyphs.some((glyph) => glyph.accent)
		};
	}
	/**
	* 一句歌词每个 token 的关键字颜色（不是关键字的是 null）。匹配走各样式共用的 wordColoring：中日韩按短语包含、英文按词。
	* 「关键字着色」关着、主题没有关键字时全是 null。
	*/
	keywordTints(tokens) {
		const matchers = prepareWordColorMatchers(this.theme.wordColors, this.tuning.keywordColors);
		const none = tokens.map(() => null);
		if (matchers.length === 0) return none;
		const ranges = buildWordColorRangesFromMatchers(tokens.map((token) => token.text).join(""), matchers);
		if (ranges.length === 0) return none;
		let offset = 0;
		const spans = tokens.map((token, index) => {
			const span = {
				key: String(index),
				timed: !token.space,
				startOffset: offset,
				endOffset: offset + token.text.length
			};
			offset += token.text.length;
			return span;
		});
		const colors = resolveTokenColorMap(spans, ranges);
		return tokens.map((_, index) => colors.get(String(index)) ?? null);
	}
	/** 一个 cue 里哪几个时刻对撞：歌词是隔几个词挑一个词的开唱时刻（卡在词上），间奏是隔几秒一次。 */
	collisionTimes(cue, layout, rng) {
		if (cue.lineIndex >= 0) {
			const onsets = [...new Set(layout.words.map((word) => word.t0))].sort((a, b) => a - b);
			const first = Math.floor(rng() * Math.min(3, onsets.length));
			return onsets.filter((_, index) => index >= first && (index - first) % 3 === 0).slice(0, 3);
		}
		const times = [];
		const end = cue.loop > 0 ? cue.start + cue.loop : cue.end;
		for (let at = cue.start + METAPHOR_COLLISION_APPROACH; at < end - 6.5 && times.length < 12; at += 5 + rng() * 4) times.push(at);
		return times;
	}
	/** 挪到拍上的那组对撞。循环的 cue 时间会折回去，对不上拍，不挪。 */
	snappedCollisions(set, cue, events) {
		if (cue.loop > 0) return set.collisions;
		if (set.snapped?.from !== events) set.snapped = {
			from: events,
			collisions: snapMetaphorCollisions(set.collisions, events, cue.start)
		};
		return set.snapped.collisions;
	}
	/** 取（没有就建）一个 cue 的那套东西；只留它和前后相邻的。 */
	ensureSet(cueIndex) {
		let set = this.sets.get(cueIndex);
		if (!set) {
			set = this.buildSet(cueIndex);
			this.sets.set(cueIndex, set);
			this.sets.forEach((other, index) => {
				if (Math.abs(index - cueIndex) > 1) {
					this.disposeSet(other);
					this.sets.delete(index);
				}
			});
		}
		return set;
	}
	show(set) {
		if (this.shown === set) return;
		if (this.shown?.mesh) this.fieldScene.remove(this.shown.mesh);
		this.shown = set;
		if (set.mesh) this.fieldScene.add(set.mesh);
		this.glyphMaterial.uniforms.uAtlas.value = set.texture;
	}
	sampleAudio(now) {
		const raw = this.options.audioPower.get();
		if (raw > 1) this.audioRaw = true;
		const level = this.paused || !Number.isFinite(raw) ? 0 : Math.min(1, Math.max(0, this.audioRaw ? raw / 255 : raw));
		const dt = this.audioAt > 0 ? Math.min(.1, (now - this.audioAt) / 1e3) : .016;
		this.audioAt = now;
		this.audio += (level - this.audio) * (1 - Math.exp(-dt / (level > this.audio ? .3 : .9)));
	}
	aim(pose) {
		this.camera.fov = pose.fov;
		this.camera.position.set(pose.x, pose.y, pose.distance);
		this.camera.rotation.set(0, 0, pose.roll);
		this.camera.updateProjectionMatrix();
	}
	render() {
		if (this.disposed || !this.width || !this.height) return;
		const still = this.staticMode;
		const tuning = this.tuning;
		const time = this.debugTime ?? this.options.currentTime.get();
		const safeTime = Number.isFinite(time) ? Math.max(0, time) : 0;
		const cueIndex = findMetaphorCue(this.program, safeTime);
		const cue = this.program.cues[cueIndex];
		this.current = cueIndex;
		const set = this.ensureSet(cueIndex);
		this.show(set);
		const following = cueIndex + 1;
		if (following < this.program.cues.length && this.program.cues[following].start - safeTime < PREPARE_LEAD && !this.sets.has(following)) this.prepare(following);
		const cueTime = resolveMetaphorCueTime(cue, safeTime);
		const shot = findMetaphorShot(cue, cueTime);
		const fx = resolveMetaphorTransitionFx(this.program, cueIndex, safeTime, this.fx);
		const aspect = this.width / this.height;
		this.aim(still ? resolveMetaphorStillPose(set.layout, aspect) : resolveMetaphorPose({
			shot,
			layout: set.layout,
			time: cueTime,
			aspect,
			motion: tuning.cameraMotion
		}));
		const fluidTime = still ? cue.start : safeTime;
		this.sampleAudio(performance.now());
		const audio = still ? 0 : this.audio;
		const glyph = this.glyphMaterial.uniforms;
		glyph.uTime.value = safeTime;
		glyph.uReveal.value = resolveMetaphorReveal(cue, safeTime);
		glyph.uMelt.value = resolveMetaphorMelt(cue, safeTime);
		glyph.uPop.value = still ? 0 : 1;
		if (set.mesh) set.mesh.visible = this.showText;
		let count = writeMetaphorShapes(set.shapes, fluidTime, audio, tuning.flow, this.shapeData, still ? Number.POSITIVE_INFINITY : safeTime - cue.start);
		if (!still) {
			if (this.showText) count = writeMetaphorPairs(set.layout.glyphs, safeTime, this.shapeData, count);
			const strength = isBeatFxReady() ? getBeatEffectStrength(BEAT_EFFECT_IDS.metaphorAnnihilation) : 0;
			const events = strength > 0 ? getBeatFxEvents() : null;
			const collisions = events ? this.snappedCollisions(set, cue, events) : set.collisions;
			count = writeMetaphorCollisions(collisions, cueTime, this.shapeData, count);
			if (events) count = writeMetaphorBeatRings(collisions, events, safeTime, cueTime - safeTime, strength, getBeatFxTrackScale(), this.shapeData, count);
		}
		this.shapeMaterial.uniforms.uTime.value = Math.floor(fluidTime * 8) / 8;
		glyph.uShakeTime.value = Math.floor(fluidTime * 8) / 8;
		glyph.uWobble.value = WOBBLE * tuning.flow;
		this.shapeMaterial.uniforms.uWobble.value = WOBBLE * tuning.flow;
		this.shapeGeometry.instanceCount = count;
		if (count > 0) {
			this.shapeBuffer.addUpdateRange(0, count * 10);
			this.shapeBuffer.needsUpdate = true;
		}
		const develop = this.developMaterial.uniforms;
		develop.uTime.value = fluidTime;
		develop.uFlow.value = still ? tuning.flow * .5 : tuning.flow * (1 + audio * .6);
		develop.uGrain.value = tuning.grain;
		develop.uDot.value = DOT_SIZE * tuning.halftone;
		develop.uAngle.value = still ? 30 * DEG : shot.screenAngle;
		develop.uFlood.value = still ? 0 : fx.flood;
		develop.uInvert.value = !still && shot.invert ? 1 : 0;
		develop.uSeed.value = still ? .37 : shot.seed;
		this.renderer.setRenderTarget(this.fieldTarget);
		this.renderer.setClearColor(0, 0);
		this.renderer.clear();
		this.renderer.render(this.fieldScene, this.camera);
		this.renderer.setRenderTarget(null);
		this.renderer.render(this.developScene, this.developCamera);
	}
};
//#endregion
export { MetaphorRuntime };
