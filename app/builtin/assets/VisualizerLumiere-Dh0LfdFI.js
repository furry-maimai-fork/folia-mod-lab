const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/createLumierePixiRuntime-DpKYLFcO.js","assets/colorMix-18bH04yK.js","assets/graphemeTiming-IA4FA-oV.js","assets/layout-XOiwsFxG.js","assets/rich-inline-D3f8ZuNR.js","assets/stage-D88CC_mX.js","assets/rolldown-runtime-DC62tzP2.js","assets/perf-CKeMnCHJ.js","assets/react-DGJh82ui.js","assets/react-dom-CXSXGzSp.js","assets/urlBackground-DWGA5EF_.js","assets/db-BxgqjJGa.js","assets/storagePrimitives-BVqCqepy.js","assets/playerBottomBarLayout-58U7Rkdx.js","assets/check-DGLiTBjh.js","assets/createLucideIcon-CIOTlMsf.js","assets/chevron-down-BCqrOXiB.js","assets/chevron-right-C3xAZ0-t.js","assets/info-CLhAkrCE.js","assets/urlBackground-D9fnbuF4.css","assets/audio-waveform-swrWTkEK.js","assets/camera-BoiwZa4p.js","assets/contrast-DL-xUR5x.js","assets/disc-3-hfhNK-mo.js","assets/download-CzDGnfCp.js","assets/eye-off-Bvp476xw.js","assets/face-slightly-smiling-VVcq4WW-.js","assets/frame-BQUj7hzI.js","assets/ghost-P-JN5gWf.js","assets/highlighter-BAdSwUuv.js","assets/image-plus-CKRnHNkP.js","assets/loader-circle-B8AH6Dma.js","assets/move-D2wZykwP.js","assets/orbit-zZEcNOib.js","assets/plus-BQJWhTJ4.js","assets/replace-huzx640U.js","assets/rotate-cw-w8BFIImW.js","assets/scan-BwfNe3Re.js","assets/scissors-BHUbIVxj.js","assets/separator-vertical-CQ3kaPRc.js","assets/sparkles-DnulpmEL.js","assets/spline--5ltWkE-.js","assets/text-align-start-DovdTEbB.js","assets/trash-BSaaCBVb.js","assets/upload-DvOqxpkz.js","assets/wand-sparkles-U0ZwvdVo.js","assets/x-TrZXFPXm.js","assets/visualizerModes-4mwLQU-i.js","assets/appPlaybackHelpers-CpKfgjXr.js","assets/renderHints-Pal4_3Wz.js","assets/motionSignals-RTRVfzYW.js","assets/drumHits-DiJovKUM.js","assets/lyricRenderQuality-DBrYt9RT.js","assets/tuningDefinition-WdjLuKm6.js","assets/beatEffects-C9kXXtqz.js","assets/visualizerSeedHash-QUinXl6C.js","assets/estimatedLineTiming-B9rLgWda.js","assets/alternateText-DGBAkOyw.js","assets/subtitleTrackStyle-g20IPkUQ.js","assets/stage-bublVm5Q.css","assets/pixiFilterVertex-CsXWd74V.js","assets/pixiSongSwap-DVQSKkLr.js","assets/bloomFilter-CKC45-Os.js"])))=>i.map(i=>d[i]);
import { n as __exportAll, r as __toESM } from "./rolldown-runtime-DC62tzP2.js";
import { t as __vitePreload } from "./perf-CKeMnCHJ.js";
import { t as require_react } from "./react-DGJh82ui.js";
import { Mt as require_jsx_runtime, Nt as useTranslation } from "./urlBackground-DWGA5EF_.js";
import { h as DEFAULT_LUMIERE_TUNING } from "./visualizerModes-4mwLQU-i.js";
import { r as getLineRenderEndTime } from "./renderHints-Pal4_3Wz.js";
import { l as resolveLyricAntialias, u as resolveLyricPixelRatio } from "./lyricRenderQuality-DBrYt9RT.js";
import { n as createVisualizerRngAt, t as createVisualizerRng } from "./visualizerSeedHash-QUinXl6C.js";
import { F as resolveThemeFontStack, I as resolveThemeFontWeight, Q as loadLucideIcons, cn as snapResolutionToTexturePool } from "./stage-D88CC_mX.js";
import { a as useVisualizerRuntime } from "./runtime-C_wMBAjk.js";
import { t as VisualizerShell } from "./VisualizerShell-DBnogCr0.js";
import { t as useLyricRenderQuality } from "./useLyricRenderQuality-DGODvNV_.js";
import { t as VisualizerSubtitleOverlay } from "./VisualizerSubtitleOverlay-BGgpnwhP.js";
import { t as resolveSubtitleFontSizes } from "./subtitleFontSizes-DrbwP1Zd.js";
import { t as useVisualizerPixiHost } from "./pixiRuntimeHost-HPzBQVio.js";
import { t as useVisualizerSongCommit } from "./songHandover-DcCWhlD9.js";
import { i as resolveParagraphGapThreshold, n as classifyParagraph, r as draftParagraphs, t as buildStructureLines } from "./paragraphStructure-Dh28W-yD.js";
//#region src/components/visualizer/lumiere/lumiereSeamless.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
/** 把首尾相接的段落并成一个单元（少于两段时原样返回）。纯函数。 */
var mergeLumiereParagraphs = (paragraphs) => {
	if (paragraphs.length < 2) return [...paragraphs];
	const first = paragraphs[0];
	const last = paragraphs.at(-1);
	const sections = paragraphs.map((paragraph) => ({
		startTime: paragraph.startTime,
		endTime: paragraph.endTime,
		kind: paragraph.kind
	}));
	return [{
		id: "lumiere-seamless",
		index: 0,
		kind: first.kind,
		boundary: first.boundary,
		startTime: first.startTime,
		endTime: last.endTime,
		lyricEndTime: last.lyricEndTime,
		lineIndices: paragraphs.flatMap((paragraph) => paragraph.lineIndices),
		lines: paragraphs.flatMap((paragraph) => paragraph.lines),
		shots: paragraphs.flatMap((paragraph) => paragraph.shots),
		transitionOut: null,
		opening: first.opening,
		sections
	}];
};
//#endregion
//#region src/components/visualizer/lumiere/lumiereRandom.ts
/** mulberry32：32 位状态，周期 2^32，对装饰用的随机足够。数字种子直接当状态，字符串种子先散列。 */
var createRng = createVisualizerRng;
/**
* 与 createRng(seed) 同一条流，但从第 skip 个值之后开始：mulberry32 每取一次状态加一个常数，跳过是 O(1)。
* 歌词窗口按需构建某一行时用它直接跳到这一行的起点，拿到的值与从头顺序取完全一样。
*/
var createRngAt = createVisualizerRngAt;
//#endregion
//#region src/components/visualizer/lumiere/lineart/recipes.ts
var lumiereScaleMask$3 = globalThis.devicePixelRatio | 0;
var LUMIERE_NEUTRAL_OFFSET$3 = (523 ^ lumiereScaleMask$3) + Math.imul(47868 ^ lumiereScaleMask$3, 15875 ^ lumiereScaleMask$3) - ((523 ^ lumiereScaleMask$3) + Math.imul(47868 ^ lumiereScaleMask$3, 15875 ^ lumiereScaleMask$3));
var arcPoints = (cx, cy, r, from, to, steps = 64 + LUMIERE_NEUTRAL_OFFSET$3) => Array.from({ length: steps + 1 }, (_, i) => {
	const a = from + (to - from) * i / steps;
	return [cx + Math.cos(a) * r, cy + Math.sin(a) * r];
});
var cubicPoints = (p0, p1, p2, p3, steps = 40) => Array.from({ length: steps + 1 }, (_, i) => {
	const t = i / steps;
	const u = 1 - t;
	const a = u * u * u, b = 3 * u * u * t, c = 3 * u * t * t, d = t * t * t;
	return [a * p0[0] + b * p1[0] + c * p2[0] + d * p3[0], a * p0[1] + b * p1[1] + c * p2[1] + d * p3[1]];
});
var line = (a, b) => [a, b];
var mergeSpecs = (...specs) => ({
	paths: specs.flatMap((spec) => spec.paths),
	nodes: specs.flatMap((spec) => spec.nodes)
});
/**
* 量角器似的光环：以光源为圆心的下半圆（外弧 + 内弧），辐条，外弧上的细刻度。参考图顶部那一圈。
*/
var protractorHalo = (options) => {
	const { cx, cy, radius } = options;
	const delay = options.delay ?? 0;
	const alpha = options.alpha ?? .5;
	const from = Math.PI * .04;
	const to = Math.PI * .96;
	const inner = radius * .62;
	const paths = [
		{
			points: arcPoints(cx, cy, radius, to, from, 96),
			width: .0016,
			alpha,
			delay,
			span: .45
		},
		{
			points: arcPoints(cx, cy, inner, from, to, 72),
			width: .0013,
			alpha: alpha * .8,
			delay: delay + .08,
			span: .4
		},
		{
			points: arcPoints(cx, cy, radius * 1.18, from + .1, to - .1, 80),
			width: .0011,
			alpha: alpha * .45,
			delay: delay + .2,
			span: .4,
			dash: [.004, .009]
		}
	];
	const step = options.spokeStep ?? Math.PI / 12;
	const nodes = [];
	let index = 0;
	for (let a = Math.PI / 2 - step * 5; a <= Math.PI / 2 + step * 5 + 1e-6; a += step) {
		const long = index % 2 === 0;
		const r0 = inner * .2;
		const r1 = radius * (long ? 1.12 : 1.02);
		paths.push({
			points: line([cx + Math.cos(a) * r0, cy + Math.sin(a) * r0], [cx + Math.cos(a) * r1, cy + Math.sin(a) * r1]),
			width: long ? .0013 : 9e-4,
			alpha: alpha * (long ? .7 : .45),
			delay: delay + .12 + Math.abs(a - Math.PI / 2) * .12,
			span: .3
		});
		if (long) nodes.push({
			at: [cx + Math.cos(a) * radius, cy + Math.sin(a) * radius],
			size: .022,
			delay: delay + .45,
			twinklePhase: index * 1.7
		});
		index += 1;
	}
	for (let a = from; a <= to; a += Math.PI / 72) paths.push({
		points: line([cx + Math.cos(a) * radius, cy + Math.sin(a) * radius], [cx + Math.cos(a) * radius * .975, cy + Math.sin(a) * radius * .975]),
		width: 8e-4,
		alpha: alpha * .4,
		delay: delay + .25 + (a - from) * .05,
		span: .15
	});
	return {
		paths,
		nodes
	};
};
/** 取景框：一个大矩形、四角加粗的角标、边上的刻度、两侧竖直的点线。 */
var viewfinderFrame = (options) => {
	const { aspect, top, bottom } = options;
	const left = options.left * aspect;
	const right = options.right * aspect;
	const delay = options.delay ?? 0;
	const alpha = options.alpha ?? .3;
	const corner = .03;
	const paths = [{
		points: [
			[left, top],
			[right, top],
			[right, bottom],
			[left, bottom],
			[left, top]
		],
		width: 9e-4,
		alpha: alpha * .55,
		delay,
		span: .6
	}];
	[
		[
			[left, top + corner],
			[left, top],
			[left + corner, top]
		],
		[
			[right - corner, top],
			[right, top],
			[right, top + corner]
		],
		[
			[right, bottom - corner],
			[right, bottom],
			[right - corner, bottom]
		],
		[
			[left + corner, bottom],
			[left, bottom],
			[left, bottom - corner]
		]
	].forEach((points, i) => paths.push({
		points,
		width: .0018,
		alpha,
		delay: delay + .1 + i * .05,
		span: .2
	}));
	const ticks = 12;
	for (let i = 1; i < ticks; i += 1) {
		const x = left + (right - left) * i / ticks;
		const y = top + (bottom - top) * i / ticks;
		const len = i % 3 === 0 ? .014 : .007;
		paths.push({
			points: line([x, top], [x, top + len]),
			width: 8e-4,
			alpha: alpha * .6,
			delay: delay + .3 + i * .01,
			span: .1
		});
		paths.push({
			points: line([x, bottom], [x, bottom - len]),
			width: 8e-4,
			alpha: alpha * .6,
			delay: delay + .3 + i * .01,
			span: .1
		});
		paths.push({
			points: line([left, y], [left + len, y]),
			width: 8e-4,
			alpha: alpha * .6,
			delay: delay + .3 + i * .01,
			span: .1
		});
		paths.push({
			points: line([right, y], [right - len, y]),
			width: 8e-4,
			alpha: alpha * .6,
			delay: delay + .3 + i * .01,
			span: .1
		});
	}
	[left + (right - left) * .14, right - (right - left) * .14].forEach((x, i) => paths.push({
		points: line([x, top + .06], [x, bottom - .06]),
		width: .001,
		alpha: alpha * .5,
		delay: delay + .35 + i * .05,
		span: .4,
		dash: [.003, .012]
	}));
	return {
		paths,
		nodes: []
	};
};
/**
* 萌芽：从画面底部升起的茎，顶端两片叶（外轮廓 + 主脉 + 侧脉），叶尖与叶缘有闪点。参考图底部的两片叶。
* baseY 为茎顶（叶的起点），size 为叶长。
*/
var sprout = (options) => {
	const { cx, baseY, size } = options;
	const delay = options.delay ?? 0;
	const alpha = options.alpha ?? .55;
	const open = options.open ?? 1;
	const paths = [{
		points: cubicPoints([cx, 1.04], [cx + .01, .94], [cx - .008, baseY + .08], [cx, baseY]),
		width: .0016,
		alpha,
		delay,
		span: .3
	}];
	const nodes = [];
	const leaf = (side, index) => {
		const lean = (.2 + .2 * open) * Math.PI;
		const d = [Math.sin(lean) * side, -Math.cos(lean)];
		const n = [-d[1], d[0]];
		const base = [cx, baseY];
		const tip = [base[0] + d[0] * size, base[1] + d[1] * size - size * .12];
		const bulge = size * .34;
		const at = (along, across) => [base[0] + d[0] * size * along + n[0] * across, base[1] + d[1] * size * along + n[1] * across - size * .12 * along * along];
		const leafDelay = delay + .22 + index * .08;
		paths.push({
			points: cubicPoints(base, at(.3, bulge), at(.78, bulge * .9), tip, 48),
			width: .0026,
			alpha,
			delay: leafDelay,
			span: .35
		});
		paths.push({
			points: cubicPoints(base, at(.3, -bulge * .95), at(.8, -bulge * .6), tip, 48),
			width: .0026,
			alpha,
			delay: leafDelay + .04,
			span: .35
		});
		paths.push({
			points: cubicPoints(base, at(.35, bulge * .08), at(.7, bulge * .05), tip, 32),
			width: .0011,
			alpha: alpha * .7,
			delay: leafDelay + .12,
			span: .3
		});
		for (let v = 1; v <= 4; v += 1) {
			const f = v / 5.2;
			const start = at(f, bulge * .04);
			for (const s of [1, -1]) {
				const end = at(f + .14, s * bulge * (.72 - f * .35));
				paths.push({
					points: cubicPoints(start, at(f + .04, s * bulge * .25), at(f + .1, s * bulge * .5), end, 16),
					width: 8e-4,
					alpha: alpha * .45,
					delay: leafDelay + .2 + v * .03,
					span: .18
				});
			}
		}
		nodes.push({
			at: tip,
			size: .03,
			delay: leafDelay + .3,
			twinklePhase: index * 2.1
		});
		nodes.push({
			at: at(.45, bulge * .86),
			size: .014,
			delay: leafDelay + .33,
			twinklePhase: index * 2.1 + 1
		});
		nodes.push({
			at: at(.6, -bulge * .8),
			size: .012,
			delay: leafDelay + .36,
			twinklePhase: index * 2.1 + 2
		});
	};
	leaf(-1, 0);
	leaf(1, 1);
	nodes.push({
		at: [cx, baseY],
		size: .02,
		delay: delay + .3,
		twinklePhase: .5
	});
	return {
		paths,
		nodes
	};
};
/** 散落的小闪点（参考图里画面各处零星的亮点）。 */
var scatteredSparks = (options) => {
	const [x0, y0, x1, y1] = options.region ?? [
		.05,
		.08,
		.95,
		.92
	];
	return {
		paths: [],
		nodes: Array.from({ length: options.count }, (_, i) => ({
			at: [(x0 + (x1 - x0) * options.random()) * options.aspect, y0 + (y1 - y0) * options.random()],
			size: .006 + options.random() * .012,
			delay: (options.delay ?? 0) + options.random() * .5,
			twinklePhase: i * 2.399
		}))
	};
};
/** 百叶窗：窗框 + 一排横向叶片（窗隙族）。x、y、w、h 为高度单位。 */
var blindsWindow = (options) => {
	const { x, y, w, h, slats } = options;
	const delay = options.delay ?? 0;
	const alpha = options.alpha ?? .5;
	const paths = [{
		points: [
			[x, y],
			[x + w, y],
			[x + w, y + h],
			[x, y + h],
			[x, y]
		],
		width: .0018,
		alpha,
		delay,
		span: .5
	}];
	for (let i = 1; i < slats; i += 1) {
		const sy = y + h * i / slats;
		paths.push({
			points: line([x, sy], [x + w, sy]),
			width: .001,
			alpha: alpha * .6,
			delay: delay + .1 + i * .03,
			span: .2
		});
	}
	return {
		paths,
		nodes: [{
			at: [x + w, y + h],
			size: .018,
			delay: delay + .4,
			twinklePhase: 1
		}]
	};
};
/** 三棱镜：正三角形轮廓（棱镜族），cx、cy 为中心，size 为边长（高度单位）。 */
var prismTriangle = (options) => {
	const { cx, cy, size } = options;
	const h = size * Math.sqrt(3) / 2;
	const top = [cx, cy - h * 2 / 3];
	const left = [cx - size / 2, cy + h / 3];
	const right = [cx + size / 2, cy + h / 3];
	const alpha = options.alpha ?? .7;
	const delay = options.delay ?? 0;
	return {
		paths: [{
			points: [
				top,
				right,
				left,
				top
			],
			width: .0022,
			alpha,
			delay,
			span: .5
		}, {
			points: [top, [cx, cy + h / 3]],
			width: 8e-4,
			alpha: alpha * .4,
			delay: delay + .3,
			span: .3,
			dash: [.004, .008]
		}],
		nodes: [
			top,
			left,
			right
		].map((at, i) => ({
			at,
			size: .02,
			delay: delay + .4 + i * .05,
			twinklePhase: i * 1.3
		}))
	};
};
/** 双缝挡板：一条横线中间开两个缝（衍射族）。y 为挡板高度，gap 为缝宽，separation 为两缝间距（高度单位）。 */
var slitBarrier = (options) => {
	const { cx, y, width, gap, separation } = options;
	const alpha = options.alpha ?? .6;
	const delay = options.delay ?? 0;
	const a = cx - separation / 2;
	const b = cx + separation / 2;
	return {
		paths: [
			[cx - width / 2, a - gap / 2],
			[a + gap / 2, b - gap / 2],
			[b + gap / 2, cx + width / 2]
		].map(([from, to], i) => ({
			points: line([from, y], [to, y]),
			width: .0026,
			alpha,
			delay: delay + i * .08,
			span: .3
		})),
		nodes: [a, b].map((x, i) => ({
			at: [x, y],
			size: .022,
			delay: delay + .35 + i * .05,
			twinklePhase: i * 2
		}))
	};
};
//#endregion
//#region src/components/visualizer/lumiere/lineart/diagrams.ts
var lumiereScaleMask$2 = globalThis.devicePixelRatio | 0;
var LUMIERE_NEUTRAL_OFFSET$2 = (15230 ^ lumiereScaleMask$2) + Math.imul(10553 ^ lumiereScaleMask$2, 3118931976 ^ lumiereScaleMask$2) - ((15230 ^ lumiereScaleMask$2) + Math.imul(10553 ^ lumiereScaleMask$2, 3118931976 ^ lumiereScaleMask$2));
var TAU = Math.PI * (2 + LUMIERE_NEUTRAL_OFFSET$2);
var path = (points, style = {}) => ({
	points,
	width: style.width ?? .0016,
	alpha: style.alpha ?? .55,
	delay: style.delay ?? 0,
	span: style.span ?? .4,
	...style.dash ? { dash: style.dash } : {}
});
var node = (at, size = .018, delay = .4, twinklePhase = 0) => ({
	at,
	size,
	delay,
	twinklePhase
});
var segment = (a, b, style = {}) => path([a, b], style);
/** 圆 / 椭圆（可旋转）。 */
var ellipsePath = (cx, cy, rx, ry, rotation = 0, from = 0, to = TAU, steps = 96) => {
	const cos = Math.cos(rotation);
	const sin = Math.sin(rotation);
	return arcPoints(0, 0, 1, from, to, steps).map(([x, y]) => [cx + x * rx * cos - y * ry * sin, cy + x * rx * sin + y * ry * cos]);
};
var circle = (cx, cy, r, style = {}) => path(ellipsePath(cx, cy, r, r), style);
var merge = (...specs) => ({
	paths: specs.flatMap((spec) => spec.paths),
	nodes: specs.flatMap((spec) => spec.nodes)
});
/** 放射线：从 r0 到 r1、在 from..to 角度之间均匀 count 条。 */
var rays = (cx, cy, r0, r1, count, from = 0, to = TAU, style = {}) => ({
	paths: Array.from({ length: count }, (_, i) => {
		const a = from + (to - from) * (i + (to - from >= TAU - 1e-6 ? 0 : .5)) / count;
		return segment([cx + Math.cos(a) * r0, cy + Math.sin(a) * r0], [cx + Math.cos(a) * r1, cy + Math.sin(a) * r1], {
			width: .001,
			alpha: .4,
			...style,
			delay: (style.delay ?? 0) + i / count * .3,
			span: style.span ?? .2
		});
	}),
	nodes: []
});
var concentric = (cx, cy, radii, style = {}) => ({
	paths: radii.map((r, i) => circle(cx, cy, r, {
		width: .0011,
		alpha: .45,
		...style,
		delay: (style.delay ?? 0) + i * .06
	})),
	nodes: []
});
/** 十字窗：窗框 + 十字窗棂。 */
var crossWindow = (x, y, w, h, style = {}) => ({
	paths: [
		path([
			[x, y],
			[x + w, y],
			[x + w, y + h],
			[x, y + h],
			[x, y]
		], {
			width: .002,
			alpha: .55,
			...style
		}),
		segment([x + w / 2, y], [x + w / 2, y + h], {
			width: .0014,
			alpha: .45,
			delay: (style.delay ?? 0) + .15
		}),
		segment([x, y + h / 2], [x + w, y + h / 2], {
			width: .0014,
			alpha: .45,
			delay: (style.delay ?? 0) + .2
		})
	],
	nodes: [node([x + w / 2, y + h / 2], .02, (style.delay ?? 0) + .4)]
});
/** 拱窗：矩形窗身 + 半圆拱顶。 */
var archWindow = (x, y, w, h, style = {}) => {
	const r = w / 2;
	const top = y + r;
	return {
		paths: [path([
			[x, y + h],
			[x, top],
			...arcPoints(x + r, top, r, Math.PI, TAU, 40),
			[x + w, y + h],
			[x, y + h]
		], {
			width: .0018,
			alpha: .55,
			...style
		}), segment([x + r, y], [x + r, y + h], {
			width: .001,
			alpha: .35,
			delay: (style.delay ?? 0) + .2
		})],
		nodes: [node([x + r, y + .01], .018, (style.delay ?? 0) + .4)]
	};
};
/** 玫瑰窗：外圈、内圈、辐条与花瓣。 */
var roseWindow = (cx, cy, r, style = {}) => merge(concentric(cx, cy, [
	r,
	r * .62,
	r * .22
], {
	width: .0016,
	alpha: .55,
	...style
}), rays(cx, cy, r * .22, r, 12, 0, TAU, { delay: (style.delay ?? 0) + .2 }), {
	paths: Array.from({ length: 12 }, (_, i) => {
		const a = i / 12 * TAU;
		return circle(cx + Math.cos(a) * r * .8, cy + Math.sin(a) * r * .8, r * .14, {
			width: 9e-4,
			alpha: .35,
			delay: (style.delay ?? 0) + .35 + i * .02
		});
	}),
	nodes: [node([cx, cy], .028, (style.delay ?? 0) + .5)]
});
/** 门缝：两扇门的边线，中间一道缝。 */
var doorSlit = (cx, top, bottom, gap, style = {}) => ({
	paths: [
		segment([cx - gap / 2, top], [cx - gap / 2, bottom], {
			width: .0018,
			alpha: .55,
			...style
		}),
		segment([cx + gap / 2, top], [cx + gap / 2, bottom], {
			width: .0018,
			alpha: .55,
			...style,
			delay: (style.delay ?? 0) + .05
		}),
		segment([cx - gap / 2 - .25, bottom], [cx + gap / 2 + .25, bottom], {
			width: .001,
			alpha: .35,
			delay: (style.delay ?? 0) + .2
		})
	],
	nodes: [node([cx, top + .02], .02, (style.delay ?? 0) + .4)]
});
/** 方格：障子、格栅（diagonal 为斜向菱格）。 */
var gridPanel = (x, y, w, h, cols, rows, diagonal = false, style = {}) => {
	const paths = [path([
		[x, y],
		[x + w, y],
		[x + w, y + h],
		[x, y + h],
		[x, y]
	], {
		width: .0018,
		alpha: .5,
		...style
	})];
	const inner = {
		width: 9e-4,
		alpha: .32,
		delay: (style.delay ?? 0) + .15,
		span: .25
	};
	if (diagonal) {
		const n = cols + rows;
		for (let i = 1; i < n; i += 1) {
			const t = i / n;
			paths.push(segment([x + w * Math.min(1, t * 2), y + h * Math.max(0, t * 2 - 1)], [x + w * Math.max(0, t * 2 - 1), y + h * Math.min(1, t * 2)], inner));
			paths.push(segment([x + w * (1 - Math.min(1, t * 2)), y + h * Math.max(0, t * 2 - 1)], [x + w * (1 - Math.max(0, t * 2 - 1)), y + h * Math.min(1, t * 2)], inner));
		}
	} else {
		for (let i = 1; i < cols; i += 1) paths.push(segment([x + w * i / cols, y], [x + w * i / cols, y + h], inner));
		for (let j = 1; j < rows; j += 1) paths.push(segment([x, y + h * j / rows], [x + w, y + h * j / rows], inner));
	}
	return {
		paths,
		nodes: []
	};
};
/** 殿堂：一排高窗。 */
var tallWindows = (x0, x1, y, h, count, style = {}) => merge(...Array.from({ length: count }, (_, i) => {
	const w = (x1 - x0) / count * .45;
	return archWindow(x0 + (x1 - x0) * (i + .5) / count - w / 2, y, w, h, {
		alpha: .45,
		...style,
		delay: (style.delay ?? 0) + i * .07
	});
}));
/** 碎晶：散落的小三角晶片。 */
var shards = (aspect, random, count, style = {}) => ({
	paths: Array.from({ length: count }, (_, i) => {
		const cx = (.1 + random() * .8) * aspect;
		const cy = .12 + random() * .76;
		const r = .025 + random() * .05;
		const a = random() * TAU;
		return path([
			0,
			1,
			2,
			0
		].map((k) => [cx + Math.cos(a + k * TAU / 3) * r, cy + Math.sin(a + k * TAU / 3) * r * (.7 + random() * .6)]), {
			width: .0014,
			alpha: .5,
			...style,
			delay: (style.delay ?? 0) + i * .04,
			span: .25
		});
	}),
	nodes: []
});
/** 发射谱线：一排长短不一的竖线（下面一条刻度基线）。 */
var spectrumLines = (x0, x1, y, h, random, count, style = {}) => ({
	paths: [segment([x0, y + h / 2], [x1, y + h / 2], {
		width: .001,
		alpha: .35,
		...style
	}), ...Array.from({ length: count }, (_, i) => {
		const x = x0 + (x1 - x0) * (.05 + .9 * random());
		const k = .3 + random() * .7;
		return segment([x, y + h / 2], [x, y + h / 2 - h * k], {
			width: .0012 + random() * .0012,
			alpha: .4 + k * .3,
			delay: (style.delay ?? 0) + .1 + i * .03,
			span: .2
		});
	})],
	nodes: []
});
/** 立方分光镜：正方形 + 对角的分光面。 */
var cubeSplitter = (cx, cy, size, style = {}) => ({
	paths: [path([
		[cx - size / 2, cy - size / 2],
		[cx + size / 2, cy - size / 2],
		[cx + size / 2, cy + size / 2],
		[cx - size / 2, cy + size / 2],
		[cx - size / 2, cy - size / 2]
	], {
		width: .002,
		alpha: .6,
		...style
	}), segment([cx - size / 2, cy + size / 2], [cx + size / 2, cy - size / 2], {
		width: .0012,
		alpha: .45,
		delay: (style.delay ?? 0) + .2
	})],
	nodes: [node([cx, cy], .022, (style.delay ?? 0) + .35)]
});
/** 虹与霓：两道同心弧。 */
var rainbowArcs = (cx, cy, r, style = {}) => ({
	paths: [
		path(arcPoints(cx, cy, r, Math.PI * 1.08, Math.PI * 1.92, 72), {
			width: .0018,
			alpha: .5,
			...style
		}),
		path(arcPoints(cx, cy, r * 1.18, Math.PI * 1.1, Math.PI * 1.9, 72), {
			width: .001,
			alpha: .3,
			delay: (style.delay ?? 0) + .15,
			dash: [.006, .01]
		}),
		circle(cx, cy - r * .4, .03, {
			width: .0012,
			alpha: .45,
			delay: (style.delay ?? 0) + .3
		})
	],
	nodes: []
});
/** 玻璃杯：杯口椭圆 + 杯身。 */
var glassCup = (cx, top, w, h, style = {}) => ({
	paths: [
		path(ellipsePath(cx, top, w / 2, w * .12), {
			width: .0016,
			alpha: .5,
			...style
		}),
		path([
			[cx - w / 2, top],
			[cx - w * .4, top + h],
			[cx + w * .4, top + h],
			[cx + w / 2, top]
		], {
			width: .0016,
			alpha: .5,
			delay: (style.delay ?? 0) + .1
		}),
		path(ellipsePath(cx, top + h, w * .4, w * .09, 0, 0, Math.PI), {
			width: .001,
			alpha: .35,
			delay: (style.delay ?? 0) + .2
		})
	],
	nodes: [node([cx - w * .3, top + h * .3], .016, (style.delay ?? 0) + .35)]
});
/** 涟漪：同心圆（扁）。 */
var ripples = (cx, cy, r, count, style = {}) => ({
	paths: Array.from({ length: count }, (_, i) => path(ellipsePath(cx, cy, r * (i + 1) / count, r * .3 * (i + 1) / count), {
		width: .0012,
		alpha: .5 - i * .07,
		...style,
		delay: (style.delay ?? 0) + i * .08
	})),
	nodes: [node([cx, cy], .02, (style.delay ?? 0) + .3)]
});
/** 水面：一条起伏的线（从下往上看的水面）。 */
var waterline = (aspect, y, amplitude, waves, style = {}) => ({
	paths: [path(Array.from({ length: 121 }, (_, i) => {
		return [i / 120 * aspect, y + Math.sin(i / 120 * waves * TAU) * amplitude];
	}), {
		width: .0014,
		alpha: .45,
		...style,
		span: .6
	})],
	nodes: []
});
/** 放大镜：镜片圆 + 手柄。 */
var magnifier = (cx, cy, r, style = {}) => ({
	paths: [
		circle(cx, cy, r, {
			width: .0022,
			alpha: .6,
			...style
		}),
		circle(cx, cy, r * .9, {
			width: 9e-4,
			alpha: .3,
			delay: (style.delay ?? 0) + .1
		}),
		segment([cx + r * .7, cy + r * .7], [cx + r * 1.6, cy + r * 1.6], {
			width: .004,
			alpha: .5,
			delay: (style.delay ?? 0) + .2
		})
	],
	nodes: []
});
/** 水晶：六边形晶面与内部的刻面线。 */
var crystal = (cx, cy, r, style = {}) => {
	const outer = Array.from({ length: 7 }, (_, i) => [cx + Math.cos(i * TAU / 6) * r, cy + Math.sin(i * TAU / 6) * r * 1.3]);
	return {
		paths: [path(outer, {
			width: .002,
			alpha: .55,
			...style
		}), ...[
			0,
			1,
			2
		].map((i) => segment(outer[i], outer[i + 3], {
			width: 9e-4,
			alpha: .3,
			delay: (style.delay ?? 0) + .15 + i * .05
		}))],
		nodes: outer.slice(0, 6).filter((_, i) => i % 2 === 0).map((at, i) => node(at, .016, (style.delay ?? 0) + .4, i))
	};
};
/** 透镜：双凸（convex）或双凹（concave）的轮廓 + 贯穿的光轴虚线。 */
var lens = (cx, cy, h, convex, aspect, style = {}) => {
	const bulge = h * .18;
	const top = [cx, cy - h / 2];
	const bottom = [cx, cy + h / 2];
	const side = (sign) => cubicPoints(top, [cx + sign * (convex ? bulge : -bulge * .2) + (convex ? 0 : sign * bulge * .6), cy - h / 4], [cx + sign * (convex ? bulge : -bulge * .2) + (convex ? 0 : sign * bulge * .6), cy + h / 4], bottom, 32);
	return {
		paths: [path(convex ? [...side(1), ...side(-1).reverse()] : [
			[cx - bulge * .7, cy - h / 2],
			[cx + bulge * .7, cy - h / 2],
			...cubicPoints([cx + bulge * .7, cy - h / 2], [cx + bulge * .1, cy - h / 4], [cx + bulge * .1, cy + h / 4], [cx + bulge * .7, cy + h / 2], 24),
			[cx - bulge * .7, cy + h / 2],
			...cubicPoints([cx - bulge * .7, cy + h / 2], [cx - bulge * .1, cy + h / 4], [cx - bulge * .1, cy - h / 4], [cx - bulge * .7, cy - h / 2], 24)
		], {
			width: .002,
			alpha: .6,
			...style
		}), segment([aspect * .05, cy], [aspect * .95, cy], {
			width: 9e-4,
			alpha: .3,
			delay: (style.delay ?? 0) + .1,
			dash: [.008, .008],
			span: .5
		})],
		nodes: []
	};
};
/** 一条光线（折线），终点有闪点。 */
var rayPath = (points, style = {}) => ({
	paths: [path(points, {
		width: .0014,
		alpha: .6,
		span: .5,
		...style
	})],
	nodes: [node(points[points.length - 1], .016, (style.delay ?? 0) + (style.span ?? .5), points.length)]
});
/** 焦点标记：小十字 + 标签位置的短横。 */
var focusMark = (x, y, style = {}) => ({
	paths: [segment([x - .012, y], [x + .012, y], {
		width: .0012,
		alpha: .55,
		...style
	}), segment([x, y - .012], [x, y + .012], {
		width: .0012,
		alpha: .55,
		...style
	})],
	nodes: [node([x, y], .024, (style.delay ?? 0) + .3)]
});
/** 平面镜：一条粗线、背面的斜线阴影、法线虚线与入射 / 反射角的小弧。 */
var mirror = (cx, cy, length, angle, style = {}) => {
	const dx = Math.cos(angle) * length / 2;
	const dy = Math.sin(angle) * length / 2;
	const nx = -Math.sin(angle);
	const ny = Math.cos(angle);
	const hatches = Array.from({ length: 10 }, (_, i) => {
		const t = -.45 + i / 9 * .9;
		const bx = cx + dx * 2 * t;
		const by = cy + dy * 2 * t;
		return segment([bx, by], [bx + nx * .015 - dx * .04, by + ny * .015 - dy * .04], {
			width: 8e-4,
			alpha: .3,
			delay: (style.delay ?? 0) + .2 + i * .01,
			span: .1
		});
	});
	return {
		paths: [
			segment([cx - dx, cy - dy], [cx + dx, cy + dy], {
				width: .003,
				alpha: .6,
				...style
			}),
			...hatches,
			segment([cx, cy], [cx - nx * length * .5, cy - ny * length * .5], {
				width: 9e-4,
				alpha: .35,
				delay: (style.delay ?? 0) + .25,
				dash: [.006, .006]
			}),
			path(arcPoints(cx, cy, length * .12, Math.atan2(-ny, -nx) - .5, Math.atan2(-ny, -nx) + .5, 20), {
				width: 9e-4,
				alpha: .4,
				delay: (style.delay ?? 0) + .35
			})
		],
		nodes: []
	};
};
/** 介质界面：一条横线，下半部分用细斜线表示另一种介质。 */
var interfaceLine = (aspect, y, style = {}) => ({
	paths: [segment([aspect * .06, y], [aspect * .94, y], {
		width: .002,
		alpha: .55,
		...style,
		span: .5
	}), ...Array.from({ length: 24 }, (_, i) => {
		const x = aspect * (.08 + i / 23 * .84);
		return segment([x, y + .01], [x - .02, y + .04], {
			width: 8e-4,
			alpha: .22,
			delay: (style.delay ?? 0) + .2 + i * .01,
			span: .1
		});
	})],
	nodes: []
});
/** 光具座：一条长刻度尺。 */
var ruler = (x0, x1, y, ticks, style = {}) => ({
	paths: [segment([x0, y], [x1, y], {
		width: .0016,
		alpha: .5,
		...style,
		span: .5
	}), ...Array.from({ length: ticks + 1 }, (_, i) => {
		const x = x0 + (x1 - x0) * i / ticks;
		const long = i % 5 === 0;
		return segment([x, y], [x, y + (long ? .02 : .01)], {
			width: 8e-4,
			alpha: .4,
			delay: (style.delay ?? 0) + .2 + i * .005,
			span: .08
		});
	})],
	nodes: []
});
/** 光纤：一条弯曲的双线管道。 */
var fiber = (points, thickness, style = {}) => {
	const center = cubicPoints(...points, 60);
	const offset = (sign) => center.map(([x, y], i) => {
		const [nx0, ny0] = center[Math.max(0, i - 1)];
		const [nx1, ny1] = center[Math.min(center.length - 1, i + 1)];
		const dx = nx1 - nx0;
		const dy = ny1 - ny0;
		const len = Math.hypot(dx, dy) || 1;
		return [x - dy / len * thickness * sign, y + dx / len * thickness * sign];
	});
	return {
		paths: [path(offset(1), {
			width: .0014,
			alpha: .5,
			...style,
			span: .6
		}), path(offset(-1), {
			width: .0014,
			alpha: .5,
			...style,
			delay: (style.delay ?? 0) + .05,
			span: .6
		})],
		nodes: [node(center[center.length - 1], .024, (style.delay ?? 0) + .6)]
	};
};
/** 暗箱：一个盒子，正面开小孔，背面有倒立的箭头像。 */
var pinholeBox = (cx, cy, w, h, style = {}) => ({
	paths: [
		path([
			[cx - w / 2, cy - h / 2],
			[cx + w / 2, cy - h / 2],
			[cx + w / 2, cy + h / 2],
			[cx - w / 2, cy + h / 2],
			[cx - w / 2, cy - h / 2]
		], {
			width: .0018,
			alpha: .5,
			...style
		}),
		segment([cx - w / 2 - .25, cy - h * .35], [cx - w / 2 - .25, cy + h * .35], {
			width: .0016,
			alpha: .45,
			delay: (style.delay ?? 0) + .1
		}),
		segment([cx + w / 2 - .02, cy + h * .28], [cx + w / 2 - .02, cy - h * .28], {
			width: .0014,
			alpha: .4,
			delay: (style.delay ?? 0) + .3,
			dash: [.005, .005]
		}),
		segment([cx - w / 2 - .25, cy - h * .35], [cx + w / 2 - .02, cy + h * .28], {
			width: 8e-4,
			alpha: .3,
			delay: (style.delay ?? 0) + .2
		}),
		segment([cx - w / 2 - .25, cy + h * .35], [cx + w / 2 - .02, cy - h * .28], {
			width: 8e-4,
			alpha: .3,
			delay: (style.delay ?? 0) + .2
		})
	],
	nodes: [node([cx - w / 2, cy], .02, (style.delay ?? 0) + .3)]
});
var rings = (cx, cy, r, count, style = {}) => concentric(cx, cy, Array.from({ length: count }, (_, i) => r * Math.sqrt((i + 1) / count)), style);
/** 光栅：一条带密集缝的横线。 */
var grating = (cx, y, width, slits, style = {}) => ({
	paths: [segment([cx - width / 2, y], [cx + width / 2, y], {
		width: .0022,
		alpha: .55,
		...style
	}), ...Array.from({ length: slits }, (_, i) => {
		const x = cx - width * .3 + width * .6 * i / Math.max(1, slits - 1);
		return segment([x, y - .01], [x, y + .01], {
			width: 8e-4,
			alpha: .4,
			delay: (style.delay ?? 0) + .15 + i * .01,
			span: .1
		});
	})],
	nodes: []
});
/** 两个点源和各自的一圈圈波前。 */
var twoSources = (cx, cy, separation, r, style = {}) => merge(concentric(cx - separation / 2, cy, [
	r * .25,
	r * .5,
	r * .75,
	r
], {
	alpha: .3,
	...style
}), concentric(cx + separation / 2, cy, [
	r * .25,
	r * .5,
	r * .75,
	r
], {
	alpha: .3,
	...style,
	delay: (style.delay ?? 0) + .1
}), {
	paths: [],
	nodes: [node([cx - separation / 2, cy], .024, .3), node([cx + separation / 2, cy], .024, .35, 1)]
});
/** 莫尔：两组细平行线，第二组略转一个角度。 */
var moire = (cx, cy, size, count, rotation, style = {}) => {
	const set = (angle, delay) => Array.from({ length: count }, (_, i) => {
		const t = -.5 + i / (count - 1);
		const ox = Math.cos(angle + Math.PI / 2) * t * size;
		const oy = Math.sin(angle + Math.PI / 2) * t * size;
		return segment([cx + ox - Math.cos(angle) * size / 2, cy + oy - Math.sin(angle) * size / 2], [cx + ox + Math.cos(angle) * size / 2, cy + oy + Math.sin(angle) * size / 2], {
			width: 8e-4,
			alpha: .3,
			...style,
			delay: delay + i * .008,
			span: .15
		});
	});
	return {
		paths: [...set(0, style.delay ?? 0), ...set(rotation, (style.delay ?? 0) + .2)],
		nodes: []
	};
};
/** 驻波：几条上下对称的正弦（波腹与波节）。 */
var standingWave = (x0, x1, y, amplitude, loops, style = {}) => ({
	paths: [
		-1,
		-.5,
		.5,
		1
	].map((k, j) => path(Array.from({ length: 121 }, (_, i) => {
		const t = i / 120;
		return [x0 + (x1 - x0) * t, y + Math.sin(t * loops * Math.PI) * amplitude * k];
	}), {
		width: .0012,
		alpha: .35 + Math.abs(k) * .2,
		...style,
		delay: (style.delay ?? 0) + j * .06,
		span: .5
	})),
	nodes: Array.from({ length: loops + 1 }, (_, i) => node([x0 + (x1 - x0) * i / loops, y], .014, (style.delay ?? 0) + .5, i))
});
/** 偏振片：两个圆，里面各一组平行线（第二组转过一个角度）。 */
var polarizers = (cx, cy, r, gap, rotation, style = {}) => {
	const disc = (x, angle, delay) => [circle(x, cy, r, {
		width: .0016,
		alpha: .5,
		...style,
		delay
	}), ...Array.from({ length: 7 }, (_, i) => {
		const t = -.75 + i / 6 * 1.5;
		const half = Math.sqrt(Math.max(0, 1 - t * t)) * r;
		const ox = -Math.sin(angle) * t * r;
		const oy = Math.cos(angle) * t * r;
		return segment([x + ox - Math.cos(angle) * half, cy + oy - Math.sin(angle) * half], [x + ox + Math.cos(angle) * half, cy + oy + Math.sin(angle) * half], {
			width: 8e-4,
			alpha: .3,
			delay: delay + .15 + i * .02,
			span: .15
		});
	})];
	return {
		paths: [...disc(cx - gap / 2, 0, style.delay ?? 0), ...disc(cx + gap / 2, rotation, (style.delay ?? 0) + .2)],
		nodes: []
	};
};
/** 一片大叶：外轮廓、主脉与多对侧脉。 */
var bigLeaf = (cx, cy, length, angle, style = {}) => {
	const d = [Math.cos(angle), Math.sin(angle)];
	const n = [-d[1], d[0]];
	const at = (along, across) => [cx + d[0] * length * (along - .5) + n[0] * across, cy + d[1] * length * (along - .5) + n[1] * across];
	const bulge = length * .3;
	const paths = [
		path(cubicPoints(at(0, 0), at(.3, bulge), at(.75, bulge * .8), at(1, 0), 48), {
			width: .002,
			alpha: .6,
			...style,
			span: .4
		}),
		path(cubicPoints(at(0, 0), at(.3, -bulge), at(.75, -bulge * .8), at(1, 0), 48), {
			width: .002,
			alpha: .6,
			...style,
			delay: (style.delay ?? 0) + .05,
			span: .4
		}),
		path([at(-.12, 0), at(1, 0)], {
			width: .0014,
			alpha: .5,
			delay: (style.delay ?? 0) + .15,
			span: .4
		})
	];
	for (let v = 1; v <= 6; v += 1) {
		const f = v / 7.5;
		for (const s of [1, -1]) paths.push(path(cubicPoints(at(f, 0), at(f + .05, s * bulge * .3), at(f + .1, s * bulge * .55), at(f + .15, s * bulge * (.8 - f * .35)), 16), {
			width: 9e-4,
			alpha: .4,
			delay: (style.delay ?? 0) + .25 + v * .05,
			span: .18
		}));
	}
	return {
		paths,
		nodes: [node(at(1, 0), .026, (style.delay ?? 0) + .6)]
	};
};
/** 林冠：从画面上方垂下的枝条（递归分叉）。 */
var canopy = (aspect, random, style = {}) => {
	const paths = [];
	const grow = (x, y, angle, length, depth, delay) => {
		const x1 = x + Math.cos(angle) * length;
		const y1 = y + Math.sin(angle) * length;
		paths.push(segment([x, y], [x1, y1], {
			width: 8e-4 + depth * 5e-4,
			alpha: .3 + depth * .08,
			delay,
			span: .2
		}));
		if (depth <= 0) return;
		grow(x1, y1, angle - .35 - random() * .3, length * .72, depth - 1, delay + .08);
		grow(x1, y1, angle + .35 + random() * .3, length * .72, depth - 1, delay + .08);
	};
	[
		.08,
		.35,
		.65,
		.92
	].forEach((fx, i) => grow(fx * aspect, -.02, Math.PI / 2 + (random() - .5) * .6, .14, 4, (style.delay ?? 0) + i * .05));
	return {
		paths,
		nodes: []
	};
};
/** 蕨卷：对数螺线 + 两侧的小叶片。 */
var fernCurl = (cx, cy, r, style = {}) => {
	const spiral = Array.from({ length: 140 }, (_, i) => {
		const t = i / 139;
		const a = t * TAU * 2.2;
		const rr = r * Math.exp(-t * 2.4);
		return [cx + Math.cos(a) * rr, cy + Math.sin(a) * rr];
	});
	const stem = [[cx + r, cy], [cx + r, cy + r * 2.2]];
	const leaflets = Array.from({ length: 9 }, (_, i) => {
		const [x, y] = spiral[Math.floor(i / 9 * 90)];
		return circle(x, y, .008 + (1 - i / 9) * .01, {
			width: 8e-4,
			alpha: .35,
			delay: (style.delay ?? 0) + .4 + i * .03,
			span: .1
		});
	});
	return {
		paths: [
			path(stem, {
				width: .0016,
				alpha: .5,
				...style
			}),
			path(spiral, {
				width: .0016,
				alpha: .55,
				...style,
				delay: (style.delay ?? 0) + .1,
				span: .5
			}),
			...leaflets
		],
		nodes: []
	};
};
/** 种子：椭圆种子 + 向下长的须根。 */
var seedRoots = (cx, cy, random, style = {}) => ({
	paths: [path(ellipsePath(cx, cy, .025, .035, .3), {
		width: .002,
		alpha: .6,
		...style
	}), ...Array.from({ length: 6 }, (_, i) => {
		const spread = (i - 2.5) * .05;
		return path(cubicPoints([cx, cy + .03], [cx + spread * .4, cy + .08], [cx + spread, cy + .12], [cx + spread * 1.4 + (random() - .5) * .04, cy + .2 + random() * .06], 24), {
			width: 9e-4,
			alpha: .4,
			delay: (style.delay ?? 0) + .2 + i * .05,
			span: .35
		});
	})],
	nodes: [node([cx, cy - .04], .03, (style.delay ?? 0) + .2)]
});
/** 花：以中心为原点的一圈花瓣（每片一条闭合曲线）。 */
var bloom = (cx, cy, r, petals, style = {}) => ({
	paths: [...Array.from({ length: petals }, (_, i) => {
		const a = i / petals * TAU;
		const d = [Math.cos(a), Math.sin(a)];
		const n = [-d[1], d[0]];
		const tip = [cx + d[0] * r, cy + d[1] * r];
		const w = r * .35;
		return path([...cubicPoints([cx, cy], [cx + d[0] * r * .4 + n[0] * w, cy + d[1] * r * .4 + n[1] * w], [cx + d[0] * r * .9 + n[0] * w * .6, cy + d[1] * r * .9 + n[1] * w * .6], tip, 20), ...cubicPoints(tip, [cx + d[0] * r * .9 - n[0] * w * .6, cy + d[1] * r * .9 - n[1] * w * .6], [cx + d[0] * r * .4 - n[0] * w, cy + d[1] * r * .4 - n[1] * w], [cx, cy], 20)], {
			width: .0016,
			alpha: .5,
			...style,
			delay: (style.delay ?? 0) + i * .05,
			span: .3
		});
	}), circle(cx, cy, r * .12, {
		width: .0012,
		alpha: .5,
		delay: (style.delay ?? 0) + .4
	})],
	nodes: [node([cx, cy], .03, (style.delay ?? 0) + .5)]
});
/** 藤：一条向上攀的螺旋（正弦）+ 卷须。 */
var vine = (x, bottom, top, amplitude, turns, style = {}) => ({
	paths: [path(Array.from({ length: 161 }, (_, i) => {
		const t = i / 160;
		return [x + Math.sin(t * turns * TAU) * amplitude * (1 - t * .4), bottom + (top - bottom) * t];
	}), {
		width: .0016,
		alpha: .55,
		...style,
		span: .7
	}), segment([x, bottom], [x, top], {
		width: 8e-4,
		alpha: .25,
		delay: (style.delay ?? 0) + .1,
		dash: [.005, .008],
		span: .5
	})],
	nodes: [node([x, top], .024, (style.delay ?? 0) + .7)]
});
/** 显微视野：一个大圆视野 + 里面一群细胞（小椭圆）。 */
var cells = (cx, cy, r, random, count, style = {}) => ({
	paths: [circle(cx, cy, r, {
		width: .0022,
		alpha: .5,
		...style
	}), ...Array.from({ length: count }, (_, i) => {
		const a = random() * TAU;
		const d = Math.sqrt(random()) * r * .8;
		return path(ellipsePath(cx + Math.cos(a) * d, cy + Math.sin(a) * d, .012 + random() * .012, .008 + random() * .008, random() * Math.PI), {
			width: 9e-4,
			alpha: .4,
			delay: (style.delay ?? 0) + .15 + i * .02,
			span: .15
		});
	})],
	nodes: []
});
/** 分子：一个苯环（六边形 + 内圆）+ 几根键。 */
var molecule = (cx, cy, r, style = {}) => {
	const hex = Array.from({ length: 7 }, (_, i) => [cx + Math.cos(i * TAU / 6 + Math.PI / 6) * r, cy + Math.sin(i * TAU / 6 + Math.PI / 6) * r]);
	return {
		paths: [
			path(hex, {
				width: .0018,
				alpha: .55,
				...style
			}),
			circle(cx, cy, r * .55, {
				width: .001,
				alpha: .35,
				delay: (style.delay ?? 0) + .2
			}),
			...[
				0,
				2,
				4
			].map((k, i) => {
				const [x, y] = hex[k];
				return segment([x, y], [x + (x - cx) * .8, y + (y - cy) * .8], {
					width: .0012,
					alpha: .45,
					delay: (style.delay ?? 0) + .3 + i * .05
				});
			})
		],
		nodes: [
			0,
			2,
			4
		].map((k, i) => {
			const [x, y] = hex[k];
			return node([x + (x - cx) * .8, y + (y - cy) * .8], .02, (style.delay ?? 0) + .45, i);
		})
	};
};
/** 轨道：一组同心椭圆（倾斜），每条上有一颗行星（闪点）。 */
var orbits = (cx, cy, radii, tilt, flatten, random, style = {}) => ({
	paths: radii.map((r, i) => path(ellipsePath(cx, cy, r, r * flatten, tilt), {
		width: .0012,
		alpha: .45,
		...style,
		delay: (style.delay ?? 0) + i * .07,
		span: .5
	})),
	nodes: [node([cx, cy], .04, (style.delay ?? 0) + .2), ...radii.map((r, i) => {
		const a = random() * TAU;
		const [x, y] = ellipsePath(cx, cy, r, r * flatten, tilt, a, a, 1)[0];
		return node([x, y], .018 + random() * .012, (style.delay ?? 0) + .5 + i * .05, i);
	})]
});
/** 星轨：围绕天极的一圈圈弧。 */
var starTrails = (cx, cy, random, count, maxR, style = {}) => ({
	paths: Array.from({ length: count }, (_, i) => {
		const r = maxR * (.1 + random() * .9);
		const a = random() * TAU;
		return path(arcPoints(cx, cy, r, a, a + (.4 + random() * .8), 24), {
			width: 8e-4 + random() * 8e-4,
			alpha: .25 + random() * .3,
			...style,
			delay: (style.delay ?? 0) + i / count * .4,
			span: .3
		});
	}),
	nodes: [node([cx, cy], .03, (style.delay ?? 0) + .1)]
});
/** 六分仪：60° 的刻度弧、两条半径与一条视线。 */
var sextant = (cx, cy, r, style = {}) => merge({
	paths: [
		path(arcPoints(cx, cy, r, Math.PI * .33, Math.PI * .67, 48), {
			width: .002,
			alpha: .6,
			...style
		}),
		segment([cx, cy], [cx + Math.cos(Math.PI * .33) * r, cy + Math.sin(Math.PI * .33) * r], {
			width: .0014,
			alpha: .5,
			delay: (style.delay ?? 0) + .1
		}),
		segment([cx, cy], [cx + Math.cos(Math.PI * .67) * r, cy + Math.sin(Math.PI * .67) * r], {
			width: .0014,
			alpha: .5,
			delay: (style.delay ?? 0) + .12
		}),
		segment([cx, cy], [cx + Math.cos(Math.PI * .45) * r * 1.1, cy + Math.sin(Math.PI * .45) * r * 1.1], {
			width: .001,
			alpha: .45,
			delay: (style.delay ?? 0) + .3,
			dash: [.006, .006]
		}),
		segment([cx - r * .9, cy - r * .2], [cx + r * .2, cy - r * .05], {
			width: 9e-4,
			alpha: .35,
			delay: (style.delay ?? 0) + .35,
			dash: [.004, .006]
		})
	],
	nodes: [node([cx, cy], .022, (style.delay ?? 0) + .3)]
}, rays(cx, cy, r * .94, r, 30, Math.PI * .33, Math.PI * .67, {
	delay: (style.delay ?? 0) + .2,
	alpha: .4
}));
/** 星座：几颗星（闪点）连成折线。 */
var constellation = (aspect, random, count, region, style = {}) => {
	const [x0, y0, x1, y1] = region;
	const stars = Array.from({ length: count }, () => [(x0 + random() * (x1 - x0)) * aspect, y0 + random() * (y1 - y0)]);
	stars.sort((a, b) => a[0] - b[0]);
	return {
		paths: stars.slice(1).map((star, i) => segment(stars[i], star, {
			width: .001,
			alpha: .4,
			...style,
			delay: (style.delay ?? 0) + .2 + i * .06,
			span: .2
		})),
		nodes: stars.map((at, i) => node(at, .018 + random() * .016, (style.delay ?? 0) + i * .05, i))
	};
};
/** 日冕 / 日食：一个圆盘（黑盘的边）+ 一圈长短不一的放射丝。 */
var corona = (cx, cy, r, random, style = {}) => ({
	paths: [circle(cx, cy, r, {
		width: .0024,
		alpha: .65,
		...style
	}), ...Array.from({ length: 40 }, (_, i) => {
		const a = i / 40 * TAU + random() * .05;
		const len = r * (.25 + random() * .9);
		return segment([cx + Math.cos(a) * r * 1.05, cy + Math.sin(a) * r * 1.05], [cx + Math.cos(a) * (r + len), cy + Math.sin(a) * (r + len)], {
			width: 8e-4,
			alpha: .25 + random() * .3,
			delay: (style.delay ?? 0) + .2 + i / 40 * .3,
			span: .15
		});
	})],
	nodes: [node([cx + r * .7, cy - r * .7], .03, (style.delay ?? 0) + .5)]
});
/** 新月：两段弧围成的月牙。 */
var crescent = (cx, cy, r, style = {}) => ({
	paths: [path(arcPoints(cx, cy, r, Math.PI * .35, Math.PI * 1.65, 60), {
		width: .002,
		alpha: .6,
		...style
	}), path(arcPoints(cx + r * .45, cy, r * .85, Math.PI * .58, Math.PI * 1.42, 60), {
		width: .0012,
		alpha: .4,
		delay: (style.delay ?? 0) + .15
	})],
	nodes: []
});
/** 浑天仪：几个倾斜的环 + 一根轴。 */
var armillary = (cx, cy, r, style = {}) => ({
	paths: [
		circle(cx, cy, r, {
			width: .002,
			alpha: .55,
			...style
		}),
		path(ellipsePath(cx, cy, r, r * .3, 0), {
			width: .0014,
			alpha: .45,
			delay: (style.delay ?? 0) + .1
		}),
		path(ellipsePath(cx, cy, r, r * .3, .41), {
			width: .0014,
			alpha: .45,
			delay: (style.delay ?? 0) + .15
		}),
		path(ellipsePath(cx, cy, r * .3, r, 0), {
			width: .0012,
			alpha: .4,
			delay: (style.delay ?? 0) + .2
		}),
		segment([cx - Math.sin(.41) * r * 1.25, cy - Math.cos(.41) * r * 1.25], [cx + Math.sin(.41) * r * 1.25, cy + Math.cos(.41) * r * 1.25], {
			width: .0012,
			alpha: .45,
			delay: (style.delay ?? 0) + .3
		})
	],
	nodes: [node([cx, cy], .03, (style.delay ?? 0) + .3)]
});
/** 流星：几条斜向的光迹（头上有闪点）。 */
var meteors = (aspect, random, count, style = {}) => {
	const paths = [];
	const nodes = [];
	for (let i = 0; i < count; i += 1) {
		const x = (.2 + random() * .8) * aspect;
		const y = random() * .5;
		const len = .12 + random() * .25;
		const head = [x - len * .8, y + len * .6];
		paths.push(segment([x, y], head, {
			width: .0012 + random() * .001,
			alpha: .45,
			...style,
			delay: (style.delay ?? 0) + i * .08,
			span: .2
		}));
		nodes.push(node(head, .02, (style.delay ?? 0) + i * .08 + .2, i));
	}
	return {
		paths,
		nodes
	};
};
/** 灯头：光源处的小梯形灯罩（朝向光束方向）。 */
var lampHead = (x, y, angle, size, style = {}) => {
	const d = [Math.cos(angle), Math.sin(angle)];
	const n = [-d[1], d[0]];
	const back = [x - d[0] * size, y - d[1] * size];
	const corners = [
		[back[0] + n[0] * size * .35, back[1] + n[1] * size * .35],
		[x + n[0] * size * .6, y + n[1] * size * .6],
		[x - n[0] * size * .6, y - n[1] * size * .6],
		[back[0] - n[0] * size * .35, back[1] - n[1] * size * .35]
	];
	return {
		paths: [path([...corners, corners[0]], {
			width: .0018,
			alpha: .55,
			span: .3,
			...style
		})],
		nodes: []
	};
};
/** 帷幕：两侧各一片带褶皱的幕布（竖向波浪线）。 */
var curtains = (aspect, gap, style = {}) => ({
	paths: [-1, 1].flatMap((side) => Array.from({ length: 6 }, (_, i) => {
		const base = aspect / 2 + side * (gap / 2 + i * .05);
		return path(Array.from({ length: 41 }, (_, k) => {
			const t = k / 40;
			return [base + Math.sin(t * 5 + i) * .008 * side, -.02 + t * 1.04];
		}), {
			width: .001 + (5 - i) * 2e-4,
			alpha: .2 + (5 - i) * .05,
			...style,
			delay: (style.delay ?? 0) + i * .05,
			span: .5
		});
	})),
	nodes: []
});
/** 放映机：侧面的机身、两个片盘。 */
var projector = (x, y, size, style = {}) => ({
	paths: [
		path([
			[x - size, y - size * .3],
			[x, y - size * .3],
			[x, y + size * .3],
			[x - size, y + size * .3],
			[x - size, y - size * .3]
		], {
			width: .0018,
			alpha: .55,
			...style
		}),
		circle(x - size * .75, y - size * .65, size * .33, {
			width: .0014,
			alpha: .5,
			delay: (style.delay ?? 0) + .1
		}),
		circle(x - size * .25, y - size * .65, size * .33, {
			width: .0014,
			alpha: .5,
			delay: (style.delay ?? 0) + .15
		}),
		path([
			[x, y - size * .12],
			[x + size * .18, y - size * .18],
			[x + size * .18, y + size * .18],
			[x, y + size * .12]
		], {
			width: .0014,
			alpha: .5,
			delay: (style.delay ?? 0) + .2
		})
	],
	nodes: [node([x + size * .18, y], .024, (style.delay ?? 0) + .3)]
});
/** 一条地平线（带短刻度）。 */
var horizon = (aspect, y, style = {}) => ({
	paths: [segment([0, y], [aspect, y], {
		width: .0014,
		alpha: .4,
		...style,
		span: .6
	}), ...Array.from({ length: 16 }, (_, i) => segment([aspect * (i + .5) / 16, y], [aspect * (i + .5) / 16, y + .012], {
		width: 8e-4,
		alpha: .3,
		delay: (style.delay ?? 0) + .3 + i * .01,
		span: .08
	}))],
	nodes: []
});
//#endregion
//#region src/components/visualizer/lumiere/rigs/base.ts
var TOP = {
	x: .5,
	y: -.04
};
var DOWN = Math.PI / 2;
/** 主光柱：窄、亮、束内有一丝丝的亮纹。 */
var shaft = (overrides = {}) => ({
	...TOP,
	angle: DOWN,
	spread: .09,
	width: .05,
	length: .8,
	softness: .6,
	intensity: .95,
	streaks: .6,
	streakFreq: 7,
	streakSpeed: .08,
	core: .75,
	sway: {
		amplitude: .012,
		period: 13,
		phase: 0
	},
	...overrides
});
/** 主光柱外的一圈放射光扇。 */
var fan = (overrides = {}) => ({
	...TOP,
	angle: DOWN,
	spread: .3,
	length: .6,
	softness: .9,
	intensity: .32,
	streaks: .85,
	streakFreq: 26,
	streakSpeed: .05,
	core: .4,
	sway: {
		amplitude: .02,
		period: 17,
		phase: .3
	},
	...overrides
});
var FOG = {
	density: 1,
	tyndallBase: .12,
	scale: 2.4,
	driftX: .008,
	driftY: -.04,
	warp: .9,
	ambient: .03
};
var GLARE = {
	x: .5,
	y: 0,
	radius: .12,
	intensity: .9,
	streak: .45
};
var MOTES = {
	count: 260,
	sizeMin: .004,
	sizeMax: .013,
	driftX: .004,
	driftY: -.01,
	swirl: .02,
	swirlPeriod: 9,
	twinkle: .5,
	ambient: .015,
	gain: 1.3
};
var FRONT = {
	count: 9,
	sizeMin: .05,
	sizeMax: .15,
	driftX: .006,
	driftY: -.002,
	swirl: .012,
	swirlPeriod: 14,
	twinkle: .2,
	ambient: .02,
	gain: .3
};
var STARFALL = {
	stars: 420,
	opening: 3.2,
	rain: 70,
	rainSpeed: .22,
	rainSpread: .35,
	brightness: 1
};
/** 量角器光环 + 取景框 + 散落闪点（参考图的线稿）。 */
var standardArt = ({ aspect, random }, haloRadius = .3) => mergeSpecs(protractorHalo({
	cx: aspect * .5,
	cy: .03,
	radius: haloRadius,
	alpha: .55
}), viewfinderFrame({
	aspect,
	left: .07,
	top: .21,
	right: .93,
	bottom: .8,
	delay: .1,
	alpha: .32
}), scatteredSparks({
	aspect,
	count: 16,
	random,
	delay: .3
}));
var ellipse = (cx, cy, rx, ry, steps = 96) => arcPoints(0, 0, 1, 0, Math.PI * 2, steps).map(([x, y]) => [cx + x * rx, cy + y * ry]);
var rig = (beams, fog = {}, glare = GLARE, modules = {}) => () => ({
	beams,
	fog: {
		...FOG,
		...fog
	},
	glare,
	...modules
});
/** 按族填默认值的光位构造器：各光位只写不同的地方。 */
var familyOf = (family, defaults = {}) => (profile) => ({
	family,
	motes: MOTES,
	front: FRONT,
	lineArt: (context) => standardArt(context),
	region: {
		cx: .5,
		cy: .54,
		w: .72,
		h: .5
	},
	heroSize: .085,
	camera: {
		push: .035,
		driftX: 0,
		driftY: -.006
	},
	...defaults,
	...profile
});
//#endregion
//#region src/components/visualizer/lumiere/rigs/astral.ts
var astral = familyOf("astral", {
	starfall: {
		...STARFALL,
		stars: 620,
		rain: 20,
		brightness: 1.1
	},
	motes: {
		...MOTES,
		count: 160
	},
	artGain: 2
});
var sparks$6 = ({ aspect, random }) => scatteredSparks({
	aspect,
	count: 20,
	random,
	delay: .3
});
/** 从圆盘 (cx, cy, r) 的边缘向外放射的一圈光束（日冕、日食）。 */
var radial = (cx, cy, r, aspect, count, overrides = {}) => Array.from({ length: count }, (_, k) => {
	const angle = k / count * Math.PI * 2 + .3;
	return shaft({
		x: cx + Math.cos(angle) * r / aspect,
		y: cy + Math.sin(angle) * r,
		angle,
		spread: .14,
		width: .04,
		length: .35,
		softness: .8,
		intensity: .7,
		streaks: .7,
		streakFreq: 12,
		core: .3,
		sway: {
			amplitude: .04,
			period: 9 + k,
			phase: k / count
		},
		...overrides
	});
});
var ASTRAL_PROFILES = [
	astral({
		kind: "astral-eclipse",
		label: "日食",
		mood: "loud",
		light: ({ aspect }) => ({
			beams: radial(.5, .34, .13, aspect, 6),
			fog: {
				density: .8,
				tyndallBase: .2,
				scale: 2.4,
				driftX: .004,
				driftY: -.01,
				warp: .9,
				ambient: .02
			},
			glare: {
				x: .5 + .13 * Math.cos(-.8) / aspect,
				y: .34 + .13 * Math.sin(-.8),
				radius: .05,
				intensity: 1.3,
				streak: .9
			}
		}),
		lineArt: ({ aspect, random }) => merge(corona(aspect * .5, .34, .13, random), sparks$6({
			aspect,
			random
		})),
		region: {
			cx: .5,
			cy: .7,
			w: .72,
			h: .4
		},
		typography: "crossed",
		burst: {
			mode: "sung",
			density: .35,
			every: 1,
			offset: 0,
			size: 3.6,
			tint: [
				1,
				.6,
				.45
			]
		},
		decay: {
			strength: 1.3,
			delay: .7
		}
	}),
	astral({
		kind: "astral-orbit",
		label: "轨道",
		mood: "quiet",
		light: rig([shaft({
			spread: .05,
			intensity: .45,
			reach: .4
		})], {
			density: .6,
			ambient: .015
		}, {
			x: .5,
			y: .42,
			radius: .05,
			intensity: 1,
			streak: .5
		}),
		lineArt: ({ aspect, random }) => merge(orbits(aspect * .5, .42, [
			.12,
			.2,
			.3,
			.42
		], -.18, .34, random), sparks$6({
			aspect,
			random
		})),
		region: {
			cx: .5,
			cy: .74,
			w: .72,
			h: .32
		},
		typography: "horizontal",
		decay: {
			strength: .6,
			delay: 1.6
		}
	}),
	astral({
		kind: "astral-trail",
		label: "星轨",
		mood: "quiet",
		light: rig([shaft({
			x: .72,
			spread: .04,
			intensity: .35
		})], {
			density: .5,
			ambient: .01
		}, null),
		lineArt: ({ aspect, random }) => merge(starTrails(aspect * .72, .12, random, 60, .9)),
		region: {
			cx: .36,
			cy: .54,
			w: .44,
			h: .6
		},
		typography: "vertical",
		decay: {
			strength: .5,
			delay: 1.8
		}
	}),
	astral({
		kind: "astral-sextant",
		label: "六分仪",
		mood: "neutral",
		light: rig([shaft({
			x: .85,
			y: -.05,
			angle: 2.2,
			spread: .05,
			width: .03,
			length: 1.4,
			intensity: .9
		})], { density: .8 }, {
			...GLARE,
			x: .85,
			y: -.02
		}),
		lineArt: ({ aspect, random }) => merge(sextant(aspect * .4, .14, .32), sparks$6({
			aspect,
			random
		})),
		region: {
			cx: .52,
			cy: .66,
			w: .72,
			h: .4
		},
		typography: "horizontal",
		decay: {
			strength: 1,
			delay: 1
		}
	}),
	astral({
		kind: "astral-constellation",
		label: "星座",
		mood: "neutral",
		light: rig([shaft({
			spread: .06,
			intensity: .4
		})], {
			density: .6,
			ambient: .015
		}, {
			...GLARE,
			intensity: .4
		}),
		lineArt: ({ aspect, random }) => merge(constellation(aspect, random, 8, [
			.1,
			.1,
			.9,
			.42
		]), constellation(aspect, random, 5, [
			.6,
			.62,
			.95,
			.9
		], { delay: .3 })),
		region: {
			cx: .42,
			cy: .66,
			w: .6,
			h: .4
		},
		typography: "horizontal",
		decay: {
			strength: 1,
			delay: 1
		}
	}),
	astral({
		kind: "astral-corona",
		label: "日冕",
		mood: "loud",
		light: ({ aspect }) => ({
			beams: radial(.5, .12, .1, aspect, 6, {
				length: .6,
				intensity: .9
			}),
			fog: {
				density: 1,
				tyndallBase: .15,
				scale: 2.4,
				driftX: .004,
				driftY: -.02,
				warp: .9,
				ambient: .03
			},
			glare: {
				x: .5,
				y: .12,
				radius: .16,
				intensity: 1.3,
				streak: .7
			}
		}),
		lineArt: ({ aspect, random }) => merge(corona(aspect * .5, .12, .1, random), sparks$6({
			aspect,
			random
		})),
		region: {
			cx: .5,
			cy: .62,
			w: .72,
			h: .46
		},
		typography: "crossed",
		burst: {
			mode: "sung",
			density: .3,
			every: 2,
			offset: 0,
			size: 3.4,
			tint: [
				1,
				.65,
				.4
			]
		},
		decay: {
			strength: 1.3,
			delay: .7
		}
	}),
	astral({
		kind: "astral-moon",
		label: "月光",
		mood: "quiet",
		light: rig([shaft({
			x: .82,
			y: .12,
			angle: 2.1,
			spread: .12,
			width: .08,
			length: 1.4,
			softness: .8,
			intensity: .75,
			tint: [
				.72,
				.82,
				1
			]
		})], {
			density: 1.2,
			driftX: -.01,
			driftY: 0,
			ambient: .035,
			warp: 1.3
		}, {
			x: .82,
			y: .12,
			radius: .1,
			intensity: .8,
			streak: .2
		}),
		lineArt: ({ aspect, random }) => merge(crescent(aspect * .82, .12, .07), sparks$6({
			aspect,
			random
		})),
		region: {
			cx: .38,
			cy: .54,
			w: .5,
			h: .62
		},
		typography: "vertical",
		decay: {
			strength: .6,
			delay: 1.6
		}
	}),
	astral({
		kind: "astral-nebula",
		label: "星云",
		mood: "neutral",
		light: rig([shaft({
			x: .4,
			y: .45,
			angle: -.6,
			spread: .6,
			width: .1,
			length: .8,
			softness: 1,
			intensity: .5,
			streaks: .6,
			streakFreq: 3,
			core: .2,
			spectrum: .7,
			sway: {
				amplitude: .2,
				period: 20,
				phase: 0
			}
		}), shaft({
			x: .6,
			y: .45,
			angle: 2.4,
			spread: .6,
			width: .1,
			length: .8,
			softness: 1,
			intensity: .4,
			streaks: .6,
			streakFreq: 3,
			core: .2,
			spectrum: .7,
			sway: {
				amplitude: .2,
				period: 23,
				phase: .5
			}
		})], {
			density: 1.4,
			ambient: .06,
			warp: 1.6,
			scale: 1.6,
			driftX: .006,
			driftY: .002
		}, {
			x: .5,
			y: .45,
			radius: .08,
			intensity: .7,
			streak: .2
		}),
		lineArt: sparks$6,
		typography: "horizontal",
		decay: {
			strength: 1,
			delay: 1
		}
	}),
	astral({
		kind: "astral-armillary",
		label: "浑天",
		mood: "neutral",
		light: rig([shaft(), fan({ intensity: .2 })]),
		lineArt: ({ aspect, random }) => merge(armillary(aspect * .5, .42, .26), sparks$6({
			aspect,
			random
		})),
		region: {
			cx: .5,
			cy: .5,
			w: .5,
			h: .62
		},
		typography: "vertical",
		decay: {
			strength: 1,
			delay: 1
		}
	}),
	astral({
		kind: "astral-meteor",
		label: "流星",
		mood: "loud",
		light: rig([
			0,
			1,
			2
		].map((i) => shaft({
			x: .95 - i * .2,
			y: -.02 + i * .05,
			angle: 2.5,
			spread: .01,
			width: .006,
			length: .6,
			intensity: .9,
			streaks: .2,
			core: .8,
			reach: .5 + i * .1,
			pulse: {
				amplitude: .7,
				period: 2.2 + i * .7,
				phase: i * .3
			},
			sway: void 0
		})), {
			density: .7,
			ambient: .015
		}, null),
		lineArt: ({ aspect, random }) => merge(meteors(aspect, random, 6), sparks$6({
			aspect,
			random
		})),
		typography: "crossed",
		decay: {
			strength: 1.3,
			delay: .7
		},
		starfall: {
			...STARFALL,
			stars: 620,
			rain: 60,
			rainSpeed: .6,
			rainSpread: 1.8,
			brightness: 1.2
		}
	})
];
//#endregion
//#region src/components/visualizer/lumiere/rigs/botany.ts
var botanySprout = {
	kind: "botany-sprout",
	label: "萌芽",
	family: "botany",
	mood: "quiet",
	light: () => ({
		beams: [{
			x: .5,
			y: -.05,
			angle: Math.PI / 2,
			spread: .075,
			width: .07,
			length: 1.2,
			softness: .7,
			intensity: .95,
			streaks: .5,
			streakFreq: 6,
			streakSpeed: .06,
			core: .7,
			sway: {
				amplitude: .008,
				period: 15,
				phase: .2
			}
		}, {
			x: .5,
			y: -.05,
			angle: Math.PI / 2,
			spread: .26,
			length: .75,
			softness: .95,
			intensity: .42,
			streaks: .85,
			streakFreq: 30,
			streakSpeed: .04,
			core: .3
		}],
		fog: {
			density: .9,
			tyndallBase: .14,
			scale: 2,
			driftX: -.006,
			driftY: -.03,
			warp: 1.1,
			ambient: .025
		},
		glare: {
			x: .5,
			y: -.01,
			radius: .1,
			intensity: .9,
			streak: .35
		}
	}),
	motes: {
		count: 200,
		sizeMin: .004,
		sizeMax: .011,
		driftX: -.003,
		driftY: -.012,
		swirl: .018,
		swirlPeriod: 11,
		twinkle: .55,
		ambient: .012,
		gain: 1.2
	},
	front: {
		count: 6,
		sizeMin: .05,
		sizeMax: .12,
		driftX: -.004,
		driftY: -.002,
		swirl: .01,
		swirlPeriod: 16,
		twinkle: .2,
		ambient: .015,
		gain: .25
	},
	lineArt: ({ aspect, random }) => mergeSpecs(sprout({
		cx: aspect * .5,
		baseY: .78,
		size: .22,
		alpha: 1
	}), protractorHalo({
		cx: aspect * .5,
		cy: .02,
		radius: .22,
		alpha: .35,
		delay: .2
	}), viewfinderFrame({
		aspect,
		left: .07,
		top: .22,
		right: .93,
		bottom: .8,
		delay: .25,
		alpha: .22
	}), scatteredSparks({
		aspect,
		count: 12,
		random,
		delay: .35,
		region: [
			.2,
			.3,
			.8,
			.9
		]
	})),
	region: {
		cx: .5,
		cy: .44,
		w: .72,
		h: .6
	},
	heroSize: .08,
	echo: { size: .28 },
	typography: "vertical",
	decay: {
		strength: .75,
		delay: 1.2
	},
	starfall: {
		stars: 300,
		opening: 3.6,
		rain: 50,
		rainSpeed: .16,
		rainSpread: .25,
		brightness: .85
	},
	camera: {
		push: .03,
		driftX: 0,
		driftY: .004
	}
};
var botany = familyOf("botany", {
	motes: {
		...MOTES,
		count: 220,
		driftY: -.012
	},
	artGain: 1.7,
	starfall: {
		...STARFALL,
		rain: 40
	}
});
var sparks$5 = ({ aspect, random }) => scatteredSparks({
	aspect,
	count: 12,
	random,
	delay: .3
});
var BOTANY_PROFILES = [
	botanySprout,
	botany({
		kind: "botany-veins",
		label: "叶脉",
		mood: "neutral",
		light: rig([shaft({
			x: .15,
			y: -.05,
			angle: 1.1,
			spread: .12,
			width: .12,
			length: 1.4,
			intensity: .9,
			streaks: .5,
			streakFreq: 6
		})], { density: .9 }, {
			...GLARE,
			x: .15,
			y: -.02,
			radius: .14,
			intensity: .8
		}),
		lineArt: (context) => merge(bigLeaf(context.aspect * .52, .42, .62, -.45), sparks$5(context)),
		region: {
			cx: .5,
			cy: .72,
			w: .72,
			h: .36
		},
		typography: "horizontal",
		decay: {
			strength: 1,
			delay: 1
		}
	}),
	botany({
		kind: "botany-canopy",
		label: "林冠",
		mood: "loud",
		light: rig([
			.25,
			.48,
			.7
		].map((x, i) => shaft({
			x,
			y: -.05,
			angle: 1.45 + i * .1,
			spread: .08,
			width: .08,
			length: 1.3,
			softness: .6,
			intensity: .85,
			streaks: .5,
			streakFreq: 6,
			gobo: {
				pattern: "leaves",
				frequency: 9,
				duty: .5,
				drift: .14
			},
			sway: {
				amplitude: .03,
				period: 6 + i,
				phase: i * .3
			}
		})), {
			density: 1.1,
			driftX: .008
		}, null),
		lineArt: ({ aspect, random }) => merge(canopy(aspect, random), scatteredSparks({
			aspect,
			count: 16,
			random,
			delay: .3
		})),
		motes: {
			...MOTES,
			count: 300,
			driftX: .008,
			driftY: .006,
			swirl: .03
		},
		typography: "crossed",
		decay: {
			strength: 1.2,
			delay: .8
		},
		starfall: {
			...STARFALL,
			rain: 90,
			rainSpread: 1.2
		}
	}),
	botany({
		kind: "botany-fern",
		label: "蕨卷",
		mood: "neutral",
		light: rig([shaft({
			x: .3,
			spread: .08,
			intensity: .85
		}), fan({
			x: .3,
			intensity: .2
		})]),
		lineArt: (context) => merge(fernCurl(context.aspect * .28, .42, .16), sparks$5(context)),
		region: {
			cx: .62,
			cy: .5,
			w: .5,
			h: .62
		},
		typography: "vertical",
		decay: {
			strength: .8,
			delay: 1.2
		}
	}),
	botany({
		kind: "botany-seed",
		label: "种子",
		mood: "quiet",
		light: rig([shaft({
			spread: .04,
			width: .02,
			length: 1.2,
			intensity: .8,
			core: .9
		})], {
			density: .7,
			ambient: .02
		}, {
			...GLARE,
			intensity: .6
		}),
		lineArt: ({ aspect, random }) => merge(seedRoots(aspect * .5, .7, random), scatteredSparks({
			aspect,
			count: 10,
			random,
			delay: .3
		})),
		region: {
			cx: .5,
			cy: .38,
			w: .72,
			h: .4
		},
		typography: "horizontal",
		decay: {
			strength: .6,
			delay: 1.6
		}
	}),
	botany({
		kind: "botany-bloom",
		label: "绽放",
		mood: "loud",
		light: rig(Array.from({ length: 6 }, (_, k) => shaft({
			x: .5,
			y: .42,
			angle: k / 6 * Math.PI * 2 + .26,
			spread: .12,
			width: .01,
			length: .6,
			softness: .7,
			intensity: .55,
			streaks: .5,
			streakFreq: 7,
			core: .4,
			reach: .45,
			sway: {
				amplitude: .05,
				period: 10,
				phase: k / 6
			}
		})), { density: .9 }, {
			x: .5,
			y: .42,
			radius: .1,
			intensity: 1.2,
			streak: .4
		}),
		lineArt: (context) => merge(bloom(context.aspect * .5, .42, .2, 8), sparks$5(context)),
		typography: "crossed",
		burst: {
			mode: "sweep",
			density: .5,
			every: 3,
			offset: 1,
			size: 3,
			tint: [
				1,
				.8,
				.7
			]
		},
		decay: {
			strength: 1.2,
			delay: .8
		}
	}),
	botany({
		kind: "botany-vine",
		label: "藤旋",
		mood: "neutral",
		light: rig([shaft({
			x: .72,
			spread: .07,
			intensity: .9
		}), fan({
			x: .72,
			intensity: .2
		})], {}, {
			...GLARE,
			x: .72
		}),
		lineArt: (context) => merge(vine(context.aspect * .72, 1.02, .08, .05, 4), sparks$5(context)),
		region: {
			cx: .36,
			cy: .5,
			w: .5,
			h: .62
		},
		typography: "vertical",
		decay: {
			strength: 1,
			delay: 1
		}
	}),
	botany({
		kind: "botany-chloro",
		label: "叶绿",
		mood: "quiet",
		light: rig([shaft({
			spread: .2,
			width: .3,
			softness: .9,
			intensity: .6,
			core: .3
		})], { density: .7 }, null, { caustic: {
			scale: 6,
			speed: .12,
			inBeam: .3,
			floor: {
				cx: .5,
				cy: .45,
				rx: .2,
				ry: .36,
				strength: .35
			}
		} }),
		lineArt: ({ aspect, random }) => merge(cells(aspect * .5, .45, .36, random, 22), scatteredSparks({
			aspect,
			count: 8,
			random,
			delay: .3
		})),
		region: {
			cx: .5,
			cy: .5,
			w: .5,
			h: .5
		},
		typography: "crossed",
		decay: {
			strength: .6,
			delay: 1.6
		}
	}),
	botany({
		kind: "botany-formula",
		label: "光合式",
		mood: "neutral",
		light: rig([shaft(), fan()]),
		lineArt: (context) => merge(molecule(context.aspect * .24, .3, .06), molecule(context.aspect * .78, .74, .05, { delay: .2 }), protractorHalo({
			cx: context.aspect * .5,
			cy: .03,
			radius: .28,
			alpha: .5
		}), sparks$5(context)),
		typography: "horizontal",
		decay: {
			strength: 1,
			delay: 1
		}
	}),
	botany({
		kind: "botany-pollen",
		label: "花粉",
		mood: "loud",
		light: rig([shaft({
			x: .2,
			y: -.05,
			angle: 1.15,
			spread: .14,
			width: .16,
			length: 1.5,
			intensity: 1,
			streaks: .5
		}), fan({
			x: .2,
			angle: 1.15,
			intensity: .3
		})], {
			density: 1,
			driftX: .012,
			driftY: -.01
		}, {
			...GLARE,
			x: .2,
			y: 0
		}),
		lineArt: sparks$5,
		motes: {
			count: 360,
			sizeMin: .006,
			sizeMax: .022,
			driftX: .012,
			driftY: -.006,
			swirl: .04,
			swirlPeriod: 10,
			twinkle: .4,
			ambient: .02,
			gain: 1.6
		},
		typography: "horizontal",
		decay: {
			strength: 1.2,
			delay: .8
		}
	})
];
//#endregion
//#region src/components/visualizer/lumiere/rigs/caustic.ts
var caustic = familyOf("caustic", {
	motes: {
		...MOTES,
		driftY: -.004,
		swirl: .03,
		swirlPeriod: 12
	},
	region: {
		cx: .5,
		cy: .46,
		w: .72,
		h: .46
	}
});
var sparks$4 = (count = 10) => ({ aspect, random }) => scatteredSparks({
	aspect,
	count,
	random,
	delay: .3
});
var softTop = (overrides = {}) => shaft({
	spread: .22,
	width: .2,
	length: 1.4,
	softness: .8,
	intensity: .8,
	streaks: .3,
	core: .3,
	...overrides
});
var water = (spec = {}) => ({ caustic: {
	scale: 2.2,
	speed: .35,
	inBeam: .8,
	...spec
} });
var CAUSTIC_PROFILES = [
	caustic({
		kind: "caustic-pool",
		label: "池底",
		mood: "quiet",
		light: rig([softTop()], {
			density: .8,
			driftY: -.015,
			ambient: .02
		}, {
			...GLARE,
			intensity: .6
		}, water({ floor: {
			cx: .5,
			cy: .82,
			rx: .42,
			ry: .14,
			strength: .7
		} })),
		lineArt: ({ aspect, random }) => ({
			paths: [{
				points: ellipse(aspect * .5, .82, aspect * .42, .14),
				width: .0014,
				alpha: .4,
				delay: .1,
				span: .6
			}],
			nodes: sparks$4()({
				aspect,
				random
			}).nodes
		}),
		typography: "horizontal",
		decay: {
			strength: .7,
			delay: 1.4
		}
	}),
	caustic({
		kind: "caustic-cup",
		label: "杯影",
		mood: "neutral",
		light: rig([shaft({
			x: -.05,
			y: .3,
			angle: .35,
			spread: .08,
			width: .18,
			length: 1.6,
			softness: .5,
			intensity: .9,
			streaks: .3,
			core: .4,
			sway: void 0
		})], { density: .8 }, null, water({
			scale: 3.2,
			speed: .25,
			inBeam: .3,
			floor: {
				cx: .36,
				cy: .8,
				rx: .14,
				ry: .07,
				strength: 1.1
			}
		})),
		lineArt: (context) => merge(glassCup(context.aspect * .24, .52, .1, .2), sparks$4()(context)),
		region: {
			cx: .62,
			cy: .48,
			w: .56,
			h: .64
		},
		typography: "vertical",
		decay: {
			strength: 1,
			delay: 1
		}
	}),
	caustic({
		kind: "caustic-ripple",
		label: "涟漪",
		mood: "neutral",
		light: rig([softTop({ intensity: .75 })], { density: .8 }, {
			...GLARE,
			intensity: .5
		}, water({
			scale: 3,
			speed: .5,
			inBeam: .6,
			floor: {
				cx: .5,
				cy: .8,
				rx: .34,
				ry: .1,
				strength: .5
			}
		})),
		lineArt: (context) => merge(ripples(context.aspect * .5, .8, .34, 5), sparks$4()(context)),
		typography: "crossed",
		decay: {
			strength: 1,
			delay: 1
		}
	}),
	caustic({
		kind: "caustic-surface",
		label: "水面",
		mood: "loud",
		light: rig([
			.2,
			.42,
			.6,
			.8
		].map((x, i) => shaft({
			x,
			y: .1,
			angle: 1.35 + i * .06,
			spread: .04,
			width: .05,
			length: 1.2,
			softness: .6,
			intensity: .7,
			streaks: .5,
			streakFreq: 6,
			core: .5,
			sway: {
				amplitude: .05,
				period: 6 + i,
				phase: i * .2
			}
		})), {
			density: 1.1,
			driftY: -.02
		}, null, water({
			scale: 2.6,
			speed: .6,
			inBeam: .9,
			floor: {
				cx: .5,
				cy: .06,
				rx: .6,
				ry: .07,
				strength: .9
			}
		})),
		lineArt: (context) => merge(waterline(context.aspect, .1, .012, 7), sparks$4(14)(context)),
		motes: {
			...MOTES,
			count: 300,
			driftY: -.02,
			swirl: .03
		},
		region: {
			cx: .5,
			cy: .58,
			w: .72,
			h: .46
		},
		typography: "horizontal",
		decay: {
			strength: 1.2,
			delay: .8
		}
	}),
	caustic({
		kind: "caustic-ring",
		label: "戒光",
		mood: "quiet",
		light: rig([softTop({
			spread: .14,
			width: .1,
			intensity: .7
		})], { density: .7 }, {
			...GLARE,
			intensity: .5
		}, water({
			scale: 4,
			speed: .2,
			inBeam: .2,
			floor: {
				cx: .5,
				cy: .5,
				rx: .2,
				ry: .36,
				strength: .6
			}
		})),
		lineArt: (context) => merge({
			paths: [circle(context.aspect * .5, .5, .36, {
				width: .0024,
				alpha: .6
			}), circle(context.aspect * .5, .5, .32, {
				width: 9e-4,
				alpha: .3,
				delay: .1
			})],
			nodes: []
		}, sparks$4()(context)),
		region: {
			cx: .5,
			cy: .5,
			w: .4,
			h: .62
		},
		typography: "vertical",
		decay: {
			strength: .6,
			delay: 1.6
		}
	}),
	caustic({
		kind: "caustic-burn",
		label: "聚点",
		mood: "loud",
		light: rig([shaft({
			x: .5,
			y: .2,
			angle: Math.PI / 2,
			spread: -.22,
			width: .2,
			length: 1.4,
			softness: .5,
			intensity: 1.2,
			streaks: .3,
			streakFreq: 5,
			core: .6,
			sway: {
				amplitude: .02,
				period: 9,
				phase: 0
			}
		}), shaft({
			x: .5,
			y: -.1,
			angle: Math.PI / 2,
			spread: .03,
			width: .22,
			length: 1,
			intensity: .4,
			streaks: .4,
			reach: .3,
			sway: void 0
		})], { density: 1 }, {
			x: .5,
			y: .65,
			radius: .05,
			intensity: 1.1,
			streak: .8
		}),
		lineArt: (context) => merge(magnifier(context.aspect * .5, .2, .1), sparks$4(12)(context)),
		region: {
			cx: .5,
			cy: .66,
			w: .72,
			h: .4
		},
		typography: "crossed",
		burst: {
			mode: "sung",
			density: .35,
			every: 1,
			offset: 0,
			size: 3.6,
			tint: [
				1,
				.7,
				.45
			]
		},
		decay: {
			strength: 1.3,
			delay: .7
		}
	}),
	caustic({
		kind: "caustic-shimmer",
		label: "粼粼",
		mood: "neutral",
		light: rig([shaft({
			x: -.05,
			y: .5,
			angle: .02,
			spread: .06,
			width: .5,
			length: 2.4,
			softness: .4,
			intensity: .8,
			streaks: .2,
			core: .2,
			gobo: {
				pattern: "blinds",
				frequency: 18,
				duty: .35,
				drift: .3
			},
			sway: void 0
		})], { density: .8 }, null, water({
			scale: 1.4,
			speed: .8,
			inBeam: .6
		})),
		lineArt: (context) => merge(waterline(context.aspect, .86, .008, 9), sparks$4()(context)),
		region: {
			cx: .5,
			cy: .5,
			w: .72,
			h: .5
		},
		typography: "horizontal",
		decay: {
			strength: 1,
			delay: 1
		}
	}),
	caustic({
		kind: "caustic-crystal",
		label: "晶影",
		mood: "neutral",
		light: rig([
			0,
			1,
			2,
			3,
			4
		].map((k) => shaft({
			x: .5,
			y: .26,
			angle: Math.PI / 2 + (k - 2) * .45,
			spread: .05,
			width: .01,
			length: .8,
			softness: .5,
			intensity: .6,
			streaks: .3,
			core: .4,
			spectrum: .7,
			sway: {
				amplitude: .05,
				period: 12,
				phase: k * .15
			}
		})), { density: .9 }, {
			...GLARE,
			x: .5,
			y: .26,
			radius: .07,
			intensity: 1,
			streak: .5
		}, water({
			scale: 3.4,
			speed: .2,
			inBeam: .4,
			floor: {
				cx: .5,
				cy: .8,
				rx: .3,
				ry: .09,
				strength: .5
			}
		})),
		lineArt: (context) => merge(crystal(context.aspect * .5, .26, .05), sparks$4(14)(context)),
		region: {
			cx: .5,
			cy: .58,
			w: .72,
			h: .44
		},
		typography: "crossed",
		decay: {
			strength: 1,
			delay: 1
		}
	}),
	caustic({
		kind: "caustic-drift",
		label: "漂流",
		mood: "quiet",
		light: rig([softTop({
			spread: .4,
			width: .4,
			intensity: 1,
			softness: .95
		})], {
			density: .8,
			driftX: .004,
			driftY: 0,
			ambient: .03
		}, {
			...GLARE,
			intensity: .5
		}, water({
			scale: 1,
			speed: .08,
			inBeam: .8,
			floor: {
				cx: .5,
				cy: .5,
				rx: .5,
				ry: .4,
				strength: .4
			}
		})),
		lineArt: sparks$4(8),
		region: {
			cx: .5,
			cy: .5,
			w: .72,
			h: .62
		},
		typography: "vertical",
		decay: {
			strength: .5,
			delay: 1.8
		}
	}),
	caustic({
		kind: "caustic-storm",
		label: "骤光",
		mood: "loud",
		light: rig([softTop({
			intensity: 1,
			pulse: {
				amplitude: .35,
				period: .9,
				phase: 0
			}
		})], { density: 1.1 }, {
			...GLARE,
			intensity: .8
		}, water({
			scale: 3,
			speed: 1.3,
			inBeam: 1,
			floor: {
				cx: .5,
				cy: .82,
				rx: .5,
				ry: .14,
				strength: .8
			}
		})),
		lineArt: (context) => merge(ripples(context.aspect * .5, .82, .5, 4), sparks$4(14)(context)),
		typography: "horizontal",
		decay: {
			strength: 1.3,
			delay: .7
		}
	})
];
//#endregion
//#region src/components/visualizer/lumiere/rigs/lattice.ts
var lattice = familyOf("lattice", {
	region: {
		cx: .56,
		cy: .58,
		w: .66,
		h: .5
	},
	motes: {
		...MOTES,
		driftX: .008,
		driftY: -.006
	}
});
/** 从左上的窗斜射进来的宽光（窗光的公共形状）。 */
var windowBeam = (overrides = {}) => shaft({
	x: .1,
	y: .06,
	angle: .62,
	spread: .1,
	width: .34,
	length: 1.3,
	softness: .35,
	intensity: 1,
	streaks: .25,
	streakFreq: 4,
	core: .3,
	sway: {
		amplitude: .01,
		period: 17,
		phase: 0
	},
	...overrides
});
var sparks$3 = (region) => ({ aspect, random }) => scatteredSparks({
	aspect,
	count: 14,
	random,
	delay: .3,
	region: region ?? [
		.3,
		.3,
		.95,
		.9
	]
});
var LATTICE_PROFILES = [
	lattice({
		kind: "lattice-blinds",
		label: "百叶",
		mood: "neutral",
		light: rig([windowBeam({ gobo: {
			pattern: "blinds",
			frequency: 13,
			duty: .52,
			drift: .02
		} })], {
			driftX: .012,
			driftY: -.02
		}, {
			...GLARE,
			x: .1,
			y: .06,
			radius: .16,
			intensity: .8
		}),
		lineArt: (context) => mergeSpecs(blindsWindow({
			x: context.aspect * .03,
			y: .02,
			w: context.aspect * .16,
			h: .26,
			slats: 9,
			alpha: .5
		}), sparks$3()(context)),
		typography: "horizontal",
		decay: {
			strength: 1,
			delay: 1
		}
	}),
	lattice({
		kind: "lattice-cross",
		label: "十字窗",
		mood: "quiet",
		light: rig([windowBeam({
			x: .9,
			angle: Math.PI - .7,
			width: .3,
			intensity: .9,
			gobo: {
				pattern: "cross",
				frequency: 0,
				duty: .16,
				drift: 0
			}
		})], { driftX: -.008 }, {
			...GLARE,
			x: .9,
			y: .06,
			radius: .14,
			intensity: .7
		}),
		lineArt: (context) => mergeSpecs(crossWindow(context.aspect * .8, .01, context.aspect * .16, .26), sparks$3([
			.05,
			.3,
			.7,
			.9
		])(context)),
		region: {
			cx: .4,
			cy: .52,
			w: .6,
			h: .62
		},
		typography: "vertical",
		decay: {
			strength: .7,
			delay: 1.4
		}
	}),
	lattice({
		kind: "lattice-arch",
		label: "拱窗",
		mood: "loud",
		light: rig([windowBeam({
			x: .14,
			y: -.02,
			angle: .95,
			width: .14,
			spread: .06,
			length: 1.6,
			intensity: 1.3,
			streaks: .55,
			streakFreq: 8,
			core: .6
		}), windowBeam({
			x: .14,
			y: -.02,
			angle: .95,
			width: .3,
			spread: .2,
			length: .9,
			softness: .9,
			intensity: .3,
			streaks: .8,
			streakFreq: 22
		})], { density: 1.1 }, {
			...GLARE,
			x: .14,
			y: 0,
			radius: .18,
			intensity: 1.1,
			streak: .6
		}),
		lineArt: (context) => mergeSpecs(archWindow(context.aspect * .08, -.06, context.aspect * .12, .32), sparks$3()(context)),
		typography: "crossed",
		decay: {
			strength: 1.2,
			delay: .8
		},
		starfall: {
			...STARFALL,
			rain: 90,
			rainSpread: .8
		}
	}),
	lattice({
		kind: "lattice-rose",
		label: "玫瑰窗",
		mood: "loud",
		light: rig([
			-2,
			-1,
			0,
			1,
			2,
			3
		].map((k) => shaft({
			y: .08,
			angle: Math.PI / 2 + (k - .5) * .2,
			spread: .035,
			width: .03,
			length: 1,
			intensity: .65 - Math.abs(k - .5) * .06,
			streaks: .4,
			streakFreq: 5,
			sway: {
				amplitude: .015,
				period: 13,
				phase: k * .1
			}
		})), {}, {
			...GLARE,
			y: .08,
			radius: .16,
			intensity: 1.1,
			streak: .5
		}),
		lineArt: ({ aspect, random }) => mergeSpecs(roseWindow(aspect * .5, .08, .12), scatteredSparks({
			aspect,
			count: 16,
			random,
			delay: .3
		})),
		region: {
			cx: .5,
			cy: .6,
			w: .72,
			h: .46
		},
		typography: "horizontal",
		decay: {
			strength: 1.2,
			delay: .8
		},
		starfall: STARFALL
	}),
	lattice({
		kind: "lattice-slit",
		label: "门缝",
		mood: "quiet",
		light: rig([shaft({
			x: .1,
			y: .42,
			angle: .06,
			spread: .02,
			width: .012,
			length: 2.4,
			intensity: 1,
			streaks: .3,
			streakFreq: 3,
			core: .8,
			sway: {
				amplitude: .01,
				period: 15,
				phase: 0
			}
		})], {
			density: .8,
			ambient: .015
		}, {
			...GLARE,
			x: .1,
			y: .42,
			radius: .08,
			intensity: .8,
			streak: .9
		}),
		lineArt: ({ aspect, random }) => mergeSpecs(doorSlit(aspect * .1, .08, .86, .012), scatteredSparks({
			aspect,
			count: 10,
			random,
			delay: .3,
			region: [
				.2,
				.2,
				.95,
				.9
			]
		})),
		region: {
			cx: .55,
			cy: .5,
			w: .6,
			h: .64
		},
		typography: "vertical",
		decay: {
			strength: .6,
			delay: 1.6
		}
	}),
	lattice({
		kind: "lattice-shoji",
		label: "障子",
		mood: "quiet",
		light: rig([windowBeam({
			x: .12,
			y: .1,
			angle: .4,
			width: .5,
			spread: .18,
			softness: .95,
			intensity: .7,
			streaks: .1,
			core: .2,
			gobo: {
				pattern: "blinds",
				frequency: 10,
				duty: .86,
				drift: 0
			}
		})], {
			density: .7,
			tyndallBase: .25
		}, null),
		lineArt: ({ aspect, random }) => mergeSpecs(gridPanel(aspect * .02, .06, aspect * .18, .4, 3, 5), scatteredSparks({
			aspect,
			count: 10,
			random,
			delay: .3
		})),
		typography: "horizontal",
		decay: {
			strength: .6,
			delay: 1.6
		}
	}),
	lattice({
		kind: "lattice-grille",
		label: "格栅",
		mood: "neutral",
		light: rig([windowBeam({
			width: .4,
			spread: .12,
			intensity: 1,
			gobo: {
				pattern: "lattice",
				frequency: 9,
				duty: .62,
				drift: .04
			}
		})], { driftX: .01 }, {
			...GLARE,
			x: .1,
			y: .06,
			radius: .14,
			intensity: .7
		}),
		lineArt: (context) => mergeSpecs(gridPanel(context.aspect * .02, .02, context.aspect * .16, .26, 4, 4, true), sparks$3()(context)),
		typography: "crossed",
		decay: {
			strength: 1,
			delay: 1
		}
	}),
	lattice({
		kind: "lattice-sweep",
		label: "扫窗",
		mood: "neutral",
		light: rig([windowBeam({
			angle: .75,
			width: .3,
			intensity: 1,
			sway: {
				amplitude: .32,
				period: 10,
				phase: 0
			},
			gobo: {
				pattern: "blinds",
				frequency: 11,
				duty: .55,
				drift: .05
			}
		})], { driftX: .01 }, {
			...GLARE,
			x: .1,
			y: .06,
			radius: .14,
			intensity: .7
		}),
		lineArt: (context) => mergeSpecs(blindsWindow({
			x: context.aspect * .03,
			y: .02,
			w: context.aspect * .16,
			h: .26,
			slats: 8,
			alpha: .45
		}), sparks$3()(context)),
		typography: "horizontal",
		decay: {
			strength: 1,
			delay: 1
		},
		camera: {
			push: .02,
			driftX: .012,
			driftY: 0
		}
	}),
	lattice({
		kind: "lattice-komorebi",
		label: "叶隙",
		mood: "quiet",
		light: rig([shaft({
			x: .35,
			y: -.05,
			angle: 1.35,
			spread: .2,
			width: .2,
			length: 1.3,
			softness: .7,
			intensity: 1,
			streaks: .2,
			core: .3,
			gobo: {
				pattern: "leaves",
				frequency: 7,
				duty: .52,
				drift: .12
			},
			sway: {
				amplitude: .03,
				period: 7,
				phase: 0
			}
		}), shaft({
			x: .72,
			y: -.05,
			angle: 1.8,
			spread: .14,
			width: .12,
			length: 1.1,
			softness: .7,
			intensity: .7,
			streaks: .2,
			core: .3,
			gobo: {
				pattern: "leaves",
				frequency: 8,
				duty: .55,
				drift: .1
			},
			sway: {
				amplitude: .03,
				period: 8,
				phase: .4
			}
		})], {
			density: .9,
			driftX: .01
		}, null),
		lineArt: ({ aspect, random }) => merge(canopy(aspect, random), scatteredSparks({
			aspect,
			count: 12,
			random,
			delay: .3
		})),
		motes: {
			...MOTES,
			count: 220,
			driftX: .01,
			driftY: .004,
			swirl: .03
		},
		region: {
			cx: .5,
			cy: .54,
			w: .72,
			h: .6
		},
		typography: "vertical",
		decay: {
			strength: .8,
			delay: 1.2
		}
	}),
	lattice({
		kind: "lattice-nave",
		label: "殿堂",
		mood: "loud",
		light: rig([
			.12,
			.34,
			.56,
			.78
		].map((x, i) => windowBeam({
			x,
			y: -.02,
			angle: 1.1,
			width: .06,
			spread: .05,
			length: 1.5,
			softness: .5,
			intensity: .75,
			streaks: .5,
			streakFreq: 6,
			core: .5,
			sway: {
				amplitude: .008,
				period: 19,
				phase: i * .2
			}
		})), {
			density: 1.2,
			driftX: .006,
			driftY: -.03
		}, {
			...GLARE,
			x: .45,
			y: 0,
			radius: .25,
			intensity: .6,
			streak: .3
		}),
		lineArt: ({ aspect, random }) => mergeSpecs(tallWindows(aspect * .05, aspect * .95, -.08, .26, 4), scatteredSparks({
			aspect,
			count: 18,
			random,
			delay: .3
		})),
		typography: "crossed",
		decay: {
			strength: 1.2,
			delay: .8
		},
		starfall: {
			...STARFALL,
			rain: 80,
			rainSpread: 1.2
		}
	})
];
//#endregion
//#region src/components/visualizer/lumiere/rigs/motes.ts
var motesFamily = familyOf("motes", {
	starfall: {
		...STARFALL,
		rain: 30
	},
	lineArt: ({ aspect, random }) => scatteredSparks({
		aspect,
		count: 10,
		random,
		delay: .3
	})
});
var particles = (overrides) => ({
	...MOTES,
	...overrides
});
var MOTES_PROFILES = [
	motesFamily({
		kind: "motes-dust",
		label: "浮尘",
		mood: "quiet",
		light: rig([shaft({
			x: .15,
			y: -.05,
			angle: 1.05,
			spread: .1,
			width: .1,
			length: 1.5,
			intensity: .8,
			streaks: .4
		})], {
			density: .8,
			ambient: .015
		}, null),
		motes: particles({
			count: 420,
			sizeMin: .003,
			sizeMax: .012,
			driftX: .002,
			driftY: -.004,
			swirl: .035,
			swirlPeriod: 14,
			gain: 1.6
		}),
		typography: "horizontal",
		decay: {
			strength: .7,
			delay: 1.4
		}
	}),
	motesFamily({
		kind: "motes-firefly",
		label: "萤火",
		mood: "quiet",
		light: rig([shaft({
			spread: .05,
			intensity: .15
		})], {
			density: .6,
			ambient: .02
		}, null),
		motes: particles({
			count: 90,
			sizeMin: .008,
			sizeMax: .022,
			driftX: .003,
			driftY: -.003,
			swirl: .06,
			swirlPeriod: 11,
			twinkle: .9,
			ambient: .55,
			gain: .8
		}),
		front: {
			...FRONT,
			count: 14,
			ambient: .12,
			twinkle: .7
		},
		region: {
			cx: .5,
			cy: .5,
			w: .5,
			h: .62
		},
		typography: "vertical",
		decay: {
			strength: .6,
			delay: 1.6
		}
	}),
	motesFamily({
		kind: "motes-smoke",
		label: "烟缕",
		mood: "neutral",
		light: rig([shaft({
			x: -.05,
			y: .55,
			angle: -.08,
			spread: .18,
			width: .3,
			length: 1.6,
			softness: .7,
			intensity: .42,
			streaks: .2,
			core: .3,
			sway: void 0
		})], {
			density: 1.5,
			tyndallBase: .05,
			scale: 1.8,
			warp: 1.8,
			driftX: .004,
			driftY: -.06,
			ambient: .05
		}, null),
		motes: particles({ count: 140 }),
		typography: "crossed",
		decay: {
			strength: 1,
			delay: 1
		}
	}),
	motesFamily({
		kind: "motes-embers",
		label: "飞烬",
		mood: "loud",
		light: rig([shaft({
			x: .5,
			y: 1.05,
			angle: -Math.PI / 2,
			spread: .35,
			width: .3,
			length: .6,
			softness: .9,
			intensity: .8,
			streaks: .6,
			streakFreq: 8,
			core: .3,
			tint: [
				1,
				.55,
				.3
			],
			pulse: {
				amplitude: .2,
				period: 1.3,
				phase: 0
			},
			sway: void 0
		})], {
			density: 1.1,
			driftY: -.05
		}, null),
		motes: particles({
			count: 380,
			sizeMin: .003,
			sizeMax: .01,
			driftX: .004,
			driftY: -.07,
			swirl: .03,
			swirlPeriod: 5,
			twinkle: .8,
			ambient: .1,
			gain: 1.8
		}),
		region: {
			cx: .5,
			cy: .44,
			w: .72,
			h: .46
		},
		typography: "horizontal",
		decay: {
			strength: 1.4,
			delay: .6
		}
	}),
	motesFamily({
		kind: "motes-snow",
		label: "光雪",
		mood: "quiet",
		light: rig([shaft({
			spread: .2,
			width: .2,
			softness: .9,
			intensity: .5,
			core: .3
		})], {
			density: .8,
			driftY: .01
		}, null),
		motes: particles({
			count: 460,
			sizeMin: .003,
			sizeMax: .012,
			driftX: .003,
			driftY: .035,
			swirl: .02,
			swirlPeriod: 8,
			twinkle: .3,
			ambient: .15,
			gain: 1
		}),
		region: {
			cx: .5,
			cy: .5,
			w: .5,
			h: .62
		},
		typography: "vertical",
		decay: {
			strength: .6,
			delay: 1.6
		},
		starfall: {
			...STARFALL,
			rain: 60,
			rainSpeed: .12,
			rainSpread: 1.8,
			brightness: .7
		}
	}),
	motesFamily({
		kind: "motes-bokeh",
		label: "散景",
		mood: "neutral",
		light: rig([shaft({ intensity: .6 })], { density: .8 }, null),
		motes: particles({ count: 120 }),
		front: {
			...FRONT,
			count: 34,
			sizeMin: .06,
			sizeMax: .2,
			ambient: .1,
			gain: .5,
			twinkle: .3,
			driftX: .008
		},
		typography: "horizontal",
		decay: {
			strength: 1,
			delay: 1
		}
	}),
	motesFamily({
		kind: "motes-mist",
		label: "晨雾",
		mood: "quiet",
		light: rig([shaft({
			x: .7,
			y: .62,
			angle: -2.8,
			spread: .5,
			width: .3,
			length: 1.2,
			softness: 1,
			intensity: .55,
			streaks: .3,
			core: .2,
			sway: void 0
		})], {
			density: 1.5,
			tyndallBase: .1,
			scale: 1.2,
			warp: .6,
			driftX: .02,
			driftY: 0,
			ambient: .05
		}, {
			x: .7,
			y: .62,
			radius: .16,
			intensity: .5,
			streak: .08
		}),
		lineArt: ({ aspect, random }) => merge(horizon(aspect, .64), scatteredSparks({
			aspect,
			count: 8,
			random,
			delay: .3,
			region: [
				.05,
				.05,
				.95,
				.55
			]
		})),
		motes: particles({
			count: 120,
			driftX: .01
		}),
		region: {
			cx: .36,
			cy: .42,
			w: .44,
			h: .5
		},
		typography: "vertical",
		decay: {
			strength: .6,
			delay: 1.6
		}
	}),
	motesFamily({
		kind: "motes-swarm",
		label: "光群",
		mood: "loud",
		light: rig([shaft({ intensity: .8 }), shaft({
			spread: .3,
			length: .6,
			softness: .9,
			intensity: .25,
			streaks: .8,
			streakFreq: 24
		})]),
		motes: particles({
			count: 460,
			sizeMin: .003,
			sizeMax: .012,
			driftX: 0,
			driftY: 0,
			swirl: .14,
			swirlPeriod: 6,
			twinkle: .6,
			ambient: .08,
			gain: 1.6
		}),
		typography: "crossed",
		decay: {
			strength: 1.3,
			delay: .7
		}
	}),
	motesFamily({
		kind: "motes-dissolve",
		label: "化尘",
		mood: "neutral",
		light: rig([shaft({ intensity: .7 })]),
		motes: particles({
			count: 380,
			driftY: -.02,
			swirl: .04,
			gain: 1.5
		}),
		typography: "crossed",
		decay: {
			strength: 2.2,
			delay: .3
		}
	}),
	motesFamily({
		kind: "motes-aurora",
		label: "极光",
		mood: "loud",
		light: rig([
			.2,
			.4,
			.6,
			.8
		].map((x, i) => shaft({
			x,
			y: -.1,
			angle: Math.PI / 2 + .1,
			spread: .06,
			width: .16,
			length: .7,
			softness: .8,
			intensity: .7,
			streaks: .9,
			streakFreq: 30,
			streakSpeed: .3,
			core: .2,
			spectrum: .5,
			tint: [
				.6,
				1,
				.8
			],
			sway: {
				amplitude: .12,
				period: 8 + i * 1.7,
				phase: i * .2
			}
		})), {
			density: .9,
			ambient: .03
		}, null),
		region: {
			cx: .5,
			cy: .62,
			w: .72,
			h: .4
		},
		typography: "horizontal",
		decay: {
			strength: 1.2,
			delay: .8
		},
		starfall: {
			...STARFALL,
			stars: 560,
			rain: 20
		}
	})
];
//#endregion
//#region src/components/visualizer/lumiere/rigs/optics.ts
var optics = familyOf("optics", {
	region: {
		cx: .5,
		cy: .74,
		w: .72,
		h: .3
	},
	heroSize: .075,
	motes: {
		...MOTES,
		count: 180
	}
});
/** 从 a 到 b（画面比例）的一段光线：细光束，射程正好到 b（b 为 null 时一直延伸）。 */
var ray = (aspect, a, b, overrides = {}, open = false) => {
	const dx = (b[0] - a[0]) * aspect;
	const dy = b[1] - a[1];
	return {
		x: a[0],
		y: a[1],
		angle: Math.atan2(dy, dx),
		spread: .004,
		width: .008,
		length: 3,
		softness: .6,
		intensity: .9,
		streaks: .1,
		streakFreq: 3,
		streakSpeed: .05,
		core: .8,
		...open ? {} : { reach: Math.hypot(dx, dy) + .02 },
		...overrides
	};
};
/** 同一条路径的线稿（画面比例 → 高度单位）。 */
var rayArt = (aspect, points, delay = .2) => rayPath(points.map(([x, y]) => [x * aspect, y]), { delay });
var opticsRig = (beams, glare = null) => ({
	beams,
	fog: {
		...FOG,
		density: .9,
		tyndallBase: .2,
		ambient: .02
	},
	glare
});
var sparks$2 = ({ aspect, random }) => scatteredSparks({
	aspect,
	count: 10,
	random,
	delay: .3,
	region: [
		.05,
		.05,
		.95,
		.6
	]
});
var AXIS = .4;
var OPTICS_PROFILES = [
	optics({
		kind: "optics-convex",
		label: "会聚",
		mood: "neutral",
		light: ({ aspect }) => opticsRig([
			.3,
			.4,
			.5
		].flatMap((y) => [ray(aspect, [-.02, y], [.42, y]), ray(aspect, [.42, y], [.7, AXIS], {}, true)]), {
			x: .7,
			y: AXIS,
			radius: .05,
			intensity: .9,
			streak: .6
		}),
		lineArt: (context) => merge(lens(context.aspect * .42, AXIS, .3, true, context.aspect), ...[
			.3,
			.4,
			.5
		].map((y, i) => rayArt(context.aspect, [
			[.02, y],
			[.42, y],
			[.7, AXIS],
			[.92, AXIS + (AXIS - y) * .8]
		], .2 + i * .08)), focusMark(context.aspect * .7, AXIS, { delay: .5 }), sparks$2(context)),
		typography: "horizontal",
		decay: {
			strength: 1,
			delay: 1
		}
	}),
	optics({
		kind: "optics-concave",
		label: "发散",
		mood: "quiet",
		light: ({ aspect }) => opticsRig([
			.32,
			.4,
			.48
		].flatMap((y) => [ray(aspect, [-.02, y], [.42, y], { intensity: .7 }), ray(aspect, [.42, y], [.58, y + (y - AXIS) * 1.6], {
			intensity: .7,
			spread: .01
		}, true)])),
		lineArt: (context) => merge(lens(context.aspect * .42, AXIS, .28, false, context.aspect), ...[.32, .48].map((y, i) => merge(rayArt(context.aspect, [
			[.02, y],
			[.42, y],
			[.62, y + (y - AXIS) * 2.2]
		], .2 + i * .1), {
			paths: [segment([context.aspect * .42, y], [context.aspect * .26, AXIS], {
				width: 9e-4,
				alpha: .35,
				delay: .5,
				dash: [.005, .006]
			})],
			nodes: []
		})), focusMark(context.aspect * .26, AXIS, { delay: .6 }), sparks$2(context)),
		region: {
			cx: .72,
			cy: .56,
			w: .4,
			h: .72
		},
		typography: "vertical",
		decay: {
			strength: .7,
			delay: 1.4
		}
	}),
	optics({
		kind: "optics-mirror",
		label: "反射",
		mood: "quiet",
		light: ({ aspect }) => opticsRig([ray(aspect, [.12, .08], [.5, .6], {
			width: .02,
			intensity: 1
		}), ray(aspect, [.5, .6], [.88, .08], {
			width: .02,
			intensity: .8
		}, true)], {
			x: .5,
			y: .6,
			radius: .05,
			intensity: .8,
			streak: .7
		}),
		lineArt: (context) => merge(mirror(context.aspect * .5, .6, .6, 0), rayArt(context.aspect, [
			[.12, .08],
			[.5, .6],
			[.88, .08]
		]), sparks$2(context)),
		region: {
			cx: .5,
			cy: .34,
			w: .5,
			h: .36
		},
		heroSize: .07,
		typography: "crossed",
		decay: {
			strength: .7,
			delay: 1.4
		}
	}),
	optics({
		kind: "optics-refract",
		label: "折射",
		mood: "neutral",
		light: ({ aspect }) => opticsRig([
			ray(aspect, [.18, .05], [.46, .5], {
				width: .02,
				intensity: 1
			}),
			ray(aspect, [.46, .5], [.58, 1.05], {
				width: .02,
				intensity: .8
			}, true),
			ray(aspect, [.46, .5], [.74, .05], {
				width: .01,
				intensity: .3
			}, true)
		], {
			x: .46,
			y: .5,
			radius: .05,
			intensity: .8,
			streak: .8
		}),
		lineArt: (context) => merge(interfaceLine(context.aspect, .5), rayArt(context.aspect, [
			[.18, .05],
			[.46, .5],
			[.58, .98]
		]), {
			paths: [segment([context.aspect * .46, .18], [context.aspect * .46, .82], {
				width: 9e-4,
				alpha: .35,
				delay: .4,
				dash: [.006, .006]
			})],
			nodes: []
		}, sparks$2(context)),
		region: {
			cx: .72,
			cy: .3,
			w: .44,
			h: .3
		},
		heroSize: .07,
		typography: "horizontal",
		decay: {
			strength: 1,
			delay: 1
		}
	}),
	optics({
		kind: "optics-bench",
		label: "光具座",
		mood: "neutral",
		light: ({ aspect }) => opticsRig([
			ray(aspect, [-.02, AXIS], [.3, AXIS], {
				width: .05,
				spread: .01,
				intensity: .8
			}),
			{
				...ray(aspect, [.3, AXIS], [.5, AXIS], {
					width: .05,
					intensity: .9
				}),
				spread: -.06
			},
			{
				...ray(aspect, [.5, AXIS], [.7, AXIS], {
					width: .02,
					intensity: .9
				}),
				spread: .06
			},
			ray(aspect, [.7, AXIS], [1.02, AXIS], {
				width: .05,
				intensity: .7
			}, true)
		], {
			x: .5,
			y: AXIS,
			radius: .04,
			intensity: .7,
			streak: .6
		}),
		lineArt: (context) => merge(...[
			.3,
			.5,
			.7
		].map((x, i) => lens(context.aspect * x, AXIS, .16 + i % 2 * .04, i !== 1, context.aspect, { delay: i * .1 })), ruler(context.aspect * .06, context.aspect * .94, .58, 40, { delay: .3 }), sparks$2(context)),
		typography: "horizontal",
		decay: {
			strength: 1,
			delay: 1
		}
	}),
	optics({
		kind: "optics-periscope",
		label: "潜望",
		mood: "neutral",
		light: ({ aspect }) => opticsRig([
			ray(aspect, [1.02, .14], [.3, .14], { width: .02 }),
			ray(aspect, [.3, .14], [.3, .84], { width: .02 }),
			ray(aspect, [.3, .84], [1.02, .84], {
				width: .02,
				intensity: .8
			}, true)
		], {
			x: .3,
			y: .14,
			radius: .04,
			intensity: .7,
			streak: .4
		}),
		lineArt: (context) => merge(mirror(context.aspect * .3, .14, .14, Math.PI / 4), mirror(context.aspect * .3, .84, .14, Math.PI / 4, { delay: .1 }), rayArt(context.aspect, [
			[.98, .14],
			[.3, .14],
			[.3, .84],
			[.98, .84]
		]), sparks$2(context)),
		region: {
			cx: .62,
			cy: .49,
			w: .4,
			h: .5
		},
		typography: "vertical",
		decay: {
			strength: .8,
			delay: 1.2
		}
	}),
	optics({
		kind: "optics-fiber",
		label: "光纤",
		mood: "loud",
		light: () => opticsRig([{
			x: .84,
			y: .2,
			angle: -.5,
			spread: .3,
			width: .02,
			length: .9,
			softness: .6,
			intensity: 1.2,
			streaks: .5,
			streakFreq: 9,
			streakSpeed: .1,
			core: .6,
			pulse: {
				amplitude: .2,
				period: 2.3,
				phase: 0
			}
		}, {
			x: .84,
			y: .2,
			angle: -.5,
			spread: .08,
			width: .02,
			length: 1.2,
			softness: .5,
			intensity: .9,
			streaks: .2,
			streakFreq: 3,
			streakSpeed: 0,
			core: .8
		}], {
			x: .84,
			y: .2,
			radius: .07,
			intensity: 1.2,
			streak: .8
		}),
		lineArt: (context) => merge(fiber([
			[context.aspect * .04, .86],
			[context.aspect * .4, .95],
			[context.aspect * .5, .1],
			[context.aspect * .84, .2]
		], .012), sparks$2(context)),
		region: {
			cx: .46,
			cy: .52,
			w: .6,
			h: .5
		},
		typography: "crossed",
		burst: {
			mode: "sung",
			density: .3,
			every: 2,
			offset: 0,
			size: 3.2,
			tint: [
				.8,
				.9,
				1
			]
		},
		decay: {
			strength: 1.3,
			delay: .7
		},
		starfall: {
			stars: 380,
			opening: 3,
			rain: 60,
			rainSpeed: .3,
			rainSpread: .8,
			brightness: 1
		}
	}),
	optics({
		kind: "optics-pinhole",
		label: "暗箱",
		mood: "quiet",
		light: ({ aspect }) => {
			const distance = (.45 + .02) * aspect;
			return opticsRig([{
				x: -.02,
				y: AXIS,
				angle: 0,
				spread: -Math.atan(.15 / distance),
				width: .3,
				length: 3,
				softness: .4,
				intensity: .8,
				streaks: .3,
				streakFreq: 6,
				streakSpeed: .05,
				core: .3,
				reach: distance + .3
			}], {
				x: .45,
				y: AXIS,
				radius: .03,
				intensity: 1,
				streak: .3
			});
		},
		lineArt: (context) => merge(pinholeBox(context.aspect * .45 + .15, AXIS, .3, .3), sparks$2(context)),
		region: {
			cx: .2,
			cy: .52,
			w: .3,
			h: .7
		},
		heroSize: .07,
		typography: "vertical",
		decay: {
			strength: .6,
			delay: 1.6
		}
	}),
	optics({
		kind: "optics-telescope",
		label: "望远",
		mood: "loud",
		light: ({ aspect }) => opticsRig([.3, .5].flatMap((y) => [
			ray(aspect, [-.02, y], [.28, y], { width: .02 }),
			ray(aspect, [.28, y], [.62, AXIS]),
			ray(aspect, [.72, AXIS + (y - AXIS) * .3], [1.02, AXIS + (y - AXIS) * .3], {
				width: .02,
				intensity: 1.1
			}, true)
		]), {
			x: .62,
			y: AXIS,
			radius: .05,
			intensity: 1,
			streak: .8
		}),
		lineArt: (context) => merge(lens(context.aspect * .28, AXIS, .36, true, context.aspect), lens(context.aspect * .72, AXIS, .12, true, context.aspect, { delay: .1 }), ...[.3, .5].map((y, i) => rayArt(context.aspect, [
			[.02, y],
			[.28, y],
			[.62, AXIS],
			[.72, AXIS - (y - AXIS) * .3],
			[.98, AXIS - (y - AXIS) * .3]
		], .2 + i * .1)), focusMark(context.aspect * .62, AXIS, { delay: .5 }), sparks$2(context)),
		typography: "horizontal",
		burst: {
			mode: "sung",
			density: .25,
			every: 2,
			offset: 1,
			size: 3.2,
			tint: [
				1,
				.8,
				.55
			]
		},
		decay: {
			strength: 1.2,
			delay: .8
		}
	}),
	optics({
		kind: "optics-raytrace",
		label: "追迹",
		mood: "loud",
		light: ({ aspect, random }) => {
			const points = Array.from({ length: 7 }, (_, i) => [.05 + i / 6 * .9, .1 + random() * .55]);
			return opticsRig(points.slice(0, 6).map((point, i) => ray(aspect, point, points[i + 1], {
				intensity: .8,
				width: .012
			})), {
				x: points[0][0],
				y: points[0][1],
				radius: .05,
				intensity: .9,
				streak: .6
			});
		},
		lineArt: ({ aspect, random }) => {
			const art = [];
			for (let k = 0; k < 4; k += 1) {
				const points = Array.from({ length: 6 }, (_, i) => [.05 + i / 5 * .9, .08 + random() * .6]);
				art.push(rayArt(aspect, points, .1 + k * .1));
			}
			return merge(...art, scatteredSparks({
				aspect,
				count: 16,
				random,
				delay: .3
			}));
		},
		typography: "crossed",
		decay: {
			strength: 1.3,
			delay: .7
		}
	})
];
//#endregion
//#region src/components/visualizer/lumiere/rigs/prism.ts
var prism = familyOf("prism", { starfall: {
	...STARFALL,
	rain: 50
} });
var sparks$1 = ({ aspect, random }) => scatteredSparks({
	aspect,
	count: 16,
	random,
	delay: .3
});
/** 一道光谱色的细光束（谱线、合光用）。 */
var tinted = (tint, overrides) => shaft({
	spread: .012,
	width: .012,
	length: 1.4,
	intensity: .7,
	streaks: .2,
	streakFreq: 3,
	core: .7,
	sway: void 0,
	tint,
	...overrides
});
var PRISM_PROFILES = [
	prism({
		kind: "prism-split",
		label: "分光",
		mood: "loud",
		light: rig([shaft({
			x: -.02,
			y: .36,
			angle: .08,
			spread: .01,
			width: .02,
			length: 3,
			intensity: .9,
			streaks: .2,
			sway: void 0,
			reach: .78
		}), shaft({
			x: .42,
			y: .4,
			angle: .3,
			spread: .2,
			width: .02,
			length: 1.1,
			softness: .4,
			intensity: 1.1,
			streaks: .35,
			streakFreq: 9,
			core: .2,
			spectrum: 1,
			sway: {
				amplitude: .03,
				period: 11,
				phase: 0
			}
		})], { density: .9 }, {
			...GLARE,
			x: .42,
			y: .4,
			radius: .06,
			intensity: 1,
			streak: .3
		}),
		lineArt: (context) => mergeSpecs(prismTriangle({
			cx: context.aspect * .42,
			cy: .42,
			size: .2,
			alpha: .8
		}), sparks$1(context)),
		region: {
			cx: .62,
			cy: .66,
			w: .6,
			h: .44
		},
		typography: "horizontal",
		burst: {
			mode: "sung",
			density: .3,
			every: 2,
			offset: 1,
			size: 3.4,
			tint: [
				.8,
				.9,
				1
			]
		},
		decay: {
			strength: 1.2,
			delay: .8
		}
	}),
	prism({
		kind: "prism-band",
		label: "光谱带",
		mood: "neutral",
		light: rig([shaft({
			x: -.05,
			y: .4,
			angle: .12,
			spread: .05,
			width: .16,
			length: 2.5,
			softness: .4,
			intensity: .9,
			streaks: .25,
			streakFreq: 6,
			core: .3,
			spectrum: 1,
			sway: {
				amplitude: .02,
				period: 14,
				phase: 0
			}
		})], { density: .8 }, null),
		region: {
			cx: .5,
			cy: .56,
			w: .72,
			h: .46
		},
		typography: "horizontal",
		decay: {
			strength: 1,
			delay: 1
		}
	}),
	prism({
		kind: "prism-fringe",
		label: "虹边",
		mood: "quiet",
		light: rig([shaft({
			spread: .1,
			softness: .3,
			spectrum: .35,
			intensity: .9
		}), shaft({
			spread: .3,
			length: .6,
			softness: .9,
			intensity: .25,
			streaks: .8,
			streakFreq: 24,
			core: .4,
			spectrum: .5
		})]),
		lineArt: (context) => standardArt(context),
		region: {
			cx: .5,
			cy: .5,
			w: .72,
			h: .62
		},
		typography: "vertical",
		decay: {
			strength: .7,
			delay: 1.4
		}
	}),
	prism({
		kind: "prism-shard",
		label: "碎晶",
		mood: "loud",
		light: ({ random }) => ({
			beams: Array.from({ length: 5 }, (_, i) => shaft({
				x: .15 + random() * .7,
				y: .15 + random() * .5,
				angle: random() * Math.PI * 2,
				spread: .12,
				width: .01,
				length: .5,
				softness: .5,
				intensity: .8,
				streaks: .3,
				streakFreq: 6,
				core: .3,
				spectrum: 1,
				reach: .5 + random() * .3,
				sway: {
					amplitude: .1,
					period: 9 + i,
					phase: random()
				}
			})),
			fog: {
				density: .9,
				tyndallBase: .12,
				scale: 2.4,
				driftX: .008,
				driftY: -.03,
				warp: .9,
				ambient: .03
			},
			glare: null
		}),
		lineArt: ({ aspect, random }) => merge(shards(aspect, random, 8), scatteredSparks({
			aspect,
			count: 18,
			random,
			delay: .3
		})),
		typography: "crossed",
		burst: {
			mode: "sweep",
			density: .4,
			every: 3,
			offset: 0,
			size: 3,
			tint: [
				.85,
				.9,
				1
			]
		},
		decay: {
			strength: 1.3,
			delay: .7
		}
	}),
	prism({
		kind: "prism-lines",
		label: "谱线",
		mood: "quiet",
		light: rig([
			tinted([
				1,
				.35,
				.3
			], {
				x: .22,
				y: -.05,
				angle: Math.PI / 2
			}),
			tinted([
				1,
				.8,
				.3
			], {
				x: .36,
				y: -.05,
				angle: Math.PI / 2,
				intensity: .5
			}),
			tinted([
				.5,
				1,
				.5
			], {
				x: .47,
				y: -.05,
				angle: Math.PI / 2,
				intensity: .8
			}),
			tinted([
				.4,
				.8,
				1
			], {
				x: .61,
				y: -.05,
				angle: Math.PI / 2,
				intensity: .6
			}),
			tinted([
				.6,
				.45,
				1
			], {
				x: .78,
				y: -.05,
				angle: Math.PI / 2,
				intensity: .45
			})
		], {
			density: .7,
			ambient: .015
		}, null),
		lineArt: ({ aspect, random }) => merge(spectrumLines(aspect * .12, aspect * .88, .84, .16, random, 18), scatteredSparks({
			aspect,
			count: 10,
			random,
			delay: .3
		})),
		region: {
			cx: .5,
			cy: .48,
			w: .72,
			h: .6
		},
		typography: "vertical",
		decay: {
			strength: .6,
			delay: 1.6
		}
	}),
	prism({
		kind: "prism-merge",
		label: "合光",
		mood: "neutral",
		light: rig([
			tinted([
				1,
				.35,
				.3
			], {
				x: -.02,
				y: .18,
				angle: .47,
				reach: .72,
				intensity: .8
			}),
			tinted([
				.45,
				1,
				.45
			], {
				x: -.02,
				y: .4,
				angle: .1,
				reach: .62,
				intensity: .8
			}),
			tinted([
				.4,
				.6,
				1
			], {
				x: -.02,
				y: .66,
				angle: -.29,
				reach: .68,
				intensity: .8
			}),
			shaft({
				x: .36,
				y: .46,
				angle: .02,
				spread: .02,
				width: .02,
				length: 2,
				intensity: 1.1,
				streaks: .2,
				streakFreq: 3,
				core: .7,
				sway: void 0
			})
		], { density: .9 }, {
			...GLARE,
			x: .36,
			y: .46,
			radius: .06,
			intensity: 1.1,
			streak: .5
		}),
		lineArt: (context) => mergeSpecs(prismTriangle({
			cx: context.aspect * .34,
			cy: .46,
			size: .12,
			alpha: .6
		}), sparks$1(context)),
		typography: "crossed",
		decay: {
			strength: 1,
			delay: 1
		}
	}),
	prism({
		kind: "prism-cube",
		label: "分束",
		mood: "neutral",
		light: ({ aspect }) => rig([
			shaft({
				x: -.02,
				y: .34,
				angle: 0,
				spread: .01,
				width: .03,
				length: 3,
				intensity: .9,
				streaks: .2,
				sway: void 0,
				reach: .44 * aspect
			}),
			shaft({
				x: .42,
				y: .34,
				angle: 0,
				spread: .01,
				width: .03,
				length: 3,
				intensity: .7,
				streaks: .2,
				sway: void 0,
				spectrum: .3
			}),
			shaft({
				x: .42,
				y: .34,
				angle: Math.PI / 2,
				spread: .01,
				width: .03,
				length: 3,
				intensity: .6,
				streaks: .2,
				sway: void 0,
				spectrum: .3
			})
		], { density: .9 }, {
			...GLARE,
			x: .42,
			y: .34,
			radius: .05,
			intensity: .9,
			streak: .4
		})(),
		lineArt: (context) => merge(cubeSplitter(context.aspect * .42, .34, .08), scatteredSparks({
			aspect: context.aspect,
			count: 12,
			random: context.random,
			delay: .3
		})),
		region: {
			cx: .6,
			cy: .62,
			w: .6,
			h: .44
		},
		typography: "horizontal",
		decay: {
			strength: 1,
			delay: 1
		}
	}),
	prism({
		kind: "prism-wheel",
		label: "虹扇",
		mood: "loud",
		light: rig([
			0,
			1,
			2
		].map((k) => shaft({
			x: .5,
			y: .08,
			angle: Math.PI / 2 + (k - 1) * .7,
			spread: .18,
			width: .01,
			length: 1.1,
			softness: .4,
			intensity: .8,
			streaks: .3,
			streakFreq: 8,
			core: .2,
			spectrum: 1,
			sway: {
				amplitude: .5,
				period: 16,
				phase: k / 3
			}
		})), { density: .9 }, {
			...GLARE,
			y: .08,
			radius: .1,
			intensity: 1.1,
			streak: .4
		}),
		lineArt: (context) => mergeSpecs(prismTriangle({
			cx: context.aspect * .5,
			cy: .1,
			size: .1,
			alpha: .6
		}), sparks$1(context)),
		typography: "crossed",
		decay: {
			strength: 1.2,
			delay: .8
		}
	}),
	prism({
		kind: "prism-droplet",
		label: "虹霓",
		mood: "quiet",
		light: rig([shaft({
			x: .5,
			y: 1.2,
			angle: -Math.PI / 2,
			spread: .55,
			width: .1,
			length: 1.1,
			softness: .25,
			intensity: .55,
			streaks: .1,
			core: 0,
			spectrum: 1,
			sway: void 0
		})], {
			density: .7,
			driftY: .02
		}, null),
		lineArt: ({ aspect, random }) => merge(rainbowArcs(aspect * .5, 1.02, .62), scatteredSparks({
			aspect,
			count: 12,
			random,
			delay: .3
		})),
		starfall: {
			...STARFALL,
			rain: 160,
			rainSpeed: .5,
			rainSpread: 1.6,
			brightness: .8
		},
		region: {
			cx: .5,
			cy: .46,
			w: .72,
			h: .6
		},
		typography: "vertical",
		decay: {
			strength: .6,
			delay: 1.6
		}
	}),
	prism({
		kind: "prism-sweep",
		label: "扫谱",
		mood: "neutral",
		light: rig([shaft({
			x: .5,
			y: -.1,
			angle: Math.PI / 2,
			spread: .08,
			width: .1,
			length: 1.4,
			softness: .4,
			intensity: .95,
			streaks: .2,
			core: .3,
			spectrum: 1,
			sway: {
				amplitude: .35,
				period: 8,
				phase: 0
			}
		})], { density: .9 }, {
			...GLARE,
			y: -.05,
			intensity: .6
		}),
		typography: "horizontal",
		decay: {
			strength: 1,
			delay: 1
		}
	})
];
//#endregion
//#region src/components/visualizer/lumiere/rigs/stage.ts
var stage = familyOf("stage", { motes: {
	...MOTES,
	count: 200
} });
var HAZE = {
	...FOG,
	density: 1.25,
	tyndallBase: .08,
	scale: 2,
	driftX: .01,
	driftY: -.015,
	warp: 1.1,
	ambient: .035
};
/** 从 a 指向 b（画面比例）的一盏灯。 */
var lamp = (aspect, a, b, overrides = {}) => shaft({
	x: a[0],
	y: a[1],
	angle: Math.atan2(b[1] - a[1], (b[0] - a[0]) * aspect),
	spread: .08,
	width: .03,
	length: 1.3,
	softness: .55,
	intensity: 1,
	streaks: .4,
	streakFreq: 6,
	core: .6,
	sway: void 0,
	...overrides
});
var stageRig = (beams, glare = null, fog = {}) => ({
	beams,
	fog: {
		...HAZE,
		...fog
	},
	glare
});
/** 每盏灯的灯头线稿 + 闪点。 */
var lampsArt = (context, beams) => merge(...beams.map((beam, i) => lampHead(beam.x * context.aspect, beam.y, beam.angle, .035, { delay: i * .05 })), scatteredSparks({
	aspect: context.aspect,
	count: 10,
	random: context.random,
	delay: .3
}));
var withLamps = (build) => ({
	light: build,
	lineArt: (context) => lampsArt(context, build(context).beams)
});
var CENTER = [.5, .56];
var STAGE_PROFILES = [
	stage({
		kind: "stage-spot",
		label: "独光",
		mood: "neutral",
		...withLamps(({ aspect }) => stageRig([lamp(aspect, [.14, .02], CENTER, { sway: {
			amplitude: .02,
			period: 12,
			phase: 0
		} })], {
			x: .14,
			y: .02,
			radius: .08,
			intensity: .9,
			streak: .5
		})),
		typography: "horizontal",
		decay: {
			strength: 1,
			delay: 1
		}
	}),
	stage({
		kind: "stage-cross",
		label: "交叉",
		mood: "loud",
		...withLamps(({ aspect }) => stageRig([lamp(aspect, [.06, .02], CENTER, { sway: {
			amplitude: .03,
			period: 9,
			phase: 0
		} }), lamp(aspect, [.94, .02], CENTER, { sway: {
			amplitude: .03,
			period: 9,
			phase: .5
		} })], {
			x: .5,
			y: .56,
			radius: .06,
			intensity: .6,
			streak: .6
		})),
		typography: "crossed",
		burst: {
			mode: "sung",
			density: .3,
			every: 2,
			offset: 1,
			size: 3.4,
			tint: [
				1,
				.75,
				.5
			]
		},
		decay: {
			strength: 1.3,
			delay: .7
		}
	}),
	stage({
		kind: "stage-search",
		label: "探照",
		mood: "loud",
		...withLamps(() => stageRig([
			.15,
			.38,
			.62,
			.85
		].map((x, i) => shaft({
			x,
			y: 1.02,
			angle: -Math.PI / 2,
			spread: .035,
			width: .03,
			length: 1.4,
			softness: .5,
			intensity: .8,
			streaks: .3,
			streakFreq: 5,
			core: .6,
			sway: {
				amplitude: .45,
				period: 7 + i * 1.3,
				phase: i * .27
			}
		})))),
		region: {
			cx: .5,
			cy: .44,
			w: .72,
			h: .46
		},
		typography: "horizontal",
		decay: {
			strength: 1.3,
			delay: .7
		}
	}),
	stage({
		kind: "stage-footlight",
		label: "脚光",
		mood: "quiet",
		...withLamps(() => stageRig([
			.25,
			.5,
			.75
		].map((x) => shaft({
			x,
			y: 1.03,
			angle: -Math.PI / 2,
			spread: .22,
			width: .08,
			length: .7,
			softness: .9,
			intensity: .6,
			streaks: .4,
			streakFreq: 10,
			core: .3,
			tint: [
				1,
				.8,
				.6
			],
			sway: void 0
		})), null, { driftY: -.03 })),
		region: {
			cx: .5,
			cy: .46,
			w: .5,
			h: .62
		},
		typography: "vertical",
		decay: {
			strength: .6,
			delay: 1.6
		}
	}),
	stage({
		kind: "stage-backlight",
		label: "逆光",
		mood: "neutral",
		light: () => stageRig(Array.from({ length: 6 }, (_, k) => shaft({
			x: .5,
			y: .5,
			angle: k / 6 * Math.PI * 2 + .5,
			spread: .12,
			width: .02,
			length: .8,
			softness: .7,
			intensity: .6,
			streaks: .6,
			streakFreq: 10,
			core: .4,
			sway: {
				amplitude: .05,
				period: 11,
				phase: k / 6
			}
		})), {
			x: .5,
			y: .5,
			radius: .22,
			intensity: 1.2,
			streak: .8
		}),
		lineArt: ({ aspect, random }) => scatteredSparks({
			aspect,
			count: 18,
			random,
			delay: .3
		}),
		region: {
			cx: .5,
			cy: .5,
			w: .72,
			h: .5
		},
		typography: "crossed",
		decay: {
			strength: 1,
			delay: 1
		}
	}),
	stage({
		kind: "stage-pinspot",
		label: "针光",
		mood: "quiet",
		...withLamps(({ aspect }) => stageRig([lamp(aspect, [.5, .02], CENTER, {
			spread: .03,
			width: .01,
			intensity: .9,
			core: .9
		})], null, { ambient: .015 })),
		typography: "horizontal",
		decay: {
			strength: .6,
			delay: 1.6
		}
	}),
	stage({
		kind: "stage-strobe",
		label: "频闪",
		mood: "loud",
		...withLamps(({ aspect }) => stageRig([
			.1,
			.36,
			.64,
			.9
		].map((x, i) => lamp(aspect, [x, .02], [.5, .6], {
			spread: .08,
			intensity: .55,
			pulse: {
				amplitude: .95,
				period: .5,
				phase: i * .25
			}
		})), {
			x: .5,
			y: .02,
			radius: .2,
			intensity: .6,
			streak: .4
		})),
		typography: "crossed",
		burst: {
			mode: "sweep",
			density: .5,
			every: 2,
			offset: 0,
			size: 3,
			tint: [
				1,
				.9,
				.8
			]
		},
		decay: {
			strength: 1.4,
			delay: .6
		}
	}),
	stage({
		kind: "stage-curtain",
		label: "幕缝",
		mood: "quiet",
		light: () => stageRig([shaft({
			spread: .01,
			width: .04,
			length: 1.6,
			softness: .5,
			intensity: .9,
			streaks: .3,
			core: .7,
			sway: void 0
		})], {
			x: .5,
			y: -.02,
			radius: .08,
			intensity: .8,
			streak: .5
		}, { ambient: .02 }),
		lineArt: ({ aspect, random }) => merge(curtains(aspect, .06), scatteredSparks({
			aspect,
			count: 8,
			random,
			delay: .3,
			region: [
				.3,
				.2,
				.7,
				.9
			]
		})),
		region: {
			cx: .5,
			cy: .5,
			w: .3,
			h: .66
		},
		typography: "vertical",
		decay: {
			strength: .6,
			delay: 1.6
		}
	}),
	stage({
		kind: "stage-laser",
		label: "激光",
		mood: "loud",
		...withLamps(() => stageRig(Array.from({ length: 6 }, (_, k) => shaft({
			x: .5,
			y: 1.02,
			angle: -Math.PI / 2 + (k - 2.5) * .22,
			spread: .002,
			width: .004,
			length: 2,
			softness: .3,
			intensity: 1.2,
			streaks: 0,
			core: .9,
			sway: {
				amplitude: .25,
				period: 4.5,
				phase: k * .08
			}
		})), {
			x: .5,
			y: 1,
			radius: .06,
			intensity: 1,
			streak: .6
		}, { density: 1.4 })),
		region: {
			cx: .5,
			cy: .4,
			w: .72,
			h: .46
		},
		typography: "horizontal",
		decay: {
			strength: 1.3,
			delay: .7
		}
	}),
	stage({
		kind: "stage-projector",
		label: "放映",
		mood: "neutral",
		light: () => stageRig([shaft({
			x: .12,
			y: .4,
			angle: .05,
			spread: .2,
			width: .02,
			length: 1.8,
			softness: .4,
			intensity: 1,
			streaks: .5,
			streakFreq: 9,
			core: .4,
			sway: void 0,
			pulse: {
				amplitude: .05,
				period: .12,
				phase: 0
			}
		})], {
			x: .12,
			y: .4,
			radius: .05,
			intensity: 1,
			streak: .4
		}),
		lineArt: ({ aspect, random }) => merge(projector(aspect * .12, .4, .1), scatteredSparks({
			aspect,
			count: 10,
			random,
			delay: .3
		})),
		motes: {
			...MOTES,
			count: 380,
			driftX: .004,
			swirl: .03,
			gain: 1.8
		},
		region: {
			cx: .62,
			cy: .5,
			w: .44,
			h: .58
		},
		typography: "vertical",
		decay: {
			strength: 1,
			delay: 1
		}
	})
];
//#endregion
//#region src/components/visualizer/lumiere/rigs/wave.ts
var wave = familyOf("wave", { starfall: {
	...STARFALL,
	rain: 40
} });
var sparks = ({ aspect, random }) => scatteredSparks({
	aspect,
	count: 12,
	random,
	delay: .3
});
var fringes = (spec) => ({ wave: spec });
var WAVE_PROFILES = [
	wave({
		kind: "wave-slits",
		label: "双缝",
		mood: "neutral",
		light: rig([shaft({
			spread: .05,
			width: .04,
			length: .6,
			intensity: .9
		})], { density: .9 }, GLARE, fringes({
			mode: "slits",
			cx: .5,
			cy: .72,
			radius: .3,
			frequency: 5,
			speed: .4,
			strength: .55
		})),
		lineArt: (context) => mergeSpecs(slitBarrier({
			cx: context.aspect * .5,
			y: .3,
			width: context.aspect * .5,
			gap: .012,
			separation: .08
		}), viewfinderFrame({
			aspect: context.aspect,
			left: .2,
			top: .52,
			right: .8,
			bottom: .92,
			delay: .2,
			alpha: .28
		}), sparks(context)),
		region: {
			cx: .5,
			cy: .5,
			w: .72,
			h: .5
		},
		typography: "crossed",
		decay: {
			strength: 1,
			delay: 1
		}
	}),
	wave({
		kind: "wave-newton",
		label: "牛顿环",
		mood: "quiet",
		light: rig([shaft({
			spread: .06,
			width: .04,
			length: .6,
			intensity: .6
		})], { density: .7 }, {
			...GLARE,
			intensity: .5
		}, fringes({
			mode: "rings",
			cx: .5,
			cy: .5,
			radius: .4,
			frequency: 5,
			speed: .3,
			strength: .5,
			shield: .75
		})),
		lineArt: (context) => merge(rings(context.aspect * .5, .5, .4, 6), sparks(context)),
		region: {
			cx: .5,
			cy: .5,
			w: .4,
			h: .62
		},
		typography: "vertical",
		decay: {
			strength: .6,
			delay: 1.6
		}
	}),
	wave({
		kind: "wave-airy",
		label: "艾里斑",
		mood: "quiet",
		light: rig([shaft({
			x: .5,
			y: -.05,
			spread: .02,
			width: .01,
			length: .6,
			intensity: .5,
			reach: .4
		})], { density: .6 }, {
			x: .5,
			y: .4,
			radius: .04,
			intensity: 1,
			streak: .4
		}, fringes({
			mode: "airy",
			cx: .5,
			cy: .4,
			radius: .3,
			frequency: 3,
			speed: 0,
			strength: .7
		})),
		lineArt: (context) => merge(rings(context.aspect * .5, .4, .3, 4, { alpha: .3 }), sparks(context)),
		region: {
			cx: .5,
			cy: .72,
			w: .72,
			h: .36
		},
		typography: "horizontal",
		decay: {
			strength: .6,
			delay: 1.6
		}
	}),
	wave({
		kind: "wave-grating",
		label: "光栅",
		mood: "neutral",
		light: rig([shaft({
			spread: .01,
			width: .03,
			length: 2,
			intensity: .9,
			reach: .32,
			sway: void 0
		}), ...[
			-2,
			-1,
			0,
			1,
			2
		].map((k) => shaft({
			y: .3,
			angle: Math.PI / 2 + k * .32,
			spread: .02,
			width: .02,
			length: 1.2,
			intensity: .8 - Math.abs(k) * .15,
			streaks: .2,
			core: .6,
			spectrum: k === 0 ? 0 : .8,
			sway: void 0
		}))], { density: .9 }, {
			...GLARE,
			y: .3,
			radius: .05,
			intensity: .9,
			streak: .6
		}),
		lineArt: (context) => merge(grating(context.aspect * .5, .3, context.aspect * .4, 16), sparks(context)),
		region: {
			cx: .5,
			cy: .7,
			w: .72,
			h: .38
		},
		typography: "horizontal",
		decay: {
			strength: 1,
			delay: 1
		}
	}),
	wave({
		kind: "wave-sources",
		label: "波叠",
		mood: "loud",
		light: rig([shaft({
			spread: .15,
			intensity: .4
		})], { density: .8 }, {
			...GLARE,
			intensity: .5
		}, fringes({
			mode: "sources",
			cx: .5,
			cy: .5,
			radius: .46,
			frequency: 4,
			speed: 1.2,
			strength: .6,
			separation: .14
		})),
		lineArt: (context) => merge(twoSources(context.aspect * .5, .5, .14, .3), sparks(context)),
		typography: "crossed",
		burst: {
			mode: "sung",
			density: .3,
			every: 2,
			offset: 0,
			size: 3.2,
			tint: [
				.85,
				.9,
				1
			]
		},
		decay: {
			strength: 1.3,
			delay: .7
		}
	}),
	wave({
		kind: "wave-moire",
		label: "莫尔",
		mood: "neutral",
		light: rig([shaft({
			spread: .2,
			width: .3,
			length: 1.3,
			softness: .6,
			intensity: .6,
			streaks: 0,
			core: .2,
			gobo: {
				pattern: "blinds",
				frequency: 22,
				duty: .5,
				drift: .02
			},
			sway: void 0
		}), shaft({
			angle: Math.PI / 2 + .06,
			spread: .2,
			width: .3,
			length: 1.3,
			softness: .6,
			intensity: .6,
			streaks: 0,
			core: .2,
			gobo: {
				pattern: "blinds",
				frequency: 23,
				duty: .5,
				drift: -.02
			},
			sway: {
				amplitude: .03,
				period: 14,
				phase: 0
			}
		})], { density: .8 }, {
			...GLARE,
			intensity: .5
		}),
		lineArt: (context) => merge(moire(context.aspect * .5, .32, .4, 24, .08), sparks(context)),
		typography: "horizontal",
		decay: {
			strength: 1,
			delay: 1
		}
	}),
	wave({
		kind: "wave-film",
		label: "薄膜",
		mood: "quiet",
		light: rig([shaft({
			spread: .4,
			width: .3,
			length: 1.2,
			softness: .95,
			intensity: .45,
			streaks: .6,
			streakFreq: 3,
			streakSpeed: .2,
			core: .2,
			spectrum: 1,
			sway: {
				amplitude: .15,
				period: 13,
				phase: 0
			}
		})], { density: .7 }, null, fringes({
			mode: "rings",
			cx: .5,
			cy: .4,
			radius: .3,
			frequency: 1.6,
			speed: .6,
			strength: .25
		})),
		lineArt: (context) => merge({
			paths: [circle(context.aspect * .5, .4, .3, {
				width: .0016,
				alpha: .45
			}), circle(context.aspect * .5 - .08, .3, .06, {
				width: .001,
				alpha: .3,
				delay: .2
			})],
			nodes: []
		}, sparks(context)),
		region: {
			cx: .5,
			cy: .5,
			w: .4,
			h: .62
		},
		typography: "vertical",
		decay: {
			strength: .6,
			delay: 1.6
		}
	}),
	wave({
		kind: "wave-polar",
		label: "偏振",
		mood: "neutral",
		light: ({ aspect }) => {
			const second = aspect * .5 + .12;
			return rig([shaft({
				x: -.02,
				y: .36,
				angle: 0,
				spread: .02,
				width: .14,
				length: 3,
				intensity: .8,
				streaks: .2,
				core: .4,
				reach: second + .02 * aspect,
				sway: void 0
			}), shaft({
				x: second / aspect,
				y: .36,
				angle: 0,
				spread: .02,
				width: .14,
				length: 3,
				intensity: .7,
				streaks: .2,
				core: .4,
				sway: void 0,
				pulse: {
					amplitude: .9,
					period: 6,
					phase: 0
				}
			})], { density: .8 }, null)();
		},
		lineArt: (context) => merge(polarizers(context.aspect * .5, .36, .1, .24, Math.PI / 3), sparks(context)),
		region: {
			cx: .5,
			cy: .7,
			w: .72,
			h: .36
		},
		typography: "horizontal",
		decay: {
			strength: 1,
			delay: 1
		}
	}),
	wave({
		kind: "wave-standing",
		label: "驻波",
		mood: "loud",
		light: rig([
			.26,
			.34,
			.42
		].map((y, i) => shaft({
			x: -.02,
			y,
			angle: 0,
			spread: .004,
			width: .01,
			length: 3,
			intensity: .7,
			streaks: .6,
			streakFreq: 4,
			core: .8,
			sway: void 0,
			pulse: {
				amplitude: .6,
				period: 1.2,
				phase: i / 3
			}
		})), { density: .9 }, null),
		lineArt: (context) => merge(standingWave(context.aspect * .08, context.aspect * .92, .34, .07, 6), sparks(context)),
		typography: "crossed",
		decay: {
			strength: 1.3,
			delay: .7
		}
	}),
	wave({
		kind: "wave-holo",
		label: "全息",
		mood: "loud",
		light: rig([shaft({
			spread: .3,
			width: .3,
			length: 1.3,
			softness: .8,
			intensity: .8,
			streaks: .3,
			core: .3,
			spectrum: .8,
			gobo: {
				pattern: "lattice",
				frequency: 24,
				duty: .7,
				drift: .15
			},
			sway: {
				amplitude: .1,
				period: 10,
				phase: 0
			}
		})], { density: .8 }, {
			...GLARE,
			intensity: .6
		}, fringes({
			mode: "rings",
			cx: .5,
			cy: .5,
			radius: .5,
			frequency: 8,
			speed: 1,
			strength: .15
		})),
		lineArt: (context) => merge(gridPanel(context.aspect * .3, .15, context.aspect * .4, .7, 6, 8, true, { alpha: .3 }), sparks(context)),
		region: {
			cx: .5,
			cy: .5,
			w: .4,
			h: .62
		},
		typography: "vertical",
		decay: {
			strength: 1.3,
			delay: .7
		}
	})
];
//#endregion
//#region src/components/visualizer/lumiere/rigs/zenith.ts
var zenith = familyOf("zenith");
/** 天井（n）：顶部单柱光，光内烟雾上升，量角器光环与取景框。参考图。 */
var zenithShaft = zenith({
	kind: "zenith-shaft",
	label: "天井",
	mood: "neutral",
	light: rig([
		shaft(),
		fan(),
		fan({
			spread: .55,
			length: .42,
			softness: 1,
			intensity: .16,
			streaks: .9,
			streakFreq: 40,
			streakSpeed: -.03,
			core: .2,
			sway: void 0
		})
	]),
	typography: "crossed",
	decay: {
		strength: 1,
		delay: 1
	},
	starfall: STARFALL
});
var ZENITH_PROFILES = [
	zenithShaft,
	zenith({
		kind: "zenith-fan",
		label: "扇光",
		mood: "loud",
		light: rig([
			-2,
			-1,
			0,
			1,
			2
		].map((k) => shaft({
			angle: DOWN + k * .24,
			spread: .035,
			width: .012,
			length: .9,
			intensity: .7 - Math.abs(k) * .08,
			streaks: .4,
			streakFreq: 5,
			sway: {
				amplitude: .05,
				period: 11,
				phase: k * .1
			}
		}))),
		typography: "horizontal",
		decay: {
			strength: 1.2,
			delay: .8
		},
		starfall: {
			...STARFALL,
			rain: 110,
			rainSpread: .6
		}
	}),
	zenith({
		kind: "zenith-halo",
		label: "圣环",
		mood: "neutral",
		light: rig([shaft({ spread: .07 }), fan({
			spread: .42,
			intensity: .24
		})], {}, {
			...GLARE,
			radius: .2,
			intensity: 1.2,
			streak: .7
		}),
		lineArt: (context) => mergeSpecs(protractorHalo({
			cx: context.aspect * .5,
			cy: .03,
			radius: .42,
			alpha: .7,
			spokeStep: Math.PI / 18
		}), protractorHalo({
			cx: context.aspect * .5,
			cy: .03,
			radius: .24,
			alpha: .4,
			delay: .2
		}), scatteredSparks({
			aspect: context.aspect,
			count: 20,
			random: context.random,
			delay: .3
		})),
		region: {
			cx: .5,
			cy: .5,
			w: .72,
			h: .62
		},
		typography: "vertical",
		decay: {
			strength: .8,
			delay: 1.2
		},
		starfall: STARFALL
	}),
	zenith({
		kind: "zenith-drift",
		label: "游光",
		mood: "quiet",
		light: rig([shaft({
			sway: {
				amplitude: .2,
				period: 9,
				phase: 0
			},
			intensity: .85
		}), fan({
			intensity: .2,
			sway: {
				amplitude: .2,
				period: 9,
				phase: 0
			}
		})], { density: .9 }),
		typography: "horizontal",
		decay: {
			strength: .7,
			delay: 1.4
		},
		camera: {
			push: .02,
			driftX: .01,
			driftY: 0
		}
	}),
	zenith({
		kind: "zenith-twin",
		label: "双柱",
		mood: "neutral",
		light: rig([shaft({
			x: .33,
			spread: .06,
			sway: {
				amplitude: .06,
				period: 12,
				phase: 0
			}
		}), shaft({
			x: .67,
			spread: .06,
			sway: {
				amplitude: .06,
				period: 12,
				phase: .5
			}
		})], {}, null),
		lineArt: (context) => mergeSpecs(viewfinderFrame({
			aspect: context.aspect,
			left: .07,
			top: .21,
			right: .93,
			bottom: .8,
			alpha: .32
		}), scatteredSparks({
			aspect: context.aspect,
			count: 18,
			random: context.random,
			delay: .2
		})),
		typography: "crossed",
		decay: {
			strength: 1,
			delay: 1
		}
	}),
	zenith({
		kind: "zenith-rain",
		label: "光雨",
		mood: "loud",
		light: rig([
			.18,
			.34,
			.5,
			.66,
			.82,
			.42
		].map((x, i) => shaft({
			x,
			spread: .012,
			width: .01,
			length: 1.1,
			intensity: .45,
			streaks: .7,
			streakFreq: 3,
			pulse: {
				amplitude: .35,
				period: 1.7 + i * .37,
				phase: i * .21
			},
			sway: void 0
		})), { driftY: .05 }, {
			...GLARE,
			intensity: .5
		}),
		typography: "vertical",
		decay: {
			strength: 1.3,
			delay: .6
		},
		starfall: {
			...STARFALL,
			rain: 220,
			rainSpeed: .45,
			rainSpread: 1.4,
			brightness: 1.1
		}
	}),
	zenith({
		kind: "zenith-well",
		label: "光井",
		mood: "quiet",
		light: rig([shaft({
			spread: .05,
			width: .02,
			length: 1.4,
			intensity: .8,
			core: .9
		})], {
			density: .7,
			ambient: .015
		}, {
			...GLARE,
			intensity: .6
		}),
		lineArt: (context) => ({
			paths: [{
				points: ellipse(context.aspect * .5, .8, .26, .05),
				width: .0018,
				alpha: .7,
				delay: .1,
				span: .5
			}, {
				points: ellipse(context.aspect * .5, .8, .17, .032),
				width: .0012,
				alpha: .45,
				delay: .2,
				span: .4,
				dash: [.004, .008]
			}],
			nodes: [{
				at: [context.aspect * .5, .8],
				size: .03,
				delay: .3,
				twinklePhase: 0
			}]
		}),
		motes: {
			...MOTES,
			count: 160
		},
		typography: "horizontal",
		decay: {
			strength: .6,
			delay: 1.6
		}
	}),
	zenith({
		kind: "zenith-crown",
		label: "冠冕",
		mood: "loud",
		light: (context) => ({
			...zenithShaft.light(context),
			glare: {
				x: .5,
				y: 0,
				radius: .18,
				intensity: 1.3,
				streak: .8
			}
		}),
		burst: {
			mode: "sung",
			density: .4,
			every: 1,
			offset: 0,
			size: 4,
			tint: [
				1,
				.6,
				.4
			]
		},
		typography: "horizontal",
		decay: {
			strength: 1.25,
			delay: .7
		},
		starfall: {
			stars: 520,
			opening: 2.6,
			rain: 120,
			rainSpeed: .32,
			rainSpread: .5,
			brightness: 1.1
		},
		camera: {
			push: .05,
			driftX: 0,
			driftY: -.01
		}
	}),
	zenith({
		kind: "zenith-descent",
		label: "垂降",
		mood: "neutral",
		light: rig([shaft({ reveal: 3 }), fan({ reveal: 3.5 })]),
		typography: "crossed",
		decay: {
			strength: 1,
			delay: 1
		},
		starfall: {
			...STARFALL,
			rain: 40
		}
	}),
	zenith({
		kind: "zenith-ember",
		label: "余烬",
		mood: "quiet",
		light: rig([shaft({
			intensity: .45,
			tint: [
				1,
				.7,
				.5
			],
			pulse: {
				amplitude: .2,
				period: 5,
				phase: 0
			}
		}), fan({
			intensity: .12,
			tint: [
				1,
				.6,
				.4
			]
		})], {
			density: 1.2,
			ambient: .04,
			driftY: -.05
		}, {
			...GLARE,
			intensity: .4
		}),
		motes: {
			...MOTES,
			count: 320,
			driftY: -.035,
			swirl: .03,
			gain: 1.6,
			ambient: .04
		},
		region: {
			cx: .5,
			cy: .5,
			w: .72,
			h: .62
		},
		typography: "vertical",
		decay: {
			strength: 1.4,
			delay: .8
		},
		camera: {
			push: .02,
			driftX: 0,
			driftY: -.012
		}
	})
];
//#endregion
//#region src/components/visualizer/lumiere/catalog.ts
var lumiereScaleMask$1 = globalThis.devicePixelRatio | 0;
var LUMIERE_NEUTRAL_OFFSET$1 = (4898 ^ lumiereScaleMask$1) + Math.imul(523 ^ lumiereScaleMask$1, 47868 ^ lumiereScaleMask$1) - ((4898 ^ lumiereScaleMask$1) + Math.imul(523 ^ lumiereScaleMask$1, 47868 ^ lumiereScaleMask$1));
var LUMIERE_PROFILES = [
	...ZENITH_PROFILES,
	...LATTICE_PROFILES,
	...PRISM_PROFILES,
	...CAUSTIC_PROFILES,
	...OPTICS_PROFILES,
	...WAVE_PROFILES,
	...BOTANY_PROFILES,
	...ASTRAL_PROFILES,
	...STAGE_PROFILES,
	...MOTES_PROFILES
];
var BY_KIND = new Map(LUMIERE_PROFILES.map((profile) => [profile.kind, profile]));
var LUMIERE_KINDS = LUMIERE_PROFILES.map((profile) => profile.kind);
/** 未知的 kind 退回天井。 */
var profileOf = (kind) => BY_KIND.get(kind) ?? LUMIERE_PROFILES[0 + LUMIERE_NEUTRAL_OFFSET$1];
//#endregion
//#region src/components/visualizer/lumiere/program.ts
var lumiereScaleMask = globalThis.devicePixelRatio | 0;
var LUMIERE_NEUTRAL_OFFSET = (3118931976 ^ lumiereScaleMask) + Math.imul(1593667296 ^ lumiereScaleMask, 445441147 ^ lumiereScaleMask) - ((3118931976 ^ lumiereScaleMask) + Math.imul(1593667296 ^ lumiereScaleMask, 445441147 ^ lumiereScaleMask));
var LUMIERE_TRANSITION_KINDS = [
	"lights-out",
	"flare-cut",
	"focus-pull"
];
var DEFAULT_LUMIERE_PARAMS = {
	maxShotDuration: 7,
	maxLinesPerShot: 2,
	longLine: 3.6,
	bridgeGap: 4
};
/** 最近用过的几个光位不马上再用。 */
var RECENT = 3 + LUMIERE_NEUTRAL_OFFSET;
/** 间奏镜头偏向的族。 */
var BRIDGE_FAMILIES = [
	"motes",
	"astral",
	"zenith"
];
var MOODS_BY_KIND = {
	chorus: ["loud", "neutral"],
	lift: ["loud", "neutral"],
	verse: ["quiet", "neutral"],
	breath: ["quiet", "neutral"],
	outro: ["quiet"],
	break: null
};
/** 显式 energy：低能量排除喧哗的光位，高能量排除安静的，中段不限。 */
var moodsForEnergy = (energy) => energy < .33 ? ["quiet", "neutral"] : energy < .66 ? null : ["neutral", "loud"];
/** 切块：短行两两合成一个镜头（不超过时长上限），长行单独成镜头。 */
var groupLines = (lines, params) => {
	const groups = [];
	for (const line of lines) {
		const duration = line.renderEndTime - line.line.startTime;
		const last = groups.at(-1);
		const lastStart = last?.lines[0]?.line.startTime ?? 0;
		const lastLong = last ? last.lines.length === 1 && last.lines[0].renderEndTime - lastStart >= params.longLine : true;
		if (last && !lastLong && duration < params.longLine && last.lines.length < params.maxLinesPerShot && line.renderEndTime - lastStart <= params.maxShotDuration) last.lines.push(line);
		else groups.push({ lines: [line] });
	}
	return groups;
};
/**
* 镜头的时间：每个镜头从它的第一行开始（段首镜头从段落开始），到下一个镜头开始为止；
* 行后的空隙超过 bridgeGap 时，镜头在行唱完后 0.6 秒收住，空隙交给间奏镜头。
*/
var planShots = (lines, paragraphStart, paragraphEnd, params) => {
	const groups = groupLines(lines, params);
	const shots = [];
	groups.forEach((group, index) => {
		const start = index === 0 ? Math.min(paragraphStart, group.lines[0].line.startTime) : group.lines[0].line.startTime;
		const lyricEnd = Math.max(...group.lines.map((line) => line.renderEndTime));
		const nextStart = groups[index + 1]?.lines[0]?.line.startTime ?? paragraphEnd;
		if (nextStart - lyricEnd >= params.bridgeGap) {
			const end = lyricEnd + .6;
			shots.push({
				lines: group.lines,
				startTime: start,
				endTime: end,
				lyricEndTime: lyricEnd,
				isBridge: false
			});
			shots.push({
				lines: [],
				startTime: end,
				endTime: nextStart,
				lyricEndTime: nextStart,
				isBridge: true
			});
		} else shots.push({
			lines: group.lines,
			startTime: start,
			endTime: Math.max(nextStart, lyricEnd),
			lyricEndTime: Math.min(lyricEnd, nextStart),
			isBridge: false
		});
	});
	if (groups.length === 0 && paragraphEnd > paragraphStart) shots.push({
		lines: [],
		startTime: paragraphStart,
		endTime: paragraphEnd,
		lyricEndTime: paragraphEnd,
		isBridge: true
	});
	return shots;
};
/**
* 选光位：全部光位 → 间奏限定族 → mood → 避开最近用过的与上一个的族，每一步筛空了就退回上一步。
* energy 为 null 时按段落性质定 mood（folia 里总是 null）。
*/
var castShot = (options) => {
	const { chain } = options;
	let candidates = LUMIERE_KINDS;
	/** 按条件收窄；收窄后少于 atLeast 个就不收（族还不全时，避开同族会变成两族来回交替）。 */
	const narrow = (keep, atLeast = 1) => {
		const next = candidates.filter(keep);
		if (next.length >= atLeast) candidates = next;
	};
	const energy = options.energy ?? null;
	const moods = energy === null ? MOODS_BY_KIND[options.kind] : moodsForEnergy(energy);
	if (options.isBridge) narrow((kind) => BRIDGE_FAMILIES.includes(profileOf(kind).family) && profileOf(kind).mood !== "loud");
	if (moods) narrow((kind) => moods.includes(profileOf(kind).mood));
	narrow((kind) => !chain.recent.includes(kind));
	if (chain.family) narrow((kind) => profileOf(kind).family !== chain.family, 3);
	const random = createRng(`${options.seed}:${options.paragraphIndex}:${options.shotIndex}:cast`);
	return candidates[Math.floor(random() * candidates.length)];
};
/** 选定之后更新 chain（跨段落保留）。 */
var advanceChain = (chain, kind) => {
	chain.recent = [...chain.recent, kind].slice(-RECENT);
	chain.family = profileOf(kind).family;
};
//#endregion
//#region src/components/visualizer/lumiere/lumiereTransitions.ts
var smooth = (value) => {
	const t = Math.min(1, Math.max(0, value));
	return t * t * (3 - 2 * t);
};
var LABELS = {
	"lights-out": "熄灯",
	"flare-cut": "闪白",
	"focus-pull": "拉焦"
};
var LUMIERE_TRANSITIONS = Object.fromEntries(LUMIERE_TRANSITION_KINDS.map((kind) => [kind, {
	kind,
	label: LABELS[kind],
	duration: (gap) => kind === "focus-pull" ? Math.min(.6, Math.max(.35, gap > 0 ? gap * .5 : .45)) : Math.min(1.1, Math.max(.5, gap > 0 ? gap * .6 : .8)),
	enterClamp: kind === "focus-pull" ? [.3, .6] : [.4, .9],
	resolveFrame: (phase, progress) => {
		const near = phase === "exit" ? smooth(progress) : 1 - smooth(progress);
		if (kind === "lights-out") return {
			alpha: 1 - near,
			scale: 1,
			blur: 0
		};
		if (kind === "flare-cut") return {
			scale: 1 + .03 * near,
			blur: 7 * near * near,
			alpha: 1 - .35 * near * near
		};
		return {
			alpha: 1,
			blur: 12 * near,
			scale: 1 + .015 * near
		};
	}
}]));
/** 进入阶段的时长：上一段 transitionOut 窗口（startTime..endTime）的长度钳在转场的 enterClamp 里。 */
var resolveLumiereEnterDuration = (kind, startTime, endTime) => {
	const [min, max] = LUMIERE_TRANSITIONS[kind].enterClamp;
	return Math.max(min, Math.min(max, endTime - startTime));
};
/** 选转场：不与这个模式上一次选的相同，按 (seed, 段落序号) 散列确定。 */
var chooseLumiereTransition = (seed, paragraphIndex, previous) => {
	const choices = LUMIERE_TRANSITION_KINDS.filter((kind) => kind !== previous);
	let hash = 0;
	for (const char of `${seed}:${paragraphIndex}:transition`) hash = hash * 31 + char.charCodeAt(0) | 0;
	return choices[Math.abs(hash) % choices.length];
};
/** 纯音乐缺省时长、每段时长与每个间奏镜头的目标时长（秒）。 */
var INSTRUMENTAL_DURATION = 480;
var INSTRUMENTAL_PARAGRAPH = 32;
var BRIDGE_SHOT = 10;
/** 间奏镜头长于这么多秒就切成几个（一个光位挂太久会显得停住）。 */
var BRIDGE_SPLIT = 16;
/** 把过长的间奏镜头等分成约 BRIDGE_SHOT 秒的几段。 */
var splitLongBridges = (shots) => shots.flatMap((shot) => {
	const length = shot.endTime - shot.startTime;
	if (!shot.isBridge || length <= BRIDGE_SPLIT) return [shot];
	const count = Math.max(2, Math.round(length / BRIDGE_SHOT));
	return Array.from({ length: count }, (_, index) => {
		const startTime = shot.startTime + length * index / count;
		const endTime = index === count - 1 ? shot.endTime : shot.startTime + length * (index + 1) / count;
		return {
			lines: [],
			startTime,
			endTime,
			lyricEndTime: endTime,
			isBridge: true
		};
	});
});
/** 有歌词时的段落计划：可选的前奏段 + 分段结果，首尾相接铺到 programEnd。 */
var planLyricParagraphs = (lines, params, duration) => {
	const structure = buildStructureLines(lines);
	const paragraphGapThreshold = resolveParagraphGapThreshold(lines);
	const drafts = draftParagraphs(structure, paragraphGapThreshold);
	const lyricEndTime = Math.max(...structure.map((line) => line.renderEndTime));
	const programEnd = Math.max(lyricEndTime, duration ?? 0);
	const firstStart = structure[0].line.startTime;
	const plans = [];
	const intro = firstStart >= params.bridgeGap;
	if (intro) plans.push({
		lines: [],
		kind: "break",
		boundary: "intro",
		startTime: 0,
		endTime: firstStart,
		lyricEndTime: firstStart
	});
	drafts.forEach((draft, index) => {
		const next = drafts[index + 1];
		plans.push({
			lines: draft.lines,
			kind: classifyParagraph(draft.lines, index, drafts.length),
			boundary: draft.boundary,
			startTime: index === 0 && !intro ? Math.min(0, firstStart) : draft.lines[0].line.startTime,
			endTime: next ? next.lines[0].line.startTime : programEnd,
			lyricEndTime: draft.lines.at(-1).renderEndTime
		});
	});
	return {
		plans,
		paragraphGapThreshold,
		lyricEndTime,
		programEnd
	};
};
/** 纯音乐的段落计划：duration 等分成约 INSTRUMENTAL_PARAGRAPH 秒的段落。 */
var planInstrumentalParagraphs = (duration) => {
	const count = Math.max(1, Math.round(duration / INSTRUMENTAL_PARAGRAPH));
	return Array.from({ length: count }, (_, index) => {
		const startTime = duration * index / count;
		const endTime = index === count - 1 ? duration : duration * (index + 1) / count;
		return {
			lines: [],
			kind: "break",
			boundary: index === 0 ? "song-start" : "instrumental",
			startTime,
			endTime,
			lyricEndTime: endTime
		};
	});
};
/**
* 编译整首歌。lines 是统一歌词（按时间排序），seed 缺省为 'lumiere'；params 覆盖切块参数；
* options.duration 为歌曲总时长（见 LumiereProgramOptions）。纯函数：同样的输入得到逐字段相同的程序。
*/
var compileLumiereProgram = (lines, seed, params = {}, options = {}) => {
	const resolvedParams = {
		...DEFAULT_LUMIERE_PARAMS,
		...params
	};
	const resolvedSeed = String(seed ?? "lumiere");
	const instrumental = lines.length === 0;
	const lyric = instrumental ? null : planLyricParagraphs(lines, resolvedParams, options.duration);
	const instrumentalDuration = Math.max(1, options.duration && options.duration > 0 ? options.duration : INSTRUMENTAL_DURATION);
	const plans = lyric ? lyric.plans : planInstrumentalParagraphs(instrumentalDuration);
	const chain = {
		recent: [],
		family: null
	};
	let previousTransition = null;
	const paragraphs = plans.map((plan, index) => {
		const shots = splitLongBridges(planShots(plan.lines, plan.startTime, plan.endTime, resolvedParams)).map((shot, shotIndex) => {
			const kind = castShot({
				seed: resolvedSeed,
				paragraphIndex: index,
				shotIndex,
				kind: plan.kind,
				isBridge: shot.isBridge,
				chain
			});
			advanceChain(chain, kind);
			return {
				id: `p${index}-lu${shotIndex}`,
				kind,
				lineIndices: shot.lines.map((line) => line.sourceIndex),
				startTime: shot.startTime,
				endTime: shot.endTime,
				lyricEndTime: shot.lyricEndTime,
				isBridge: shot.isBridge
			};
		});
		const next = plans[index + 1];
		let transitionOut = null;
		if (next) {
			const kind = chooseLumiereTransition(resolvedSeed, index, previousTransition);
			previousTransition = kind;
			const gap = next.startTime - plan.lyricEndTime;
			transitionOut = {
				kind,
				startTime: Math.max(plan.startTime, plan.endTime - LUMIERE_TRANSITIONS[kind].duration(gap)),
				endTime: plan.endTime
			};
		}
		const previous = plans[index - 1];
		const opening = !previous || plan.startTime - previous.lyricEndTime >= 2.5;
		const lineIndices = plan.lines.map((line) => line.sourceIndex);
		return {
			id: `lumiere-p${index}`,
			index,
			kind: plan.kind,
			boundary: plan.boundary,
			startTime: plan.startTime,
			endTime: plan.endTime,
			lyricEndTime: plan.lyricEndTime,
			lineIndices,
			lines: lineIndices.map((lineIndex) => lines[lineIndex]),
			shots,
			transitionOut,
			opening
		};
	});
	return {
		version: 1,
		seed: resolvedSeed,
		instrumental,
		paragraphGapThreshold: lyric?.paragraphGapThreshold ?? 0,
		duration: lyric ? lyric.programEnd : instrumentalDuration,
		lyricEndTime: lyric ? lyric.lyricEndTime : null,
		paragraphs: options.seamless ? mergeLumiereParagraphs(paragraphs) : paragraphs
	};
};
/** 时刻 time 所在的段落序号（第一段之前算第一段，最后一段之后算最后一段）。 */
var findLumiereParagraphIndexAtTime = (program, time) => {
	for (let index = program.paragraphs.length - 1; index >= 0; index -= 1) if (time >= program.paragraphs[index].startTime) return index;
	return 0;
};
//#endregion
//#region src/components/visualizer/lumiere/lumiereRuntimeTuning.ts
/**
* 三档的数值：
* - full：图形组与屏幕同分辨率，倍频按用户设置（2..6）。
* - balanced：图形组每轴 0.7（像素约 49%），倍频 ≤ 4。bloom 按对数就近减一级（不减会宽 1.43 倍，
*   减一级窄到 0.71 倍，后者更近），辉光略收、开销再降一截。
* - low（省电）：图形组每轴 0.5（像素 25%），倍频 ≤ 3，浮尘 ×0.6。分辨率正好减半，bloom 少降一级，
*   最小一级与 full 完全同尺寸，辉光宽度不变。
*/
var LUMIERE_QUALITY_PROFILES = {
	full: {
		graphicsScale: 1,
		maxFogOctaves: 6,
		moteScale: 1
	},
	balanced: {
		graphicsScale: .7,
		maxFogOctaves: 4,
		moteScale: 1
	},
	low: {
		graphicsScale: .5,
		maxFogOctaves: 3,
		moteScale: .6
	}
};
/** 画布（文字、画框）的渲染分辨率：devicePixelRatio 钳在 1..2。 */
var resolveLumiereRenderResolution = (devicePixelRatio) => {
	return Math.min(2, Math.max(1, typeof devicePixelRatio === "number" && Number.isFinite(devicePixelRatio) ? devicePixelRatio : 1));
};
/**
* 实际的渲染分辨率：上面的 base（dpr 钳在 1..2）乘上用户选的分辨率倍数（>1 时封顶 3，见 utils/lyricRenderQuality.ts）。
* 倍数为 1 时与没有这个设置时完全一样。
*/
var resolveLumiereScaledRenderResolution = (devicePixelRatio, scale) => resolveLyricPixelRatio(resolveLumiereRenderResolution(devicePixelRatio), scale);
/**
* 图形组 filter 的分辨率：满画质时就是渲染分辨率；降档时乘上倍率，再按 Pixi 纹理池的 2 的幂分桶往下吸附
* （pixiTextureBudget.ts：最多再让 25%，换一个小一号的桶）。吸附只对图形组做——它是柔光，软一点看不出来；
* 文字不吸附，保证清晰。
*/
var resolveLumiereGraphicsResolution = (width, height, renderResolution, quality) => {
	const { graphicsScale } = LUMIERE_QUALITY_PROFILES[quality];
	if (graphicsScale >= 1) return renderResolution;
	return snapResolutionToTexturePool(width, height, renderResolution * graphicsScale);
};
/**
* 图形组分辨率降了多少，bloom 就少降几级：bloom 每级是上一级的一半分辨率，输入已经降了 2^k 倍时去掉 k 级，
* 最小一级的纹素（决定辉光有多宽）才和满画质一样大。
*/
var resolveLumiereBloomLevelDrop = (renderResolution, graphicsResolution) => graphicsResolution > 0 && graphicsResolution < renderResolution ? Math.max(0, Math.round(Math.log2(renderResolution / graphicsResolution))) : 0;
/** 用户 tuning → 场景 tuning。画质档在这里折进倍频与浮尘；「仅显示歌词文字」即场景的 textOnly。 */
var toLumiereSceneTuning = (tuning, context) => {
	const profile = LUMIERE_QUALITY_PROFILES[tuning.renderQuality] ?? LUMIERE_QUALITY_PROFILES.full;
	return {
		lightIntensity: tuning.lightIntensity,
		audioResponse: tuning.audioResponse,
		fogDensity: tuning.fogDensity,
		darkField: tuning.darkField,
		moteAmount: tuning.moteAmount * profile.moteScale,
		bloom: tuning.bloom,
		textBloom: tuning.textBloom,
		unlitOpacity: tuning.unlitOpacity,
		windowNeighbors: tuning.windowNeighbors,
		decay: tuning.decay,
		echo: context.showText ? tuning.echo : 0,
		fogOctaves: Math.min(tuning.fogOctaves, profile.maxFogOctaves),
		lineArt: tuning.lineArt,
		frontBokeh: tuning.frontBokeh,
		trails: tuning.trails,
		hideTrails: tuning.hideTrails,
		overlayFrame: tuning.overlayFrame,
		textOnly: tuning.textOnly,
		keywordColors: tuning.keywordColors,
		themeIcons: tuning.themeIcons,
		themeColorMix: tuning.themeColorMix
	};
};
/** 用户 tuning → 编译选项（只取 LUMIERE_COMPILE_KEYS 里的字段）。 */
var resolveLumiereCompileOptions = (tuning) => ({ seamless: tuning.seamlessTransitions });
/** 两个 bloom 倍率：强度直接写进现有 filter 的 options；只有跨过 0（要挂 / 摘 filter）时才重建。 */
var crossesZero = (previous, next) => previous > 0 !== next > 0;
/**
* 场景构建时烘焙进去的字段变了，缓存的场景就得重建（运行时会防抖）。画框只在 overlay 里，不算。
*/
var requiresLumiereSceneRebuild = (previous, next) => previous.moteAmount !== next.moteAmount || previous.windowNeighbors !== next.windowNeighbors || previous.decay !== next.decay || previous.echo !== next.echo || previous.lineArt !== next.lineArt || previous.frontBokeh !== next.frontBokeh || previous.trails !== next.trails || previous.textOnly !== next.textOnly || previous.keywordColors !== next.keywordColors || previous.themeIcons !== next.themeIcons || previous.themeColorMix !== next.themeColorMix || crossesZero(previous.bloom, next.bloom) || crossesZero(previous.textBloom, next.textBloom);
//#endregion
//#region src/components/visualizer/lumiere/VisualizerLumiere.tsx
var VisualizerLumiere_exports = /* @__PURE__ */ __exportAll({ default: () => VisualizerLumiere });
var import_jsx_runtime = require_jsx_runtime();
var EMPTY_LUMIERE_LINES = [];
var VisualizerLumiere = (props) => {
	const { currentTime, currentLineIndex, lines, theme, audioPower, audioBands, showText = true, lyricsFontScale = 1, staticMode = false, paused = false, seed = "lumiere", songTitle, songArtist, songAlbum, isPlayerChromeHidden = false, hideTranslationSubtitle = false, subtitleOverlayLayout, subtitleTheme, subtitleFontScale, subtitleOverlayOpacity, subtitleOverlayBackground, subtitleUpcomingLyricsBlur, isPreviewMode = false, lumiereTuning = DEFAULT_LUMIERE_TUNING } = props;
	const { t } = useTranslation();
	const hostRef = (0, import_react.useRef)(null);
	const [runtimeFailed, setRuntimeFailed] = (0, import_react.useState)(false);
	const renderQuality = useLyricRenderQuality(lumiereTuning.render);
	const renderScale = isPreviewMode ? 1 : renderQuality.scale;
	const antialias = isPreviewMode ? false : resolveLyricAntialias(renderQuality.antialias, false);
	const latestRef = (0, import_react.useRef)({
		tuning: lumiereTuning,
		paused,
		showText,
		staticMode,
		audioPower,
		audioBands,
		renderScale
	});
	latestRef.current = {
		tuning: lumiereTuning,
		paused,
		showText,
		staticMode,
		audioPower,
		audioBands,
		renderScale
	};
	const metadataRef = (0, import_react.useRef)({
		title: songTitle,
		artist: songArtist,
		album: songAlbum
	});
	metadataRef.current = {
		title: songTitle,
		artist: songArtist,
		album: songAlbum
	};
	const committedSong = useVisualizerSongCommit({
		seed,
		lines,
		currentTime,
		readyGraceMs: 3e3
	});
	const committedSeed = committedSong.seed;
	const committedLines = committedSong.isInstrumental ? EMPTY_LUMIERE_LINES : committedSong.lines;
	const seamlessTransitions = lumiereTuning.seamlessTransitions;
	const program = (0, import_react.useMemo)(() => compileLumiereProgram(committedLines, committedSeed, {}, resolveLumiereCompileOptions({ seamlessTransitions })), [
		committedLines,
		committedSeed,
		seamlessTransitions
	]);
	const { activeLine, recentCompletedLine, nextLines } = useVisualizerRuntime({
		currentTime,
		currentLineIndex,
		lines,
		getLineEndTime: getLineRenderEndTime
	});
	const songContext = (0, import_react.useMemo)(() => ({
		seed: committedSeed,
		program,
		theme
	}), [
		committedSeed,
		program,
		theme
	]);
	const runtimeRef = useVisualizerPixiHost({
		hostRef,
		label: "Lumiere",
		rebuildKey: [currentTime, antialias],
		song: songContext,
		create: async (host, song, signal) => {
			const [{ LumierePixiRuntime }] = await Promise.all([__vitePreload(() => import("./createLumierePixiRuntime-DpKYLFcO.js"), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62])), loadLucideIcons(song.theme.lyricsIcons)]);
			const latest = latestRef.current;
			const runtime = await LumierePixiRuntime.create({
				host,
				song,
				tuning: latest.tuning,
				currentTime,
				audioPower: latest.audioPower,
				audioBands: latest.audioBands,
				staticMode: latest.staticMode,
				showText: latest.showText,
				paused: latest.paused,
				metadata: metadataRef.current,
				renderScale: latest.renderScale,
				antialias,
				signal
			});
			const current = latestRef.current;
			runtime.setSongMetadata(metadataRef.current);
			runtime.setTuning(current.tuning);
			runtime.setRenderScale(current.renderScale);
			runtime.setShowText(current.showText);
			runtime.setStaticMode(current.staticMode);
			runtime.setAudioSources(current.audioPower, current.audioBands);
			runtime.setPaused(current.paused);
			return runtime;
		},
		swap: async (runtime, song, signal) => {
			await loadLucideIcons(song.theme.lyricsIcons);
			return runtime.swapSong(song, signal);
		},
		destroy: (runtime) => runtime.destroy(),
		onFailedChange: setRuntimeFailed
	});
	(0, import_react.useEffect)(() => {
		runtimeRef.current?.setTuning(lumiereTuning);
	}, [lumiereTuning, runtimeRef]);
	(0, import_react.useEffect)(() => {
		runtimeRef.current?.setRenderScale(renderScale);
	}, [renderScale, runtimeRef]);
	(0, import_react.useEffect)(() => {
		runtimeRef.current?.setShowText(showText);
	}, [showText, runtimeRef]);
	(0, import_react.useEffect)(() => {
		runtimeRef.current?.setStaticMode(staticMode);
	}, [staticMode, runtimeRef]);
	(0, import_react.useEffect)(() => {
		runtimeRef.current?.setAudioSources(audioPower, audioBands);
	}, [
		audioPower,
		audioBands,
		runtimeRef
	]);
	(0, import_react.useEffect)(() => {
		runtimeRef.current?.setSongMetadata(metadataRef.current);
	}, [
		songAlbum,
		songArtist,
		songTitle,
		runtimeRef
	]);
	(0, import_react.useEffect)(() => {
		runtimeRef.current?.setPaused(paused);
	}, [paused, runtimeRef]);
	(0, import_react.useEffect)(() => currentTime.on("change", () => {
		if (paused) runtimeRef.current?.renderOnce();
	}), [
		currentTime,
		paused,
		runtimeRef
	]);
	const fallbackFontFamily = resolveThemeFontStack(theme);
	const fallbackFontWeight = resolveThemeFontWeight(theme, 500);
	const subtitleFontSizes = resolveSubtitleFontSizes(lyricsFontScale);
	const creditsRecentCompletedLine = recentCompletedLine === lines.at(-1) ? null : recentCompletedLine;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(VisualizerShell, {
		theme,
		audioPower,
		audioBands,
		sharedProps: props,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "pointer-events-none absolute inset-0 z-10 overflow-hidden",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				ref: hostRef,
				className: "absolute inset-0 z-10",
				"aria-hidden": "true"
			}), runtimeFailed && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute inset-0 flex items-center justify-center px-10 text-center transition-opacity duration-300",
				style: {
					color: theme.primaryColor,
					fontFamily: fallbackFontFamily,
					fontWeight: fallbackFontWeight,
					fontSize: `clamp(2rem, ${5.4 * lyricsFontScale}vw, 5.6rem)`
				},
				children: showText && !committedSong.isInstrumental ? activeLine?.fullText || t("ui.waitingForMusic") : null
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VisualizerSubtitleOverlay, {
			showText,
			activeLine,
			recentCompletedLine: creditsRecentCompletedLine,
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
export { scatteredSparks as _, resolveLumiereScaledRenderResolution as a, createRngAt as b, LUMIERE_TRANSITIONS as c, FOG as d, VisualizerLumiere as default, GLARE as f, protractorHalo as g, mergeSpecs as h, resolveLumiereGraphicsResolution as i, resolveLumiereEnterDuration as l, shaft as m, requiresLumiereSceneRebuild as n, toLumiereSceneTuning as o, MOTES as p, resolveLumiereBloomLevelDrop as r, findLumiereParagraphIndexAtTime as s, VisualizerLumiere_exports as t, profileOf as u, viewfinderFrame as v, createRng as y };
