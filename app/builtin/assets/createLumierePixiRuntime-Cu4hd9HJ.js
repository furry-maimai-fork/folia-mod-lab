import { r as parseColorChannels } from "./colorMix-18bH04yK.js";
import { r as splitLyricGraphemes, t as buildLineGraphemeTimeline } from "./graphemeTiming-IA4FA-oV.js";
import { i as prepareWithSegments, r as measureNaturalWidth } from "./layout-XOiwsFxG.js";
import { n as prepareRichInline, r as walkRichInlineLineRanges, t as measureRichInlineStats } from "./rich-inline-D3f8ZuNR.js";
import { D as resolveTokenColorMap, E as prepareWordColorMatchers, F as resolveThemeFontStack, G as segmentLyricWords, I as resolveThemeFontWeight, T as buildWordColorRangesFromMatchers, et as resolveLucideIconNames, tt as resolveLucideIconNode } from "./stage-SVrsjqvh.js";
import { a as loadPixi, i as linkPixiPrograms, n as PixiSceneCache, r as makePixiContext } from "./pixiFilterVertex-B8RXpzU_.js";
import { t as PixiSongSwap } from "./pixiSongSwap-DVQSKkLr.js";
import { t as createBloomFilter } from "./bloomFilter-VJ3PHB7B.js";
import { _ as scatteredSparks, a as resolveLumiereScaledRenderResolution, b as createRngAt, c as LUMIERE_TRANSITIONS, d as FOG, f as GLARE, g as protractorHalo, h as mergeSpecs, i as resolveLumiereGraphicsResolution, l as resolveLumiereEnterDuration, m as shaft, n as requiresLumiereSceneRebuild, o as toLumiereSceneTuning, p as MOTES, r as resolveLumiereBloomLevelDrop, s as findLumiereParagraphIndexAtTime, u as profileOf, v as viewfinderFrame, y as createRng } from "./VisualizerLumiere-qoycGKL0.js";
//#region src/components/visualizer/lumiere/lumiereAudio.ts
var ATTACK_SECONDS = .06;
var RELEASE_SECONDS = .25;
/** 单个值归一化到 0..1；rawScale 为 true 时按 0..255 换算。 */
var normalizeLumiereAudioValue = (value, rawScale) => {
	if (!Number.isFinite(value) || value <= 0) return 0;
	return Math.min(1, rawScale ? value / 255 : value);
};
/** 一阶低通，起音与释放各自的时间常数；dt 秒。 */
var smoothLumiereAudioValue = (current, target, dt) => {
	const tau = target > current ? ATTACK_SECONDS : RELEASE_SECONDS;
	const k = 1 - Math.exp(-Math.max(0, dt) / tau);
	return current + (target - current) * k;
};
var createLumiereAudioSampler = (initial) => {
	let sources = initial;
	let rawScale = false;
	let lastMs = 0;
	const frame = {
		bass: 0,
		treble: 0,
		power: 0
	};
	const read = (value) => {
		const raw = value?.get() ?? 0;
		if (raw > 1) rawScale = true;
		return raw;
	};
	return {
		frame,
		setSources: (next) => {
			if (next.audioPower === sources.audioPower && next.audioBands === sources.audioBands) return;
			sources = next;
			rawScale = false;
		},
		sample: (nowMs, paused) => {
			const dt = lastMs > 0 ? Math.min(.1, (nowMs - lastMs) / 1e3) : 1;
			lastMs = nowMs;
			if (paused) {
				frame.bass = 0;
				frame.treble = 0;
				frame.power = 0;
				return;
			}
			const bass = read(sources.audioBands.bass);
			const treble = read(sources.audioBands.treble);
			const power = read(sources.audioPower);
			frame.bass = smoothLumiereAudioValue(frame.bass, normalizeLumiereAudioValue(bass, rawScale), dt);
			frame.treble = smoothLumiereAudioValue(frame.treble, normalizeLumiereAudioValue(treble, rawScale), dt);
			frame.power = smoothLumiereAudioValue(frame.power, normalizeLumiereAudioValue(power, rawScale), dt);
		}
	};
};
//#endregion
//#region src/components/visualizer/lumiere/lumiereSceneFrames.ts
var smooth$5 = (value) => {
	const t = Math.min(1, Math.max(0, value));
	return t * t * (3 - 2 * t);
};
var exitFrameOf = (program, index, time) => {
	const out = program.paragraphs[index]?.transitionOut;
	if (!out || time < out.startTime) return {
		alpha: 1,
		scale: 1,
		blur: 0
	};
	const progress = (time - out.startTime) / Math.max(out.endTime - out.startTime, .001);
	const frame = LUMIERE_TRANSITIONS[out.kind].resolveFrame("exit", progress);
	return out.kind === "lights-out" ? {
		...frame,
		alpha: 1
	} : frame;
};
/**
* transitionsEnabled 为 false（静态模式）时段落之间硬切。没有段落时 layers 为空。
*/
var resolveLumiereSceneFrames = (program, time, transitionsEnabled) => {
	if (program.paragraphs.length === 0) return {
		activeIndex: -1,
		layers: []
	};
	const activeIndex = findLumiereParagraphIndexAtTime(program, time);
	if (!transitionsEnabled) return {
		activeIndex,
		layers: [{
			index: activeIndex,
			alpha: 1,
			scale: 1,
			blur: 0
		}]
	};
	const paragraph = program.paragraphs[activeIndex];
	const current = exitFrameOf(program, activeIndex, time);
	const layers = [];
	const previousOut = activeIndex > 0 ? program.paragraphs[activeIndex - 1].transitionOut : null;
	if (previousOut) {
		const enterDuration = resolveLumiereEnterDuration(previousOut.kind, previousOut.startTime, previousOut.endTime);
		const progress = (time - paragraph.startTime) / enterDuration;
		if (progress >= 0 && progress < 1) {
			const enter = LUMIERE_TRANSITIONS[previousOut.kind].resolveFrame("enter", progress);
			const weight = smooth$5(progress);
			const peak = exitFrameOf(program, activeIndex - 1, previousOut.endTime);
			if (peak.alpha * (1 - weight) > .002) layers.push({
				index: activeIndex - 1,
				alpha: peak.alpha * (1 - weight),
				scale: peak.scale,
				blur: peak.blur
			});
			layers.push({
				index: activeIndex,
				alpha: Math.min(enter.alpha, weight) * current.alpha,
				scale: enter.scale * current.scale,
				blur: Math.max(enter.blur, current.blur)
			});
			return {
				activeIndex,
				layers
			};
		}
	}
	layers.push({
		index: activeIndex,
		...current
	});
	return {
		activeIndex,
		layers
	};
};
//#endregion
//#region src/components/visualizer/lumiere/lumiereGroupFilters.ts
var isBloomFilter = (filter) => typeof filter.options?.strength === "number";
var bloomOf = (group) => (group.filters ?? []).find(isBloomFilter) ?? null;
/** 把画质与 bloom 倍率写到一个组上。重复调用是幂等的。 */
var applyLumiereGroupQuality = (group, quality) => {
	const bloom = bloomOf(group);
	if (bloom) {
		bloom.options.strength = quality.preset.strength * quality.multiplier;
		bloom.options.levels = Math.max(1, quality.preset.levels - quality.levelDrop);
		bloom.resolution = quality.resolution ?? "inherit";
		return;
	}
	const { passthrough, resolution } = quality;
	if (!passthrough) return;
	const attached = (group.filters ?? []).includes(passthrough);
	if (resolution === null) {
		if (attached) group.filters = [];
		return;
	}
	passthrough.resolution = resolution;
	if (!attached) group.filters = [passthrough];
};
/** 摘掉运行时挂上的直通 filter（场景销毁前调用，免得场景的 destroy 把共享 filter 一起处理掉）。 */
var detachLumierePassthrough = (group, passthrough) => {
	if (passthrough && (group.filters ?? []).includes(passthrough)) group.filters = [];
};
//#endregion
//#region src/components/visualizer/lumiere/lumiereKernel.ts
var fromParams = ({ x, y, pivotX, pivotY, scale, rotation }) => {
	const cos = Math.cos(rotation) * scale;
	const sin = Math.sin(rotation) * scale;
	return {
		a: cos,
		b: sin,
		c: -sin,
		d: cos,
		tx: x - (cos * pivotX - sin * pivotY),
		ty: y - (sin * pivotX + cos * pivotY)
	};
};
/** m ∘ n：先 n 再 m。 */
var multiply = (m, n) => ({
	a: m.a * n.a + m.c * n.b,
	b: m.b * n.a + m.d * n.b,
	c: m.a * n.c + m.c * n.d,
	d: m.b * n.c + m.d * n.d,
	tx: m.a * n.tx + m.c * n.ty + m.tx,
	ty: m.b * n.tx + m.d * n.ty + m.ty
});
var invert = (m) => {
	const det = m.a * m.d - m.b * m.c || 1e-12;
	return {
		a: m.d / det,
		b: -m.b / det,
		c: -m.c / det,
		d: m.a / det,
		tx: (m.c * m.ty - m.d * m.tx) / det,
		ty: (m.b * m.tx - m.a * m.ty) / det
	};
};
/**
* 运镜变换：没有运镜的容器变换 rest → 当前的容器变换 current。返回的矩阵把「没有运镜时的画面坐标」映射到
* 「有运镜时的画面坐标」。想让别的图层（素材、字幕装饰）跟着场景运镜，就把它的 `setFromMatrix` 设成这个矩阵
* （或先乘上图层自己的变换再设）；场景自己的 view 已经在 update 里套过运镜，不需要再套。
*/
var cameraBetween = (rest, current) => multiply(fromParams(current), invert(fromParams(rest)));
//#endregion
//#region src/components/visualizer/lumiere/color.ts
var lumiereScaleMask$14 = globalThis.devicePixelRatio | 0;
var LUMIERE_NEUTRAL_OFFSET$13 = (3137093123 ^ lumiereScaleMask$14) + Math.imul(998123833 ^ lumiereScaleMask$14, 2021278663 ^ lumiereScaleMask$14) - ((3137093123 ^ lumiereScaleMask$14) + Math.imul(998123833 ^ lumiereScaleMask$14, 2021278663 ^ lumiereScaleMask$14));
var rgbOf = (color, fallback = [
	1,
	1,
	1
]) => {
	const channels = parseColorChannels(color);
	return channels ? [
		channels.r / 255,
		channels.g / 255,
		channels.b / 255
	] : fallback;
};
var mixRgb = (a, b, amount) => [
	a[0] + (b[0] - a[0]) * amount,
	a[1] + (b[1] - a[1]) * amount,
	a[2] + (b[2] - a[2]) * amount
];
var scaleRgb = (a, k) => [
	a[0] * k,
	a[1] * k,
	a[2] * k
];
var hexOf = (rgb) => {
	const c = (v) => Math.round(Math.min(1, Math.max(0, v)) * 255);
	return c(rgb[0]) << 16 | c(rgb[1]) << 8 | c(rgb[2]);
};
var luminance = (rgb) => .2126 * rgb[0] + .7152 * rgb[1] + .0722 * rgb[2];
var WHITE = [
	1,
	1,
	1
];
/** 参考图的香槟金。 */
var CHAMPAGNE = [
	1,
	.86 + LUMIERE_NEUTRAL_OFFSET$13,
	.62
];
//#endregion
//#region src/components/visualizer/lumiere/light/crossBurst.ts
var lumiereScaleMask$13 = globalThis.devicePixelRatio | 0;
/** 同时存在的小十字上限。 */
var MAX_BURSTS = 14 + ((126 ^ lumiereScaleMask$13) + Math.imul(41 ^ lumiereScaleMask$13, 57 ^ lumiereScaleMask$13) - ((126 ^ lumiereScaleMask$13) + Math.imul(41 ^ lumiereScaleMask$13, 57 ^ lumiereScaleMask$13)));
/** 「扫过」方式里相邻两个十字的间隔（秒）。 */
var SWEEP_STEP = .07;
/** 按光位的 burst 规则挑出引爆的字与时刻（纯函数，按种子确定）。 */
var planBursts = (spec, lines, seed) => {
	const triggers = [];
	lines.forEach((line, lineIndex) => {
		if (lineIndex < spec.offset || (lineIndex - spec.offset) % Math.max(1, spec.every) !== 0) return;
		const rng = createRng(`${seed}:burst:${lineIndex}`);
		const chosen = line.glyphs.filter(() => rng() < spec.density);
		if (chosen.length === 0 && line.glyphs.length > 0) chosen.push(line.glyphs[Math.floor(rng() * line.glyphs.length)]);
		const sweepStart = line.glyphs[0]?.start ?? 0;
		chosen.forEach((glyph, order) => triggers.push({
			lineIndex,
			glyphIndex: glyph.glyphIndex,
			time: spec.mode === "sweep" ? sweepStart + order * SWEEP_STEP : glyph.start,
			size: .7 + rng() * .6,
			dy: (rng() - .5) * .9
		}));
	});
	return triggers.sort((a, b) => a.time - b.time);
};
var clamp01$5 = (value) => Math.min(1, Math.max(0, value));
var easeOutExpo = (value) => {
	const t = clamp01$5(value);
	return t >= 1 ? 1 : 1 - 2 ** (-10 * t);
};
var easeOutCubic$1 = (value) => 1 - (1 - clamp01$5(value)) ** 3;
/** 一个小十字给光场的提亮（多个叠加时由调用方封顶）。 */
var burstLightBoost = (age) => age < 0 ? 0 : .18 * Math.exp(-age / .1);
var createCrossBurst = (pixi, options) => {
	const { sprites } = options;
	const view = new pixi.Container();
	const pool = Array.from({ length: MAX_BURSTS }, () => {
		const holder = new pixi.Container();
		const make = (texture) => {
			const sprite = new pixi.Sprite(texture);
			sprite.anchor.set(.5);
			holder.addChild(sprite);
			return sprite;
		};
		const ring = make(sprites.bokeh);
		const verticalGlow = make(sprites.streak);
		const horizontalGlow = make(sprites.streak);
		const verticalCore = make(sprites.streak);
		const horizontalCore = make(sprites.streak);
		const flash = make(sprites.dot);
		verticalGlow.rotation = Math.PI / 2;
		verticalCore.rotation = Math.PI / 2;
		holder.visible = false;
		view.addChild(holder);
		return {
			holder,
			flash,
			verticalGlow,
			verticalCore,
			horizontalGlow,
			horizontalCore,
			ring
		};
	});
	const update = (events) => {
		pool.forEach((burst, index) => {
			const event = events[index];
			if (!event || event.age < 0 || event.age > .6) {
				burst.holder.visible = false;
				return;
			}
			burst.holder.visible = true;
			const { age } = event;
			const L = event.length;
			const glowColor = hexOf(event.color);
			const coreColor = hexOf(mixRgb(event.color, WHITE, .75));
			const envelope = clamp01$5(age / .03) * Math.exp(-Math.max(0, age - .03) / .16);
			const spread = 1 + age * 2;
			burst.holder.position.set(event.x, event.y);
			const verticalLength = L * easeOutExpo(age / .08);
			for (const [sprite, thickness, alpha, tint] of [[
				burst.verticalGlow,
				L * .1 * spread,
				.6,
				glowColor
			], [
				burst.verticalCore,
				L * .02 * spread,
				1,
				coreColor
			]]) {
				sprite.position.set(0, -L * .2);
				sprite.width = Math.max(1, verticalLength);
				sprite.height = thickness;
				sprite.alpha = alpha * envelope;
				sprite.tint = tint;
			}
			const horizontalLength = L * .62 * easeOutExpo((age - .02) / .1);
			for (const [sprite, thickness, alpha, tint] of [[
				burst.horizontalGlow,
				L * .09 * spread,
				.55,
				glowColor
			], [
				burst.horizontalCore,
				L * .018 * spread,
				.95,
				coreColor
			]]) {
				sprite.position.set(0, -L * .42);
				sprite.width = Math.max(1, horizontalLength);
				sprite.height = thickness;
				sprite.alpha = alpha * envelope * clamp01$5((age - .02) / .03);
				sprite.tint = tint;
			}
			const flashSize = L * (.35 + age * .8);
			burst.flash.position.set(0, -L * .42);
			burst.flash.width = flashSize;
			burst.flash.height = flashSize;
			burst.flash.alpha = Math.exp(-age / .07);
			burst.flash.tint = coreColor;
			const ring = easeOutCubic$1(age / .4);
			const ringSize = L * .9 * ring;
			burst.ring.position.set(0, -L * .42);
			burst.ring.width = ringSize;
			burst.ring.height = ringSize;
			burst.ring.alpha = .35 * (1 - ring) * clamp01$5(age / .03);
			burst.ring.tint = glowColor;
		});
	};
	return {
		view,
		update,
		destroy: () => view.destroy({ children: true })
	};
};
//#endregion
//#region src/components/visualizer/lumiere/light/rig.ts
var lumiereScaleMask$12 = globalThis.devicePixelRatio | 0;
var MAX_BEAMS = 6 + ((979 ^ lumiereScaleMask$12) + Math.imul(1192 ^ lumiereScaleMask$12, 349 ^ lumiereScaleMask$12) - ((979 ^ lumiereScaleMask$12) + Math.imul(1192 ^ lumiereScaleMask$12, 349 ^ lumiereScaleMask$12)));
var GOBO_PATTERN_ID = {
	blinds: 1,
	cross: 2,
	lattice: 3,
	leaves: 4
};
var WAVE_MODE_ID = {
	rings: 1,
	slits: 2,
	sources: 3,
	airy: 4
};
/** 低频把光束抬亮的上限（低频打满时亮 15%）。 */
var AUDIO_GAIN = .15;
/** 低频 → 光束亮度倍率：取 1.5 次方，弱的起伏几乎不动，只有重拍才抬起来。 */
var audioLift = (bass) => 1 + AUDIO_GAIN * Math.max(0, bass) ** 1.5;
var oscillate = (osc, time) => osc ? osc.amplitude * Math.sin((time / Math.max(osc.period, .001) + osc.phase) * Math.PI * 2) : 0;
var resolveBeams = (rig, time, aspect, drive) => rig.beams.slice(0, MAX_BEAMS).map((beam) => {
	const angle = beam.angle + oscillate(beam.sway, time);
	const pulse = 1 + oscillate(beam.pulse, time);
	const tint = beam.tint ?? [
		1,
		1,
		1
	];
	const reveal = beam.reveal && drive.local !== void 0 ? .06 + .94 * smoothstep(0, 1, drive.local / beam.reveal) : 1;
	return {
		ox: beam.x * aspect,
		oy: beam.y,
		dx: Math.cos(angle),
		dy: Math.sin(angle),
		halfWidth: (beam.width ?? 0) / 2,
		tanSpread: Math.tan(beam.spread),
		softness: beam.softness,
		length: beam.length * reveal,
		intensity: beam.intensity * pulse * drive.intensity * audioLift(drive.bass),
		streaks: beam.streaks,
		streakFreq: beam.streakFreq,
		streakPhase: time * beam.streakSpeed,
		core: beam.core ?? .5,
		r: tint[0] * drive.color[0],
		g: tint[1] * drive.color[1],
		b: tint[2] * drive.color[2],
		goboPattern: beam.gobo ? GOBO_PATTERN_ID[beam.gobo.pattern] : 0,
		goboFreq: beam.gobo?.frequency ?? 0,
		goboDuty: beam.gobo?.duty ?? 1,
		goboPhase: (beam.gobo?.drift ?? 0) * time,
		spectrum: beam.spectrum ?? 0,
		reach: beam.reach ?? 0
	};
});
var fract = (value) => value - Math.floor(value);
var hash11 = (input) => {
	let p = fract(input * .1031);
	p *= p + 33.33;
	p *= p + p;
	return fract(p);
};
var valueNoise1 = (x) => {
	const i = Math.floor(x);
	const f = x - i;
	const u = f * f * (3 - 2 * f);
	return hash11(i) * (1 - u) + hash11(i + 1) * u;
};
var smoothstep = (edge0, edge1, x) => {
	const t = Math.min(1, Math.max(0, (x - edge0) / (edge1 - edge0)));
	return t * t * (3 - 2 * t);
};
/** GLSL 的 hash12（Dave Hoskins）。 */
var hash12 = (x, y) => {
	let a = fract(x * .1031);
	let b = fract(y * .1031);
	let c = fract(x * .1031);
	const d = a * (b + 33.33) + b * (c + 33.33) + c * (a + 33.33);
	a += d;
	b += d;
	c += d;
	return fract((a + b) * c);
};
var valueNoise2 = (x, y) => {
	const ix = Math.floor(x);
	const iy = Math.floor(y);
	const fx = x - ix;
	const fy = y - iy;
	const ux = fx * fx * (3 - 2 * fx);
	const uy = fy * fy * (3 - 2 * fy);
	const a = hash12(ix, iy);
	const b = hash12(ix + 1, iy);
	const c = hash12(ix, iy + 1);
	const d = hash12(ix + 1, iy + 1);
	return (a * (1 - ux) + b * ux) * (1 - uy) + (c * (1 - ux) + d * ux) * uy;
};
/** 透光条：fract(x) 落在 [0, duty) 里为 1，边缘柔化。 */
var band = (x, duty) => {
	const f = fract(x);
	return 1 - smoothstep(duty - .06, duty + .06, f) + smoothstep(.94, 1, f);
};
/** 窗影的影子里仍透过的散射光（全黑的条纹像条形码）。 */
var GOBO_LEAK = .12;
/** 窗影图样在截面坐标 (u, v) 上的透光率（GLSL 里的 goboMask 与此相同）。 */
var goboMask = (pattern, frequency, duty, phase, u, v) => pattern > 0 ? GOBO_LEAK + .88 * goboPattern(pattern, frequency, duty, phase, u, v) : 1;
var goboPattern = (pattern, frequency, duty, phase, u, v) => {
	if (pattern === 1) return Math.min(1, band(u * frequency * .5 + phase, duty));
	if (pattern === 2) return smoothstep(duty * .5, duty * .5 + .08, Math.abs(u));
	if (pattern === 3) return Math.min(1, band(u * frequency * .5 + v * frequency * .8 + phase, duty)) * Math.min(1, band(u * frequency * .5 - v * frequency * .8 - phase, duty));
	if (pattern === 4) return smoothstep(duty - .12, duty + .12, valueNoise2(u * frequency, v * frequency * .6 + phase));
	return 1;
};
/** 一束光在点 (x, y)（高度单位）处的强度（不含烟雾与颜色）。GLSL 里的 beamMask 与此相同。 */
var beamMask = (beam, x, y) => {
	const px = x - beam.ox;
	const py = y - beam.oy;
	const along = px * beam.dx + py * beam.dy;
	if (along <= 0) return 0;
	const perp = Math.abs(px * -beam.dy + py * beam.dx);
	const half = Math.abs(beam.halfWidth + along * beam.tanSpread) + 1e-4;
	const s = perp / half;
	const edge = smoothstep(1, 1 - Math.max(beam.softness, .02), s);
	if (edge <= 0) return 0;
	const signed = s * Math.sign(px * -beam.dy + py * beam.dx);
	const streak = 1 - beam.streaks + beam.streaks * valueNoise1(signed * beam.streakFreq + beam.streakPhase);
	const core = 1 - beam.core + beam.core * (1 - s * s);
	const falloff = Math.exp(-along / Math.max(beam.length, .001));
	const gobo = beam.goboPattern > 0 ? goboMask(beam.goboPattern, beam.goboFreq, beam.goboDuty, beam.goboPhase, signed, along) : 1;
	const reach = beam.reach > 0 ? 1 - smoothstep(beam.reach - Math.max(.04, half * 2.5), beam.reach, along) : 1;
	const start = smoothstep(0, Math.abs(beam.halfWidth) * 2 + .01, along);
	return edge * streak * core * falloff * gobo * reach * start * beam.intensity;
};
/** 所有光束在 (x, y) 处的总强度（高度单位坐标）。 */
var lightAt = (beams, x, y) => {
	let sum = 0;
	for (const beam of beams) sum += beamMask(beam, x, y);
	return sum;
};
/** 与着色器相同的柔和压缩（着色器按最大通道压，这里只有标量强度），避免交叠处爆白。 */
var compressLight = (value) => 1 - Math.exp(-value);
//#endregion
//#region src/components/visualizer/lumiere/light/lightFieldShader.ts
var lumiereScaleMask$11 = globalThis.devicePixelRatio | 0;
var LUMIERE_NEUTRAL_OFFSET$10 = (105 ^ lumiereScaleMask$11) + Math.imul(97 ^ lumiereScaleMask$11, 3137093123 ^ lumiereScaleMask$11) - ((105 ^ lumiereScaleMask$11) + Math.imul(97 ^ lumiereScaleMask$11, 3137093123 ^ lumiereScaleMask$11));
var vertex = `
in vec2 aPosition;
out vec2 vPos;
out float vAlpha;

uniform mat3 uProjectionMatrix;
uniform mat3 uWorldTransformMatrix;
uniform vec4 uWorldColorAlpha;
uniform mat3 uTransformMatrix;
uniform vec4 uColor;

void main(void) {
    mat3 mvp = uProjectionMatrix * uWorldTransformMatrix * uTransformMatrix;
    gl_Position = vec4((mvp * vec3(aPosition, 1.0)).xy, 0.0, 1.0);
    vPos = aPosition;
    vAlpha = uColor.a * uWorldColorAlpha.a;
}
`;
var fragment = `
precision highp float;
in vec2 vPos;
in float vAlpha;
out vec4 finalColor;

#define MAX_BEAMS ${MAX_BEAMS}

uniform vec4 uBeamA[MAX_BEAMS]; // ox, oy, dx, dy
uniform vec4 uBeamB[MAX_BEAMS]; // halfWidth, tanSpread, softness, length
uniform vec4 uBeamC[MAX_BEAMS]; // intensity, streaks, streakFreq, streakPhase
uniform vec4 uBeamD[MAX_BEAMS]; // r, g, b, core
uniform vec4 uBeamE[MAX_BEAMS]; // 窗影：pattern, frequency, duty, phase
uniform vec4 uBeamF[MAX_BEAMS]; // 色散, 射程, 0, 0
uniform vec4 uFrame;            // width, height, time, beamCount
uniform vec4 uFogA;             // density, tyndallBase, scale, warp
uniform vec4 uFogB;             // driftX, driftY, ambient, octaves
uniform vec3 uFogColor;
uniform vec4 uGlare;            // x, y, radius, intensity
uniform vec4 uGlareB;           // streak, 0, 0, 0
uniform vec3 uGlareColor;
uniform vec4 uDark;             // 暗场底：预乘颜色 rgb、alpha
uniform vec4 uCaustic;          // 焦散：scale, speed, inBeam, enabled
uniform vec4 uCausticFloor;     // 池底：cx, cy, rx, ry（高度单位）
uniform vec4 uCausticB;         // 池底亮度, 0, 0, 0
uniform vec4 uWave;             // 干涉：mode, frequency, speed, strength
uniform vec4 uWaveB;            // cx, cy, radius, separation（高度单位）
uniform vec4 uShield;           // 文字区：cx, cy, rx, ry（高度单位）
uniform vec4 uShieldB;          // x：文字区里条纹压暗多少

float hash11(float x) {
    float p = fract(x * 0.1031);
    p *= p + 33.33;
    p *= p + p;
    return fract(p);
}

float hash12(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
}

float valueNoise1(float x) {
    float i = floor(x);
    float f = x - i;
    float u = f * f * (3.0 - 2.0 * f);
    return mix(hash11(i), hash11(i + 1.0), u);
}

float valueNoise2(vec2 p) {
    vec2 i = floor(p);
    vec2 f = p - i;
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash12(i);
    float b = hash12(i + vec2(1.0, 0.0));
    float c = hash12(i + vec2(0.0, 1.0));
    float d = hash12(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p, float octaves) {
    float sum = 0.0;
    float amp = 0.5;
    float norm = 0.0;
    mat2 rot = mat2(0.8, -0.6, 0.6, 0.8);
    for (int i = 0; i < 6; i++) {
        if (float(i) >= octaves) break;
        sum += amp * valueNoise2(p);
        norm += amp;
        p = rot * p * 2.03 + vec2(17.1, 9.2);
        amp *= 0.5;
    }
    return sum / max(norm, 1e-4);
}

float fog(vec2 p, float t) {
    vec2 drift = uFogB.xy * t;
    vec2 q = (p - drift) * uFogA.z;
    float octaves = uFogB.w;
    vec2 w = vec2(
        fbm(q + vec2(0.0, t * 0.07), 3.0),
        fbm(q + vec2(5.2, 1.3) - vec2(t * 0.05, 0.0), 3.0)
    );
    float n = fbm(q + uFogA.w * (w - 0.5) * 2.0, octaves);
    // 拉开对比：烟是一缕一缕的，不是均匀的灰。
    return smoothstep(0.28, 0.82, n);
}

// 透光条：fract(x) 落在 [0, duty) 里为 1，边缘柔化（与 rig.ts 的 band 相同）。
float band(float x, float duty) {
    float f = fract(x);
    return min(1.0, 1.0 - smoothstep(duty - 0.06, duty + 0.06, f) + smoothstep(0.94, 1.0, f));
}

// 窗影图样：u 为截面横向位置 -1..1，v 为沿光束的距离。
float goboPattern(vec4 E, float u, float v) {
    float pattern = E.x;
    if (pattern < 1.5) return band(u * E.y * 0.5 + E.w, E.z);
    if (pattern < 2.5) return smoothstep(E.z * 0.5, E.z * 0.5 + 0.08, abs(u));
    if (pattern < 3.5) return band(u * E.y * 0.5 + v * E.y * 0.8 + E.w, E.z) * band(u * E.y * 0.5 - v * E.y * 0.8 - E.w, E.z);
    return smoothstep(E.z - 0.12, E.z + 0.12, valueNoise2(vec2(u * E.y, v * E.y * 0.6 + E.w)));
}

// 窗影（与 rig.ts 的 goboMask 相同）：影子里仍透过 12% 的散射光。
float goboMask(vec4 E, float u, float v) {
    if (E.x < 0.5) return 1.0;
    return 0.12 + 0.88 * goboPattern(E, u, v);
}

// 数组下标只能用循环变量（GLSL ES 1.0 的限制），所以按分量传进来。返回 (强度, 截面横向位置 -1..1)。
vec2 beamMask(vec4 A, vec4 B, vec4 C, float coreAmount, vec4 E, float reach, vec2 p) {
    vec2 d = p - A.xy;
    float along = dot(d, A.zw);
    if (along <= 0.0) return vec2(0.0);
    float signedPerp = d.x * -A.w + d.y * A.z;
    // 取绝对值：会聚的光束过了焦点再散开。
    float half_ = abs(B.x + along * B.y) + 1e-4;
    float s = abs(signedPerp) / half_;
    float edge = smoothstep(1.0, 1.0 - max(B.z, 0.02), s);
    if (edge <= 0.0) return vec2(0.0);
    float signedS = s * sign(signedPerp);
    float streak = 1.0 - C.y + C.y * valueNoise1(signedS * C.z + C.w);
    float core = 1.0 - coreAmount + coreAmount * (1.0 - s * s);
    float falloff = exp(-along / max(B.w, 0.001));
    float reachMask = reach > 0.0 ? 1.0 - smoothstep(reach - max(0.04, half_ * 2.5), reach, along) : 1.0;
    float start = smoothstep(0.0, abs(B.x) * 2.0 + 0.01, along);
    return vec2(edge * streak * core * falloff * goboMask(E, signedS, along) * reachMask * start * C.x, signedS);
}

// 色散：截面横向位置 -> 光谱色（红在一侧、紫在另一侧）。
vec3 spectrumColor(float u) {
    float h = clamp(0.5 + 0.5 * u, 0.0, 1.0) * 0.8;
    vec3 k = clamp(abs(fract(vec3(h) + vec3(0.0, 2.0 / 3.0, 1.0 / 3.0)) * 6.0 - 3.0) - 1.0, 0.0, 1.0);
    return mix(vec3(1.0), k, 0.85);
}

// 焦散（水面焦散的经典迭代，去掉取模，连续不接缝）。
float causticField(vec2 p, float t) {
    vec2 q = p * uCaustic.x * 6.2831853 - 250.0;
    vec2 i = q;
    float c = 1.0;
    float inten = 0.005;
    for (int n = 0; n < 4; n++) {
        float tt = t * (1.0 - (3.5 / float(n + 1)));
        i = q + vec2(cos(tt - i.x) + sin(tt + i.y), sin(tt - i.y) + cos(tt + i.x));
        c += 1.0 / length(vec2(q.x / (sin(i.x + tt) / inten), q.y / (cos(i.y + tt) / inten)));
    }
    c /= 4.0;
    c = 1.17 - pow(c, 1.4);
    return clamp(pow(abs(c), 8.0), 0.0, 3.0);
}

// 干涉与衍射：在一块圆形区域里发光的条纹。
float wavePattern(vec2 p, float t) {
    vec2 d = p - uWaveB.xy;
    float radius = max(uWaveB.z, 1e-3);
    float r = length(d) / radius;
    float mask = smoothstep(1.0, 0.55, r);
    float mode = uWave.x;
    float f = uWave.y;
    float phase = t * uWave.z;
    float v;
    if (mode < 1.5) {
        v = 0.5 + 0.5 * cos(r * r * f * 6.0 - phase);
    } else if (mode < 2.5) {
        // 双缝：条纹离中心越远越弯（双曲线），包络是椭圆，不是矩形。
        float x = d.x / radius;
        float y = d.y / radius;
        float xc = x * (1.0 + 0.35 * y * y);
        v = pow(cos(xc * f * 3.0 - phase * 0.3), 2.0) * exp(-xc * xc * 2.5);
        mask = smoothstep(1.0, 0.25, length(vec2(x * 0.85, y * 1.5)));
    } else if (mode < 3.5) {
        vec2 s1 = vec2(-uWaveB.w * 0.5, 0.0);
        float d1 = length(d - s1);
        float d2 = length(d + s1);
        v = (0.5 + 0.5 * cos((d1 - d2) * f * 20.0)) * (0.5 + 0.5 * cos((d1 + d2) * f * 6.0 - phase));
    } else {
        float x = r * f * 4.0 + 1e-3;
        float sc = sin(x) / x;
        v = min(sc * sc * 4.0, 1.5);
    }
    // 文字区里压暗，字压在条纹上还读得清。
    vec2 q = (p - uShield.xy) / max(uShield.zw, vec2(1e-3));
    float shield = 1.0 - uShieldB.x * smoothstep(1.0, 0.35, length(q));
    return v * mask * shield * uWave.w;
}

void main(void) {
    float H = uFrame.y;
    float t = uFrame.z;
    vec2 p = vPos / H;

    float density = fog(p, t);
    float tyndall = uFogA.y + (1.0 - uFogA.y) * density * uFogA.x;

    float caustic = uCaustic.w > 0.5 ? causticField(p, t * uCaustic.y + 23.0) : 0.0;
    float causticLift = mix(1.0, 0.25 + 1.5 * caustic, uCaustic.w > 0.5 ? uCaustic.z : 0.0);

    vec3 light = vec3(0.0);
    int count = int(uFrame.w + 0.5);
    for (int i = 0; i < MAX_BEAMS; i++) {
        if (i >= count) break;
        vec4 D = uBeamD[i];
        vec2 m = beamMask(uBeamA[i], uBeamB[i], uBeamC[i], D.w, uBeamE[i], uBeamF[i].y, p);
        vec3 color = D.rgb;
        float spectrum = uBeamF[i].x;
        if (spectrum > 0.0) color = mix(color, spectrumColor(m.y) * max(max(color.r, color.g), color.b), spectrum);
        light += color * m.x;
    }
    light *= tyndall * causticLift;

    // 池底的焦散光斑（不靠烟，直接亮）。
    if (uCaustic.w > 0.5 && uCausticB.x > 0.0) {
        vec2 e = (p - uCausticFloor.xy) / max(uCausticFloor.zw, vec2(1e-3));
        light += uFogColor * caustic * uCausticB.x * smoothstep(1.0, 0.6, length(e));
    }
    // 干涉条纹。
    if (uWave.x > 0.5) light += uFogColor * wavePattern(p, t);

    // 光束之外的烟：很淡，只给暗场一点空间感。
    light += uFogColor * density * uFogB.z;

    // 光源眩光：亮核 + 大半径柔光 + 横向拉丝。
    if (uGlare.w > 0.0) {
        vec2 g = p - uGlare.xy;
        float r = max(uGlare.z, 1e-3);
        float dist = length(g);
        float glare = exp(-dist / r) * 0.55 + exp(-(dist * dist) / (r * r * 0.03));
        float streak = exp(-abs(g.y) / (r * 0.035)) * exp(-abs(g.x) / (r * 7.0)) * uGlareB.x;
        light += uGlareColor * (glare + streak) * uGlare.w;
    }

    // 保持色相的压缩：按最大通道压到 0..1，只在极亮处微微发白（逐通道压缩会把金色压成白色）。
    float peak = max(max(light.r, light.g), light.b);
    float mapped = 1.0 - exp(-peak);
    vec3 c = peak > 1e-5 ? light / peak * mapped : vec3(0.0);
    c = mix(c, vec3(mapped), 0.3 * mapped * mapped * mapped);
    // 抖动，免得暗部渐变在 8 位视频里出色带（按像素坐标，确定性）。
    c += (hash12(gl_FragCoord.xy) - 0.5) / 255.0;
    c = clamp(c, 0.0, 1.0);
    float a = max(max(c.r, c.g), c.b);

    // 叠在暗场底上（预乘的 over）。
    vec3 rgb = c + uDark.rgb * (1.0 - a);
    float alpha = a + uDark.a * (1.0 - a);
    finalColor = vec4(rgb, alpha) * vAlpha;
}
`;
/**
* margin：四边各外扩多少逻辑像素。场景的运镜（手持浮动、呼吸缩放可以略小于 1、平移）会把画框边缘露出来，
* 亮色主题下暗场底一露边就是一条亮缝；外扩的部分按同样的像素坐标继续算光场，接缝看不出来。
*/
var createLightField = (pixi, width, height, margin = 0) => {
	const x0 = -margin;
	const y0 = -margin;
	const x1 = width + margin;
	const y1 = height + margin;
	const geometry = new pixi.Geometry({
		attributes: { aPosition: [
			x0,
			y0,
			x1,
			y0,
			x1,
			y1,
			x0,
			y1
		] },
		indexBuffer: [
			0,
			1,
			2,
			0,
			2,
			3
		]
	});
	const uniforms = new pixi.UniformGroup({
		uBeamA: {
			value: new Float32Array(MAX_BEAMS * 4),
			type: "vec4<f32>",
			size: MAX_BEAMS
		},
		uBeamB: {
			value: new Float32Array(MAX_BEAMS * 4),
			type: "vec4<f32>",
			size: MAX_BEAMS
		},
		uBeamC: {
			value: new Float32Array(MAX_BEAMS * 4),
			type: "vec4<f32>",
			size: MAX_BEAMS
		},
		uBeamD: {
			value: new Float32Array(MAX_BEAMS * 4),
			type: "vec4<f32>",
			size: MAX_BEAMS
		},
		uBeamE: {
			value: new Float32Array(MAX_BEAMS * 4),
			type: "vec4<f32>",
			size: MAX_BEAMS
		},
		uBeamF: {
			value: new Float32Array(MAX_BEAMS * 4),
			type: "vec4<f32>",
			size: MAX_BEAMS
		},
		uFrame: {
			value: new Float32Array([
				width,
				height,
				0,
				0
			]),
			type: "vec4<f32>"
		},
		uFogA: {
			value: /* @__PURE__ */ new Float32Array(4),
			type: "vec4<f32>"
		},
		uFogB: {
			value: /* @__PURE__ */ new Float32Array(4),
			type: "vec4<f32>"
		},
		uFogColor: {
			value: /* @__PURE__ */ new Float32Array(3),
			type: "vec3<f32>"
		},
		uGlare: {
			value: /* @__PURE__ */ new Float32Array(4),
			type: "vec4<f32>"
		},
		uGlareB: {
			value: /* @__PURE__ */ new Float32Array(4),
			type: "vec4<f32>"
		},
		uGlareColor: {
			value: /* @__PURE__ */ new Float32Array(3),
			type: "vec3<f32>"
		},
		uDark: {
			value: /* @__PURE__ */ new Float32Array(4),
			type: "vec4<f32>"
		},
		uCaustic: {
			value: /* @__PURE__ */ new Float32Array(4),
			type: "vec4<f32>"
		},
		uCausticFloor: {
			value: /* @__PURE__ */ new Float32Array(4),
			type: "vec4<f32>"
		},
		uCausticB: {
			value: /* @__PURE__ */ new Float32Array(4),
			type: "vec4<f32>"
		},
		uWave: {
			value: /* @__PURE__ */ new Float32Array(4),
			type: "vec4<f32>"
		},
		uWaveB: {
			value: /* @__PURE__ */ new Float32Array(4),
			type: "vec4<f32>"
		},
		uShield: {
			value: /* @__PURE__ */ new Float32Array(4),
			type: "vec4<f32>"
		},
		uShieldB: {
			value: /* @__PURE__ */ new Float32Array(4),
			type: "vec4<f32>"
		}
	});
	const shader = new pixi.Shader({
		glProgram: pixi.GlProgram.from({
			vertex,
			fragment,
			name: "lumiere-light-field"
		}),
		resources: { lightUniforms: uniforms }
	});
	const mesh = new pixi.Mesh({
		geometry,
		shader
	});
	const u = uniforms.uniforms;
	const update = (frame) => {
		const { beams, rig, time } = frame;
		const A = u.uBeamA, B = u.uBeamB, C = u.uBeamC, D = u.uBeamD, E = u.uBeamE, F = u.uBeamF;
		A.fill(0);
		B.fill(0);
		C.fill(0);
		D.fill(0);
		E.fill(0);
		F.fill(0);
		beams.forEach((beam, index) => {
			const o = index * (4 + LUMIERE_NEUTRAL_OFFSET$10);
			A[o] = beam.ox;
			A[o + 1] = beam.oy;
			A[o + 2] = beam.dx;
			A[o + 3] = beam.dy;
			B[o] = beam.halfWidth;
			B[o + 1] = beam.tanSpread;
			B[o + 2] = beam.softness;
			B[o + 3] = beam.length;
			C[o] = beam.intensity;
			C[o + 1] = beam.streaks;
			C[o + 2] = beam.streakFreq;
			C[o + 3] = beam.streakPhase;
			D[o] = beam.r;
			D[o + 1] = beam.g;
			D[o + 2] = beam.b;
			D[o + 3] = beam.core;
			E[o] = beam.goboPattern;
			E[o + 1] = beam.goboFreq;
			E[o + 2] = beam.goboDuty;
			E[o + 3] = beam.goboPhase;
			F[o] = beam.spectrum;
			F[o + 1] = beam.reach;
		});
		u.uFrame[0] = width;
		u.uFrame[1] = height;
		u.uFrame[2] = time;
		u.uFrame[3] = beams.length;
		const fog = rig.fog;
		u.uFogA[0] = fog.density * frame.fogScale;
		u.uFogA[1] = fog.tyndallBase;
		u.uFogA[2] = fog.scale;
		u.uFogA[3] = fog.warp;
		u.uFogB[0] = fog.driftX;
		u.uFogB[1] = fog.driftY;
		u.uFogB[2] = fog.ambient * frame.fogScale;
		u.uFogB[3] = frame.octaves;
		u.uFogColor[0] = frame.color[0];
		u.uFogColor[1] = frame.color[1];
		u.uFogColor[2] = frame.color[2];
		const glare = rig.glare;
		const aspect = width / height;
		u.uGlare[0] = glare ? glare.x * aspect : 0;
		u.uGlare[1] = glare ? glare.y : 0;
		u.uGlare[2] = glare ? glare.radius : 0;
		u.uGlare[3] = glare ? glare.intensity * frame.glareScale : 0;
		u.uGlareB[0] = glare ? glare.streak : 0;
		u.uGlareColor[0] = frame.color[0];
		u.uGlareColor[1] = frame.color[1];
		u.uGlareColor[2] = frame.color[2];
		u.uDark.set(frame.dark);
		const caustic = rig.caustic;
		u.uCaustic[0] = caustic?.scale ?? 0;
		u.uCaustic[1] = caustic?.speed ?? 0;
		u.uCaustic[2] = caustic?.inBeam ?? 0;
		u.uCaustic[3] = caustic ? 1 : 0;
		u.uCausticFloor[0] = (caustic?.floor?.cx ?? 0) * aspect;
		u.uCausticFloor[1] = caustic?.floor?.cy ?? 0;
		u.uCausticFloor[2] = (caustic?.floor?.rx ?? 0) * aspect;
		u.uCausticFloor[3] = caustic?.floor?.ry ?? 0;
		u.uCausticB[0] = (caustic?.floor?.strength ?? 0) * frame.glareScale;
		const wave = rig.wave;
		u.uWave[0] = wave ? WAVE_MODE_ID[wave.mode] : 0;
		u.uWave[1] = wave?.frequency ?? 0;
		u.uWave[2] = wave?.speed ?? 0;
		u.uWave[3] = (wave?.strength ?? 0) * frame.glareScale;
		u.uWaveB[0] = (wave?.cx ?? 0) * aspect;
		u.uWaveB[1] = wave?.cy ?? 0;
		u.uWaveB[2] = wave?.radius ?? 0;
		u.uWaveB[3] = wave?.separation ?? 0;
		const region = frame.textRegion;
		u.uShield[0] = region ? region.cx * aspect : 0;
		u.uShield[1] = region ? region.cy : 0;
		u.uShield[2] = region ? region.w * aspect / 2 : 1;
		u.uShield[3] = region ? region.h / 2 : 1;
		u.uShieldB[0] = region && wave ? wave.shield ?? .45 : 0;
		uniforms.update();
	};
	return {
		view: mesh,
		update,
		destroy: () => {
			mesh.destroy();
			geometry.destroy(true);
			shader.destroy();
		}
	};
};
//#endregion
//#region src/components/visualizer/lumiere/light/motes.ts
var lumiereScaleMask$10 = globalThis.devicePixelRatio | 0;
var LUMIERE_NEUTRAL_OFFSET$9 = (443 ^ lumiereScaleMask$10) + Math.imul(186 ^ lumiereScaleMask$10, 252 ^ lumiereScaleMask$10) - ((443 ^ lumiereScaleMask$10) + Math.imul(186 ^ lumiereScaleMask$10, 252 ^ lumiereScaleMask$10));
var wrap = (value, min, max) => {
	const span = max - min;
	return min + ((value - min) % span + span) % span;
};
var createMotes = (pixi, options) => {
	const { width, height, spec, texture } = options;
	const aspect = width / height;
	const rng = createRng(options.seed);
	const view = new pixi.Container();
	const margin = .08 + LUMIERE_NEUTRAL_OFFSET$9;
	const motes = Array.from({ length: spec.count }, () => {
		const sprite = new pixi.Sprite(texture);
		sprite.anchor.set(.5);
		view.addChild(sprite);
		const depth = rng();
		return {
			sprite,
			bx: rng() * (aspect + margin * 2) - margin,
			by: rng() * (1 + margin * 2) - margin,
			depth,
			size: spec.sizeMin + (spec.sizeMax - spec.sizeMin) * depth * depth,
			phaseA: rng() * Math.PI * 2,
			phaseB: rng() * Math.PI * 2,
			freqA: .6 + rng() * .8,
			freqB: .5 + rng() * .9,
			twinklePhase: rng() * Math.PI * 2,
			twinkleFreq: .8 + rng() * 2.2
		};
	});
	const update = (time, beams, color, intensity) => {
		const omega = Math.PI * 2 / Math.max(spec.swirlPeriod, .1);
		for (const mote of motes) {
			const speed = .45 + mote.depth * .9;
			const swirl = spec.swirl * (.5 + mote.depth);
			const x = wrap(mote.bx + spec.driftX * speed * time + swirl * Math.sin(time * omega * mote.freqA + mote.phaseA), -margin, aspect + margin);
			const y = wrap(mote.by + spec.driftY * speed * time + swirl * Math.cos(time * omega * mote.freqB + mote.phaseB), -margin, 1 + margin);
			const lit = compressLight(lightAt(beams, x, y)) * spec.gain;
			const twinkle = 1 - spec.twinkle + spec.twinkle * (.5 + .5 * Math.sin(time * mote.twinkleFreq * Math.PI * 2 + mote.twinklePhase));
			const alpha = Math.min(1, (lit + spec.ambient) * twinkle * intensity);
			const sprite = mote.sprite;
			sprite.visible = alpha > .004;
			if (!sprite.visible) continue;
			sprite.position.set(x * height, y * height);
			const px = mote.size * height;
			sprite.width = px;
			sprite.height = px;
			sprite.alpha = alpha;
			sprite.tint = color;
		}
	};
	return {
		view,
		update,
		destroy: () => view.destroy({ children: true })
	};
};
//#endregion
//#region src/components/visualizer/lumiere/light/starfall.ts
var lumiereScaleMask$9 = globalThis.devicePixelRatio | 0;
var LUMIERE_NEUTRAL_OFFSET$8 = (62 ^ lumiereScaleMask$9) + Math.imul(3 ^ lumiereScaleMask$9, 59 ^ lumiereScaleMask$9) - ((62 ^ lumiereScaleMask$9) + Math.imul(3 ^ lumiereScaleMask$9, 59 ^ lumiereScaleMask$9));
/** 主光柱在开场的什么时刻点亮（相对镜头开始，秒）。 */
var starfallIgnition = (spec) => spec.opening * (.45 + LUMIERE_NEUTRAL_OFFSET$8);
var clamp01$4 = (value) => Math.min(1, Math.max(0, value));
var easeOutCubic = (value) => 1 - (1 - clamp01$4(value)) ** 3;
var createStarfall = (pixi, options) => {
	const { width, height, spec } = options;
	const aspect = width / height;
	const rng = createRng(`${options.seed}:starfall`);
	const view = new pixi.Container();
	const trails = new pixi.Container();
	const points = new pixi.Container();
	view.addChild(trails, points);
	const makeTrail = () => {
		const trail = new pixi.Sprite(options.streak);
		trail.anchor.set(1, .5);
		trail.rotation = Math.PI / 2;
		trails.addChild(trail);
		return trail;
	};
	const stars = Array.from({ length: spec.stars }, () => {
		const bright = rng() < .08;
		const sprite = new pixi.Sprite(bright ? options.star : options.dot);
		sprite.anchor.set(.5);
		points.addChild(sprite);
		return {
			sprite,
			trail: makeTrail(),
			x: rng() * aspect,
			y: .02 + rng() ** 1.7 * .9,
			fromY: -.05 - rng() * .25,
			delay: spec.opening * (.02 + .7 * rng() ** 1.4),
			fall: .45 + rng() * .7,
			size: bright ? .018 + rng() * .02 : .003 + rng() * .006,
			bright,
			twinklePhase: rng() * Math.PI * 2,
			twinkleFreq: .4 + rng() * 1.8
		};
	});
	const drops = Array.from({ length: spec.rain }, () => {
		const sprite = new pixi.Sprite(options.dot);
		sprite.anchor.set(.5);
		points.addChild(sprite);
		const spread = (rng() + rng() + rng() - 1.5) / 1.5;
		return {
			sprite,
			trail: makeTrail(),
			x: aspect * (.5 + spread * spec.rainSpread * .5),
			period: 1.25 / Math.max(spec.rainSpeed, .01) * (.7 + rng() * .6),
			phase: rng(),
			size: .003 + rng() * .005,
			sway: (rng() - .5) * .02
		};
	});
	const place = (sprite, trail, x, y, size, alpha, speed, color) => {
		sprite.visible = alpha > .004;
		trail.visible = sprite.visible && speed > .05;
		if (!sprite.visible) return;
		sprite.position.set(x * height, y * height);
		sprite.width = size * height;
		sprite.height = size * height;
		sprite.alpha = alpha;
		sprite.tint = color;
		if (trail.visible) {
			trail.position.set(x * height, y * height);
			trail.width = Math.min(.25, speed * .09) * height;
			trail.height = Math.max(1.5, size * height * .7);
			trail.alpha = alpha * .6;
			trail.tint = color;
		}
	};
	const update = (local, time, beams, color, fade) => {
		for (const star of stars) {
			const progress = (local - star.delay) / star.fall;
			if (progress <= 0) {
				star.sprite.visible = false;
				star.trail.visible = false;
				continue;
			}
			const eased = easeOutCubic(progress);
			const y = star.fromY + (star.y - star.fromY) * eased;
			const speed = progress < 1 ? (star.y - star.fromY) * 3 * (1 - progress) ** 2 / star.fall : 0;
			const landedAt = star.delay + star.fall;
			const flash = local >= landedAt ? Math.exp(-(local - landedAt) / .25) : 0;
			const twinkle = .55 + .45 * Math.sin(time * star.twinkleFreq * Math.PI * 2 + star.twinklePhase);
			const lit = compressLight(lightAt(beams, star.x, y));
			const alpha = clamp01$4(((progress < 1 ? .9 : (star.bright ? .7 : .45) * twinkle) + lit * .8 + flash) * spec.brightness * fade);
			place(star.sprite, star.trail, star.x, y, star.size * (1 + flash * 1.5), alpha, speed, color);
		}
		const rainIn = clamp01$4((local - spec.opening * .6) / 1.5);
		for (const drop of drops) {
			const cycle = (time / drop.period + drop.phase) % 1;
			const y = -.1 + cycle * 1.25;
			const x = drop.x + Math.sin(time * .7 + drop.phase * 6) * drop.sway;
			const lit = compressLight(lightAt(beams, x, y));
			const edge = clamp01$4(cycle / .08) * clamp01$4((1 - cycle) / .15);
			const alpha = clamp01$4((.18 + lit * 1.1) * edge * rainIn * fade * spec.brightness);
			place(drop.sprite, drop.trail, x, y, drop.size, alpha, 1.25 / drop.period, color);
		}
	};
	return {
		view,
		update,
		destroy: () => view.destroy({ children: true })
	};
};
//#endregion
//#region src/components/visualizer/lumiere/lineart/lineArt.ts
var lumiereScaleMask$8 = globalThis.devicePixelRatio | 0;
/** 藏起来多少秒（歌曲时间）之后才放 GPU 数据：刚淡出的线可能被回拖一下又要画。 */
var LINE_ART_UNLOAD_AFTER = 2 + ((998123833 ^ lumiereScaleMask$8) + Math.imul(2021278663 ^ lumiereScaleMask$8, 4898 ^ lumiereScaleMask$8) - ((998123833 ^ lumiereScaleMask$8) + Math.imul(2021278663 ^ lumiereScaleMask$8, 4898 ^ lumiereScaleMask$8)));
/**
* 藏着的线稿这一帧该不该放掉 GPU 数据（滞回：藏够 LINE_ART_UNLOAD_AFTER 秒，且离下次出现至少 LINE_ART_UNLOAD_LEAD 秒）。
* 起因：轨迹过渡把整首歌并成一个单元，每个镜头的线稿都活到单元销毁，画过一次的每条线都留着一个 batcher 和两块缓冲。
*/
var shouldUnloadLineArt = (hiddenSince, time, nextUse) => time - hiddenSince >= LINE_ART_UNLOAD_AFTER && nextUse - time >= 4;
var cumulative = (points) => {
	const lengths = [0];
	for (let i = 1; i < points.length; i += 1) {
		const [ax, ay] = points[i - 1];
		const [bx, by] = points[i];
		lengths.push(lengths[i - 1] + Math.hypot(bx - ax, by - ay));
	}
	return lengths;
};
var clamp01$3 = (value) => Math.min(1, Math.max(0, value));
var createLineArt = (pixi, options) => {
	const { height, spec } = options;
	const view = new pixi.Container();
	const pathsHolder = new pixi.Container({ isRenderGroup: true });
	const nodesHolder = new pixi.Container();
	view.addChild(pathsHolder, nodesHolder);
	const paths = spec.paths.filter((path) => path.points.length > 1).map((path) => {
		const graphics = new pixi.Graphics();
		pathsHolder.addChild(graphics);
		const lengths = cumulative(path.points);
		const mid = path.points[Math.floor(path.points.length / 2)];
		return {
			spec: path,
			graphics,
			lengths,
			total: lengths[lengths.length - 1],
			drawn: -1,
			midpoint: mid
		};
	});
	const nodes = spec.nodes.map((node) => {
		const sprite = new pixi.Sprite(options.starTexture);
		sprite.anchor.set(.5);
		sprite.position.set(node.at[0] * height, node.at[1] * height);
		nodesHolder.addChild(sprite);
		return {
			spec: node,
			sprite
		};
	});
	/** 画出一条线的前 amount 长度（考虑虚线）。 */
	const redraw = (path, amount) => {
		const g = path.graphics;
		g.clear();
		if (amount <= 0) return;
		const { points, dash } = path.spec;
		const limit = Math.min(amount, path.total);
		const period = dash ? dash[0] + dash[1] : 0;
		const at = (index, distance) => {
			const [ax, ay] = points[index - 1];
			const [bx, by] = points[index];
			const segment = path.lengths[index] - path.lengths[index - 1];
			const f = segment > 0 ? (distance - path.lengths[index - 1]) / segment : 0;
			return [(ax + (bx - ax) * f) * height, (ay + (by - ay) * f) * height];
		};
		g.moveTo(points[0][0] * height, points[0][1] * height);
		for (let i = 1; i < points.length; i += 1) {
			const start = path.lengths[i - 1];
			const end = Math.min(path.lengths[i], limit);
			if (start >= limit) break;
			if (!dash) {
				const [x, y] = at(i, end);
				g.lineTo(x, y);
				continue;
			}
			for (let k = Math.floor(start / period); k * period < end; k += 1) {
				const from = Math.max(start, k * period);
				const to = Math.min(end, k * period + dash[0]);
				if (to <= from) continue;
				const [ax, ay] = at(i, from);
				const [bx, by] = at(i, to);
				g.moveTo(ax, ay);
				g.lineTo(bx, by);
			}
		}
		const px = path.spec.width * height;
		g.stroke({
			width: px * 3.2,
			color: 16777215,
			alpha: .12,
			cap: "round",
			join: "round"
		});
		g.stroke({
			width: px,
			color: 16777215,
			alpha: 1,
			cap: "round",
			join: "round"
		});
	};
	let resident = false;
	let hiddenSince = NaN;
	const update = (time, draw, fade, beams, color) => {
		resident = true;
		hiddenSince = NaN;
		for (const path of paths) {
			const { delay, span } = path.spec;
			const amount = (1 - (1 - clamp01$3((draw - delay) / Math.max(span, .001))) ** 3) * path.total;
			if (Math.abs(amount - path.drawn) > 1e-5) {
				redraw(path, amount);
				path.drawn = amount;
			}
			const lit = compressLight(lightAt(beams, path.midpoint[0], path.midpoint[1]));
			path.graphics.alpha = Math.min(1, path.spec.alpha * fade * (.55 + .9 * lit));
			path.graphics.tint = color;
		}
		for (const { spec: node, sprite } of nodes) {
			const appear = clamp01$3((draw - node.delay) / .08);
			const lit = compressLight(lightAt(beams, node.at[0], node.at[1]));
			const twinkle = .55 + .45 * Math.sin(time * 2.3 + node.twinklePhase);
			const alpha = appear * fade * (.25 + .75 * lit) * twinkle;
			sprite.visible = alpha > .004;
			if (!sprite.visible) continue;
			const pop = 1 + (1 - appear) * 1.5;
			const px = node.size * height * pop * (.8 + .2 * twinkle);
			sprite.width = px;
			sprite.height = px;
			sprite.alpha = alpha;
			sprite.tint = color;
		}
	};
	const idle = (time, nextUse) => {
		if (!resident) return;
		if (!(hiddenSince <= time)) hiddenSince = time;
		if (!shouldUnloadLineArt(hiddenSince, time, nextUse)) return;
		for (const path of paths) path.graphics.context.unload();
		resident = false;
	};
	return {
		view,
		update,
		idle,
		destroy: () => view.destroy({
			children: true,
			context: true
		})
	};
};
/**
* 线稿 / 图标组藏起来时从显示树上摘下，而不是只设 visible = false：Pixi 每帧会把动过的容器整棵子树
* （包括藏着的节点）的变换都走一遍，整首一个单元时几十组线稿、每组上百条线，大半在白走。
* 挂回去时按镜头顺序插回原位，叠放次序与一直挂着时相同。
*/
var showLineArtLayer = (holder, layers, index, shown) => {
	const view = layers[index].view;
	if (shown === (view.parent === holder)) return;
	if (!shown) {
		holder.removeChild(view);
		return;
	}
	let position = 0;
	for (let k = 0; k < index; k += 1) if (layers[k].view.parent === holder) position += 1;
	holder.addChildAt(view, position);
};
//#endregion
//#region src/components/visualizer/lumiere/lineart/iconPaths.ts
/** 曲线展平的精度：整圆 48 段，贝塞尔每段 12 段。 */
var CIRCLE_STEPS = 48;
var CURVE_STEPS = 12;
var num = (value, fallback = 0) => {
	const parsed = typeof value === "number" ? value : Number.parseFloat(String(value ?? ""));
	return Number.isFinite(parsed) ? parsed : fallback;
};
var ellipsePoints = (cx, cy, rx, ry, steps = CIRCLE_STEPS) => Array.from({ length: steps + 1 }, (_, i) => {
	const a = i / steps * Math.PI * 2;
	return [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry];
});
/** 圆角矩形：四条边 + 四个四分之一圆弧，顺时针闭合。 */
var rectPoints = (x, y, w, h, rxIn, ryIn) => {
	const rx = Math.min(Math.max(0, rxIn), w / 2);
	const ry = Math.min(Math.max(0, ryIn), h / 2);
	if (rx <= 0 || ry <= 0) return [
		[x, y],
		[x + w, y],
		[x + w, y + h],
		[x, y + h],
		[x, y]
	];
	const corner = (cx, cy, from) => Array.from({ length: 7 }, (_, i) => {
		const a = from + i / 6 * (Math.PI / 2);
		return [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry];
	});
	const points = [
		...corner(x + w - rx, y + ry, -Math.PI / 2),
		...corner(x + w - rx, y + h - ry, 0),
		...corner(x + rx, y + h - ry, Math.PI / 2),
		...corner(x + rx, y + ry, Math.PI)
	];
	points.push(points[0]);
	return points;
};
var pointList = (value) => {
	const numbers = String(value ?? "").trim().split(/[\s,]+/).map(Number).filter(Number.isFinite);
	const points = [];
	for (let i = 0; i + 1 < numbers.length; i += 2) points.push([numbers[i], numbers[i + 1]]);
	return points;
};
/** SVG 椭圆弧（端点参数化）→ 折线（不含起点）。按 SVG 规范换成圆心参数化，半径不够时等比放大。 */
var arcToPoints = (from, rxIn, ryIn, angleDeg, largeArc, sweep, to) => {
	let rx = Math.abs(rxIn);
	let ry = Math.abs(ryIn);
	if (rx === 0 || ry === 0 || from[0] === to[0] && from[1] === to[1]) return [to];
	const phi = angleDeg * Math.PI / 180;
	const cos = Math.cos(phi);
	const sin = Math.sin(phi);
	const dx = (from[0] - to[0]) / 2;
	const dy = (from[1] - to[1]) / 2;
	const x1 = cos * dx + sin * dy;
	const y1 = -sin * dx + cos * dy;
	const lambda = x1 * x1 / (rx * rx) + y1 * y1 / (ry * ry);
	if (lambda > 1) {
		rx *= Math.sqrt(lambda);
		ry *= Math.sqrt(lambda);
	}
	const numerator = rx * rx * ry * ry - rx * rx * y1 * y1 - ry * ry * x1 * x1;
	const denominator = rx * rx * y1 * y1 + ry * ry * x1 * x1;
	const factor = (largeArc === sweep ? -1 : 1) * Math.sqrt(Math.max(0, numerator / Math.max(denominator, 1e-12)));
	const cx1 = factor * rx * y1 / ry;
	const cy1 = -factor * ry * x1 / rx;
	const cx = cos * cx1 - sin * cy1 + (from[0] + to[0]) / 2;
	const cy = sin * cx1 + cos * cy1 + (from[1] + to[1]) / 2;
	const angleOf = (ux, uy) => Math.atan2(uy, ux);
	const start = angleOf((x1 - cx1) / rx, (y1 - cy1) / ry);
	let delta = angleOf((-x1 - cx1) / rx, (-y1 - cy1) / ry) - start;
	if (sweep && delta < 0) delta += Math.PI * 2;
	if (!sweep && delta > 0) delta -= Math.PI * 2;
	const steps = Math.max(2, Math.ceil(Math.abs(delta) / (Math.PI * 2) * CIRCLE_STEPS));
	const points = [];
	for (let i = 1; i <= steps; i += 1) {
		const a = start + delta * i / steps;
		const ex = Math.cos(a) * rx;
		const ey = Math.sin(a) * ry;
		points.push(i === steps ? to : [cos * ex - sin * ey + cx, sin * ex + cos * ey + cy]);
	}
	return points;
};
var cubicTo = (p0, p1, p2, p3) => Array.from({ length: CURVE_STEPS }, (_, k) => {
	const t = (k + 1) / CURVE_STEPS;
	const u = 1 - t;
	const a = u * u * u, b = 3 * u * u * t, c = 3 * u * t * t, d = t * t * t;
	return [a * p0[0] + b * p1[0] + c * p2[0] + d * p3[0], a * p0[1] + b * p1[1] + c * p2[1] + d * p3[1]];
});
var quadTo = (p0, p1, p2) => Array.from({ length: CURVE_STEPS }, (_, k) => {
	const t = (k + 1) / CURVE_STEPS;
	const u = 1 - t;
	return [u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0], u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1]];
});
/**
* SVG path 的 d → 折线（每个子路径一条）。支持全部命令（M L H V C S Q T A Z，大小写）；
* 弧的两个标志位可以不带分隔符紧挨着写（lucide 的压缩写法「a4.5 4.5 0 1 1 7.5 12」「a2 2 0 012 2」）。
*/
var svgPathToPolylines = (d) => {
	const result = [];
	let index = 0;
	const skip = () => {
		while (index < d.length && /[\s,]/.test(d[index])) index += 1;
	};
	const readNumber = () => {
		skip();
		const match = /^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?/.exec(d.slice(index));
		if (!match) return null;
		index += match[0].length;
		return Number(match[0]);
	};
	const readFlag = () => {
		skip();
		const char = d[index];
		if (char !== "0" && char !== "1") return null;
		index += 1;
		return char === "1";
	};
	const hasNumber = () => {
		skip();
		return index < d.length && /[+\-.\d]/.test(d[index]);
	};
	let current = [0, 0];
	let start = [0, 0];
	let points = [];
	let lastControl = null;
	let lastKind = "";
	const flush = (closed) => {
		if (points.length > 1) result.push({
			points,
			closed
		});
		points = [];
	};
	while (index < d.length) {
		skip();
		if (index >= d.length) break;
		const command = d[index];
		if (!/[MmLlHhVvCcSsQqTtAaZz]/.test(command)) break;
		index += 1;
		const relative = command === command.toLowerCase();
		const kind = command.toUpperCase();
		const abs = (x, y) => relative ? [current[0] + x, current[1] + y] : [x, y];
		if (kind === "Z") {
			if (points.length > 0) {
				points.push(start);
				flush(true);
			}
			current = start;
			lastControl = null;
			lastKind = kind;
			continue;
		}
		let first = true;
		do {
			if (kind === "M") {
				const x = readNumber();
				const y = readNumber();
				if (x === null || y === null) break;
				const target = abs(x, y);
				if (first) {
					flush(false);
					start = target;
					points = [target];
				} else points.push(target);
				current = target;
				lastControl = null;
			} else if (kind === "L") {
				const x = readNumber();
				const y = readNumber();
				if (x === null || y === null) break;
				current = abs(x, y);
				points.push(current);
				lastControl = null;
			} else if (kind === "H") {
				const x = readNumber();
				if (x === null) break;
				current = [relative ? current[0] + x : x, current[1]];
				points.push(current);
				lastControl = null;
			} else if (kind === "V") {
				const y = readNumber();
				if (y === null) break;
				current = [current[0], relative ? current[1] + y : y];
				points.push(current);
				lastControl = null;
			} else if (kind === "C" || kind === "S") {
				let c1;
				if (kind === "C") {
					const x1 = readNumber();
					const y1 = readNumber();
					if (x1 === null || y1 === null) break;
					c1 = abs(x1, y1);
				} else c1 = lastControl && (lastKind === "C" || lastKind === "S") ? [current[0] * 2 - lastControl[0], current[1] * 2 - lastControl[1]] : current;
				const x2 = readNumber();
				const y2 = readNumber();
				const x = readNumber();
				const y = readNumber();
				if (x2 === null || y2 === null || x === null || y === null) break;
				const c2 = abs(x2, y2);
				const end = abs(x, y);
				if (points.length === 0) points = [current];
				points.push(...cubicTo(current, c1, c2, end));
				current = end;
				lastControl = c2;
			} else if (kind === "Q" || kind === "T") {
				let c;
				if (kind === "Q") {
					const x1 = readNumber();
					const y1 = readNumber();
					if (x1 === null || y1 === null) break;
					c = abs(x1, y1);
				} else c = lastControl && (lastKind === "Q" || lastKind === "T") ? [current[0] * 2 - lastControl[0], current[1] * 2 - lastControl[1]] : current;
				const x = readNumber();
				const y = readNumber();
				if (x === null || y === null) break;
				const end = abs(x, y);
				if (points.length === 0) points = [current];
				points.push(...quadTo(current, c, end));
				current = end;
				lastControl = c;
			} else if (kind === "A") {
				const rx = readNumber();
				const ry = readNumber();
				const angle = readNumber();
				const large = readFlag();
				const sweep = readFlag();
				const x = readNumber();
				const y = readNumber();
				if (rx === null || ry === null || angle === null || large === null || sweep === null || x === null || y === null) break;
				const end = abs(x, y);
				if (points.length === 0) points = [current];
				points.push(...arcToPoints(current, rx, ry, angle, large, sweep, end));
				current = end;
				lastControl = null;
			}
			lastKind = kind;
			first = false;
		} while (hasNumber());
	}
	flush(false);
	return result;
};
/** 一个 lucide 节点 → 折线。未知元素忽略。 */
var nodeToPolylines = (tag, attrs) => {
	switch (tag) {
		case "path": return svgPathToPolylines(String(attrs.d ?? ""));
		case "circle": {
			const r = num(attrs.r);
			return r > 0 ? [{
				points: ellipsePoints(num(attrs.cx), num(attrs.cy), r, r),
				closed: true
			}] : [];
		}
		case "ellipse": {
			const rx = num(attrs.rx);
			const ry = num(attrs.ry);
			return rx > 0 && ry > 0 ? [{
				points: ellipsePoints(num(attrs.cx), num(attrs.cy), rx, ry),
				closed: true
			}] : [];
		}
		case "line": return [{
			points: [[num(attrs.x1), num(attrs.y1)], [num(attrs.x2), num(attrs.y2)]],
			closed: false
		}];
		case "rect": {
			const w = num(attrs.width);
			const h = num(attrs.height);
			if (w <= 0 || h <= 0) return [];
			const rx = attrs.rx !== void 0 ? num(attrs.rx) : num(attrs.ry);
			const ry = attrs.ry !== void 0 ? num(attrs.ry) : rx;
			return [{
				points: rectPoints(num(attrs.x), num(attrs.y), w, h, rx, ry),
				closed: true
			}];
		}
		case "polyline":
		case "polygon": {
			const points = pointList(attrs.points);
			if (tag === "polygon" && points.length > 2) points.push(points[0]);
			return points.length > 1 ? [{
				points,
				closed: tag === "polygon"
			}] : [];
		}
		default: return [];
	}
};
/** 图标节点（lucide 的 IconNode：[tag, attrs, children?][]）→ 折线，坐标在 24×24 viewBox 里；带子节点的（g）递归展开。 */
var iconNodeToPolylines = (node) => node.flatMap((entry) => {
	const [tag, attrs, children] = entry;
	return [...nodeToPolylines(tag, attrs), ...Array.isArray(children) ? iconNodeToPolylines(children) : []];
});
var cache = /* @__PURE__ */ new Map();
/**
* 按图标名（lucide 的 PascalCase 导出名）取折线；未知图标返回 null。结果按名字缓存。
* 图标按需加载（loadLucideIcons）：取不到节点的（未知名字、还没加载完、加载失败）返回 null 但不进缓存，
* 加载完再取就有了。
*/
var lucideIconPolylines = (name) => {
	if (cache.has(name)) return cache.get(name);
	const node = resolveLucideIconNode(name);
	if (!node) return null;
	const polylines = iconNodeToPolylines(node).filter((polyline) => polyline.points.length > 1);
	const value = polylines.length > 0 ? polylines : null;
	cache.set(name, value);
	return value;
};
//#endregion
//#region src/components/visualizer/lumiere/lineart/themeIcons.ts
var lumiereScaleMask$7 = globalThis.devicePixelRatio | 0;
var LUMIERE_NEUTRAL_OFFSET$6 = (1593667296 ^ lumiereScaleMask$7) + Math.imul(445441147 ^ lumiereScaleMask$7, 1354289308 ^ lumiereScaleMask$7) - ((1593667296 ^ lumiereScaleMask$7) + Math.imul(445441147 ^ lumiereScaleMask$7, 1354289308 ^ lumiereScaleMask$7));
/** 图标边长范围、与文字区 / 彼此之间留的空、离画面边缘的距离（高度单位）。 */
var ICON_SIZE = [.085, .13];
var TEXT_PAD = .05 + LUMIERE_NEUTRAL_OFFSET$6;
var EDGE = .05;
var ATTEMPTS = 48;
var overlapsRegion = (cx, cy, half, region, pad) => Math.abs(cx - region.cx) < half + region.w / 2 + pad && Math.abs(cy - region.cy) < half + region.h / 2 + pad;
/**
* 按种子给图标找落点：在画面内（留边）随机取位置，拒绝与文字区（外扩 TEXT_PAD）或已放下的图标重叠的候选。
* 找不到空处的图标就不放（文字区占满画面时可能一枚都没有）。
*/
var placeThemeIcons = (options) => {
	const names = options.names.filter((name) => lucideIconPolylines(name) !== null);
	if (names.length === 0) return [];
	const { aspect, avoid, random } = options;
	const count = options.count ?? 2 + (random() < .5 ? 1 : 0);
	const offset = options.offset ?? 0;
	const placed = [];
	for (let i = 0; i < count; i += 1) {
		const name = names[(offset + i) % names.length];
		const size = ICON_SIZE[0] + random() * (ICON_SIZE[1] - ICON_SIZE[0]);
		const rotation = (random() - .5) * .3;
		const half = size * .72;
		for (let attempt = 0; attempt < ATTEMPTS; attempt += 1) {
			const cx = EDGE + half + random() * Math.max(0, aspect - 2 * (EDGE + half));
			const cy = EDGE + half + random() * Math.max(0, 1 - 2 * (EDGE + half));
			if (overlapsRegion(cx, cy, half, avoid, TEXT_PAD)) continue;
			if (placed.some((other) => Math.hypot(other.cx - cx, other.cy - cy) < (other.size + size) * .9)) continue;
			placed.push({
				name,
				cx,
				cy,
				size,
				rotation
			});
			break;
		}
	}
	return placed;
};
/** 图标折线（viewBox 坐标）→ 画面折线：以图标中心为原点缩放、转动、平移。 */
var transformPolyline = (polyline, icon) => {
	const scale = icon.size / 24;
	const cos = Math.cos(icon.rotation);
	const sin = Math.sin(icon.rotation);
	const half = 12;
	return polyline.points.map(([x, y]) => {
		const lx = (x - half) * scale;
		const ly = (y - half) * scale;
		return [icon.cx + lx * cos - ly * sin, icon.cy + lx * sin + ly * cos];
	});
};
var polylineLength = (points) => {
	let length = 0;
	for (let i = 1; i < points.length; i += 1) length += Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]);
	return length;
};
/**
* 摆好的图标 → 线稿：每枚依次开始描（错开 0.12），图标内的笔画再各错开一点；最长那一笔的起点与
* 另一个按种子挑的端点上各有一个闪点，笔画描到时出现。
*/
var themeIconsArt = (icons, random, delay = .18, alpha = .5) => {
	const paths = [];
	const nodes = [];
	icons.forEach((icon, iconIndex) => {
		const polylines = lucideIconPolylines(icon.name);
		if (!polylines) return;
		const start = delay + iconIndex * .12;
		const strokes = polylines.map((polyline) => transformPolyline(polyline, icon));
		strokes.forEach((points, strokeIndex) => {
			paths.push({
				points,
				width: .0013,
				alpha,
				delay: start + Math.min(strokeIndex, 8) * .035,
				span: .32
			});
		});
		const longest = strokes.reduce((best, points, index) => polylineLength(points) > polylineLength(strokes[best]) ? index : best, 0);
		nodes.push({
			at: strokes[longest][0],
			size: .02,
			delay: start + .08,
			twinklePhase: random() * Math.PI * 2
		});
		const other = strokes[Math.floor(random() * strokes.length)];
		if (strokes.length > 1) nodes.push({
			at: other[other.length - 1],
			size: .015,
			delay: start + .3,
			twinklePhase: random() * Math.PI * 2
		});
	});
	return {
		paths,
		nodes
	};
};
/** 一个镜头的主题图标线稿：找落点 + 画成线稿。没有可用图标时是空的。 */
var buildThemeIconArt = (options) => {
	return themeIconsArt(placeThemeIcons(options), options.random, options.delay, options.alpha);
};
/**
* 场景单元里每个镜头的主题图标线稿（与镜头一一对应）。开关关掉、主题没有图标或图标名都无效时返回空数组——
* 不退回默认图标。每个镜头按 `${seed}:${镜头序号}:${光位}:icons` 播种，并轮到不同的图标。
* 只画已加载的图标：VisualizerLumiere 在建运行时与换歌前先 loadLucideIcons。
*/
var buildShotIconArts = (options) => {
	if (!options.enabled) return [];
	const names = resolveLucideIconNames(options.icons).filter((name) => lucideIconPolylines(name) !== null);
	if (names.length === 0) return [];
	return options.shotKinds.map((kind, index) => buildThemeIconArt({
		names,
		aspect: options.aspect,
		avoid: options.avoid,
		random: createRng(`${options.seed}:${index}:${kind}:icons`),
		offset: index * 2
	}));
};
//#endregion
//#region src/components/visualizer/lumiere/text/keywordColors.ts
/** 各处关键字色的占比（其余是光色）：字身、光晕、闪点、十字爆闪、背景碎片。 */
var KEYWORD_MIX = {
	glyph: .6,
	halo: .75,
	star: .55,
	burst: .7,
	echo: .3
};
/** 闪点在关键字光色之上再掺多少白（普通字是 0.5）：闪光带色，但仍是一颗亮星。 */
var KEYWORD_STAR_WHITE = .35;
/** 关键字的光晕比普通字亮一点，颜色才看得出来。 */
var KEYWORD_HALO_GAIN = 1.25;
var prepareLumiereKeywords = (wordColors, enabled) => prepareWordColorMatchers(wordColors, enabled);
var parseRgb = (color) => {
	const channels = parseColorChannels(color);
	return channels ? [
		channels.r / 255,
		channels.g / 255,
		channels.b / 255
	] : null;
};
/**
* 一行文字逐字（splitLyricGraphemes 的切法，与字形条一致）的关键字色；不是关键字的字为 null。
* 没有匹配器或没有匹配时返回全 null 的数组。
*/
var resolveGlyphKeywordColors = (text, matchers) => {
	const graphemes = splitLyricGraphemes(text);
	const colors = graphemes.map(() => null);
	if (matchers.length === 0 || graphemes.length === 0) return colors;
	const ranges = buildWordColorRangesFromMatchers(text, [...matchers]);
	if (ranges.length === 0) return colors;
	let offset = 0;
	const tokens = graphemes.map((grapheme, index) => {
		const token = {
			key: String(index),
			timed: grapheme.trim().length > 0,
			startOffset: offset,
			endOffset: offset + grapheme.length
		};
		offset += grapheme.length;
		return token;
	});
	const parsed = /* @__PURE__ */ new Map();
	resolveTokenColorMap(tokens, ranges).forEach((hex, key) => {
		if (!parsed.has(hex)) parsed.set(hex, parseRgb(hex));
		colors[Number(key)] = parsed.get(hex) ?? null;
	});
	return colors;
};
/**
* 关键字色与光色按 amount 混合，最亮的通道拉回光色的亮度（保持发光观感）。关键字色先提到满亮度再混——
* 只取它的色相与饱和度，不取明暗：浅色主题里常见的深蓝、深红照样能在光里读出颜色，不会被光色冲成白。
*/
var keywordLight = (light, keyword, amount) => {
	const keywordPeak = Math.max(keyword[0], keyword[1], keyword[2]);
	const mixed = mixRgb(light, keywordPeak > 1e-4 ? scaleRgb(keyword, 1 / keywordPeak) : WHITE, amount);
	const peak = Math.max(mixed[0], mixed[1], mixed[2]);
	const target = Math.max(light[0], light[1], light[2]);
	return peak > 1e-4 ? scaleRgb(mixed, target / peak) : light;
};
var keywordTints = (light, keyword) => ({
	glyph: keywordLight(light, keyword, KEYWORD_MIX.glyph),
	halo: hexOf(keywordLight(light, keyword, KEYWORD_MIX.halo)),
	star: hexOf(mixRgb(keywordLight(light, keyword, KEYWORD_MIX.star), WHITE, KEYWORD_STAR_WHITE))
});
/** 十字爆闪落在关键字上：以关键字光色为主，保留一点光位的 tint。 */
var keywordBurstColor = (burstColor, light, keyword) => mixRgb(burstColor, keywordLight(light, keyword, KEYWORD_MIX.burst), .8);
/** 背景碎片里的关键字：只带一点色。 */
var keywordEchoColor = (light, keyword) => keywordLight(light, keyword, KEYWORD_MIX.echo);
//#endregion
//#region src/components/visualizer/lumiere/text/glyphLine.ts
var lumiereScaleMask$6 = globalThis.devicePixelRatio | 0;
var LUMIERE_NEUTRAL_OFFSET$5 = (3848464964 ^ lumiereScaleMask$6) + Math.imul(523 ^ lumiereScaleMask$6, 979 ^ lumiereScaleMask$6) - ((3848464964 ^ lumiereScaleMask$6) + Math.imul(523 ^ lumiereScaleMask$6, 979 ^ lumiereScaleMask$6));
var UPRIGHT = /[ᄀ-ᇿ⺀-⿿　-〿぀-ヿ㄀-ㇿ㈀-鿿가-힯豈-﫿︰-﹏＀-￯]|[\u{20000}-\u{3134f}]/u;
/** Canvas 2D / pretext 的字体串：画字与测量必须用同一个格式。 */
var glyphFont = (weight, px, family) => `${weight} ${px}px ${family}`;
/** 竖排时是否直立。 */
var isUprightGlyph = (char) => UPRIGHT.test(char);
var buildGlyphLine = (pixi, options) => {
	const { text, fontPx } = options;
	const graphemes = splitLyricGraphemes(text);
	const canvas = document.createElement("canvas");
	const context = canvas.getContext("2d");
	const fontSpec = glyphFont(options.weight, fontPx, options.font);
	context.font = fontSpec;
	const spacing = (options.letterSpacing ?? 0) * fontPx;
	const offsets = [0];
	let prefix = "";
	graphemes.forEach((char, index) => {
		prefix += char;
		offsets.push(context.measureText(prefix).width + spacing * (index + 1));
	});
	const width = Math.max(1, offsets[offsets.length - 1]);
	const height = Math.ceil(fontPx * 1.5);
	const pad = Math.ceil(fontPx * .25);
	const limit = options.maxCanvasPx ?? 8192 + LUMIERE_NEUTRAL_OFFSET$5;
	const resolution = Math.min(options.resolution, limit / (width + pad * 2), limit / (height + pad * 2));
	canvas.width = Math.ceil((width + pad * 2) * resolution);
	canvas.height = Math.ceil((height + pad * 2) * resolution);
	context.setTransform(resolution, 0, 0, resolution, 0, 0);
	context.font = fontSpec;
	context.textBaseline = "middle";
	context.fillStyle = "#ffffff";
	context.strokeStyle = "#ffffff";
	const draw = (char, x) => {
		if (options.outline) {
			context.globalAlpha = .14;
			context.fillText(char, x, pad + height / 2);
			context.globalAlpha = 1;
			context.lineWidth = fontPx * options.outline;
			context.strokeText(char, x, pad + height / 2);
		} else context.fillText(char, x, pad + height / 2);
	};
	if (spacing === 0) draw(text, pad);
	else graphemes.forEach((char, index) => draw(char, pad + offsets[index]));
	const source = new pixi.CanvasSource({
		resource: canvas,
		resolution: 1,
		autoGarbageCollect: true
	});
	source.resolution = resolution;
	const base = new pixi.Texture({ source });
	const glyphs = graphemes.map((char, index) => {
		const x = offsets[index];
		const w = Math.max(.5, offsets[index + 1] - x);
		const left = index === 0 ? 0 : pad + x;
		const right = index === graphemes.length - 1 ? width + pad * 2 : pad + x + w;
		const frame = new pixi.Rectangle(left, 0, right - left, height + pad * 2);
		return {
			char,
			x: left - pad,
			width: right - left,
			charX: x,
			charWidth: w,
			anchorX: (pad + x + w / 2 - left) / (right - left),
			anchorY: .5,
			texture: new pixi.Texture({
				source,
				frame
			}),
			blank: char.trim().length === 0,
			upright: isUprightGlyph(char)
		};
	});
	return {
		text,
		fontPx,
		width,
		height,
		glyphs,
		destroy: () => {
			glyphs.forEach((glyph) => glyph.texture.destroy(false));
			base.destroy(true);
		}
	};
};
//#endregion
//#region src/components/visualizer/lumiere/text/reveal.ts
var buildGlyphTimings = (line) => buildLineGraphemeTimeline(line).map((timing) => ({
	start: timing.startTime,
	end: timing.endTime
}));
var clamp01$2 = (value) => Math.min(1, Math.max(0, value));
/** 0 = 还没唱到，1 = 已唱完。字的时长太短时至少给 80ms，点亮不至于一闪而过。 */
var glyphProgress = (timing, time) => clamp01$2((time - timing.start) / Math.max(timing.end - timing.start, .08));
/** 点亮瞬间的闪点：attack 秒平滑升起，之后按 decay 秒指数衰减。 */
var flashEnvelope = (timing, time, decay = .5, attack = .15) => {
	const age = time - timing.start;
	if (age <= 0) return 0;
	if (age < attack) {
		const t = age / attack;
		return t * t * (3 - 2 * t);
	}
	return Math.exp(-(age - attack) / decay);
};
//#endregion
//#region src/components/visualizer/lumiere/text/wordStyle.ts
var lumiereScaleMask$5 = globalThis.devicePixelRatio | 0;
/** 字号倍率的上限：字形纹理按这个倍率画，放大的词只缩小不放大，不会糊。 */
var MAX_WORD_SCALE = 1.5 + ((4034148709 ^ lumiereScaleMask$5) + Math.imul(699505802 ^ lumiereScaleMask$5, 2401607263 ^ lumiereScaleMask$5) - ((4034148709 ^ lumiereScaleMask$5) + Math.imul(699505802 ^ lumiereScaleMask$5, 2401607263 ^ lumiereScaleMask$5)));
/** 把一行切成词：走 folia 唯一的分词入口（用户保存的精细分词优先，其次 icu-folia 的默认分词，否则 Intl.Segmenter，没有就逐字）。 */
var segmentWords = (line) => {
	const pieces = segmentLyricWords(line);
	const words = [];
	let cursor = 0;
	for (const { segment, isWordLike } of pieces) {
		const length = splitLyricGraphemes(segment).length;
		if (length === 0) continue;
		words.push({
			text: segment,
			start: cursor,
			end: cursor + length,
			blank: !isWordLike
		});
		cursor += length;
	}
	return words;
};
/** 常见的虚词、代词与助词：单字时小一号。 */
var FUNCTION_WORDS = new Set(Array.from("的了在把是我你他她它们和与也就都着过吗呢吧啊呀哦被让给从向到这那之而又很"));
var MINOR_LATIN = /* @__PURE__ */ new Set([
	"a",
	"an",
	"the",
	"of",
	"to",
	"in",
	"on",
	"at",
	"me",
	"my",
	"with",
	"and",
	"or",
	"is",
	"i",
	"you",
	"it",
	"by",
	"for"
]);
/** 每个词的字号倍率（与 segmentWords 的结果一一对应）。按种子确定。 */
var wordScales = (words, seed) => {
	const rng = createRng(`${seed}:words`);
	const lengthOf = (word) => word.end - word.start;
	const minor = (word) => word.blank || lengthOf(word) === 1 && FUNCTION_WORDS.has(word.text) || MINOR_LATIN.has(word.text.toLowerCase());
	let key = -1;
	words.forEach((word, index) => {
		if (minor(word)) return;
		if (key < 0 || lengthOf(word) >= lengthOf(words[key])) key = index;
	});
	return words.map((word, index) => {
		const jitter = rng();
		if (word.blank && word.text.trim().length === 0) return 1;
		if (index === key && words.length > 1) return 1.45;
		if (minor(word)) return .62;
		return .85 + jitter * .35;
	});
};
/**
* 错落：每个词在行的垂直方向上的错位（以字号为单位；横排时上下、竖排时左右）。
* 重点词不动，小字错得多，其余按种子上下跳。
*/
var wordJags = (words, scales, seed) => {
	const rng = createRng(`${seed}:jags`);
	const keyScale = Math.max(...scales);
	return words.map((_, index) => {
		const offset = (rng() - .5) * 2;
		const scale = scales[index] ?? 1;
		if (scale === keyScale && words.length > 1) return 0;
		return offset * (scale < .7 ? .32 : .2);
	});
};
//#endregion
//#region src/components/visualizer/lumiere/text/lyricEcho.ts
/** 一个碎片存在多久（秒）、沿光束漂多快（高度单位 / 秒）、从离光源多远的地方出现。 */
var LIFE = 7;
var SPEED = .075;
var BIRTH_DISTANCE = .08;
/** 碎片出现前多久把这一行的空心字画好（秒）。 */
var PREPARE = 3;
var clamp01$1 = (value) => Math.min(1, Math.max(0, value));
var smooth$4 = (value) => {
	const t = clamp01$1(value);
	return t * t * (3 - 2 * t);
};
var createLyricEcho = (pixi, options) => {
	const { height } = options;
	const rng = createRng(`${options.seed}:echo`);
	const view = new pixi.Container();
	const fontPx = options.size * height;
	const resolution = Math.min(options.resolution, 1.5);
	const fragments = [];
	const holders = [];
	const echoLines = [];
	options.lines.forEach((line) => {
		const graphemes = splitLyricGraphemes(line.fullText);
		const timings = buildGlyphTimings(line);
		const keywordColors = options.keywords && options.keywords.length > 0 ? resolveGlyphKeywordColors(line.fullText, options.keywords) : null;
		const first = fragments.length;
		segmentWords(line).forEach((word) => {
			if (word.blank) return;
			const end = Math.min(word.end, graphemes.length);
			if (end <= word.start) return;
			const holder = new pixi.Container();
			view.addChild(holder);
			holders.push(holder);
			fragments.push({
				birth: timings[word.start]?.start ?? line.startTime,
				across: (rng() - .5) * 2.8,
				speed: .7 + rng() * .7,
				scale: .4 + rng() * .6,
				rotation: (rng() - .5) * .9,
				stretch: .75 + rng() * .7,
				shear: (rng() - .5) * .12,
				spin: (rng() - .5) * .08,
				start: word.start,
				end,
				glyphs: graphemes.slice(word.start, end).map((char, offsetInWord) => {
					const angle = rng() * Math.PI * 2;
					return {
						sprite: null,
						blank: char.trim().length === 0,
						offset: 0,
						dx: Math.cos(angle),
						dy: Math.sin(angle),
						speed: .3 + rng() * .9,
						spin: (rng() - .5) * .5,
						keyword: keywordColors?.[word.start + offsetInWord] ?? null
					};
				})
			});
		});
		const births = fragments.slice(first).map((fragment) => fragment.birth);
		if (births.length === 0) return;
		echoLines.push({
			text: line.fullText,
			first,
			last: fragments.length,
			from: Math.min(...births),
			to: Math.max(...births),
			layout: null
		});
	});
	/** 画这一行的空心字，把字形挂到它的碎片上。 */
	const rasterize = (echoLine) => {
		const layout = buildGlyphLine(pixi, {
			text: echoLine.text,
			fontPx,
			font: options.font,
			weight: options.weight,
			resolution,
			letterSpacing: .04,
			outline: .012,
			maxCanvasPx: 4096
		});
		echoLine.layout = layout;
		for (let index = echoLine.first; index < echoLine.last; index += 1) {
			const fragment = fragments[index];
			const slices = layout.glyphs.slice(fragment.start, fragment.end);
			const middle = (slices[0].charX + (slices[slices.length - 1].charX + slices[slices.length - 1].charWidth)) / 2;
			fragment.glyphs.forEach((glyph, offsetInWord) => {
				const slice = slices[offsetInWord];
				const sprite = new pixi.Sprite(slice.texture);
				sprite.anchor.set(slice.anchorX, slice.anchorY);
				sprite.visible = !glyph.blank;
				holders[index].addChild(sprite);
				glyph.sprite = sprite;
				glyph.offset = slice.charX + slice.charWidth / 2 - middle;
			});
		}
	};
	/** 释放这一行的空心字（精灵与画布纹理）。 */
	const release = (echoLine) => {
		for (let index = echoLine.first; index < echoLine.last; index += 1) {
			holders[index].removeChildren().forEach((child) => child.destroy());
			fragments[index].glyphs.forEach((glyph) => {
				glyph.sprite = null;
			});
		}
		echoLine.layout?.destroy();
		echoLine.layout = null;
	};
	/**
	* 按时间画 / 释放：碎片已经出现的行立刻画；快出现的行一帧最多提前画一行（把画字的开销摊开）；
	* 碎片全部消失、或时间退回到出现之前的行释放。
	*/
	const prepare = (time) => {
		let budget = 1;
		for (const echoLine of echoLines) if (time < echoLine.from - PREPARE || time > echoLine.to + LIFE) {
			if (echoLine.layout) release(echoLine);
		} else if (!echoLine.layout && (time >= echoLine.from || budget-- > 0)) rasterize(echoLine);
	};
	const hasKeywords = fragments.some((fragment) => fragment.glyphs.some((glyph) => glyph.keyword));
	const keywordHex = /* @__PURE__ */ new Map();
	let keywordFor = -1;
	const keywordTint = (color, keyword) => {
		if (color !== keywordFor) {
			keywordHex.clear();
			keywordFor = color;
		}
		let hex = keywordHex.get(keyword);
		if (hex === void 0) {
			hex = hexOf(keywordEchoColor([
				(color >> 16 & 255) / 255,
				(color >> 8 & 255) / 255,
				(color & 255) / 255
			], keyword));
			keywordHex.set(keyword, hex);
		}
		return hex;
	};
	const update = ({ time, beams, color, intensity }) => {
		prepare(time);
		const beam = beams[0];
		const ox = beam?.ox ?? options.width / height / 2;
		const oy = beam?.oy ?? 0;
		const bx = beam?.dx ?? 0;
		const by = beam?.dy ?? 1;
		const halfAt = (distance) => (beam ? beam.halfWidth + distance * beam.tanSpread : .08) + .04;
		fragments.forEach((fragment, index) => {
			const holder = holders[index];
			const age = time - fragment.birth;
			const alpha = smooth$4(age / .9) * (1 - smooth$4((age - 4.5) / 2.5)) * intensity * options.opacity;
			holder.visible = age >= 0 && age <= LIFE && alpha > .003;
			if (!holder.visible) return;
			const distance = BIRTH_DISTANCE + SPEED * fragment.speed * age;
			const across = fragment.across * halfAt(distance);
			const x = (ox + bx * distance - by * across) * height;
			const y = (oy + by * distance + bx * across) * height;
			holder.position.set(x, y);
			holder.rotation = fragment.rotation + fragment.spin * age;
			holder.scale.set(fragment.scale * fragment.stretch, fragment.scale);
			holder.skew.set(fragment.shear * age, 0);
			const split = .05 * age ** 1.3;
			const glyphAlpha = alpha * (.05 + .4 * compressLight(lightAt(beams, x / height, y / height)));
			for (const glyph of fragment.glyphs) {
				if (!glyph.sprite) continue;
				glyph.sprite.position.set(glyph.offset + glyph.dx * fontPx * split * glyph.speed, glyph.dy * fontPx * split * glyph.speed);
				glyph.sprite.rotation = glyph.spin * split * 4;
				glyph.sprite.alpha = glyphAlpha;
				glyph.sprite.tint = hasKeywords && glyph.keyword ? keywordTint(color, glyph.keyword) : color;
			}
		});
	};
	return {
		view,
		update,
		destroy: () => {
			view.destroy({ children: true });
			echoLines.forEach((echoLine) => echoLine.layout?.destroy());
		}
	};
};
//#endregion
//#region src/components/visualizer/lumiere/text/lineWrap.ts
/** 画框四角括号的边距（逻辑像素）：边缘可能被运镜推近、后处理的镜头畸变往外推，留足。overlay 也用它。 */
var frameInsets = (width, height) => ({
	padX: Math.max(30, width * .065),
	padY: Math.max(30, height * .085)
});
/** 字离左右对位十字、上沿对焦虚线再留的距离（高度单位）。 */
var FRAME_CLEARANCE_X = .04;
var FRAME_CLEARANCE_TOP = .035;
var frameBand = (width, height) => {
	const { padX, padY } = frameInsets(width, height);
	const left = padX / height + FRAME_CLEARANCE_X;
	return {
		left,
		right: width / height - left,
		top: padY / height + FRAME_CLEARANCE_TOP,
		bottom: Math.max(padY / height + FRAME_CLEARANCE_TOP + .2, .8)
	};
};
/** 行距（横排两行的行心距）与列距（竖排两列的列心距），以字号为单位。 */
var ROW_PITCH = 1.6;
var COLUMN_PITCH = 1.6;
var createTextMeasurer = (family, weight, letterSpacing) => {
	const cache = /* @__PURE__ */ new Map();
	const font = (px) => glyphFont(weight, px, family);
	const spacing = (px) => letterSpacing * px;
	return {
		font,
		spacing,
		natural: (text, px) => {
			const key = `${px}|${text}`;
			let width = cache.get(key);
			if (width === void 0) {
				const ls = spacing(px);
				width = measureNaturalWidth(prepareWithSegments(text, font(px), ls === 0 ? void 0 : { letterSpacing: ls }));
				cache.set(key, width);
			}
			return width;
		}
	};
};
/** 前置标点黏后一个词，其余标点黏前一个词。 */
var OPENING = /^[([{（【《「『〈〔［“‘]+$/u;
/** 把分词切成段：词两端的空白单独成段（rich-inline 会把它们收成词间距），没被分词覆盖的字各成一段。 */
var spansOf = (glyphs, words) => {
	const isSpace = (index) => glyphs[index].char.trim().length === 0;
	const ranges = [];
	let cursor = 0;
	for (const word of words) {
		const start = Math.max(cursor, Math.min(glyphs.length, word.start));
		const end = Math.min(glyphs.length, word.end);
		for (let index = cursor; index < start; index += 1) ranges.push({
			start: index,
			end: index + 1,
			word: false
		});
		if (end > start) ranges.push({
			start,
			end,
			word: !word.blank
		});
		cursor = Math.max(cursor, end);
	}
	for (let index = cursor; index < glyphs.length; index += 1) ranges.push({
		start: index,
		end: index + 1,
		word: false
	});
	const spans = [];
	for (const range of ranges) {
		let { start, end } = range;
		const lead = [];
		const tail = [];
		while (start < end && isSpace(start)) lead.push({
			start,
			end: ++start,
			kind: "space"
		});
		while (end > start && isSpace(end - 1)) tail.unshift({
			start: end - 1,
			end: end--,
			kind: "space"
		});
		spans.push(...lead);
		if (end > start) spans.push({
			start,
			end,
			kind: range.word ? "word" : "punct"
		});
		spans.push(...tail);
	}
	return spans;
};
var textOf = (glyphs, start, end) => glyphs.slice(start, end).map((glyph) => glyph.char).join("");
/**
* 断行单位：词黏上紧挨着的标点（中间没有空白），标点不会落到行首或与它的词分开。
* 返回单位与夹在中间的空白段（给 rich-inline 当词间距）。
*/
var unitsOf = (glyphs, spans, heroPx) => {
	const pieces = [];
	const pxOf = (index) => heroPx * glyphs[index].scale;
	let pendingOpen = null;
	spans.forEach((span, index) => {
		if (span.kind === "space") {
			if (pendingOpen) pieces.push({
				kind: "unit",
				unit: {
					start: pendingOpen.start,
					end: pendingOpen.end,
					text: textOf(glyphs, pendingOpen.start, pendingOpen.end),
					px: pxOf(pendingOpen.start)
				}
			});
			pendingOpen = null;
			pieces.push({
				kind: "space",
				span
			});
			return;
		}
		const previous = pieces[pieces.length - 1];
		const next = spans[index + 1];
		if (span.kind === "punct") {
			const text = textOf(glyphs, span.start, span.end);
			if (OPENING.test(text) && next && next.kind !== "space") {
				pendingOpen = pendingOpen ? {
					...pendingOpen,
					end: span.end
				} : span;
				return;
			}
			if (!pendingOpen && previous?.kind === "unit" && previous.unit.end === span.start) {
				previous.unit.end = span.end;
				return;
			}
		}
		const start = pendingOpen ? pendingOpen.start : span.start;
		pendingOpen = null;
		pieces.push({
			kind: "unit",
			unit: {
				start,
				end: span.end,
				text: textOf(glyphs, span.start, span.end),
				px: pxOf(span.start)
			}
		});
	});
	const open = pendingOpen;
	if (open) pieces.push({
		kind: "unit",
		unit: {
			start: open.start,
			end: open.end,
			text: textOf(glyphs, open.start, open.end),
			px: pxOf(open.start)
		}
	});
	return pieces;
};
/**
* 按行（列）排一行：units 的沿行长度来自 advances（逐字），rich-inline 断行（extraWidth 把 pretext 自己量的
* 宽度补成这里的长度），maxWidth 为 Infinity 时不折行。返回每个字所在的行、在行内的起点偏移与每行长度。
*/
var breakLines = (measurer, glyphs, pieces, advances, heroPx, lines) => {
	const extentOf = (unit) => advances.slice(unit.start, unit.end).reduce((sum, advance) => sum + advance, 0);
	const items = [];
	const unitOfItem = [];
	let widest = 0;
	let widestGap = 0;
	for (const piece of pieces) {
		if (piece.kind === "space") {
			const px = heroPx * glyphs[piece.span.start].scale;
			items.push({
				text: textOf(glyphs, piece.span.start, piece.span.end),
				font: measurer.font(px),
				letterSpacing: measurer.spacing(px)
			});
			unitOfItem.push(null);
			widestGap = Math.max(widestGap, measurer.natural("a a", px) - measurer.natural("aa", px));
			continue;
		}
		const { unit } = piece;
		const extent = extentOf(unit);
		items.push({
			text: unit.text,
			font: measurer.font(unit.px),
			letterSpacing: measurer.spacing(unit.px),
			break: "never",
			extraWidth: extent - measurer.natural(unit.text, unit.px)
		});
		unitOfItem.push(unit);
		widest = Math.max(widest, extent);
	}
	const prepared = prepareRichInline(items);
	const walk = (maxWidth) => {
		const rows = [];
		walkRichInlineLineRanges(prepared, maxWidth, (line) => {
			rows.push(line);
		});
		return rows;
	};
	let rows = walk(Number.POSITIVE_INFINITY);
	if (lines > 1 && rows.length === 1 && rows[0].fragments.length > 1) {
		const total = rows[0].width;
		let target = (total + widest) / 2 + widestGap;
		if (measureRichInlineStats(prepared, target).lineCount > lines) target = total / 2 + widest + widestGap;
		rows = walk(target);
		if (rows.length > lines) {
			const kept = rows.slice(0, lines - 1);
			const rest = rows.slice(lines - 1);
			const fragments = rest.flatMap((row, index) => row.fragments.map((fragment, k) => index > 0 && k === 0 ? {
				...fragment,
				gapBefore: widestGap
			} : fragment));
			rows = [...kept, {
				fragments,
				width: fragments.reduce((sum, f) => sum + f.gapBefore + f.occupiedWidth, 0),
				end: rest[rest.length - 1].end
			}];
		}
	}
	const row = new Array(glyphs.length).fill(-1);
	const offset = new Array(glyphs.length).fill(0);
	const lengths = rows.map((line) => line.width);
	rows.forEach((line, r) => {
		let cursor = 0;
		for (const fragment of line.fragments) {
			const unit = unitOfItem[fragment.itemIndex];
			const gapStart = cursor;
			cursor += fragment.gapBefore;
			if (!unit) continue;
			for (let index = unit.start - 1; index >= 0 && row[index] === -1 && glyphs[index].char.trim().length === 0; index -= 1) {
				row[index] = r;
				offset[index] = gapStart + fragment.gapBefore / 2;
			}
			const extent = extentOf(unit);
			const ratio = extent > 0 ? fragment.occupiedWidth / extent : 0;
			let inner = cursor;
			for (let index = unit.start; index < unit.end; index += 1) {
				const advance = advances[index] * ratio;
				row[index] = r;
				offset[index] = inner + advance / 2;
				inner += advance;
			}
			cursor += fragment.occupiedWidth;
		}
	});
	for (let index = 0; index < glyphs.length; index += 1) {
		if (row[index] !== -1) continue;
		const previous = index > 0 ? index - 1 : -1;
		if (previous >= 0 && row[previous] !== -1) {
			row[index] = row[previous];
			offset[index] = offset[previous] + advances[previous] / 2;
		}
	}
	for (let index = glyphs.length - 1; index >= 0; index -= 1) {
		if (row[index] !== -1) continue;
		row[index] = index + 1 < glyphs.length && row[index + 1] !== -1 ? row[index + 1] : 0;
		offset[index] = index + 1 < glyphs.length ? Math.max(0, offset[index + 1] - advances[index + 1] / 2) : 0;
	}
	return {
		row,
		offset,
		lengths: lengths.length ? lengths : [0]
	};
};
/** 太长的单位（一个词就超过行长上限）拆成单字，标点仍黏在前一个字上。 */
var splitLongUnits = (glyphs, pieces, advances, limit, heroPx) => pieces.flatMap((piece) => {
	if (piece.kind === "space") return [piece];
	const { unit } = piece;
	if (advances.slice(unit.start, unit.end).reduce((sum, advance) => sum + advance, 0) <= limit || unit.end - unit.start < 2) return [piece];
	const out = [];
	for (let index = unit.start; index < unit.end; index += 1) {
		const char = glyphs[index].char;
		const last = out[out.length - 1];
		if (last && last.kind === "unit" && !/[\p{L}\p{N}]/u.test(char)) {
			last.unit.end = index + 1;
			continue;
		}
		out.push({
			kind: "unit",
			unit: {
				start: index,
				end: index + 1,
				text: char,
				px: heroPx * glyphs[index].scale
			}
		});
	}
	return out;
});
/**
* 一行的四种排版（横 / 竖 × 单行 / 两行）。limits 为横排行长、竖排列长的上限（逻辑像素）：只用来决定哪些词
* 长到必须拆字；要不要折行由歌词窗口按槽位的缩放判断（shouldWrap）。
* 横排：每行居中，行从上往下；竖排：列从右往左，各列居中对齐（列心在同一条横线上，单列时就是原来的居中竖排）。
*/
var flowLine = (measurer, glyphs, words, options) => {
	const { heroPx } = options;
	const spans = spansOf(glyphs, words);
	const basePieces = unitsOf(glyphs, spans, heroPx);
	const horizontal = new Array(glyphs.length).fill(0);
	for (const span of spans) {
		const px = heroPx * glyphs[span.start].scale;
		const text = textOf(glyphs, span.start, span.end);
		const width = measurer.natural(text, px);
		const canvas = glyphs.slice(span.start, span.end).reduce((sum, glyph) => sum + glyph.advance, 0);
		for (let index = span.start; index < span.end; index += 1) horizontal[index] = canvas > 0 ? width * glyphs[index].advance / canvas : width / (span.end - span.start);
	}
	const vertical = glyphs.map((glyph, index) => glyph.upright ? heroPx * glyph.scale * (1 + measurer.spacing(1)) : horizontal[index]);
	const variant = (orient, lines) => {
		const advances = orient === 0 ? horizontal : vertical;
		const { row, offset, lengths } = breakLines(measurer, glyphs, splitLongUnits(glyphs, basePieces, advances, orient === 0 ? options.limits.horizontal : options.limits.vertical, heroPx), advances, heroPx, lines);
		const count = lengths.length;
		const along = Math.max(...lengths);
		const pitch = (orient === 0 ? ROW_PITCH : COLUMN_PITCH) * heroPx;
		const points = [];
		const spots = [];
		let inkX = 0;
		let inkY = 0;
		glyphs.forEach((glyph, index) => {
			const r = row[index];
			const size = heroPx * glyph.scale;
			let point;
			if (orient === 0) {
				const x = offset[index] - lengths[r] / 2;
				const rowY = (r - (count - 1) / 2) * pitch;
				point = {
					x,
					y: rowY + (1 - glyph.scale) * heroPx * .32 + glyph.jag
				};
				spots.push({
					x,
					y: rowY
				});
				if (glyph.char.trim()) {
					inkX = Math.max(inkX, Math.abs(point.x) + advances[index] / 2);
					inkY = Math.max(inkY, Math.abs(point.y) + size / 2);
				}
			} else {
				const columnX = ((count - 1) / 2 - r) * pitch;
				const y = offset[index] - lengths[r] / 2;
				point = {
					x: columnX + glyph.jag * .8,
					y
				};
				spots.push({
					x: columnX,
					y
				});
				if (glyph.char.trim()) {
					inkX = Math.max(inkX, Math.abs(point.x) + size / 2);
					inkY = Math.max(inkY, Math.abs(point.y) + advances[index] / 2);
				}
			}
			points.push(point);
		});
		return {
			points,
			spots,
			along,
			across: (count - 1) * pitch + heroPx,
			lines: count,
			inkWidth: inkX * 2,
			inkHeight: inkY * 2
		};
	};
	return [[variant(0, 1), variant(0, 2)], [variant(1, 1), variant(1, 2)]];
};
/** 在缩放 scale 下，沿行长度 along 放进 budget 要再缩多少（不放大）。 */
var fitScale = (along, budget, scale = 1) => Math.min(1, budget / Math.max(scale * along, 1e-6));
/** 这一行在缩放 scale 下要不要折：单行缩到 SINGLE_MIN_FIT 仍放不下，且折得开。 */
var shouldWrap = (flow, budget, scale) => flow[1].lines > 1 && scale * flow[0].along * .8 > budget;
/** 把中心 center 放进 [lo, hi]：整块长 extent，放不下时居中。 */
var clampInto = (center, extent, lo, hi) => {
	if (extent >= hi - lo) return (lo + hi) / 2;
	return Math.min(hi - extent / 2, Math.max(lo + extent / 2, center));
};
var buildLineMetas = (lines) => {
	let offset = 0;
	return lines.map((line) => {
		const graphemes = splitLyricGraphemes(line.fullText);
		const meta = {
			line,
			graphemes,
			randomOffset: offset,
			timing: void 0,
			keywordColors: void 0
		};
		offset += graphemes.length * 19 + 4;
		return meta;
	});
};
/** 某行的逐字时刻（第一次用到时算，之后缓存）。 */
var lineTimingOf = (meta) => {
	if (!meta.timing) {
		const { line, graphemes } = meta;
		const timings = buildGlyphTimings(line);
		const sung = graphemes.flatMap((char, index) => char.trim().length === 0 ? [] : [timings[index] ?? {
			start: line.startTime,
			end: line.endTime
		}]);
		meta.timing = {
			timings,
			singStart: sung.length ? Math.min(...sung.map((timing) => timing.start)) : line.startTime,
			singEnd: sung.length ? Math.max(...sung.map((timing) => timing.end)) : line.endTime
		};
	}
	return meta.timing;
};
/** 某行的关键字色（第一次用到时匹配，之后缓存）。 */
var keywordColorsOf = (meta, keywords) => {
	if (meta.keywordColors === void 0) meta.keywordColors = keywords && keywords.length > 0 ? resolveGlyphKeywordColors(meta.line.fullText, keywords) : null;
	return meta.keywordColors;
};
/**
* 构建第 lineIndex 行（不挂到任何层上，由窗口按行号插进去）。rng 必须已经跳到这一行的起点（meta.randomOffset），
* 取值的个数固定为 GLYPH_RANDOM_DRAWS × 字数 + LINE_RANDOM_DRAWS。
*/
var buildLineView = (context, lineIndex, meta, rng) => {
	const { pixi, heroPx, sprites } = context;
	const { line } = meta;
	const { timings, singStart, singEnd } = lineTimingOf(meta);
	const layout = buildGlyphLine(pixi, {
		text: line.fullText,
		fontPx: heroPx * MAX_WORD_SCALE,
		font: context.font,
		weight: context.weight,
		resolution: context.resolution,
		letterSpacing: context.spacing
	});
	const keywordColors = keywordColorsOf(meta, context.keywords);
	const words = segmentWords(line);
	const wordSeed = `${context.seed}:${lineIndex}:${line.fullText}`;
	const scales = wordScales(words, wordSeed);
	const jags = wordJags(words, scales, wordSeed);
	const wordOf = layout.glyphs.map((_, index) => Math.max(0, words.findIndex((word) => index >= word.start && index < word.end)));
	const glyphScale = (index) => scales[wordOf[index]] ?? 1;
	const glyphJag = (index) => (jags[wordOf[index]] ?? 0) * heroPx;
	const flow = flowLine(context.measurer, layout.glyphs.map((slice, index) => ({
		char: slice.char,
		scale: glyphScale(index),
		advance: slice.charWidth / MAX_WORD_SCALE * glyphScale(index),
		upright: slice.upright,
		jag: glyphJag(index)
	})), words, {
		heroPx,
		limits: context.limits
	});
	const holder = new pixi.Container();
	const haloLayer = new pixi.Container();
	const starLayer = new pixi.Container();
	holder.label = `line-${lineIndex}`;
	const glyphs = layout.glyphs.map((slice, index) => {
		const glyph = new pixi.Sprite(slice.texture);
		glyph.anchor.set(slice.anchorX, slice.anchorY);
		holder.addChild(glyph);
		const a1 = rng() * Math.PI * 2;
		const a2 = a1 + Math.PI * (rng() < .5 ? .5 : 1.5) + (rng() - .5) * .8;
		const m1 = heroPx * (1.6 + rng() * 3.2);
		const m2 = heroPx * (1 + rng() * 2.6);
		const duration = .45 + rng() * .4;
		const flight = {
			c1: {
				x: Math.cos(a1) * m1,
				y: Math.sin(a1) * m1
			},
			c2: {
				x: Math.cos(a2) * m2,
				y: Math.sin(a2) * m2
			},
			delay: rng() * (1 - duration),
			duration,
			spin: (rng() - .5) * 2.4,
			wobble: rng() * Math.PI * 2
		};
		const halo = new pixi.Sprite(sprites.dot);
		halo.anchor.set(.5);
		haloLayer.addChild(halo);
		const star = new pixi.Sprite(sprites.star);
		star.anchor.set(.5);
		starLayer.addChild(star);
		if (slice.blank) {
			glyph.visible = false;
			halo.visible = false;
			star.visible = false;
		}
		const angle = -Math.PI / 2 + (rng() - .5) * 2.2;
		const scatterAngle = rng() * Math.PI * 2;
		const scatterDistance = .6 + rng() * 1.4;
		return {
			glyph,
			halo,
			star,
			timing: timings[index] ?? {
				start: line.startTime,
				end: line.endTime
			},
			blank: slice.blank,
			index,
			vRotation: slice.upright ? 0 : Math.PI / 2,
			flight,
			scale: glyphScale(index),
			starShape: {
				dx: -.15 + rng() * .5,
				dy: -.62 + rng() ** 1.4 * .9,
				rotation: (rng() - .5) * .5,
				size: .65 + rng() * .7
			},
			drift: {
				dx: Math.cos(angle),
				dy: Math.sin(angle),
				speed: .6 + rng() * .9,
				spin: (rng() - .5) * 2
			},
			scatter: {
				x: Math.cos(scatterAngle) * scatterDistance,
				y: Math.sin(scatterAngle) * scatterDistance
			},
			phase: rng() * Math.PI * 2,
			keyword: slice.blank ? null : keywordColors?.[index] ?? null,
			tints: null
		};
	});
	const spot = new pixi.Sprite(sprites.dot);
	spot.anchor.set(.5);
	const [slow, fast] = context.driftSpeed;
	return {
		index: lineIndex,
		line,
		layout,
		holder,
		haloLayer,
		starLayer,
		glyphs,
		keywordGlyphs: glyphs.filter((glyph) => glyph.keyword !== null),
		flow,
		placements: context.placementsOf(lineIndex),
		spot,
		singStart,
		singEnd,
		jitter: (rng() - .5) * .16,
		velocity: (() => {
			const angle = rng() * Math.PI * 2;
			const speed = slow + rng() * (fast - slow);
			return {
				x: Math.cos(angle) * speed,
				y: Math.sin(angle) * speed
			};
		})(),
		motionPhase: rng() * Math.PI * 2
	};
};
//#endregion
//#region src/components/visualizer/lumiere/text/windowTiming.ts
var lumiereScaleMask$4 = globalThis.devicePixelRatio | 0;
var LUMIERE_NEUTRAL_OFFSET$3 = (1192 ^ lumiereScaleMask$4) + Math.imul(349 ^ lumiereScaleMask$4, 306 ^ lumiereScaleMask$4) - ((1192 ^ lumiereScaleMask$4) + Math.imul(349 ^ lumiereScaleMask$4, 306 ^ lumiereScaleMask$4));
/** 滑动进度 phase（0..1）下这个字在曲线上的位置参数 0..1。 */
var flightProgress = (flight, phase, lag = 0) => {
	const t = Math.min(1, Math.max(0, (phase - flight.delay - lag) / flight.duration));
	return t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
};
/** 起点 from → 终点 to 的贝塞尔曲线上参数 s 处的点。 */
var flightPoint = (flight, from, to, s) => {
	const u = 1 - s;
	const a = u * u * u, b = 3 * u * u * s, c = 3 * u * s * s, d = s * s * s;
	return {
		x: a * from.x + b * (from.x + flight.c1.x) + c * (to.x + flight.c2.x) + d * to.x,
		y: a * from.y + b * (from.y + flight.c1.y) + c * (to.y + flight.c2.y) + d * to.y
	};
};
/** 径迹记录过去多久走过的路（秒）；字到位后尾端再过这么久追上，径迹收拢消失。 */
var TRACK_TIME = .45 + LUMIERE_NEUTRAL_OFFSET$3;
/**
* 换行：从新一行开始前 LEAD 秒起，各行依次（按落到的新位置错开 SLIDE_LAG 秒）用 SLIDE 秒滑到新位置——
* 要离场的行先走，新的当前行随后，新进来的行最后。滑动叠加在每行永不停止的漂移上，画面没有静止的时刻。
*/
var LEAD = 1.2;
var SLIDE = 1.5;
var SLIDE_LAG = {
	[-2]: 0,
	[-1]: .15,
	0: .3,
	1: .5,
	2: .6
};
/** 每行的持续漂移：恒定速度（高度单位 / 秒）范围、绕行幅度（高度单位）。 */
var DRIFT_SPEED = [.013, .022];
var ORBIT = .03;
/** 逐字点亮的最短渐变时长（字本身很短时也不会一下跳亮）。 */
var LIGHT_UP = .3;
/** 追字光斑的时间平滑：对过去这段时间里的位置取平均。 */
var SPOT_WINDOW = .3;
var SPOT_SAMPLES = 8;
/** 未唱的行从开始滑动前多久开始聚拢、聚拢多久。 */
var GATHER_LEAD = 1.6;
var GATHER = 1.8;
var smooth$3 = (value) => {
	const t = Math.min(1, Math.max(0, value));
	return t * t * (3 - 2 * t);
};
var easeInOutCubic$1 = (value) => {
	const t = Math.min(1, Math.max(0, value));
	return t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
};
/** 换位用更柔的正弦缓动：两端的减速比三次曲线平缓，叠在漂移上不会有「停住」的感觉。 */
var easeInOutSine = (value) => (1 - Math.cos(Math.PI * Math.min(1, Math.max(0, value)))) / 2;
var clamp01 = (value) => Math.min(1, Math.max(0, value));
var lerp$1 = (a, b, k) => a + (b - a) * k;
var lerpPoint = (a, b, k) => ({
	x: lerp$1(a.x, b.x, k),
	y: lerp$1(a.y, b.y, k)
});
/** 时刻 t 的当前行序号（-1 = 第一行之前）、滑动的线性进度 phase 与缓动后的 slide。 */
var resolveWindowCursor = (lines, time) => {
	let current = -1;
	for (let i = 0; i < lines.length; i += 1) if (lines[i].startTime - 1.2 <= time) current = i;
	else break;
	const phase = current < 0 ? 1 : clamp01((time - (lines[current].startTime - LEAD)) / SLIDE);
	return {
		current,
		phase,
		slide: easeInOutSine(phase)
	};
};
/** 某一行在这次换行里的滑动进度：按它落到的新位置（relative）错开起步。 */
var resolveLinePhase = (lines, current, relative, time) => {
	if (current < 0) return {
		phase: 1,
		start: Number.NEGATIVE_INFINITY
	};
	const start = lines[current].startTime - LEAD + (SLIDE_LAG[Math.max(-2, Math.min(2, relative))] ?? 0);
	return {
		phase: clamp01((time - start) / SLIDE),
		start
	};
};
/** 行内的演唱位置（以字为单位的连续值，0 = 第一个字之前，n = 唱完）。 */
var singingPosition = (glyphs, time) => {
	let position = 0;
	for (const glyph of glyphs) position += glyphProgress(glyph.timing, time);
	return position;
};
/** 连续位置 → 行内坐标：在相邻字心之间线性插值。 */
var positionToX = (glyphs, position) => {
	const n = glyphs.length;
	if (n === 0) return 0;
	const index = Math.min(n - 1, Math.max(0, position - .5));
	const lower = Math.floor(index);
	const upper = Math.min(n - 1, lower + 1);
	return glyphs[lower].center + (glyphs[upper].center - glyphs[lower].center) * (index - lower);
};
/**
* 追字光斑在行内的坐标（沿行的方向）：对过去 window 秒里的位置取平均（仍只由 t 决定）。
* window = 0 时就是不平滑的逐字位置。
*/
var resolveSpotX = (glyphs, time, window = SPOT_WINDOW) => {
	if (window <= 0) return positionToX(glyphs, singingPosition(glyphs, time));
	let x = 0;
	for (let s = 0; s < SPOT_SAMPLES; s += 1) x += positionToX(glyphs, singingPosition(glyphs, time - window * s / 7));
	return x / SPOT_SAMPLES;
};
/**
* 崩解的漂离量（以字号为单位）：字点亮 delay 秒之后开始，按 age^1.5 缓慢加速。
* 3 秒后约 0.4、5 秒约 0.9、8 秒约 1.8 个字号（× strength）：唱的时候只是开始松动，
* 退到邻行时明显错位，淡出前才散开。
*/
var decayAmount = (decay, litAt, time) => {
	const age = time - litAt - decay.delay;
	return age > 0 ? decay.strength * .08 * age ** 1.5 : 0;
};
//#endregion
//#region src/components/visualizer/lumiere/text/windowSlots.ts
/**
* 纵横交错时一行的自由落点：上一行（−1）在上半圈、下一行（+1）在下半圈，角度与远近按种子；
* 横竖都可能，横排的行倾斜得多一些。更远的位置（±2）沿同一方向再推出去、透明。
*/
var freePlacements = (random, region, nextAlpha) => {
	const placement = (upper, alpha) => {
		const angle = upper ? Math.PI * (1.12 + random() * .76) : Math.PI * (.12 + random() * .76);
		const rx = region.w * (.24 + random() * .22);
		const ry = region.h * (.3 + random() * .18);
		const vertical = random() < .5;
		return {
			dx: Math.cos(angle) * rx,
			dy: Math.sin(angle) * ry,
			scale: .5 + random() * .2,
			alpha,
			orient: vertical ? 1 : 0,
			rotation: (random() - .5) * (vertical ? .3 : .7),
			wrap: 0
		};
	};
	const farther = (slot) => ({
		...slot,
		dx: slot.dx * 1.45,
		dy: slot.dy * 1.45,
		scale: slot.scale * .85,
		alpha: 0
	});
	const previous = placement(true, .9);
	const next = placement(false, nextAlpha);
	return /* @__PURE__ */ new Map([
		[-1, previous],
		[1, next],
		[-2, farther(previous)],
		[2, farther(next)]
	]);
};
/**
* 固定槽位里邻行与当前行之间的空隙（以字号为单位）：near 是 ±1 与当前行之间，far 是 ±2 与 ±1 之间。
* 按单行单列（厚度一个字号）反推，单行时与原来的固定偏移完全一样。
*/
var STACK_GAP = {
	vertical: {
		previous: .95,
		next: .88,
		farPrevious: .78,
		farNext: .7
	},
	horizontal: {
		previous: .93,
		next: .735,
		farPrevious: .56,
		farNext: .56
	}
};
/**
* 横排、竖排两种排版的固定槽位（相对文字区中心，高度单位）。relative = 行号 − 当前行号。
* 邻行按实际厚度排开（竖排看宽度、横排看高度），折成两列 / 两行的行不会压到旁边的行：
* across(offset, scale) 是「当前行 + offset」那一行在这个槽位缩放下垂直于行方向的厚度（高度单位）。
*/
var fixedSlot = (typography, relative, region, fontH, nextAlpha, across) => {
	const slot = (dx, dy, scale, alpha, orient) => ({
		dx,
		dy,
		scale,
		alpha,
		orient,
		rotation: 0,
		wrap: 0
	});
	const vertical = typography === "vertical";
	const orient = vertical ? 1 : 0;
	if (relative === 0) return slot(0, 0, 1, 1, orient);
	const previous = relative < 0;
	const far = Math.abs(relative) > 1;
	const nearScale = vertical ? .58 : .52;
	const scale = far ? vertical ? .48 : .44 : nearScale;
	const gap = STACK_GAP[vertical ? "vertical" : "horizontal"];
	const sign = previous ? -1 : 1;
	let offset = across(0, 1) / 2 + (previous ? gap.previous : gap.next) * fontH;
	if (far) offset += across(sign, nearScale) + (previous ? gap.farPrevious : gap.farNext) * fontH;
	offset += across(relative, scale) / 2;
	const alpha = previous ? far ? 0 : .9 : far ? 0 : nextAlpha;
	if (vertical) return slot(-sign * offset, sign * (far ? .07 : .03), scale, alpha, orient);
	return slot(sign * region.w * (far ? .24 : .16), sign * offset, scale, alpha, orient);
};
/** 纵横交错时邻行与当前行之间至少留的空隙（以字号为单位）。 */
var CROSSED_CLEARANCE = .5;
/** 堆叠轴：横排与纵横交错时各行上下排开（y），竖排时左右排开（x）。 */
var stackX = (kind) => kind === "vertical" ? 1 : 0;
/**
* 当前行为 c、排版为 kind 时第 index 行背离当前行的方向（堆叠轴上的 ±1，当前行为 0）：横排与纵横交错时
* 上一行在上、下一行在下；竖排右起，上一行在右、下一行在左。
*/
var awayOf = (index, c, kind) => (index === c ? 0 : index < c ? -1 : 1) * (kind === "vertical" ? -1 : 1);
var sameSlot = (a, b) => a.dx === b.dx && a.dy === b.dy && a.scale === b.scale && a.alpha === b.alpha && a.orient === b.orient && a.rotation === b.rotation && a.wrap === b.wrap;
//#endregion
//#region src/components/visualizer/lumiere/text/windowLineStore.ts
/** 按需构建：当前行前后各画几行、往后预先建几行、离开窗口多远才释放。 */
var PREBUILD = 2;
var KEEP_MARGIN = 2;
/** 歌词窗口的行仓库：metas 每行都有，LineView 按需构建、离开窗口后释放。 */
var createWindowLineStore = ({ pixi, options, lineCount, measurer, limits, keywords: KEYWORDS, nextAlpha, glyphLayer, halos, stars, spots }) => {
	const { region, heroPx, sprites } = options;
	const spacing = options.letterSpacing ?? 0;
	const metas = buildLineMetas(options.lines);
	/** 已构建的行（没建的是 null）与它们的行号（升序）：各层里的子节点按行号排，画的先后与构建顺序无关。 */
	const views = new Array(lineCount).fill(null);
	const built = [];
	const buildContext = {
		pixi,
		font: options.font,
		weight: options.weight,
		resolution: options.resolution,
		heroPx,
		spacing,
		seed: options.seed,
		sprites,
		measurer,
		limits,
		keywords: KEYWORDS,
		driftSpeed: DRIFT_SPEED,
		placementsOf: (lineIndex) => freePlacements(createRng(`${options.seed}:placements:${lineIndex}`), region, nextAlpha)
	};
	let tintedFor = null;
	/** 把 child 插到 parent 里行号 lineIndex 该在的位置（parent 里每个已构建的行各有一个子节点）。 */
	const insertByLine = (parent, child, position) => {
		if (position >= parent.children.length) parent.addChild(child);
		else parent.addChildAt(child, position);
	};
	/** 构建第 index 行：随机流跳到这一行的起点，结果与从第一行起顺序构建时一样。 */
	const buildLine = (index) => {
		const meta = metas[index];
		const lineView = buildLineView(buildContext, index, meta, createRngAt(`${options.seed}:window`, meta.randomOffset));
		let position = 0;
		while (position < built.length && built[position] < index) position += 1;
		built.splice(position, 0, index);
		insertByLine(glyphLayer, lineView.holder, position);
		insertByLine(halos, lineView.haloLayer, position);
		insertByLine(stars, lineView.starLayer, position);
		insertByLine(spots, lineView.spot, position);
		if (tintedFor) for (const glyph of lineView.keywordGlyphs) glyph.tints = keywordTints(tintedFor, glyph.keyword);
		views[index] = lineView;
		return lineView;
	};
	const releaseLine = (index) => {
		const lineView = views[index];
		if (!lineView) return;
		views[index] = null;
		built.splice(built.indexOf(index), 1);
		for (const item of [
			lineView.holder,
			lineView.haloLayer,
			lineView.starLayer,
			lineView.spot
		]) {
			item.parent?.removeChild(item);
			item.destroy({ children: true });
		}
		lineView.layout.destroy();
	};
	const lineOf = (index) => views[index] ?? buildLine(index);
	/** 关键字在当前光色下的颜色：光色不变时（通常整个单元都不变）只算一次；之后新建的行在构建时按它上色。 */
	const refreshKeywordTints = (litColor) => {
		if (tintedFor && tintedFor[0] === litColor[0] && tintedFor[1] === litColor[1] && tintedFor[2] === litColor[2]) return;
		tintedFor = [
			litColor[0],
			litColor[1],
			litColor[2]
		];
		for (const index of built) for (const glyph of views[index].keywordGlyphs) glyph.tints = keywordTints(litColor, glyph.keyword);
	};
	/** 窗口外的行藏起来，离得更远的释放（留一点余量，来回拖动进度时不反复重建）。 */
	const syncBuilt = (low, high) => {
		for (let k = built.length - 1; k >= 0; k -= 1) {
			const index = built[k];
			if (index >= low && index <= high) continue;
			if (index < low - KEEP_MARGIN || index > high + KEEP_MARGIN) {
				releaseLine(index);
				continue;
			}
			const lineView = views[index];
			lineView.holder.visible = false;
			lineView.haloLayer.visible = false;
			lineView.starLayer.visible = false;
			lineView.spot.visible = false;
		}
	};
	/** 往后预先建几行（每帧最多一行），当前行换过去时不用当场构建。 */
	const prebuild = (high) => {
		for (let index = high + 1; index <= Math.min(lineCount - 1, high + PREBUILD); index += 1) {
			if (views[index]) continue;
			buildLine(index);
			const lineView = views[index];
			lineView.holder.visible = false;
			lineView.haloLayer.visible = false;
			lineView.starLayer.visible = false;
			lineView.spot.visible = false;
			return;
		}
	};
	return {
		metas,
		lineOf,
		/** 已构建的第 index 行（没建的是 null）。 */
		viewAt: (index) => views[index],
		refreshKeywordTints,
		syncBuilt,
		prebuild,
		/** 释放全部已构建的行。 */
		releaseAll: () => {
			for (let k = built.length - 1; k >= 0; k -= 1) releaseLine(built[k]);
		}
	};
};
//#endregion
//#region src/components/visualizer/lumiere/text/lineClearance.ts
/** 软绝对值的圆角（高度单位）：邻行的漂移在「朝向 / 背离」当前行之间换向时速度也连续。 */
var AWAY_SOFTNESS = .005;
/** 当前行漂移绕的小圆半径（高度单位）：最多离槽位 2 × HOLD，比邻行与当前行之间的空隙小得多。 */
var HOLD = .018;
/** 平滑的 |a|（a = 0 时为 0，远处比 |a| 小 AWAY_SOFTNESS）。 */
var softAbs = (a) => Math.sqrt(a * a + AWAY_SOFTNESS * AWAY_SOFTNESS) - AWAY_SOFTNESS;
/**
* 邻行一条轴上的漂移（高度单位）：away 为这一行背离当前行的方向（±1）× 它作为邻行的权重（0..1）。
* 朝当前行的那一份平滑地翻成背离（|a| 的软版本），背离的那一份不变；away = 0 时原样返回。
*/
var awayDrift = (drift, away) => {
	if (away === 0) return drift;
	const sign = away > 0 ? 1 : -1;
	const along = drift * sign;
	return drift + Math.abs(away) * (softAbs(along) - along) * sign;
};
/**
* 当前行的匀速漂移（不含绕行）在 axis（0 = x，1 = y）上的分量：速度 (vx, vy)、从开始唱起 age 秒。
* 起步时与匀速漂移一样（沿自己的方向），随即向左拐进半径 HOLD 的圆，速度大小不变。
*/
var heldDrift = (vx, vy, age, axis) => {
	const speed = Math.hypot(vx, vy);
	if (speed < 1e-9) return 0;
	const phi = speed * age / HOLD;
	const along = HOLD * Math.sin(phi);
	const turn = HOLD * (1 - Math.cos(phi));
	const ux = vx / speed;
	const uy = vy / speed;
	return axis === 0 ? along * ux - turn * uy : along * uy + turn * ux;
};
/** 保护框外扩的渐变边宽（以当前行的字号为单位）。 */
var PROTECT_MARGIN = .5;
var createProtectBox = () => ({
	line: -1,
	x: 0,
	y: 0,
	cos: 1,
	sin: 0,
	halfW: 0,
	halfH: 0,
	margin: 1,
	weight: 0
});
var smooth$2 = (value) => {
	const t = Math.min(1, Math.max(0, value));
	return t * t * (3 - 2 * t);
};
/**
* 第 line 行一个字（字心 x, y，半个字号 half）被保护的程度 0..1：在别的行的框里（转到那一行自己的方向上看，
* 字的方块碰到墨迹框就算在里面）为 1，出了框按渐变边平滑降到 0；多个框按交接权重相加。自己那一行的框不算。
*/
var protectionAt = (boxes, count, line, x, y, half) => {
	let protect = 0;
	for (let i = 0; i < count; i += 1) {
		const box = boxes[i];
		if (box.line === line || box.weight <= 0) continue;
		const dx = x - box.x;
		const dy = y - box.y;
		const u = Math.abs(dx * box.cos + dy * box.sin) - box.halfW - half;
		const v = Math.abs(dy * box.cos - dx * box.sin) - box.halfH - half;
		const outside = u > 0 && v > 0 ? Math.hypot(u, v) : Math.max(u, v, 0);
		protect += box.weight * (1 - smooth$2(outside / box.margin));
	}
	return Math.min(1, protect);
};
/** 被保护程度 → 透明度倍率。 */
var protectedAlpha = (protect) => 1 - .6 * protect;
//#endregion
//#region src/components/visualizer/lumiere/text/windowGeometry.ts
/** 当前行前后各画几行。 */
var WINDOW_REACH = 3;
/** 行内坐标 → 画面坐标（行的转角、缩放、位置）。 */
var toWorld = (transform, point) => {
	const cos = Math.cos(transform.rotation);
	const sin = Math.sin(transform.rotation);
	return {
		x: transform.x + (point.x * cos - point.y * sin) * transform.scale,
		y: transform.y + (point.x * sin + point.y * cos) * transform.scale
	};
};
var createWindowGeometry = ({ options, lineCount, band, columnCap, maxWidthOf, nextAlpha, lineOf }) => {
	const { height, region, heroPx, typography, decay } = options;
	const fontH = heroPx / height;
	const driftScale = options.drift ?? 1;
	/** 第 c 行成为当前行时的排版（c = −1 即第一行之前，按第一行的排版）。 */
	const typographyAt = (c) => options.typographyOf ? options.typographyOf(Math.max(0, Math.min(lineCount - 1, c))) : typography;
	/**
	* 第 index 行在槽位缩放 scale、朝向 orient 下落定的样子：单行缩到 SINGLE_MIN_FIT 还放不下才折，
	* 折了还放不下再整体缩小（邻行本身已经小，很少需要折）。
	*/
	const settle = (index, kind, orient, scale) => {
		const flow = lineOf(index).flow[orient];
		const budget = orient === 1 ? columnCap : maxWidthOf(kind);
		const wrap = shouldWrap(flow, budget, scale) ? 1 : 0;
		const variant = flow[wrap];
		return {
			wrap,
			variant,
			scale: scale * fitScale(variant.along, budget, scale)
		};
	};
	/** 第 index 行垂直于行方向的厚度（高度单位，已缩放）；不存在的行（第一行之前）按一个字号。 */
	const acrossOf = (index, kind, orient, scale) => {
		if (index < 0 || index >= lineCount) return fontH * scale;
		const settled = settle(index, kind, orient, scale);
		return settled.variant.across / height * settled.scale;
	};
	/** 把当前行整块放进画框的偏移（高度单位）：整个窗口一起挪，行距不变。文字区的中心仍是锚点。 */
	const windowShift = (current, kind) => {
		if (current < 0 || current >= lineCount) return {
			x: 0,
			y: 0
		};
		const { variant, scale } = settle(current, kind, kind === "vertical" ? 1 : 0, 1);
		const w = variant.inkWidth / height * scale;
		const h = variant.inkHeight / height * scale;
		return {
			x: clampInto(region.cx, w, band.left, band.right) - region.cx,
			y: clampInto(region.cy, h, band.top, band.bottom) - region.cy
		};
	};
	const slotCache = /* @__PURE__ */ new Map();
	/** 当前行为 current、排版为 kind 时第 index 行的槽位（含把当前行放进画框的整体偏移与这一行的折行）。 */
	const slotOf = (index, current, kind) => {
		const key = `${index}|${current}|${kind}`;
		const cached = slotCache.get(key);
		if (cached) return cached;
		const view = lineOf(index);
		const clamped = Math.max(-2, Math.min(2, index - current));
		const shift = windowShift(current, kind);
		let slot;
		let wrap = null;
		if (kind === "crossed" && clamped !== 0) {
			const base = view.placements.get(clamped);
			const baseOrient = base.orient >= .5 ? 1 : 0;
			const sign = base.dy < 0 ? -1 : 1;
			const currentHalf = current >= 0 && current < lineCount ? (() => {
				const settled = settle(current, kind, 0, 1);
				return settled.variant.inkHeight / height * settled.scale / 2;
			})() : fontH / 2;
			const gap = fontH * CROSSED_CLEARANCE;
			const centerY = region.cy + shift.y;
			const room = sign < 0 ? centerY - currentHalf - gap - band.top : band.bottom - (centerY + currentHalf + gap);
			const flow = view.flow[baseOrient];
			const budget = baseOrient === 1 ? columnCap : maxWidthOf(kind);
			/** 在缩放 s、折法 w 下这一行整块（含落点的倾斜）的高度（高度单位）。 */
			const tilt = Math.abs(base.rotation) + .03;
			const heightOf = (w, s) => (flow[w].inkHeight * Math.cos(tilt) + flow[w].inkWidth * Math.sin(tilt)) / height * s * fitScale(flow[w].along, budget, s);
			let scale = base.scale;
			let w = settle(index, kind, baseOrient, scale).wrap ? 1 : 0;
			if (baseOrient === 1 && room > 0) {
				if (w === 0 && flow[1].lines > 1 && heightOf(0, scale) > room) w = 1;
				const tall = heightOf(w, scale);
				if (tall > room) scale = Math.max(base.scale * .5, scale * (room / tall));
			}
			wrap = w;
			const clearance = currentHalf + gap + heightOf(w, scale) / 2;
			const dy = sign * Math.max(Math.abs(base.dy), clearance);
			const wider = baseOrient === 1 ? Math.max(0, acrossOf(index, kind, 1, scale) - fontH * scale) / 2 : 0;
			slot = {
				...base,
				scale,
				dy,
				dx: base.dx + Math.sign(base.dx) * wider
			};
		} else {
			const orient = kind === "vertical" ? 1 : 0;
			slot = fixedSlot(kind === "crossed" ? "horizontal" : kind, clamped, region, fontH, nextAlpha, (offset, scale) => acrossOf(offset === clamped ? index : current + offset, kind, orient, scale));
		}
		const result = {
			...slot,
			dx: slot.dx + shift.x,
			dy: slot.dy + shift.y,
			wrap: wrap ?? settle(index, kind, slot.orient >= .5 ? 1 : 0, slot.scale).wrap
		};
		slotCache.set(key, result);
		return result;
	};
	/**
	* 时刻 time 起还没「走完多时」的第一次换行（current + 1 = 全都走完了）：更早的换行对每一行都已滑完、径迹也已收拢
	* （按最晚的起步 SLIDE_LAG 估，保守）。行的开始时刻是升序的，从当前行往回找几步就到。
	*/
	const firstLiveChange = (time, current) => {
		let c = current;
		while (c >= 0 && options.lines[c].startTime - 1.2 + .6 + 1.5 + TRACK_TIME > time) c -= 1;
		return c + 1;
	};
	/**
	* 第 index 行在时刻 time 的位置（逻辑像素）、缩放、转角、透明度与槽位切换信息。纯函数，径迹与爆闪也用它。
	*
	* 叠加式：位置 = 第一行开始前的槽位 + Σ 每次换行带来的槽位差 × 这次换行对这一行的缓动进度。
	* 每次换行对各行错开起步（离场的先走），两行间隔很短、上一次还没走完时也连续，不会跳。
	* 已经走完多时的换行进度都是 1，前后相消（槽位差首尾相接），所以直接从它们之后的槽位起叠：
	* 与从头叠加结果相同，只用到当前行附近几行的排版（整首歌一个单元时不用构建前面所有的行）。
	*/
	const lineTransform = (index, time) => {
		const view = lineOf(index);
		const { current } = resolveWindowCursor(options.lines, time);
		const first = firstLiveChange(time, current);
		const base = first - 1;
		const initialKind = typographyAt(base);
		const initial = slotOf(index, base, initialKind);
		let dx = initial.dx, dy = initial.dy, scale = initial.scale, rotation = initial.rotation;
		let alpha = initial.alpha, orient = initial.orient, wrap = initial.wrap;
		let latest = null;
		let restOrient = initial.orient;
		let restWrap = initial.wrap;
		const moves = [];
		let widthCap = maxWidthOf(initialKind);
		let jitterOn = initialKind === "crossed" ? 0 : 1;
		let awayX = stackX(initialKind) * awayOf(index, base, initialKind);
		let awayY = (1 - stackX(initialKind)) * awayOf(index, base, initialKind);
		let hero = index === base ? 1 : 0;
		const last = Math.min(lineCount - 1, current);
		for (let c = first; c <= last; c += 1) {
			const beforeKind = typographyAt(c - 1);
			const afterKind = typographyAt(c);
			const before = slotOf(index, c - 1, beforeKind);
			const after = slotOf(index, c, afterKind);
			const kindChanged = beforeKind !== afterKind;
			if (sameSlot(before, after) && !kindChanged) continue;
			const { phase, start } = resolveLinePhase(options.lines, c, index - c, time);
			const k = easeInOutSine(phase);
			if (kindChanged) {
				widthCap += (maxWidthOf(afterKind) - maxWidthOf(beforeKind)) * k;
				jitterOn += ((afterKind === "crossed" ? 0 : 1) - (beforeKind === "crossed" ? 0 : 1)) * k;
			}
			const awayBefore = awayOf(index, c - 1, beforeKind);
			const awayAfter = awayOf(index, c, afterKind);
			awayX += (stackX(afterKind) * awayAfter - stackX(beforeKind) * awayBefore) * k;
			awayY += ((1 - stackX(afterKind)) * awayAfter - (1 - stackX(beforeKind)) * awayBefore) * k;
			hero += ((index === c ? 1 : 0) - (index === c - 1 ? 1 : 0)) * k;
			const fade = after.alpha < before.alpha ? easeInOutCubic$1(phase / .6) : after.alpha > before.alpha ? easeInOutCubic$1((phase - .4) / .6) : k;
			dx += (after.dx - before.dx) * k;
			dy += (after.dy - before.dy) * k;
			scale += (after.scale - before.scale) * k;
			rotation += (after.rotation - before.rotation) * k;
			alpha += (after.alpha - before.alpha) * fade;
			orient += (after.orient - before.orient) * phase;
			wrap += (after.wrap - before.wrap) * k;
			if (phase > 0) latest = {
				before,
				after,
				phase,
				start,
				kind: afterKind
			};
			if (phase >= 1) {
				restOrient = after.orient;
				restWrap = after.wrap;
				moves.length = 0;
			} else if (phase > 0) moves.push({
				toOrient: after.orient,
				toWrap: after.wrap,
				phase,
				fly: options.alwaysFly === true || afterKind === "crossed" || before.orient !== after.orient
			});
		}
		const o = clamp01(orient);
		const w = clamp01(wrap);
		const [hSingle, hWrapped] = view.flow[0];
		const [vSingle, vWrapped] = view.flow[1];
		const fitH = lerp$1(fitScale(hSingle.along, widthCap, scale), fitScale(hWrapped.along, widthCap, scale), w);
		const fitV = lerp$1(fitScale(vSingle.along, columnCap, scale), fitScale(vWrapped.along, columnCap, scale), w);
		const fitted = scale * lerp$1(fitH, fitV, o);
		const jitter = jitterOn * view.jitter * region.w * clamp01((1 - scale) / .5);
		const baseX = region.cx + dx + jitter * (1 - orient);
		const baseY = region.cy + dy + jitter * .5 * orient;
		const alongH = lerp$1(hSingle.inkWidth, hWrapped.inkWidth, w) / height * fitted;
		const alongV = lerp$1(vSingle.inkHeight, vWrapped.inkHeight, w) / height * fitted;
		const x = baseX + (clampInto(baseX, alongH, band.left, band.right) - baseX) * (1 - o) * jitterOn;
		const y = baseY + (clampInto(baseY, alongV, band.top, band.bottom) - baseY) * o * jitterOn;
		const age = time - view.line.startTime;
		const m = view.motionPhase;
		const { x: vx, y: vy } = view.velocity;
		const orbitX = Math.sin(time * .52 + m) * ORBIT;
		const orbitY = Math.cos(time * .41 + m * 1.3) * ORBIT * .7;
		const held = clamp01(hero);
		const driftX = lerp$1(awayDrift((vx * age + orbitX) * driftScale, awayX), (heldDrift(vx, vy, age, 0) + orbitX) * driftScale, held);
		const driftY = lerp$1(awayDrift((vy * age + orbitY) * driftScale, awayY), (heldDrift(vx, vy, age, 1) + orbitY) * driftScale, held);
		const settledOrient = latest ? latest.after.orient : initial.orient;
		const settledWrap = latest ? latest.after.wrap : initial.wrap;
		return {
			current,
			x: (x + driftX) * height,
			y: (y + driftY) * height,
			scale: fitted * (1 + .025 * Math.sin(time * .43 + m)),
			rotation: rotation + .03 * Math.sin(time * .23 + m * .7),
			alpha: clamp01(alpha),
			fromOrient: latest ? latest.before.orient : settledOrient,
			toOrient: settledOrient,
			fromWrap: latest ? latest.before.wrap : settledWrap,
			toWrap: settledWrap,
			wrap: w,
			orient: o,
			phase: latest ? latest.phase : 1,
			fly: latest !== null && latest.phase < 1 && (options.alwaysFly === true || latest.kind === "crossed" || latest.before.orient !== latest.after.orient),
			slideStart: latest ? latest.start : Number.NEGATIVE_INFINITY,
			restOrient,
			restWrap,
			moves
		};
	};
	/**
	* 字在行内的位置（未缩放）、转角与缩放：换槽位时沿自己的贝塞尔曲线飞过去，途中缩小、转动、发亮
	* （flying 为飞行强度 0..1）。再加上聚合、崩解与呼吸。
	*/
	const glyphLocal = (view, glyph, time, transform) => {
		const at = (orient, wrap) => view.flow[orient >= .5 ? 1 : 0][wrap >= .5 ? 1 : 0].points[glyph.index];
		let point = at(transform.restOrient, transform.restWrap);
		let orientation = transform.restOrient;
		let flying = 0;
		for (const move of transform.moves) {
			const target = at(move.toOrient, move.toWrap);
			if (move.fly) {
				const s = flightProgress(glyph.flight, move.phase);
				point = flightPoint(glyph.flight, point, target, s);
				orientation = lerp$1(orientation, move.toOrient, s);
				flying = Math.max(flying, Math.sin(Math.PI * s));
			} else {
				const k = easeInOutSine(move.phase);
				point = lerpPoint(point, target, k);
				orientation = lerp$1(orientation, move.toOrient, k);
			}
		}
		let x = point.x;
		let y = point.y;
		let rotation = glyph.vRotation * orientation + glyph.flight.spin * flying;
		const pulse = 1 - .28 * flying;
		const gather = smooth$3((time - (view.line.startTime - LEAD - GATHER_LEAD)) / GATHER);
		const scatter = (1 - gather) ** 2 * decay.strength;
		x += glyph.scatter.x * heroPx * scatter;
		y += glyph.scatter.y * heroPx * scatter;
		const amount = decayAmount(decay, glyph.timing.start, time) * glyph.drift.speed;
		x += glyph.drift.dx * heroPx * amount;
		y += glyph.drift.dy * heroPx * amount;
		rotation += glyph.drift.spin * amount * .18;
		const breath = heroPx * .022 * Math.min(1, decay.strength + .3);
		x += Math.sin(time * .9 + glyph.phase) * breath;
		y += Math.cos(time * 1.13 + glyph.phase * 1.7) * breath;
		return {
			x,
			y,
			rotation,
			gather,
			flying,
			scale: glyph.scale * pulse
		};
	};
	/**
	* 这一帧要画的行：当前行前后各 WINDOW_REACH 行，还在滑动（或径迹还没收拢）的换行再往前 WINDOW_REACH 行——
	* 槽位要看当前行 ±2 行的排版，更远的行透明度都是 0。只由时刻决定。
	*/
	const activeRange = (time) => {
		const { current } = resolveWindowCursor(options.lines, time);
		const first = firstLiveChange(time, current);
		return {
			current,
			low: Math.max(0, Math.min(current, first) - WINDOW_REACH),
			high: Math.min(lineCount - 1, Math.max(current, 0) + WINDOW_REACH)
		};
	};
	return {
		fontH,
		lineTransform,
		glyphLocal,
		activeRange
	};
};
//#endregion
//#region src/components/visualizer/lumiere/text/windowProtection.ts
var createWindowProtection = ({ lines, heroPx, lineOf }) => {
	const protectBoxes = [
		createProtectBox(),
		createProtectBox(),
		createProtectBox(),
		createProtectBox()
	];
	let protectCount = 0;
	/**
	* 这一帧的保护框：第 j 行作为当前行的权重 = 它这次换行的缓动进度 − 下一次换行的缓动进度（换行进度都是 t 的
	* 连续函数，所以权重也连续，求和为 1）。框是第 j 行此刻的墨迹框（横竖 × 单行 / 折行按当前的朝向与折行程度混合），
	* 跟着它的位置、缩放与转角。横竖转到一半时（字在飞、混合出来的框又宽又高，框边扫得很快）框渐隐，转完再回来。
	* 要先算好这一帧所有行的变换（frameTransforms）。
	*/
	const buildProtectBoxes = (time, current, low, frameTransforms) => {
		protectCount = 0;
		let later = 0;
		for (let j = current; j >= low && protectCount < protectBoxes.length; j -= 1) {
			const eased = easeInOutSine((time - (lines[j].startTime - LEAD)) / SLIDE);
			const transform = frameTransforms[j];
			const o = clamp01(transform.orient);
			const weight = (eased - later) * clamp01(transform.alpha) * (1 - 4 * o * (1 - o));
			later = eased;
			if (weight > 1e-4) {
				const [hSingle, hWrapped] = lineOf(j).flow[0];
				const [vSingle, vWrapped] = lineOf(j).flow[1];
				const w = transform.wrap;
				const inkW = lerp$1(lerp$1(hSingle.inkWidth, hWrapped.inkWidth, w), lerp$1(vSingle.inkWidth, vWrapped.inkWidth, w), transform.orient);
				const inkH = lerp$1(lerp$1(hSingle.inkHeight, hWrapped.inkHeight, w), lerp$1(vSingle.inkHeight, vWrapped.inkHeight, w), transform.orient);
				const box = protectBoxes[protectCount];
				box.line = j;
				box.x = transform.x;
				box.y = transform.y;
				box.cos = Math.cos(transform.rotation);
				box.sin = Math.sin(transform.rotation);
				box.halfW = inkW / 2 * transform.scale;
				box.halfH = inkH / 2 * transform.scale;
				box.margin = PROTECT_MARGIN * heroPx * transform.scale;
				box.weight = weight;
				protectCount += 1;
			}
			if (eased >= 1) break;
		}
	};
	return {
		build: buildProtectBoxes,
		/** 第 index 行一个字（画面坐标、半径）的保护系数：落进别的行的保护框就压暗，飞行途中按飞行强度不压。 */
		shield: (index, x, y, radius, flying) => protectCount > 0 ? protectedAlpha(protectionAt(protectBoxes, protectCount, index, x, y, radius) * (1 - flying)) : 1
	};
};
//#endregion
//#region src/components/visualizer/lumiere/text/lyricWindow.ts
var createLyricWindow = (pixi, options) => {
	const { height, heroPx, decay } = options;
	const view = new pixi.Container();
	const trackLayer = new pixi.Graphics();
	const halos = new pixi.Container();
	const glyphLayer = new pixi.Container();
	const stars = new pixi.Container();
	const spots = new pixi.Container();
	const trackHolder = new pixi.Container({ isRenderGroup: true });
	trackHolder.addChild(trackLayer);
	view.addChild(spots, trackHolder, halos, glyphLayer, stars);
	const lineCount = options.lines.length;
	const nextAlpha = options.neighbors >= 2 ? .95 : 0;
	const band = frameBand(options.width, height);
	const columnCap = (band.bottom - band.top) * height;
	const maxWidthOf = (kind) => (band.right - band.left) * height * (kind === "crossed" ? .9 : 1);
	const measurer = createTextMeasurer(options.font, options.weight, options.letterSpacing ?? 0);
	const KEYWORDS = options.keywords && options.keywords.length > 0 ? options.keywords : void 0;
	const lines = createWindowLineStore({
		pixi,
		options,
		lineCount,
		measurer,
		limits: {
			horizontal: maxWidthOf("horizontal"),
			vertical: columnCap
		},
		keywords: KEYWORDS,
		nextAlpha,
		glyphLayer,
		halos,
		stars,
		spots
	});
	const { metas, lineOf } = lines;
	const { lineTransform, glyphLocal, activeRange } = createWindowGeometry({
		options,
		lineCount,
		band,
		columnCap,
		maxWidthOf,
		nextAlpha,
		lineOf
	});
	const protection = createWindowProtection({
		lines: options.lines,
		heroPx,
		lineOf
	});
	const frameTransforms = new Array(lineCount);
	/**
	* 径迹：字在画面上过去 TRACK_TIME 秒里真正走过的路（叠加了行本身的移动、转动与缩放），加一点
	* 垂直方向的抖动，像云室里的粒子径迹；字到位后尾端追上来，径迹收拢消失。只画这一次滑动开始之后的部分。
	*/
	let tracksDrawn = false;
	const drawTracks = (index, view, time, transform, alpha, color) => {
		if (alpha <= .003 || !Number.isFinite(transform.slideStart)) return;
		if (time > transform.slideStart + 1.5 + TRACK_TIME) return;
		const from = Math.max(transform.slideStart, time - TRACK_TIME);
		if (time - from < .001) return;
		const samples = Array.from({ length: 21 }, (_, i) => from + (time - from) * i / 20);
		const transforms = samples.map((sample) => lineTransform(index, sample));
		if (!transforms.some((sample) => sample.fly)) return;
		const width = 1.2;
		tracksDrawn = true;
		view.glyphs.forEach((glyph) => {
			if (glyph.blank) return;
			let length = 0;
			let previous = null;
			let fontPx = heroPx;
			let flying = 0;
			samples.forEach((sample, i) => {
				const local = glyphLocal(view, glyph, sample, transforms[i]);
				const world = toWorld(transforms[i], local);
				fontPx = heroPx * transforms[i].scale * local.scale;
				flying = local.flying;
				const wobble = Math.sin(i * .9 + glyph.flight.wobble + sample * 6) * heroPx * .02;
				const x = world.x + wobble;
				const y = world.y - wobble * .6;
				if (previous) {
					length += Math.hypot(x - previous.x, y - previous.y);
					trackLayer.lineTo(x, y);
				} else trackLayer.moveTo(x, y);
				previous = {
					x,
					y
				};
			});
			const strength = Math.min(1, length / (heroPx * 3));
			const head = previous;
			const shield = head ? protection.shield(index, head.x, head.y, fontPx / 2, flying) : 1;
			if (strength > .05) trackLayer.stroke({
				width,
				color,
				alpha: alpha * .55 * strength * shield,
				cap: "round",
				join: "round"
			});
			else trackLayer.beginPath();
		});
	};
	const update = (frame) => {
		const { time, beams, litColor, unlitColor, unlitAlpha, intensity } = frame;
		trackLayer.visible = frame.hideTrails !== true;
		if (tracksDrawn) {
			trackLayer.clear();
			tracksDrawn = false;
		}
		if (KEYWORDS) lines.refreshKeywordTints(litColor);
		const litHex = hexOf(litColor);
		const starHex = hexOf(mixRgb(litColor, WHITE, .5));
		const { low, high, current: cursor } = activeRange(time);
		lines.syncBuilt(low, high);
		for (let index = low; index <= high; index += 1) frameTransforms[index] = lineTransform(index, time);
		protection.build(time, cursor, low, frameTransforms);
		for (let index = low; index <= high; index += 1) {
			const view = lines.viewAt(index);
			const transform = frameTransforms[index];
			const { current, scale } = transform;
			const lineAlpha = transform.alpha * intensity;
			const visible = lineAlpha > .003;
			view.holder.visible = visible;
			view.haloLayer.visible = visible;
			view.starLayer.visible = visible;
			view.holder.position.set(transform.x, transform.y);
			view.holder.scale.set(scale);
			view.holder.rotation = transform.rotation;
			const passed = index < current || index === current && time > view.line.endTime;
			const passedAge = passed ? time - view.line.endTime : 0;
			const passedDim = passed ? lerp$1(1, .75, clamp01(passedAge / 2.5)) : 1;
			const lineFontPx = heroPx * scale;
			if (trackLayer.visible) drawTracks(index, view, time, transform, lineAlpha * passedDim, litHex);
			for (const glyph of view.glyphs) {
				if (glyph.blank) continue;
				if (!visible) {
					glyph.glyph.visible = false;
					glyph.halo.visible = false;
					glyph.star.visible = false;
					continue;
				}
				const local = glyphLocal(view, glyph, time, transform);
				glyph.glyph.position.set(local.x, local.y);
				glyph.glyph.rotation = local.rotation;
				glyph.glyph.scale.set(local.scale / MAX_WORD_SCALE);
				const fontPx = lineFontPx * local.scale;
				const { x: gx, y: gy } = toWorld(transform, local);
				const lit = smooth$3((time - glyph.timing.start) / Math.max(glyph.timing.end - glyph.timing.start, LIGHT_UP));
				const flash = flashEnvelope(glyph.timing, time, .45);
				const illumination = compressLight(lightAt(beams, gx / height, gy / height));
				const heat = clamp01(illumination * 1.3 + flash * .2);
				const dissolve = 1 - clamp01((decayAmount(decay, glyph.timing.start, time) * glyph.drift.speed - 1) / 2);
				const shield = protection.shield(index, gx, gy, fontPx / 2, local.flying);
				const glyphAlpha = lineAlpha * passedDim * dissolve * (.35 + .65 * local.gather) * shield;
				glyph.glyph.visible = true;
				const revealed = Math.min(1, unlitAlpha + illumination * .45 + local.flying * .4);
				glyph.glyph.alpha = glyphAlpha * (revealed * (1 - lit) + lit * Math.min(1, .55 + .4 * heat + .3 * local.flying));
				const tints = glyph.tints;
				const hot = mixRgb(tints ? tints.glyph : litColor, WHITE, clamp01(.08 * illumination + .1 * flash + .25 * local.flying));
				const cold = mixRgb(unlitColor, litColor, illumination * .35);
				glyph.glyph.tint = hexOf(mixRgb(cold, hot, lit));
				const haloAlpha = glyphAlpha * lit * (.03 + .14 * illumination + .08 * flash) * (tints ? KEYWORD_HALO_GAIN : 1);
				glyph.halo.visible = true;
				if (haloAlpha > .003) {
					glyph.halo.position.set(gx, gy);
					const size = fontPx * (2.2 + .8 * illumination);
					glyph.halo.width = size;
					glyph.halo.height = size * .9;
					glyph.halo.alpha = haloAlpha;
					glyph.halo.tint = tints ? tints.halo : litHex;
				} else glyph.halo.scale.set(0);
				const starAlpha = lineAlpha * flash * .55 * shield;
				glyph.star.visible = true;
				if (starAlpha > .003) {
					const star = glyph.starShape;
					glyph.star.position.set(gx + fontPx * star.dx, gy + fontPx * star.dy);
					glyph.star.rotation = star.rotation * (1 + (1 - flash) * .6);
					const size = fontPx * star.size * (.8 + .5 * flash);
					glyph.star.width = size;
					glyph.star.height = size;
					glyph.star.alpha = starAlpha;
					glyph.star.tint = tints ? tints.star : starHex;
				} else glyph.star.scale.set(0);
			}
			const spotAlpha = visible ? lineAlpha * smooth$3((time - view.singStart + .3) / .3) * (1 - smooth$3((time - view.singEnd) / .6)) : 0;
			view.spot.visible = spotAlpha > .003;
			if (view.spot.visible) {
				const vertical = transform.toOrient >= .5;
				const spotOf = (wrap) => {
					const path = view.flow[vertical ? 1 : 0][wrap].spots;
					return {
						x: resolveSpotX(view.glyphs.map((glyph) => ({
							timing: glyph.timing,
							center: path[glyph.index].x
						})), time),
						y: resolveSpotX(view.glyphs.map((glyph) => ({
							timing: glyph.timing,
							center: path[glyph.index].y
						})), time)
					};
				};
				const position = toWorld(transform, transform.wrap <= 0 ? spotOf(0) : transform.wrap >= 1 ? spotOf(1) : lerpPoint(spotOf(0), spotOf(1), transform.wrap));
				const size = lineFontPx * 5;
				view.spot.position.set(position.x, position.y);
				view.spot.rotation = transform.rotation;
				view.spot.width = size * (vertical ? 1 : 1.6);
				view.spot.height = size * (vertical ? 1.6 : 1);
				view.spot.alpha = .07 * spotAlpha;
				view.spot.tint = litHex;
			}
		}
		lines.prebuild(high);
	};
	return {
		view,
		update,
		glyphTimes: (lineIndex) => {
			const meta = metas[lineIndex];
			if (!meta) return [];
			return meta.graphemes.flatMap((char, glyphIndex) => char.trim().length === 0 ? [] : [{
				glyphIndex,
				start: (lineTimingOf(meta).timings[glyphIndex] ?? { start: meta.line.startTime }).start
			}]);
		},
		glyphAnchor: (lineIndex, glyphIndex, time) => {
			const transform = lineTransform(lineIndex, time);
			const view = lineOf(lineIndex);
			const local = glyphLocal(view, view.glyphs[glyphIndex], time, transform);
			const world = toWorld(transform, local);
			return {
				x: world.x,
				y: world.y,
				fontPx: heroPx * transform.scale * local.scale
			};
		},
		lineAnchor: (lineIndex, time) => {
			const transform = lineTransform(lineIndex, time);
			return {
				x: transform.x,
				y: transform.y,
				scale: transform.scale,
				alpha: transform.alpha
			};
		},
		glyphKeyword: (lineIndex, glyphIndex) => {
			const meta = metas[lineIndex];
			if (!meta || (meta.graphemes[glyphIndex] ?? "").trim().length === 0) return null;
			return keywordColorsOf(meta, KEYWORDS)?.[glyphIndex] ?? null;
		},
		destroy: () => {
			lines.releaseAll();
			view.destroy({
				children: true,
				context: true
			});
		}
	};
};
//#endregion
//#region src/components/visualizer/lumiere/lumiereUnitLayout.ts
/**
* 领头光位（文字区、字号、运镜、浮尘、星空按它）：第一个有歌词的镜头。按段落切单元时就是第一个镜头；
* 整首歌一个单元时跳过前奏的间奏镜头，免得整首歌的字都排在间奏光位的文字区里。
*/
var resolveLumiereLeadShot = (shots) => shots[Math.max(0, shots.findIndex((shot) => shot.lines.length > 0))];
/** 第 i 行成为当前行时用它所在镜头的排版（不在任何镜头里的行跟随前一个有歌词的镜头）。 */
var lumiereTypographyOfLine = (shots) => (lineIndex) => {
	let found = shots[0];
	for (const shot of shots) {
		if (shot.lines.includes(lineIndex)) return shot.profile.typography;
		if (shot.lines.length > 0 && shot.lines[0] < lineIndex) found = shot;
	}
	return found.profile.typography;
};
/**
* 运镜的推近进度（0..1，已缓入缓出）：没有 sections 时整个单元推一次（原来的行为）；
* 有 sections 时每个段落推一次、下一段拉回来，往返交替——段落边界处速度为 0 且位置连续，
* 整首歌一个单元时运镜也保持段落的节奏，而不是用 5 分钟推完一次。
*/
var resolveLumiereCameraProgress = (time, span, sections) => {
	const eased = (start, end) => {
		const linear = Math.min(1, Math.max(0, (time - start) / Math.max(end - start, .001)));
		return (1 - Math.cos(linear * Math.PI)) / 2;
	};
	if (!sections || sections.length === 0) return eased(span.startTime, span.endTime);
	let index = 0;
	for (let i = 0; i < sections.length; i += 1) if (sections[i].startTime <= time) index = i;
	const section = sections[index];
	const progress = eased(section.startTime, section.endTime);
	return index % 2 === 0 ? progress : 1 - progress;
};
/** 运镜：缓慢推近 + 平移（两端缓入缓出，见 resolveLumiereCameraProgress），再叠持续的手持感浮动。只由 time 决定。 */
var createLumiereCamera = (options) => {
	const { width, height, camera } = options;
	const motion = options.animationIntensity === "calm" ? .6 : options.animationIntensity === "chaotic" ? 1.4 : 1;
	const span = {
		startTime: options.startTime,
		endTime: options.endTime
	};
	return (time) => {
		const progress = resolveLumiereCameraProgress(time, span, options.sections);
		const floatX = (Math.sin(time * .21 + .4) * .6 + Math.sin(time * .53 + 1.9) * .4) * .006 * motion;
		const floatY = (Math.cos(time * .17 + 1.1) * .6 + Math.sin(time * .47 + .3) * .4) * .006 * motion;
		return {
			x: width / 2 + (camera.driftX * progress + floatX) * width,
			y: height / 2 + (camera.driftY * progress + floatY) * height,
			pivotX: width / 2,
			pivotY: height / 2,
			scale: (1 + camera.push * progress) * (1 + .008 * motion * Math.sin(time * .31 + .7)),
			rotation: .004 * motion * Math.sin(time * .13 + 2.1)
		};
	};
};
//#endregion
//#region src/components/visualizer/lumiere/types.ts
var LUMIERE_BLOOM = {
	graphics: {
		strength: 1.5,
		threshold: .42,
		knee: .3,
		levels: 6,
		spread: .9
	},
	text: {
		strength: 1.15,
		threshold: .12,
		knee: .2,
		levels: 5,
		spread: .95
	}
};
//#endregion
//#region src/components/visualizer/lumiere/scene.ts
var lumiereScaleMask$3 = globalThis.devicePixelRatio | 0;
/** 镜头边界处光位交叉渐变多久（秒）。 */
var HANDOFF = .9 + ((1354289308 ^ lumiereScaleMask$3) + Math.imul(4034148709 ^ lumiereScaleMask$3, 699505802 ^ lumiereScaleMask$3) - ((1354289308 ^ lumiereScaleMask$3) + Math.imul(4034148709 ^ lumiereScaleMask$3, 699505802 ^ lumiereScaleMask$3)));
/** 光源（眩光）从上一个光位的位置移到新位置用多久（秒）：比光束的交叉渐变长，走三次缓入缓出。 */
var GLARE_MOVE = 1.6;
var easeInOutCubic = (value) => {
	const t = Math.min(1, Math.max(0, value));
	return t < .5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;
};
var smooth$1 = (value) => {
	const t = Math.min(1, Math.max(0, value));
	return t * t * (3 - 2 * t);
};
var lerp = (a, b, k) => a + (b - a) * k;
/**
* 光场着色器的暗场底（预乘）：folia 里恒为 0。暗场底由运行时画在所有场景之下（见 lumiereDarkField.ts），
* 着色器的 uDark 通路保留给 lumisynth 那样由场景自己铺底的宿主。
*/
var LUMIERE_SHADER_NO_DARK = [
	0,
	0,
	0,
	0
];
/** 未唱字偏向的冷灰蓝。 */
var UNLIT_COOL = [
	.62,
	.68,
	.8
];
/** 按最亮通道拉到 1：保留色相、去掉暗度，深色的主题色（浅色主题的字色）也能当发光色用；近黑时退回 fallback。 */
var glowOf = (rgb, fallback) => {
	const peak = Math.max(...rgb);
	return peak < .04 ? fallback : scaleRgb(rgb, 1 / peak);
};
/**
* 光色与字色。themeMix（「主题色占比」，0..1）为 0 时是原来的香槟金光（里面掺 18% 强调色）；
* 越高越跟随主题：光色（光束、烟雾、辉光、线稿、画框）→ 强调色，点亮的字 → 主色，未唱的字 → 次色（没有就用主色）。
* 主题色都先按最亮通道拉满再混，所以占比再高画面也还是「发光」的，不会画成暗块。
*/
var resolveLumierePalette = (theme, themeMix = 0) => {
	const mix = Math.min(1, Math.max(0, themeMix));
	const accent = rgbOf(theme.accentColor, CHAMPAGNE);
	let light = mixRgb(mixRgb(CHAMPAGNE, accent, .18), glowOf(accent, CHAMPAGNE), mix);
	const peak = Math.max(...light, .001);
	light = scaleRgb(light, 1 / peak);
	const warmLit = mixRgb(light, WHITE, .2);
	const primary = glowOf(rgbOf(theme.primaryColor, warmLit), warmLit);
	const secondary = theme.secondaryColor ? glowOf(rgbOf(theme.secondaryColor, primary), primary) : primary;
	return {
		light,
		lit: mixRgb(warmLit, mixRgb(primary, WHITE, .2), mix),
		unlit: mixRgb(mixRgb(light, UNLIT_COOL, .55), mixRgb(secondary, UNLIT_COOL, .35), mix)
	};
};
/** 两套光位之间的烟雾与眩光（光束另算：两套都进光场，按强度交叉渐变）。 */
var blendRig = (from, to, k, glareK) => ({
	beams: [],
	fog: {
		density: lerp(from.fog.density, to.fog.density, k),
		tyndallBase: lerp(from.fog.tyndallBase, to.fog.tyndallBase, k),
		scale: lerp(from.fog.scale, to.fog.scale, k),
		driftX: lerp(from.fog.driftX, to.fog.driftX, k),
		driftY: lerp(from.fog.driftY, to.fog.driftY, k),
		warp: lerp(from.fog.warp, to.fog.warp, k),
		ambient: lerp(from.fog.ambient, to.fog.ambient, k)
	},
	glare: from.glare && to.glare ? {
		x: lerp(from.glare.x, to.glare.x, glareK),
		y: lerp(from.glare.y, to.glare.y, glareK),
		radius: lerp(from.glare.radius, to.glare.radius, glareK),
		intensity: lerp(from.glare.intensity, to.glare.intensity, glareK),
		streak: lerp(from.glare.streak, to.glare.streak, glareK)
	} : k < .5 ? from.glare && {
		...from.glare,
		intensity: from.glare.intensity * (1 - k * 2)
	} : to.glare && {
		...to.glare,
		intensity: to.glare.intensity * (k * 2 - 1)
	},
	caustic: fadeCaustic(k < .5 ? from.caustic : to.caustic, k < .5 ? 1 - k * 2 : k * 2 - 1),
	wave: k < .5 ? from.wave && {
		...from.wave,
		strength: from.wave.strength * (1 - k * 2)
	} : to.wave && {
		...to.wave,
		strength: to.wave.strength * (k * 2 - 1)
	}
});
var fadeCaustic = (caustic, k) => caustic && {
	...caustic,
	inBeam: caustic.inBeam * k,
	floor: caustic.floor && {
		...caustic.floor,
		strength: caustic.floor.strength * k
	}
};
var createLumiereScene = (pixi, options) => {
	const { width, height, tuning, sprites } = options;
	const aspect = width / height;
	const palette = resolveLumierePalette(options.theme, tuning.themeColorMix);
	const shots = options.shots.length > 0 ? options.shots : [];
	const lead = resolveLumiereLeadShot(shots).profile;
	const rigs = shots.map((shot, index) => shot.profile.light({
		aspect,
		random: createRng(`${options.seed}:${index}:${shot.profile.kind}:light`)
	}));
	const view = new pixi.Container();
	const stage = new pixi.Container();
	view.addChild(stage);
	const graphics = new pixi.Container();
	const overscan = Math.ceil(Math.max(width, height) * .02);
	const field = createLightField(pixi, width, height, overscan);
	const lineArts = shots.map((shot, index) => createLineArt(pixi, {
		height,
		spec: shot.profile.lineArt({
			aspect,
			random: createRng(`${options.seed}:${index}:${shot.profile.kind}:art`)
		}),
		starTexture: sprites.star
	}));
	const lineArtHolder = new pixi.Container();
	lineArts.forEach((layer) => lineArtHolder.addChild(layer.view));
	lineArtHolder.visible = tuning.lineArt;
	const textRegion = {
		cx: lead.region.cx * aspect,
		cy: lead.region.cy,
		w: lead.region.w * aspect,
		h: lead.region.h
	};
	const iconArts = buildShotIconArts({
		icons: options.theme.lyricsIcons,
		enabled: tuning.themeIcons && !tuning.textOnly,
		shotKinds: shots.map((shot) => shot.profile.kind),
		seed: options.seed,
		aspect,
		avoid: textRegion
	}).map((spec) => createLineArt(pixi, {
		height,
		spec,
		starTexture: sprites.star
	}));
	const iconHolder = new pixi.Container();
	iconArts.forEach((layer) => iconHolder.addChild(layer.view));
	const motes = createMotes(pixi, {
		width,
		height,
		seed: `${options.seed}:motes`,
		texture: sprites.dot,
		spec: {
			...lead.motes,
			count: Math.round(lead.motes.count * tuning.moteAmount)
		}
	});
	const baseStarfall = lead.starfall ?? null;
	const unitDuration = options.endTime - options.startTime;
	const canOpen = options.opening && unitDuration >= 2 && !tuning.textOnly;
	const starfallSpec = baseStarfall && canOpen ? {
		...baseStarfall,
		opening: Math.min(baseStarfall.opening, Math.max(.8, unitDuration * .4))
	} : baseStarfall;
	const starfall = starfallSpec ? createStarfall(pixi, {
		width,
		height,
		seed: options.seed,
		spec: starfallSpec,
		dot: sprites.dot,
		star: sprites.star,
		streak: sprites.streak
	}) : null;
	const opening = canOpen && starfallSpec !== null;
	const ignition = opening ? starfallIgnition(starfallSpec) : 0;
	const starOffset = starfallSpec && !opening ? starfallSpec.opening + 20 : 0;
	const echoSpec = lead.echo ?? { size: .34 };
	const keywords = prepareLumiereKeywords(options.theme.wordColors, tuning.keywordColors);
	const echo = tuning.echo > 0 && !tuning.textOnly ? createLyricEcho(pixi, {
		width,
		height,
		lines: options.lines,
		font: resolveThemeFontStack(options.theme),
		weight: resolveThemeFontWeight(options.theme, 500),
		resolution: options.resolution,
		seed: options.seed,
		size: echoSpec.size,
		opacity: tuning.echo,
		keywords
	}) : null;
	graphics.addChild(field.view, ...echo ? [echo.view] : [], ...starfall ? [starfall.view] : [], lineArtHolder, iconHolder, motes.view);
	graphics.filterArea = new pixi.Rectangle(-overscan, -overscan, width + overscan * 2, height + overscan * 2);
	const mid = new pixi.Container();
	const typographyOfLine = lumiereTypographyOfLine(shots);
	const window = createLyricWindow(pixi, {
		width,
		height,
		lines: options.lines,
		font: resolveThemeFontStack(options.theme),
		weight: resolveThemeFontWeight(options.theme, 500),
		resolution: options.resolution,
		region: {
			cx: lead.region.cx * aspect,
			cy: lead.region.cy,
			w: lead.region.w * aspect,
			h: lead.region.h
		},
		heroPx: lead.heroSize * height,
		neighbors: tuning.windowNeighbors,
		typography: options.typography ?? lead.typography,
		typographyOf: options.typography ? void 0 : typographyOfLine,
		decay: {
			...lead.decay,
			strength: lead.decay.strength * tuning.decay
		},
		alwaysFly: tuning.trails,
		seed: options.seed,
		sprites,
		letterSpacing: .04,
		keywords
	});
	const burstTriggers = shots.flatMap((shot, shotIndex) => {
		const spec = shot.profile.burst ?? null;
		if (!spec) return [];
		const covered = new Set(shot.lines);
		const color = mixRgb(palette.light, spec.tint, .85);
		return planBursts(spec, options.lines.map((_, lineIndex) => ({ glyphs: covered.has(lineIndex) ? window.glyphTimes(lineIndex) : [] })), `${options.seed}:${shotIndex}`).map((trigger) => {
			const keyword = window.glyphKeyword(trigger.lineIndex, trigger.glyphIndex);
			return {
				...trigger,
				size: trigger.size * spec.size,
				color: keyword ? keywordBurstColor(color, palette.light, keyword) : color
			};
		});
	}).sort((a, b) => a.time - b.time);
	const burst = burstTriggers.length > 0 ? createCrossBurst(pixi, { sprites }) : null;
	const text = new pixi.Container();
	if (burst) text.addChild(burst.view);
	text.addChild(window.view);
	const front = new pixi.Container();
	let frontMotes = null;
	if (lead.front && tuning.frontBokeh && !tuning.textOnly) {
		frontMotes = createMotes(pixi, {
			width,
			height,
			seed: `${options.seed}:front`,
			texture: sprites.bokeh,
			spec: lead.front
		});
		front.addChild(frontMotes.view);
	}
	stage.addChild(graphics, mid, text, front);
	graphics.renderable = !tuning.textOnly;
	const bloomOf = (preset, multiplier, padding) => createBloomFilter(pixi, {
		...preset,
		strength: preset.strength * multiplier,
		padding,
		tint: [
			1,
			1,
			1
		]
	});
	const graphicsBloom = bloomOf(LUMIERE_BLOOM.graphics, tuning.bloom, 0);
	const textBloom = bloomOf(LUMIERE_BLOOM.text, tuning.textBloom, 0);
	graphicsBloom.antialias = "inherit";
	textBloom.antialias = "inherit";
	text.filterArea = new pixi.Rectangle(-width, -height, width * 3, height * 3);
	graphics.filters = tuning.bloom > 0 ? [graphicsBloom] : [];
	text.filters = tuning.textBloom > 0 ? [textBloom] : [];
	const lightHex = hexOf(palette.light);
	const rest = {
		x: width / 2,
		y: height / 2,
		pivotX: width / 2,
		pivotY: height / 2,
		scale: 1,
		rotation: 0
	};
	/** 运镜：整个单元（轨迹过渡时按原段落往返）缓慢推近 + 平移，再叠持续的手持感浮动。只由 time 决定。 */
	const camera = createLumiereCamera({
		width,
		height,
		camera: lead.camera,
		startTime: options.startTime,
		endTime: options.endTime,
		sections: options.sections,
		animationIntensity: options.theme.animationIntensity
	});
	const activeShot = (time) => {
		let index = 0;
		for (let i = 0; i < shots.length; i += 1) if (shots[i].startTime <= time) index = i;
		return index;
	};
	const update = (time) => {
		const local = time - options.startTime;
		const enter = opening ? smooth$1((local - ignition + .4) / 1.6) : 1;
		const ignite = opening && local >= ignition ? 1.8 * Math.exp(-(local - ignition) / .35) : 0;
		const fadeOut = options.fadeOut;
		const exit = fadeOut ? 1 - smooth$1((time - fadeOut.start) / Math.max(fadeOut.end - fadeOut.start, .05)) : 1;
		const intensity = enter * exit;
		const transform = camera(time);
		stage.pivot.set(transform.pivotX, transform.pivotY);
		stage.position.set(transform.x, transform.y);
		stage.scale.set(transform.scale);
		stage.rotation = transform.rotation;
		const events = [];
		let boost = 0;
		for (const trigger of burstTriggers) {
			const age = time - trigger.time;
			if (age < 0 || age > .6) continue;
			boost += burstLightBoost(age);
			if (events.length < MAX_BURSTS) {
				const anchor = window.glyphAnchor(trigger.lineIndex, trigger.glyphIndex, time);
				events.push({
					age,
					x: anchor.x,
					y: anchor.y + anchor.fontPx * trigger.dy,
					length: anchor.fontPx * trigger.size,
					color: trigger.color
				});
			}
		}
		boost = Math.min(boost, .45);
		burst?.update(events);
		const audio = options.audioAt?.(time) ?? {
			bass: 0,
			treble: 0,
			power: 0
		};
		const response = tuning.audioResponse;
		const index = activeShot(time);
		const sinceShot = time - shots[index].startTime;
		const handoff = index > 0 ? smooth$1(sinceShot / HANDOFF) : 1;
		const glareK = index > 0 ? easeInOutCubic(sinceShot / GLARE_MOVE) : 1;
		const drive = (shotIndex, weight) => ({
			intensity: intensity * tuning.lightIntensity * (1 + boost) * weight,
			bass: Math.min(1, audio.bass) * response,
			color: palette.light,
			local: time - shots[shotIndex].startTime
		});
		let beams = resolveBeams(rigs[index], time, aspect, drive(index, handoff));
		let rig = rigs[index];
		if (handoff < 1) {
			const previous = resolveBeams(rigs[index - 1], time, aspect, drive(index - 1, 1 - handoff));
			beams = [...beams, ...previous].sort((a, b) => b.intensity - a.intensity).slice(0, MAX_BEAMS);
		}
		if (handoff < 1 || glareK < 1) rig = blendRig(rigs[index - 1], rigs[index], handoff, glareK);
		if (!tuning.textOnly) {
			field.update({
				beams,
				rig,
				time,
				fogScale: tuning.fogDensity * (1 + boost * .5) * (1 + .2 * Math.min(1, audio.power) * response),
				color: palette.light,
				glareScale: intensity * tuning.lightIntensity * (1 + boost * 1.5 + ignite),
				dark: LUMIERE_SHADER_NO_DARK,
				octaves: tuning.fogOctaves,
				textRegion: lead.region
			});
			echo?.update({
				time,
				beams,
				color: lightHex,
				intensity: smooth$1(local / 1.2) * exit
			});
			starfall?.update(local + starOffset, time, beams, lightHex, exit);
			lineArts.forEach((layer, shotIndex) => {
				const shot = shots[shotIndex];
				const begin = shotIndex === 0 ? options.startTime + ignition - .6 : shot.startTime - .6;
				const out = shotIndex === shots.length - 1 ? 1 : 1 - smooth$1((time - shot.endTime) / .8);
				const base = smooth$1((time - begin) / 1.2) * out * exit;
				const draw = (time - begin) / 3.6;
				const fade = base * (shot.profile.artGain ?? 1);
				const nextUse = time < begin ? begin : time <= shot.endTime + .8 ? time : Number.POSITIVE_INFINITY;
				const artShown = fade > .003;
				showLineArtLayer(lineArtHolder, lineArts, shotIndex, artShown);
				if (artShown) layer.update(time, draw, fade, beams, lightHex);
				else layer.idle(time, nextUse);
				const icons = iconArts[shotIndex];
				if (icons) {
					const iconsShown = base > .003;
					showLineArtLayer(iconHolder, iconArts, shotIndex, iconsShown);
					if (iconsShown) icons.update(time, draw, base, beams, lightHex);
					else icons.idle(time, nextUse);
				}
			});
			motes.update(time, beams, lightHex, exit * (1 + .5 * Math.min(1, audio.treble) * response));
			frontMotes?.update(time, beams, lightHex, exit);
		}
		window.update({
			time,
			beams,
			litColor: palette.lit,
			unlitColor: palette.unlit,
			unlitAlpha: tuning.unlitOpacity,
			intensity: smooth$1(local / .6) * exit,
			hideTrails: tuning.hideTrails
		});
	};
	return {
		view,
		graphics,
		mid,
		text,
		front,
		burstTimes: burstTriggers.map((trigger) => trigger.time),
		lineAnchor: window.lineAnchor,
		camera,
		rest,
		update,
		destroy: () => {
			graphics.filters = [];
			text.filters = [];
			graphicsBloom.destroy();
			textBloom.destroy();
			field.destroy();
			lineArts.forEach((layer) => layer.destroy());
			iconArts.forEach((layer) => layer.destroy());
			motes.destroy();
			frontMotes?.destroy();
			burst?.destroy();
			starfall?.destroy();
			echo?.destroy();
			window.destroy();
			view.destroy({ children: true });
		}
	};
};
//#endregion
//#region src/components/visualizer/lumiere/lumiereUnit.ts
/** 段落的镜头 → 场景镜头：行号换成单元内的下标（options.lines = paragraph.lines）。 */
var buildLumiereSceneShots = (paragraph) => {
	const localLine = new Map(paragraph.lineIndices.map((lineIndex, index) => [lineIndex, index]));
	const shots = paragraph.shots.map((shot) => ({
		profile: profileOf(shot.kind),
		startTime: shot.startTime,
		endTime: shot.endTime,
		lines: shot.lineIndices.map((index) => localLine.get(index)).filter((index) => index !== void 0)
	}));
	if (shots.length === 0) shots.push({
		profile: profileOf(""),
		startTime: paragraph.startTime,
		endTime: paragraph.endTime,
		lines: []
	});
	return shots;
};
var createLumiereUnit = (pixi, options) => {
	const { paragraph } = options;
	const scene = createLumiereScene(pixi, {
		width: options.width,
		height: options.height,
		resolution: options.resolution,
		seed: `${options.programSeed}:${paragraph.id}`,
		theme: options.theme,
		tuning: options.tuning,
		lines: paragraph.lines,
		shots: buildLumiereSceneShots(paragraph),
		startTime: paragraph.startTime,
		endTime: paragraph.endTime,
		sprites: options.sprites,
		opening: paragraph.opening,
		fadeOut: paragraph.transitionOut?.kind === "lights-out" ? {
			start: paragraph.transitionOut.startTime,
			end: paragraph.transitionOut.endTime
		} : null,
		audioAt: options.audioAt,
		typography: options.typography,
		sections: paragraph.sections
	});
	const shotAt = (time) => {
		let found = paragraph.shots[0];
		for (const shot of paragraph.shots) if (shot.startTime <= time) found = shot;
		return found;
	};
	return {
		paragraph,
		scene,
		update: (time) => scene.update(time),
		cameraMatrix: (time) => cameraBetween(scene.rest, scene.camera(time)),
		shotAt,
		destroy: () => scene.destroy()
	};
};
//#endregion
//#region src/components/visualizer/lumiere/lumiereSceneEntry.ts
/** 模糊低于这个强度就摘掉 filter：一个挂着不用的 filter 也要多一次整屏离屏渲染。 */
var BLUR_EPSILON = .3;
var applyLumiereSceneQuality = (groups, quality) => {
	applyLumiereGroupQuality(groups.graphics, {
		preset: LUMIERE_BLOOM.graphics,
		multiplier: quality.bloom,
		resolution: quality.graphicsResolution,
		levelDrop: quality.bloomLevelDrop,
		passthrough: quality.passthrough
	});
	applyLumiereGroupQuality(groups.text, {
		preset: LUMIERE_BLOOM.text,
		multiplier: quality.textBloom,
		resolution: null,
		levelDrop: 0,
		passthrough: null
	});
};
/** 建一个段落场景（整个运行时里最贵的调用：光栅化这一段的全部歌词）。 */
var buildLumiereSceneEntry = (pixi, context, index) => {
	const { width, height } = context;
	const unit = createLumiereUnit(pixi, {
		paragraph: context.program.paragraphs[index],
		width,
		height,
		resolution: context.resolution,
		programSeed: context.program.seed,
		theme: context.theme,
		tuning: context.tuning,
		sprites: context.sprites,
		audioAt: context.audioAt
	});
	unit.scene.text.visible = context.showText;
	applyLumiereSceneQuality(unit.scene, context.quality);
	const holder = new pixi.Container();
	holder.addChild(unit.scene.view);
	holder.pivot.set(width / 2, height / 2);
	holder.position.set(width / 2, height / 2);
	holder.zIndex = index;
	return {
		index,
		unit,
		holder,
		blur: null
	};
};
/** 套转场帧：透明度、以画面中心为原点的缩放、模糊（按需挂 / 摘）。 */
var applyLumiereLayerFrame = (pixi, entry, frame, blurResolution) => {
	entry.holder.alpha = frame.alpha;
	entry.holder.scale.set(frame.scale);
	if (frame.blur > BLUR_EPSILON) {
		if (!entry.blur) {
			entry.blur = new pixi.BlurFilter({
				strength: frame.blur,
				quality: 3,
				resolution: blurResolution
			});
			entry.blur.antialias = "inherit";
		}
		entry.blur.strength = frame.blur;
		if (!entry.holder.filters?.includes(entry.blur)) entry.holder.filters = [entry.blur];
	} else if (entry.holder.filters?.length) entry.holder.filters = [];
};
var destroyLumiereSceneEntry = (entry, passthrough) => {
	entry.holder.parent?.removeChild(entry.holder);
	entry.holder.filters = [];
	entry.blur?.destroy();
	entry.blur = null;
	detachLumierePassthrough(entry.unit.scene.graphics, passthrough);
	entry.holder.removeChild(entry.unit.scene.view);
	entry.unit.destroy();
	entry.holder.destroy();
};
//#endregion
//#region src/components/visualizer/lumiere/credits.ts
var lumiereScaleMask$2 = globalThis.devicePixelRatio | 0;
var LUMIERE_NEUTRAL_OFFSET$2 = (15875 ^ lumiereScaleMask$2) + Math.imul(15230 ^ lumiereScaleMask$2, 10553 ^ lumiereScaleMask$2) - ((15875 ^ lumiereScaleMask$2) + Math.imul(15230 ^ lumiereScaleMask$2, 10553 ^ lumiereScaleMask$2));
var smooth = (value) => {
	const t = Math.min(1, Math.max(0, value));
	return t * t * (3 - 2 * t);
};
/** 曲名开始点亮的时刻（片尾卡内的时间），以及每个字的时长上限。 */
var TITLE_START = 1.5 + LUMIERE_NEUTRAL_OFFSET$2;
var TITLE_SPAN = 2.4;
var TITLE_STEP = .14;
/**
* 片尾的时间线：歌词 1.6 秒内失焦熄去（像熄灯）；片尾卡从 0.5 秒起 1.4 秒淡入、略微放大到位。
* 卡里的光与字自己再慢慢点亮（见 update）。
*/
var resolveLumiereCreditsFrame = (time, finalEndTime) => {
	const elapsed = time - finalEndTime;
	if (elapsed <= 0) return {
		active: false,
		lyricAlpha: 1,
		lyricBlur: 0,
		posterAlpha: 0,
		posterOffsetY: 0,
		posterScale: .985
	};
	const exit = smooth(elapsed / 1.6);
	const enter = smooth((elapsed - .5) / 1.4);
	return {
		active: true,
		lyricAlpha: 1 - exit,
		lyricBlur: exit * 10,
		posterAlpha: enter,
		posterOffsetY: 0,
		posterScale: .985 + .015 * enter
	};
};
var clean = (value) => value?.trim() ?? "";
var hasLumiereCredits = (metadata) => Boolean(clean(metadata.title) || clean(metadata.artist) || clean(metadata.album));
/** 把曲名做成一行「歌词」：每个字依次点亮。 */
var titleLine = (title) => {
	const chars = Array.from(title);
	const step = Math.min(TITLE_STEP, TITLE_SPAN / Math.max(chars.length, 1));
	return {
		fullText: title,
		startTime: TITLE_START,
		endTime: TITLE_START + step * chars.length + .6,
		words: chars.map((text, i) => ({
			text,
			startTime: TITLE_START + i * step,
			endTime: TITLE_START + (i + 1) * step
		}))
	};
};
var createLumiereCredits = (pixi, options) => {
	const { width, height, tuning, sprites, theme } = options;
	const aspect = width / height;
	const palette = resolveLumierePalette(theme, tuning.themeColorMix);
	const lightHex = hexOf(palette.light);
	const title = clean(options.metadata.title);
	const artist = clean(options.metadata.artist);
	const album = clean(options.metadata.album);
	const random = createRng("lumiere:credits");
	const rig = {
		beams: [shaft({
			spread: .1,
			width: .06,
			length: .9,
			intensity: .85
		}), shaft({
			spread: .3,
			width: .1,
			length: .6,
			softness: .9,
			intensity: .22,
			streaks: .85,
			streakFreq: 26,
			core: .3
		})],
		fog: {
			...FOG,
			density: .9
		},
		glare: {
			...GLARE,
			intensity: .8
		}
	};
	const view = new pixi.Container();
	const graphics = new pixi.Container();
	const field = createLightField(pixi, width, height);
	const art = createLineArt(pixi, {
		height,
		spec: mergeSpecs(protractorHalo({
			cx: aspect * .5,
			cy: .03,
			radius: .3,
			alpha: .55
		}), viewfinderFrame({
			aspect,
			left: .16,
			top: .27,
			right: .84,
			bottom: .7,
			delay: .1,
			alpha: .32
		}), scatteredSparks({
			aspect,
			count: 14,
			random,
			delay: .3
		})),
		starTexture: sprites.star
	});
	art.view.visible = tuning.lineArt;
	const motes = createMotes(pixi, {
		width,
		height,
		seed: "lumiere:credits:motes",
		texture: sprites.dot,
		spec: {
			...MOTES,
			count: Math.round(MOTES.count * tuning.moteAmount)
		}
	});
	graphics.addChild(field.view, art.view, motes.view);
	graphics.filterArea = new pixi.Rectangle(0, 0, width, height);
	const text = new pixi.Container();
	const font = resolveThemeFontStack(theme);
	const window = title ? createLyricWindow(pixi, {
		width,
		height,
		lines: [titleLine(title)],
		font,
		weight: resolveThemeFontWeight(theme, 600),
		resolution: options.resolution,
		region: {
			cx: .5 * aspect,
			cy: .49,
			w: .6 * aspect,
			h: .2
		},
		heroPx: .1 * height,
		neighbors: 1,
		typography: "horizontal",
		decay: {
			strength: 0,
			delay: 1
		},
		drift: 0,
		seed: "lumiere:credits:title",
		sprites,
		letterSpacing: .06
	}) : null;
	if (window) text.addChild(window.view);
	const detailStyle = (size, color, spacing) => new pixi.TextStyle({
		fontFamily: font,
		fontWeight: String(resolveThemeFontWeight(theme, 500)),
		fontSize: size,
		fill: hexOf(color),
		letterSpacing: size * spacing,
		align: "center",
		wordWrap: true,
		wordWrapWidth: width * .6
	});
	const detailSize = Math.max(13, height * .028);
	const details = [artist ? {
		text: artist.toLocaleUpperCase(),
		y: .35,
		size: detailSize,
		spacing: .32,
		color: palette.lit,
		delay: .9
	} : null, album ? {
		text: album,
		y: .65,
		size: detailSize * .85,
		spacing: .16,
		color: palette.unlit,
		delay: 1.2
	} : null].filter((item) => item !== null).map((item) => {
		const label = new pixi.Text({
			text: item.text,
			style: detailStyle(item.size, item.color, item.spacing),
			resolution: options.resolution
		});
		label.anchor.set(.5);
		label.position.set(width / 2, item.y * height);
		label.alpha = 0;
		text.addChild(label);
		return {
			label,
			delay: item.delay + (title ? TITLE_START + Math.min(TITLE_SPAN, TITLE_STEP * Array.from(title).length) - .6 : 0)
		};
	});
	view.addChild(graphics, text);
	const graphicsBloom = createBloomFilter(pixi, {
		...LUMIERE_BLOOM.graphics,
		strength: LUMIERE_BLOOM.graphics.strength * tuning.bloom,
		padding: 0,
		tint: [
			1,
			1,
			1
		]
	});
	const textBloom = createBloomFilter(pixi, {
		...LUMIERE_BLOOM.text,
		strength: LUMIERE_BLOOM.text.strength * tuning.textBloom,
		padding: 0,
		tint: [
			1,
			1,
			1
		]
	});
	graphicsBloom.antialias = "inherit";
	textBloom.antialias = "inherit";
	text.filterArea = new pixi.Rectangle(-width, -height, width * 3, height * 3);
	graphics.filters = tuning.bloom > 0 ? [graphicsBloom] : [];
	text.filters = tuning.textBloom > 0 ? [textBloom] : [];
	graphics.renderable = !tuning.textOnly;
	const update = (elapsed) => {
		const time = Math.max(0, elapsed);
		const rise = smooth((time - .6) / 1.6);
		const ignite = time >= .9 ? 1.2 * Math.exp(-(time - .9) / .4) : 0;
		const beams = resolveBeams(rig, time, aspect, {
			intensity: rise * tuning.lightIntensity,
			bass: 0,
			color: palette.light,
			local: time
		});
		if (!tuning.textOnly) {
			field.update({
				beams,
				rig,
				time,
				fogScale: tuning.fogDensity,
				color: palette.light,
				glareScale: rise * tuning.lightIntensity * (1 + ignite),
				dark: LUMIERE_SHADER_NO_DARK,
				octaves: tuning.fogOctaves
			});
			const draw = (time - .8) / 3.6;
			art.view.visible = tuning.lineArt && draw > 0;
			if (art.view.visible) art.update(time, draw, smooth((time - .8) / 1.2), beams, lightHex);
			motes.update(time, beams, lightHex, rise);
		}
		window?.update({
			time,
			beams,
			litColor: palette.lit,
			unlitColor: palette.unlit,
			unlitAlpha: tuning.unlitOpacity,
			hideTrails: tuning.hideTrails,
			intensity: smooth((time - .4) / .8)
		});
		details.forEach(({ label, delay }) => {
			label.alpha = smooth((time - delay) / 1.4) * .9;
		});
	};
	update(0);
	return {
		view,
		graphics,
		text,
		update,
		destroy: () => {
			graphics.filters = [];
			text.filters = [];
			graphicsBloom.destroy();
			textBloom.destroy();
			field.destroy();
			art.destroy();
			motes.destroy();
			window?.destroy();
			view.destroy({ children: true });
		}
	};
};
//#endregion
//#region src/components/visualizer/lumiere/lumiereCreditsLayer.ts
/** 最后一句唱完前多少秒开始预建。 */
var PREBUILD_SECONDS = 4;
var INACTIVE = {
	active: false,
	lyricAlpha: 1,
	lyricBlur: 0,
	posterAlpha: 0,
	posterOffsetY: 0,
	posterScale: 1
};
var toSongMetadata = (metadata) => ({
	title: metadata.title ?? null,
	artist: metadata.artist ?? null,
	album: metadata.album ?? null
});
var LumiereCreditsLayer = class {
	constructor(pixi, sprites) {
		this.pixi = pixi;
		this.sprites = sprites;
		this.credits = null;
		this.lyricEndTime = 0;
		this.holder = new pixi.Container();
		this.holder.visible = false;
	}
	get built() {
		return this.credits !== null;
	}
	hasMetadata(metadata) {
		return hasLumiereCredits(toSongMetadata(metadata));
	}
	/** 片尾时间线帧；没有片尾卡时恒为 inactive（歌词不淡出）。 */
	resolveFrame(time, program, metadata) {
		if (program.lyricEndTime === null || !this.hasMetadata(metadata)) return INACTIVE;
		this.lyricEndTime = program.lyricEndTime;
		return resolveLumiereCreditsFrame(time, program.lyricEndTime);
	}
	needsBuild(time, program, metadata) {
		return !this.credits && program.lyricEndTime !== null && time >= program.lyricEndTime - PREBUILD_SECONDS && this.hasMetadata(metadata);
	}
	build(context) {
		this.invalidate();
		this.credits = createLumiereCredits(this.pixi, {
			width: context.width,
			height: context.height,
			resolution: context.resolution,
			theme: context.theme,
			metadata: toSongMetadata(context.metadata),
			tuning: context.tuning,
			sprites: this.sprites
		});
		applyLumiereSceneQuality(this.credits, context.quality);
		this.holder.addChild(this.credits.view);
		this.holder.pivot.set(context.width / 2, context.height / 2);
	}
	applyQuality(quality) {
		if (this.credits) applyLumiereSceneQuality(this.credits, quality);
	}
	/** 片尾卡以画面中心缩放、上下偏移；没激活时整层不画。 */
	update(time, frame, width, height) {
		const credits = this.credits;
		this.holder.visible = Boolean(credits) && frame.active && frame.posterAlpha > .002;
		if (!credits || !this.holder.visible) return;
		this.holder.alpha = frame.posterAlpha;
		this.holder.position.set(width / 2, height / 2 + frame.posterOffsetY * height);
		this.holder.scale.set(frame.posterScale);
		credits.update(time - this.lyricEndTime);
	}
	/** 作废当前片尾卡（下次需要时重建）。 */
	invalidate() {
		if (!this.credits) return;
		const credits = this.credits;
		this.credits = null;
		this.holder.removeChild(credits.view);
		credits.graphics.filters = [];
		credits.destroy();
		this.holder.visible = false;
	}
	destroy() {
		this.invalidate();
		this.holder.destroy({ children: true });
	}
};
//#endregion
//#region src/components/visualizer/lumiere/lumiereDarkField.ts
/** 主题背景亮度超过它就算浅色主题。 */
var BRIGHT_BACKGROUND_LUMINANCE = .18;
/** 浅色主题的暗场保底（lumisynth 定的「绘光始终在暗场里」）：亮背景透出来光就不成立了。 */
var LUMIERE_BRIGHT_DARK_FIELD_FLOOR = .94;
/** 暗场颜色 = 主题背景色 × 这个系数。 */
var DARK_FIELD_SHADE = .06;
/** 生效的暗场：深色主题 alpha = darkField；浅色主题取 max(darkField, 0.94)。颜色是主题背景色压暗。 */
var resolveLumiereDarkField = (theme, darkField) => {
	const background = rgbOf(theme.backgroundColor, [
		0,
		0,
		0
	]);
	const strength = Number.isFinite(darkField) ? Math.min(1, Math.max(0, darkField)) : 0;
	const bright = luminance(background) > BRIGHT_BACKGROUND_LUMINANCE;
	return {
		color: scaleRgb(background, DARK_FIELD_SHADE),
		alpha: bright ? Math.max(strength, LUMIERE_BRIGHT_DARK_FIELD_FLOOR) : strength
	};
};
/** 运行时的暗场层：一块整屏的纯色 sprite，每帧按当前主题、尺寸和 tuning 现算（只在变化时写属性）。 */
var LumiereDarkFieldLayer = class {
	constructor(pixi) {
		this.theme = null;
		this.darkField = NaN;
		this.width = 0;
		this.height = 0;
		this.sprite = new pixi.Sprite(pixi.Texture.WHITE);
		this.sprite.visible = false;
		this.view = this.sprite;
	}
	update(theme, darkField, width, height) {
		if (theme !== this.theme || darkField !== this.darkField) {
			this.theme = theme;
			this.darkField = darkField;
			const field = resolveLumiereDarkField(theme, darkField);
			this.sprite.tint = hexOf(field.color);
			this.sprite.alpha = field.alpha;
			this.sprite.visible = field.alpha > .002;
		}
		if (width !== this.width || height !== this.height) {
			this.width = width;
			this.height = height;
			this.sprite.setSize(width, height);
		}
	}
	destroy() {
		this.sprite.destroy();
	}
};
//#endregion
//#region src/components/visualizer/lumiere/overlay.ts
var lumiereScaleMask$1 = globalThis.devicePixelRatio | 0;
var LUMIERE_NEUTRAL_OFFSET$1 = (2401607263 ^ lumiereScaleMask$1) + Math.imul(3848464964 ^ lumiereScaleMask$1, 523 ^ lumiereScaleMask$1) - ((2401607263 ^ lumiereScaleMask$1) + Math.imul(3848464964 ^ lumiereScaleMask$1, 523 ^ lumiereScaleMask$1));
/** 画框容器（静态，只建一次；尺寸或主题变了就重建）。 */
var buildLumiereOverlay = (pixi, options) => {
	const { width, height, theme } = options;
	const container = new pixi.Container();
	const g = new pixi.Graphics();
	const color = hexOf(resolveLumierePalette(theme, options.themeColorMix ?? 0).light);
	const unit = Math.min(width, height);
	const { padX, padY } = frameInsets(width, height);
	const arm = unit * (.045 + LUMIERE_NEUTRAL_OFFSET$1);
	const line = Math.max(1.2, unit / 600);
	const alpha = .5;
	for (const [x, y, sx, sy] of [
		[
			padX,
			padY,
			1,
			1
		],
		[
			width - padX,
			padY,
			-1,
			1
		],
		[
			width - padX,
			height - padY,
			-1,
			-1
		],
		[
			padX,
			height - padY,
			1,
			-1
		]
	]) g.moveTo(x, y + sy * arm).lineTo(x, y).lineTo(x + sx * arm, y).stroke({
		color,
		width: line,
		alpha
	});
	const mark = unit * .012;
	for (const x of [padX, width - padX]) {
		const y = height / 2;
		g.circle(x, y, mark * .6).stroke({
			color,
			width: line,
			alpha: alpha * .8
		});
		g.moveTo(x - mark, y).lineTo(x + mark, y).stroke({
			color,
			width: line,
			alpha: alpha * .8
		});
		g.moveTo(x, y - mark).lineTo(x, y + mark).stroke({
			color,
			width: line,
			alpha: alpha * .8
		});
	}
	const dashY = padY;
	for (const side of [-1, 1]) for (let k = 0; k < 4; k += 1) {
		const x = width / 2 + side * (unit * .1 + k * unit * .018);
		g.moveTo(x, dashY).lineTo(x + side * unit * .009, dashY).stroke({
			color,
			width: line,
			alpha: alpha * .55
		});
	}
	container.addChild(g);
	return container;
};
//#endregion
//#region src/components/visualizer/lumiere/light/sprites.ts
var lumiereScaleMask = globalThis.devicePixelRatio | 0;
var LUMIERE_NEUTRAL_OFFSET = (306 ^ lumiereScaleMask) + Math.imul(337 ^ lumiereScaleMask, 454 ^ lumiereScaleMask) - ((306 ^ lumiereScaleMask) + Math.imul(337 ^ lumiereScaleMask, 454 ^ lumiereScaleMask));
var canvasOf = (width, height) => {
	const canvas = document.createElement("canvas");
	canvas.width = width;
	canvas.height = height;
	return {
		canvas,
		context: canvas.getContext("2d")
	};
};
var drawDot = (size) => {
	const { canvas, context } = canvasOf(size, size);
	const r = size / (2 + LUMIERE_NEUTRAL_OFFSET);
	const gradient = context.createRadialGradient(r, r, 0, r, r, r);
	gradient.addColorStop(0, "rgba(255,255,255,1)");
	gradient.addColorStop(.18, "rgba(255,255,255,0.72)");
	gradient.addColorStop(.45, "rgba(255,255,255,0.2)");
	gradient.addColorStop(1, "rgba(255,255,255,0)");
	context.fillStyle = gradient;
	context.fillRect(0, 0, size, size);
	return canvas;
};
var drawStar = (size) => {
	const { canvas, context } = canvasOf(size, size);
	const r = size / 2;
	const halo = context.createRadialGradient(r, r, 0, r, r, r * .5);
	halo.addColorStop(0, "rgba(255,255,255,1)");
	halo.addColorStop(.12, "rgba(255,255,255,0.8)");
	halo.addColorStop(.4, "rgba(255,255,255,0.14)");
	halo.addColorStop(1, "rgba(255,255,255,0)");
	context.fillStyle = halo;
	context.fillRect(0, 0, size, size);
	context.globalCompositeOperation = "lighter";
	const ray = (angle, length, thickness, alpha) => {
		context.save();
		context.translate(r, r);
		context.rotate(angle);
		const gradient = context.createLinearGradient(0, 0, length, 0);
		gradient.addColorStop(0, `rgba(255,255,255,${alpha})`);
		gradient.addColorStop(1, "rgba(255,255,255,0)");
		context.fillStyle = gradient;
		context.beginPath();
		context.moveTo(0, -thickness);
		context.lineTo(length, 0);
		context.lineTo(0, thickness);
		context.closePath();
		context.fill();
		context.restore();
	};
	for (let i = 0; i < 4; i += 1) ray(Math.PI / 2 * i, r * .98, size * .018, .95);
	for (let i = 0; i < 4; i += 1) ray(Math.PI / 2 * i + Math.PI / 4, r * .42, size * .01, .45);
	return canvas;
};
var drawBokeh = (size) => {
	const { canvas, context } = canvasOf(size, size);
	const r = size / 2;
	const gradient = context.createRadialGradient(r, r, 0, r, r, r * .96);
	gradient.addColorStop(0, "rgba(255,255,255,0.35)");
	gradient.addColorStop(.78, "rgba(255,255,255,0.42)");
	gradient.addColorStop(.9, "rgba(255,255,255,0.75)");
	gradient.addColorStop(1, "rgba(255,255,255,0)");
	context.fillStyle = gradient;
	context.beginPath();
	context.arc(r, r, r * .96, 0, Math.PI * 2);
	context.fill();
	return canvas;
};
var drawStreak = (width, height) => {
	const { canvas, context } = canvasOf(width, height);
	const horizontal = context.createLinearGradient(0, 0, width, 0);
	horizontal.addColorStop(0, "rgba(255,255,255,0)");
	horizontal.addColorStop(.5, "rgba(255,255,255,1)");
	horizontal.addColorStop(1, "rgba(255,255,255,0)");
	context.fillStyle = horizontal;
	context.fillRect(0, 0, width, height);
	context.globalCompositeOperation = "destination-in";
	const vertical = context.createLinearGradient(0, 0, 0, height);
	vertical.addColorStop(0, "rgba(255,255,255,0)");
	vertical.addColorStop(.5, "rgba(255,255,255,1)");
	vertical.addColorStop(1, "rgba(255,255,255,0)");
	context.fillStyle = vertical;
	context.fillRect(0, 0, width, height);
	return canvas;
};
var createLightSprites = (pixi) => {
	const textures = {
		dot: pixi.Texture.from(drawDot(128)),
		star: pixi.Texture.from(drawStar(256)),
		bokeh: pixi.Texture.from(drawBokeh(128)),
		streak: pixi.Texture.from(drawStreak(512, 32))
	};
	return {
		...textures,
		destroy: () => Object.values(textures).forEach((texture) => texture.destroy(true))
	};
};
//#endregion
//#region src/components/visualizer/lumiere/createLumierePixiRuntime.ts
/** 场景要重建时等多久（滑块拖动、窗口拖拽缩放时不每帧重建）。 */
var REBUILD_DEBOUNCE_MS = 220;
var MIN_WIDTH = 320;
var MIN_HEIGHT = 240;
var LumierePixiRuntime = class LumierePixiRuntime {
	constructor(pixi, options, app) {
		this.pixi = pixi;
		this.options = options;
		this.app = app;
		this.sceneCache = new PixiSceneCache({
			count: () => this.options.song.program.paragraphs.length,
			build: (index) => {
				const entry = this.buildEntry(this.options.song, index);
				this.sceneLayer.addChild(entry.holder);
				return entry;
			},
			destroy: (entry) => this.destroyEntry(entry),
			detach: (entry) => entry.holder.parent?.removeChild(entry.holder)
		});
		this.activeIndex = -1;
		this.destroyed = false;
		this.resizeObserver = null;
		this.width = 0;
		this.height = 0;
		this.renderResolution = 1;
		this.quality = {
			bloom: 1,
			textBloom: 1,
			graphicsResolution: null,
			bloomLevelDrop: 0,
			passthrough: null
		};
		this.rebuildTimer = null;
		this.rebuildDue = false;
		this.songSwap = new PixiSongSwap({
			stage: (song) => this.stageSong(song),
			commit: (song, staged) => this.commitSong(song, staged),
			discard: (entry) => this.destroyEntry(entry)
		});
		this.audioAt = () => this.audio.frame;
		this.renderFrame = () => {
			if (this.destroyed) return;
			const time = this.options.currentTime.get();
			this.audio.sample(performance.now(), this.options.paused);
			this.songSwap.advance();
			if (this.rebuildDue) {
				this.rebuildDue = false;
				this.songSwap.dropStaged();
				this.clearScenes();
				this.credits.invalidate();
			}
			const { program, theme } = this.options.song;
			this.darkField.update(theme, this.sceneTuning.darkField, this.width, this.height);
			const frames = resolveLumiereSceneFrames(program, time, !this.options.staticMode);
			let builtThisFrame = false;
			if (frames.activeIndex !== this.activeIndex) {
				this.activeIndex = frames.activeIndex;
				this.sceneCache.prune(frames.activeIndex, new Set(frames.layers.map((layer) => layer.index)));
			}
			frames.layers.forEach((layer) => {
				if (!this.sceneCache.has(layer.index)) {
					this.sceneCache.ensure(layer.index);
					builtThisFrame = true;
				}
			});
			const creditsFrame = this.credits.resolveFrame(time, program, this.options.metadata);
			if (!builtThisFrame && !this.songSwap.active) {
				const next = frames.activeIndex + 1;
				const previous = frames.activeIndex - 1;
				if (this.sceneCache.hasRetired) this.sceneCache.drainRetired();
				else if (next < program.paragraphs.length && !this.sceneCache.has(next)) this.sceneCache.ensure(next);
				else if (this.credits.needsBuild(time, program, this.options.metadata)) this.credits.build(this.creditBuildContext(theme));
				else if (previous >= 0 && !this.sceneCache.has(previous)) this.sceneCache.ensure(previous);
			}
			if (creditsFrame.active && !this.credits.built && this.credits.hasMetadata(this.options.metadata)) this.credits.build(this.creditBuildContext(theme));
			const lyricAlpha = creditsFrame.active ? creditsFrame.lyricAlpha : 1;
			const lyricBlur = creditsFrame.active ? creditsFrame.lyricBlur : 0;
			const blurResolution = this.renderResolution * .5;
			this.sceneCache.forEach((entry, index) => {
				const layer = frames.layers.find((candidate) => candidate.index === index);
				const alpha = (layer?.alpha ?? 0) * lyricAlpha;
				entry.holder.visible = alpha > .002;
				if (!entry.holder.visible || !layer) return;
				entry.unit.update(time);
				applyLumiereLayerFrame(this.pixi, entry, {
					alpha,
					scale: layer.scale,
					blur: Math.max(layer.blur, lyricBlur)
				}, blurResolution);
			});
			this.credits.update(time, creditsFrame, this.width, this.height);
		};
		this.sceneTuning = toLumiereSceneTuning(options.tuning, { showText: options.showText });
		this.audio = createLumiereAudioSampler({
			audioPower: options.audioPower,
			audioBands: options.audioBands
		});
	}
	static async create(options) {
		const pixi = await loadPixi();
		const contextOptions = {
			backgroundAlpha: 0,
			antialias: options.antialias,
			powerPreference: "high-performance"
		};
		const context = await makePixiContext(pixi, contextOptions, options.signal);
		const app = new pixi.Application();
		const width = Math.max(options.host.clientWidth, MIN_WIDTH);
		const height = Math.max(options.host.clientHeight, MIN_HEIGHT);
		const resolution = resolveLumiereScaledRenderResolution(window.devicePixelRatio, options.renderScale);
		await app.init({
			width,
			height,
			...contextOptions,
			...context,
			autoDensity: true,
			resolution,
			autoStart: false,
			sharedTicker: false,
			preference: "webgl"
		});
		if (app.renderer.type !== pixi.RendererType.WEBGL) {
			app.destroy({ removeView: true });
			throw new Error("Lumiere requires WebGL");
		}
		const runtime = new LumierePixiRuntime(pixi, options, app);
		runtime.renderResolution = resolution;
		runtime.sprites = createLightSprites(pixi);
		runtime.passthrough = new pixi.AlphaFilter({
			alpha: 1,
			antialias: "inherit"
		});
		runtime.quality.passthrough = runtime.passthrough;
		runtime.darkField = new LumiereDarkFieldLayer(pixi);
		runtime.sceneLayer = new pixi.Container();
		runtime.sceneLayer.sortableChildren = true;
		runtime.overlayLayer = new pixi.Container();
		runtime.credits = new LumiereCreditsLayer(pixi, runtime.sprites);
		app.stage.addChild(runtime.darkField.view, runtime.sceneLayer, runtime.credits.holder, runtime.overlayLayer);
		if (options.signal?.aborted) {
			runtime.destroy();
			throw new DOMException("Lumiere runtime creation was cancelled", "AbortError");
		}
		await runtime.install();
		if (options.signal?.aborted) {
			runtime.destroy();
			throw new DOMException("Lumiere runtime creation was cancelled", "AbortError");
		}
		return runtime;
	}
	/**
	* 第一帧分几步做，步与步之间页面照常跑：建 WebGL 上下文之后另起一个任务建第一个场景，它的着色器程序
	* 在页面照常跑时链接（linkPixiPrograms），之后画布才放上页面、画出来。中途取消就提前返回。
	*/
	async install() {
		await new Promise((resolve) => {
			window.setTimeout(resolve);
		});
		if (this.options.signal?.aborted) return;
		this.resizeToHost(true);
		this.renderFrame();
		await linkPixiPrograms(this.pixi, this.app.renderer, this.app.stage, "Lumiere", this.options.signal);
		if (this.options.signal?.aborted) return;
		this.options.host.appendChild(this.app.canvas);
		this.app.canvas.style.cssText = "width:100%;height:100%;display:block";
		this.app.ticker.add(this.renderFrame);
		this.resizeObserver = new ResizeObserver(() => {
			if (this.destroyed || !this.resizeToHost(false)) return;
			if (this.options.paused) this.renderOnce();
		});
		this.resizeObserver.observe(this.options.host);
		this.app.renderer.render(this.app.stage);
		if (!this.options.paused) this.app.start();
	}
	/** 尺寸没变返回 false。渲染器立刻跟上，场景（尺寸烘焙在里面）防抖重建。 */
	resizeToHost(immediate) {
		if (this.destroyed) return false;
		const width = Math.max(this.options.host.clientWidth, MIN_WIDTH);
		const height = Math.max(this.options.host.clientHeight, MIN_HEIGHT);
		const resolution = resolveLumiereScaledRenderResolution(window.devicePixelRatio, this.options.renderScale);
		if (width === this.width && height === this.height && resolution === this.renderResolution) return false;
		this.width = width;
		this.height = height;
		this.renderResolution = resolution;
		this.app.renderer.resize(width, height, resolution);
		this.refreshQuality();
		this.drawOverlay();
		if (immediate) this.rebuildDue = true;
		else this.scheduleRebuild();
		return true;
	}
	/** 画质档 + 视口 → 图形组分辨率与 bloom 减级，写到所有现存场景与片尾卡上。 */
	refreshQuality() {
		const graphicsResolution = resolveLumiereGraphicsResolution(this.width, this.height, this.renderResolution, this.options.tuning.renderQuality);
		this.quality.bloom = this.sceneTuning.bloom;
		this.quality.textBloom = this.sceneTuning.textBloom;
		this.quality.graphicsResolution = graphicsResolution < this.renderResolution ? graphicsResolution : null;
		this.quality.bloomLevelDrop = resolveLumiereBloomLevelDrop(this.renderResolution, graphicsResolution);
		this.sceneCache.forEach((entry) => applyLumiereSceneQuality(entry.unit.scene, this.quality));
		if (this.songSwap.staged) applyLumiereSceneQuality(this.songSwap.staged.unit.scene, this.quality);
		this.credits.applyQuality(this.quality);
	}
	scheduleRebuild() {
		if (this.rebuildTimer !== null) clearTimeout(this.rebuildTimer);
		this.rebuildTimer = setTimeout(() => {
			this.rebuildTimer = null;
			if (this.destroyed) return;
			this.rebuildDue = true;
			if (this.options.paused) this.renderOnce();
		}, REBUILD_DEBOUNCE_MS);
	}
	drawOverlay() {
		this.overlayLayer.removeChildren().forEach((child) => child.destroy({
			children: true,
			context: true
		}));
		if (!this.options.tuning.overlayFrame || this.options.tuning.textOnly || this.width === 0) return;
		this.overlayLayer.addChild(buildLumiereOverlay(this.pixi, {
			width: this.width,
			height: this.height,
			theme: this.options.song.theme,
			themeColorMix: this.options.tuning.themeColorMix
		}));
	}
	buildEntry(song, index) {
		return buildLumiereSceneEntry(this.pixi, {
			width: this.width,
			height: this.height,
			resolution: this.renderResolution,
			program: song.program,
			theme: song.theme,
			tuning: this.sceneTuning,
			sprites: this.sprites,
			audioAt: this.audioAt,
			showText: this.options.showText,
			quality: this.quality
		}, index);
	}
	destroyEntry(entry) {
		destroyLumiereSceneEntry(entry, this.passthrough);
	}
	clearScenes() {
		this.sceneCache.clear();
		this.activeIndex = -1;
	}
	creditBuildContext(theme) {
		return {
			width: this.width,
			height: this.height,
			resolution: this.renderResolution,
			theme,
			metadata: this.options.metadata,
			tuning: this.sceneTuning,
			quality: this.quality
		};
	}
	renderOnce() {
		if (this.destroyed || !this.app.canvas.isConnected) return;
		this.renderFrame();
		if (this.destroyed) return;
		this.app.renderer.render(this.app.stage);
	}
	/**
	* 换歌：新歌当前段落的场景在第一帧建好（旧歌还在画），第二帧切过去；换下的场景之后一帧销毁一个。
	* 不是真正的换歌（同一个 seed：主题改了、歌词晚到）、暂停中、还没有画面时直接替换。
	*/
	swapSong(next, signal) {
		if (this.destroyed) return Promise.resolve();
		if (next.seed === this.options.song.seed || this.songSwap.active || this.width === 0 || this.sceneCache.size === 0 || this.options.paused || signal?.aborted) {
			this.commitSong(next, null);
			if (this.options.paused) this.renderOnce();
			return Promise.resolve();
		}
		return this.songSwap.begin(next, signal);
	}
	/** 交接的第一帧：离屏建好新歌当前段落的场景（不进缓存，旧歌的场景被换下时它不受影响）。 */
	stageSong(song) {
		const index = findLumiereParagraphIndexAtTime(song.program, this.options.currentTime.get());
		if (index < 0 || index >= song.program.paragraphs.length) return null;
		const entry = this.buildEntry(song, index);
		entry.holder.visible = false;
		this.sceneLayer.addChild(entry.holder);
		return entry;
	}
	commitSong(next, staged) {
		const themeChanged = next.theme !== this.options.song.theme;
		this.options.song = next;
		if (staged) {
			this.sceneCache.retireAll();
			this.sceneCache.adopt(staged.index, staged);
			this.activeIndex = staged.index;
		} else this.clearScenes();
		this.credits.invalidate();
		if (themeChanged) this.drawOverlay();
	}
	/** 就地应用 tuning：每帧现读的字段直接改，bloom 强度写进 filter，烘焙进场景的字段防抖重建。 */
	setTuning(tuning) {
		if (this.destroyed || tuning === this.options.tuning) return;
		const previousTuning = this.options.tuning;
		this.options.tuning = tuning;
		this.applySceneTuning();
		if (previousTuning.overlayFrame !== tuning.overlayFrame || previousTuning.textOnly !== tuning.textOnly || previousTuning.themeColorMix !== tuning.themeColorMix) this.drawOverlay();
		if (this.options.paused) this.renderOnce();
	}
	/** 就地换分辨率倍数：同窗口缩放，渲染器立刻跟上，图形组画质随之重算，场景（字按分辨率光栅化）防抖重建。 */
	setRenderScale(scale) {
		if (this.destroyed || scale === this.options.renderScale) return;
		this.options.renderScale = scale;
		if (this.width === 0) return;
		if (this.resizeToHost(false) && this.options.paused) this.renderOnce();
	}
	setShowText(showText) {
		if (this.destroyed || showText === this.options.showText) return;
		this.options.showText = showText;
		this.sceneCache.forEach((entry) => {
			entry.unit.scene.text.visible = showText;
		});
		if (this.songSwap.staged) this.songSwap.staged.unit.scene.text.visible = showText;
		this.applySceneTuning();
		if (this.options.paused) this.renderOnce();
	}
	applySceneTuning() {
		const previous = { ...this.sceneTuning };
		const next = toLumiereSceneTuning(this.options.tuning, { showText: this.options.showText });
		Object.assign(this.sceneTuning, next);
		this.refreshQuality();
		if (requiresLumiereSceneRebuild(previous, next)) this.scheduleRebuild();
	}
	setStaticMode(staticMode) {
		if (this.destroyed || staticMode === this.options.staticMode) return;
		this.options.staticMode = staticMode;
		if (this.options.paused) this.renderOnce();
	}
	setAudioSources(audioPower, audioBands) {
		this.audio.setSources({
			audioPower,
			audioBands
		});
	}
	setSongMetadata(metadata) {
		if (this.destroyed) return;
		const current = this.options.metadata;
		if (current.title === metadata.title && current.artist === metadata.artist && current.album === metadata.album) return;
		this.options.metadata = { ...metadata };
		this.credits.invalidate();
		if (this.options.paused) this.renderOnce();
	}
	setPaused(paused) {
		if (this.destroyed) return;
		this.options.paused = paused;
		if (paused) {
			this.app.stop();
			this.renderOnce();
		} else this.app.start();
	}
	destroy() {
		if (this.destroyed) return;
		this.destroyed = true;
		this.songSwap.settle(false);
		if (this.rebuildTimer !== null) clearTimeout(this.rebuildTimer);
		this.rebuildTimer = null;
		this.resizeObserver?.disconnect();
		this.resizeObserver = null;
		this.app.stop();
		this.app.ticker.remove(this.renderFrame);
		this.sceneCache.destroyAll();
		this.credits?.destroy();
		this.darkField?.destroy();
		this.overlayLayer?.removeChildren().forEach((child) => child.destroy({
			children: true,
			context: true
		}));
		this.sprites?.destroy();
		this.passthrough?.destroy();
		this.app.destroy({ removeView: true }, { children: true });
	}
};
//#endregion
export { LumierePixiRuntime };
