import { r as __toESM } from "./rolldown-runtime-DC62tzP2.js";
import { t as require_react } from "./react-DGJh82ui.js";
import { Mt as require_jsx_runtime, U as motion } from "./urlBackground-DWGA5EF_.js";
import { t as Hourglass } from "./hourglass-C8ZovQKi.js";
import { a as measurePrefixOffsets, n as mixColors, o as rememberBounded, t as colorWithAlpha } from "./colorMix-18bH04yK.js";
import { p as DEFAULT_FUME_TUNING } from "./visualizerModes-4mwLQU-i.js";
import { a as getLineTransitionTiming, i as getLineRenderHints, r as getLineRenderEndTime } from "./renderHints-Pal4_3Wz.js";
import { u as resolveLyricPixelRatio } from "./lyricRenderQuality-DBrYt9RT.js";
import { n as buildWordGraphemeTimings } from "./graphemeTiming-IA4FA-oV.js";
import { a as walkLineRanges, i as prepareWithSegments, n as layoutWithLines, r as measureNaturalWidth } from "./layout-XOiwsFxG.js";
import { F as resolveThemeFontStack, I as resolveThemeFontWeight, O as resolveWordColor, ct as isGlowBlurQuantized, ln as fumeBackgroundConfig, nt as useFirstFrameDrawn, ot as clearCanvasTextGlow, st as fillGlowText, ut as setCanvasTextGlow } from "./stage-qS4oB2L9.js";
import { n as getSubtitleNextLines, t as getRecentCompletedLine } from "./runtime-C_wMBAjk.js";
import { t as VisualizerShell } from "./VisualizerShell-CXvHnHmA.js";
import { t as useLyricRenderQuality } from "./useLyricRenderQuality-vJkqUNRm.js";
import { t as VisualizerSubtitleOverlay } from "./VisualizerSubtitleOverlay-CKs8GCpQ.js";
//#region src/components/visualizer/fume/FumeBackground.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var clamp$1 = (value, min, max) => Math.max(min, Math.min(max, value));
var mix$1 = (from, to, amount) => from + (to - from) * amount;
var hashString$1 = (input) => {
	let hash = 2166136261;
	for (let index = 0; index < input.length; index += 1) {
		hash ^= input.charCodeAt(index);
		hash = Math.imul(hash, 16777619);
	}
	return hash >>> 0;
};
var seeded$1 = (seed) => {
	return hashString$1(seed) % 1e4 / 1e4;
};
var buildShapePath = (context, shape) => {
	context.beginPath();
	if (shape.kind === "ring") {
		const gapStart = shape.ringGapStart ?? -Math.PI * .18;
		const gapSize = clamp$1(shape.ringGapSize ?? Math.PI * .2, .18, Math.PI * .6);
		context.lineCap = "round";
		context.ellipse(0, 0, shape.width * .5, shape.width * .5, 0, gapStart + gapSize, gapStart + Math.PI * 2);
	} else {
		const size = shape.width;
		if (shape.kind === "square") context.rect(-size * .5, -size * .5, size, size);
		else if (shape.kind === "cross") {
			const arm = size * .3;
			context.moveTo(-arm, -size * .5);
			context.lineTo(arm, -size * .5);
			context.lineTo(arm, -arm);
			context.lineTo(size * .5, -arm);
			context.lineTo(size * .5, arm);
			context.lineTo(arm, arm);
			context.lineTo(arm, size * .5);
			context.lineTo(-arm, size * .5);
			context.lineTo(-arm, arm);
			context.lineTo(-size * .5, arm);
			context.lineTo(-size * .5, -arm);
			context.lineTo(-arm, -arm);
			context.closePath();
		} else {
			const outer = size * .5;
			const inner = size * .13;
			context.moveTo(0, -outer);
			context.lineTo(inner, -inner);
			context.lineTo(outer, 0);
			context.lineTo(inner, inner);
			context.lineTo(0, outer);
			context.lineTo(-inner, inner);
			context.lineTo(-outer, 0);
			context.lineTo(-inner, -inner);
			context.closePath();
		}
	}
};
var shapeLineGradients = /* @__PURE__ */ new WeakMap();
var traceShape = (context, shape) => {
	context.save();
	context.translate(shape.x, shape.y);
	context.rotate(shape.rotation);
	buildShapePath(context, shape);
	context.stroke();
	context.restore();
};
var normalizeBounds = (bounds, worldWidth, worldHeight) => ({
	left: clamp$1(Math.min(bounds.left, bounds.right), 0, worldWidth),
	top: clamp$1(Math.min(bounds.top, bounds.bottom), 0, worldHeight),
	right: clamp$1(Math.max(bounds.left, bounds.right), 0, worldWidth),
	bottom: clamp$1(Math.max(bounds.top, bounds.bottom), 0, worldHeight)
});
var choosePaperHaloAnchor = ({ paperBounds, worldWidth, worldHeight, width, height, seedKey }) => {
	if (seeded$1(`${seedKey}:inside-chance`) < .22) return {
		x: clamp$1(mix$1(paperBounds.left + width * .12, paperBounds.right - width * .12, seeded$1(`${seedKey}:inside-x`)), 0, worldWidth),
		y: clamp$1(mix$1(paperBounds.top + height * .12, paperBounds.bottom - height * .12, seeded$1(`${seedKey}:inside-y`)), 0, worldHeight)
	};
	const side = Math.floor(seeded$1(`${seedKey}:side`) * 4) % 4;
	const overflowX = width * mix$1(.16, .24, seeded$1(`${seedKey}:overflow-x`));
	const overflowY = height * mix$1(.16, .24, seeded$1(`${seedKey}:overflow-y`));
	const spanJitterX = width * mix$1(-.18, .18, seeded$1(`${seedKey}:span-jitter-x`));
	const spanJitterY = height * mix$1(-.18, .18, seeded$1(`${seedKey}:span-jitter-y`));
	if (side === 0) return {
		x: clamp$1(paperBounds.left - overflowX, 0, worldWidth),
		y: clamp$1(mix$1(paperBounds.top - height * .12, paperBounds.bottom + height * .12, seeded$1(`${seedKey}:y`)) + spanJitterY, 0, worldHeight)
	};
	if (side === 1) return {
		x: clamp$1(paperBounds.right + overflowX, 0, worldWidth),
		y: clamp$1(mix$1(paperBounds.top - height * .12, paperBounds.bottom + height * .12, seeded$1(`${seedKey}:y`)) + spanJitterY, 0, worldHeight)
	};
	if (side === 2) return {
		x: clamp$1(mix$1(paperBounds.left - width * .12, paperBounds.right + width * .12, seeded$1(`${seedKey}:x`)) + spanJitterX, 0, worldWidth),
		y: clamp$1(paperBounds.top - overflowY, 0, worldHeight)
	};
	return {
		x: clamp$1(mix$1(paperBounds.left - width * .12, paperBounds.right + width * .12, seeded$1(`${seedKey}:x`)) + spanJitterX, 0, worldWidth),
		y: clamp$1(paperBounds.bottom + overflowY, 0, worldHeight)
	};
};
var buildFumeBackgroundScene = ({ viewport, world, paperBounds, seed }) => {
	if (viewport.width <= 0 || viewport.height <= 0 || world.width <= 0 || world.height <= 0) return {
		width: Math.max(world.width, viewport.width, 1),
		height: Math.max(world.height, viewport.height, 1),
		shapes: []
	};
	const worldWidth = Math.max(world.width, viewport.width * 1.2);
	const worldHeight = Math.max(world.height, viewport.height * 1.2);
	const baseUnit = clamp$1(Math.min(viewport.width, viewport.height) * .72, 320, 760);
	const defaultPaperBounds = {
		left: worldWidth * .24,
		top: worldHeight * .18,
		right: worldWidth * .76,
		bottom: worldHeight * .82
	};
	const resolvedPaperBounds = normalizeBounds(paperBounds ?? defaultPaperBounds, worldWidth, worldHeight);
	const shapeKinds = [
		"ring",
		"square",
		"cross",
		"ring",
		"square",
		"cross"
	];
	const shapeCount = worldWidth > worldHeight ? 8 : 7;
	const sparkBands = [
		"treble",
		"vocal",
		"mid",
		"treble",
		"lowMid"
	];
	const sparkCount = worldWidth > worldHeight ? 12 : 9;
	const sparkAreaLeft = worldWidth * .2;
	const sparkAreaRight = worldWidth * .8;
	const sparkAreaTop = worldHeight * .18;
	const sparkAreaBottom = worldHeight * .82;
	const sparkAreaWidth = sparkAreaRight - sparkAreaLeft;
	const sparkAreaHeight = sparkAreaBottom - sparkAreaTop;
	const sparkColumns = Math.ceil(Math.sqrt(sparkCount * (worldWidth / Math.max(worldHeight, 1))));
	const sparkRows = Math.ceil(sparkCount / sparkColumns);
	const sparkCellWidth = sparkAreaWidth / sparkColumns;
	const sparkCellHeight = sparkAreaHeight / sparkRows;
	const baseShapes = Array.from({ length: shapeCount }).map((_, index) => {
		const localSeed = `${seed ?? "fume"}:${worldWidth}:${worldHeight}:${index}`;
		const kind = shapeKinds[index % shapeKinds.length];
		const width = baseUnit * mix$1(.82, 1.36, seeded$1(`${localSeed}:size`));
		const height = width;
		const anchor = choosePaperHaloAnchor({
			paperBounds: resolvedPaperBounds,
			worldWidth,
			worldHeight,
			width,
			height,
			seedKey: localSeed
		});
		return {
			id: `fume-bg-${index}`,
			kind,
			x: anchor.x,
			y: anchor.y,
			width,
			height,
			rotation: mix$1(-Math.PI * .2, Math.PI * .2, seeded$1(`${localSeed}:rotation`)),
			rotationSpeed: mix$1(-.045, .045, seeded$1(`${localSeed}:rotation-speed`)),
			strokeWidth: mix$1(.25, 2.1, seeded$1(`${localSeed}:stroke-width`)),
			opacity: mix$1(.01, .16, seeded$1(`${localSeed}:opacity`)),
			color: seeded$1(`${localSeed}:color`) > .5 ? "accent" : "secondary",
			depth: seeded$1(`${localSeed}:depth`),
			ringGapStart: kind === "ring" ? mix$1(-Math.PI, Math.PI, seeded$1(`${localSeed}:gap-start`)) : void 0,
			ringGapSize: kind === "ring" ? mix$1(Math.PI * .12, Math.PI * .24, seeded$1(`${localSeed}:gap-size`)) : void 0
		};
	});
	const sparkShapes = Array.from({ length: sparkCount }).map((_, index) => {
		const localSeed = `${seed ?? "fume"}:${worldWidth}:${worldHeight}:spark:${index}`;
		const width = baseUnit * mix$1(.1, .24, seeded$1(`${localSeed}:size`));
		const column = index % sparkColumns;
		const row = Math.floor(index / sparkColumns);
		const jitterX = mix$1(-.32, .32, seeded$1(`${localSeed}:jitter-x`)) * sparkCellWidth;
		const jitterY = mix$1(-.32, .32, seeded$1(`${localSeed}:jitter-y`)) * sparkCellHeight;
		const x = clamp$1(sparkAreaLeft + (column + .5) * sparkCellWidth + jitterX, sparkAreaLeft, sparkAreaRight);
		const y = clamp$1(sparkAreaTop + (row + .5) * sparkCellHeight + jitterY, sparkAreaTop, sparkAreaBottom);
		return {
			id: `fume-spark-${index}`,
			kind: "spark",
			x,
			y,
			width,
			height: width,
			rotation: mix$1(-Math.PI, Math.PI, seeded$1(`${localSeed}:rotation`)),
			rotationSpeed: mix$1(-.18, .18, seeded$1(`${localSeed}:rotation-speed`)),
			strokeWidth: mix$1(.75, 1.7, seeded$1(`${localSeed}:stroke-width`)),
			opacity: mix$1(.08, .22, seeded$1(`${localSeed}:opacity`)),
			color: seeded$1(`${localSeed}:color`) > .5 ? "accent" : "secondary",
			depth: seeded$1(`${localSeed}:depth`),
			audioBand: sparkBands[index % sparkBands.length]
		};
	});
	return {
		width: worldWidth,
		height: worldHeight,
		shapes: [...baseShapes, ...sparkShapes].sort((left, right) => left.depth - right.depth)
	};
};
var lineGradients = /* @__PURE__ */ new WeakMap();
var LINE_GRADIENT_LIMIT = 256;
var drawFumeBackground = ({ context, scene, theme, time = 0, audioLevels, parallax, objectOpacityMultiplier = 1 }) => {
	const resolvedObjectOpacityMultiplier = clamp$1(objectOpacityMultiplier, 0, 2);
	let gradients = lineGradients.get(context);
	if (!gradients) {
		gradients = /* @__PURE__ */ new Map();
		lineGradients.set(context, gradients);
	}
	const createLineGradient = (shape, opacity) => {
		const key = `${shape.width}|${shape.height}|${opacity}|${theme.secondaryColor}|${theme.accentColor}`;
		const cached = gradients.get(key);
		if (cached) return cached;
		const gradient = context.createLinearGradient(-shape.width * .55, -shape.height * .28, shape.width * .55, shape.height * .28);
		gradient.addColorStop(0, colorWithAlpha(theme.secondaryColor, opacity * .18));
		gradient.addColorStop(.28, colorWithAlpha(mixColors(theme.secondaryColor, theme.accentColor, .24), opacity * .58));
		gradient.addColorStop(.54, colorWithAlpha(mixColors(theme.secondaryColor, theme.accentColor, .62), opacity * .92));
		gradient.addColorStop(1, colorWithAlpha(theme.accentColor, opacity * .7));
		return rememberBounded(gradients, key, gradient, LINE_GRADIENT_LIMIT);
	};
	const lineGradientsOf = (sceneShape, shape, opacity) => {
		const kept = shapeLineGradients.get(sceneShape);
		if (kept && kept.context === context && kept.secondaryColor === theme.secondaryColor && kept.accentColor === theme.accentColor && kept.opacity === opacity && kept.width === shape.width && kept.height === shape.height) return kept;
		const made = {
			context,
			secondaryColor: theme.secondaryColor,
			accentColor: theme.accentColor,
			opacity,
			width: shape.width,
			height: shape.height,
			base: createLineGradient(shape, opacity * .56),
			top: createLineGradient(shape, opacity)
		};
		shapeLineGradients.set(sceneShape, made);
		return made;
	};
	/** `sceneShape` is the scene's own object (the gradients are kept under it); `shape` is it as drawn this frame. */
	const drawGradientGeometry = (sceneShape, shape, opacity) => {
		const baseWidth = Math.max(shape.strokeWidth * .28, .14);
		const topWidth = Math.max(shape.strokeWidth * .92, .78);
		const gradients = lineGradientsOf(sceneShape, shape, opacity);
		buildShapePath(context, shape);
		context.strokeStyle = gradients.base;
		context.lineWidth = baseWidth;
		context.shadowBlur = 0;
		context.shadowColor = "transparent";
		context.stroke();
		context.strokeStyle = gradients.top;
		context.lineWidth = topWidth;
		context.shadowBlur = 0;
		context.shadowColor = "transparent";
		context.stroke();
	};
	for (const shape of scene.shapes) {
		const bandValue = shape.audioBand ? audioLevels?.[shape.audioBand] : void 0;
		const audioScale = bandValue === void 0 ? 1 : mix$1(.95, 1.45, clamp$1((bandValue - 10) / 190, 0, 1));
		const audioOpacityBoost = bandValue === void 0 ? 1 : mix$1(.85, 1.55, clamp$1((bandValue - 10) / 190, 0, 1));
		context.save();
		context.lineWidth = shape.strokeWidth;
		const shapeColor = shape.color === "accent" ? theme.accentColor : theme.secondaryColor;
		const layerResponse = mix$1(.58, 1.16, shape.depth);
		const parallaxStrength = parallax?.strength ?? 1;
		const parallaxOffsetX = parallax ? (parallax.cameraX - parallax.originX) * (1 - layerResponse) * parallaxStrength : 0;
		const parallaxOffsetY = parallax ? (parallax.cameraY - parallax.originY) * (1 - layerResponse) * parallaxStrength : 0;
		const renderedShape = {
			...shape,
			x: shape.x + parallaxOffsetX,
			y: shape.y + parallaxOffsetY,
			width: shape.width * audioScale,
			height: shape.height * audioScale,
			rotation: shape.rotation + time * shape.rotationSpeed
		};
		if (shape.kind === "spark") {
			context.strokeStyle = colorWithAlpha(shapeColor, clamp$1(shape.opacity * audioOpacityBoost * resolvedObjectOpacityMultiplier, 0, .42));
			context.lineWidth = shape.strokeWidth;
			context.shadowBlur = 10 * audioScale;
			context.shadowColor = colorWithAlpha(shapeColor, shape.opacity * audioOpacityBoost * .75 * resolvedObjectOpacityMultiplier);
			traceShape(context, renderedShape);
		} else {
			context.translate(renderedShape.x, renderedShape.y);
			context.rotate(renderedShape.rotation);
			drawGradientGeometry(shape, renderedShape, clamp$1(shape.opacity * audioOpacityBoost * resolvedObjectOpacityMultiplier, 0, .42));
		}
		context.restore();
	}
};
//#endregion
//#region src/components/visualizer/fume/fumeMath.ts
var graphemeSegmenter = typeof Intl !== "undefined" ? new Intl.Segmenter(void 0, { granularity: "grapheme" }) : null;
var splitGraphemes = (text) => {
	if (!text) return [];
	if (graphemeSegmenter) return Array.from(graphemeSegmenter.segment(text), ({ segment }) => segment);
	return Array.from(text);
};
var clamp = (value, min, max) => Math.max(min, Math.min(max, value));
var mix = (from, to, amount) => from + (to - from) * amount;
var quadraticBezier = (from, control, to, amount) => {
	const normalized = clamp(amount, 0, 1);
	const inverse = 1 - normalized;
	return inverse * inverse * from + 2 * inverse * normalized * control + normalized * normalized * to;
};
var easeOutCubic = (value) => 1 - Math.pow(1 - clamp(value, 0, 1), 3);
var easeInCubic = (value) => Math.pow(clamp(value, 0, 1), 3);
var easeInOutCubic = (value) => {
	const normalized = clamp(value, 0, 1);
	return normalized < .5 ? 4 * normalized * normalized * normalized : 1 - Math.pow(-2 * normalized + 2, 3) / 2;
};
var resolveDelayedGlowEnvelope = (progress, peakProgress = .8) => {
	const normalized = clamp(progress, 0, 1);
	const clampedPeak = clamp(peakProgress, .05, .95);
	if (normalized <= clampedPeak) return easeOutCubic(normalized / clampedPeak);
	return 1 - easeInCubic((normalized - clampedPeak) / (1 - clampedPeak));
};
var isCJK = (text) => /[\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/.test(text);
var hashString = (input) => {
	let hash = 2166136261;
	for (let index = 0; index < input.length; index += 1) {
		hash ^= input.charCodeAt(index);
		hash = Math.imul(hash, 16777619);
	}
	return hash >>> 0;
};
var seeded = (seed) => {
	return hashString(seed) % 1e4 / 1e4;
};
//#endregion
//#region src/components/visualizer/fume/fumeReveal.ts
var buildWordRangesFromWords = (line, graphemes) => {
	if (line.words.length === 0 || graphemes.length === 0) return [];
	const rangedWords = line.words.filter((word) => splitGraphemes(word.text).length > 0);
	if (rangedWords.length === 0) return [];
	const ranges = [];
	let cursor = 0;
	for (let wordIndex = 0; wordIndex < rangedWords.length; wordIndex += 1) {
		const word = rangedWords[wordIndex];
		const wordGraphemes = splitGraphemes(word.text);
		const start = clamp(cursor, 0, graphemes.length);
		let end = clamp(start + wordGraphemes.length, start, graphemes.length);
		while (end < graphemes.length && /\s/.test(graphemes[end] ?? "")) end += 1;
		ranges.push({
			wordIndex,
			word,
			start,
			end,
			colorStart: start,
			colorEnd: end,
			graphemeTimings: buildWordGraphemeTimings(word)
		});
		cursor = end;
	}
	return ranges;
};
var resolveWordRevealProgress = (range, currentTimeValue) => {
	if (range.word.endTime <= range.word.startTime) return currentTimeValue >= range.word.endTime ? 1 : 0;
	const duration = Math.max(range.word.endTime - range.word.startTime, .08);
	return clamp((currentTimeValue - range.word.startTime) / duration, 0, 1);
};
var resolvePrintedGlyphsInRange = (range, currentTimeValue) => {
	const length = Math.max(range.end - range.start, 0);
	if (length === 0) return 0;
	if (currentTimeValue < range.word.startTime) return 0;
	const timedGlyphCount = range.word.syllables?.length ? Math.min(range.graphemeTimings.length, length) : 0;
	if (timedGlyphCount > 0) {
		if (currentTimeValue >= range.word.endTime) return length;
		let printed = 0;
		for (let index = 0; index < timedGlyphCount; index += 1) if (currentTimeValue >= range.graphemeTimings[index].startTime) printed = index + 1;
		return clamp(printed, 0, length);
	}
	const progress = resolveWordRevealProgress(range, currentTimeValue);
	if (progress >= 1) return length;
	return clamp(Math.floor(progress * length + .2), progress > 0 ? 1 : 0, length);
};
var hasRevealCompletedByLineEnd = (line, currentTimeValue) => currentTimeValue >= line.endTime;
var resolveLinePassCutoffTime = (line, nextLineStartTime) => {
	const renderEndTime = getLineRenderEndTime(line);
	if (typeof nextLineStartTime !== "number" || !Number.isFinite(nextLineStartTime)) return renderEndTime;
	return Math.min(renderEndTime, nextLineStartTime);
};
var resolveVisualProgressWithCutoff = (startedAt, duration, currentTimeValue, cutoffTime) => {
	const nominalEndTime = startedAt + Math.max(duration, .001);
	const effectiveEndTime = Math.max(startedAt + .001, Math.min(nominalEndTime, cutoffTime));
	return clamp((currentTimeValue - startedAt) / Math.max(effectiveEndTime - startedAt, .001), 0, 1);
};
var resolvePrintedGraphemeCount = (line, wordRanges, graphemeCount, currentTimeValue) => {
	if (graphemeCount === 0) return 0;
	if (currentTimeValue < line.startTime) return 0;
	if (hasRevealCompletedByLineEnd(line, currentTimeValue)) return graphemeCount;
	if (wordRanges.length === 0) {
		const duration = Math.max(line.endTime - line.startTime, .12);
		const progress = clamp((currentTimeValue - line.startTime) / duration, 0, 1);
		return clamp(Math.floor(progress * graphemeCount + (progress > 0 ? 1 : 0)), 0, graphemeCount);
	}
	let printed = 0;
	for (let index = 0; index < wordRanges.length; index += 1) {
		const range = wordRanges[index];
		const partial = resolvePrintedGlyphsInRange(range, currentTimeValue);
		printed = range.start + partial;
		if (partial < range.end - range.start) return clamp(printed, 0, graphemeCount);
	}
	return clamp(printed, 0, graphemeCount);
};
var resolvePrintedGraphemeProgress = (line, wordRanges, graphemeCount, currentTimeValue) => {
	if (graphemeCount === 0) return 0;
	if (currentTimeValue < line.startTime) return 0;
	if (hasRevealCompletedByLineEnd(line, currentTimeValue)) return graphemeCount;
	if (wordRanges.length === 0) {
		const duration = Math.max(line.endTime - line.startTime, .12);
		return clamp(clamp((currentTimeValue - line.startTime) / duration, 0, 1) * graphemeCount, 0, graphemeCount);
	}
	let printed = 0;
	for (let index = 0; index < wordRanges.length; index += 1) {
		const range = wordRanges[index];
		if (currentTimeValue < range.word.startTime) return clamp(printed, 0, graphemeCount);
		const progress = resolveWordRevealProgress(range, currentTimeValue);
		const length = Math.max(range.end - range.start, 0);
		printed = range.start + progress * length;
		if (progress < 1) return clamp(printed, 0, graphemeCount);
	}
	return clamp(printed, 0, graphemeCount);
};
//#endregion
//#region src/components/visualizer/fume/fumeTextMeasure.ts
var FUME_PRETEXT_OPTIONS = { whiteSpace: "pre-wrap" };
var buildSegmentMetas = (prepared) => {
	const segmentMetas = [];
	const graphemes = [];
	let graphemeCursor = 0;
	for (const segment of prepared.segments) {
		const segmentGraphemes = splitGraphemes(segment);
		segmentMetas.push({
			graphemeStart: graphemeCursor,
			graphemeEnd: graphemeCursor + segmentGraphemes.length,
			graphemeCount: segmentGraphemes.length
		});
		graphemes.push(...segmentGraphemes);
		graphemeCursor += segmentGraphemes.length;
	}
	return {
		graphemes,
		segmentMetas
	};
};
var cursorToGlobalOffset = (cursor, segmentMetas) => {
	if (segmentMetas.length === 0) return 0;
	const segment = segmentMetas[cursor.segmentIndex];
	if (!segment) return segmentMetas[segmentMetas.length - 1].graphemeEnd;
	return clamp(segment.graphemeStart + cursor.graphemeIndex, segment.graphemeStart, segment.graphemeEnd);
};
var getPartialSegmentWidth = (prepared, segmentIndex, segmentMeta, startOffset, endOffset) => {
	const localStart = clamp(startOffset - segmentMeta.graphemeStart, 0, segmentMeta.graphemeCount);
	const localEnd = clamp(endOffset - segmentMeta.graphemeStart, 0, segmentMeta.graphemeCount);
	if (localEnd <= localStart) return 0;
	if (localStart === 0 && localEnd === segmentMeta.graphemeCount) return prepared.widths[segmentIndex] ?? 0;
	const breakableFitAdvances = prepared.breakableFitAdvances[segmentIndex];
	if (breakableFitAdvances && breakableFitAdvances.length > 0) {
		let width = 0;
		for (let index = localStart; index < localEnd; index += 1) width += breakableFitAdvances[index] ?? 0;
		return width;
	}
	const fullWidth = prepared.widths[segmentIndex] ?? 0;
	if (segmentMeta.graphemeCount === 0) return fullWidth;
	return fullWidth * ((localEnd - localStart) / segmentMeta.graphemeCount);
};
var widthBetweenOffsets = (prepared, segmentMetas, startOffset, endOffset) => {
	if (endOffset <= startOffset) return 0;
	let width = 0;
	for (let segmentIndex = 0; segmentIndex < segmentMetas.length; segmentIndex += 1) {
		const meta = segmentMetas[segmentIndex];
		if (endOffset <= meta.graphemeStart) break;
		if (startOffset >= meta.graphemeEnd) continue;
		const sliceStart = Math.max(startOffset, meta.graphemeStart);
		const sliceEnd = Math.min(endOffset, meta.graphemeEnd);
		width += getPartialSegmentWidth(prepared, segmentIndex, meta, sliceStart, sliceEnd);
	}
	return width;
};
var buildGlyphOffsets = (prepared, segmentMetas, startOffset, graphemeCount) => {
	const offsets = new Array(graphemeCount);
	for (let index = 0; index < graphemeCount; index += 1) offsets[index] = widthBetweenOffsets(prepared, segmentMetas, startOffset, startOffset + index);
	return offsets;
};
var resolveGlyphAdvance = (renderLine, graphemeIndex) => {
	const currentOffset = renderLine.glyphOffsets[graphemeIndex] ?? 0;
	const nextOffset = graphemeIndex < renderLine.graphemes.length - 1 ? renderLine.glyphOffsets[graphemeIndex + 1] ?? renderLine.width : renderLine.width;
	return Math.max(nextOffset - currentOffset, 0);
};
var buildRenderSegments = (prepared, segmentMetas, lineStart, lineEnd, fontSpec) => {
	const segments = [];
	for (let segmentIndex = 0; segmentIndex < segmentMetas.length; segmentIndex += 1) {
		const meta = segmentMetas[segmentIndex];
		if (lineEnd <= meta.graphemeStart) break;
		if (lineStart >= meta.graphemeEnd) continue;
		const start = Math.max(lineStart, meta.graphemeStart);
		const end = Math.min(lineEnd, meta.graphemeEnd);
		if (end <= start) continue;
		const localStart = start - lineStart;
		const localEnd = end - lineStart;
		const segmentText = prepared.segments[segmentIndex] ?? "";
		const segmentGraphemes = splitGraphemes(segmentText);
		const text = start === meta.graphemeStart && end === meta.graphemeEnd ? segmentText : segmentGraphemes.slice(start - meta.graphemeStart, end - meta.graphemeStart).join("");
		const measuredGlyphOffsets = measureSegmentGlyphOffsets(text, fontSpec);
		segments.push({
			text,
			start,
			end,
			localStart,
			localEnd,
			x: widthBetweenOffsets(prepared, segmentMetas, lineStart, start),
			width: widthBetweenOffsets(prepared, segmentMetas, start, end),
			isFullSegment: start === meta.graphemeStart && end === meta.graphemeEnd,
			measuredGlyphOffsets
		});
	}
	return segments;
};
var buildFontSpec = (fontPx, variant, fontFamily, theme) => {
	return `${resolveThemeFontWeight(theme, variant === "hero" ? 780 : 640)} ${fontPx}px ${fontFamily}`;
};
var segmentMeasureCanvas = null;
var SEGMENT_MEASURE_CACHE_LIMIT = 2048;
var segmentMeasureCache = /* @__PURE__ */ new Map();
var measureSegmentGlyphOffsets = (text, fontSpec) => {
	const cacheKey = `${fontSpec}__${text}`;
	const cached = segmentMeasureCache.get(cacheKey);
	if (cached) return cached;
	const graphemes = splitGraphemes(text);
	const offsets = new Array(graphemes.length + 1).fill(0);
	if (typeof document === "undefined") return offsets;
	if (!segmentMeasureCanvas) segmentMeasureCanvas = document.createElement("canvas");
	const context = segmentMeasureCanvas.getContext("2d");
	if (!context) return offsets;
	context.font = fontSpec;
	const measured = measurePrefixOffsets(graphemes, (prefix) => context.measureText(prefix).width);
	return rememberBounded(segmentMeasureCache, cacheKey, measured, SEGMENT_MEASURE_CACHE_LIMIT);
};
var buildWordRangeIndexByOffset = (graphemeCount, wordRanges, rangeKind = "timing") => {
	const indices = new Array(graphemeCount).fill(-1);
	for (let rangeIndex = 0; rangeIndex < wordRanges.length; rangeIndex += 1) {
		const range = wordRanges[rangeIndex];
		const start = rangeKind === "color" ? range.colorStart : range.start;
		const end = rangeKind === "color" ? range.colorEnd : range.end;
		for (let offset = start; offset < end && offset < graphemeCount; offset += 1) indices[offset] = rangeIndex;
	}
	return indices;
};
var countRenderableGraphemes = (text) => splitGraphemes(text).filter((value) => value.trim().length > 0).length;
/**
* From this size up, every font measured grows wider with the size, without exception. Below it
* some do not: a CJK font with bitmaps for small sizes (Windows has them up to 22 px), drawn bold
* for a weight it lacks, is narrower just past each half pixel and at some whole pixels (seen up
* to 23 px, by up to 2.3%). Measured in the app with the five built-in font stacks at 640 and 780,
* from 9 to 26 px; above that it is taken to hold, as the bitmaps it comes from stop at 22 px.
*/
var LINEAR_FROM_PX = 24;
/**
* Below LINEAR_FROM_PX, how near a half or whole pixel a size is measured whatever was measured
* around it. Wider than the 0.01 px the browser's font cache rounds sizes to (two sizes that close
* share one font, the first one asked for).
*/
var PIXEL_EDGE_PX = .02;
/**
* The sizes a measured size answers tries for: every size from LINEAR_FROM_PX up; below it, the
* sizes in the same half pixel, away from its edges, where widths were seen to grow with the size
* in every font. Null: a size near an edge, answered only by measuring it.
*/
var sizeRegime = (fontPx) => {
	if (fontPx >= LINEAR_FROM_PX) return "linear";
	const halves = fontPx * 2;
	return Math.abs(halves - Math.round(halves)) < PIXEL_EDGE_PX * 2 ? null : `half ${Math.floor(halves)}`;
};
/** The measures of `text` in `variant` for one layout, made the first time they are asked for. */
var lineMeasuresFor = (all, text, variant, fontFamily, theme) => {
	const key = `${variant}:${text}`;
	let measures = all.get(key);
	if (!measures) {
		measures = {
			text,
			variant,
			fontFamily,
			theme,
			preparedByFontPx: /* @__PURE__ */ new Map(),
			fits: /* @__PURE__ */ new Map(),
			lastMeasured: null
		};
		all.set(key, measures);
	}
	return measures;
};
var countLines = (prepared, width) => walkLineRanges(prepared, width, () => {});
var noteFit = (fit, fontPx, prepared) => {
	const lineCount = countLines(prepared, fit.width);
	if (lineCount <= 1) {
		if (fontPx > fit.fits) {
			fit.fits = fontPx;
			fit.lineCount = lineCount;
		}
	} else if (fontPx < fit.overflows) fit.overflows = fontPx;
};
/** The text prepared at `fontPx`, measured once per layout. */
var prepareLineAt = (measures, fontPx) => {
	let prepared = measures.preparedByFontPx.get(fontPx);
	if (!prepared) {
		const fontSpec = buildFontSpec(fontPx, measures.variant, measures.fontFamily, measures.theme);
		prepared = prepareWithSegments(measures.text, fontSpec, FUME_PRETEXT_OPTIONS);
		measures.preparedByFontPx.set(fontPx, prepared);
		const regime = sizeRegime(fontPx);
		if (regime === "linear") measures.lastMeasured = {
			fontPx,
			naturalWidth: measureNaturalWidth(prepared)
		};
		for (const fit of measures.fits.values()) if (fit.regime === regime) noteFit(fit, fontPx, prepared);
	}
	return prepared;
};
var fitIn = (measures, regime, width) => {
	const key = `${regime}|${width}`;
	let fit = measures.fits.get(key);
	if (!fit) {
		fit = {
			regime,
			width,
			fits: Number.NEGATIVE_INFINITY,
			lineCount: 1,
			overflows: Number.POSITIVE_INFINITY,
			guessed: false
		};
		for (const [measuredPx, prepared] of measures.preparedByFontPx) if (sizeRegime(measuredPx) === regime) noteFit(fit, measuredPx, prepared);
		measures.fits.set(key, fit);
	}
	return fit;
};
var fitsOnOneLine = (measures, fontPx, width) => {
	const regime = sizeRegime(fontPx);
	if (regime === null) return countLines(prepareLineAt(measures, fontPx), width) <= 1;
	const fit = fitIn(measures, regime, width);
	if (fontPx <= fit.fits) return true;
	if (fontPx >= fit.overflows) return false;
	const last = measures.lastMeasured;
	if (regime === "linear" && !fit.guessed && last && last.naturalWidth > 0) {
		fit.guessed = true;
		const guess = last.fontPx * width / last.naturalWidth;
		for (const at of [guess * .999, guess * 1.001]) if (at > fit.fits && at < fit.overflows && at >= LINEAR_FROM_PX) prepareLineAt(measures, at);
		if (fontPx <= fit.fits) return true;
		if (fontPx >= fit.overflows) return false;
	}
	prepareLineAt(measures, fontPx);
	return fontPx <= fit.fits;
};
/**
* The font size a block's text is set in, and how many lines it takes at `width`. Text that fits
* takes the same number of lines at every size it fits, so a size answered without measuring
* takes the count of the size that answered it.
*/
var chooseSingleLineFontPx = (measures, width, lyricsFontScale, densityScale, heroScale) => {
	const { variant } = measures;
	let low = variant === "hero" ? 18 : 10;
	let high = variant === "hero" ? 58 : 30;
	let best = null;
	for (let iteration = 0; iteration < 8; iteration += 1) {
		const candidateFontPx = (low + high) / 2 * lyricsFontScale * densityScale * (variant === "hero" ? heroScale : 1);
		if (fitsOnOneLine(measures, candidateFontPx, width)) {
			best = candidateFontPx;
			low = (low + high) / 2;
		} else high = (low + high) / 2;
	}
	if (best !== null) {
		const prepared = measures.preparedByFontPx.get(best);
		return {
			fontPx: best,
			lineCount: prepared ? countLines(prepared, width) : fitIn(measures, sizeRegime(best), width).lineCount
		};
	}
	const fallbackFontPx = (variant === "hero" ? 18 : 10) * lyricsFontScale * densityScale * (variant === "hero" ? heroScale : 1);
	return {
		fontPx: fallbackFontPx,
		lineCount: countLines(prepareLineAt(measures, fallbackFontPx), width)
	};
};
var resolveRenderLineOffset = (renderLine, localOffset) => {
	if (localOffset <= 0) return 0;
	if (localOffset >= renderLine.graphemes.length) return renderLine.width;
	return renderLine.glyphOffsets[localOffset] ?? renderLine.width;
};
var resolveSegmentGlyphOffset = (segment, globalOffset) => {
	const localOffset = clamp(globalOffset - segment.start, 0, segment.measuredGlyphOffsets.length - 1);
	return segment.measuredGlyphOffsets[localOffset] ?? 0;
};
var resolveSegmentGlyphAdvance = (segment, globalOffset) => {
	const localOffset = clamp(globalOffset - segment.start, 0, segment.measuredGlyphOffsets.length - 2);
	const current = segment.measuredGlyphOffsets[localOffset] ?? 0;
	const next = segment.measuredGlyphOffsets[localOffset + 1] ?? current;
	return Math.max(next - current, 0);
};
//#endregion
//#region src/components/visualizer/fume/fumeCamera.ts
var CAMERA_SCALE_MIN = .22;
var CAMERA_SCALE_MAX = 2.24;
var FUME_CAMERA_TELEPORT_TRIGGER_SCREENS = 2.75;
var resolveSteppedBlockFocusPoint = (block, printedCount) => {
	if (block.renderLines.length === 0) return {
		x: block.x + block.width * .5,
		y: block.y + block.height * .5
	};
	const effectiveOffset = clamp(printedCount, 0, block.graphemes.length);
	const targetLine = block.renderLines.find((renderLine) => effectiveOffset <= renderLine.end) ?? block.renderLines[block.renderLines.length - 1];
	const localOffset = clamp(effectiveOffset, targetLine.start, targetLine.end);
	const progressWidth = widthBetweenOffsets(block.prepared, block.segmentMetas, targetLine.start, localOffset);
	const minX = block.x + targetLine.left;
	const maxX = minX + targetLine.width;
	return {
		x: clamp(minX + progressWidth, minX, maxX),
		y: block.y + targetLine.top + block.lineHeight * .5
	};
};
var resolveSmoothBlockFocusPoint = (block, printedProgress) => {
	if (block.renderLines.length === 0) return {
		x: block.x + block.width * .5,
		y: block.y + block.height * .5
	};
	const effectiveOffset = clamp(printedProgress, 0, block.graphemes.length);
	const findRenderLineIndex = (offset) => {
		const exactIndex = block.renderLines.findIndex((renderLine) => offset <= renderLine.end);
		return exactIndex >= 0 ? exactIndex : block.renderLines.length - 1;
	};
	const resolvePointOnRenderLine = (lineIndex, offset) => {
		const targetLine = block.renderLines[lineIndex] ?? block.renderLines[block.renderLines.length - 1];
		const clampedOffset = clamp(offset, targetLine.start, targetLine.end);
		const baseOffset = Math.floor(clampedOffset);
		const fractionalOffset = clampedOffset - baseOffset;
		const baseWidth = widthBetweenOffsets(block.prepared, block.segmentMetas, targetLine.start, baseOffset);
		const localGlyphIndex = baseOffset - targetLine.start;
		const glyphAdvance = localGlyphIndex >= 0 && localGlyphIndex < targetLine.graphemes.length ? resolveGlyphAdvance(targetLine, localGlyphIndex) : 0;
		const minX = block.x + targetLine.left;
		const maxX = minX + targetLine.width;
		return {
			x: clamp(minX + baseWidth + glyphAdvance * fractionalOffset, minX, maxX),
			y: block.y + targetLine.top + block.lineHeight * .5
		};
	};
	const targetLineIndex = findRenderLineIndex(effectiveOffset);
	let point = resolvePointOnRenderLine(targetLineIndex, effectiveOffset);
	const currentLine = block.renderLines[targetLineIndex];
	const crossLineBlendWindow = .7;
	if (targetLineIndex > 0 && effectiveOffset < currentLine.start + crossLineBlendWindow) {
		const previousLine = block.renderLines[targetLineIndex - 1];
		const blend = easeInOutCubic(clamp(1 - (effectiveOffset - previousLine.end) / crossLineBlendWindow, 0, 1));
		const previousPoint = resolvePointOnRenderLine(targetLineIndex - 1, previousLine.end);
		point = {
			x: mix(point.x, previousPoint.x, blend),
			y: mix(point.y, previousPoint.y, blend)
		};
	} else if (targetLineIndex < block.renderLines.length - 1 && effectiveOffset > currentLine.end - crossLineBlendWindow) {
		const nextLine = block.renderLines[targetLineIndex + 1];
		const blend = easeInOutCubic(clamp((effectiveOffset - (currentLine.end - crossLineBlendWindow)) / crossLineBlendWindow, 0, 1));
		const nextPoint = resolvePointOnRenderLine(targetLineIndex + 1, nextLine.start);
		point = {
			x: mix(point.x, nextPoint.x, blend),
			y: mix(point.y, nextPoint.y, blend)
		};
	}
	return point;
};
var resolveBlockEntryFocusPoint = (block) => {
	const firstRenderLine = block.renderLines[0];
	if (!firstRenderLine) return {
		x: block.x + block.width * .5,
		y: block.y + block.height * .5
	};
	return {
		x: block.x + firstRenderLine.left,
		y: block.y + firstRenderLine.top + block.lineHeight * .5
	};
};
var resolveCameraScaleForBlock = (block, viewport) => {
	return clamp(clamp(Math.max(Math.min(viewport.width, viewport.height), 1) * .115, 64, 124) / Math.max(block.lineHeight, 1), .88, 2.2);
};
var resolveCameraRetargetDuration = (line) => {
	const hints = getLineRenderHints(line);
	if (!hints) return .09;
	const transitionTiming = getLineTransitionTiming(hints.rawDuration, hints.lineTransitionMode, hints.wordRevealMode);
	if (hints.lineTransitionMode === "none") return clamp(Math.max(hints.rawDuration, .08) * .34, .04, .075);
	if (hints.lineTransitionMode === "fast") return clamp(transitionTiming.enterDuration * .5 + transitionTiming.exitDuration * .12, .055, .095);
	return clamp(transitionTiming.enterDuration * .44 + transitionTiming.linePassHold * .22, .075, .13);
};
var resolveOverviewRetargetDuration = (viewport) => clamp(Math.min(viewport.width, viewport.height) / 1500, .38, .58);
var resolveOverviewFlightBridge = ({ fromX, fromY, fromScale, targetX, targetY, targetScale, overviewCamera, viewport }) => {
	if (!overviewCamera) return null;
	const safeScale = Math.max(fromScale, targetScale, overviewCamera.scale, .001);
	const minViewportSide = Math.max(Math.min(viewport.width, viewport.height), 1);
	const deltaX = fromX - targetX;
	const deltaY = fromY - targetY;
	const worldDistance = Math.hypot(deltaX, deltaY);
	const screenDistance = worldDistance * safeScale;
	if (worldDistance <= 0 || screenDistance < minViewportSide * FUME_CAMERA_TELEPORT_TRIGGER_SCREENS) return null;
	const loftStrength = clamp((screenDistance / minViewportSide - FUME_CAMERA_TELEPORT_TRIGGER_SCREENS) / 3.4, 0, 1);
	const midpointX = mix(fromX, targetX, .5);
	const midpointY = mix(fromY, targetY, .5);
	const waypointCenterBias = mix(.18, .42, loftStrength);
	const waypointX = mix(midpointX, overviewCamera.x, waypointCenterBias);
	const waypointY = mix(midpointY, overviewCamera.y, waypointCenterBias);
	const endpointScale = Math.max(fromScale, targetScale, .001);
	const loftedScale = endpointScale * mix(.62, .4, loftStrength);
	const overviewLimitedScale = overviewCamera.scale * mix(1.85, 1.55, loftStrength);
	const waypointScale = clamp(Math.max(loftedScale, overviewLimitedScale), CAMERA_SCALE_MIN, Math.max(endpointScale * .92, CAMERA_SCALE_MIN));
	const overviewDistanceFromStart = Math.hypot(waypointX - fromX, waypointY - fromY) * Math.max(fromScale, waypointScale, .001);
	const totalLegDistance = overviewDistanceFromStart + Math.hypot(targetX - waypointX, targetY - waypointY) * Math.max(targetScale, waypointScale, .001);
	return {
		waypointX,
		waypointY,
		waypointScale,
		waypointPhase: totalLegDistance <= 0 ? .36 : clamp(overviewDistanceFromStart / totalLegDistance, .26, .44),
		duration: clamp(.26 + screenDistance / (minViewportSide * 5.5) * .28, .3, .68)
	};
};
var resolveArticleOverviewCamera = (article, viewport) => {
	if (article.blocks.length === 0) {
		const fitScale = Math.min(viewport.width / Math.max(article.width, 1), viewport.height / Math.max(article.height, 1));
		return {
			x: article.width * .5,
			y: article.height * .5,
			scale: clamp(fitScale * .92, CAMERA_SCALE_MIN, .72)
		};
	}
	let minX = Number.POSITIVE_INFINITY;
	let minY = Number.POSITIVE_INFINITY;
	let maxX = Number.NEGATIVE_INFINITY;
	let maxY = Number.NEGATIVE_INFINITY;
	for (const block of article.blocks) {
		minX = Math.min(minX, block.x);
		minY = Math.min(minY, block.y);
		maxX = Math.max(maxX, block.x + block.width);
		maxY = Math.max(maxY, block.y + block.height);
	}
	const paddingX = clamp(viewport.width * .2, 120, 280);
	const paddingY = clamp(viewport.height * .2, 96, 220);
	const framedWidth = Math.max(maxX - minX + paddingX * 2, 1);
	const framedHeight = Math.max(maxY - minY + paddingY * 2, 1);
	const fitScale = Math.min(viewport.width / framedWidth, viewport.height / framedHeight);
	return {
		x: (minX + maxX) * .5,
		y: (minY + maxY) * .5,
		scale: clamp(fitScale, CAMERA_SCALE_MIN, .72)
	};
};
var resolveFocusBlock = (article, currentLineIndex, currentTimeValue) => {
	if (currentLineIndex >= 0) {
		const active = article.blockBySourceLineIndex.get(currentLineIndex) ?? null;
		if (active) return active;
	}
	const chronologicalLastBlock = article.chronologicalBlocks[article.chronologicalBlocks.length - 1] ?? null;
	if (chronologicalLastBlock && currentTimeValue >= article.lastChronologicalRenderEndTime) return chronologicalLastBlock;
	for (let index = article.chronologicalBlocks.length - 1; index >= 0; index -= 1) {
		const block = article.chronologicalBlocks[index];
		if (resolvePrintedGraphemeCount(block.line, block.wordRanges, block.graphemes.length, currentTimeValue) > 0) return block;
	}
	return article.chronologicalBlocks[0] ?? null;
};
//#endregion
//#region src/components/visualizer/fume/fumeCameraStep.ts
var createFumeCameraState = () => ({
	initialized: false,
	retarget: {
		sourceLineIndex: -1,
		startedAt: 0,
		duration: .18,
		fromX: 0,
		fromY: 0,
		fromScale: 1,
		bridgeMode: "none",
		bridgeWaypointX: 0,
		bridgeWaypointY: 0,
		bridgeWaypointScale: 1,
		bridgeWaypointPhase: .36
	},
	camera: {
		x: 0,
		y: 0,
		velocityX: 0,
		velocityY: 0,
		focusX: 0,
		focusY: 0,
		scale: 1,
		velocityScale: 0,
		focusScale: 1
	}
});
/** Places a fresh camera on a new article, or keeps a running one inside the article's bounds. */
var syncFumeCameraToArticle = (state, article) => {
	if (article && !state.initialized) {
		state.camera = {
			x: article.width * .5,
			y: article.height * .5,
			velocityX: 0,
			velocityY: 0,
			focusX: article.width * .5,
			focusY: article.height * .5,
			scale: 1.18,
			velocityScale: 0,
			focusScale: 1.18
		};
		state.initialized = true;
	} else if (article) {
		state.camera.x = clamp(state.camera.x, 0, article.width);
		state.camera.y = clamp(state.camera.y, 0, article.height);
		state.camera.focusX = clamp(state.camera.focusX, 0, article.width);
		state.camera.focusY = clamp(state.camera.focusY, 0, article.height);
		state.camera.scale = clamp(state.camera.scale, CAMERA_SCALE_MIN, CAMERA_SCALE_MAX);
		state.camera.focusScale = clamp(state.camera.focusScale, CAMERA_SCALE_MIN, CAMERA_SCALE_MAX);
	} else state.initialized = false;
};
var stepFumeCamera = (state, input) => {
	const { article, time, now, dt, lineIndex, viewport, overviewCamera, overviewStartTime, cameraSpeed, cameraTrackingMode, staticMode, animationIntensity } = input;
	const focusBlock = resolveFocusBlock(article, lineIndex, time);
	const shouldShowOverview = overviewCamera !== null && time >= overviewStartTime;
	let targetCameraX = article.width * .5;
	let targetCameraY = article.height * .5;
	let targetCameraScale = 1.18;
	let entryFocusPoint = null;
	let didRetargetThisFrame = false;
	if (shouldShowOverview && overviewCamera) {
		targetCameraX = overviewCamera.x;
		targetCameraY = overviewCamera.y;
		targetCameraScale = overviewCamera.scale;
		if (state.retarget.sourceLineIndex !== -2) {
			state.retarget = {
				sourceLineIndex: -2,
				startedAt: time,
				duration: clamp(resolveOverviewRetargetDuration(viewport) / cameraSpeed, .12, 1.2),
				fromX: state.camera.x,
				fromY: state.camera.y,
				fromScale: state.camera.scale,
				bridgeMode: "none",
				bridgeWaypointX: 0,
				bridgeWaypointY: 0,
				bridgeWaypointScale: 1,
				bridgeWaypointPhase: .36
			};
			didRetargetThisFrame = true;
		}
	} else if (focusBlock) {
		const focusPoint = cameraTrackingMode === "stepped" ? resolveSteppedBlockFocusPoint(focusBlock, resolvePrintedGraphemeCount(focusBlock.line, focusBlock.wordRanges, focusBlock.graphemes.length, time)) : resolveSmoothBlockFocusPoint(focusBlock, resolvePrintedGraphemeProgress(focusBlock.line, focusBlock.wordRanges, focusBlock.graphemes.length, time));
		entryFocusPoint = resolveBlockEntryFocusPoint(focusBlock);
		targetCameraX = focusPoint.x;
		targetCameraY = focusPoint.y;
		targetCameraScale = resolveCameraScaleForBlock(focusBlock, viewport);
		if (state.retarget.sourceLineIndex !== focusBlock.sourceLineIndex) {
			state.retarget = {
				sourceLineIndex: focusBlock.sourceLineIndex,
				startedAt: time,
				duration: clamp(resolveCameraRetargetDuration(focusBlock.line) / cameraSpeed, .03, .3),
				fromX: state.camera.x,
				fromY: state.camera.y,
				fromScale: state.camera.scale,
				bridgeMode: "none",
				bridgeWaypointX: 0,
				bridgeWaypointY: 0,
				bridgeWaypointScale: 1,
				bridgeWaypointPhase: .36
			};
			didRetargetThisFrame = true;
		}
	} else if (state.retarget.sourceLineIndex !== -1) {
		state.retarget = {
			sourceLineIndex: -1,
			startedAt: time,
			duration: clamp(.18 / cameraSpeed, .05, .4),
			fromX: state.camera.x,
			fromY: state.camera.y,
			fromScale: state.camera.scale,
			bridgeMode: "none",
			bridgeWaypointX: 0,
			bridgeWaypointY: 0,
			bridgeWaypointScale: 1,
			bridgeWaypointPhase: .36
		};
		didRetargetThisFrame = true;
	}
	const retargetElapsed = Math.max(time - state.retarget.startedAt, 0);
	const overviewTextRestoreProgress = shouldShowOverview && state.retarget.sourceLineIndex === -2 ? easeInOutCubic(clamp(retargetElapsed / Math.max(state.retarget.duration, .001), 0, 1)) : 0;
	const retargetPhase = clamp(retargetElapsed / Math.max(state.retarget.duration, .001), 0, 1);
	const retargetBoost = 1 - easeOutCubic(retargetPhase);
	const entryFocusBias = Math.pow(retargetBoost, .58);
	if (entryFocusPoint) {
		targetCameraX = mix(targetCameraX, entryFocusPoint.x, entryFocusBias);
		targetCameraY = mix(targetCameraY, entryFocusPoint.y, entryFocusBias);
	}
	if (!staticMode) {
		const floatConfig = animationIntensity === "chaotic" ? {
			distance: 24,
			duration: 5.8,
			scaleAmplitude: .014
		} : animationIntensity === "calm" ? {
			distance: 14,
			duration: 8.5,
			scaleAmplitude: .008
		} : {
			distance: 18,
			duration: 7,
			scaleAmplitude: .011
		};
		const floatPhase = now / 1e3 / floatConfig.duration * Math.PI * 2;
		const overviewAttenuation = shouldShowOverview ? .36 : 1;
		const screenFloatX = Math.sin(floatPhase * .74 + .8) * floatConfig.distance * .34;
		const screenFloatY = (Math.sin(floatPhase) * floatConfig.distance + Math.sin(floatPhase * .5 + 1.1) * floatConfig.distance * .22) * overviewAttenuation;
		const worldFloatDivisor = Math.max(targetCameraScale, .001);
		targetCameraX -= screenFloatX / worldFloatDivisor;
		targetCameraY -= screenFloatY / worldFloatDivisor;
		targetCameraScale = clamp(targetCameraScale * (1 + Math.sin(floatPhase + .9) * floatConfig.scaleAmplitude * overviewAttenuation), CAMERA_SCALE_MIN, CAMERA_SCALE_MAX);
	}
	if (didRetargetThisFrame) {
		const bridgeScale = Math.max(state.camera.scale, targetCameraScale, .001);
		const screenDeltaX = Math.abs(targetCameraX - state.retarget.fromX) * bridgeScale;
		const screenDeltaY = Math.abs(targetCameraY - state.retarget.fromY) * bridgeScale;
		const screenDistance = Math.hypot(screenDeltaX, screenDeltaY);
		state.retarget.bridgeMode = screenDistance >= Math.min(viewport.width, viewport.height) * .42 ? "direct" : "none";
		state.retarget.bridgeWaypointX = targetCameraX;
		state.retarget.bridgeWaypointY = targetCameraY;
		state.retarget.bridgeWaypointScale = targetCameraScale;
		state.retarget.bridgeWaypointPhase = .5;
		if (state.retarget.sourceLineIndex >= 0) {
			const overviewFlightBridge = resolveOverviewFlightBridge({
				fromX: state.retarget.fromX,
				fromY: state.retarget.fromY,
				fromScale: state.retarget.fromScale,
				targetX: targetCameraX,
				targetY: targetCameraY,
				targetScale: targetCameraScale,
				overviewCamera,
				viewport
			});
			if (overviewFlightBridge) {
				state.retarget.bridgeMode = "overview";
				state.retarget.bridgeWaypointX = overviewFlightBridge.waypointX;
				state.retarget.bridgeWaypointY = overviewFlightBridge.waypointY;
				state.retarget.bridgeWaypointScale = overviewFlightBridge.waypointScale;
				state.retarget.bridgeWaypointPhase = overviewFlightBridge.waypointPhase;
				state.retarget.duration = Math.max(state.retarget.duration, clamp(overviewFlightBridge.duration / cameraSpeed, .16, .9));
			}
		}
	}
	const cameraDistance = Math.hypot(targetCameraX - state.camera.x, targetCameraY - state.camera.y);
	if (state.retarget.bridgeMode !== "none" && retargetPhase < 1) {
		let bridgedCameraX = targetCameraX;
		let bridgedCameraY = targetCameraY;
		let bridgedCameraScale = targetCameraScale;
		if (state.retarget.bridgeMode === "overview") {
			const bridgePhase = easeOutCubic(retargetPhase);
			bridgedCameraX = quadraticBezier(state.retarget.fromX, state.retarget.bridgeWaypointX, targetCameraX, bridgePhase);
			bridgedCameraY = quadraticBezier(state.retarget.fromY, state.retarget.bridgeWaypointY, targetCameraY, bridgePhase);
			bridgedCameraScale = quadraticBezier(state.retarget.fromScale, state.retarget.bridgeWaypointScale, targetCameraScale, bridgePhase);
		} else {
			const bridgePhase = easeInOutCubic(retargetPhase);
			bridgedCameraX = mix(state.retarget.fromX, targetCameraX, bridgePhase);
			bridgedCameraY = mix(state.retarget.fromY, targetCameraY, bridgePhase);
			bridgedCameraScale = mix(state.retarget.fromScale, targetCameraScale, bridgePhase);
		}
		const bridgeCatchUp = 1 - Math.exp(-dt * (state.retarget.bridgeMode === "overview" ? mix(12.5, 22, 1 - retargetPhase) : mix(10.5, 17.5, 1 - retargetPhase)));
		state.camera.focusX = bridgedCameraX;
		state.camera.focusY = bridgedCameraY;
		state.camera.focusScale = bridgedCameraScale;
		state.camera.x += (bridgedCameraX - state.camera.x) * bridgeCatchUp;
		state.camera.y += (bridgedCameraY - state.camera.y) * bridgeCatchUp;
		state.camera.scale += (bridgedCameraScale - state.camera.scale) * bridgeCatchUp;
		state.camera.scale = clamp(state.camera.scale, CAMERA_SCALE_MIN, CAMERA_SCALE_MAX);
		state.camera.velocityX *= .72;
		state.camera.velocityY *= .72;
		state.camera.velocityScale *= .68;
	} else {
		const boostedCatchUpRate = clamp(4.8 / Math.max(state.retarget.duration, .05), 20, 54);
		const targetCatchUp = 1 - Math.exp(-dt * mix(11.2, boostedCatchUpRate, retargetBoost));
		state.camera.focusX += (targetCameraX - state.camera.focusX) * targetCatchUp;
		state.camera.focusY += (targetCameraY - state.camera.focusY) * targetCatchUp;
		state.camera.focusScale += (targetCameraScale - state.camera.focusScale) * (1 - Math.exp(-dt * mix(5.4, 12.8, retargetBoost)));
		const springStrength = mix(208, clamp(15.8 / Math.max(state.retarget.duration * state.retarget.duration, .0064), 260, 780), retargetBoost);
		const damping = mix(24, clamp(Math.sqrt(springStrength) * 1.36, 24, 40), retargetBoost);
		const accelX = (state.camera.focusX - state.camera.x) * springStrength - state.camera.velocityX * damping;
		const accelY = (state.camera.focusY - state.camera.y) * springStrength - state.camera.velocityY * damping;
		state.camera.velocityX += accelX * dt;
		state.camera.velocityY += accelY * dt;
		const maxVelocity = mix(1320, clamp(cameraDistance / Math.max(state.retarget.duration * .28, .028), 2600, 8800), retargetBoost);
		state.camera.velocityX = clamp(state.camera.velocityX, -maxVelocity, maxVelocity);
		state.camera.velocityY = clamp(state.camera.velocityY, -maxVelocity, maxVelocity);
		state.camera.x += state.camera.velocityX * dt;
		state.camera.y += state.camera.velocityY * dt;
		const scaleSpringStrength = mix(54, 108, retargetBoost);
		const scaleDamping = mix(13.5, 21, retargetBoost);
		const accelScale = (state.camera.focusScale - state.camera.scale) * scaleSpringStrength - state.camera.velocityScale * scaleDamping;
		state.camera.velocityScale += accelScale * dt;
		state.camera.velocityScale = clamp(state.camera.velocityScale, -1.6, 1.6);
		state.camera.scale += state.camera.velocityScale * dt;
		state.camera.scale = clamp(state.camera.scale, CAMERA_SCALE_MIN, CAMERA_SCALE_MAX);
	}
	return {
		shouldShowOverview,
		overviewTextRestoreProgress
	};
};
var FUME_BACKGROUND_PARALLAX_X = .9;
var FUME_BACKGROUND_PARALLAX_Y = .74;
var FUME_BACKGROUND_SCALE_FACTOR = .94;
var FUME_BACKGROUND_VERTICAL_OFFSET_RATIO = .22;
/** Where the background layer looks: it trails the camera (parallax), sits a little lower, zooms less. */
var resolveFumeBackgroundView = (backgroundScene, camera, viewport) => {
	const screenScale = camera.scale;
	const backgroundCenterX = backgroundScene.width * .5;
	const backgroundCenterY = backgroundScene.height * .5;
	const backgroundVerticalOffset = clamp(viewport.height * FUME_BACKGROUND_VERTICAL_OFFSET_RATIO / Math.max(screenScale, .001), 48, 180);
	return {
		backgroundCenterX,
		backgroundCenterY,
		backgroundCameraX: mix(backgroundCenterX, camera.x, FUME_BACKGROUND_PARALLAX_X),
		backgroundCameraY: mix(backgroundCenterY, camera.y, FUME_BACKGROUND_PARALLAX_Y) - backgroundVerticalOffset,
		backgroundScale: clamp(screenScale * FUME_BACKGROUND_SCALE_FACTOR, CAMERA_SCALE_MIN, CAMERA_SCALE_MAX)
	};
};
//#endregion
//#region src/components/visualizer/fume/fumeTextStyle.ts
var lastFumePassedFadeDurationCache = null;
var resolvePassedTextStyle = (variant, textHoldStyle) => textHoldStyle === "dimmed" ? {
	opacity: variant === "hero" ? .11 : .075,
	glowMultiplier: 0,
	shadowAlphaBase: 0,
	shadowAlphaTrail: 0
} : {
	opacity: variant === "hero" ? .74 : .58,
	glowMultiplier: 1,
	shadowAlphaBase: .1,
	shadowAlphaTrail: .16
};
var resolvePassedDimAmount = (currentTimeValue, passedAt, fadeDuration) => {
	if (!Number.isFinite(currentTimeValue) || !Number.isFinite(passedAt) || !Number.isFinite(fadeDuration) || fadeDuration <= 0) return 1;
	return easeInCubic(clamp(Math.max(currentTimeValue - passedAt, 0) / fadeDuration, 0, 1));
};
var resolveFumePassedFadeDuration = (lines, textHoldRatio) => {
	if (textHoldRatio >= 1) return Number.POSITIVE_INFINITY;
	const timedLines = lines.map((line) => ({
		startTime: line.startTime,
		endTime: getLineRenderEndTime(line)
	})).filter((line) => Number.isFinite(line.startTime) && Number.isFinite(line.endTime) && line.endTime >= line.startTime).sort((left, right) => left.startTime - right.startTime);
	const cacheKey = timedLines.map((line) => `${line.startTime.toFixed(3)}:${line.endTime.toFixed(3)}`).join("|") + `:${textHoldRatio.toFixed(3)}`;
	if (lastFumePassedFadeDurationCache?.key === cacheKey) return lastFumePassedFadeDurationCache.duration;
	if (timedLines.length <= 1) {
		const duration = clamp(8 * textHoldRatio, 2.4, 130);
		lastFumePassedFadeDurationCache = {
			key: cacheKey,
			duration
		};
		return duration;
	}
	const first = timedLines[0];
	const last = timedLines[timedLines.length - 1];
	const duration = clamp(Math.max(last.endTime - first.startTime, 0) * textHoldRatio, 2.4, 130);
	lastFumePassedFadeDurationCache = {
		key: cacheKey,
		duration
	};
	return duration;
};
var getActiveColor = (wordText, theme) => {
	return resolveWordColor(wordText, theme.wordColors, theme.accentColor, { cjkMatchMode: "bidirectional-contains" });
};
//#endregion
//#region src/components/visualizer/fume/fumeArticleLayout.ts
var nowMs = () => typeof performance !== "undefined" ? performance.now() : Date.now();
var createFumeLayoutTiming = () => ({
	lines: 0,
	prepareLayoutMs: 0,
	placementMs: 0,
	renderDetailsMs: 0
});
/** Longest a slice of the layout holds the main thread: half a frame at 60 Hz. */
var LAYOUT_SLICE_MS = 8;
/**
* Runs a layout a slice at a time, each slice a task of its own, so the page keeps drawing frames
* while a song is laid out (most of a second of work on a slow machine). `done` gets the article;
* the returned function stops the run.
*/
var runLayoutInSlices = (steps, done) => {
	const channel = new MessageChannel();
	channel.port1.onmessage = () => {
		const deadline = nowMs() + LAYOUT_SLICE_MS;
		for (;;) {
			const step = steps.next();
			if (step.done) {
				channel.port1.close();
				done(step.value);
				return;
			}
			if (nowMs() >= deadline) break;
		}
		channel.port2.postMessage(null);
	};
	channel.port2.postMessage(null);
	return () => channel.port1.close();
};
var chooseNaturalBlockVariant = (line, index, total) => {
	const graphemeCount = countRenderableGraphemes(line.fullText);
	if (graphemeCount === 0) return "body";
	if (line.isChorus && graphemeCount <= 22) return "hero";
	const shortEnough = graphemeCount >= 4 && graphemeCount <= 28;
	const centered = Math.abs(index - total / 2) / Math.max(total, 1);
	const random = seeded(`${line.fullText}:${index}`);
	return shortEnough && centered < .72 && ((index + 1) % 6 === 0 || random > .965) ? "hero" : "body";
};
var chooseFallbackHeroBlockIndex = (entries) => {
	if (entries.length === 0) return -1;
	if (entries.some(({ line }, blockIndex) => chooseNaturalBlockVariant(line, blockIndex, entries.length) === "hero")) return -1;
	let bestIndex = -1;
	let bestScore = Number.NEGATIVE_INFINITY;
	entries.forEach(({ line }, blockIndex) => {
		const graphemeCount = countRenderableGraphemes(line.fullText);
		if (graphemeCount === 0) return;
		if (!(graphemeCount >= 4 && graphemeCount <= 28) && !(graphemeCount <= 36)) return;
		const centerScore = 1 - Math.abs(blockIndex - entries.length / 2) / Math.max(entries.length, 1);
		const lengthScore = graphemeCount >= 6 && graphemeCount <= 22 ? 1 : graphemeCount <= 28 ? .72 : .36;
		const chorusScore = line.isChorus ? .28 : 0;
		const stableJitter = seeded(`${line.fullText}:${blockIndex}:fallback-hero`) * .04;
		const score = centerScore * .62 + lengthScore * .34 + chorusScore + stableJitter;
		if (score > bestScore) {
			bestScore = score;
			bestIndex = blockIndex;
		}
	});
	if (bestIndex >= 0) return bestIndex;
	let shortestIndex = -1;
	let shortestCount = Number.POSITIVE_INFINITY;
	entries.forEach(({ line }, blockIndex) => {
		const graphemeCount = countRenderableGraphemes(line.fullText);
		if (graphemeCount > 0 && graphemeCount < shortestCount) {
			shortestCount = graphemeCount;
			shortestIndex = blockIndex;
		}
	});
	return shortestIndex;
};
var chooseBlockVariant = (line, index, total, forcedHeroIndex) => index === forcedHeroIndex ? "hero" : chooseNaturalBlockVariant(line, index, total);
var buildLayoutCacheKey = (lines, viewport, layoutTheme, lyricsFontScale, fumeTuning) => {
	let linesHash = 2166136261;
	for (const line of lines) {
		const lineKey = `${line.startTime}:${line.endTime}:${line.fullText}:${line.words.length}:${line.isChorus ? 1 : 0}`;
		linesHash ^= hashString(lineKey);
		linesHash = Math.imul(linesHash, 16777619);
	}
	return [
		Math.round(viewport.width),
		Math.round(viewport.height),
		layoutTheme.fontStyle,
		layoutTheme.fontFamily ?? "",
		layoutTheme.fontFamilyStack?.join(",") ?? "",
		layoutTheme.fontWeight ?? "auto",
		layoutTheme.name,
		lyricsFontScale.toFixed(4),
		fumeTuning.heroScale.toFixed(4),
		lines.length,
		linesHash >>> 0
	].join("|");
};
function* buildArticleLayoutAttempt(lines, viewport, layoutTheme, lyricsFontScale, fumeTuning, options, lineMeasures) {
	if (viewport.width <= 0 || viewport.height <= 0 || lines.length === 0) return null;
	const { paperWidth, viewportHeight, columns, gap, densityScale, seedKey, mode = "render", timing } = options;
	const shouldBuildRenderDetails = mode === "render";
	const horizontalMargin = Math.max(viewport.width * .86, 280);
	const verticalMargin = Math.max(viewport.height * .82, 220);
	const columnWidth = (paperWidth - gap * (columns - 1)) / columns;
	const fontFamily = resolveThemeFontStack(layoutTheme);
	const filteredLines = lines.map((line, index) => ({
		line,
		index
	})).filter((entry) => entry.line.fullText.trim().length > 0).sort((left, right) => {
		return seeded(`${seedKey}:${left.index}:${left.line.fullText}`) - seeded(`${seedKey}:${right.index}:${right.line.fullText}`);
	});
	const blocks = [];
	const columnHeights = Array.from({ length: columns }, () => verticalMargin);
	let bodyColumnTieCursor = 0;
	let heroPlacementTieCursor = 0;
	const forcedHeroIndex = chooseFallbackHeroBlockIndex(filteredLines);
	for (const [blockIndex, { line, index }] of filteredLines.entries()) {
		if (blockIndex > 0) yield;
		timing && (timing.lines += 1);
		const variant = chooseBlockVariant(line, blockIndex, filteredLines.length, forcedHeroIndex);
		const heroSpanColumns = variant === "hero" ? Math.min(columns, columns <= 1 ? 1 : 2) : 1;
		const heroSpanWidth = heroSpanColumns > 1 ? columnWidth * heroSpanColumns + gap * (heroSpanColumns - 1) : paperWidth;
		const blockWidth = variant === "hero" ? heroSpanColumns === 1 ? paperWidth : columns === 2 ? columnWidth * 1.5 + gap * .5 : heroSpanWidth : columnWidth;
		const paddingY = 0;
		const innerWidth = Math.max(blockWidth - 0, 120);
		const prepareLayoutStart = timing ? nowMs() : 0;
		const measures = lineMeasuresFor(lineMeasures, line.fullText, variant, fontFamily, layoutTheme);
		const { fontPx, lineCount } = chooseSingleLineFontPx(measures, innerWidth, lyricsFontScale, densityScale, fumeTuning.heroScale);
		if (timing) timing.prepareLayoutMs += nowMs() - prepareLayoutStart;
		const lineHeight = Math.round(fontPx * (variant === "hero" ? 1.02 : 1.06));
		const blockGap = variant === "hero" ? Math.max(Math.round(lineHeight * .2), 6) : Math.max(Math.round(lineHeight * .08), 2);
		const blockHeight = 0 + lineCount * lineHeight;
		let x = 0;
		let y = 0;
		const placementStart = timing ? nowMs() : 0;
		if (variant === "hero") {
			if (heroSpanColumns === 1) {
				y = Math.max(...columnHeights);
				x = horizontalMargin;
				columnHeights[0] = y + blockHeight + blockGap;
			} else {
				let bestHeight = Number.POSITIVE_INFINITY;
				let candidateStarts = [];
				for (let startColumn = 0; startColumn <= columns - heroSpanColumns; startColumn += 1) {
					let coveredHeight = 0;
					for (let columnIndex = startColumn; columnIndex < startColumn + heroSpanColumns; columnIndex += 1) coveredHeight = Math.max(coveredHeight, columnHeights[columnIndex] ?? 0);
					if (coveredHeight < bestHeight) {
						bestHeight = coveredHeight;
						candidateStarts = [startColumn];
					} else if (coveredHeight === bestHeight) candidateStarts.push(startColumn);
				}
				const targetStart = candidateStarts.length > 0 ? candidateStarts[heroPlacementTieCursor % candidateStarts.length] : 0;
				heroPlacementTieCursor += 1;
				y = bestHeight;
				x = horizontalMargin + targetStart * (columnWidth + gap) + Math.max((heroSpanWidth - blockWidth) * .5, 0);
				for (let columnIndex = targetStart; columnIndex < targetStart + heroSpanColumns; columnIndex += 1) columnHeights[columnIndex] = y + blockHeight + blockGap;
			}
		} else {
			let targetColumn = 0;
			let minHeight = columnHeights[0] ?? 0;
			const candidateColumns = [0];
			for (let columnIndex = 1; columnIndex < columns; columnIndex += 1) {
				const height = columnHeights[columnIndex] ?? 0;
				if (height < minHeight) {
					minHeight = height;
					candidateColumns.length = 0;
					candidateColumns.push(columnIndex);
				} else if (height === minHeight) candidateColumns.push(columnIndex);
			}
			targetColumn = candidateColumns[bodyColumnTieCursor % candidateColumns.length] ?? 0;
			bodyColumnTieCursor += 1;
			x = horizontalMargin + targetColumn * (columnWidth + gap);
			y = columnHeights[targetColumn];
			columnHeights[targetColumn] = y + blockHeight + blockGap;
		}
		if (timing) timing.placementMs += nowMs() - placementStart;
		if (shouldBuildRenderDetails) {
			const renderDetailsStart = timing ? nowMs() : 0;
			const prepared = prepareLineAt(measures, fontPx);
			const layout = layoutWithLines(prepared, innerWidth, lineHeight);
			const fontSpec = buildFontSpec(fontPx, variant, fontFamily, layoutTheme);
			const { graphemes, segmentMetas } = buildSegmentMetas(prepared);
			const wordRanges = buildWordRangesFromWords(line, graphemes);
			const wordRangeIndexByOffset = buildWordRangeIndexByOffset(graphemes.length, wordRanges);
			const colorRangeIndexByOffset = buildWordRangeIndexByOffset(graphemes.length, wordRanges, "color");
			const renderLines = layout.lines.map((layoutLine, lineIndex) => {
				const start = cursorToGlobalOffset(layoutLine.start, segmentMetas);
				const end = cursorToGlobalOffset(layoutLine.end, segmentMetas);
				const lineGraphemes = splitGraphemes(layoutLine.text);
				return {
					id: `${line.startTime}-${lineIndex}`,
					text: layoutLine.text,
					start,
					end,
					graphemes: lineGraphemes,
					glyphOffsets: buildGlyphOffsets(prepared, segmentMetas, start, lineGraphemes.length),
					segments: buildRenderSegments(prepared, segmentMetas, start, end, fontSpec),
					left: variant === "hero" ? Math.max((blockWidth - layoutLine.width) * .08, 0) : 0,
					top: paddingY + lineIndex * lineHeight,
					width: layoutLine.width
				};
			});
			blocks.push({
				id: `fume-${line.startTime}-${index}`,
				sourceLineIndex: index,
				line,
				variant,
				x,
				y,
				width: blockWidth,
				height: blockHeight,
				innerWidth,
				fontPx,
				lineHeight,
				prepared,
				layout,
				graphemes,
				segmentMetas,
				wordRanges,
				wordRangeIndexByOffset,
				colorRangeIndexByOffset,
				renderLines
			});
			if (timing) timing.renderDetailsMs += nowMs() - renderDetailsStart;
		}
	}
	const articleHeight = Math.max(0, ...columnHeights) + verticalMargin;
	const metrics = {
		width: paperWidth + horizontalMargin * 2,
		height: articleHeight,
		viewportHeight,
		columns,
		gap,
		paperBounds: {
			left: horizontalMargin,
			top: verticalMargin,
			right: horizontalMargin + paperWidth,
			bottom: Math.max(articleHeight - verticalMargin, verticalMargin)
		}
	};
	if (!shouldBuildRenderDetails) return metrics;
	const chronologicalBlocks = [...blocks].sort((left, right) => left.sourceLineIndex - right.sourceLineIndex);
	const blockBySourceLineIndex = /* @__PURE__ */ new Map();
	for (const block of chronologicalBlocks) blockBySourceLineIndex.set(block.sourceLineIndex, block);
	const firstRenderableStartTime = chronologicalBlocks[0]?.line.startTime ?? Number.POSITIVE_INFINITY;
	const lastChronologicalRenderEndTime = chronologicalBlocks.length > 0 ? getLineRenderEndTime(chronologicalBlocks[chronologicalBlocks.length - 1].line) : Number.NEGATIVE_INFINITY;
	return {
		...metrics,
		blocks,
		blockBySourceLineIndex,
		chronologicalBlocks,
		firstRenderableStartTime,
		lastChronologicalRenderEndTime
	};
}
/**
* Lays the whole article out. A generator: it yields after each block of each attempt (dozens of
* attempts, each over every line), so a caller can run it a slice at a time; the article is its
* return value.
*/
function* buildArticleLayout(lines, viewport, layoutTheme, lyricsFontScale, fumeTuning) {
	if (viewport.width <= 0 || viewport.height <= 0 || lines.length === 0) return null;
	const paperWidth = clamp(Math.max(viewport.width * 1.95, viewport.width + 520), 920, 2400);
	const viewportHeight = Math.max(viewport.height, 240);
	const maxColumns = paperWidth >= 1120 ? 4 : paperWidth >= 760 ? 3 : paperWidth >= 500 ? 2 : 1;
	const targetHeight = viewportHeight * 2.45;
	const layoutSeedKey = layoutTheme.name;
	let bestOptions = null;
	let bestScore = Number.POSITIVE_INFINITY;
	const totalStart = nowMs();
	const measureTiming = createFumeLayoutTiming();
	const renderTiming = createFumeLayoutTiming();
	const measureColumnTimings = /* @__PURE__ */ new Map();
	let measureAttemptCount = 0;
	const lineMeasures = /* @__PURE__ */ new Map();
	for (let columns = maxColumns; columns >= 1; columns -= 1) {
		let low = .82;
		let high = 1.42;
		const gap = clamp(Math.round(paperWidth * (columns >= 4 ? .0065 : columns === 3 ? .0085 : .0115)), 6, 14);
		const columnTiming = createFumeLayoutTiming();
		measureColumnTimings.set(columns, columnTiming);
		for (let iteration = 0; iteration < 8; iteration += 1) {
			const densityScale = (low + high) / 2;
			measureAttemptCount += 1;
			const layout = yield* buildArticleLayoutAttempt(lines, viewport, layoutTheme, lyricsFontScale, fumeTuning, {
				paperWidth,
				viewportHeight,
				columns,
				gap,
				densityScale,
				seedKey: `${layoutSeedKey}:${columns}:${paperWidth}`,
				mode: "measure",
				timing: columnTiming
			}, lineMeasures);
			if (!layout) continue;
			const score = Math.abs(layout.height - targetHeight) + (layout.height < targetHeight ? 0 : (layout.height - targetHeight) * .14);
			if (score < bestScore) {
				bestScore = score;
				layout.height;
				bestOptions = {
					paperWidth,
					viewportHeight,
					columns,
					gap,
					densityScale,
					seedKey: `${layoutSeedKey}:${columns}:${paperWidth}`,
					mode: "render",
					timing: renderTiming
				};
			}
			if (layout.height < targetHeight) low = densityScale;
			else high = densityScale;
		}
		measureTiming.lines += columnTiming.lines;
		measureTiming.prepareLayoutMs += columnTiming.prepareLayoutMs;
		measureTiming.placementMs += columnTiming.placementMs;
		measureTiming.renderDetailsMs += columnTiming.renderDetailsMs;
	}
	const renderStart = nowMs();
	const article = bestOptions ? yield* buildArticleLayoutAttempt(lines, viewport, layoutTheme, lyricsFontScale, fumeTuning, bestOptions, lineMeasures) : null;
	nowMs() - renderStart;
	nowMs() - totalStart;
	return article;
}
//#endregion
//#region src/components/visualizer/fume/fumeBlockFrame.ts
/** How strongly active glyphs glow and how much glow passed text keeps, for this theme and tuning. */
var resolveFumeGlowBases = (animationIntensity, glowIntensity) => ({
	activeGlowBoost: (animationIntensity === "chaotic" ? 1.15 : animationIntensity === "calm" ? .72 : .92) * glowIntensity,
	passedGlowBase: (animationIntensity === "chaotic" ? .95 : animationIntensity === "calm" ? .35 : .62) * glowIntensity
});
/** Whether a block's world rect lands within `overscan` px of the viewport under this camera. */
var isFumeBlockOnScreen = (block, camera, viewport, overscan = 180) => {
	const screenScale = camera.scale;
	const screenLeft = viewport.width * .5 + (block.x - camera.x) * screenScale;
	const screenTop = viewport.height * .5 + (block.y - camera.y) * screenScale;
	const screenRight = screenLeft + block.width * screenScale;
	const screenBottom = screenTop + block.height * screenScale;
	return !(screenRight < -overscan || screenLeft > viewport.width + overscan || screenBottom < -overscan || screenTop > viewport.height + overscan);
};
var resolveFumeBlockTiming = (block, time, nextLineStartTime, textHoldRatio) => {
	const waitingOpacity = block.variant === "hero" ? .06 : .035;
	const activeOpacity = block.variant === "hero" ? .985 : .92;
	const effectiveTextHoldStyle = textHoldRatio >= 1 ? "standard" : "dimmed";
	const passedStyle = resolvePassedTextStyle(block.variant, effectiveTextHoldStyle);
	const transitionPassedStyle = resolvePassedTextStyle(block.variant, "standard");
	const baselineOffset = block.lineHeight * (isCJK(block.line.fullText) ? .52 : .5);
	const lineEndTime = getLineRenderEndTime(block.line);
	const linePassCutoffTime = resolveLinePassCutoffTime(block.line, nextLineStartTime);
	const hasRevealCompleted = time >= block.line.endTime;
	const hasPassCutoffReached = time >= linePassCutoffTime;
	const lineDuration = Math.max(lineEndTime - block.line.startTime, .18);
	const colorTrailDuration = clamp(lineDuration * (block.variant === "hero" ? .42 : .52), .45, 1.45);
	return {
		waitingOpacity,
		activeOpacity,
		effectiveTextHoldStyle,
		passedStyle,
		transitionPassedStyle,
		baselineOffset,
		lineEndTime,
		linePassCutoffTime,
		hasRevealCompleted,
		hasPassCutoffReached,
		lineDuration,
		colorTrailDuration,
		staticState: time < block.line.startTime ? "waiting" : time >= lineEndTime + colorTrailDuration ? "passed" : null
	};
};
/**
* The snapshots to draw for a static block, bottom first, with their alpha - one normally, two while a
* dimmed passed block cross-fades from its standard look. `getSnapshot` returns the renderer's cached
* snapshot for a spec, creating it if needed. Null when the main snapshot is unavailable: draw the block
* live instead.
*/
var resolveFumeStaticLayers = (block, timing, { time, theme, passedGlowBase, passedFadeDuration, overviewTextRestoreProgress, snapshotScale }, getSnapshot) => {
	const { staticState, effectiveTextHoldStyle, passedStyle, waitingOpacity, lineEndTime, colorTrailDuration } = timing;
	if (!staticState) return null;
	const cacheStyleKey = staticState === "passed" ? effectiveTextHoldStyle : "base";
	const snapshot = getSnapshot({
		key: `${block.id}:${staticState}:${cacheStyleKey}:${snapshotScale}`,
		fill: staticState === "waiting" ? colorWithAlpha(theme.primaryColor, waitingOpacity) : colorWithAlpha(theme.primaryColor, passedStyle.opacity),
		shadowBlur: staticState === "waiting" ? 0 : (2 + block.fontPx * .1) * .65 * passedGlowBase * passedStyle.glowMultiplier,
		shadowColor: staticState === "waiting" ? "transparent" : colorWithAlpha(theme.primaryColor, passedStyle.shadowAlphaBase)
	});
	if (!snapshot) return null;
	if (staticState === "passed" && effectiveTextHoldStyle === "dimmed") {
		const dimAmount = resolvePassedDimAmount(time, lineEndTime + colorTrailDuration, passedFadeDuration) * (1 - overviewTextRestoreProgress);
		const standardStyle = resolvePassedTextStyle(block.variant, "standard");
		const standardSnapshot = getSnapshot({
			key: `${block.id}:passed:standard:${snapshotScale}`,
			fill: colorWithAlpha(theme.primaryColor, standardStyle.opacity),
			shadowBlur: (2 + block.fontPx * .1) * .65 * passedGlowBase * standardStyle.glowMultiplier,
			shadowColor: colorWithAlpha(theme.primaryColor, standardStyle.shadowAlphaBase)
		});
		if (standardSnapshot) {
			if (dimAmount <= 0) return [{
				snapshot: standardSnapshot,
				alpha: 1
			}];
			if (dimAmount < 1) return [{
				snapshot: standardSnapshot,
				alpha: 1 - dimAmount
			}, {
				snapshot,
				alpha: dimAmount
			}];
		}
	}
	return [{
		snapshot,
		alpha: 1
	}];
};
//#endregion
//#region src/components/visualizer/fume/fumeCanvasText.ts
var buildCanvasFont = (block, theme) => {
	const fontFamily = resolveThemeFontStack(theme);
	return buildFontSpec(block.fontPx, block.variant, fontFamily, theme);
};
var buildTextStyleKey = (fillStyle, shadowBlur, shadowColor) => `${fillStyle}|${shadowColor}|${shadowBlur.toFixed(3)}`;
var roundShadowBlur = (px) => Number.isFinite(px) ? Math.max(0, Math.round(px)) : 0;
var drawRenderTextRun = (context, renderLine, segment, runStart, runEnd, baseX, baseY) => {
	if (!segment.text || runEnd <= runStart) return;
	const segmentRunStart = Math.max(runStart - segment.localStart, 0);
	const segmentRunEnd = Math.min(runEnd - segment.localStart, segment.measuredGlyphOffsets.length - 1);
	const clipLeft = segment.measuredGlyphOffsets[segmentRunStart] ?? resolveRenderLineOffset(renderLine, runStart) - segment.x;
	const clipRight = segment.measuredGlyphOffsets[segmentRunEnd] ?? resolveRenderLineOffset(renderLine, runEnd) - segment.x;
	const clipWidth = Math.max(clipRight - clipLeft, 0);
	if (clipWidth <= 0) return;
	context.save();
	context.beginPath();
	context.rect(baseX + segment.x + clipLeft, baseY - Math.max(clipWidth, 1) - 64, clipWidth, Math.max(128 + clipWidth * 2, 256));
	context.clip();
	context.fillText(segment.text, baseX + segment.x, baseY);
	context.restore();
};
var createStaticBlockSnapshot = (block, theme, fillStyle, shadowBlur = 0, shadowColor = "transparent", rasterScale = clamp(window.devicePixelRatio || 1, 1, 2)) => {
	if (typeof document === "undefined") return null;
	const padding = Math.ceil(Math.max(block.fontPx * .32, shadowBlur + block.fontPx * .08, 4));
	const canvas = document.createElement("canvas");
	canvas.width = Math.max(1, Math.ceil((block.width + padding * 2) * rasterScale));
	canvas.height = Math.max(1, Math.ceil((block.height + padding * 2) * rasterScale));
	const context = canvas.getContext("2d");
	if (!context) return null;
	const baselineOffset = block.lineHeight * (isCJK(block.line.fullText) ? .52 : .5);
	context.setTransform(rasterScale, 0, 0, rasterScale, 0, 0);
	context.font = buildCanvasFont(block, theme);
	context.textAlign = "left";
	context.textBaseline = "middle";
	context.fillStyle = fillStyle;
	context.shadowBlur = shadowBlur;
	context.shadowColor = shadowColor;
	for (const renderLine of block.renderLines) context.fillText(renderLine.text, renderLine.left + padding, renderLine.top + baselineOffset + padding);
	context.shadowBlur = 0;
	context.shadowColor = "transparent";
	return {
		canvas,
		padding
	};
};
/**
* Draws a block that is printing or in its colour trail, glyph by glyph, in world coordinates under the
* current transform: the line glow, each run's colour and glow, and the print stamps.
*/
var drawFumeLiveBlock = (context, block, timing, { time, theme, glowIntensity, activeGlowBoost, passedGlowBase, showPrintStamp }) => {
	const { waitingOpacity, activeOpacity, transitionPassedStyle, baselineOffset, linePassCutoffTime, hasRevealCompleted, hasPassCutoffReached, lineDuration, colorTrailDuration } = timing;
	const printedCount = resolvePrintedGraphemeCount(block.line, block.wordRanges, block.graphemes.length, time);
	const totalGraphemeCount = block.graphemes.length;
	context.save();
	context.font = buildCanvasFont(block, theme);
	context.textAlign = "left";
	context.textBaseline = "middle";
	if (time >= block.line.startTime && time <= linePassCutoffTime) {
		const lineGlowEnvelope = resolveDelayedGlowEnvelope(resolveVisualProgressWithCutoff(block.line.startTime, lineDuration, time, linePassCutoffTime), .8);
		const lineGlowAlpha = ((block.variant === "hero" ? .16 : .12) + lineGlowEnvelope * (block.variant === "hero" ? .26 : .2)) * glowIntensity;
		const lineGlowBlur = ((block.variant === "hero" ? 12 : 8) + lineGlowEnvelope * (block.fontPx * (block.variant === "hero" ? .7 : .52))) * glowIntensity;
		const lineGlowColor = colorWithAlpha(theme.accentColor, lineGlowAlpha);
		context.save();
		context.fillStyle = lineGlowColor;
		setCanvasTextGlow(context, roundShadowBlur(lineGlowBlur), colorWithAlpha(theme.accentColor, lineGlowAlpha * 1.35));
		for (const renderLine of block.renderLines) {
			const glowBaseX = block.x + renderLine.left;
			const glowBaseY = block.y + renderLine.top + baselineOffset;
			for (const segment of renderLine.segments) {
				if (segment.text.trim().length === 0) continue;
				fillGlowText(context, segment.text, glowBaseX + segment.x, glowBaseY);
			}
		}
		context.restore();
	}
	for (const renderLine of block.renderLines) {
		const baseX = block.x + renderLine.left;
		const baseY = block.y + renderLine.top + baselineOffset;
		for (const segment of renderLine.segments) {
			let runStart = -1;
			let runFillStyle = "";
			let runShadowBlur = 0;
			let runShadowColor = "transparent";
			let runStyleKey = "";
			const flushRun = (segmentEnd) => {
				if (runStart < 0 || !runStyleKey || segmentEnd <= runStart) return;
				const localStart = runStart - renderLine.start;
				const localEnd = segmentEnd - renderLine.start;
				const runText = renderLine.graphemes.slice(localStart, localEnd).join("");
				if (!runText || runText.trim().length === 0 && runFillStyle === "") {
					runStart = -1;
					runStyleKey = "";
					return;
				}
				context.fillStyle = runFillStyle;
				setCanvasTextGlow(context, runShadowBlur, runShadowColor);
				drawRenderTextRun(context, renderLine, segment, localStart, localEnd, baseX, baseY);
				clearCanvasTextGlow(context);
				runStart = -1;
				runStyleKey = "";
			};
			for (let globalOffset = segment.start; globalOffset < segment.end; globalOffset += 1) {
				const graphemeIndex = globalOffset - renderLine.start;
				const grapheme = renderLine.graphemes[graphemeIndex];
				const rangeIndex = block.wordRangeIndexByOffset[globalOffset] ?? -1;
				const range = rangeIndex >= 0 ? block.wordRanges[rangeIndex] : null;
				const colorRangeIndex = block.colorRangeIndexByOffset[globalOffset] ?? -1;
				const colorRange = colorRangeIndex >= 0 ? block.wordRanges[colorRangeIndex] : range;
				let alpha = hasRevealCompleted || globalOffset < printedCount ? activeOpacity : printedCount > 0 && globalOffset === printedCount && printedCount < totalGraphemeCount && !hasRevealCompleted && !hasPassCutoffReached ? .82 : waitingOpacity;
				let shadowBlur = 0;
				let shadowColor = "transparent";
				let fillStyle = colorWithAlpha(theme.primaryColor, alpha);
				if (range) {
					const wordDuration = Math.max(range.word.endTime - range.word.startTime, .08);
					const wordProgress = clamp((time - range.word.startTime) / wordDuration, 0, 1);
					const glyphCount = Math.max(range.end - range.start, 1);
					const glyphIndexInRange = globalOffset - range.start;
					const glyphTiming = range.word.syllables?.length ? range.graphemeTimings[Math.min(glyphIndexInRange, Math.max(range.graphemeTimings.length - 1, 0))] : void 0;
					const glyphStartTime = glyphTiming?.startTime ?? range.word.startTime + glyphIndexInRange / glyphCount * wordDuration;
					const glyphEndTime = glyphTiming?.endTime ?? range.word.startTime + (glyphIndexInRange + 1) / glyphCount * wordDuration;
					const glyphDuration = Math.max(glyphEndTime - glyphStartTime, .001);
					const easedGlyphProgress = easeOutCubic(glyphTiming ? clamp((time - glyphStartTime) / glyphDuration + .16, 0, 1) : clamp(wordProgress * glyphCount - glyphIndexInRange + .16, 0, 1));
					const activeColor = getActiveColor((colorRange ?? range).word.text, theme);
					const glyphTrailStart = glyphStartTime + glyphDuration * .18;
					const colorTrailPhase = resolveVisualProgressWithCutoff(glyphTrailStart, colorTrailDuration, time, linePassCutoffTime);
					const colorTrailProgress = Math.pow(colorTrailPhase, 1.35);
					if (hasPassCutoffReached) {
						alpha = mix(activeOpacity, transitionPassedStyle.opacity, colorTrailProgress);
						fillStyle = mixColors(activeColor, theme.primaryColor, .18 + colorTrailProgress * .82, alpha);
						shadowBlur = (2 + block.fontPx * .1) * (1 - colorTrailProgress * .35) * passedGlowBase * transitionPassedStyle.glowMultiplier;
						shadowColor = colorWithAlpha(mixColors(activeColor, theme.primaryColor, .55 + colorTrailProgress * .45), transitionPassedStyle.shadowAlphaBase + (1 - colorTrailProgress) * transitionPassedStyle.shadowAlphaTrail);
					} else if (time < range.word.startTime) {
						alpha = waitingOpacity;
						fillStyle = colorWithAlpha(theme.primaryColor, alpha);
					} else if (time <= glyphTrailStart) {
						alpha = mix(waitingOpacity, activeOpacity, easedGlyphProgress);
						fillStyle = mixColors(theme.primaryColor, activeColor, .22 + easedGlyphProgress * .78, alpha);
						shadowBlur = (4 + block.fontPx * .22) * easedGlyphProgress * activeGlowBoost;
						shadowColor = colorWithAlpha(activeColor, .4 + easedGlyphProgress * .44);
					} else {
						alpha = mix(activeOpacity, transitionPassedStyle.opacity, colorTrailProgress);
						fillStyle = mixColors(activeColor, theme.primaryColor, .18 + colorTrailProgress * .82, alpha);
						shadowBlur = (2 + block.fontPx * .1) * (1 - colorTrailProgress * .35) * passedGlowBase * transitionPassedStyle.glowMultiplier;
						shadowColor = colorWithAlpha(mixColors(activeColor, theme.primaryColor, .55 + colorTrailProgress * .45), transitionPassedStyle.shadowAlphaBase + (1 - colorTrailProgress) * transitionPassedStyle.shadowAlphaTrail);
					}
					if (showPrintStamp && grapheme.trim().length > 0) {
						const glyphWindowDuration = Math.max(wordDuration / glyphCount, .04);
						const activationLeadDuration = clamp(Math.min(glyphWindowDuration * .86, lineDuration * .16), .055, block.variant === "hero" ? .2 : .16);
						const activationReleaseDuration = activationLeadDuration * .42;
						const activationWindowStart = glyphTrailStart - activationLeadDuration;
						const activationWindowEnd = glyphTrailStart + activationReleaseDuration;
						const glyphAdvance = resolveSegmentGlyphAdvance(segment, globalOffset);
						const stampProgress = resolveVisualProgressWithCutoff(activationWindowStart, activationWindowEnd - activationWindowStart, time, linePassCutoffTime);
						if (stampProgress > 0 && stampProgress < 1) {
							const glyphTrailPhase = resolveVisualProgressWithCutoff(glyphTrailStart, Math.max(activationWindowEnd - glyphTrailStart, .001), time, linePassCutoffTime);
							const isDropping = glyphTrailPhase <= 0;
							const dropProgress = isDropping ? easeOutCubic(resolveVisualProgressWithCutoff(activationWindowStart, Math.max(glyphTrailStart - activationWindowStart, .001), time, linePassCutoffTime)) : 1;
							const fadeProgress = isDropping ? 0 : easeInOutCubic(glyphTrailPhase);
							const blockPulse = isDropping ? mix(.18, 1, Math.pow(dropProgress, .78)) : Math.pow(1 - fadeProgress, 1.2);
							const glyphVisualWidth = Math.max(glyphAdvance * .88, isCJK(grapheme) ? block.fontPx * .56 : block.fontPx * .38);
							const blockCenterX = baseX + segment.x + resolveSegmentGlyphOffset(segment, globalOffset) + glyphAdvance * .5;
							const dropDistance = block.lineHeight * (block.variant === "hero" ? .24 : .2);
							const activationBlockAlpha = blockPulse * (block.variant === "hero" ? .82 : .72);
							const activationBlockWidth = glyphVisualWidth + block.fontPx * (block.variant === "hero" ? .18 : .12);
							const activationBlockHeight = block.fontPx * (block.variant === "hero" ? .72 : .62);
							const activationBlockY = baseY - block.fontPx * .38 - mix(dropDistance, 0, dropProgress);
							const activationBlockBlur = (8 + block.fontPx * .24) * blockPulse * activeGlowBoost;
							if (activationBlockWidth > 0) {
								const blockLeft = blockCenterX - activationBlockWidth * .5;
								context.save();
								context.fillStyle = colorWithAlpha(activeColor, activationBlockAlpha);
								context.shadowBlur = activationBlockBlur;
								context.shadowColor = colorWithAlpha(activeColor, .56 * blockPulse);
								context.fillRect(blockLeft, activationBlockY - activationBlockHeight * .5, activationBlockWidth, activationBlockHeight);
								context.restore();
							}
						}
					}
				}
				if (alpha <= .002) {
					flushRun(globalOffset);
					continue;
				}
				shadowBlur = roundShadowBlur(shadowBlur);
				const styleKey = buildTextStyleKey(fillStyle, shadowBlur, shadowColor);
				if (runStart < 0) {
					runStart = globalOffset;
					runFillStyle = fillStyle;
					runShadowBlur = shadowBlur;
					runShadowColor = shadowColor;
					runStyleKey = styleKey;
					continue;
				}
				if (styleKey !== runStyleKey) {
					flushRun(globalOffset);
					runStart = globalOffset;
					runFillStyle = fillStyle;
					runShadowBlur = shadowBlur;
					runShadowColor = shadowColor;
					runStyleKey = styleKey;
				}
			}
			flushRun(segment.end);
		}
	}
	context.restore();
};
//#endregion
//#region src/components/visualizer/fume/fumeLiveRaster.ts
var LIVE_IDLE_MS = 5e3;
/** Canvas capacity grows in steps of this many device pixels, so a zoom does not reallocate every frame. */
var LIVE_CANVAS_GRANULE = 256;
/** Raster levels per octave: the text is shrunk by at most 2^(1/48), 1.5%. */
var LIVE_RASTER_LEVELS_PER_OCTAVE = 48;
/** The smallest raster level at or above `scale`. */
var resolveLiveRasterScale = (scale) => 2 ** (Math.ceil(Math.log2(Math.max(scale, .001)) * LIVE_RASTER_LEVELS_PER_OCTAVE - 1e-9) / LIVE_RASTER_LEVELS_PER_OCTAVE);
var FumeLiveRaster = class {
	constructor() {
		this.canvases = /* @__PURE__ */ new Map();
	}
	draw(block, timing, params, { deviceScale, visible }, now) {
		const scale = resolveLiveRasterScale(deviceScale);
		const glowReach = (12 + block.fontPx * .7) * Math.max(params.glowIntensity, 1) * 1.5;
		const pad = Math.ceil(block.lineHeight * .5 + glowReach / Math.max(scale, .01));
		const left = Math.max(block.x - pad, visible.left);
		const top = Math.max(block.y - pad, visible.top);
		const right = Math.min(block.x + block.width + pad, visible.right);
		const bottom = Math.min(block.y + block.height + pad, visible.bottom);
		if (right <= left || bottom <= top) return null;
		const width = Math.max(1, Math.ceil((right - left) * scale));
		const height = Math.max(1, Math.ceil((bottom - top) * scale));
		const live = this.ensure(block.id, width, height);
		const { context } = live;
		context.setTransform(1, 0, 0, 1, 0, 0);
		context.clearRect(0, 0, Math.max(live.usedWidth, width), Math.max(live.usedHeight, height));
		context.setTransform(scale, 0, 0, scale, -left * scale, -top * scale);
		drawFumeLiveBlock(context, block, timing, params);
		live.usedWidth = width;
		live.usedHeight = height;
		live.lastUsed = now;
		return {
			canvas: live.canvas,
			width,
			height,
			x: left,
			y: top,
			worldWidth: width / scale,
			worldHeight: height / scale
		};
	}
	ensure(id, width, height) {
		const current = this.canvases.get(id);
		if (current && current.canvas.width >= width && current.canvas.height >= height) return current;
		const canvas = current?.canvas ?? document.createElement("canvas");
		canvas.width = Math.ceil(Math.max(width, current?.canvas.width ?? 0) / LIVE_CANVAS_GRANULE) * LIVE_CANVAS_GRANULE;
		canvas.height = Math.ceil(Math.max(height, current?.canvas.height ?? 0) / LIVE_CANVAS_GRANULE) * LIVE_CANVAS_GRANULE;
		const context = canvas.getContext("2d");
		if (!context) throw new Error("Fume live text canvas is unavailable");
		const live = {
			canvas,
			context,
			lastUsed: 0,
			usedWidth: 0,
			usedHeight: 0
		};
		this.canvases.set(id, live);
		return live;
	}
	/** Releases canvases of blocks that have not been live for a while. */
	sweep(now) {
		for (const [id, live] of this.canvases) {
			if (now - live.lastUsed <= LIVE_IDLE_MS) continue;
			live.canvas.width = 0;
			live.canvas.height = 0;
			this.canvases.delete(id);
		}
	}
	clear() {
		this.sweep(Number.POSITIVE_INFINITY);
	}
};
//#endregion
//#region src/components/visualizer/fume/fumeStage.ts
var readFumeAudioLevels = ({ audioPower, audioBands }) => ({
	power: audioPower.get(),
	bass: audioBands.bass.get(),
	lowMid: audioBands.lowMid.get(),
	mid: audioBands.mid.get(),
	vocal: audioBands.vocal.get(),
	treble: audioBands.treble.get()
});
//#endregion
//#region src/components/visualizer/fume/useFumeCanvasStage.ts
/** A snapshot unused this long is released; it is cheap to draw again. */
var SNAPSHOT_IDLE_MS = 15e3;
var useFumeCanvasStage = (canvasRef, scene, driver, paused, renderScale = 1) => {
	const staticBlockSnapshotCacheRef = (0, import_react.useRef)(/* @__PURE__ */ new Map());
	const liveRasterRef = (0, import_react.useRef)(null);
	const { article, theme } = scene;
	(0, import_react.useEffect)(() => () => {
		liveRasterRef.current?.clear();
		releaseSnapshots(staticBlockSnapshotCacheRef.current, Number.POSITIVE_INFINITY);
	}, []);
	(0, import_react.useEffect)(() => {
		releaseSnapshots(staticBlockSnapshotCacheRef.current, Number.POSITIVE_INFINITY);
	}, [
		article,
		theme.name,
		theme.primaryColor,
		theme.secondaryColor,
		theme.accentColor,
		theme.fontStyle,
		theme.fontFamily,
		theme.fontFamilyStack
	]);
	(0, import_react.useEffect)(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;
		const context = canvas.getContext("2d");
		if (!context) return;
		const { lines, viewport, backgroundScene, overviewCamera, overviewStartTime, passedFadeDuration, cameraSpeed, cameraTrackingMode, glowIntensity, backgroundObjectOpacity, showPrintStamp, textHoldRatio, showText, staticMode } = scene;
		const { currentTime, cameraState } = driver;
		liveRasterRef.current ??= new FumeLiveRaster();
		const liveRaster = liveRasterRef.current;
		let hasPrintedContent = false;
		const width = Math.max(Math.floor(viewport.width), 1);
		const height = Math.max(Math.floor(viewport.height), 1);
		const resolveStagePixelRatio = () => resolveLyricPixelRatio(window.devicePixelRatio || 1, renderScale);
		const resolveSnapshotScale = () => resolveLyricPixelRatio(clamp(window.devicePixelRatio || 1, 1, 2), renderScale);
		const dpr = resolveStagePixelRatio();
		if (canvas.width !== Math.floor(width * dpr) || canvas.height !== Math.floor(height * dpr)) {
			canvas.width = Math.floor(width * dpr);
			canvas.height = Math.floor(height * dpr);
			canvas.style.width = `${width}px`;
			canvas.style.height = `${height}px`;
		}
		context.setTransform(dpr, 0, 0, dpr, 0, 0);
		context.clearRect(0, 0, width, height);
		syncFumeCameraToArticle(cameraState, article);
		let frameId = 0;
		let lastFrameAt = null;
		const draw = () => {
			const now = performance.now();
			const dt = lastFrameAt === null ? 1 / 60 : clamp((now - lastFrameAt) / 1e3, 1 / 240, .05);
			lastFrameAt = now;
			const currentWidth = Math.max(Math.floor(viewport.width), 1);
			const currentHeight = Math.max(Math.floor(viewport.height), 1);
			const currentDpr = resolveStagePixelRatio();
			if (canvas.width !== Math.floor(currentWidth * currentDpr) || canvas.height !== Math.floor(currentHeight * currentDpr)) {
				canvas.width = Math.floor(currentWidth * currentDpr);
				canvas.height = Math.floor(currentHeight * currentDpr);
				canvas.style.width = `${currentWidth}px`;
				canvas.style.height = `${currentHeight}px`;
			}
			context.setTransform(currentDpr, 0, 0, currentDpr, 0, 0);
			context.clearRect(0, 0, currentWidth, currentHeight);
			const time = currentTime.get();
			const viewportCenterX = viewport.width * .5;
			const viewportCenterY = viewport.height * .5;
			const fumeBackgroundAudioLevels = readFumeAudioLevels(driver);
			if (!article) {
				if (!staticMode) {
					context.save();
					context.translate(viewportCenterX, viewportCenterY);
					context.translate(-backgroundScene.width * .5, -backgroundScene.height * .5);
					drawFumeBackground({
						context,
						scene: backgroundScene,
						theme,
						time: time + now * 18e-5,
						audioLevels: fumeBackgroundAudioLevels,
						objectOpacityMultiplier: backgroundObjectOpacity * 2
					});
					context.restore();
				}
				if (!paused) frameId = window.requestAnimationFrame(draw);
				return;
			}
			if (!hasPrintedContent && time >= article.firstRenderableStartTime) {
				hasPrintedContent = true;
				driver.onPrintedContent();
			}
			const { overviewTextRestoreProgress } = stepFumeCamera(cameraState, {
				article,
				time,
				now,
				dt,
				lineIndex: driver.getLineIndex(),
				viewport,
				overviewCamera,
				overviewStartTime,
				cameraSpeed,
				cameraTrackingMode,
				staticMode,
				animationIntensity: theme.animationIntensity
			});
			const camera = cameraState.camera;
			const screenScale = camera.scale;
			if (!staticMode) {
				const { backgroundCenterX, backgroundCenterY, backgroundCameraX, backgroundCameraY, backgroundScale } = resolveFumeBackgroundView(backgroundScene, camera, viewport);
				context.save();
				context.translate(viewportCenterX, viewportCenterY);
				context.scale(backgroundScale, backgroundScale);
				context.translate(-backgroundCameraX, -backgroundCameraY);
				drawFumeBackground({
					context,
					scene: backgroundScene,
					theme,
					time,
					audioLevels: fumeBackgroundAudioLevels,
					objectOpacityMultiplier: backgroundObjectOpacity * 2,
					parallax: {
						cameraX: backgroundCameraX,
						cameraY: backgroundCameraY,
						originX: backgroundCenterX,
						originY: backgroundCenterY,
						strength: .72
					}
				});
				context.restore();
			}
			context.save();
			context.translate(viewportCenterX, viewportCenterY);
			context.scale(screenScale, screenScale);
			context.translate(-camera.x, -camera.y);
			const { activeGlowBoost, passedGlowBase } = resolveFumeGlowBases(theme.animationIntensity, glowIntensity);
			const liveParams = {
				time,
				theme,
				glowIntensity,
				activeGlowBoost,
				passedGlowBase,
				showPrintStamp
			};
			const staticLayerInput = {
				time,
				theme,
				passedGlowBase,
				passedFadeDuration,
				overviewTextRestoreProgress,
				snapshotScale: resolveSnapshotScale()
			};
			const rasterLive = isGlowBlurQuantized();
			const margin = 32 / screenScale;
			const liveFrame = {
				deviceScale: screenScale * currentDpr,
				visible: {
					left: camera.x - viewportCenterX / screenScale - margin,
					top: camera.y - viewportCenterY / screenScale - margin,
					right: camera.x + viewportCenterX / screenScale + margin,
					bottom: camera.y + viewportCenterY / screenScale + margin
				}
			};
			if (showText) for (const block of article.blocks) {
				if (!isFumeBlockOnScreen(block, camera, viewport)) continue;
				const timing = resolveFumeBlockTiming(block, time, lines[block.sourceLineIndex + 1]?.startTime ?? null, textHoldRatio);
				const layers = resolveFumeStaticLayers(block, timing, staticLayerInput, (spec) => {
					let entry = staticBlockSnapshotCacheRef.current.get(spec.key);
					if (!entry) {
						const snapshot = createStaticBlockSnapshot(block, theme, spec.fill, spec.shadowBlur, spec.shadowColor, staticLayerInput.snapshotScale);
						if (!snapshot) return void 0;
						entry = {
							snapshot,
							lastUsed: now
						};
						staticBlockSnapshotCacheRef.current.set(spec.key, entry);
					}
					entry.lastUsed = now;
					return entry.snapshot;
				});
				if (layers) {
					for (const { snapshot, alpha } of layers) {
						context.globalAlpha = alpha;
						context.drawImage(snapshot.canvas, block.x - snapshot.padding, block.y - snapshot.padding, block.width + snapshot.padding * 2, block.height + snapshot.padding * 2);
					}
					context.globalAlpha = 1;
					continue;
				}
				if (!rasterLive) {
					drawFumeLiveBlock(context, block, timing, liveParams);
					continue;
				}
				const image = liveRaster.draw(block, timing, liveParams, liveFrame, now);
				if (image) context.drawImage(image.canvas, 0, 0, image.width, image.height, image.x, image.y, image.worldWidth, image.worldHeight);
			}
			context.restore();
			liveRaster.sweep(now);
			releaseSnapshots(staticBlockSnapshotCacheRef.current, now);
			if (!paused) frameId = window.requestAnimationFrame(draw);
		};
		draw();
		return () => {
			window.cancelAnimationFrame(frameId);
			lastFrameAt = null;
		};
	}, [
		article,
		canvasRef,
		driver,
		paused,
		renderScale,
		scene,
		theme
	]);
};
/** Releases snapshots idle for longer than SNAPSHOT_IDLE_MS (all of them for `now` = Infinity). */
var releaseSnapshots = (cache, now) => {
	for (const [key, entry] of cache) {
		if (now - entry.lastUsed <= SNAPSHOT_IDLE_MS) continue;
		entry.snapshot.canvas.width = 0;
		entry.snapshot.canvas.height = 0;
		cache.delete(key);
	}
};
//#endregion
//#region src/components/visualizer/fume/VisualizerFume.tsx
var import_jsx_runtime = require_jsx_runtime();
var FUME_LAYOUT_CACHE_SIZE = 4;
var fumeLayoutCache = /* @__PURE__ */ new Map();
var keepFumeLayout = (key, article) => {
	fumeLayoutCache.delete(key);
	fumeLayoutCache.set(key, article);
	if (fumeLayoutCache.size > FUME_LAYOUT_CACHE_SIZE) fumeLayoutCache.delete(fumeLayoutCache.keys().next().value);
};
var LAYOUT_REBUILD_DEBOUNCE_MS = 96;
var VisualizerFume = (props) => {
	const { currentTime, currentLineIndex, lines, theme, subtitleTheme, audioPower, audioBands, showText = true, seed, staticMode = false, lyricsFontScale = 1, subtitleFontScale = 1, fumeTuning, subtitleOverlayOpacity, subtitleOverlayBackground, subtitleUpcomingLyricsBlur, isPlayerChromeHidden = false, hideTranslationSubtitle = false, subtitleOverlayLayout, paused = false, isPreviewMode = false } = props;
	const viewportRef = (0, import_react.useRef)(null);
	const canvasRef = (0, import_react.useRef)(null);
	const currentLineIndexRef = (0, import_react.useRef)(currentLineIndex);
	const cameraStateRef = (0, import_react.useRef)(createFumeCameraState());
	const layoutBuildVersionRef = (0, import_react.useRef)(0);
	const hasResolvedArticleRef = (0, import_react.useRef)(false);
	const [viewport, setViewport] = (0, import_react.useState)({
		width: 0,
		height: 0
	});
	const [article, setArticle] = (0, import_react.useState)(null);
	const [isLayoutPending, setIsLayoutPending] = (0, import_react.useState)(false);
	const [hasPrintedContent, setHasPrintedContent] = (0, import_react.useState)(false);
	const hasPrintedContentRef = (0, import_react.useRef)(false);
	const firstFrameDrawn = useFirstFrameDrawn();
	(0, import_react.useEffect)(() => {
		currentLineIndexRef.current = currentLineIndex;
	}, [currentLineIndex]);
	(0, import_react.useEffect)(() => {
		const element = viewportRef.current;
		if (!element) return;
		const observer = new ResizeObserver((entries) => {
			const entry = entries[0];
			if (!entry) return;
			const nextWidth = entry.contentRect.width;
			const nextHeight = entry.contentRect.height;
			setViewport((previous) => previous.width === nextWidth && previous.height === nextHeight ? previous : {
				width: nextWidth,
				height: nextHeight
			});
		});
		observer.observe(element);
		return () => observer.disconnect();
	}, []);
	const runtime = (0, import_react.useMemo)(() => {
		const activeLine = lines[currentLineIndex] ?? null;
		const timeNow = currentTime.get();
		const recentCompletedLine = getRecentCompletedLine({
			lines,
			currentLineIndex,
			currentTime: timeNow,
			getLineEndTime: getLineRenderEndTime
		});
		return {
			activeLine,
			recentCompletedLine,
			nextLines: getSubtitleNextLines(lines, currentLineIndex, recentCompletedLine)
		};
	}, [currentLineIndex, lines]);
	const resolvedFumeTuning = (0, import_react.useMemo)(() => ({
		render: fumeTuning?.render ?? DEFAULT_FUME_TUNING.render,
		hidePrintSymbols: fumeTuning?.hidePrintSymbols ?? DEFAULT_FUME_TUNING.hidePrintSymbols,
		disableGeometricBackground: fumeTuning?.disableGeometricBackground ?? DEFAULT_FUME_TUNING.disableGeometricBackground,
		backgroundObjectOpacity: clamp(fumeTuning?.backgroundObjectOpacity ?? DEFAULT_FUME_TUNING.backgroundObjectOpacity, 0, 1),
		textHoldRatio: clamp(fumeTuning?.textHoldRatio ?? DEFAULT_FUME_TUNING.textHoldRatio, 0, 1),
		cameraTrackingMode: fumeTuning?.cameraTrackingMode === "stepped" || fumeTuning?.cameraTrackingMode === "smooth" ? fumeTuning.cameraTrackingMode : DEFAULT_FUME_TUNING.cameraTrackingMode,
		cameraSpeed: clamp(fumeTuning?.cameraSpeed ?? DEFAULT_FUME_TUNING.cameraSpeed, .55, 1.85),
		glowIntensity: clamp(fumeTuning?.glowIntensity ?? DEFAULT_FUME_TUNING.glowIntensity, 0, 1.8),
		heroScale: clamp(fumeTuning?.heroScale ?? DEFAULT_FUME_TUNING.heroScale, .82, 1.32)
	}), [fumeTuning]);
	const layoutTheme = (0, import_react.useMemo)(() => ({
		name: theme.name,
		fontStyle: theme.fontStyle,
		fontFamily: theme.fontFamily,
		fontFamilyStack: theme.fontFamilyStack,
		fontWeight: theme.fontWeight
	}), [
		theme.fontFamily,
		theme.fontFamilyStack,
		theme.fontStyle,
		theme.fontWeight,
		theme.name
	]);
	const layoutFumeTuning = (0, import_react.useMemo)(() => ({
		...DEFAULT_FUME_TUNING,
		heroScale: resolvedFumeTuning.heroScale
	}), [resolvedFumeTuning.heroScale]);
	(0, import_react.useEffect)(() => {
		const requestVersion = layoutBuildVersionRef.current + 1;
		layoutBuildVersionRef.current = requestVersion;
		if (viewport.width <= 0 || viewport.height <= 0 || lines.length === 0) {
			hasResolvedArticleRef.current = false;
			setArticle(null);
			setIsLayoutPending(false);
			if (lines.length === 0) firstFrameDrawn();
			return;
		}
		setIsLayoutPending(true);
		let rafId = 0;
		let timeoutId = 0;
		let stopLayout = null;
		const delay = hasResolvedArticleRef.current ? LAYOUT_REBUILD_DEBOUNCE_MS : 0;
		rafId = window.requestAnimationFrame(() => {
			timeoutId = window.setTimeout(() => {
				if (layoutBuildVersionRef.current !== requestVersion) return;
				const layoutCacheKey = buildLayoutCacheKey(lines, viewport, layoutTheme, lyricsFontScale, layoutFumeTuning);
				const applyArticle = (nextArticle) => {
					if (layoutBuildVersionRef.current !== requestVersion) return;
					keepFumeLayout(layoutCacheKey, nextArticle);
					hasResolvedArticleRef.current = nextArticle !== null;
					setArticle(nextArticle);
					setIsLayoutPending(false);
					if (!nextArticle) firstFrameDrawn();
				};
				if (fumeLayoutCache.has(layoutCacheKey)) {
					applyArticle(fumeLayoutCache.get(layoutCacheKey) ?? null);
					return;
				}
				stopLayout = runLayoutInSlices(buildArticleLayout(lines, viewport, layoutTheme, lyricsFontScale, layoutFumeTuning), applyArticle);
			}, delay);
		});
		return () => {
			window.cancelAnimationFrame(rafId);
			window.clearTimeout(timeoutId);
			stopLayout?.();
		};
	}, [
		firstFrameDrawn,
		layoutFumeTuning,
		layoutTheme,
		lines,
		lyricsFontScale,
		viewport
	]);
	const lastRenderableLine = (0, import_react.useMemo)(() => {
		for (let index = lines.length - 1; index >= 0; index -= 1) {
			const line = lines[index];
			if (line?.fullText.trim().length) return line;
		}
		return null;
	}, [lines]);
	const overviewStartTime = (0, import_react.useMemo)(() => {
		if (!lastRenderableLine) return Number.POSITIVE_INFINITY;
		const lineStartTime = lastRenderableLine.startTime;
		const lineRenderEndTime = getLineRenderEndTime(lastRenderableLine);
		return lineStartTime + Math.max(lineRenderEndTime - lineStartTime, 0) * .5;
	}, [lastRenderableLine]);
	const backgroundScene = (0, import_react.useMemo)(() => buildFumeBackgroundScene({
		viewport,
		world: {
			width: article?.width ?? Math.max(viewport.width * 1.8, viewport.width),
			height: article?.height ?? Math.max(viewport.height * 1.8, viewport.height)
		},
		paperBounds: article?.paperBounds,
		seed: `${seed ?? "fume"}:${theme.name}`
	}), [
		article?.height,
		article?.paperBounds,
		article?.width,
		seed,
		theme.name,
		viewport
	]);
	const overviewCamera = (0, import_react.useMemo)(() => article ? resolveArticleOverviewCamera(article, viewport) : null, [article, viewport]);
	const cameraSpeed = resolvedFumeTuning.cameraSpeed;
	const glowIntensity = resolvedFumeTuning.glowIntensity;
	const backgroundObjectOpacity = resolvedFumeTuning.backgroundObjectOpacity;
	const showPrintStamp = !resolvedFumeTuning.hidePrintSymbols;
	const textHoldRatio = resolvedFumeTuning.textHoldRatio;
	const passedFadeDuration = (0, import_react.useMemo)(() => resolveFumePassedFadeDuration(lines, textHoldRatio), [lines, textHoldRatio]);
	const translationFontSize = `clamp(${(1.05 * lyricsFontScale).toFixed(3)}rem, ${(2.2 * lyricsFontScale).toFixed(3)}vw, ${(1.2 * lyricsFontScale).toFixed(3)}rem)`;
	const upcomingFontSize = `clamp(${(.875 * lyricsFontScale).toFixed(3)}rem, ${(1.8 * lyricsFontScale).toFixed(3)}vw, ${(1 * lyricsFontScale).toFixed(3)}rem)`;
	(0, import_react.useEffect)(() => {
		hasPrintedContentRef.current = false;
		setHasPrintedContent(false);
	}, [article]);
	const stageScene = (0, import_react.useMemo)(() => ({
		article,
		lines,
		theme,
		viewport,
		backgroundScene,
		overviewCamera,
		overviewStartTime,
		passedFadeDuration,
		cameraSpeed,
		cameraTrackingMode: resolvedFumeTuning.cameraTrackingMode,
		glowIntensity,
		backgroundObjectOpacity,
		showPrintStamp,
		textHoldRatio,
		showText,
		staticMode
	}), [
		article,
		backgroundObjectOpacity,
		backgroundScene,
		cameraSpeed,
		glowIntensity,
		lines,
		overviewCamera,
		overviewStartTime,
		passedFadeDuration,
		resolvedFumeTuning.cameraTrackingMode,
		showPrintStamp,
		showText,
		staticMode,
		textHoldRatio,
		theme,
		viewport
	]);
	const stageDriver = (0, import_react.useMemo)(() => ({
		currentTime,
		audioPower,
		audioBands,
		cameraState: cameraStateRef.current,
		getLineIndex: () => currentLineIndexRef.current,
		onPrintedContent: () => {
			if (hasPrintedContentRef.current) return;
			hasPrintedContentRef.current = true;
			setHasPrintedContent(true);
		}
	}), [
		audioBands,
		audioPower,
		currentTime
	]);
	const renderQuality = useLyricRenderQuality(fumeTuning?.render);
	useFumeCanvasStage(canvasRef, stageScene, stageDriver, paused, isPreviewMode ? 1 : renderQuality.scale);
	(0, import_react.useEffect)(() => {
		if (article) firstFrameDrawn();
	}, [article, firstFrameDrawn]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(VisualizerShell, {
		theme,
		audioPower,
		audioBands,
		sharedProps: {
			...props,
			background: fumeBackgroundConfig(props)
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			ref: viewportRef,
			className: "relative z-10 h-full w-full pointer-events-none",
			children: [(article || lines.length === 0) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				initial: false,
				animate: {
					opacity: 1,
					scale: article && showText ? hasPrintedContent ? 1 : .985 : 1
				},
				transition: {
					duration: .45,
					ease: "easeOut"
				},
				className: "absolute left-1/2 top-0 -translate-x-1/2",
				style: {
					width: viewport.width,
					height: viewport.height
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
					ref: canvasRef,
					className: "absolute inset-0 h-full w-full"
				})
			}), isLayoutPending && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				["data-picture-arriving"]: "",
				initial: { opacity: 0 },
				animate: { opacity: 1 },
				exit: { opacity: 0 },
				className: "absolute inset-0 flex items-center justify-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex min-w-40 flex-col items-center gap-4 rounded-3xl border px-6 py-5",
					style: {
						backgroundColor: theme.backgroundColor,
						borderColor: colorWithAlpha(theme.secondaryColor, .24),
						boxShadow: `0 18px 60px ${colorWithAlpha(theme.backgroundColor, .52)}`
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hourglass, {
						size: 24,
						className: "animate-pulse",
						style: { color: colorWithAlpha(theme.primaryColor, .78) }
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex w-28 flex-col gap-2.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-2 rounded-full animate-pulse",
								style: { backgroundColor: colorWithAlpha(theme.primaryColor, .32) }
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-2 rounded-full animate-pulse",
								style: {
									width: "78%",
									backgroundColor: colorWithAlpha(theme.primaryColor, .22)
								}
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-2 rounded-full animate-pulse",
								style: {
									width: "56%",
									backgroundColor: colorWithAlpha(theme.secondaryColor, .2)
								}
							})
						]
					})]
				})
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VisualizerSubtitleOverlay, {
			showText,
			activeLine: runtime.activeLine,
			recentCompletedLine: runtime.recentCompletedLine,
			nextLines: runtime.nextLines,
			theme,
			subtitleTheme,
			translationFontSize,
			upcomingFontSize,
			subtitleOverlayOpacity,
			subtitleOverlayBackground,
			subtitleUpcomingLyricsBlur,
			subtitleFontScale,
			isPlayerChromeHidden,
			hideTranslationSubtitle,
			subtitleOverlayLayout
		})]
	});
};
//#endregion
export { VisualizerFume as default };
