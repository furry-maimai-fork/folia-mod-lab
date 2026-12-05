import { n as mixColors, r as parseColorChannels } from "./colorMix-18bH04yK.js";
import { r as getDrumHits } from "./drumHits-c3jXkrFr.js";
import { u as resolveLyricPixelRatio } from "./lyricRenderQuality-DBrYt9RT.js";
import { n as BEAT_EFFECT_IDS } from "./beatEffects-C9kXXtqz.js";
import { a as visualizerHash01, r as hashVisualizerSeed } from "./visualizerSeedHash-QUinXl6C.js";
import { i as prepareWithSegments, n as layoutWithLines } from "./layout-XOiwsFxG.js";
import { Bn as getBeatFxHeard, E as prepareWordColorMatchers, F as resolveThemeFontStack, I as resolveThemeFontWeight, In as getBeatEffectStrength, T as buildWordColorRangesFromMatchers, _t as easeTemperaInOut, cn as snapResolutionToTexturePool, gt as easeTemperaEnter, ht as clamp01$2, mt as buildTemperaImageLayer, pt as resolveTemperaPalette, vt as easeTemperaSoftBack } from "./stage-BQwVm3pe.js";
import { a as loadPixi, i as linkPixiPrograms, n as PixiSceneCache, r as makePixiContext, t as PIXI_FILTER_VERTEX } from "./pixiFilterVertex-CZzI9yZf.js";
import { i as unloadPixiDisplayTree, n as destroyPixiDisplayTree, r as setPixiDisplayTreeVisibility, t as destroyPixiContainerChildren } from "./pixiDisplayResources-DebuT7OS.js";
import { t as PixiSongSwap } from "./pixiSongSwap-DVQSKkLr.js";
import { r as createSonnetPostProcessFilters } from "./sonnetPostProcess-gfoZBhI0.js";
import { n as findTemperaParagraphIndexAtTime, r as resolveTemperaShotProfile } from "./VisualizerTempera-C9w3aC8i.js";
//#region src/components/visualizer/tempera/temperaEnterStyles.ts
var TEMPERA_ENTER_STYLES = [
	"slide",
	"from-left",
	"from-right",
	"from-above",
	"from-below",
	"swing",
	"stamp"
];
var directional = (input, travel, uniform, dirX, dirY, rotationScale) => {
	const magnitude = Math.hypot(input.enterX, input.enterY);
	const length = Math.hypot(dirX, dirY) || 1;
	return {
		x: dirX / length * magnitude * travel,
		y: dirY / length * magnitude * travel,
		rotation: input.enterRotation * rotationScale * travel,
		scaleX: uniform,
		scaleY: uniform,
		echo: travel
	};
};
/**
* Resolves one style's offset/rotation/scale at a point in its entrance.
* `travel` runs 1 -> 0 across the window and `linear` is the raw 0 -> 1 progress; styles that
* need their own curve re-ease `linear` rather than reusing the shared travel.
*/
var resolveTemperaEnterFrame = (style, input, travel, linear) => {
	const settle = easeTemperaSoftBack(linear);
	const uniform = input.enterScale + (1 - input.enterScale) * settle;
	switch (style) {
		case "from-left": return directional(input, travel, uniform, -1, .12, .4);
		case "from-right": return directional(input, travel, uniform, 1, -.12, .4);
		case "from-above": return directional(input, travel, uniform, .12, -1, .4);
		case "from-below": return directional(input, travel, uniform, -.12, 1, .4);
		case "swing": return {
			x: input.enterX * .6 * travel,
			y: input.enterY * .6 * travel,
			rotation: (input.enterRotation + Math.sign(input.enterRotation || 1) * .95) * travel,
			scaleX: uniform,
			scaleY: uniform,
			echo: travel * .8
		};
		case "stamp": return {
			x: 0,
			y: 0,
			rotation: input.enterRotation * .6 * travel,
			scaleX: 1 + travel * .7,
			scaleY: 1 + travel * .7,
			echo: 0
		};
		default: return {
			x: input.enterX * travel,
			y: input.enterY * travel,
			rotation: input.enterRotation * travel,
			scaleX: uniform,
			scaleY: uniform,
			echo: travel
		};
	}
};
//#endregion
//#region src/components/visualizer/tempera/temperaMotion.ts
var CURRENT_EMPHASIS = .05;
/** How long the sung swell takes to fall away once the glyph is done. */
var EMPHASIS_DECAY = .26;
var ECHO_ALPHA = .5;
/**
* Longest window the *reveal* - opacity and the motion echo - is allowed to run over.
*
* The settle window itself is stretched to the end of the glyph's line so the block is still
* easing into place as the line finishes. Fading in and trailing ghost copies over that whole
* stretch would be a different thing entirely: the type has to be readable while it travels,
* and an echo that outlives the opening reads as a smear rather than as motion. This is the
* cap the settle window used to carry, so any entrance short enough to predate the stretch
* behaves exactly as it did.
*/
var MAX_REVEAL_WINDOW = 1.35;
/** How much wider the sung block gets. Deliberately small: this is tracking, not drift. */
var RELEASE_TRACKING = .055;
var resolveTemperaGlyphMotion = (glyph, time, motion) => {
	const window = Math.max(glyph.settleTime - glyph.startTime, .08);
	const linear = clamp01$2((time - glyph.startTime) / window);
	const travel = 1 - easeTemperaEnter(linear);
	const entrance = resolveTemperaEnterFrame(glyph.enterStyle, glyph, travel, linear);
	const reveal = clamp01$2((time - glyph.startTime) / Math.min(window, MAX_REVEAL_WINDOW));
	const alpha = easeTemperaInOut(clamp01$2(reveal * 2.4));
	const sungWindow = glyph.endTime - glyph.startTime;
	const attack = Math.min(.12, sungWindow * .5);
	const emphasis = sungWindow <= 0 ? 0 : easeTemperaInOut(clamp01$2((time - glyph.startTime) / Math.max(attack, .02))) * (1 - easeTemperaInOut(clamp01$2((time - glyph.endTime) / EMPHASIS_DECAY)));
	const releaseStart = Math.max(glyph.endTime, glyph.settleTime);
	const spread = easeTemperaInOut(clamp01$2((time - releaseStart) / Math.max(glyph.releaseTime - releaseStart, .001))) * clamp01$2(motion) * RELEASE_TRACKING;
	const driftX = glyph.trackingX * spread;
	const driftY = glyph.trackingY * spread;
	const amount = clamp01$2(motion);
	const swell = emphasis * CURRENT_EMPHASIS * amount;
	return {
		visible: time >= glyph.startTime,
		alpha,
		x: entrance.x * motion + driftX,
		y: entrance.y * motion + driftY,
		rotation: glyph.rotation + entrance.rotation * motion,
		scaleX: entrance.scaleX + (1 - entrance.scaleX) * (1 - amount) + swell,
		scaleY: entrance.scaleY + (1 - entrance.scaleY) * (1 - amount) + swell,
		echoX: entrance.x * motion,
		echoY: entrance.y * motion,
		echoAlpha: entrance.echo * (1 - easeTemperaEnter(reveal)) * ECHO_ALPHA * amount
	};
};
/**
* Maps a shot-relative fraction onto seconds, clamped so a very short or very long shot
* still animates at a watchable speed. This is what ties block motion to the line's pace
* instead of to a fixed wall-clock duration.
*/
var resolveShotPacedDuration = (shotDuration, fraction, minSeconds, maxSeconds) => Math.min(maxSeconds, Math.max(minSeconds, shotDuration * fraction));
//#endregion
//#region src/components/visualizer/tempera/temperaHatch.ts
var TAU$1 = Math.PI * 2;
var MAX_HATCH_LINES = 320;
var buildHatchSpec = (seed, salt, scale = 1) => {
	const angleIndex = Math.floor(visualizerHash01(seed, 1, salt) * 4);
	const angle = [
		-Math.PI / 4,
		Math.PI / 4,
		-Math.PI / 3,
		Math.PI / 6
	][angleIndex] ?? Math.PI / 4;
	const spacing = ([
		9,
		13,
		18
	][Math.floor(visualizerHash01(seed, 2, salt) * 3)] ?? 13) * scale;
	return {
		angle,
		spacing,
		width: Math.max(.8, spacing * (.16 + visualizerHash01(seed, 3, salt) * .14))
	};
};
var rectPolygon = (x, y, width, height) => [
	x,
	y,
	x + width,
	y,
	x + width,
	y + height,
	x,
	y + height
];
var circlePolygon = (cx, cy, radius, segments = 28) => {
	const points = [];
	const count = Math.max(6, Math.round(segments));
	for (let index = 0; index < count; index += 1) {
		const angle = index / count * TAU$1;
		points.push(cx + Math.cos(angle) * radius, cy + Math.sin(angle) * radius);
	}
	return points;
};
var diamondPolygon = (cx, cy, rx, ry) => [
	cx,
	cy - ry,
	cx + rx,
	cy,
	cx,
	cy + ry,
	cx - rx,
	cy
];
var clipToConvex = (polygon, ax, ay, dx, dy, span) => {
	const count = polygon.length / 2;
	let cx = 0;
	let cy = 0;
	for (let index = 0; index < count; index += 1) {
		cx += polygon[index * 2];
		cy += polygon[index * 2 + 1];
	}
	cx /= count;
	cy /= count;
	let tMin = -span;
	let tMax = span;
	for (let index = 0; index < count; index += 1) {
		const x0 = polygon[index * 2];
		const y0 = polygon[index * 2 + 1];
		const x1 = polygon[(index + 1) % count * 2];
		let nx = polygon[(index + 1) % count * 2 + 1] - y0;
		let ny = -(x1 - x0);
		if (nx * (cx - x0) + ny * (cy - y0) > 0) {
			nx = -nx;
			ny = -ny;
		}
		const denominator = nx * dx + ny * dy;
		const numerator = nx * (ax - x0) + ny * (ay - y0);
		if (Math.abs(denominator) < 1e-9) {
			if (numerator > 0) return null;
			continue;
		}
		const t = -numerator / denominator;
		if (denominator > 0) tMax = Math.min(tMax, t);
		else tMin = Math.max(tMin, t);
		if (tMin > tMax) return null;
	}
	if (tMax - tMin < .5) return null;
	return {
		x1: ax + dx * tMin,
		y1: ay + dy * tMin,
		x2: ax + dx * tMax,
		y2: ay + dy * tMax
	};
};
var buildHatchLines = (polygon, spec, coverage = 1) => {
	if (polygon.length < 6 || spec.spacing <= 0) return [];
	const xs = [];
	const ys = [];
	for (let index = 0; index < polygon.length; index += 2) {
		xs.push(polygon[index]);
		ys.push(polygon[index + 1]);
	}
	const minX = Math.min(...xs);
	const maxX = Math.max(...xs);
	const minY = Math.min(...ys);
	const maxY = Math.max(...ys);
	const centerX = (minX + maxX) / 2;
	const centerY = (minY + maxY) / 2;
	const diagonal = Math.hypot(maxX - minX, maxY - minY);
	if (diagonal <= 0) return [];
	const dx = Math.cos(spec.angle);
	const dy = Math.sin(spec.angle);
	const px = -dy;
	const py = dx;
	const steps = Math.min(MAX_HATCH_LINES / 2, Math.ceil(diagonal / (spec.spacing * 2)) + 2);
	const clampedCoverage = Math.min(1, Math.max(0, coverage));
	const lines = [];
	for (let step = -steps; step <= steps; step += 1) {
		const offset = step * spec.spacing;
		const clipped = clipToConvex(polygon, centerX + px * offset, centerY + py * offset, dx, dy, diagonal);
		if (!clipped) continue;
		if (clampedCoverage >= 1) {
			lines.push(clipped);
			continue;
		}
		const midX = (clipped.x1 + clipped.x2) / 2;
		const midY = (clipped.y1 + clipped.y2) / 2;
		lines.push({
			x1: midX + (clipped.x1 - midX) * clampedCoverage,
			y1: midY + (clipped.y1 - midY) * clampedCoverage,
			x2: midX + (clipped.x2 - midX) * clampedCoverage,
			y2: midY + (clipped.y2 - midY) * clampedCoverage
		});
	}
	return lines;
};
var buildScribblePath = (seed, salt, cx, cy, radius, turns = 2) => {
	const perTurn = 13;
	const total = Math.max(perTurn, Math.round(perTurn * Math.max(1, turns)));
	const points = [];
	for (let index = 0; index <= total; index += 1) {
		const progress = index / total;
		const angle = progress * TAU$1 * Math.max(1, turns);
		const jitterR = (visualizerHash01(seed, index, salt) - .5) * radius * .26;
		const jitterA = (visualizerHash01(seed, index, salt + 7) - .5) * .22;
		const currentRadius = radius * (.52 + .48 * progress) + jitterR;
		points.push(cx + Math.cos(angle + jitterA) * currentRadius, cy + Math.sin(angle + jitterA) * currentRadius * .82);
	}
	return points;
};
var buildWavyPath = (seed, salt, x0, x1, y, amplitude, steps = 24) => {
	const points = [];
	const safeSteps = Math.max(2, Math.round(steps));
	for (let index = 0; index <= safeSteps; index += 1) {
		const progress = index / safeSteps;
		const wave = Math.sin(progress * TAU$1 * 1.5 + visualizerHash01(seed, 0, salt) * TAU$1);
		const jitter = (visualizerHash01(seed, index, salt) - .5) * amplitude * .5;
		points.push(x0 + (x1 - x0) * progress, y + wave * amplitude + jitter);
	}
	return points;
};
var buildMarkRow = (seed, salt, x, y, count, spacing, size, angle) => {
	const marks = [];
	const total = Math.max(0, Math.round(count));
	const dx = Math.cos(angle);
	const dy = Math.sin(angle);
	for (let index = 0; index < total; index += 1) {
		const jitter = (visualizerHash01(seed, index, salt) - .5) * spacing * .16;
		const distance = index * spacing + jitter;
		marks.push({
			x: x + dx * distance,
			y: y + dy * distance,
			size: size * (.82 + visualizerHash01(seed, index, salt + 3) * .36),
			rotation: (visualizerHash01(seed, index, salt + 11) - .5) * .3
		});
	}
	return marks;
};
var buildCrossRow = (seed, salt, x, y, count, spacing, size = 9, angle = 0) => buildMarkRow(seed, salt, x, y, count, spacing, size, angle);
var buildDotRow = (seed, salt, x, y, count, spacing, size = 4, angle = Math.PI / 2) => buildMarkRow(seed, salt, x, y, count, spacing, size, angle);
var buildDotGrid = (width, height, spacing, size = 1.6) => {
	const marks = [];
	if (spacing <= 0 || width <= 0 || height <= 0) return marks;
	const columns = Math.min(200, Math.ceil(width / spacing) + 1);
	const rows = Math.min(200, Math.ceil(height / spacing) + 1);
	for (let row = 0; row < rows; row += 1) for (let column = 0; column < columns; column += 1) marks.push({
		x: column * spacing + (row % 2 === 0 ? 0 : spacing / 2),
		y: row * spacing,
		size,
		rotation: 0
	});
	return marks;
};
var buildCrossingLines = (seed, salt, width, height, count) => {
	const total = Math.min(3, Math.max(0, Math.round(count)));
	const lines = [];
	for (let index = 0; index < total; index += 1) {
		const anchorY = height * (.18 + visualizerHash01(seed, index, salt) * .64);
		const angle = (visualizerHash01(seed, index, salt + 5) > .5 ? 1 : -1) * (.07 + visualizerHash01(seed, index, salt + 9) * .11);
		const reach = width * .9;
		lines.push({
			x1: -width * .3,
			y1: anchorY - Math.tan(angle) * reach,
			x2: width * 1.3,
			y2: anchorY + Math.tan(angle) * reach
		});
	}
	return lines;
};
//#endregion
//#region src/components/visualizer/tempera/temperaShapes.ts
var toPixiColor = (pixi, color) => pixi.Color.shared.setValue(color).toNumber();
var boundsCenter = (polygon) => {
	let minX = Number.POSITIVE_INFINITY;
	let maxX = Number.NEGATIVE_INFINITY;
	let minY = Number.POSITIVE_INFINITY;
	let maxY = Number.NEGATIVE_INFINITY;
	for (let index = 0; index < polygon.length; index += 2) {
		minX = Math.min(minX, polygon[index]);
		maxX = Math.max(maxX, polygon[index]);
		minY = Math.min(minY, polygon[index + 1]);
		maxY = Math.max(maxY, polygon[index + 1]);
	}
	return {
		x: (minX + maxX) / 2,
		y: (minY + maxY) / 2
	};
};
var gradientFills = /* @__PURE__ */ new WeakMap();
var buildGradientFill = (pixi, gradient, color) => {
	let byColor = gradientFills.get(gradient);
	if (!byColor) {
		byColor = /* @__PURE__ */ new Map();
		gradientFills.set(gradient, byColor);
	}
	let fill = byColor.get(color);
	if (!fill) {
		fill = createGradientFill(pixi, gradient, color);
		byColor.set(color, fill);
	}
	return fill;
};
/**
* In gradient mode a shape is filled with the whole four-colour ramp instead of one tone.
* Each stop is pulled halfway toward the tone the composition asked for, so the ramp carries
* the cover's hues while the shape keeps the brightness its place in the composition needs.
*/
var createGradientFill = (pixi, gradient, color) => {
	const half = .5;
	const dx = Math.cos(gradient.angle) * half;
	const dy = Math.sin(gradient.angle) * half;
	const stops = gradient.colors.map((stop, index) => ({
		offset: gradient.colors.length > 1 ? index / (gradient.colors.length - 1) : 0,
		color: mixColors(stop, color, .5)
	}));
	return new pixi.FillGradient({
		type: "linear",
		start: {
			x: half - dx,
			y: half - dy
		},
		end: {
			x: half + dx,
			y: half + dy
		},
		colorStops: stops,
		textureSpace: "local"
	});
};
/**
* Destroys the gradient fills a display tree draws with. Graphics never destroy the textures
* of their fills, so without this every gradient-mode shape left its ramp texture behind until
* Pixi's idle collector found it. Call it before the tree itself is destroyed: destroying a
* Graphics drops its instruction list, which is the only place the fills can be found. Only for
* trees that are going away for good - the fills are shared within a shot.
*/
var destroyTemperaGradientFills = (pixi, root) => {
	const fills = /* @__PURE__ */ new Set();
	const stack = [root];
	while (stack.length > 0) {
		const node = stack.pop();
		if (node.children.length > 0) stack.push(...node.children);
		if (!(node instanceof pixi.Graphics)) continue;
		for (const instruction of node.context.instructions) {
			if (instruction.action !== "fill" && instruction.action !== "stroke") continue;
			const fill = instruction.data.style.fill;
			if (fill instanceof pixi.FillGradient) fills.add(fill);
		}
	}
	fills.forEach((fill) => fill.destroy());
};
var drawPolygonFill = (pixi, polygon, color, alpha = 1, gradient) => {
	const node = new pixi.Graphics().poly(polygon);
	return gradient && gradient.colors.length > 1 ? node.fill({
		fill: buildGradientFill(pixi, gradient, color),
		alpha
	}) : node.fill({
		color: toPixiColor(pixi, color),
		alpha
	});
};
/**
* A filled polygon with holes punched through it. The holes are genuinely transparent: the
* Pixi canvas runs on `backgroundAlpha: 0`, so what shows through is the shell's live
* background layer (veiled by the scene's paper wash, which is per-paragraph and cannot be
* cut per shot).
*
* The node must hold exactly one fill instruction. `GraphicsContext.cut` walks back over the
* last two instructions and, once the first hole is attached, keeps going - a second fill or
* a stroke on the same node would silently collect the holes as well. Outlines for the holes
* are therefore separate nodes.
*/
var drawPolygonFillWithHoles = (pixi, polygon, holes, color, alpha = 1, gradient) => {
	const node = new pixi.Graphics().poly(polygon);
	if (gradient && gradient.colors.length > 1) node.fill({
		fill: buildGradientFill(pixi, gradient, color),
		alpha
	});
	else node.fill({
		color: toPixiColor(pixi, color),
		alpha
	});
	holes.forEach((hole) => {
		if (hole.length >= 6) node.poly(hole).cut();
	});
	return node;
};
var drawPolygonOutline = (pixi, polygon, color, width, alpha = 1) => new pixi.Graphics().poly(polygon).stroke({
	color: toPixiColor(pixi, color),
	width,
	alpha
});
var drawHatchFill = (pixi, polygon, spec, color, alpha = 1) => {
	const node = new pixi.Graphics();
	const lines = buildHatchLines(polygon, spec);
	lines.forEach((line) => {
		node.moveTo(line.x1, line.y1).lineTo(line.x2, line.y2);
	});
	if (lines.length > 0) node.stroke({
		color: toPixiColor(pixi, color),
		width: spec.width,
		alpha
	});
	const center = boundsCenter(polygon);
	node.pivot.set(center.x, center.y);
	node.position.set(center.x, center.y);
	return node;
};
var discsCenter = (discs) => {
	if (discs.length === 0) return {
		x: 0,
		y: 0
	};
	let minX = Number.POSITIVE_INFINITY;
	let maxX = Number.NEGATIVE_INFINITY;
	let minY = Number.POSITIVE_INFINITY;
	let maxY = Number.NEGATIVE_INFINITY;
	discs.forEach((disc) => {
		minX = Math.min(minX, disc.x - disc.radius);
		maxX = Math.max(maxX, disc.x + disc.radius);
		minY = Math.min(minY, disc.y - disc.radius);
		maxY = Math.max(maxY, disc.y + disc.radius);
	});
	return {
		x: (minX + maxX) / 2,
		y: (minY + maxY) / 2
	};
};
var buildDiscNode = (pixi, discs) => {
	const node = new pixi.Graphics();
	discs.forEach((disc) => {
		node.circle(disc.x, disc.y, Math.max(.5, disc.radius));
	});
	return node;
};
var pivotOnSelf = (node, center) => {
	node.pivot.set(center.x, center.y);
	node.position.set(center.x, center.y);
	return node;
};
var drawDiscs = (pixi, discs, color, alpha = 1, gradient) => {
	const node = buildDiscNode(pixi, discs);
	if (discs.length > 0) node.fill(gradient && gradient.colors.length > 1 ? {
		fill: buildGradientFill(pixi, gradient, color),
		alpha
	} : {
		color: toPixiColor(pixi, color),
		alpha
	});
	return pivotOnSelf(node, discsCenter(discs));
};
var drawRings = (pixi, discs, color, width, alpha = 1) => {
	const node = buildDiscNode(pixi, discs);
	if (discs.length > 0) node.stroke({
		color: toPixiColor(pixi, color),
		width,
		alpha
	});
	return pivotOnSelf(node, discsCenter(discs));
};
var drawLines = (pixi, lines, color, width, alpha = 1) => {
	const node = new pixi.Graphics();
	lines.forEach((line) => {
		node.moveTo(line.x1, line.y1).lineTo(line.x2, line.y2);
	});
	if (lines.length > 0) node.stroke({
		color: toPixiColor(pixi, color),
		width,
		alpha
	});
	return node;
};
var drawPolyline = (pixi, points, color, width, alpha = 1) => {
	const node = new pixi.Graphics();
	if (points.length < 4) return node;
	node.moveTo(points[0], points[1]);
	for (let index = 2; index < points.length; index += 2) node.lineTo(points[index], points[index + 1]);
	return node.stroke({
		color: toPixiColor(pixi, color),
		width,
		alpha
	});
};
var drawConcentricDiamonds = (pixi, cx, cy, rx, ry, rings, color, alpha = 1) => {
	const node = new pixi.Graphics();
	const stroke = toPixiColor(pixi, color);
	for (let ring = 0; ring < Math.max(1, rings); ring += 1) {
		const shrink = 1 - ring * .22;
		node.poly([
			cx,
			cy - ry * shrink,
			cx + rx * shrink,
			cy,
			cx,
			cy + ry * shrink,
			cx - rx * shrink,
			cy
		]).stroke({
			color: stroke,
			width: ring % 2 === 0 ? 3.5 : 1.4,
			alpha
		});
	}
	node.pivot.set(cx, cy);
	node.position.set(cx, cy);
	return node;
};
var drawCrossMarks = (pixi, marks, color, width, alpha = 1) => {
	const node = new pixi.Graphics();
	marks.forEach((mark) => {
		const cos = Math.cos(mark.rotation + Math.PI / 4) * mark.size;
		const sin = Math.sin(mark.rotation + Math.PI / 4) * mark.size;
		node.moveTo(mark.x - cos, mark.y - sin).lineTo(mark.x + cos, mark.y + sin);
		node.moveTo(mark.x - sin, mark.y + cos).lineTo(mark.x + sin, mark.y - cos);
	});
	if (marks.length > 0) node.stroke({
		color: toPixiColor(pixi, color),
		width,
		alpha
	});
	return node;
};
var drawSquareMarks = (pixi, marks, color, alpha = 1) => {
	const node = new pixi.Graphics();
	marks.forEach((mark) => {
		node.rect(mark.x - mark.size / 2, mark.y - mark.size / 2, mark.size, mark.size);
	});
	if (marks.length > 0) node.fill({
		color: toPixiColor(pixi, color),
		alpha
	});
	return node;
};
//#endregion
//#region src/components/visualizer/tempera/compositions/temperaSplitCompositions.ts
var addPanels = (ctx, panels, hatchIndex) => {
	const hatch = buildHatchSpec(ctx.seed, 5);
	panels.forEach((panel, index) => {
		ctx.add(drawPolygonFill(ctx.pixi, panel.polygon, panel.tone, .96, ctx.gradient), {
			delay: index * .05,
			span: .5,
			enterDX: panel.enterDX,
			enterDY: panel.enterDY
		});
		if (index !== hatchIndex) return;
		ctx.add(drawHatchFill(ctx.pixi, panel.polygon, hatch, ctx.palette.tone4, .5), {
			delay: index * .05 + .06,
			span: .5,
			grow: true
		});
	});
};
var addSeam = (ctx, polygon, delay) => {
	ctx.add(drawPolygonFill(ctx.pixi, polygon, ctx.palette.ink, .85, ctx.gradient), {
		delay,
		span: .5
	});
};
var duoSplit = (ctx) => {
	const { width, height, palette, bleed } = ctx;
	const horizontal = visualizerHash01(ctx.seed, 1, 3) > .5;
	addPanels(ctx, horizontal ? [{
		polygon: rectPolygon(-bleed, -bleed, width + bleed * 2, height * .52 + bleed),
		tone: palette.tone1,
		enterDX: 0,
		enterDY: -height * .55
	}, {
		polygon: rectPolygon(-bleed, height * .52, width + bleed * 2, height * .48 + bleed),
		tone: palette.tone3,
		enterDX: 0,
		enterDY: height * .55
	}] : [{
		polygon: rectPolygon(-bleed, -bleed, width * .5 + bleed, height + bleed * 2),
		tone: palette.tone1,
		enterDX: -width * .5,
		enterDY: 0
	}, {
		polygon: rectPolygon(width * .5, -bleed, width * .5 + bleed, height + bleed * 2),
		tone: palette.tone3,
		enterDX: width * .5,
		enterDY: 0
	}], 0);
	addSeam(ctx, horizontal ? rectPolygon(-bleed, height * .52 - 1.5, width + bleed * 2, 3) : rectPolygon(width * .5 - 1.5, -bleed, 3, height + bleed * 2), .16);
};
var quadSplit = (ctx) => {
	const { width, height, palette, bleed } = ctx;
	const splitX = width * (.42 + visualizerHash01(ctx.seed, 2, 7) * .16);
	const splitY = height * (.42 + visualizerHash01(ctx.seed, 3, 11) * .16);
	addPanels(ctx, [
		{
			polygon: rectPolygon(-bleed, -bleed, splitX + bleed, splitY + bleed),
			tone: palette.tone1,
			enterDX: -width * .3,
			enterDY: -height * .3
		},
		{
			polygon: rectPolygon(splitX, -bleed, width - splitX + bleed, splitY + bleed),
			tone: palette.tone4,
			enterDX: width * .3,
			enterDY: -height * .3
		},
		{
			polygon: rectPolygon(-bleed, splitY, splitX + bleed, height - splitY + bleed),
			tone: palette.tone3,
			enterDX: -width * .3,
			enterDY: height * .3
		},
		{
			polygon: rectPolygon(splitX, splitY, width - splitX + bleed, height - splitY + bleed),
			tone: palette.tone2,
			enterDX: width * .3,
			enterDY: height * .3
		}
	], 3);
	addSeam(ctx, rectPolygon(splitX - 1.5, -bleed, 3, height + bleed * 2), .2);
	addSeam(ctx, rectPolygon(-bleed, splitY - 1.5, width + bleed * 2, 3), .24);
};
var triColumn = (ctx) => {
	const { width, height, palette, bleed } = ctx;
	const edge = width * (.26 + visualizerHash01(ctx.seed, 4, 13) * .06);
	addPanels(ctx, [
		{
			polygon: rectPolygon(-bleed, -bleed, edge + bleed, height + bleed * 2),
			tone: palette.tone1,
			enterDX: -width * .25,
			enterDY: 0
		},
		{
			polygon: rectPolygon(edge, -bleed, width - edge * 2, height + bleed * 2),
			tone: palette.tone4,
			enterDX: 0,
			enterDY: -height * .3
		},
		{
			polygon: rectPolygon(width - edge, -bleed, edge + bleed, height + bleed * 2),
			tone: palette.tone1,
			enterDX: width * .25,
			enterDY: 0
		}
	], 0);
};
var thirdsStack = (ctx) => {
	const { width, height, palette, bleed } = ctx;
	const band = height * .34;
	addPanels(ctx, [
		{
			polygon: rectPolygon(-bleed, -bleed, width + bleed * 2, band + bleed),
			tone: palette.tone2,
			enterDX: -width * .2,
			enterDY: 0
		},
		{
			polygon: rectPolygon(-bleed, band, width + bleed * 2, band),
			tone: palette.tone4,
			enterDX: width * .2,
			enterDY: 0
		},
		{
			polygon: rectPolygon(-bleed, band * 2, width + bleed * 2, height - band * 2 + bleed),
			tone: palette.tone1,
			enterDX: -width * .2,
			enterDY: 0
		}
	], 0);
};
var checkerQuad = (ctx) => {
	const { width, height, palette, bleed } = ctx;
	const splitX = width * .5;
	const splitY = height * .5;
	addPanels(ctx, [
		{
			polygon: rectPolygon(-bleed, -bleed, splitX + bleed, splitY + bleed),
			tone: palette.tone4,
			enterDX: 0,
			enterDY: -height * .35
		},
		{
			polygon: rectPolygon(splitX, -bleed, width - splitX + bleed, splitY + bleed),
			tone: palette.tone1,
			enterDX: 0,
			enterDY: -height * .35
		},
		{
			polygon: rectPolygon(-bleed, splitY, splitX + bleed, height - splitY + bleed),
			tone: palette.tone1,
			enterDX: 0,
			enterDY: height * .35
		},
		{
			polygon: rectPolygon(splitX, splitY, width - splitX + bleed, height - splitY + bleed),
			tone: palette.tone4,
			enterDX: 0,
			enterDY: height * .35
		}
	], 1);
};
var cornerWedge = (ctx) => {
	const { width, height, palette, bleed } = ctx;
	const fromLeft = visualizerHash01(ctx.seed, 5, 17) > .5;
	const apexX = fromLeft ? width * .78 : width * .22;
	addPanels(ctx, [{
		polygon: rectPolygon(-bleed, -bleed, width + bleed * 2, height + bleed * 2),
		tone: palette.tone1,
		enterDX: 0,
		enterDY: 0
	}, {
		polygon: fromLeft ? [
			-bleed,
			-bleed,
			apexX,
			-bleed,
			-bleed,
			height + bleed
		] : [
			width + bleed,
			-bleed,
			apexX,
			-bleed,
			width + bleed,
			height + bleed
		],
		tone: palette.tone4,
		enterDX: fromLeft ? -width * .4 : width * .4,
		enterDY: 0
	}], 1);
};
var diagonalHalves = (ctx) => {
	const { width, height, palette, bleed } = ctx;
	const lean = height * (.2 + visualizerHash01(ctx.seed, 6, 19) * .3);
	addPanels(ctx, [{
		polygon: [
			-bleed,
			-bleed,
			width + bleed,
			-bleed,
			width + bleed,
			lean,
			-bleed,
			height - lean
		],
		tone: palette.tone2,
		enterDX: 0,
		enterDY: -height * .4
	}, {
		polygon: [
			-bleed,
			height - lean,
			width + bleed,
			lean,
			width + bleed,
			height + bleed,
			-bleed,
			height + bleed
		],
		tone: palette.tone4,
		enterDX: 0,
		enterDY: height * .4
	}], 1);
};
var crossAxis = (ctx) => {
	const { width, height, palette, bleed } = ctx;
	const barX = width * .11;
	const barY = height * .13;
	ctx.add(drawPolygonFill(ctx.pixi, rectPolygon(-bleed, -bleed, width + bleed * 2, height + bleed * 2), palette.tone1, .9, ctx.gradient), { span: .5 });
	ctx.add(drawPolygonFill(ctx.pixi, rectPolygon((width - barX) / 2, -bleed, barX, height + bleed * 2), palette.tone4, .95), {
		delay: .06,
		span: .5,
		enterDY: -height * .5
	});
	ctx.add(drawPolygonFill(ctx.pixi, rectPolygon(-bleed, (height - barY) / 2, width + bleed * 2, barY), palette.tone3, .95), {
		delay: .12,
		span: .5,
		enterDX: width * .5
	});
};
var offsetHalves = (ctx) => {
	const { width, height, palette, bleed } = ctx;
	const step = height * (.06 + visualizerHash01(ctx.seed, 7, 23) * .06);
	const seam = width * .48;
	addPanels(ctx, [
		{
			polygon: rectPolygon(-bleed, -bleed, seam + bleed, height * .5 + step + bleed),
			tone: palette.tone1,
			enterDX: -width * .3,
			enterDY: 0
		},
		{
			polygon: rectPolygon(seam, -bleed, width - seam + bleed, height * .5 - step + bleed),
			tone: palette.tone3,
			enterDX: width * .3,
			enterDY: 0
		},
		{
			polygon: rectPolygon(-bleed, height * .5 + step, seam + bleed, height * .5 - step + bleed),
			tone: palette.tone4,
			enterDX: -width * .2,
			enterDY: 0
		},
		{
			polygon: rectPolygon(seam, height * .5 - step, width - seam + bleed, height * .5 + step + bleed),
			tone: palette.tone2,
			enterDX: width * .2,
			enterDY: 0
		}
	], 2);
};
var stairBlocks = (ctx) => {
	const { width, height, palette, bleed } = ctx;
	const tones = [
		palette.tone1,
		palette.tone2,
		palette.tone3,
		palette.tone4
	];
	ctx.add(drawPolygonFill(ctx.pixi, rectPolygon(-bleed, -bleed, width + bleed * 2, height + bleed * 2), palette.tone1, .9, ctx.gradient), { span: .5 });
	tones.forEach((tone, index) => {
		const left = width * (.06 + index * .2);
		const top = height * (.1 + index * .16);
		ctx.add(drawPolygonFill(ctx.pixi, rectPolygon(left, top, width * .3, height * .34), tone, .94, ctx.gradient), {
			delay: index * .06,
			span: .5,
			enterDX: -width * .2,
			enterDY: height * .12
		});
	});
};
var pillarGap = (ctx) => {
	const { width, height, palette, bleed } = ctx;
	const side = (width - width * (.26 + visualizerHash01(ctx.seed, 8, 29) * .08)) / 2;
	addPanels(ctx, [{
		polygon: rectPolygon(-bleed, -bleed, side + bleed, height + bleed * 2),
		tone: palette.tone4,
		enterDX: -width * .3,
		enterDY: 0
	}, {
		polygon: rectPolygon(width - side, -bleed, side + bleed, height + bleed * 2),
		tone: palette.tone4,
		enterDX: width * .3,
		enterDY: 0
	}], 1);
};
var cornerQuad = (ctx) => {
	const { width, height, palette, bleed } = ctx;
	const splitX = width * (.6 + visualizerHash01(ctx.seed, 9, 31) * .12);
	const splitY = height * (.62 + visualizerHash01(ctx.seed, 10, 37) * .1);
	addPanels(ctx, [
		{
			polygon: rectPolygon(-bleed, -bleed, splitX + bleed, splitY + bleed),
			tone: palette.tone2,
			enterDX: 0,
			enterDY: -height * .25
		},
		{
			polygon: rectPolygon(splitX, -bleed, width - splitX + bleed, splitY + bleed),
			tone: palette.tone4,
			enterDX: width * .25,
			enterDY: 0
		},
		{
			polygon: rectPolygon(-bleed, splitY, splitX + bleed, height - splitY + bleed),
			tone: palette.tone1,
			enterDX: -width * .25,
			enterDY: 0
		},
		{
			polygon: rectPolygon(splitX, splitY, width - splitX + bleed, height - splitY + bleed),
			tone: palette.tone3,
			enterDX: 0,
			enterDY: height * .25
		}
	], 0);
};
var sliverStack = (ctx) => {
	const { width, height, palette, bleed } = ctx;
	const fromLeft = visualizerHash01(ctx.seed, 11, 41) > .5;
	const slabWidth = width * .46;
	const left = fromLeft ? -bleed : width - slabWidth;
	ctx.add(drawPolygonFill(ctx.pixi, rectPolygon(-bleed, -bleed, width + bleed * 2, height + bleed * 2), palette.tone1, .9, ctx.gradient), { span: .5 });
	const count = 9;
	const sliver = (height + bleed * 2) / count;
	for (let index = 0; index < count; index += 1) {
		if (index % 2 === 1) continue;
		ctx.add(drawPolygonFill(ctx.pixi, rectPolygon(left, -bleed + sliver * index, slabWidth + bleed, sliver), palette.tone4, .92, ctx.gradient), {
			delay: index * .02,
			span: .5,
			enterDX: (fromLeft ? -1 : 1) * width * .2
		});
	}
};
var TEMPERA_SPLIT_COMPOSITIONS = {
	"duo-split": duoSplit,
	"quad-split": quadSplit,
	"tri-column": triColumn,
	"thirds-stack": thirdsStack,
	"checker-quad": checkerQuad,
	"corner-wedge": cornerWedge,
	"diagonal-halves": diagonalHalves,
	"cross-axis": crossAxis,
	"offset-halves": offsetHalves,
	"stair-blocks": stairBlocks,
	"pillar-gap": pillarGap,
	"corner-quad": cornerQuad,
	"sliver-stack": sliverStack
};
//#endregion
//#region src/components/visualizer/tempera/compositions/temperaBandCompositions.ts
var bandStrip = (ctx) => {
	const { width, height, palette, bleed } = ctx;
	const bandY = height * .37;
	const bandHeight = height * .3;
	ctx.add(drawPolygonFill(ctx.pixi, rectPolygon(-bleed, bandY, width + bleed * 2, bandHeight), palette.tone3, .96, ctx.gradient), {
		span: .55,
		enterDX: -width * .5
	});
	ctx.add(drawLines(ctx.pixi, [{
		x1: -bleed,
		y1: bandY - 10,
		x2: width + bleed,
		y2: bandY - 22
	}, {
		x1: -bleed,
		y1: bandY + bandHeight + 22,
		x2: width + bleed,
		y2: bandY + bandHeight + 10
	}], palette.tone4, 1.4, .75), {
		delay: .12,
		enterDX: width * .25
	});
	if (!ctx.showDecor) return;
	ctx.add(drawCrossMarks(ctx.pixi, buildCrossRow(ctx.seed, 17, width * .06, bandY - height * .16, 4, width * .055, 9), palette.ink, 2, .8), {
		delay: .2,
		span: .5
	});
	ctx.add(drawSquareMarks(ctx.pixi, buildDotRow(ctx.seed, 19, width * .94, bandY + bandHeight + height * .06, 3, height * .05, 6), palette.ink, .75), {
		delay: .26,
		drift: true
	});
};
var horizonBand = (ctx) => {
	const { width, height, palette, bleed } = ctx;
	const waterline = height * (.5 + visualizerHash01(ctx.seed, 1, 23) * .12);
	ctx.add(drawPolygonFill(ctx.pixi, rectPolygon(-bleed, -bleed, width + bleed * 2, waterline + bleed), palette.tone1, .94, ctx.gradient), {
		span: .55,
		enterDY: -height * .3
	});
	const water = rectPolygon(-bleed, waterline, width + bleed * 2, height - waterline + bleed);
	ctx.add(drawPolygonFill(ctx.pixi, water, palette.tone3, .95, ctx.gradient), {
		delay: .05,
		span: .55,
		enterDY: height * .3
	});
	ctx.add(drawHatchFill(ctx.pixi, water, {
		...buildHatchSpec(ctx.seed, 29),
		angle: 0
	}, palette.tone4, .55), {
		delay: .1,
		span: .55,
		grow: true
	});
	ctx.add(drawPolyline(ctx.pixi, buildWavyPath(ctx.seed, 31, -bleed, width + bleed, waterline, height * .012, 30), palette.ink, 2.2, .85), {
		delay: .16,
		span: .5
	});
};
var deepDive = (ctx) => {
	const { width, height, palette, bleed } = ctx;
	const tones = [
		palette.tone1,
		palette.tone2,
		palette.tone3,
		palette.tone4
	];
	const bandHeight = (height + bleed * 2) / tones.length;
	tones.forEach((tone, index) => {
		const top = -bleed + bandHeight * index;
		ctx.add(drawPolygonFill(ctx.pixi, rectPolygon(-bleed, top, width + bleed * 2, bandHeight + 1), tone, .95, ctx.gradient), {
			delay: index * .06,
			span: .55,
			enterDY: height * .3
		});
		if (index === 0) return;
		ctx.add(drawPolyline(ctx.pixi, buildWavyPath(ctx.seed, 37 + index, -bleed, width + bleed, top, height * .008, 24), palette.paper, 1.6, .5), {
			delay: index * .06 + .05,
			span: .5
		});
	});
};
var toneRamp = (ctx) => {
	const { width, height, palette, bleed } = ctx;
	const spec = buildHatchSpec(ctx.seed, 41);
	ctx.add(drawPolygonFill(ctx.pixi, rectPolygon(-bleed, -bleed, width + bleed * 2, height + bleed * 2), palette.tone1, .92, ctx.gradient), { span: .5 });
	const steps = 4;
	for (let index = 0; index < steps; index += 1) {
		const columnWidth = (width + bleed * 2) / steps;
		const column = rectPolygon(-bleed + columnWidth * index, -bleed, columnWidth, height + bleed * 2);
		ctx.add(drawHatchFill(ctx.pixi, column, {
			...spec,
			spacing: spec.spacing * (1.6 - index * .32)
		}, palette.tone4, .6), {
			delay: index * .06,
			span: .55,
			grow: true
		});
	}
};
var doubleBand = (ctx) => {
	const { width, height, palette, bleed } = ctx;
	const slot = height * (.2 + visualizerHash01(ctx.seed, 51, 43) * .08);
	const rail = height * .3;
	const top = (height - slot) / 2 - rail;
	ctx.add(drawPolygonFill(ctx.pixi, rectPolygon(-bleed, top, width + bleed * 2, rail), palette.tone3, .95, ctx.gradient), {
		span: .55,
		enterDX: -width * .4
	});
	ctx.add(drawPolygonFill(ctx.pixi, rectPolygon(-bleed, top + rail + slot, width + bleed * 2, rail), palette.tone4, .95, ctx.gradient), {
		delay: .07,
		span: .55,
		enterDX: width * .4
	});
};
var tiltBand = (ctx) => {
	const { width, height, palette, bleed } = ctx;
	const lean = height * (.14 + visualizerHash01(ctx.seed, 53, 47) * .14);
	const half = height * .17;
	const band = [
		-bleed,
		height / 2 + lean - half,
		width + bleed,
		height / 2 - lean - half,
		width + bleed,
		height / 2 - lean + half,
		-bleed,
		height / 2 + lean + half
	];
	ctx.add(drawPolygonFill(ctx.pixi, rectPolygon(-bleed, -bleed, width + bleed * 2, height + bleed * 2), palette.tone1, .9, ctx.gradient), { span: .5 });
	ctx.add(drawPolygonFill(ctx.pixi, band, palette.tone4, .95, ctx.gradient), {
		delay: .06,
		span: .55,
		enterDX: -width * .35
	});
	ctx.add(drawHatchFill(ctx.pixi, band, {
		...buildHatchSpec(ctx.seed, 59),
		angle: Math.PI / 2
	}, palette.paper, .3), {
		delay: .12,
		span: .55,
		grow: true
	});
};
var edgeRails = (ctx) => {
	const { width, height, palette, bleed } = ctx;
	const rail = height * (.16 + visualizerHash01(ctx.seed, 61, 53) * .06);
	ctx.add(drawPolygonFill(ctx.pixi, rectPolygon(-bleed, -bleed, width + bleed * 2, rail + bleed), palette.tone3, .94, ctx.gradient), {
		span: .55,
		enterDY: -height * .2
	});
	ctx.add(drawPolygonFill(ctx.pixi, rectPolygon(-bleed, height - rail, width + bleed * 2, rail + bleed), palette.tone3, .94, ctx.gradient), {
		delay: .06,
		span: .55,
		enterDY: height * .2
	});
	if (!ctx.showDecor) return;
	ctx.add(drawLines(ctx.pixi, [{
		x1: -bleed,
		y1: rail + 8,
		x2: width + bleed,
		y2: rail + 8
	}, {
		x1: -bleed,
		y1: height - rail - 8,
		x2: width + bleed,
		y2: height - rail - 8
	}], palette.tone4, 1.2, .6), {
		delay: .16,
		span: .5,
		enterDX: width * .2
	});
};
var gradientWall = (ctx) => {
	const { width, height, palette, bleed } = ctx;
	const spec = buildHatchSpec(ctx.seed, 67);
	const downward = visualizerHash01(ctx.seed, 71, 59) > .5;
	ctx.add(drawPolygonFill(ctx.pixi, rectPolygon(-bleed, -bleed, width + bleed * 2, height + bleed * 2), palette.tone2, .94, ctx.gradient), { span: .5 });
	const steps = 5;
	const bandHeight = height / steps;
	for (let index = 0; index < steps; index += 1) {
		const rank = downward ? index : 4 - index;
		const top = bandHeight * index - (index === 0 ? bleed : 0);
		const bottom = bandHeight * (index + 1) + (index === 4 ? bleed : 0);
		ctx.add(drawHatchFill(ctx.pixi, rectPolygon(-bleed, top, width + bleed * 2, bottom - top), {
			...spec,
			spacing: spec.spacing * (1.9 - rank * .34)
		}, palette.tone4, .55), {
			delay: index * .05,
			span: .55,
			grow: true
		});
	}
};
var terrace = (ctx) => {
	const { width, height, palette, bleed } = ctx;
	const tones = [
		palette.tone1,
		palette.tone2,
		palette.tone3,
		palette.tone4
	];
	const bandHeight = height / tones.length;
	ctx.add(drawPolygonFill(ctx.pixi, rectPolygon(-bleed, -bleed, width + bleed * 2, height + bleed * 2), palette.tone1, .9, ctx.gradient), { span: .5 });
	tones.forEach((tone, index) => {
		const left = width * index * .14 - bleed;
		const top = bandHeight * index - (index === 0 ? bleed : 0);
		const bottom = bandHeight * (index + 1) + (index === tones.length - 1 ? bleed : 1);
		ctx.add(drawPolygonFill(ctx.pixi, rectPolygon(left, top, width + bleed * 2 - left - bleed, bottom - top), tone, .94, ctx.gradient), {
			delay: index * .06,
			span: .55,
			enterDX: -width * .25
		});
	});
};
var TEMPERA_BAND_COMPOSITIONS = {
	"band-strip": bandStrip,
	"horizon-band": horizonBand,
	"deep-dive": deepDive,
	"tone-ramp": toneRamp,
	"double-band": doubleBand,
	"tilt-band": tiltBand,
	"edge-rails": edgeRails,
	"gradient-wall": gradientWall,
	"terrace": terrace
};
//#endregion
//#region src/components/visualizer/tempera/compositions/temperaFrameCompositions.ts
var frameWindow = (ctx) => {
	const { width, height, palette } = ctx;
	const cx = width / 2;
	const cy = height / 2;
	const rx = width * .42;
	const ry = height * .44;
	ctx.add(drawHatchFill(ctx.pixi, diamondPolygon(cx, cy, rx * .78, ry * .78), buildHatchSpec(ctx.seed, 23, 1.4), palette.tone2, .45), {
		grow: true,
		span: .6
	});
	ctx.add(drawConcentricDiamonds(ctx.pixi, cx, cy, rx, ry, 3, palette.ink, .9), {
		delay: .08,
		enterDY: height * .06,
		span: .55
	});
	if (!ctx.showDecor) return;
	ctx.add(drawCrossMarks(ctx.pixi, buildCrossRow(ctx.seed, 29, width * .08, height * .14, 3, width * .045, 8), palette.tone4, 1.8, .85), { delay: .22 });
	ctx.add(drawSquareMarks(ctx.pixi, buildDotRow(ctx.seed, 37, width * .92, height * .62, 4, height * .06, 7), palette.tone4, .8), { delay: .28 });
};
var doubleFrame = (ctx) => {
	const { width, height, palette, bleed } = ctx;
	const offset = width * .05;
	const box = rectPolygon(width * .16, height * .2, width * .68, height * .6);
	const shifted = rectPolygon(width * .16 + offset, height * .2 + offset * .6, width * .68, height * .6);
	ctx.add(drawPolygonFill(ctx.pixi, rectPolygon(-bleed, -bleed, width + bleed * 2, height + bleed * 2), palette.tone1, .9, ctx.gradient), { span: .5 });
	ctx.add(drawPolygonFill(ctx.pixi, shifted, palette.tone3, .8, ctx.gradient), {
		delay: .06,
		span: .55,
		enterDX: offset * 3
	});
	ctx.add(drawHatchFill(ctx.pixi, shifted, buildHatchSpec(ctx.seed, 43), palette.tone4, .4), {
		delay: .1,
		span: .55,
		grow: true
	});
	ctx.add(drawPolygonOutline(ctx.pixi, box, palette.ink, 3.5, .9), {
		delay: .14,
		span: .5,
		enterDY: -height * .08
	});
};
var circleWindow = (ctx) => {
	const { width, height, palette, bleed } = ctx;
	const radius = Math.min(width, height) * .34;
	const circle = circlePolygon(width / 2, height / 2, radius);
	ctx.add(drawPolygonFill(ctx.pixi, rectPolygon(-bleed, -bleed, width + bleed * 2, height + bleed * 2), palette.tone3, .92, ctx.gradient), { span: .5 });
	ctx.add(drawHatchFill(ctx.pixi, rectPolygon(-bleed, -bleed, width + bleed * 2, height + bleed * 2), buildHatchSpec(ctx.seed, 47), palette.tone4, .4), {
		delay: .04,
		span: .6,
		grow: true
	});
	ctx.add(drawPolygonFill(ctx.pixi, circle, palette.paper, .95, ctx.gradient), {
		delay: .08,
		span: .55
	});
	ctx.add(drawPolygonOutline(ctx.pixi, circle, palette.ink, 3, .9), {
		delay: .14,
		span: .5
	});
	if (!ctx.showDecor) return;
	ctx.add(drawPolygonOutline(ctx.pixi, circlePolygon(width / 2, height / 2, radius * 1.12), palette.ink, 1.2, .55), {
		delay: .2,
		drift: true
	});
};
var ladderFrame = (ctx) => {
	const { width, height, palette, bleed } = ctx;
	const left = width * .14;
	ctx.add(drawPolygonFill(ctx.pixi, rectPolygon(-bleed, -bleed, width + bleed * 2, height + bleed * 2), palette.tone1, .9, ctx.gradient), { span: .5 });
	const steps = 5;
	for (let index = 0; index < steps; index += 1) {
		const y = height * (.18 + index * .14);
		const run = width * (.06 + index * .03);
		ctx.add(drawLines(ctx.pixi, [{
			x1: left,
			y1: y,
			x2: left + run,
			y2: y
		}, {
			x1: left,
			y1: y,
			x2: left,
			y2: y + height * .14
		}], palette.tone4, index % 2 === 0 ? 3 : 1.4, .85), {
			delay: index * .05,
			span: .5,
			enterDX: -width * .1
		});
	}
	ctx.add(drawLines(ctx.pixi, [{
		x1: width * .9,
		y1: -bleed,
		x2: width * .9,
		y2: height + bleed
	}], palette.tone4, 1.4, .6), {
		delay: .28,
		span: .5,
		enterDY: height * .2
	});
};
var cornerBrackets = (ctx) => {
	const { width, height, palette, bleed } = ctx;
	const inset = Math.min(width, height) * .12;
	const arm = Math.min(width, height) * .16;
	ctx.add(drawPolygonFill(ctx.pixi, rectPolygon(-bleed, -bleed, width + bleed * 2, height + bleed * 2), palette.tone2, .9, ctx.gradient), { span: .5 });
	[
		[
			inset,
			inset,
			1,
			1
		],
		[
			width - inset,
			inset,
			-1,
			1
		],
		[
			inset,
			height - inset,
			1,
			-1
		],
		[
			width - inset,
			height - inset,
			-1,
			-1
		]
	].forEach(([x, y, sx, sy], index) => {
		ctx.add(drawLines(ctx.pixi, [{
			x1: x,
			y1: y,
			x2: x + sx * arm,
			y2: y
		}, {
			x1: x,
			y1: y,
			x2: x,
			y2: y + sy * arm
		}], palette.ink, 3.5, .9), {
			delay: index * .05,
			span: .5,
			enterDX: sx * width * .06,
			enterDY: sy * height * .06
		});
	});
	if (!ctx.showDecor) return;
	const dotted = visualizerHash01(ctx.seed, 2, 53) > .5;
	ctx.add(dotted ? drawSquareMarks(ctx.pixi, buildDotRow(ctx.seed, 59, width * .5, height * .16, 3, width * .03, 6, 0), palette.tone4, .8) : drawCrossMarks(ctx.pixi, buildCrossRow(ctx.seed, 61, width * .44, height * .84, 3, width * .04, 7), palette.tone4, 1.8, .8), {
		delay: .24,
		drift: true
	});
};
var insetBox = (ctx) => {
	const { width, height, palette, bleed } = ctx;
	const box = rectPolygon(width * .14, height * .2, width * .72, height * .6);
	ctx.add(drawPolygonFill(ctx.pixi, rectPolygon(-bleed, -bleed, width + bleed * 2, height + bleed * 2), palette.tone1, .9, ctx.gradient), { span: .5 });
	ctx.add(drawPolygonFill(ctx.pixi, box, palette.tone3, .55, ctx.gradient), {
		delay: .05,
		span: .55,
		enterDY: height * .06
	});
	ctx.add(drawPolygonOutline(ctx.pixi, box, palette.ink, 2.4, .85), {
		delay: .1,
		span: .5
	});
};
var bracketPair = (ctx) => {
	const { width, height, palette, bleed } = ctx;
	const inset = width * .16;
	const arm = width * .09;
	const top = height * .26;
	const bottom = height * .74;
	ctx.add(drawPolygonFill(ctx.pixi, rectPolygon(-bleed, -bleed, width + bleed * 2, height + bleed * 2), palette.tone2, .9, ctx.gradient), { span: .5 });
	[1, -1].forEach((side, index) => {
		const x = side === 1 ? inset : width - inset;
		ctx.add(drawLines(ctx.pixi, [
			{
				x1: x,
				y1: top,
				x2: x + side * arm,
				y2: top
			},
			{
				x1: x,
				y1: top,
				x2: x,
				y2: bottom
			},
			{
				x1: x,
				y1: bottom,
				x2: x + side * arm,
				y2: bottom
			}
		], palette.ink, 4, .9), {
			delay: index * .07,
			span: .5,
			enterDX: side * width * .08
		});
	});
};
var archWindow = (ctx) => {
	const { width, height, palette, bleed } = ctx;
	const radius = width * .24;
	const cx = width / 2;
	const shoulder = height * .42;
	ctx.add(drawPolygonFill(ctx.pixi, rectPolygon(-bleed, -bleed, width + bleed * 2, height + bleed * 2), palette.tone3, .92, ctx.gradient), { span: .5 });
	const arch = circlePolygon(cx, shoulder, radius, 48);
	const body = rectPolygon(cx - radius, shoulder, radius * 2, height * .4);
	ctx.add(drawPolygonFill(ctx.pixi, arch, palette.paper, .95, ctx.gradient), {
		delay: .05,
		span: .55,
		enterDY: -height * .08
	});
	ctx.add(drawPolygonFill(ctx.pixi, body, palette.paper, .95, ctx.gradient), {
		delay: .05,
		span: .55,
		enterDY: height * .08
	});
	ctx.add(drawPolygonOutline(ctx.pixi, arch, palette.ink, 2.4, .8), {
		delay: .12,
		span: .5
	});
	ctx.add(drawPolygonOutline(ctx.pixi, body, palette.ink, 2.4, .8), {
		delay: .12,
		span: .5
	});
};
var gridCells = (ctx) => {
	const { width, height, palette, bleed } = ctx;
	ctx.add(drawPolygonFill(ctx.pixi, rectPolygon(-bleed, -bleed, width + bleed * 2, height + bleed * 2), palette.tone1, .9, ctx.gradient), { span: .5 });
	const left = width * .12;
	const top = height * .18;
	const cellWidth = width * .76 / 3;
	const cellHeight = height * .64 / 3;
	for (let row = 0; row < 3; row += 1) for (let column = 0; column < 3; column += 1) {
		const cell = rectPolygon(left + cellWidth * column, top + cellHeight * row, cellWidth, cellHeight);
		const index = row * 3 + column;
		if (row === 1 && column === 1) ctx.add(drawPolygonFill(ctx.pixi, cell, palette.tone4, .75, ctx.gradient), {
			delay: index * .03,
			span: .5
		});
		ctx.add(drawPolygonOutline(ctx.pixi, cell, palette.tone4, 1.2, .6), {
			delay: index * .03,
			span: .5
		});
	}
};
var keyhole = (ctx) => {
	const { width, height, palette, bleed } = ctx;
	const radius = Math.min(width, height) * .19;
	const cx = width / 2;
	const cy = height * .36;
	ctx.add(drawPolygonFill(ctx.pixi, rectPolygon(-bleed, -bleed, width + bleed * 2, height + bleed * 2), palette.tone4, .94, ctx.gradient), { span: .5 });
	const head = circlePolygon(cx, cy, radius, 48);
	const shaft = rectPolygon(cx - radius * .55, cy, radius * 1.1, height * .46);
	ctx.add(drawPolygonFill(ctx.pixi, head, palette.paper, .96, ctx.gradient), {
		delay: .05,
		span: .55
	});
	ctx.add(drawPolygonFill(ctx.pixi, shaft, palette.paper, .96, ctx.gradient), {
		delay: .08,
		span: .55,
		enterDY: height * .1
	});
	ctx.add(drawPolygonOutline(ctx.pixi, head, palette.ink, 2, .7), {
		delay: .14,
		span: .5
	});
};
var TEMPERA_FRAME_COMPOSITIONS = {
	"frame-window": frameWindow,
	"double-frame": doubleFrame,
	"circle-window": circleWindow,
	"ladder-frame": ladderFrame,
	"corner-brackets": cornerBrackets,
	"inset-box": insetBox,
	"bracket-pair": bracketPair,
	"arch-window": archWindow,
	"grid-cells": gridCells,
	"keyhole": keyhole
};
//#endregion
//#region src/components/visualizer/tempera/compositions/temperaPosterCompositions.ts
var posterPanel = (ctx) => {
	const { width, height, palette } = ctx;
	const poster = ctx.createGroup(-.06, width / 2, height / 2);
	const solid = diamondPolygon(-width * .12, 0, width * .42, height * .66);
	const hatched = diamondPolygon(width * .2, -height * .06, width * .3, height * .48);
	ctx.add(drawPolygonFill(ctx.pixi, solid, palette.ink, .92, ctx.gradient), {
		enterDX: -width * .6,
		span: .55
	}, poster);
	ctx.add(drawHatchFill(ctx.pixi, hatched, buildHatchSpec(ctx.seed, 41), palette.tone4, .7), {
		delay: .08,
		grow: true,
		span: .55
	}, poster);
	ctx.add(drawPolygonOutline(ctx.pixi, hatched, palette.ink, 2, .8), {
		delay: .12,
		span: .55
	}, poster);
	ctx.add(drawPolyline(ctx.pixi, buildWavyPath(ctx.seed, 43, -width * .6, width * .6, height * .42, height * .02), palette.tone4, 2, .7), {
		delay: .2,
		enterDY: height * .1
	}, poster);
};
var diamondStack = (ctx) => {
	const { width, height, palette, bleed } = ctx;
	ctx.add(drawPolygonFill(ctx.pixi, rectPolygon(-bleed, -bleed, width + bleed * 2, height + bleed * 2), palette.tone1, .9, ctx.gradient), { span: .5 });
	[
		palette.ink,
		palette.tone4,
		palette.tone3
	].forEach((tone, index) => {
		const scale = 1 - index * .28;
		const cx = width * (.34 + index * .24);
		const cy = height * (.52 - index * .14);
		ctx.add(drawPolygonFill(ctx.pixi, diamondPolygon(cx, cy, width * .3 * scale, height * .46 * scale), tone, .93, ctx.gradient), {
			delay: index * .07,
			span: .55,
			enterDX: width * .25,
			enterDY: -height * .12
		});
	});
};
var slashPoster = (ctx) => {
	const { width, height, palette, bleed } = ctx;
	const lean = height * .34;
	const band = [
		-bleed,
		height * .24 + lean,
		width + bleed,
		height * .24 - lean,
		width + bleed,
		height * .72 - lean,
		-bleed,
		height * .72 + lean
	];
	ctx.add(drawPolygonFill(ctx.pixi, rectPolygon(-bleed, -bleed, width + bleed * 2, height + bleed * 2), palette.tone1, .9, ctx.gradient), { span: .5 });
	ctx.add(drawPolygonFill(ctx.pixi, band, palette.tone4, .94, ctx.gradient), {
		delay: .05,
		span: .55,
		enterDX: -width * .4
	});
	ctx.add(drawHatchFill(ctx.pixi, band, {
		...buildHatchSpec(ctx.seed, 67),
		angle: Math.PI / 3
	}, palette.paper, .3), {
		delay: .1,
		span: .55,
		grow: true
	});
	ctx.add(drawPolygonOutline(ctx.pixi, band, palette.ink, 2.2, .8), {
		delay: .14,
		span: .5
	});
};
var arrowWedge = (ctx) => {
	const { width, height, palette, bleed } = ctx;
	const apex = height * (.24 + visualizerHash01(ctx.seed, 3, 71) * .14);
	const thickness = height * .2;
	const chevron = [
		-bleed,
		height + bleed,
		width * .5,
		apex,
		width + bleed,
		height + bleed,
		width + bleed,
		height + bleed,
		width * .5,
		apex + thickness,
		-bleed,
		height + bleed
	];
	ctx.add(drawPolygonFill(ctx.pixi, rectPolygon(-bleed, -bleed, width + bleed * 2, height + bleed * 2), palette.tone1, .9, ctx.gradient), { span: .5 });
	ctx.add(drawPolygonFill(ctx.pixi, [
		-bleed,
		height + bleed,
		width * .5,
		apex,
		width + bleed,
		height + bleed
	], palette.tone4, .94, ctx.gradient), {
		delay: .05,
		span: .55,
		enterDY: height * .3
	});
	ctx.add(drawHatchFill(ctx.pixi, chevron, {
		...buildHatchSpec(ctx.seed, 73),
		angle: -Math.PI / 4
	}, palette.paper, .35), {
		delay: .1,
		span: .55,
		grow: true
	});
	ctx.add(drawPolyline(ctx.pixi, [
		-bleed,
		height * .9,
		width * .5,
		apex - thickness * .4,
		width + bleed,
		height * .9
	], palette.ink, 2, .7), {
		delay: .16,
		span: .5,
		enterDY: -height * .1
	});
};
var edgeBleed = (ctx) => {
	const { width, height, palette, bleed } = ctx;
	const fromLeft = visualizerHash01(ctx.seed, 4, 79) > .5;
	const cover = width * .42;
	const mass = fromLeft ? rectPolygon(-bleed, -bleed, cover + bleed, height + bleed * 2) : rectPolygon(width - cover, -bleed, cover + bleed, height + bleed * 2);
	ctx.add(drawPolygonFill(ctx.pixi, rectPolygon(-bleed, -bleed, width + bleed * 2, height + bleed * 2), palette.tone1, .9, ctx.gradient), { span: .5 });
	ctx.add(drawPolygonFill(ctx.pixi, mass, palette.ink, .93, ctx.gradient), {
		delay: .05,
		span: .55,
		enterDX: (fromLeft ? -1 : 1) * width * .4
	});
	ctx.add(drawHatchFill(ctx.pixi, mass, buildHatchSpec(ctx.seed, 83), palette.paper, .22), {
		delay: .12,
		span: .55,
		grow: true
	});
};
var triangleMass = (ctx) => {
	const { width, height, palette, bleed } = ctx;
	const fromLeft = visualizerHash01(ctx.seed, 91, 89) > .5;
	const apexX = fromLeft ? width * 1.02 : -width * .02;
	const triangle = [
		fromLeft ? -bleed : width + bleed,
		-bleed,
		fromLeft ? -bleed : width + bleed,
		height + bleed,
		apexX,
		height * (.3 + visualizerHash01(ctx.seed, 93, 97) * .3)
	];
	ctx.add(drawPolygonFill(ctx.pixi, rectPolygon(-bleed, -bleed, width + bleed * 2, height + bleed * 2), palette.tone1, .9, ctx.gradient), { span: .5 });
	ctx.add(drawPolygonFill(ctx.pixi, triangle, palette.tone4, .94, ctx.gradient), {
		delay: .05,
		span: .55,
		enterDX: (fromLeft ? -1 : 1) * width * .35
	});
	ctx.add(drawHatchFill(ctx.pixi, triangle, buildHatchSpec(ctx.seed, 101), palette.paper, .24), {
		delay: .12,
		span: .55,
		grow: true
	});
};
var ribbonCross = (ctx) => {
	const { width, height, palette, bleed } = ctx;
	const half = height * .14;
	const lean = height * .3;
	const ribbon = (sign) => [
		-bleed,
		height / 2 + sign * lean - half,
		width + bleed,
		height / 2 - sign * lean - half,
		width + bleed,
		height / 2 - sign * lean + half,
		-bleed,
		height / 2 + sign * lean + half
	];
	ctx.add(drawPolygonFill(ctx.pixi, rectPolygon(-bleed, -bleed, width + bleed * 2, height + bleed * 2), palette.tone1, .9, ctx.gradient), { span: .5 });
	ctx.add(drawPolygonFill(ctx.pixi, ribbon(1), palette.tone3, .8, ctx.gradient), {
		delay: .05,
		span: .55,
		enterDX: -width * .3
	});
	ctx.add(drawPolygonFill(ctx.pixi, ribbon(-1), palette.tone4, .8, ctx.gradient), {
		delay: .11,
		span: .55,
		enterDX: width * .3
	});
};
var halfDisc = (ctx) => {
	const { width, height, palette, bleed } = ctx;
	const fromRight = visualizerHash01(ctx.seed, 103, 107) > .5;
	const radius = Math.hypot(width, height) * .62;
	const disc = circlePolygon(fromRight ? width + radius * .55 : -radius * .55, height * .5, radius, 64);
	ctx.add(drawPolygonFill(ctx.pixi, rectPolygon(-bleed, -bleed, width + bleed * 2, height + bleed * 2), palette.tone1, .9, ctx.gradient), { span: .5 });
	ctx.add(drawPolygonFill(ctx.pixi, disc, palette.tone4, .94, ctx.gradient), {
		delay: .05,
		span: .55,
		enterDX: (fromRight ? 1 : -1) * width * .3
	});
	ctx.add(drawPolygonOutline(ctx.pixi, disc, palette.ink, 2, .6), {
		delay: .12,
		span: .5
	});
};
var stackedSlabs = (ctx) => {
	const { width, height, palette, bleed } = ctx;
	ctx.add(drawPolygonFill(ctx.pixi, rectPolygon(-bleed, -bleed, width + bleed * 2, height + bleed * 2), palette.tone1, .9, ctx.gradient), { span: .5 });
	[
		palette.tone2,
		palette.tone3,
		palette.tone4
	].forEach((tone, index) => {
		const group = ctx.createGroup(-.09 + index * .08, width / 2, height / 2);
		const slab = rectPolygon(-width * (.42 - index * .05), -height * (.3 - index * .03), width * (.84 - index * .1), height * (.6 - index * .06));
		ctx.add(drawPolygonFill(ctx.pixi, slab, tone, .93, ctx.gradient), {
			delay: index * .07,
			span: .55,
			enterDX: width * .2,
			enterDY: height * .12
		}, group);
	});
};
var wedgePair = (ctx) => {
	const { width, height, palette, bleed } = ctx;
	const waist = width * (.2 + visualizerHash01(ctx.seed, 109, 113) * .1);
	ctx.add(drawPolygonFill(ctx.pixi, rectPolygon(-bleed, -bleed, width + bleed * 2, height + bleed * 2), palette.tone1, .9, ctx.gradient), { span: .5 });
	ctx.add(drawPolygonFill(ctx.pixi, [
		-bleed,
		-bleed,
		(width - waist) / 2,
		height / 2,
		-bleed,
		height + bleed
	], palette.tone4, .94, ctx.gradient), {
		delay: .05,
		span: .55,
		enterDX: -width * .25
	});
	ctx.add(drawPolygonFill(ctx.pixi, [
		width + bleed,
		-bleed,
		(width + waist) / 2,
		height / 2,
		width + bleed,
		height + bleed
	], palette.tone4, .94, ctx.gradient), {
		delay: .11,
		span: .55,
		enterDX: width * .25
	});
};
var TEMPERA_POSTER_COMPOSITIONS = {
	"poster-panel": posterPanel,
	"diamond-stack": diamondStack,
	"slash-poster": slashPoster,
	"arrow-wedge": arrowWedge,
	"edge-bleed": edgeBleed,
	"triangle-mass": triangleMass,
	"ribbon-cross": ribbonCross,
	"half-disc": halfDisc,
	"stacked-slabs": stackedSlabs,
	"wedge-pair": wedgePair
};
//#endregion
//#region src/components/visualizer/tempera/compositions/temperaSparseCompositions.ts
var quietLine = (ctx) => {
	const { width, height, palette } = ctx;
	const gridWidth = width * .7;
	const gridX = (width - gridWidth) / 2;
	[
		.38,
		.5,
		.62
	].forEach((ratio, index) => {
		ctx.add(drawPolygonFill(ctx.pixi, rectPolygon(gridX, height * ratio, gridWidth, 1), palette.line, 1, ctx.gradient), {
			delay: index * .08,
			span: .6,
			enterDX: (index % 2 === 0 ? -1 : 1) * width * .2
		});
	});
	if (!ctx.showDecor) return;
	ctx.add(drawPolyline(ctx.pixi, buildScribblePath(ctx.decor.scribbleSeed, 47, width * .2, height * .26, Math.min(width, height) * .09, 2), palette.tone4, 1.6, .7), {
		delay: .24,
		span: .6
	});
	const tuftX = width * .82;
	const tuftY = height * .74;
	ctx.add(drawLines(ctx.pixi, Array.from({ length: 6 }, (_, index) => {
		const lean = (visualizerHash01(ctx.decor.scribbleSeed, index, 59) - .5) * 34;
		return {
			x1: tuftX + index * 7,
			y1: tuftY,
			x2: tuftX + index * 7 + lean,
			y2: tuftY - 24 - index * 3
		};
	}), palette.tone4, 1.4, .7), {
		delay: .3,
		span: .55
	});
};
var starfieldDots = (ctx) => {
	const { width, height, palette, bleed } = ctx;
	const spacing = Math.max(24, Math.sqrt(width * height / 900));
	const marks = buildDotGrid(width + bleed, height + bleed, spacing, 2.6);
	const dense = marks.filter((mark) => mark.y > height * .45);
	const sparse = marks.filter((mark) => mark.y <= height * .45 && (mark.x + mark.y) % 3 < 1);
	ctx.add(drawSquareMarks(ctx.pixi, dense, palette.tone4, .45), {
		span: .6,
		enterDY: height * .2
	});
	ctx.add(drawSquareMarks(ctx.pixi, sparse, palette.tone4, .25), {
		delay: .08,
		span: .6,
		enterDY: -height * .15
	});
	if (!ctx.showDecor) return;
	ctx.add(drawLines(ctx.pixi, [{
		x1: -bleed,
		y1: height * .45,
		x2: width + bleed,
		y2: height * .45
	}], palette.tone4, 1.2, .5), {
		delay: .2,
		span: .5,
		enterDX: width * .2
	});
};
var rippleLines = (ctx) => {
	const { width, height, palette, bleed } = ctx;
	const count = 7;
	for (let index = 0; index < count; index += 1) {
		const y = height * (.16 + index * .11);
		const amplitude = height * (.006 + index * .004);
		ctx.add(drawPolyline(ctx.pixi, buildWavyPath(ctx.seed, 89 + index, -bleed, width + bleed, y, amplitude, 26), palette.tone4, index % 3 === 0 ? 2 : 1.1, .55), {
			delay: index * .045,
			span: .6,
			enterDX: (index % 2 === 0 ? -1 : 1) * width * .15
		});
	}
};
var hairGrid = (ctx) => {
	const { width, height, palette, bleed } = ctx;
	const columns = 6;
	const rows = 4;
	const vertical = Array.from({ length: 7 }, (_, index) => ({
		x1: width / columns * index,
		y1: -bleed,
		x2: width / columns * index,
		y2: height + bleed
	}));
	const horizontal = Array.from({ length: 5 }, (_, index) => ({
		x1: -bleed,
		y1: height / rows * index,
		x2: width + bleed,
		y2: height / rows * index
	}));
	ctx.add(drawLines(ctx.pixi, vertical, palette.line, 1, .8), {
		span: .6,
		enterDY: -height * .1
	});
	ctx.add(drawLines(ctx.pixi, horizontal, palette.line, 1, .8), {
		delay: .08,
		span: .6,
		enterDX: width * .1
	});
};
var marginRule = (ctx) => {
	const { width, height, palette, bleed } = ctx;
	const fromLeft = visualizerHash01(ctx.seed, 121, 127) > .5;
	const x = fromLeft ? width * .12 : width * .88;
	ctx.add(drawPolygonFill(ctx.pixi, rectPolygon(x - 3, -bleed, 6, height + bleed * 2), palette.tone4, .9, ctx.gradient), {
		span: .6,
		enterDY: height * .15
	});
	if (!ctx.showDecor) return;
	ctx.add(drawSquareMarks(ctx.pixi, [
		0,
		1,
		2
	].map((index) => ({
		x: x + (fromLeft ? 22 : -22),
		y: height * (.32 + index * .18),
		size: 7,
		rotation: 0
	})), palette.tone4, .8), {
		delay: .22,
		drift: true
	});
};
var dotDrift = (ctx) => {
	const { width, height, palette, bleed } = ctx;
	const spacing = Math.max(22, Math.sqrt(width * height / 1200));
	const marks = buildDotGrid(width + bleed, height + bleed, spacing, 2.4);
	const span = width + height;
	const near = marks.filter((mark) => mark.x + mark.y > span * .5);
	const far = marks.filter((mark) => mark.x + mark.y <= span * .5 && (mark.x + mark.y) % 2 < 1);
	ctx.add(drawSquareMarks(ctx.pixi, near, palette.tone4, .5), {
		span: .6,
		enterDX: width * .12
	});
	ctx.add(drawSquareMarks(ctx.pixi, far, palette.tone4, .24), {
		delay: .08,
		span: .6,
		enterDX: -width * .12
	});
};
var arcSweep = (ctx) => {
	const { width, height, palette } = ctx;
	const cx = width * (visualizerHash01(ctx.seed, 131, 137) > .5 ? 1.15 : -.15);
	const cy = height * 1.05;
	const base = Math.hypot(width, height) * .42;
	for (let index = 0; index < 5; index += 1) ctx.add(drawPolygonOutline(ctx.pixi, circlePolygon(cx, cy, base + index * base * .22, 72), palette.tone4, index % 2 === 0 ? 1.8 : 1, .55), {
		delay: index * .05,
		span: .6,
		enterDY: height * .08
	});
};
var blankPage = (ctx) => {
	const { width, height, palette } = ctx;
	ctx.add(drawLines(ctx.pixi, [{
		x1: width * .18,
		y1: height * .7,
		x2: width * .36,
		y2: height * .7
	}], palette.line, 1.4, .8), {
		span: .6,
		enterDX: -width * .12
	});
	if (!ctx.showDecor) return;
	ctx.add(drawPolyline(ctx.pixi, buildScribblePath(ctx.decor.scribbleSeed, 139, width * .82, height * .26, Math.min(width, height) * .06, 2), palette.tone4, 1.4, .6), {
		delay: .28,
		span: .6
	});
};
var TEMPERA_SPARSE_COMPOSITIONS = {
	"quiet-line": quietLine,
	"starfield-dots": starfieldDots,
	"ripple-lines": rippleLines,
	"hair-grid": hairGrid,
	"margin-rule": marginRule,
	"dot-drift": dotDrift,
	"arc-sweep": arcSweep,
	"blank-page": blankPage
};
//#endregion
//#region src/components/visualizer/tempera/compositions/temperaCinemaCompositions.ts
/**
* Fits a window of the given aspect inside the frame. Real pixel dimensions are used rather
* than viewport fractions, because a "square" window has to look square on any display.
*/
var fitWindow = (width, height, aspect, fill) => {
	const maxWidth = width * fill;
	const maxHeight = height * fill;
	const windowWidth = Math.min(maxWidth, maxHeight * aspect);
	const windowHeight = windowWidth / aspect;
	return {
		x: (width - windowWidth) / 2,
		y: (height - windowHeight) / 2,
		width: windowWidth,
		height: windowHeight
	};
};
/**
* Draws the matte as four bars rather than a filled shape with a hole: the bars stay convex,
* which the hatch clipper needs, and they can each carry their own entrance.
*/
var addMatte = (ctx, hole, tone) => {
	const { width, height, bleed } = ctx;
	[
		{
			polygon: rectPolygon(-bleed, -bleed, width + bleed * 2, hole.y + bleed),
			enterDX: 0,
			enterDY: -height * .2
		},
		{
			polygon: rectPolygon(-bleed, hole.y + hole.height, width + bleed * 2, height - hole.y - hole.height + bleed),
			enterDX: 0,
			enterDY: height * .2
		},
		{
			polygon: rectPolygon(-bleed, hole.y, hole.x + bleed, hole.height),
			enterDX: -width * .2,
			enterDY: 0
		},
		{
			polygon: rectPolygon(hole.x + hole.width, hole.y, width - hole.x - hole.width + bleed, hole.height),
			enterDX: width * .2,
			enterDY: 0
		}
	].forEach((bar, index) => {
		ctx.add(drawPolygonFill(ctx.pixi, bar.polygon, tone, .96, ctx.gradient), {
			delay: index * .04,
			span: .5,
			enterDX: bar.enterDX,
			enterDY: bar.enterDY
		});
	});
	ctx.add(drawPolygonOutline(ctx.pixi, rectPolygon(hole.x, hole.y, hole.width, hole.height), ctx.palette.ink, 1.6, .5), {
		delay: .2,
		span: .5
	});
};
var addWindowWash = (ctx, hole, alpha) => {
	const polygon = rectPolygon(hole.x, hole.y, hole.width, hole.height);
	ctx.add(drawPolygonFill(ctx.pixi, polygon, ctx.palette.tone1, alpha, ctx.gradient), { span: .55 });
	ctx.add(drawHatchFill(ctx.pixi, polygon, buildHatchSpec(ctx.seed, 149, 1.5), ctx.palette.tone4, .2), {
		delay: .1,
		span: .6,
		grow: true
	});
};
var matte = (aspect, fill, washAlpha = .35) => (ctx) => {
	const hole = fitWindow(ctx.width, ctx.height, aspect, fill);
	addWindowWash(ctx, hole, washAlpha);
	addMatte(ctx, hole, ctx.palette.tone4);
	if (!ctx.showDecor) return;
	ctx.add(drawLines(ctx.pixi, [{
		x1: hole.x,
		y1: hole.y - ctx.height * .05,
		x2: hole.x,
		y2: hole.y - ctx.height * .02
	}, {
		x1: hole.x + hole.width,
		y1: hole.y + hole.height + ctx.height * .02,
		x2: hole.x + hole.width,
		y2: hole.y + hole.height + ctx.height * .05
	}], ctx.palette.paper, 2, .6), {
		delay: .26,
		span: .5
	});
};
var cinemaTwin = (ctx) => {
	const { width, height, palette, bleed } = ctx;
	const inset = height * .16;
	const gutter = width * .04;
	const left = {
		x: width * .08,
		y: inset,
		width: width * .5,
		height: height - inset * 2
	};
	const right = {
		x: left.x + left.width + gutter,
		y: inset + height * .1,
		width: width * .28,
		height: height - inset * 2 - height * .2
	};
	ctx.add(drawPolygonFill(ctx.pixi, rectPolygon(-bleed, -bleed, width + bleed * 2, height + bleed * 2), palette.tone4, .96, ctx.gradient), { span: .5 });
	[left, right].forEach((hole, index) => {
		const polygon = rectPolygon(hole.x, hole.y, hole.width, hole.height);
		ctx.add(drawPolygonFill(ctx.pixi, polygon, palette.tone1, index === 0 ? .4 : .85, ctx.gradient), {
			delay: index * .08,
			span: .55,
			enterDX: (index === 0 ? -1 : 1) * width * .14
		});
		ctx.add(drawPolygonOutline(ctx.pixi, polygon, palette.ink, 1.6, .5), {
			delay: .16 + index * .05,
			span: .5
		});
	});
	if (!ctx.showDecor) return;
	ctx.add(drawHatchFill(ctx.pixi, rectPolygon(right.x, right.y, right.width, right.height), buildHatchSpec(ctx.seed, 151), palette.tone4, .35), {
		delay: .24,
		span: .6,
		grow: true
	});
};
var jitteredFill = (ctx, base) => base + (visualizerHash01(ctx.seed, 157, 163) - .5) * .06;
var TEMPERA_CINEMA_COMPOSITIONS = {
	"cinema-scope": (ctx) => matte(2.39, jitteredFill(ctx, .88))(ctx),
	"cinema-wide": (ctx) => matte(1.85, jitteredFill(ctx, .84))(ctx),
	"cinema-academy": (ctx) => matte(1.33, jitteredFill(ctx, .78))(ctx),
	"cinema-square": (ctx) => matte(1, jitteredFill(ctx, .72))(ctx),
	"cinema-portrait": (ctx) => matte(.75, jitteredFill(ctx, .72))(ctx),
	"cinema-tall": (ctx) => matte(.5625, jitteredFill(ctx, .72))(ctx),
	"cinema-twin": cinemaTwin
};
//#endregion
//#region src/components/visualizer/tempera/temperaCurves.ts
var TAU = Math.PI * 2;
/** Convex. */
var ellipsePolygon = (cx, cy, rx, ry, segments = 32) => {
	const count = Math.max(8, Math.round(segments));
	const points = [];
	for (let index = 0; index < count; index += 1) {
		const angle = index / count * TAU;
		points.push(cx + Math.cos(angle) * rx, cy + Math.sin(angle) * ry);
	}
	return points;
};
/** Convex. The sticker plate: a rectangle whose corners are quarter arcs. */
var roundedRectPolygon = (x, y, width, height, radius, cornerSegments = 6) => {
	const limit = Math.max(0, Math.min(radius, Math.min(width, height) / 2));
	const steps = Math.max(1, Math.round(cornerSegments));
	const corners = [
		[
			x + width - limit,
			y + limit,
			-Math.PI / 2
		],
		[
			x + width - limit,
			y + height - limit,
			0
		],
		[
			x + limit,
			y + height - limit,
			Math.PI / 2
		],
		[
			x + limit,
			y + limit,
			Math.PI
		]
	];
	const points = [];
	corners.forEach(([ccx, ccy, start]) => {
		for (let step = 0; step <= steps; step += 1) {
			const angle = start + step / steps * (Math.PI / 2);
			points.push(ccx + Math.cos(angle) * limit, ccy + Math.sin(angle) * limit);
		}
	});
	return points;
};
/** Rotates a polygon about a pivot. Convexity is preserved, so hatchable shapes stay hatchable. */
var rotatePolygon = (polygon, cx, cy, angle) => {
	const cos = Math.cos(angle);
	const sin = Math.sin(angle);
	const points = [];
	for (let index = 0; index < polygon.length; index += 2) {
		const dx = polygon[index] - cx;
		const dy = polygon[index + 1] - cy;
		points.push(cx + dx * cos - dy * sin, cy + dx * sin + dy * cos);
	}
	return points;
};
/**
* Concave. An outline with `lobes` sinusoidal bumps, normalised so it still fits exactly in
* rx/ry. A small amplitude reads as a cloud or a lace medallion, a large one as a rosette.
*/
var lobedPolygon = (cx, cy, rx, ry, lobes, amplitude, segments = 96) => {
	const count = Math.max(24, Math.round(segments));
	const petals = Math.max(1, Math.round(lobes));
	const swell = Math.max(0, amplitude);
	const points = [];
	for (let index = 0; index < count; index += 1) {
		const angle = index / count * TAU;
		const scale = (1 + Math.cos(angle * petals) * swell) / (1 + swell);
		points.push(cx + Math.cos(angle) * rx * scale, cy + Math.sin(angle) * ry * scale);
	}
	return points;
};
/**
* Concave. A band with a flat edge at `flatY` and a row of tangent half-round bumps hanging
* off `baseY` - the frill. Bump radius is half the bump width, so the count alone sets how
* fine the lace reads.
*/
var scallopBandPolygon = (x0, x1, flatY, baseY, bumps, segmentsPerBump = 10) => {
	const count = Math.max(1, Math.round(bumps));
	const steps = Math.max(3, Math.round(segmentsPerBump));
	const span = (x1 - x0) / count;
	const radius = Math.abs(span) / 2;
	const direction = baseY >= flatY ? 1 : -1;
	const points = [
		x0,
		flatY,
		x1,
		flatY
	];
	for (let bump = count - 1; bump >= 0; bump -= 1) {
		const cx = x0 + span * (bump + .5);
		for (let step = 0; step <= steps; step += 1) {
			const angle = step / steps * Math.PI;
			points.push(cx + Math.cos(angle) * (span / 2), baseY + direction * Math.sin(angle) * radius);
		}
	}
	return points;
};
/**
* Concave. The classic parametric heart, sampled and then normalised into the rx/ry box, so
* callers size it like any other shape instead of carrying the curve's own scale.
*/
var heartPolygon = (cx, cy, rx, ry, segments = 64) => {
	const count = Math.max(16, Math.round(segments));
	const raw = [];
	let minX = Number.POSITIVE_INFINITY;
	let maxX = Number.NEGATIVE_INFINITY;
	let minY = Number.POSITIVE_INFINITY;
	let maxY = Number.NEGATIVE_INFINITY;
	for (let index = 0; index < count; index += 1) {
		const t = index / count * TAU;
		const x = Math.sin(t) ** 3 * 16;
		const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
		raw.push(x, y);
		minX = Math.min(minX, x);
		maxX = Math.max(maxX, x);
		minY = Math.min(minY, y);
		maxY = Math.max(maxY, y);
	}
	const halfWidth = Math.max(1e-6, (maxX - minX) / 2);
	const halfHeight = Math.max(1e-6, (maxY - minY) / 2);
	const midX = (minX + maxX) / 2;
	const midY = (minY + maxY) / 2;
	const points = [];
	for (let index = 0; index < raw.length; index += 2) points.push(cx + (raw[index] - midX) / halfWidth * rx, cy + (raw[index + 1] - midY) / halfHeight * ry);
	return points;
};
/**
* Concave. One segment of a ring, from `startAngle` to `endAngle`. A ring of these leaves the
* spokes between them and the hub inside them standing - which is how a ring gets punched out
* of a plate without the middle falling out of it.
*/
var annularSectorPolygon = (cx, cy, innerRadius, outerRadius, startAngle, endAngle, segments = 10) => {
	const steps = Math.max(2, Math.round(segments));
	const points = [];
	for (let step = 0; step <= steps; step += 1) {
		const angle = startAngle + (endAngle - startAngle) * step / steps;
		points.push(cx + Math.cos(angle) * outerRadius, cy + Math.sin(angle) * outerRadius);
	}
	for (let step = steps; step >= 0; step -= 1) {
		const angle = startAngle + (endAngle - startAngle) * step / steps;
		points.push(cx + Math.cos(angle) * innerRadius, cy + Math.sin(angle) * innerRadius);
	}
	return points;
};
/** Concave. Four tips with a tight waist is the VN sparkle; more tips read as a star. */
var starPolygon = (cx, cy, outerRadius, innerRadius, points, rotation = 0) => {
	const tips = Math.max(3, Math.round(points));
	const polygon = [];
	for (let index = 0; index < tips * 2; index += 1) {
		const radius = index % 2 === 0 ? outerRadius : innerRadius;
		const angle = rotation - Math.PI / 2 + index / (tips * 2) * TAU;
		polygon.push(cx + Math.cos(angle) * radius, cy + Math.sin(angle) * radius);
	}
	return polygon;
};
/**
* Concave. A band whose centreline sags along half a sine wave and whose ends are cut square,
* so it can run past both frame edges and still read as one curved ribbon.
*/
var arcRibbonPolygon = (x0, x1, y, thickness, sag, steps = 28) => {
	const count = Math.max(4, Math.round(steps));
	const half = thickness / 2;
	const top = [];
	const bottom = [];
	for (let index = 0; index <= count; index += 1) {
		const progress = index / count;
		const x = x0 + (x1 - x0) * progress;
		const centre = y + Math.sin(progress * Math.PI) * sag;
		top.push(x, centre - half);
		bottom.push(x, centre + half);
	}
	const points = [...top];
	for (let index = bottom.length - 2; index >= 0; index -= 2) points.push(bottom[index], bottom[index + 1]);
	return points;
};
/**
* A seeded disc field on a jittered lattice. The lattice keeps the coverage even across the
* frame; the per-cell jitter is what stops it reading as a grid of dots.
*/
var buildDiscField = (seed, salt, width, height, count, radius) => {
	const total = Math.max(0, Math.round(count));
	if (total === 0 || width <= 0 || height <= 0) return [];
	const columns = Math.max(1, Math.round(Math.sqrt(total * (width / height))));
	const rows = Math.max(1, Math.ceil(total / columns));
	const cellWidth = width / columns;
	const cellHeight = height / rows;
	const discs = [];
	for (let index = 0; index < total; index += 1) {
		const column = index % columns;
		const row = Math.floor(index / columns);
		discs.push({
			x: cellWidth * (column + .15 + visualizerHash01(seed, index, salt) * .7),
			y: cellHeight * (row + .15 + visualizerHash01(seed, index, salt + 3) * .7),
			radius: radius * (.55 + visualizerHash01(seed, index, salt + 7) * .75)
		});
	}
	return discs;
};
//#endregion
//#region src/components/visualizer/tempera/compositions/temperaCharmCompositions.ts
/** Every card starts from one flat field; the curved shapes sit on top of it. */
var addField$2 = (ctx, color, alpha = .92) => {
	const { width, height, bleed } = ctx;
	ctx.add(drawPolygonFill(ctx.pixi, rectPolygon(-bleed, -bleed, width + bleed * 2, height + bleed * 2), color, alpha, ctx.gradient), { span: .5 });
};
var bubbleDrift = (ctx) => {
	const { width, height, palette } = ctx;
	const unit = Math.min(width, height);
	addField$2(ctx, palette.tone1);
	const big = buildDiscField(ctx.seed, 11, width, height, 8, unit * .115);
	const small = buildDiscField(ctx.seed, 17, width, height, 13, unit * .042);
	ctx.add(drawDiscs(ctx.pixi, big, palette.tone3, .88, ctx.gradient), {
		delay: .05,
		span: .6,
		enterDY: height * .16,
		drift: true
	});
	ctx.add(drawRings(ctx.pixi, big, palette.ink, 2, .55), {
		delay: .12,
		span: .55,
		enterDY: height * .12
	});
	ctx.add(drawDiscs(ctx.pixi, small, palette.tone4, .7), {
		delay: .18,
		span: .6,
		enterDY: height * .22,
		drift: true
	});
	if (!ctx.showDecor) return;
	ctx.add(drawDiscs(ctx.pixi, big.slice(0, 2).map((disc) => ({
		x: disc.x - disc.radius * .36,
		y: disc.y - disc.radius * .36,
		radius: disc.radius * .16
	})), palette.paper, .85), {
		delay: .28,
		drift: true
	});
};
var cloudWindow = (ctx) => {
	const { width, height, palette } = ctx;
	const unit = Math.min(width, height);
	const cx = width / 2;
	const cy = height * .52;
	const rx = width * .3;
	const ry = height * .3;
	addField$2(ctx, palette.tone3);
	const cloud = lobedPolygon(cx, cy, rx, ry, 9, .1);
	ctx.add(drawPolygonFill(ctx.pixi, lobedPolygon(cx, cy + height * .025, rx * 1.05, ry * 1.05, 9, .1), palette.tone4, .5), {
		delay: .04,
		span: .6
	});
	ctx.add(drawPolygonFill(ctx.pixi, cloud, palette.paper, .96, ctx.gradient), {
		delay: .08,
		span: .55
	});
	ctx.add(drawPolygonOutline(ctx.pixi, cloud, palette.ink, 2.4, .85), {
		delay: .12,
		span: .5
	});
	if (!ctx.showDecor) return;
	ctx.add(drawDiscs(ctx.pixi, [{
		x: cx - rx * 1.16,
		y: cy + ry * .66,
		radius: unit * .035
	}, {
		x: cx - rx * 1.32,
		y: cy + ry * .9,
		radius: unit * .02
	}], palette.paper, .92, ctx.gradient), {
		delay: .22,
		drift: true
	});
};
var heartBurst = (ctx) => {
	const { width, height, palette } = ctx;
	const lean = visualizerHash01(ctx.seed, 3, 83) > .5 ? 1 : -1;
	const cx = width * .5;
	const cy = height * .52;
	const rx = width * .32;
	const ry = height * .4;
	addField$2(ctx, palette.tone4, .94);
	const main = rotatePolygon(heartPolygon(cx, cy, rx, ry), cx, cy, lean * .06);
	ctx.add(drawPolygonFill(ctx.pixi, rotatePolygon(heartPolygon(cx + lean * width * .022, cy + height * .025, rx, ry), cx, cy, lean * .06), palette.tone2, .6), {
		delay: .04,
		span: .6
	});
	ctx.add(drawPolygonFill(ctx.pixi, main, palette.paper, .95, ctx.gradient), {
		delay: .08,
		span: .55,
		enterDY: height * .1
	});
	ctx.add(drawPolygonOutline(ctx.pixi, main, palette.ink, 3, .9), {
		delay: .14,
		span: .5,
		enterDY: height * .08
	});
	[.4, .24].forEach((scale, index) => {
		const x = lean > 0 ? width * (.88 + index * .08) : width * (.12 - index * .08);
		const y = height * (.24 + index * .42);
		const group = ctx.createGroup(0, x, y);
		ctx.add(drawPolygonFill(ctx.pixi, rotatePolygon(heartPolygon(0, 0, rx * scale, ry * scale), 0, 0, -lean * .22), palette.tone2, .9, ctx.gradient), {
			delay: .2 + index * .06,
			span: .5,
			enterDX: lean * width * .12,
			drift: true
		}, group);
	});
};
var sparkleField = (ctx) => {
	const { width, height, palette } = ctx;
	const unit = Math.min(width, height);
	addField$2(ctx, palette.tone1, .88);
	const seeds = buildDiscField(ctx.seed, 23, width, height, 9, unit * .07);
	seeds.slice(0, 5).forEach((disc, index) => {
		const star = starPolygon(0, 0, disc.radius, disc.radius * .16, 4, visualizerHash01(ctx.seed, index, 29) * .9);
		const group = ctx.createGroup(0, disc.x, disc.y);
		ctx.add(drawPolygonFill(ctx.pixi, star, palette.tone4, .9, ctx.gradient), {
			delay: .06 + index * .05,
			span: .5,
			drift: true
		}, group);
	});
	ctx.add(drawDiscs(ctx.pixi, seeds.slice(5).map((disc) => ({
		...disc,
		radius: disc.radius * .22
	})), palette.tone4, .7), {
		delay: .24,
		span: .55,
		drift: true
	});
	ctx.add(drawLines(ctx.pixi, [{
		x1: width * .08,
		y1: height * .74,
		x2: width * .92,
		y2: height * .72
	}], palette.tone4, 1.2, .5), {
		delay: .3,
		span: .5,
		enterDX: -width * .12
	});
};
var petalArc = (ctx) => {
	const { width, height, palette } = ctx;
	const fromLeft = visualizerHash01(ctx.seed, 5, 89) > .5;
	const hubX = fromLeft ? -width * .1 : width * 1.1;
	const hubY = height * .12;
	const rx = width * .26;
	const ry = height * .085;
	addField$2(ctx, palette.tone2);
	for (let index = 0; index < 5; index += 1) {
		const petal = rotatePolygon(ellipsePolygon(hubX + (fromLeft ? rx : -rx), hubY, rx, ry, 28), hubX, hubY, (fromLeft ? 1 : -1) * (.18 + index * .3));
		ctx.add(drawPolygonFill(ctx.pixi, petal, index % 2 === 0 ? palette.tone3 : palette.tone1, .9, ctx.gradient), {
			delay: index * .05,
			span: .55,
			enterDY: -height * .1
		});
		ctx.add(drawPolygonOutline(ctx.pixi, petal, palette.ink, 1.6, .5), {
			delay: .06 + index * .05,
			span: .5
		});
	}
	const hub = ctx.createGroup(0, hubX, hubY);
	ctx.add(drawPolygonFill(ctx.pixi, lobedPolygon(0, 0, width * .11, width * .11, 6, .34), palette.tone4, .9, ctx.gradient), {
		delay: .28,
		span: .5,
		drift: true
	}, hub);
	if (!ctx.showDecor) return;
	ctx.add(drawDiscs(ctx.pixi, [
		0,
		1,
		2
	].map((index) => ({
		x: fromLeft ? width * (.78 + index * .07) : width * (.22 - index * .07),
		y: height * (.7 + index * .1),
		radius: height * (.03 - index * .006)
	})), palette.tone4, .75, ctx.gradient), {
		delay: .32,
		span: .5,
		drift: true
	});
};
var scallopBand = (ctx) => {
	const { width, height, palette, bleed } = ctx;
	addField$2(ctx, palette.tone1, .9);
	const top = scallopBandPolygon(-bleed, width + bleed, -bleed, height * .28, 9);
	const bottom = scallopBandPolygon(-bleed, width + bleed, height + bleed, height * .72, 9);
	ctx.add(drawPolygonFill(ctx.pixi, top, palette.tone3, .92, ctx.gradient), {
		delay: .04,
		span: .55,
		enterDY: -height * .18
	});
	ctx.add(drawPolygonFill(ctx.pixi, bottom, palette.tone4, .92, ctx.gradient), {
		delay: .1,
		span: .55,
		enterDY: height * .18
	});
	ctx.add(drawPolygonOutline(ctx.pixi, top, palette.ink, 2, .75), {
		delay: .14,
		span: .5,
		enterDY: -height * .12
	});
	ctx.add(drawPolygonOutline(ctx.pixi, bottom, palette.ink, 2, .75), {
		delay: .18,
		span: .5,
		enterDY: height * .12
	});
	if (!ctx.showDecor) return;
	const pitch = (width + bleed * 2) / 9;
	const beads = Array.from({ length: 5 }, (_, index) => ({
		x: -bleed + pitch * (index + 2),
		y: height * .28,
		radius: Math.min(width, height) * .018
	}));
	ctx.add(drawDiscs(ctx.pixi, beads, palette.ink, .7), {
		delay: .26,
		drift: true
	});
};
var ribbonLoop = (ctx) => {
	const { width, height, palette, bleed } = ctx;
	const sag = height * (.06 + visualizerHash01(ctx.seed, 7, 97) * .05) * (visualizerHash01(ctx.seed, 9, 97) > .5 ? 1 : -1);
	addField$2(ctx, palette.tone2);
	const band = arcRibbonPolygon(-bleed, width + bleed, height * .5, height * .3, sag);
	const echo = arcRibbonPolygon(-bleed, width + bleed, height * .68, height * .06, -sag);
	ctx.add(drawPolygonFill(ctx.pixi, echo, palette.tone4, .7, ctx.gradient), {
		delay: .04,
		span: .6,
		enterDX: -width * .16
	});
	ctx.add(drawPolygonFill(ctx.pixi, band, palette.paper, .95, ctx.gradient), {
		delay: .08,
		span: .55,
		enterDX: width * .18
	});
	ctx.add(drawPolygonOutline(ctx.pixi, band, palette.ink, 2.6, .85), {
		delay: .14,
		span: .5,
		enterDX: width * .14
	});
	const knotX = width * (visualizerHash01(ctx.seed, 11, 97) > .5 ? .24 : .76);
	const knotY = height * .5 + Math.sin((knotX + bleed) / (width + bleed * 2) * Math.PI) * sag;
	const bow = ctx.createGroup(0, knotX, knotY);
	[-1, 1].forEach((side, index) => {
		const loop = rotatePolygon(ellipsePolygon(side * width * .055, 0, width * .05, height * .07, 26), 0, 0, side * .3);
		ctx.add(drawPolygonFill(ctx.pixi, loop, palette.tone4, .92, ctx.gradient), {
			delay: .2 + index * .04,
			span: .5,
			enterDX: side * width * .06
		}, bow);
		ctx.add(drawPolygonOutline(ctx.pixi, loop, palette.ink, 2, .8), {
			delay: .24 + index * .04,
			span: .5
		}, bow);
	});
	const knot = roundedRectPolygon(-width * .018, -height * .035, width * .036, height * .07, height * .02);
	ctx.add(drawPolygonFill(ctx.pixi, knot, palette.tone4, .95, ctx.gradient), {
		delay: .28,
		span: .5
	}, bow);
	ctx.add(drawPolygonOutline(ctx.pixi, knot, palette.ink, 2, .85), {
		delay: .3,
		span: .5
	}, bow);
};
var roundPlate = (ctx) => {
	const { width, height, palette } = ctx;
	const unit = Math.min(width, height);
	addField$2(ctx, palette.tone3);
	const plate = roundedRectPolygon(width * .16, height * .24, width * .68, height * .52, unit * .11);
	const inner = roundedRectPolygon(width * .19, height * .29, width * .62, height * .42, unit * .08);
	ctx.add(drawPolygonFill(ctx.pixi, plate, palette.paper, .95, ctx.gradient), {
		delay: .05,
		span: .55,
		enterDY: height * .06
	});
	ctx.add(drawHatchFill(ctx.pixi, inner, buildHatchSpec(ctx.seed, 101, 1.3), palette.tone2, .35), {
		delay: .1,
		span: .6,
		grow: true
	});
	ctx.add(drawPolygonOutline(ctx.pixi, plate, palette.ink, 3, .9), {
		delay: .12,
		span: .5
	});
	ctx.add(drawPolygonOutline(ctx.pixi, inner, palette.tone4, 1.2, .55), {
		delay: .16,
		span: .5
	});
	if (!ctx.showDecor) return;
	ctx.add(drawDiscs(ctx.pixi, [
		{
			x: width * .22,
			y: height * .3,
			radius: unit * .016
		},
		{
			x: width * .78,
			y: height * .3,
			radius: unit * .016
		},
		{
			x: width * .22,
			y: height * .7,
			radius: unit * .016
		},
		{
			x: width * .78,
			y: height * .7,
			radius: unit * .016
		}
	], palette.ink, .75), {
		delay: .22,
		span: .5
	});
};
var haloBurst = (ctx) => {
	const { width, height, palette } = ctx;
	const unit = Math.min(width, height);
	const cx = width * (.44 + visualizerHash01(ctx.seed, 13, 103) * .12);
	const cy = height * .5;
	const reach = Math.hypot(width, height) * .7;
	const wedges = 14;
	addField$2(ctx, palette.tone1);
	for (let index = 0; index < wedges; index += 2) {
		const angle = index / wedges * Math.PI * 2 + visualizerHash01(ctx.seed, index, 107) * .09;
		const spread = .11;
		ctx.add(drawPolygonFill(ctx.pixi, [
			cx,
			cy,
			cx + Math.cos(angle - spread) * reach,
			cy + Math.sin(angle - spread) * reach,
			cx + Math.cos(angle + spread) * reach,
			cy + Math.sin(angle + spread) * reach
		], palette.tone3, .55, ctx.gradient), {
			delay: .04 + index * .012,
			span: .6
		});
	}
	ctx.add(drawPolygonFill(ctx.pixi, ellipsePolygon(cx, cy, unit * .34, unit * .34, 48), palette.paper, .94, ctx.gradient), {
		delay: .14,
		span: .55
	});
	[[.34, 3], [.44, 1.4]].forEach(([scale, stroke], index) => {
		ctx.add(drawRings(ctx.pixi, [{
			x: cx,
			y: cy,
			radius: unit * scale
		}], palette.ink, stroke, .75), {
			delay: .2 + index * .06,
			span: .5,
			drift: true
		});
	});
};
var TEMPERA_CHARM_COMPOSITIONS = {
	"bubble-drift": bubbleDrift,
	"cloud-window": cloudWindow,
	"heart-burst": heartBurst,
	"sparkle-field": sparkleField,
	"petal-arc": petalArc,
	"scallop-band": scallopBand,
	"ribbon-loop": ribbonLoop,
	"round-plate": roundPlate,
	"halo-burst": haloBurst
};
//#endregion
//#region src/components/visualizer/tempera/compositions/temperaCutout.ts
/** The full-bleed rectangle every composition starts from. */
var fieldPolygon = (ctx) => rectPolygon(-ctx.bleed, -ctx.bleed, ctx.width + ctx.bleed * 2, ctx.height + ctx.bleed * 2);
/** Full-bleed tone with `holes` punched through it. Hole outlines are separate nodes. */
var addCutField = (ctx, color, holes, options = {}) => {
	ctx.add(drawPolygonFillWithHoles(ctx.pixi, fieldPolygon(ctx), holes, color, options.alpha ?? .94, ctx.gradient), {
		delay: options.delay ?? 0,
		span: options.span ?? .5
	});
};
/**
* The ink lip around a hole. It is what keeps a cutout reading as a punched plate rather than
* as a gap in the render, and it gives the inversion filter an edge next to the opening.
*/
var addHoleLip = (ctx, hole, width = 2.4, alpha = .85, delay = .1) => {
	ctx.add(drawPolygonOutline(ctx.pixi, hole, ctx.palette.ink, width, alpha), {
		delay,
		span: .5
	});
};
/** A rectangle centred on (cx, cy), `length` along `angle` and `width` across it. */
var axisRect = (cx, cy, length, width, angle) => rotatePolygon(rectPolygon(cx - length / 2, cy - width / 2, length, width), cx, cy, angle);
/**
* The flow angle, pulled halfway back toward its own vertical axis.
*
* A channel has to be parallel to the travel or the hand-off stops reading as one continuous
* corridor - but a channel is also long, so the raw tilt (up to ~14°) walks its ends sideways
* by around 90px on a 720px frame, which is enough to slide an opening under the type. Half
* the tilt keeps the direction and halves the walk; the residual mismatch over one hand-off
* slide is a handful of pixels and invisible.
*/
var channelAxis = (ctx) => {
	const axis = (Math.sin(ctx.flowAngle) >= 0 ? 1 : -1) * Math.PI / 2;
	return axis + (ctx.flowAngle - axis) * .5;
};
/**
* Unit vector across the channel axis, always pointing into the +x half of the frame.
*
* Flow is vertical-dominant but points up in some shots and down in others, so the raw
* perpendicular flips sides between shots. Layout regions are fixed data, so a channel offset
* built on the raw perpendicular would sometimes land under the type. Normalising the sign
* keeps "offset by +n" meaning "to the right" in every shot.
*/
var acrossFlow = (angle) => {
	const across = angle + Math.PI / 2;
	const sign = Math.cos(across) >= 0 ? 1 : -1;
	return {
		x: Math.cos(across) * sign,
		y: Math.sin(across) * sign
	};
};
/** Centre of a channel offset sideways from the frame centre by `offset` across the axis. */
var acrossPoint = (ctx, offset) => {
	const across = acrossFlow(channelAxis(ctx));
	return {
		x: ctx.width / 2 + across.x * offset,
		y: ctx.height / 2 + across.y * offset
	};
};
/** A point stepped `distance` along the axis from the frame centre, offset `offset` across it. */
var flowPoint = (ctx, distance, offset) => {
	const base = acrossPoint(ctx, offset);
	const angle = channelAxis(ctx);
	return {
		x: base.x + Math.cos(angle) * distance,
		y: base.y + Math.sin(angle) * distance
	};
};
/** How far a shape must run to leave the frame on both ends whatever the flow angle. */
var flowSpan = (ctx) => Math.hypot(ctx.width, ctx.height) * 1.6;
//#endregion
//#region src/components/visualizer/tempera/compositions/temperaApertureCompositions.ts
var irisHole = (ctx) => {
	const { width, height, palette } = ctx;
	const unit = Math.min(width, height);
	const cx = width * .68;
	const cy = height * .42;
	const radius = unit * .3;
	const hole = circlePolygon(cx, cy, radius, 56);
	addCutField(ctx, palette.tone3, [hole]);
	addHoleLip(ctx, hole, 3, .9, .08);
	ctx.add(drawPolygonFill(ctx.pixi, rectPolygon(-ctx.bleed, cy - unit * .035, cx - radius * .7 + ctx.bleed, unit * .07), palette.tone4, .9, ctx.gradient), {
		delay: .14,
		span: .55,
		enterDX: -width * .12
	});
	if (!ctx.showDecor) return;
	ctx.add(drawRings(ctx.pixi, [{
		x: cx,
		y: cy,
		radius: radius * 1.14
	}], palette.tone4, 1.4, .6), {
		delay: .2,
		span: .5,
		drift: true
	});
};
var slotRail = (ctx) => {
	const { width, height, palette, bleed } = ctx;
	const top = height * .22;
	const slot = rectPolygon(-bleed, top, width + bleed * 2, height * .16);
	addCutField(ctx, palette.tone4, [slot]);
	addHoleLip(ctx, slot, 2.4, .8, .1);
	ctx.add(drawPolygonFill(ctx.pixi, rectPolygon(width * .66, top - height * .06, width * .12, height * .28), palette.tone2, .95, ctx.gradient), {
		delay: .16,
		span: .55,
		enterDY: -height * .1
	});
	ctx.add(drawLines(ctx.pixi, [{
		x1: -bleed,
		y1: top + height * .22,
		x2: width + bleed,
		y2: top + height * .22
	}], palette.tone2, 1.4, .55), {
		delay: .22,
		span: .5,
		enterDX: width * .14
	});
};
var punchRow = (ctx) => {
	const { width, height, palette } = ctx;
	const radius = Math.min(width, height) * .028;
	const holes = [];
	for (let index = 0; index < 9; index += 1) {
		const x = width * (.08 + index * .105);
		holes.push(circlePolygon(x, height * .14, radius, 20));
		holes.push(circlePolygon(x, height * .86, radius, 20));
	}
	addCutField(ctx, palette.tone3, holes);
	[.22, .78].forEach((y, index) => {
		ctx.add(drawLines(ctx.pixi, [{
			x1: 0,
			y1: height * y,
			x2: width,
			y2: height * y
		}], palette.tone4, 1.6, .6), {
			delay: .12 + index * .04,
			span: .5,
			enterDX: (index === 0 ? 1 : -1) * width * .12
		});
	});
};
var filmGate = (ctx) => {
	const { width, height, palette } = ctx;
	const gate = rectPolygon(width * .2, height * .1, width * .6, height * .52);
	const holes = [gate];
	for (let index = 0; index < 4; index += 1) {
		const y = height * (.14 + index * .13);
		holes.push(rectPolygon(width * .08, y, width * .05, height * .06));
		holes.push(rectPolygon(width * .87, y, width * .05, height * .06));
	}
	addCutField(ctx, palette.tone4, holes);
	addHoleLip(ctx, gate, 3, .9, .08);
	ctx.add(drawHatchFill(ctx.pixi, rectPolygon(width * .2, height * .68, width * .6, height * .1), buildHatchSpec(ctx.seed, 131, 1.2), palette.tone2, .5), {
		delay: .18,
		span: .6,
		grow: true
	});
};
var crossVent = (ctx) => {
	const { width, height, palette } = ctx;
	const cx = width * .5;
	const cy = height * .38;
	const arm = Math.min(width, height) * .3;
	const bar = Math.min(width, height) * .1;
	const cross = [
		cx - bar,
		cy - arm,
		cx + bar,
		cy - arm,
		cx + bar,
		cy - bar,
		cx + arm,
		cy - bar,
		cx + arm,
		cy + bar,
		cx + bar,
		cy + bar,
		cx + bar,
		cy + arm,
		cx - bar,
		cy + arm,
		cx - bar,
		cy + bar,
		cx - arm,
		cy + bar,
		cx - arm,
		cy - bar,
		cx - bar,
		cy - bar
	];
	addCutField(ctx, palette.tone3, [cross]);
	addHoleLip(ctx, cross, 2.6, .85, .1);
	if (!ctx.showDecor) return;
	ctx.add(drawRings(ctx.pixi, [{
		x: cx,
		y: cy,
		radius: arm * 1.24
	}], palette.tone4, 1.2, .5), {
		delay: .2,
		span: .5
	});
};
var louvre = (ctx) => {
	const { width, height, palette, bleed } = ctx;
	const holes = [];
	for (let index = 0; index < 6; index += 1) {
		const y = height * (.08 + index * .1);
		const lean = height * .03;
		const thickness = height * (.05 - index * .004);
		holes.push([
			-bleed,
			y,
			width + bleed,
			y - lean,
			width + bleed,
			y - lean + thickness,
			-bleed,
			y + thickness
		]);
	}
	addCutField(ctx, palette.tone4, holes);
	ctx.add(drawPolygonFill(ctx.pixi, rectPolygon(width * .1, height * .72, width * .08, height * .2), palette.tone2, .9, ctx.gradient), {
		delay: .2,
		span: .55,
		enterDY: height * .1
	});
};
var ringEye = (ctx) => {
	const { width, height, palette } = ctx;
	const unit = Math.min(width, height);
	const cx = width * .5;
	const cy = height * .5;
	const inner = unit * .31;
	const outer = unit * .44;
	const segments = 12;
	const gap = .03;
	const holes = Array.from({ length: segments }, (_, index) => {
		const start = index / segments * Math.PI * 2 + gap;
		const end = (index + 1) / segments * Math.PI * 2 - gap;
		return annularSectorPolygon(cx, cy, inner, outer, start, end, 8);
	});
	addCutField(ctx, palette.tone3, holes);
	ctx.add(drawRings(ctx.pixi, [{
		x: cx,
		y: cy,
		radius: inner
	}, {
		x: cx,
		y: cy,
		radius: outer
	}], palette.ink, 2.4, .85), {
		delay: .12,
		span: .5
	});
};
var notchStack = (ctx) => {
	const { width, height, palette } = ctx;
	const unit = Math.min(width, height);
	const holes = [];
	for (let index = 0; index < 4; index += 1) {
		const size = unit * (.26 - index * .05);
		holes.push(rectPolygon(width * (.6 + index * .06), height * (.1 + index * .19), size, size));
	}
	addCutField(ctx, palette.tone4, holes);
	holes.forEach((hole, index) => addHoleLip(ctx, hole, 2, .75, .1 + index * .04));
};
var wedgeGap = (ctx) => {
	const { width, height, palette, bleed } = ctx;
	const apexX = width * (.4 + visualizerHash01(ctx.seed, 3, 137) * .2);
	const wedge = [
		width * .1,
		-bleed,
		width * .92,
		-bleed,
		apexX,
		height * .56
	];
	addCutField(ctx, palette.tone3, [wedge]);
	addHoleLip(ctx, wedge, 3, .9, .08);
	ctx.add(drawLines(ctx.pixi, [{
		x1: apexX,
		y1: height * .58,
		x2: apexX,
		y2: height + bleed
	}], palette.tone4, 1.6, .6), {
		delay: .18,
		span: .5,
		enterDY: height * .12
	});
};
var dotSieve = (ctx) => {
	const { width, height, palette } = ctx;
	const unit = Math.min(width, height);
	const holes = [];
	for (let row = 0; row < 6; row += 1) for (let column = 0; column < 5; column += 1) {
		const density = 1 - column / 4.5;
		if (visualizerHash01(ctx.seed, row * 9 + column, 139) > density) continue;
		const x = width * (.06 + column * .105) + (row % 2 === 0 ? 0 : width * .05);
		holes.push(circlePolygon(x, height * (.1 + row * .16), unit * .045 * density + unit * .012, 18));
	}
	addCutField(ctx, palette.tone2, holes, { alpha: .92 });
};
var TEMPERA_APERTURE_COMPOSITIONS = {
	"iris-hole": irisHole,
	"slot-rail": slotRail,
	"punch-row": punchRow,
	"film-gate": filmGate,
	"cross-vent": crossVent,
	"louvre-slats": louvre,
	"ring-eye": ringEye,
	"notch-stack": notchStack,
	"wedge-gap": wedgeGap,
	"dot-sieve": dotSieve
};
//#endregion
//#region src/components/visualizer/tempera/compositions/temperaSignalCompositions.ts
var addField$1 = (ctx, color, alpha = .92) => {
	const { width, height, bleed } = ctx;
	ctx.add(drawPolygonFill(ctx.pixi, rectPolygon(-bleed, -bleed, width + bleed * 2, height + bleed * 2), color, alpha, ctx.gradient), { span: .5 });
};
var sightMark = (ctx) => {
	const { width, height, palette, bleed } = ctx;
	const cx = width * .5;
	const cy = height * .5;
	addField$1(ctx, palette.tone1);
	ctx.add(drawLines(ctx.pixi, [{
		x1: -bleed,
		y1: cy,
		x2: width + bleed,
		y2: cy
	}, {
		x1: cx,
		y1: -bleed,
		x2: cx,
		y2: height + bleed
	}], palette.tone4, 1.4, .6), {
		delay: .04,
		span: .55,
		enterDX: width * .1
	});
	ctx.add(drawPolygonFill(ctx.pixi, rectPolygon(width * .24, height * .36, width * .52, height * .28), palette.tone3, .94, ctx.gradient), {
		delay: .1,
		span: .55,
		enterDY: height * .06
	});
	ctx.add(drawPolygonOutline(ctx.pixi, rectPolygon(width * .2, height * .32, width * .6, height * .36), palette.ink, 2.4, .85), {
		delay: .16,
		span: .5
	});
	if (!ctx.showDecor) return;
	[
		[
			.2,
			.32,
			1,
			1
		],
		[
			.8,
			.32,
			-1,
			1
		],
		[
			.2,
			.68,
			1,
			-1
		],
		[
			.8,
			.68,
			-1,
			-1
		]
	].forEach(([fx, fy, sx, sy], index) => {
		const x = width * fx;
		const y = height * fy;
		ctx.add(drawLines(ctx.pixi, [{
			x1: x,
			y1: y,
			x2: x + sx * width * .04,
			y2: y
		}, {
			x1: x,
			y1: y,
			x2: x,
			y2: y + sy * height * .05
		}], palette.ink, 3, .8), {
			delay: .2 + index * .03,
			span: .5
		});
	});
};
var dialScale = (ctx) => {
	const { width, height, palette } = ctx;
	const unit = Math.min(width, height);
	const cx = width * .5;
	const cy = height * .5;
	addField$1(ctx, palette.tone2);
	ctx.add(drawPolygonFill(ctx.pixi, annularSectorPolygon(cx, cy, unit * .34, unit * .44, 0, Math.PI * 2 - .006, 60), palette.tone4, .92, ctx.gradient), {
		delay: .05,
		span: .6
	});
	const ticks = Array.from({ length: 24 }, (_, index) => {
		const angle = index / 24 * Math.PI * 2;
		const inner = unit * (index % 6 === 0 ? .46 : .475);
		return {
			x1: cx + Math.cos(angle) * inner,
			y1: cy + Math.sin(angle) * inner,
			x2: cx + Math.cos(angle) * unit * .5,
			y2: cy + Math.sin(angle) * unit * .5
		};
	});
	ctx.add(drawLines(ctx.pixi, ticks, palette.ink, 1.6, .7), {
		delay: .14,
		span: .55
	});
	const pointer = .4 + visualizerHash01(ctx.seed, 5, 149) * .5;
	ctx.add(drawPolygonFill(ctx.pixi, axisRect(cx + Math.cos(pointer * Math.PI * 2) * unit * .2, cy + Math.sin(pointer * Math.PI * 2) * unit * .2, unit * .4, unit * .035, pointer * Math.PI * 2), palette.ink, .9), {
		delay: .2,
		span: .5
	});
};
var chevronRun = (ctx) => {
	const { width, height, palette, bleed } = ctx;
	const focus = 2;
	addField$1(ctx, palette.tone1);
	for (let index = 0; index < 5; index += 1) {
		const y = height * (.02 + index * .24);
		const rise = height * .12;
		const thickness = height * .07;
		const chevron = [
			-bleed,
			y,
			width * .5,
			y - rise,
			width + bleed,
			y,
			width + bleed,
			y + thickness,
			width * .5,
			y - rise + thickness,
			-bleed,
			y + thickness
		];
		ctx.add(drawPolygonFill(ctx.pixi, chevron, index === focus ? palette.tone4 : palette.tone3, index === focus ? .95 : .7, ctx.gradient), {
			delay: index * .04,
			span: .55,
			enterDY: -height * .12
		});
	}
};
var tallyColumn = (ctx) => {
	const { width, height, palette } = ctx;
	const x = width * .82;
	addField$1(ctx, palette.tone1);
	const marks = Array.from({ length: 11 }, (_, index) => {
		const long = index % 4 === 0;
		return {
			x1: x,
			y1: height * (.1 + index * .075),
			x2: x + width * (long ? .12 : .06),
			y2: height * (.1 + index * .075)
		};
	});
	ctx.add(drawLines(ctx.pixi, marks, palette.tone4, 2.4, .75), {
		delay: .06,
		span: .6,
		enterDX: width * .1
	});
	ctx.add(drawPolygonFill(ctx.pixi, rectPolygon(x - width * .02, height * .4, width * .16, height * .12), palette.tone4, .95, ctx.gradient), {
		delay: .16,
		span: .55,
		enterDX: width * .14
	});
	ctx.add(drawLines(ctx.pixi, [{
		x1: x,
		y1: height * .06,
		x2: x,
		y2: height * .92
	}], palette.ink, 1.6, .6), {
		delay: .2,
		span: .5
	});
};
var gridFocus = (ctx) => {
	const { width, height, palette } = ctx;
	const left = width * .08;
	const top = height * .12;
	const cellWidth = width * .84 / 4;
	const cellHeight = height * .76 / 3;
	const cell = (column, row) => rectPolygon(left + cellWidth * column, top + cellHeight * row, cellWidth, cellHeight);
	addCutField(ctx, palette.tone2, [cell(0, 0), cell(3, 2)]);
	addHoleLip(ctx, cell(0, 0), 2, .7, .1);
	addHoleLip(ctx, cell(3, 2), 2, .7, .14);
	ctx.add(drawPolygonFill(ctx.pixi, cell(3, 0), palette.tone4, .95, ctx.gradient), {
		delay: .08,
		span: .55,
		enterDX: width * .08
	});
	const lines = [];
	for (let column = 0; column <= 4; column += 1) lines.push({
		x1: left + cellWidth * column,
		y1: top,
		x2: left + cellWidth * column,
		y2: top + cellHeight * 3
	});
	for (let row = 0; row <= 3; row += 1) lines.push({
		x1: left,
		y1: top + cellHeight * row,
		x2: left + cellWidth * 4,
		y2: top + cellHeight * row
	});
	ctx.add(drawLines(ctx.pixi, lines, palette.tone4, 1.2, .6), {
		delay: .16,
		span: .55
	});
};
var axisCaps = (ctx) => {
	const { width, height, palette } = ctx;
	const unit = Math.min(width, height);
	const cx = width * .5;
	const cy = height * .42;
	const bar = axisRect(cx, cy, flowSpan(ctx), unit * .22, ctx.flowAngle);
	const port = circlePolygon(cx, cy, unit * .08, 32);
	addCutField(ctx, palette.tone1, [port], { alpha: .92 });
	ctx.add(drawPolygonFillWithHoles(ctx.pixi, bar, [port], palette.tone4, .94, ctx.gradient), {
		delay: .05,
		span: .6
	});
	ctx.add(drawRings(ctx.pixi, [{
		x: cx,
		y: cy,
		radius: unit * .08
	}], palette.ink, 2.4, .85), {
		delay: .12,
		span: .5
	});
	[1, -1].forEach((side, index) => {
		const distance = unit * .46;
		const capX = cx + Math.cos(ctx.flowAngle) * distance * side;
		const capY = cy + Math.sin(ctx.flowAngle) * distance * side;
		ctx.add(drawPolygonFill(ctx.pixi, axisRect(capX, capY, unit * .1, unit * .34, ctx.flowAngle), palette.ink, .85), {
			delay: .16 + index * .04,
			span: .5
		});
	});
};
var strobeSlats = (ctx) => {
	const { width, height, palette, bleed } = ctx;
	addField$1(ctx, palette.tone1);
	const widths = [
		.06,
		.03,
		.09,
		.04,
		.34,
		.04,
		.08,
		.03,
		.06
	];
	let cursor = width * .03;
	widths.forEach((fraction, index) => {
		const slat = rectPolygon(cursor, -bleed, width * fraction, height + bleed * 2);
		const wide = fraction > .2;
		ctx.add(drawPolygonFill(ctx.pixi, slat, wide ? palette.tone2 : palette.tone4, wide ? .9 : .85, ctx.gradient), {
			delay: index * .03,
			span: .55,
			enterDY: (index % 2 === 0 ? 1 : -1) * height * .14
		});
		cursor += width * (fraction + .02);
	});
};
var offsetPlate = (ctx) => {
	const { width, height, palette } = ctx;
	const unit = Math.min(width, height);
	const step = unit * .06;
	const holeX = width * .72;
	const holeY = height * .36;
	const hole = circlePolygon(holeX, holeY, unit * .05, 28);
	addCutField(ctx, palette.tone1, [hole], { alpha: .9 });
	[
		palette.tone2,
		palette.tone3,
		palette.tone4
	].forEach((tone, index) => {
		const plate = rectPolygon(width * .2 + step * index, height * .2 + step * index, width * .5, height * .5);
		ctx.add(drawPolygonFillWithHoles(ctx.pixi, plate, [hole], tone, index === 2 ? .95 : .8, ctx.gradient), {
			delay: index * .06,
			span: .55,
			enterDX: -step * 2,
			enterDY: -step
		});
	});
	ctx.add(drawRings(ctx.pixi, [{
		x: holeX,
		y: holeY,
		radius: unit * .05
	}], palette.ink, 2, .8), {
		delay: .22,
		span: .5
	});
};
var radialComb = (ctx) => {
	const { width, height, palette } = ctx;
	const hubX = width * 1.06;
	const hubY = height * 1.1;
	const reach = Math.hypot(width, height) * 1.3;
	addField$1(ctx, palette.tone2);
	const rays = Array.from({ length: 11 }, (_, index) => {
		const angle = Math.PI + .16 + index * .062;
		return {
			x1: hubX,
			y1: hubY,
			x2: hubX + Math.cos(angle) * reach,
			y2: hubY + Math.sin(angle) * reach
		};
	});
	ctx.add(drawLines(ctx.pixi, rays, palette.tone4, 2.6, .8), {
		delay: .06,
		span: .6
	});
	const start = Math.PI + .44;
	const end = Math.PI + .56;
	ctx.add(drawPolygonFill(ctx.pixi, [
		hubX,
		hubY,
		hubX + Math.cos(start) * reach,
		hubY + Math.sin(start) * reach,
		hubX + Math.cos(end) * reach,
		hubY + Math.sin(end) * reach
	], palette.tone4, .95, ctx.gradient), {
		delay: .14,
		span: .6
	});
	if (!ctx.showDecor) return;
	ctx.add(drawHatchFill(ctx.pixi, rectPolygon(width * .06, height * .08, width * .2, height * .14), buildHatchSpec(ctx.seed, 151), palette.tone4, .4), {
		delay: .24,
		span: .6,
		grow: true
	});
};
var bracketTarget = (ctx) => {
	const { width, height, palette } = ctx;
	const box = rectPolygon(width * .28, height * .54, width * .44, height * .34);
	addCutField(ctx, palette.tone3, [box]);
	addHoleLip(ctx, box, 2.4, .85, .08);
	const arm = Math.min(width, height) * .08;
	[
		[
			.28,
			.54,
			1,
			1
		],
		[
			.72,
			.54,
			-1,
			1
		],
		[
			.28,
			.88,
			1,
			-1
		],
		[
			.72,
			.88,
			-1,
			-1
		]
	].forEach(([fx, fy, sx, sy], index) => {
		const x = width * fx + sx * width * .03;
		const y = height * fy + sy * height * .04;
		ctx.add(drawLines(ctx.pixi, [{
			x1: x,
			y1: y,
			x2: x + sx * arm,
			y2: y
		}, {
			x1: x,
			y1: y,
			x2: x,
			y2: y + sy * arm
		}], palette.ink, 3.5, .9), {
			delay: .12 + index * .04,
			span: .5,
			enterDX: sx * width * .05
		});
	});
	ctx.add(drawLines(ctx.pixi, [{
		x1: width * .1,
		y1: height * .44,
		x2: width * .9,
		y2: height * .44
	}], palette.tone4, 1.6, .6), {
		delay: .24,
		span: .5,
		enterDX: -width * .1
	});
};
var TEMPERA_SIGNAL_COMPOSITIONS = {
	"sight-mark": sightMark,
	"dial-scale": dialScale,
	"chevron-run": chevronRun,
	"tally-column": tallyColumn,
	"grid-focus": gridFocus,
	"axis-caps": axisCaps,
	"strobe-slats": strobeSlats,
	"offset-plate": offsetPlate,
	"radial-comb": radialComb,
	"bracket-target": bracketTarget
};
//#endregion
//#region src/components/visualizer/tempera/compositions/temperaCorridorCompositions.ts
var channel = (ctx, offset, width) => {
	const centre = acrossPoint(ctx, offset);
	return axisRect(centre.x, centre.y, flowSpan(ctx), width, channelAxis(ctx));
};
/** Rails running the length of a channel, a hair outside its lip. */
var addRails = (ctx, offset, width, alpha = .55) => {
	const angle = channelAxis(ctx);
	const half = flowSpan(ctx) / 2;
	[-1, 1].forEach((side, index) => {
		const start = flowPoint(ctx, -half, offset + side * width);
		const end = flowPoint(ctx, half, offset + side * width);
		ctx.add(drawLines(ctx.pixi, [{
			x1: start.x,
			y1: start.y,
			x2: end.x,
			y2: end.y
		}], ctx.palette.tone4, 1.4, alpha), {
			delay: .18 + index * .03,
			span: .5,
			enterDX: Math.cos(angle) * ctx.width * .08,
			enterDY: Math.sin(angle) * ctx.height * .08
		});
	});
};
var flowChannel = (ctx) => {
	const { width, palette } = ctx;
	const unit = Math.min(width, ctx.height);
	const slot = channel(ctx, width * .26, unit * .3);
	addCutField(ctx, palette.tone3, [slot]);
	addHoleLip(ctx, slot, 2.6, .85, .08);
	addRails(ctx, width * .26, unit * .19);
};
var twinChannel = (ctx) => {
	const { width, palette } = ctx;
	const unit = Math.min(width, ctx.height);
	const slots = [channel(ctx, -width * .34, unit * .16), channel(ctx, width * .34, unit * .16)];
	addCutField(ctx, palette.tone4, slots);
	slots.forEach((slot, index) => addHoleLip(ctx, slot, 2.4, .8, .1 + index * .04));
};
var reedRun = (ctx) => {
	const { width, palette } = ctx;
	const unit = Math.min(width, ctx.height);
	const slots = [];
	[-1, 1].forEach((side) => {
		for (let index = 0; index < 4; index += 1) slots.push(channel(ctx, side * width * (.22 + index * .08), unit * .035));
	});
	addCutField(ctx, palette.tone2, slots, { alpha: .9 });
	addRails(ctx, 0, width * .17, .4);
};
var taperChannel = (ctx) => {
	const { width, palette } = ctx;
	const unit = Math.min(width, ctx.height);
	const half = flowSpan(ctx) / 2;
	const wide = unit * .24;
	const narrow = unit * .06;
	const offset = width * .24;
	const slot = [
		flowPoint(ctx, -half, offset - wide),
		flowPoint(ctx, -half, offset + wide),
		flowPoint(ctx, half, offset + narrow),
		flowPoint(ctx, half, offset - narrow)
	].flatMap((point) => [point.x, point.y]);
	addCutField(ctx, palette.tone3, [slot]);
	addHoleLip(ctx, slot, 2.6, .85, .08);
};
var chainPorts = (ctx) => {
	const { width, height, palette } = ctx;
	const unit = Math.min(width, height);
	const offset = width * .28;
	const spacing = height * .26;
	const ports = [
		-1.5,
		-.5,
		.5,
		1.5
	].map((step) => flowPoint(ctx, step * spacing, offset));
	addCutField(ctx, palette.tone4, ports.map((port) => circlePolygon(port.x, port.y, unit * .11, 40)));
	ctx.add(drawRings(ctx.pixi, ports.map((port) => ({
		x: port.x,
		y: port.y,
		radius: unit * .11
	})), palette.ink, 2.4, .85), {
		delay: .1,
		span: .55
	});
	const head = flowPoint(ctx, -spacing * 2.4, offset);
	const tail = flowPoint(ctx, spacing * 2.4, offset);
	ctx.add(drawLines(ctx.pixi, [{
		x1: head.x,
		y1: head.y,
		x2: tail.x,
		y2: tail.y
	}], palette.tone2, 1.6, .6), {
		delay: .18,
		span: .5
	});
};
var dashChannel = (ctx) => {
	const { width, height, palette } = ctx;
	const unit = Math.min(width, height);
	const offset = width * .24;
	const step = height * .32;
	const angle = channelAxis(ctx);
	const slots = [
		-1.5,
		-.5,
		.5,
		1.5
	].map((index) => {
		const centre = flowPoint(ctx, index * step, offset);
		return axisRect(centre.x, centre.y, step * .72, unit * .22, angle);
	});
	addCutField(ctx, palette.tone3, slots);
	slots.forEach((slot, index) => addHoleLip(ctx, slot, 2.2, .8, .08 + index * .03));
};
var windowRun = (ctx) => {
	const { width, height, palette } = ctx;
	const unit = Math.min(width, height);
	const offset = width * .27;
	const step = height * .36;
	const angle = channelAxis(ctx);
	const slots = [
		-1.5,
		-.5,
		.5,
		1.5
	].map((index) => {
		const centre = flowPoint(ctx, index * step, offset);
		const size = unit * .2;
		return rotatePolygon(roundedRectPolygon(centre.x - size, centre.y - size * .62, size * 2, size * 1.24, size * .3), centre.x, centre.y, angle + Math.PI / 2);
	});
	addCutField(ctx, palette.tone4, slots);
	slots.forEach((slot, index) => addHoleLip(ctx, slot, 2.4, .85, .08 + index * .03));
};
var bridgeSpan = (ctx) => {
	const { width, height, palette } = ctx;
	const slot = channel(ctx, 0, Math.min(width, height) * .62);
	addCutField(ctx, palette.tone4, [slot]);
	addHoleLip(ctx, slot, 2.6, .8, .08);
	const band = axisRect(width / 2, height / 2, flowSpan(ctx), height * .46, channelAxis(ctx) + Math.PI / 2);
	ctx.add(drawPolygonFill(ctx.pixi, band, palette.tone3, .95, ctx.gradient), {
		delay: .12,
		span: .6,
		enterDX: -width * .16
	});
	ctx.add(drawPolygonOutline(ctx.pixi, band, palette.ink, 2, .7), {
		delay: .2,
		span: .5,
		enterDX: width * .1
	});
};
var braidChannel = (ctx) => {
	const { width, height, palette } = ctx;
	const unit = Math.min(width, height);
	const angle = channelAxis(ctx);
	const pitch = height * .42;
	const slots = [];
	[-1, 1].forEach((side) => {
		for (let index = -1; index <= 1; index += 1) {
			const centre = flowPoint(ctx, index * pitch + side * pitch * .5, side * width * .32);
			slots.push(axisRect(centre.x, centre.y, pitch * .78, unit * .16, angle));
		}
	});
	addCutField(ctx, palette.tone3, slots);
	slots.forEach((slot, index) => addHoleLip(ctx, slot, 2.2, .8, .08 + index * .025));
};
var portLadder = (ctx) => {
	const { width, height, palette } = ctx;
	const unit = Math.min(width, height);
	const offset = width * .3;
	const slot = channel(ctx, offset, unit * .14);
	addCutField(ctx, palette.tone2, [slot]);
	addHoleLip(ctx, slot, 2.2, .8, .08);
	const rungs = Array.from({ length: 9 }, (_, index) => {
		const distance = (index - 4) * height * .13;
		const long = index % 3 === 0;
		const inner = flowPoint(ctx, distance, offset - unit * .09);
		const outer = flowPoint(ctx, distance, offset - unit * (long ? .22 : .15));
		return {
			x1: inner.x,
			y1: inner.y,
			x2: outer.x,
			y2: outer.y
		};
	});
	ctx.add(drawLines(ctx.pixi, rungs, palette.tone4, 2, .7), {
		delay: .14,
		span: .6
	});
};
var TEMPERA_CORRIDOR_COMPOSITIONS = {
	"flow-channel": flowChannel,
	"twin-channel": twinChannel,
	"reed-run": reedRun,
	"taper-channel": taperChannel,
	"chain-ports": chainPorts,
	"dash-channel": dashChannel,
	"window-run": windowRun,
	"bridge-span": bridgeSpan,
	"braid-channel": braidChannel,
	"port-ladder": portLadder
};
//#endregion
//#region src/components/visualizer/tempera/compositions/temperaMonolithKit.ts
var addMass = (ctx, polygon, color, options = {}) => {
	ctx.add(drawPolygonFill(ctx.pixi, polygon, color, options.alpha ?? .95, ctx.gradient), {
		delay: options.delay ?? .04,
		span: options.span ?? .6,
		enterDX: options.enterDX ?? 0,
		enterDY: options.enterDY ?? 0
	});
	if (options.edge === false) return;
	ctx.add(drawPolygonOutline(ctx.pixi, polygon, ctx.palette.ink, options.edgeWidth ?? 2.4, .8), {
		delay: (options.delay ?? .04) + .06,
		span: .5,
		enterDX: (options.enterDX ?? 0) * .6,
		enterDY: (options.enterDY ?? 0) * .6
	});
};
/** The full-bleed ground the mass stands on. */
var addGround = (ctx, color, alpha = .94) => {
	ctx.add(drawPolygonFill(ctx.pixi, rectPolygon(-ctx.bleed, -ctx.bleed, ctx.width + ctx.bleed * 2, ctx.height + ctx.bleed * 2), color, alpha, ctx.gradient), { span: .5 });
};
/**
* Ruled stripes over one face of a mass. The polygon has to be convex - `buildHatchLines`
* clips against edge half-planes - so callers pass a convex slice of the mass rather than the
* mass itself, which is usually stepped or notched.
*/
var addFaceRuling = (ctx, face, salt, color = ctx.palette.tone4, alpha = .5) => {
	ctx.add(drawHatchFill(ctx.pixi, face, buildHatchSpec(ctx.seed, salt, .7), color, alpha), {
		delay: .16,
		span: .65,
		grow: true
	});
};
/**
* Two or three hairlines ruled across the entire picture at shallow angles. They are the only
* thing in these compositions that ignores the mass, and that is what gives the mass its
* scale: a line that crosses everything without touching anything.
*/
var addSurveyLines = (ctx, count = 3, salt = 211) => {
	const { width, height, bleed } = ctx;
	const lines = Array.from({ length: Math.max(1, count) }, (_, index) => {
		const anchor = height * (.16 + (index * .31 + ctx.seed % 7 * .04) % .7);
		const lean = height * (index % 2 === 0 ? .22 : -.16);
		return {
			x1: -bleed,
			y1: anchor - lean,
			x2: width + bleed,
			y2: anchor + lean
		};
	});
	ctx.add(drawLines(ctx.pixi, lines, ctx.palette.paper, 1, .45), {
		delay: .2 + salt % 3 * .02,
		span: .7,
		enterDX: width * .2
	});
};
/** Survey marks in two opposite corners: registration for something far too big to register. */
var addCornerTicks = (ctx) => {
	const { width, height, palette } = ctx;
	const inset = Math.min(width, height) * .06;
	const arm = Math.min(width, height) * .05;
	[[1, 1], [-1, -1]].forEach(([sx, sy], index) => {
		const x = sx > 0 ? inset : width - inset;
		const y = sy > 0 ? inset : height - inset;
		ctx.add(drawLines(ctx.pixi, [{
			x1: x,
			y1: y,
			x2: x + sx * arm,
			y2: y
		}, {
			x1: x,
			y1: y,
			x2: x,
			y2: y + sy * arm
		}], palette.paper, 1.6, .6), {
			delay: .26 + index * .04,
			span: .5
		});
	});
};
/** A loose wire contour parked in a corner - a survey trace of a shape that is not there. */
var addWireTrace = (ctx, cx, cy, radius) => {
	const group = ctx.createGroup(0, cx, cy);
	ctx.add(drawPolyline(ctx.pixi, buildScribblePath(ctx.decor.scribbleSeed, 199, 0, 0, radius, 1), ctx.palette.paper, 1.2, .4), {
		delay: .3,
		span: .6,
		drift: true
	}, group);
};
//#endregion
//#region src/components/visualizer/tempera/compositions/temperaMonolithCompositions.ts
var apexMass = (ctx) => {
	const { width, height, palette, bleed } = ctx;
	const apexX = width * (.46 + visualizerHash01(ctx.seed, 3, 227) * .12);
	const apexY = height * .38;
	addGround(ctx, palette.tone1);
	addMass(ctx, [
		-bleed,
		height + bleed,
		apexX,
		apexY,
		width + bleed,
		height + bleed
	], palette.tone3, { enterDY: height * .1 });
	addFaceRuling(ctx, [
		apexX,
		apexY,
		width + bleed,
		height + bleed,
		apexX + width * .24,
		height + bleed
	], 229);
	addSurveyLines(ctx, 3);
	if (!ctx.showDecor) return;
	addCornerTicks(ctx);
	addWireTrace(ctx, width * .12, height * .84, Math.min(width, height) * .09);
};
var ziggurat = (ctx) => {
	const { width, height, palette, bleed } = ctx;
	addGround(ctx, palette.tone1);
	const tones = [
		palette.tone4,
		palette.tone3,
		palette.tone3,
		palette.tone2
	];
	for (let course = 0; course < 4; course += 1) {
		const half = width * (.44 - course * .09);
		const top = height * (.9 - course * .13) - height * .13;
		addMass(ctx, rectPolygon(width / 2 - half, top, half * 2, height * .13 + bleed), tones[course], {
			delay: .04 + course * .05,
			enterDY: height * .08,
			edgeWidth: 2
		});
	}
	addSurveyLines(ctx, 2);
	if (!ctx.showDecor) return;
	addCornerTicks(ctx);
};
var slabWall = (ctx) => {
	const { width, height, palette, bleed } = ctx;
	const edge = width * .36;
	addGround(ctx, palette.tone1);
	addMass(ctx, rectPolygon(edge, -bleed, width - edge + bleed, height + bleed * 2), palette.tone3, { edge: false });
	ctx.add(drawLines(ctx.pixi, [{
		x1: edge,
		y1: -bleed,
		x2: edge,
		y2: height + bleed
	}], palette.ink, 3.5, .9), {
		delay: .1,
		span: .55,
		enterDX: width * .06
	});
	addFaceRuling(ctx, rectPolygon(width * .62, height * .1, width * .3, height * .8), 233);
	addSurveyLines(ctx, 3);
	if (!ctx.showDecor) return;
	addWireTrace(ctx, width * .16, height * .24, Math.min(width, height) * .08);
};
var cantilever = (ctx) => {
	const { width, height, palette, bleed } = ctx;
	addGround(ctx, palette.tone1);
	addMass(ctx, rectPolygon(.16 * width, height * .5, width * .1, height * .5 + bleed), palette.tone4, {
		delay: .02,
		enterDY: height * .1,
		edge: false
	});
	addMass(ctx, rectPolygon(-bleed, height * .34, width * .78 + bleed, height * .16), palette.tone3, {
		delay: .08,
		enterDX: -width * .14
	});
	addFaceRuling(ctx, rectPolygon(width * .3, height * .36, width * .44, height * .12), 239, palette.paper, .35);
	addSurveyLines(ctx, 2);
	if (!ctx.showDecor) return;
	addCornerTicks(ctx);
};
var pylonPair = (ctx) => {
	const { width, height, palette, bleed } = ctx;
	const bay = rectPolygon(width * .26, height * .3, width * .48, height * .7 + bleed);
	addCutField(ctx, palette.tone1, [bay], { alpha: .94 });
	addHoleLip(ctx, bay, 2, .6, .12);
	[.1, .74].forEach((x, index) => {
		addMass(ctx, rectPolygon(width * x, height * .28, width * .16, height * .72 + bleed), palette.tone4, {
			delay: .04 + index * .05,
			enterDY: height * .08,
			edgeWidth: 2
		});
	});
	addMass(ctx, rectPolygon(width * .04, height * .14, width * .92, height * .16), palette.tone3, {
		delay: .14,
		enterDY: -height * .1
	});
	addSurveyLines(ctx, 2);
};
var bunkerSlit = (ctx) => {
	const { width, height, palette, bleed } = ctx;
	const slit = rectPolygon(-bleed, height * .62, width + bleed * 2, height * .06);
	addCutField(ctx, palette.tone1, [slit], { alpha: .94 });
	ctx.add(drawPolygonFill(ctx.pixi, rectPolygon(-bleed, height * .34, width + bleed * 2, height * .28), palette.tone4, .95, ctx.gradient), {
		delay: .05,
		span: .6,
		enterDY: -height * .08
	});
	ctx.add(drawPolygonFill(ctx.pixi, rectPolygon(-bleed, height * .68, width + bleed * 2, height * .32 + bleed), palette.tone4, .95, ctx.gradient), {
		delay: .08,
		span: .6,
		enterDY: height * .1
	});
	ctx.add(drawLines(ctx.pixi, [{
		x1: -bleed,
		y1: height * .34,
		x2: width + bleed,
		y2: height * .34
	}], palette.ink, 3, .85), {
		delay: .14,
		span: .5
	});
	addFaceRuling(ctx, rectPolygon(width * .08, height * .72, width * .36, height * .2), 241, palette.paper, .3);
	addSurveyLines(ctx, 2);
};
var plinthStack = (ctx) => {
	const { width, height, palette, bleed } = ctx;
	addGround(ctx, palette.tone1);
	addMass(ctx, rectPolygon(width * .06, height * .72, width * .88, height * .28 + bleed), palette.tone4, { edgeWidth: 2 });
	addMass(ctx, rectPolygon(width * .16, height * .52, width * .68, height * .2), palette.tone3, {
		delay: .08,
		edgeWidth: 2
	});
	addMass(ctx, rectPolygon(width * .28, height * .34, width * .44, height * .18), palette.tone2, {
		delay: .14,
		enterDY: height * .06
	});
	addFaceRuling(ctx, rectPolygon(width * .2, height * .76, width * .6, height * .16), 243);
	addSurveyLines(ctx, 3);
	if (!ctx.showDecor) return;
	addCornerTicks(ctx);
};
var buttressRun = (ctx) => {
	const { width, height, palette, bleed } = ctx;
	const band = rectPolygon(-bleed, height * .42, width + bleed * 2, height * .58 + bleed);
	addCutField(ctx, palette.tone1, [band], { alpha: .94 });
	for (let index = 0; index < 5; index += 1) {
		const left = width * (index * .2 + .01);
		addMass(ctx, [
			left,
			height + bleed,
			left + width * .09,
			height * .42,
			left + width * .17,
			height + bleed
		], index % 2 === 0 ? palette.tone4 : palette.tone3, {
			delay: .04 + index * .04,
			enterDY: height * .12,
			edgeWidth: 2
		});
	}
	ctx.add(drawLines(ctx.pixi, [{
		x1: -bleed,
		y1: height * .42,
		x2: width + bleed,
		y2: height * .42
	}], palette.ink, 2.4, .8), {
		delay: .2,
		span: .5,
		enterDX: -width * .1
	});
	addSurveyLines(ctx, 2);
};
var voidCore = (ctx) => {
	const { width, height, palette } = ctx;
	const core = rectPolygon(width * .22, height * .34, width * .56, height * .46);
	addCutField(ctx, palette.tone3, [core], { alpha: .95 });
	addHoleLip(ctx, core, 3.5, .9, .08);
	addFaceRuling(ctx, rectPolygon(width * .04, height * .36, width * .14, height * .42), 247, palette.tone4, .45);
	addSurveyLines(ctx, 3);
	if (!ctx.showDecor) return;
	addCornerTicks(ctx);
	addWireTrace(ctx, width * .86, height * .86, Math.min(width, height) * .08);
};
var shearBlock = (ctx) => {
	const { width, height, palette } = ctx;
	const left = width * .14;
	const right = width * .86;
	const top = height * .2;
	const bottom = height * .8;
	const cutTop = width * .56;
	const cutBottom = width * .44;
	addGround(ctx, palette.tone1);
	addMass(ctx, [
		left,
		top,
		cutTop,
		top,
		cutBottom,
		bottom,
		left,
		bottom
	], palette.tone3, {
		enterDX: -width * .08,
		enterDY: -height * .03,
		edgeWidth: 2
	});
	addMass(ctx, [
		cutTop + width * .03,
		top + height * .04,
		right,
		top + height * .04,
		right,
		bottom + height * .04,
		cutBottom + width * .03,
		bottom + height * .04
	], palette.tone4, {
		delay: .1,
		enterDX: width * .08,
		enterDY: height * .03,
		edgeWidth: 2
	});
	addSurveyLines(ctx, 2);
	if (!ctx.showDecor) return;
	ctx.add(drawPolygonOutline(ctx.pixi, rectPolygon(width * .1, height * .16, width * .8, height * .68), palette.paper, 1.2, .35), {
		delay: .28,
		span: .55
	});
};
var TEMPERA_MONOLITH_COMPOSITIONS = {
	"apex-mass": apexMass,
	"ziggurat": ziggurat,
	"slab-wall": slabWall,
	"cantilever": cantilever,
	"pylon-pair": pylonPair,
	"bunker-slit": bunkerSlit,
	"plinth-stack": plinthStack,
	"buttress-run": buttressRun,
	"void-core": voidCore,
	"shear-block": shearBlock
};
//#endregion
//#region src/components/visualizer/tempera/compositions/temperaTerrainCompositions.ts
var ridgeLine = (ctx) => {
	const { width, height, palette, bleed } = ctx;
	const lift = visualizerHash01(ctx.seed, 5, 251) * .06;
	addGround(ctx, palette.tone1);
	addMass(ctx, [
		-bleed,
		height * (.68 + lift),
		width * .34,
		height * (.4 + lift),
		width * .62,
		height * (.58 + lift),
		width + bleed,
		height * (.34 + lift),
		width + bleed,
		height + bleed,
		-bleed,
		height + bleed
	], palette.tone3, { enterDY: height * .08 });
	addFaceRuling(ctx, [
		width * .34,
		height * (.42 + lift),
		width * .62,
		height * (.6 + lift),
		width * .62,
		height + bleed,
		width * .34,
		height + bleed
	], 253, palette.tone4, .45);
	addSurveyLines(ctx, 3);
	if (!ctx.showDecor) return;
	addCornerTicks(ctx);
	addWireTrace(ctx, width * .1, height * .86, Math.min(width, height) * .08);
};
var chasm = (ctx) => {
	const { width, height, palette, bleed } = ctx;
	const gap = rectPolygon(width * .46, -bleed, width * .1, height + bleed * 2);
	addCutField(ctx, palette.tone1, [gap], { alpha: .94 });
	addMass(ctx, rectPolygon(-bleed, height * .3, width * .46 + bleed, height * .7 + bleed), palette.tone3, {
		enterDX: -width * .1,
		edgeWidth: 2
	});
	addMass(ctx, rectPolygon(width * .56, height * .2, width * .44 + bleed, height * .8 + bleed), palette.tone4, {
		delay: .08,
		enterDX: width * .1,
		edgeWidth: 2
	});
	addSurveyLines(ctx, 2);
};
var overhang = (ctx) => {
	const { width, height, palette, bleed } = ctx;
	addGround(ctx, palette.tone1);
	addMass(ctx, rectPolygon(-bleed, -bleed, width + bleed * 2, height * .34 + bleed), palette.tone4, {
		enterDY: -height * .1,
		edgeWidth: 3
	});
	addMass(ctx, rectPolygon(width * .72, height * .34, width * .28 + bleed, height * .66 + bleed), palette.tone3, {
		delay: .08,
		enterDX: width * .1,
		edge: false
	});
	ctx.add(drawPolygonFill(ctx.pixi, rectPolygon(-bleed, height * .34, width + bleed * 2, height * .14), palette.tone2, .5, ctx.gradient), {
		delay: .16,
		span: .6
	});
	addSurveyLines(ctx, 3);
	if (!ctx.showDecor) return;
	addCornerTicks(ctx);
};
var stepWell = (ctx) => {
	const { width, height, palette, bleed } = ctx;
	const shaft = rectPolygon(width * .36, height * .6, width * .28, height * .4 + bleed);
	addCutField(ctx, palette.tone2, [shaft], { alpha: .94 });
	[[
		.14,
		.3,
		.72,
		palette.tone3
	], [
		.24,
		.44,
		.52,
		palette.tone4
	]].forEach(([x, y, w, tone], index) => {
		ctx.add(drawPolygonFillWithHoles(ctx.pixi, rectPolygon(width * x, height * y, width * w, height * (1 - y) + bleed), [shaft], tone, .95, ctx.gradient), {
			delay: .06 + index * .06,
			span: .6,
			enterDY: height * .06
		});
	});
	addHoleLip(ctx, shaft, 3, .85, .18);
	addSurveyLines(ctx, 2);
};
var pierRow = (ctx) => {
	const { width, height, palette, bleed } = ctx;
	const water = rectPolygon(-bleed, height * .46, width + bleed * 2, height * .54 + bleed);
	addCutField(ctx, palette.tone1, [water], { alpha: .94 });
	[
		.04,
		.28,
		.52,
		.76
	].forEach((x, index) => {
		addMass(ctx, rectPolygon(width * x, height * .46, width * .14, height * .54 + bleed), palette.tone4, {
			delay: .06 + index * .04,
			enterDY: height * .1,
			edge: false
		});
	});
	addMass(ctx, rectPolygon(-bleed, height * .32, width + bleed * 2, height * .16), palette.tone3, {
		delay: .02,
		enterDX: -width * .12,
		edgeWidth: 2
	});
	addSurveyLines(ctx, 2);
};
var revetment = (ctx) => {
	const { width, height, palette, bleed } = ctx;
	addGround(ctx, palette.tone1);
	addMass(ctx, [
		-bleed,
		height * .72,
		width * .62,
		height * .3,
		width + bleed,
		height * .34,
		width + bleed,
		height + bleed,
		-bleed,
		height + bleed
	], palette.tone3, { enterDY: height * .1 });
	const ribs = Array.from({ length: 9 }, (_, index) => {
		const x = width * (.04 + index * .11);
		const top = height * (.72 - x / (width * .62) * .42);
		return {
			x1: x,
			y1: Math.max(top, height * .3) + height * .03,
			x2: x - width * .03,
			y2: height + bleed
		};
	});
	ctx.add(drawLines(ctx.pixi, ribs, palette.tone4, 2.4, .5), {
		delay: .16,
		span: .65
	});
	addSurveyLines(ctx, 3);
	if (!ctx.showDecor) return;
	addCornerTicks(ctx);
};
var towerCrop = (ctx) => {
	const { width, height, palette, bleed } = ctx;
	addGround(ctx, palette.tone1);
	addMass(ctx, rectPolygon(width * .58, height * .18, width * .42 + bleed, height * .82 + bleed), palette.tone4, {
		enterDX: width * .08,
		enterDY: height * .06,
		edgeWidth: 3
	});
	addFaceRuling(ctx, rectPolygon(width * .62, height * .26, width * .12, height * .6), 257, palette.paper, .3);
	addSurveyLines(ctx, 2);
	if (!ctx.showDecor) return;
	addWireTrace(ctx, width * .2, height * .7, Math.min(width, height) * .1);
	addCornerTicks(ctx);
};
var lintel = (ctx) => {
	const { width, height, palette, bleed } = ctx;
	addGround(ctx, palette.tone1);
	addMass(ctx, rectPolygon(-bleed, height * .4, width + bleed * 2, height * .2), palette.tone3, {
		enterDX: -width * .16,
		edgeWidth: 3
	});
	[.18, .66].forEach((x, index) => {
		addMass(ctx, rectPolygon(width * x, height * .6, width * .16, height * .12), palette.tone4, {
			delay: .12 + index * .04,
			enterDY: height * .06,
			edge: false
		});
	});
	addSurveyLines(ctx, 3);
	if (!ctx.showDecor) return;
	addCornerTicks(ctx);
};
var rubbleFan = (ctx) => {
	const { width, height, palette } = ctx;
	const hubX = -width * .12;
	const hubY = height * 1.12;
	addGround(ctx, palette.tone1);
	for (let index = 0; index < 5; index += 1) {
		const angle = -1.24 + index * .19 + visualizerHash01(ctx.seed, index, 259) * .05;
		const reach = Math.hypot(width, height) * (.5 + index * .09);
		addMass(ctx, rotatePolygon(rectPolygon(hubX + reach * .34, hubY - height * .06, reach * .5, height * .12 + index * 8), hubX, hubY, angle), index % 2 === 0 ? palette.tone3 : palette.tone4, {
			delay: .04 + index * .05,
			enterDX: -width * .06,
			enterDY: height * .06,
			edgeWidth: 2
		});
	}
	addSurveyLines(ctx, 2);
};
var gnomon = (ctx) => {
	const { width, height, palette, bleed } = ctx;
	addGround(ctx, palette.tone1);
	ctx.add(drawPolygonFill(ctx.pixi, [
		width * .42,
		height * .86,
		width + bleed,
		height * .6,
		width + bleed,
		height * .78,
		width * .46,
		height * .94
	], palette.tone2, .6, ctx.gradient), {
		delay: .1,
		span: .65,
		enterDX: width * .1
	});
	addMass(ctx, [
		width * .3,
		height + bleed,
		width * .36,
		height * .16,
		width * .42,
		height * .16,
		width * .46,
		height + bleed
	], palette.tone4, {
		delay: .04,
		enterDY: height * .08,
		edgeWidth: 2
	});
	addSurveyLines(ctx, 3);
	if (!ctx.showDecor) return;
	addCornerTicks(ctx);
	addWireTrace(ctx, width * .8, height * .82, Math.min(width, height) * .08);
};
var TEMPERA_TERRAIN_COMPOSITIONS = {
	"ridge-line": ridgeLine,
	"chasm": chasm,
	"overhang": overhang,
	"step-well": stepWell,
	"pier-row": pierRow,
	"revetment": revetment,
	"tower-crop": towerCrop,
	"lintel": lintel,
	"rubble-fan": rubbleFan,
	"gnomon": gnomon
};
//#endregion
//#region src/components/visualizer/tempera/compositions/temperaMonogatariCompositions.ts
var addField = (ctx, tone) => {
	const { width, height, bleed } = ctx;
	ctx.add(drawPolygonFill(ctx.pixi, rectPolygon(-bleed, -bleed, width + bleed * 2, height + bleed * 2), tone, 1, ctx.gradient), { span: .45 });
};
var pickField = (ctx) => visualizerHash01(ctx.seed, 167, 173) > .5 ? ctx.palette.tone4 : ctx.palette.tone1;
var monogatariCard = (ctx) => {
	addField(ctx, pickField(ctx));
	if (!ctx.showDecor) return;
	ctx.add(drawLines(ctx.pixi, [{
		x1: ctx.width * .12,
		y1: ctx.height * .9,
		x2: ctx.width * .88,
		y2: ctx.height * .9
	}], ctx.palette.paper, 1.2, .45), {
		delay: .22,
		span: .6,
		enterDX: ctx.width * .15
	});
};
var monogatariRule = (ctx) => {
	const { width, height, palette, bleed } = ctx;
	addField(ctx, pickField(ctx));
	const y = height * (.62 + visualizerHash01(ctx.seed, 179, 181) * .08);
	ctx.add(drawPolygonFill(ctx.pixi, rectPolygon(-bleed, y, width + bleed * 2, height * .012), palette.paper, .85, ctx.gradient), {
		delay: .12,
		span: .55,
		enterDX: -width * .3
	});
	if (!ctx.showDecor) return;
	ctx.add(drawLines(ctx.pixi, [{
		x1: -bleed,
		y1: y + height * .05,
		x2: width + bleed,
		y2: y + height * .05
	}], palette.paper, 1, .35), {
		delay: .2,
		span: .6,
		enterDX: width * .2
	});
};
var monogatariEdge = (ctx) => {
	const { width, height, palette, bleed } = ctx;
	const field = pickField(ctx);
	addField(ctx, field);
	const band = width * (.1 + visualizerHash01(ctx.seed, 191, 193) * .05);
	const fromLeft = visualizerHash01(ctx.seed, 197, 199) > .5;
	const spine = rectPolygon(fromLeft ? -bleed : width - band, -bleed, band + bleed, height + bleed * 2);
	ctx.add(drawPolygonFill(ctx.pixi, spine, field === palette.tone4 ? palette.tone1 : palette.tone4, .95, ctx.gradient), {
		delay: .1,
		span: .55,
		enterDX: (fromLeft ? -1 : 1) * width * .2
	});
	if (!ctx.showDecor) return;
	ctx.add(drawHatchFill(ctx.pixi, spine, buildHatchSpec(ctx.seed, 211), palette.paper, .2), {
		delay: .18,
		span: .6,
		grow: true
	});
};
var monogatariStack = (ctx) => {
	const { width, height, palette, bleed } = ctx;
	addField(ctx, pickField(ctx));
	const column = width * .5;
	ctx.add(drawLines(ctx.pixi, [{
		x1: (width - column) / 2,
		y1: -bleed,
		x2: (width - column) / 2,
		y2: height + bleed
	}, {
		x1: (width + column) / 2,
		y1: -bleed,
		x2: (width + column) / 2,
		y2: height + bleed
	}], palette.paper, 1.1, .4), {
		delay: .14,
		span: .6,
		enterDY: height * .12
	});
};
var monogatariFlash = (ctx) => {
	const { width, height, palette } = ctx;
	addField(ctx, palette.tone4);
	if (!ctx.showDecor) return;
	ctx.add(drawCrossMarks(ctx.pixi, buildCrossRow(ctx.seed, 223, width * .1, height * .18, 4, width * .05, 10), palette.paper, 2.4, .6), {
		delay: .2,
		span: .5,
		enterDX: -width * .1
	});
};
var TEMPERA_MONOGATARI_COMPOSITIONS = {
	"monogatari-card": monogatariCard,
	"monogatari-rule": monogatariRule,
	"monogatari-edge": monogatariEdge,
	"monogatari-stack": monogatariStack,
	"monogatari-flash": monogatariFlash
};
//#endregion
//#region src/components/visualizer/tempera/temperaCompositions.ts
var COMPOSITIONS = {
	...TEMPERA_SPLIT_COMPOSITIONS,
	...TEMPERA_BAND_COMPOSITIONS,
	...TEMPERA_FRAME_COMPOSITIONS,
	...TEMPERA_POSTER_COMPOSITIONS,
	...TEMPERA_SPARSE_COMPOSITIONS,
	...TEMPERA_CINEMA_COMPOSITIONS,
	...TEMPERA_CHARM_COMPOSITIONS,
	...TEMPERA_APERTURE_COMPOSITIONS,
	...TEMPERA_SIGNAL_COMPOSITIONS,
	...TEMPERA_CORRIDOR_COMPOSITIONS,
	...TEMPERA_MONOLITH_COMPOSITIONS,
	...TEMPERA_TERRAIN_COMPOSITIONS,
	...TEMPERA_MONOGATARI_COMPOSITIONS
};
/** Every kind must resolve to a drawer; the registry test asserts there are no gaps. */
var resolveTemperaComposition = (kind) => COMPOSITIONS[kind] ?? COMPOSITIONS["duo-split"];
var addCrossingLines = (ctx) => {
	const lines = buildCrossingLines(ctx.seed, 31, ctx.width, ctx.height, ctx.decor.crossCount);
	if (lines.length === 0) return;
	ctx.add(drawLines(ctx.pixi, lines, ctx.palette.tone4, 1.3, .6), {
		delay: .14,
		span: .6,
		enterDX: ctx.width * .25
	});
};
var addMotif = (ctx) => {
	const { width, height, palette, decor } = ctx;
	const cornerX = visualizerHash01(ctx.seed, 61, 7) > .5 ? width * .14 : width * .86;
	const cornerY = visualizerHash01(ctx.seed, 63, 7) > .5 ? height * .18 : height * .82;
	switch (decor.motif) {
		case "diamonds":
			ctx.add(drawConcentricDiamonds(ctx.pixi, cornerX, cornerY, 34, 34, 3, palette.tone4, .8), {
				delay: .34,
				drift: true
			});
			return;
		case "hatch-twin": {
			const spec = {
				...buildHatchSpec(ctx.seed, 67),
				angle: decor.hatchAngle
			};
			[0, 1].forEach((index) => {
				const box = rectPolygon(cornerX - 34 + index * 46, cornerY - 26, 38, 38);
				ctx.add(drawHatchFill(ctx.pixi, box, index === 0 ? spec : {
					...spec,
					spacing: spec.spacing * .55
				}, palette.tone4, .75), {
					delay: .34 + index * .05,
					grow: true
				});
				ctx.add(drawPolygonOutline(ctx.pixi, box, palette.tone4, 1.2, .6), { delay: .38 + index * .05 });
			});
			return;
		}
		case "band-cross":
			ctx.add(drawCrossMarks(ctx.pixi, buildCrossRow(ctx.seed, 71, cornerX - width * .1, cornerY, 5, width * .05, 8, decor.hatchAngle * .4), palette.tone4, 2, .8), {
				delay: .34,
				span: .5
			});
			return;
		case "poster-diamond":
			ctx.add(drawPolygonFill(ctx.pixi, diamondPolygon(cornerX < width / 2 ? -width * .04 : width * 1.04, cornerY, width * .14, height * .2), palette.tone3, .85), {
				delay: .32,
				span: .55,
				enterDX: (cornerX < width / 2 ? -1 : 1) * width * .1
			});
			return;
		default: ctx.add(drawPolyline(ctx.pixi, buildScribblePath(decor.scribbleSeed, 73, cornerX, cornerY, Math.min(width, height) * .08, 3), palette.tone4, 1.5, .72), {
			delay: .34,
			span: .6
		});
	}
};
var drawTemperaComposition = (ctx) => {
	resolveTemperaComposition(ctx.kind)(ctx);
	if (resolveTemperaShotProfile(ctx.kind).sharedDecor === false) return;
	addCrossingLines(ctx);
	if (ctx.showDecor) addMotif(ctx);
};
//#endregion
//#region src/components/visualizer/tempera/temperaBlocks.ts
var buildTemperaBlocks = (pixi, options) => {
	const container = new pixi.Container();
	const items = [];
	const flowX = Math.cos(options.flowAngle);
	const flowY = Math.sin(options.flowAngle);
	const carry = Math.max(options.width, options.height) * .09;
	const add = (node, blockOptions = {}, parent) => {
		items.push({
			node,
			baseX: node.x,
			baseY: node.y,
			baseAlpha: blockOptions.alpha ?? 1,
			enterDX: blockOptions.enterDX ?? 0,
			enterDY: blockOptions.enterDY ?? 0,
			delayFraction: blockOptions.delay ?? 0,
			spanFraction: blockOptions.span ?? .45,
			drift: blockOptions.drift ?? false,
			driftPhase: visualizerHash01(options.seed, items.length, 173) * Math.PI * 2,
			grow: blockOptions.grow ?? false
		});
		(parent ?? container).addChild(node);
	};
	const createGroup = (rotation, x, y) => {
		const group = new pixi.Container();
		group.rotation = rotation;
		group.position.set(x, y);
		container.addChild(group);
		return group;
	};
	drawTemperaComposition({
		pixi,
		kind: options.kind,
		palette: options.palette,
		decor: options.decor,
		width: options.width,
		height: options.height,
		seed: options.seed,
		showDecor: options.showDecor,
		flowAngle: options.flowAngle,
		bleed: carry + Math.max(options.width, options.height) * .08,
		gradient: options.palette.gradient ? {
			colors: options.palette.gradient,
			angle: visualizerHash01(options.seed, 3, 197) * Math.PI * 2
		} : null,
		add,
		createGroup
	});
	let schedulePace = NaN;
	const delays = new Float64Array(items.length);
	const spans = new Float64Array(items.length);
	const resolveSchedule = (paceDuration) => {
		if (paceDuration === schedulePace) return;
		schedulePace = paceDuration;
		const budget = Math.max(.5, paceDuration);
		items.forEach((item, index) => {
			const rawDelay = resolveShotPacedDuration(paceDuration, item.delayFraction, 0, 1.4);
			const rawSpan = resolveShotPacedDuration(paceDuration, item.spanFraction, .7, 2.6);
			const compress = Math.min(1, budget / (rawDelay + rawSpan));
			delays[index] = rawDelay * compress;
			spans[index] = rawSpan * compress;
		});
	};
	const updateTime = (time, shotStart, shotEnd, lyricEnd) => {
		const duration = Math.max(shotEnd - shotStart, .2);
		const paceDuration = Math.max((lyricEnd ?? shotEnd) - shotStart, .2);
		const progress = clamp01$2((time - shotStart) / duration);
		const creep = easeTemperaInOut(progress) * carry * .35;
		resolveSchedule(paceDuration);
		for (let index = 0; index < items.length; index += 1) {
			const item = items[index];
			const enter = easeTemperaEnter((time - shotStart - delays[index]) / spans[index]);
			item.node.alpha = item.baseAlpha * enter;
			item.node.visible = enter > .001;
			const behind = (1 - enter) * carry - creep;
			item.node.position.set(item.baseX + item.enterDX * (1 - enter) - flowX * behind, item.baseY + item.enterDY * (1 - enter) - flowY * behind);
			if (item.drift || item.grow) {
				const float = item.drift ? 1 + Math.sin(time * .5 + item.driftPhase) * .02 : 1;
				item.node.scale.set(item.grow ? Math.max(1e-4, enter) * float : float, float);
				if (item.drift) item.node.rotation = Math.sin(time * .33 + item.driftPhase) * .012;
			}
		}
	};
	return {
		container,
		updateTime
	};
};
//#endregion
//#region src/components/visualizer/tempera/temperaMeasure.ts
/**
* Measurement is shared across every layout call, not scoped to one. A cache key names the
* whole spec (`weight size family|text`), so nothing about a scene, a shot or a song can make
* two entries with the same key disagree - and the same graphemes recur constantly: the fit
* loop re-measures a shot up to four times, a paragraph has several shots, and consecutive
* songs share most of their character set. A per-call cache threw all of that away and made a
* song change re-measure everything from scratch on the frame it landed.
*/
var MEASURE_CACHE_LIMIT = 2e4;
var measureCache = /* @__PURE__ */ new Map();
var readMeasureCache = (key) => measureCache.get(key);
var writeMeasureCache = (key, width) => {
	if (measureCache.size >= MEASURE_CACHE_LIMIT) {
		const oldest = measureCache.keys().next();
		if (!oldest.done) measureCache.delete(oldest.value);
	}
	measureCache.set(key, width);
};
var createTemperaMeasureContext = (fontFamily, fontWeight) => ({
	cache: measureCache,
	fontFamily,
	fontWeight
});
var measureText = (ctx, text, fontSize) => {
	const fontSpec = `${ctx.fontWeight} ${fontSize}px ${ctx.fontFamily}`;
	const key = `${fontSpec}|${text}`;
	const cached = readMeasureCache(key);
	if (cached !== void 0) return cached;
	let measured;
	try {
		measured = layoutWithLines(prepareWithSegments(text, fontSpec), 99999, fontSize * 1.2).lines[0]?.width ?? text.length * fontSize * .6;
	} catch {
		measured = text.length * fontSize * .6;
	}
	const width = Math.max(fontSize * .08, measured);
	writeMeasureCache(key, width);
	return width;
};
var measureTemperaGrapheme = (ctx, char, fontSize) => char.trim().length === 0 ? fontSize * .3 : measureText(ctx, char, fontSize);
var buildTemperaWordUnit = (ctx, segment, lineIndex, segmentIndex, fontSize, scale) => {
	const glyphs = segment.graphemes.filter((grapheme) => grapheme.char.length > 0);
	if (glyphs.length === 0) return null;
	const scaledSize = fontSize * scale;
	const raw = glyphs.map((grapheme) => measureTemperaGrapheme(ctx, grapheme.char, scaledSize));
	const rawTotal = raw.reduce((sum, value) => sum + value, 0);
	const shaped = measureText(ctx, segment.text.replace(/\s+$/u, ""), scaledSize);
	const correction = rawTotal > 0 ? shaped / rawTotal : 1;
	let offset = 0;
	const placed = glyphs.map((grapheme, index) => {
		const width = raw[index] * correction;
		const glyph = {
			char: grapheme.char,
			startTime: grapheme.startTime,
			endTime: grapheme.endTime,
			offset,
			width
		};
		offset += width;
		return glyph;
	});
	return {
		lineIndex,
		segmentIndex,
		text: segment.text,
		startOffset: segment.startOffset,
		endOffset: segment.endOffset,
		leadingGap: 0,
		scale,
		width: offset,
		glyphs: placed,
		startTime: placed[0].startTime,
		endTime: placed[placed.length - 1].endTime
	};
};
//#endregion
//#region src/components/visualizer/tempera/temperaLayout.ts
var isTemperaLayoutSegment = (segment) => segment.text.trim().length > 0;
var resolveRegion = (shotKind, width, height) => {
	const { region } = resolveTemperaShotProfile(shotKind);
	return {
		centerX: region.cx * width,
		centerY: region.cy * height,
		width: region.w * width,
		height: region.h * height,
		align: region.align,
		rotation: region.rotation,
		fontScale: region.fontScale
	};
};
var resolveEnterVector = (shotKind, fontSize) => {
	const { enter } = resolveTemperaShotProfile(shotKind);
	return {
		x: enter.x * fontSize,
		y: enter.y * fontSize
	};
};
var rotateAbout = (x, y, cx, cy, angle) => {
	if (angle === 0) return {
		x,
		y
	};
	const cos = Math.cos(angle);
	const sin = Math.sin(angle);
	const dx = x - cx;
	const dy = y - cy;
	return {
		x: cx + dx * cos - dy * sin,
		y: cy + dx * sin + dy * cos
	};
};
var resolveWordScales = (segments, seed, lineIndex) => {
	const lengths = segments.map((segment) => segment.isWordLike ? segment.graphemes.length : 0);
	const maxLength = Math.max(0, ...lengths);
	const heroCandidates = lengths.flatMap((length, index) => length > 0 && length >= maxLength - 1 ? [index] : []);
	const heroIndex = heroCandidates.length > 0 ? heroCandidates[Math.floor(visualizerHash01(seed, lineIndex, 101) * heroCandidates.length) % heroCandidates.length] : -1;
	return segments.map((_, index) => index === heroIndex ? 1.34 + visualizerHash01(seed, lineIndex * 31 + index, 103) * .26 : .7 + visualizerHash01(seed, lineIndex * 31 + index, 107) * .16);
};
var packRows = (words, maxWidth, seed) => {
	const rows = [];
	let current = [];
	let currentWidth = 0;
	const budgetFor = (rowIndex) => maxWidth * (.72 + visualizerHash01(seed, rowIndex, 109) * .28);
	const flush = () => {
		if (current.length === 0) return;
		rows.push({
			words: current,
			width: currentWidth,
			height: 0
		});
		current = [];
		currentWidth = 0;
	};
	words.forEach((word) => {
		const newLine = current.length > 0 && word.lineIndex !== current[0].lineIndex;
		const advance = current.length === 0 ? word.width : word.width + word.leadingGap;
		if (newLine || current.length > 0 && currentWidth + advance > budgetFor(rows.length)) flush();
		currentWidth += current.length === 0 ? word.width : advance;
		current.push(word);
	});
	flush();
	return rows;
};
/**
* Word segmentation exists to pick font sizes, not to space the text out. The gap before a
* word is a real space only when the source actually had whitespace there; a plain
* segmentation boundary (every CJK word break) gets nothing but an optical hair.
*/
var buildWordUnits = (ctx, lines, fontSize, seed) => lines.flatMap((segments, lineIndex) => {
	const scales = resolveWordScales(segments, seed, lineIndex);
	let previousEnd = null;
	return segments.flatMap((segment, segmentIndex) => {
		const unit = buildTemperaWordUnit(ctx, segment, lineIndex, segmentIndex, fontSize, scales[segmentIndex]);
		if (!unit) return [];
		const spaced = previousEnd !== null && segment.startOffset > previousEnd;
		unit.leadingGap = previousEnd === null ? 0 : fontSize * (spaced ? .26 : .035);
		previousEnd = segment.endOffset;
		return [unit];
	});
});
/** Shortest entrance any glyph gets, whatever else the shot's pace says. */
var MIN_SETTLE_SECONDS = .34;
/**
* Default for how much of the way to the shot's lyric end an entrance stretches, past the
* floor. Exposed as a tuning (`glyphSettleStretch`); this is the single dial between the two
* behaviours that were tried on their own:
*
* - 0 gives every glyph the same short window regardless of where it sits in the shot. Dense,
*   quickly cut songs read percussively that way - each glyph snaps in ~0.09s and then holds -
*   but a slow phrase lands everything in the first second and then nothing moves.
* - 1 lands the whole shot exactly on its lyric end. That keeps a slow phrase alive the whole
*   way through, but leaves a fast shot with no moment at rest at all: the mean dwell before
*   the cut goes to zero, every glyph is still travelling, and the type reads as mush.
*
* Half keeps most of the shot settled before it cuts while still giving a long phrase an
* entrance that runs deep into it.
*/
var DEFAULT_SETTLE_STRETCH = .5;
/**
* Paces every entrance against the end of the lyric *this shot* carries, then sets the
* post-sung release.
*
* A glyph starts on its own lyric time and its window is the floor plus a share of whatever
* distance is left to that end, so the stagger shortens smoothly from the first glyph to the
* last and the shot arrives as one sweep rather than as a row of independent pops. Because the
* curve is heavily front-loaded, a long window is a decisive opening followed by a slow creep,
* not a slow arrival.
*
* The target is the shot's own lyric end. By default a shot shows a half-phrase and one source
* line commonly runs across several shots; whole-line mode instead makes that shot end equal
* the line's lyric end. In either case `lines` is already the exact slice set this shot carries,
* and slices shown together are paced together. Only a glyph that starts within the floor of
* the end lands after it.
*
* The alpha and echo ramps do not follow this window (see temperaMotion): a glyph that stayed
* half-transparent for the length of a shot would not be readable.
*
* The release is separate: a glyph that stops moving the moment it has been sung leaves the
* whole line frozen for the rest of a long shot, so the block slowly widens its tracking from
* its centre outward and each glyph's lever arm is simply its offset from that centre. That
* ramp lasts as long as the glyph's own line and no longer.
*/
var applyGlyphTiming = (placements, settleStretch) => {
	if (placements.length === 0) return placements;
	const stretch = Number.isFinite(settleStretch) ? Math.min(1, Math.max(0, settleStretch)) : DEFAULT_SETTLE_STRETCH;
	const lineSpans = /* @__PURE__ */ new Map();
	placements.forEach((placement) => {
		const current = lineSpans.get(placement.lineIndex) ?? 0;
		lineSpans.set(placement.lineIndex, Math.max(current, placement.endTime));
	});
	const lineStarts = /* @__PURE__ */ new Map();
	placements.forEach((placement) => {
		const current = lineStarts.get(placement.lineIndex) ?? Number.POSITIVE_INFINITY;
		lineStarts.set(placement.lineIndex, Math.min(current, placement.startTime));
	});
	const shotLyricEnd = placements.reduce((latest, p) => Math.max(latest, p.endTime), 0);
	placements.forEach((placement) => {
		const reach = Math.max(0, shotLyricEnd - placement.startTime - MIN_SETTLE_SECONDS);
		placement.settleTime = placement.startTime + MIN_SETTLE_SECONDS + reach * stretch;
	});
	const centerX = placements.reduce((sum, placement) => sum + placement.x, 0) / placements.length;
	const centerY = placements.reduce((sum, placement) => sum + placement.y, 0) / placements.length;
	placements.forEach((placement) => {
		const span = Math.max(.5, (lineSpans.get(placement.lineIndex) ?? placement.endTime) - (lineStarts.get(placement.lineIndex) ?? placement.startTime));
		placement.releaseTime = Math.max(placement.endTime, placement.settleTime) + span;
		placement.trackingX = placement.x - centerX;
		placement.trackingY = placement.y - centerY;
	});
	return placements;
};
var resolveTemperaLayout = ({ lines, shotKind, width, height, baseFontSize, fontFamily, fontWeight, seed, segmentColors, settleStretch = DEFAULT_SETTLE_STRETCH }) => {
	const region = resolveRegion(shotKind, width, height);
	const ctx = createTemperaMeasureContext(fontFamily, fontWeight);
	let fontSize = Math.max(14, baseFontSize * region.fontScale);
	let rows = [];
	let blockHeight = 0;
	for (let attempt = 0; attempt < 4; attempt += 1) {
		rows = packRows(buildWordUnits(ctx, lines, fontSize, seed), region.width, seed);
		rows.forEach((row, rowIndex) => {
			const tallest = Math.max(...row.words.map((word) => word.scale));
			row.height = fontSize * tallest * (1.02 + visualizerHash01(seed, rowIndex, 113) * .1);
		});
		blockHeight = rows.reduce((sum, row) => sum + row.height, 0);
		const maxRowWidth = Math.max(1, ...rows.map((row) => row.width));
		const fit = Math.min(1, blockHeight > region.height ? region.height / blockHeight : 1, maxRowWidth > region.width ? region.width / maxRowWidth : 1);
		if (fit >= .999) break;
		fontSize *= fit;
	}
	const base = resolveEnterVector(shotKind, fontSize);
	const baseAngle = Math.atan2(base.y, base.x);
	const baseMagnitude = Math.hypot(base.x, base.y);
	const placements = [];
	let cursorY = region.centerY - blockHeight / 2;
	rows.forEach((row, rowIndex) => {
		const rowCenterY = cursorY + row.height / 2;
		cursorY += row.height;
		const drift = (visualizerHash01(seed, rowIndex, 127) - .5) * region.width * .06;
		const rowRotation = (visualizerHash01(seed, rowIndex, 131) - .5) * .06;
		const rowLeft = region.align === "center" ? region.centerX - row.width / 2 + drift : region.align === "left" ? region.centerX - region.width / 2 + Math.abs(drift) * .6 : region.centerX + region.width / 2 - row.width - Math.abs(drift) * .6;
		const rowCenterX = rowLeft + row.width / 2;
		let cursorX = rowLeft;
		row.words.forEach((word, wordIndex) => {
			const salt = rowIndex * 37 + wordIndex;
			const enterStyle = TEMPERA_ENTER_STYLES[Math.floor(visualizerHash01(seed, salt, 193) * TEMPERA_ENTER_STYLES.length) % TEMPERA_ENTER_STYLES.length];
			const wordRotation = (visualizerHash01(seed, salt, 137) - .5) * .07;
			const wordShiftY = (visualizerHash01(seed, salt, 139) - .5) * fontSize * .09;
			const wordLeft = cursorX + (wordIndex === 0 ? 0 : word.leadingGap);
			cursorX = wordLeft + word.width;
			const wordCenterX = wordLeft + word.width / 2;
			const wordCenterY = rowCenterY + wordShiftY;
			const glyphSize = fontSize * word.scale;
			word.glyphs.forEach((glyph, glyphIndex) => {
				if (glyph.char.trim().length === 0) return;
				const rotatedWord = rotateAbout(wordLeft + glyph.offset + glyph.width / 2, wordCenterY, wordCenterX, wordCenterY, wordRotation);
				const rotatedRow = rotateAbout(rotatedWord.x, rotatedWord.y, rowCenterX, rowCenterY, rowRotation);
				const finalPoint = rotateAbout(rotatedRow.x, rotatedRow.y, region.centerX, region.centerY, region.rotation);
				const glyphSalt = salt * 53 + glyphIndex;
				const spread = (visualizerHash01(seed, glyphSalt, 149) - .5) * 1.7;
				const magnitude = baseMagnitude * (.55 + visualizerHash01(seed, glyphSalt, 151) * 1.05);
				const angle = baseAngle + spread;
				placements.push({
					char: glyph.char,
					lineIndex: word.lineIndex,
					segmentIndex: word.segmentIndex,
					x: finalPoint.x,
					y: finalPoint.y,
					rotation: region.rotation + rowRotation + wordRotation,
					startTime: glyph.startTime,
					endTime: glyph.endTime,
					settleTime: glyph.endTime,
					fontSize: glyphSize,
					color: segmentColors?.[word.lineIndex]?.[word.segmentIndex] ?? null,
					enterX: Math.cos(angle) * magnitude,
					enterY: Math.sin(angle) * magnitude,
					enterRotation: (visualizerHash01(seed, glyphSalt, 157) - .5) * .7,
					enterScale: .6 + visualizerHash01(seed, glyphSalt, 163) * .3,
					enterStyle,
					releaseTime: 0,
					trackingX: 0,
					trackingY: 0
				});
			});
		});
	});
	return applyGlyphTiming(placements, settleStretch);
};
//#endregion
//#region src/components/visualizer/tempera/temperaTextView.ts
var SHADOW_OFFSET_X = .06;
var SHADOW_OFFSET_Y = .08;
/** Glyph size, as a share of the shot's biggest, that sits furthest back; 1 sits in front. */
var DEPTH_FAR_SIZE = .4;
var buildTemperaTextViews = (pixi, options) => {
	const { Text, TextStyle } = pixi;
	const { palette, fontFamily, fontWeight } = options;
	const views = [];
	const weightToken = String(fontWeight);
	options.placements.forEach((placement) => {
		if (placement.char.trim().length === 0) return;
		const baseStyle = {
			fontFamily,
			fontWeight: weightToken,
			fontSize: placement.fontSize
		};
		const display = new Text({
			text: placement.char,
			style: new TextStyle({
				...baseStyle,
				fill: placement.color ?? palette.ink
			})
		});
		display.anchor.set(.5);
		display.position.set(placement.x, placement.y);
		display.rotation = placement.rotation;
		let shadow = null;
		if (options.shadowEnabled) {
			shadow = new Text({
				text: placement.char,
				style: new TextStyle({
					...baseStyle,
					fill: palette.ink
				})
			});
			shadow.anchor.set(.5);
			shadow.rotation = placement.rotation;
			options.textLayer.addChildAt(shadow, 0);
		}
		const echoes = [];
		for (let index = 0; index < options.echoCount; index += 1) {
			const echo = new Text({
				text: placement.char,
				style: new TextStyle({
					...baseStyle,
					fill: placement.color ?? palette.tone4
				})
			});
			echo.anchor.set(.5);
			echo.rotation = placement.rotation;
			echo.visible = false;
			options.echoLayer.addChild(echo);
			echoes.push(echo);
		}
		(placement.color ? options.keywordLayer : options.textLayer).addChild(display);
		views.push({
			display,
			shadow,
			echoes,
			motion: {
				startTime: placement.startTime,
				settleTime: placement.settleTime,
				endTime: placement.endTime,
				enterX: placement.enterX,
				enterY: placement.enterY,
				enterRotation: placement.enterRotation,
				enterScale: placement.enterScale,
				rotation: placement.rotation,
				enterStyle: placement.enterStyle,
				releaseTime: placement.releaseTime,
				trackingX: placement.trackingX,
				trackingY: placement.trackingY
			},
			baseX: placement.x,
			baseY: placement.y,
			shadowDX: placement.fontSize * SHADOW_OFFSET_X,
			shadowDY: placement.fontSize * SHADOW_OFFSET_Y,
			depth: placement.fontSize
		});
	});
	const biggest = Math.max(0, ...views.map((view) => view.depth));
	views.forEach((view) => {
		view.depth = biggest > 0 ? Math.min(1, Math.max(0, (view.depth / biggest - DEPTH_FAR_SIZE) / .6)) : 1;
	});
	return views;
};
var buildTemperaFragmentViews = (pixi, options) => {
	const { Text, TextStyle } = pixi;
	options.fragments.forEach((fragment) => {
		const node = new Text({
			text: fragment.char,
			style: new TextStyle({
				fontFamily: options.fontFamily,
				fontWeight: String(options.fontWeight),
				fontSize: Math.max(12, options.baseFontSize * fragment.scale),
				fill: options.palette.ink
			})
		});
		node.anchor.set(.5);
		node.position.set(fragment.x * options.width, fragment.y * options.height);
		node.rotation = fragment.rotation;
		node.alpha = .42;
		options.layer.addChild(node);
	});
};
/**
* Oversized decorative word behind the composition. It is deliberately placed *below* the
* inverted text layer, so the lyric flips colour where it crosses the watermark's strokes -
* the decoration becomes part of the artwork the type reacts to, not a second lyric.
*/
var buildTemperaWatermark = (pixi, options) => {
	const { watermark } = options;
	if (!watermark.text.trim()) return;
	const node = new pixi.Text({
		text: watermark.text,
		style: new pixi.TextStyle({
			fontFamily: options.fontFamily,
			fontWeight: String(options.fontWeight),
			fontSize: Math.max(48, options.baseFontSize * watermark.scale),
			fill: options.palette.tone4
		})
	});
	node.anchor.set(.5);
	node.position.set(watermark.x * options.width, watermark.y * options.height);
	node.rotation = watermark.rotation;
	node.alpha = .16;
	options.layer.addChild(node);
};
//#endregion
//#region src/components/visualizer/tempera/temperaDifferenceFilter.ts
var fragmentHead = `
in vec2 vTextureCoord;
out vec4 finalColor;

uniform sampler2D uTexture;
uniform highp vec4 uInputSize;
uniform highp vec4 uOutputFrame;
uniform vec3 uInkColor;
uniform vec3 uPaperColor;
uniform float uInkLuminance;
uniform float uPaperLuminance;
uniform float uBias;
uniform vec3 uTintA;
uniform vec3 uTintB;
uniform vec3 uTintC;
uniform vec3 uTintD;
uniform float uTintAmount;

// Four-stop ramp sampled across the filter's own bounds, so the colour sweeps the whole line
// rather than repeating inside every glyph.
vec3 sampleTint(float position) {
    float scaled = clamp(position, 0.0, 1.0) * 3.0;
    if (scaled < 1.0) return mix(uTintA, uTintB, scaled);
    if (scaled < 2.0) return mix(uTintB, uTintC, scaled - 1.0);
    return mix(uTintC, uTintD, scaled - 2.0);
}

float tintPosition(vec2 uv) {
    return clamp(uv.x * uInputSize.x / max(uOutputFrame.z, 1.0), 0.0, 1.0);
}
`;
var inversionFragment = `${fragmentHead}
uniform sampler2D uBackTexture;

float backLuminance(vec2 uv) {
    vec4 back = texture(uBackTexture, uv);
    // Pixi render targets are premultiplied; undo it before reading brightness.
    vec3 straight = back.rgb / max(back.a, 1e-4);
    float lum = dot(straight, vec3(0.2126, 0.7152, 0.0722));
    // Where nothing has been drawn, the shell background shows through, which is paper.
    return mix(uPaperLuminance, lum, clamp(back.a * 3.0, 0.0, 1.0));
}

void main(void) {
    vec4 front = texture(uTexture, vTextureCoord);
    // A 5-tap average keeps fine hatch from flickering the inversion decision per pixel.
    vec2 texel = uInputSize.zw * 1.5;
    float lum = backLuminance(vTextureCoord) * 0.4
        + (backLuminance(vTextureCoord + texel)
            + backLuminance(vTextureCoord - texel)
            + backLuminance(vTextureCoord + vec2(texel.x, -texel.y))
            + backLuminance(vTextureCoord + vec2(-texel.x, texel.y))) * 0.15;

    float distanceToPaper = abs(lum - uPaperLuminance);
    float distanceToInk = abs(lum - uInkLuminance);
    // Pick the color that sits further from the backdrop so contrast never collapses,
    // whether the theme puts light ink on dark paper or the reverse.
    vec3 tone = mix(uInkColor, uPaperColor, step(distanceToInk + uBias, distanceToPaper));

    // Colour modes tint that choice instead of replacing it: the hue comes from the ramp, the
    // luminance stays the one the inversion just picked. Colouring the text any other way
    // throws away the only thing guaranteeing it reads against the artwork.
    if (uTintAmount > 0.0) {
        vec3 tint = sampleTint(tintPosition(vTextureCoord));
        float tintLuminance = max(dot(tint, vec3(0.2126, 0.7152, 0.0722)), 1e-3);
        float toneLuminance = dot(tone, vec3(0.2126, 0.7152, 0.0722));
        vec3 matched = clamp(tint * (toneLuminance / tintLuminance), 0.0, 1.0);
        tone = mix(tone, matched, uTintAmount);
    }
    finalColor = vec4(tone * front.a, front.a);
}
`;
var tintOnlyFragment = `${fragmentHead}
void main(void) {
    vec4 front = texture(uTexture, vTextureCoord);
    vec3 tone = uTintAmount > 0.0 ? sampleTint(tintPosition(vTextureCoord)) : uInkColor;
    finalColor = vec4(tone * front.a, front.a);
}
`;
var REC709 = {
	r: .2126,
	g: .7152,
	b: .0722
};
var toNormalizedRgb = (color, fallback) => {
	const channels = parseColorChannels(color);
	if (!channels) return fallback;
	return [
		channels.r / 255,
		channels.g / 255,
		channels.b / 255
	];
};
var luminanceOf = (rgb) => rgb[0] * REC709.r + rgb[1] * REC709.g + rgb[2] * REC709.b;
var createTemperaDifferenceFilter = (pixi, options) => {
	const ink = toNormalizedRgb(options.ink, [
		1,
		1,
		1
	]);
	const paper = toNormalizedRgb(options.paper, [
		0,
		0,
		0
	]);
	const tint = options.tint && options.tint.length >= 2 ? options.tint : null;
	const stops = Array.from({ length: 4 }, (_, index) => tint ? toNormalizedRgb(tint[Math.min(index, tint.length - 1)], ink) : ink);
	const uniforms = new pixi.UniformGroup({
		uInkColor: {
			value: new Float32Array(ink),
			type: "vec3<f32>"
		},
		uTintA: {
			value: new Float32Array(stops[0]),
			type: "vec3<f32>"
		},
		uTintB: {
			value: new Float32Array(stops[1]),
			type: "vec3<f32>"
		},
		uTintC: {
			value: new Float32Array(stops[2]),
			type: "vec3<f32>"
		},
		uTintD: {
			value: new Float32Array(stops[3]),
			type: "vec3<f32>"
		},
		uTintAmount: {
			value: tint ? 1 : 0,
			type: "f32"
		},
		uPaperColor: {
			value: new Float32Array(paper),
			type: "vec3<f32>"
		},
		uInkLuminance: {
			value: luminanceOf(ink),
			type: "f32"
		},
		uPaperLuminance: {
			value: luminanceOf(paper),
			type: "f32"
		},
		uBias: {
			value: (options.threshold ?? .5) - .5,
			type: "f32"
		}
	});
	const inversion = options.inversion ?? true;
	return new pixi.Filter({
		glProgram: pixi.GlProgram.from({
			vertex: PIXI_FILTER_VERTEX,
			fragment: inversion ? inversionFragment : tintOnlyFragment,
			name: inversion ? "tempera-difference-inversion" : "tempera-text-tint"
		}),
		blendRequired: inversion,
		resources: inversion ? {
			differenceUniforms: uniforms,
			uBackTexture: pixi.Texture.EMPTY
		} : { differenceUniforms: uniforms },
		padding: 0,
		resolution: "inherit"
	});
};
//#endregion
//#region src/components/visualizer/tempera/temperaSceneFilters.ts
/**
* The resolution every filter on the scene container runs at.
*
* Pixi's `Filter` default is a hard `resolution: 1`, and none of the shared sonnet passes
* override it, so switching post-processing on used to rasterize the whole composition at one
* device pixel per CSS pixel and stretch it back up to the canvas (`textureResolution`, 1.5 by
* default). Fine hatch, the screentone lattice and the type all softened - the sharpest thing
* in the mode paid for the grain. 'inherit' keeps the pass at the canvas resolution instead,
* and the compression switch keeps the old downscale available for weak GPUs.
*
* This is safe for the lyric inversion, which is otherwise very sensitive to resolution: Pixi
* takes the *minimum* resolution across the filters in one array, so a container's whole pass
* lands on a single value; the difference filter one level down asks for `'inherit'`, which
* resolves to the resolution of the surface it is rendering into - that same pass - and its
* `uBackTexture` is copied from that same surface at that same resolution. Input and backdrop
* therefore keep identical pooled (pow2) sizes and one `vTextureCoord` indexes both. The rule
* to preserve: never give the text layer's own filter a fixed resolution, and never mix fixed
* resolutions inside one array expecting them to survive - the minimum wins.
*
* `renderResolution` is what the canvas is actually running at - `textureResolution` after
* `snapResolutionToTexturePool` - and not the setting. The two differ whenever the snap took a
* step down, and a pass pinned to the setting would then be asking for a surface *larger* than
* the one it is drawn onto, which is the waste the snap exists to remove.
*/
var resolveTemperaPassResolution = (tuning, renderResolution) => tuning.postProcessTextureCompression ? compressedPassResolution(renderResolution) : "inherit";
/** Compression never *raises* the pass above the canvas it will be stretched onto. */
var compressedPassResolution = (renderResolution) => Math.min(1, renderResolution);
/**
* The transition blur has always run at half the pass around it - it is blurring anyway, and it
* only exists during a transition. Deriving it from the pass keeps that ratio when the pass is
* no longer pinned to 1: a hard 0.5 would drop a 1.5x scene by three quarters the moment the
* blur attaches, while its strength is still imperceptible.
*/
var resolveTemperaTransitionBlurResolution = (tuning, renderResolution) => (tuning.postProcessTextureCompression ? compressedPassResolution(renderResolution) : renderResolution) * .5;
/** Below this the blur is a no-op pass, so the filter comes off the scene entirely. */
var BLUR_ACTIVE_STRENGTH = .01;
var setTemperaTransitionBlur = (scene, strength) => {
	const filter = scene.transitionBlurFilter;
	if (!filter) return;
	const active = strength > BLUR_ACTIVE_STRENGTH;
	if (active) filter.strength = strength;
	if (active === scene.transitionBlurAttached) return;
	scene.transitionBlurAttached = active;
	scene.container.filters = active ? [...scene.baseFilters, filter] : scene.baseFilters;
};
//#endregion
//#region src/components/visualizer/tempera/temperaDepth.ts
/** Blur radius (px at a 1280 px wide viewport) of the background and the foreground. */
var TEMPERA_BACK_BLUR = 1.6;
/**
* The baked pictures' share of the render resolution. Every shot keeps its own baked textures, and a
* blurred picture holds no detail a full-resolution texture would show, so half is a quarter the VRAM.
* A light blur (the background's, a few px) still shows edges, so those keep full resolution.
*/
var BAKE_RESOLUTION_SHARE = .5;
var BAKE_HALF_RESOLUTION_MIN_BLUR = 4;
/**
* Renders `node` (a leaf whose content is centred on its own origin, like an anchored Sprite or
* Text) through a blur into a texture, at its own scale but without its position, rotation or
* alpha. Returns the texture and the anchor that puts the content back where it was.
*/
var renderBlurred = (pixi, renderer, node, strength, resolution) => {
	const parent = node.parent;
	const index = parent ? parent.getChildIndex(node) : -1;
	const x = node.x;
	const y = node.y;
	const rotation = node.rotation;
	const alpha = node.alpha;
	const visible = node.visible;
	const holder = new pixi.Container();
	holder.addChild(node);
	node.position.set(0, 0);
	node.rotation = 0;
	node.alpha = 1;
	node.visible = true;
	const blur = new pixi.BlurFilter({
		strength,
		quality: 3,
		kernelSize: 5,
		resolution
	});
	holder.filters = [blur];
	const bounds = holder.getLocalBounds().rectangle;
	const pad = Math.ceil(blur.padding);
	const frame = new pixi.Rectangle(bounds.x - pad, bounds.y - pad, bounds.width + pad * 2, bounds.height + pad * 2);
	const texture = renderer.generateTexture({
		target: holder,
		frame,
		resolution
	});
	holder.filters = null;
	blur.destroy();
	holder.removeChild(node);
	holder.destroy();
	if (parent) parent.addChildAt(node, index);
	node.position.set(x, y);
	node.rotation = rotation;
	node.alpha = alpha;
	node.visible = visible;
	return {
		texture,
		anchorX: -frame.x / frame.width,
		anchorY: -frame.y / frame.height
	};
};
/**
* The scene's blur baker: bakes, and keeps every texture it made so the scene can free them.
* `strength` is in px at a 1280 px wide viewport.
*/
var createTemperaBlurBaker = (pixi, renderer, options) => {
	if (options.staticMode || !renderer) return null;
	const scale = options.width / 1280;
	return {
		bake: (node, strength) => {
			const radius = strength * scale;
			const share = radius >= BAKE_HALF_RESOLUTION_MIN_BLUR ? BAKE_RESOLUTION_SHARE : 1;
			const baked = renderBlurred(pixi, renderer, node, radius, options.resolution * share);
			options.textures.add(baked.texture);
			return baked;
		},
		release: (baked) => {
			if (!options.textures.delete(baked.texture)) return;
			baked.texture.destroy(true);
		}
	};
};
/** Swaps a static leaf node (the watermark's text) for a sprite of its blurred look. */
var replaceWithBlurred = (pixi, bake, node, strength) => {
	const parent = node.parent;
	if (!parent) return;
	const baked = bake.bake(node, strength);
	const sprite = new pixi.Sprite(baked.texture);
	sprite.anchor.set(baked.anchorX, baked.anchorY);
	sprite.position.copyFrom(node.position);
	sprite.rotation = node.rotation;
	sprite.alpha = node.alpha;
	parent.addChildAt(sprite, parent.getChildIndex(node));
	parent.removeChild(node);
	node.destroy();
};
/** Puts the shot's layers at their depths. */
var buildTemperaDepth = (layers) => ({
	back: layers.back,
	front: layers.front
});
/** Offsets the depths for the shot's camera displacement (dx, dy) this frame, in shot-local px. */
var applyTemperaParallax = (depth, dx, dy) => {
	const backX = dx * -.44999999999999996;
	const backY = dy * -.44999999999999996;
	const frontX = dx * .6000000000000001;
	const frontY = dy * .6000000000000001;
	depth.back.forEach((layer) => layer.position.set(backX, backY));
	depth.front.forEach((layer) => layer.position.set(frontX, frontY));
};
//#endregion
//#region src/components/visualizer/tempera/temperaSceneBuilder.ts
/**
* The lyric's colour filter. In gradient mode the ramp only exists as this filter's tint, so
* switching `textInversion` off must not take the filter with it - that would drop the whole
* colour mode back to flat ink. Without a ramp and without the inversion there is nothing left
* to do, and the layer stays unfiltered.
*/
var createTemperaTextFilter = (pixi, palette, inversion) => {
	if (!inversion && !palette.textGradient) return null;
	return createTemperaDifferenceFilter(pixi, {
		ink: palette.ink,
		paper: palette.paper,
		tint: palette.textGradient,
		inversion
	});
};
var hasTemperaCreditsMetadata = (metadata) => Boolean(metadata.title && metadata.title.trim() || metadata.artist && metadata.artist.trim() || metadata.album && metadata.album.trim());
/** Asymptotic: always moving, never running away. */
var creditsCreep = (elapsed) => 1 - Math.exp(-Math.max(0, elapsed) / 7);
/** How many masses press in. Three is enough to cross over the type without muddying it. */
var CREDITS_DISC_COUNT = 3;
var buildTemperaCreditsPoster = (pixi, options) => {
	const { palette, metadata, width, height } = options;
	const { Container, Text, TextStyle } = pixi;
	const container = new Container();
	const filters = [];
	const items = [];
	const seed = hashVisualizerSeed(`${metadata.title ?? ""}|${metadata.artist ?? ""}`);
	const diagonal = Math.hypot(width, height);
	const bleed = diagonal * .25;
	const halfWidth = width / 2;
	const halfHeight = height / 2;
	const flip = visualizerHash01(seed, 1, 229) > .5 ? 1 : -1;
	const gradient = palette.gradient ? {
		colors: palette.gradient,
		angle: visualizerHash01(seed, 3, 197) * Math.PI * 2
	} : null;
	const add = (node, item = {}) => {
		items.push({
			node,
			baseX: node.x,
			baseY: node.y,
			baseAlpha: item.baseAlpha ?? 1,
			enterDX: item.enterDX ?? 0,
			enterDY: item.enterDY ?? 0,
			delay: item.delay ?? 0,
			driftX: item.driftX ?? 0,
			driftY: item.driftY ?? 0,
			grow: item.grow ?? 0
		});
		container.addChild(node);
	};
	container.addChild(drawPolygonFill(pixi, rectPolygon(-halfWidth - bleed, -halfHeight - bleed, width + bleed * 2, height + bleed * 2), palette.tone1, 1, gradient));
	const tones = [
		palette.tone2,
		palette.tone3,
		palette.tone4
	];
	const baseAngle = visualizerHash01(seed, 4, 241) * Math.PI * 2;
	const hatchIndex = Math.floor(visualizerHash01(seed, 5, 251) * CREDITS_DISC_COUNT) % CREDITS_DISC_COUNT;
	for (let index = 0; index < CREDITS_DISC_COUNT; index += 1) {
		const angle = baseAngle + index * Math.PI * 2 / CREDITS_DISC_COUNT + (visualizerHash01(seed, index, 257) - .5) * .7;
		const distance = diagonal * (.58 + visualizerHash01(seed, index, 263) * .14);
		const polygon = circlePolygon(0, 0, distance + diagonal * (.06 + visualizerHash01(seed, index, 269) * .1), 72);
		const cx = Math.cos(angle) * distance;
		const cy = Math.sin(angle) * distance;
		const delay = .08 + index * .16;
		const travel = {
			enterDX: Math.cos(angle) * diagonal * .16,
			enterDY: Math.sin(angle) * diagonal * .16,
			driftX: -Math.cos(angle) * diagonal * .024,
			driftY: -Math.sin(angle) * diagonal * .024
		};
		const place = (node, itemDelay) => {
			node.position.set(cx, cy);
			add(node, {
				...travel,
				delay: itemDelay
			});
		};
		place(drawPolygonFill(pixi, polygon, tones[index], 1, gradient), delay);
		if (index === hatchIndex) place(drawHatchFill(pixi, polygon, buildHatchSpec(seed, 271), palette.paper, .28), delay + .06);
		place(drawPolygonOutline(pixi, polygon, palette.ink, 2.4, .8), delay + .04);
	}
	add(drawLines(pixi, buildCrossingLines(seed, 31, width, height, 2).map((line) => ({
		x1: line.x1 - halfWidth,
		y1: line.y1 - halfHeight,
		x2: line.x2 - halfWidth,
		y2: line.y2 - halfHeight
	})), palette.tone4, 1.3, .6), {
		delay: .5,
		enterDX: width * .2
	});
	if (options.tuning.showDecor) {
		const cornerX = halfWidth * .66 * flip;
		const cornerY = halfHeight * .62;
		add(drawCrossMarks(pixi, buildCrossRow(seed, 71, cornerX - width * .1, cornerY, 5, width * .05, 8), palette.tone4, 2, .8), {
			delay: .62,
			enterDX: -width * .06
		});
		const box = rectPolygon(-cornerX - 19, -cornerY - 19, 38, 38);
		add(drawHatchFill(pixi, box, buildHatchSpec(seed, 67), palette.tone4, .7), {
			delay: .68,
			grow: .06
		});
		add(drawPolygonOutline(pixi, box, palette.tone4, 1.2, .6), { delay: .72 });
	}
	const fontFamily = resolveThemeFontStack(options.theme);
	const fontWeight = String(resolveThemeFontWeight(options.theme, 600));
	const wrapWidth = Math.min(width * .72, diagonal * .52);
	const subtitle = [metadata.artist, metadata.album].filter(Boolean).join(" - ");
	const titleLayer = new Container();
	const titleSize = Math.max(26, Math.min(width, height) * .085 * options.lyricsFontScale);
	const buildLine = (text, size, offsetY, alpha) => {
		const node = new Text({
			text,
			style: new TextStyle({
				fontFamily,
				fontWeight,
				fontSize: size,
				fill: palette.ink,
				align: "center",
				wordWrap: true,
				wordWrapWidth: wrapWidth
			})
		});
		node.anchor.set(.5);
		node.position.set(0, offsetY);
		node.alpha = alpha;
		titleLayer.addChild(node);
		return node;
	};
	const title = buildLine(metadata.title?.trim() || "♪", titleSize, subtitle ? -titleSize * .35 : 0, 1);
	if (subtitle) buildLine(subtitle, Math.max(14, titleSize * .34), title.height / 2 + titleSize * .22, .75);
	const titleFilter = createTemperaTextFilter(pixi, palette, options.tuning.textInversion);
	if (titleFilter) {
		titleLayer.filters = [titleFilter];
		filters.push(titleFilter);
	}
	add(titleLayer, {
		enterDY: diagonal * .03,
		delay: .78
	});
	const updateTime = (elapsed) => {
		const creep = creditsCreep(elapsed);
		for (const item of items) {
			const enter = easeTemperaEnter((elapsed - item.delay) / 1.1);
			item.node.alpha = item.baseAlpha * enter;
			item.node.visible = enter > .001;
			item.node.position.set(item.baseX + item.enterDX * (1 - enter) + item.driftX * creep, item.baseY + item.enterDY * (1 - enter) + item.driftY * creep);
			if (item.grow !== 0) item.node.scale.set(1 + item.grow * creep);
		}
	};
	updateTime(0);
	return {
		container,
		filters,
		updateTime
	};
};
var applyTemperaScenePostProcess = (pixi, container, tuning, seed, renderResolution) => {
	const filters = createSonnetPostProcessFilters(pixi, {
		lensDistortion: tuning.postProcessLensDistortion,
		lensDispersion: 0,
		noise: tuning.postProcessGrain * .35,
		contrast: tuning.postProcessContrast * .5,
		printEffects: {
			rgbShift: tuning.postProcessRgbShift,
			halftone: 0,
			vignette: tuning.postProcessVignette
		}
	}, seed);
	const resolution = resolveTemperaPassResolution(tuning, renderResolution);
	filters.forEach((filter) => {
		filter.resolution = resolution;
	});
	if (filters.length > 0) container.filters = filters;
	return filters;
};
var buildTemperaScene = (pixi, options, paragraph) => {
	const { Container, Graphics } = pixi;
	const width = Math.max(options.host.clientWidth, 320);
	const height = Math.max(options.host.clientHeight, 240);
	const container = new Container();
	const { tuning } = options;
	const palette = resolveTemperaPalette(options.theme, tuning, options.coverColors);
	const sceneSeed = hashVisualizerSeed(`${options.programSeed}:${paragraph.id}`);
	const fontFamily = resolveThemeFontStack(options.theme);
	const fontWeight = resolveThemeFontWeight(options.theme, 600);
	const paperWash = new Graphics().rect(0, 0, width, height).fill({
		color: pixi.Color.shared.setValue(palette.paper).toNumber(),
		alpha: .35
	});
	paperWash.visible = tuning.showBlocks;
	container.addChild(paperWash);
	if (tuning.showBlocks) {
		const screentone = drawSquareMarks(pixi, buildDotGrid(width, height, Math.max(26, Math.sqrt(width * height / 6e3)), 1.6), palette.tone4, .05);
		container.addChild(screentone);
	}
	const postProcessFilters = [];
	const bakedTextures = /* @__PURE__ */ new Set();
	const depthBlur = tuning.depthOfField;
	const blurBaker = createTemperaBlurBaker(pixi, depthBlur > 0 ? options.renderer : null, {
		staticMode: options.staticMode,
		width,
		resolution: options.renderResolution,
		textures: bakedTextures
	});
	const wordColorMatchers = prepareWordColorMatchers(options.theme.wordColors);
	const colorRangesByLine = new Map(paragraph.lines.map((line) => [line.sourceIndex, wordColorMatchers.length > 0 ? buildWordColorRangesFromMatchers(line.line.fullText, wordColorMatchers) : []]));
	let lastImageId = null;
	const shots = paragraph.shots.map((shot, shotIndex) => {
		const shotContainer = new Container();
		const sliceSegments = shot.slices.map((slice) => ({
			slice,
			segments: paragraph.lines.find((item) => item.sourceIndex === slice.lineIndex)?.segments.slice(slice.segmentStart, slice.segmentEnd).filter(isTemperaLayoutSegment) ?? []
		})).filter((entry) => entry.segments.length > 0);
		const linesSegments = sliceSegments.map((entry) => entry.segments);
		const segmentColors = sliceSegments.map((entry) => {
			const ranges = colorRangesByLine.get(entry.slice.lineIndex) ?? [];
			return entry.segments.map((segment) => ranges.find((range) => range.startOffset < segment.endOffset && segment.startOffset < range.endOffset)?.color ?? null);
		});
		const maxGraphemes = Math.max(3, ...linesSegments.map((segments) => segments.reduce((sum, segment) => sum + segment.graphemes.length, 0)));
		const baseFontSize = Math.max(34, Math.min(150, width / Math.max(5, maxGraphemes * 1.05) * 1.5)) * options.lyricsFontScale;
		const shotSeed = sceneSeed + shotIndex * 97;
		const blocks = buildTemperaBlocks(pixi, {
			kind: shot.kind,
			decor: shot.decor,
			palette,
			width,
			height,
			seed: shotSeed,
			showDecor: tuning.showDecor,
			flowAngle: shot.flowAngle
		});
		blocks.container.visible = tuning.showBlocks;
		const images = buildTemperaImageLayer(pixi, {
			pool: tuning.layerImages,
			frequency: tuning.layerImageFrequency,
			depth: tuning.layerImageDepth,
			textures: options.imageTextures,
			width,
			height,
			seed: shotSeed,
			flowAngle: shot.flowAngle,
			previousId: lastImageId,
			blur: {
				baker: blurBaker,
				back: TEMPERA_BACK_BLUR * depthBlur,
				front: 6 * depthBlur
			}
		});
		lastImageId = images.chosenId ?? lastImageId;
		const watermarkLayer = new Container();
		const textLayer = new Container();
		const echoLayer = new Container();
		const keywordLayer = new Container();
		shotContainer.addChild(blocks.container, images.back, watermarkLayer, textLayer, echoLayer, keywordLayer, images.front);
		const glyphs = buildTemperaTextViews(pixi, {
			placements: resolveTemperaLayout({
				lines: linesSegments,
				shotKind: shot.kind,
				width,
				height,
				baseFontSize,
				fontFamily,
				fontWeight,
				seed: shotSeed,
				segmentColors,
				settleStretch: tuning.glyphSettleStretch
			}),
			palette,
			fontFamily,
			fontWeight,
			shadowEnabled: tuning.showDecor,
			echoCount: tuning.showDecor && !options.staticMode ? 2 : 0,
			textLayer,
			echoLayer,
			keywordLayer
		});
		if (shot.decor.watermark && tuning.showDecor) {
			buildTemperaWatermark(pixi, {
				watermark: shot.decor.watermark,
				palette,
				fontFamily,
				fontWeight,
				baseFontSize,
				width,
				height,
				layer: watermarkLayer
			});
			if (blurBaker) [...watermarkLayer.children].forEach((node) => replaceWithBlurred(pixi, blurBaker, node, TEMPERA_BACK_BLUR * depthBlur));
		}
		if (shot.decor.fragments.length > 0 && tuning.showDecor) buildTemperaFragmentViews(pixi, {
			fragments: shot.decor.fragments,
			palette,
			fontFamily,
			fontWeight,
			baseFontSize,
			width,
			height,
			layer: textLayer
		});
		const textFilter = createTemperaTextFilter(pixi, palette, tuning.textInversion);
		if (textFilter) {
			textLayer.filters = [textFilter];
			postProcessFilters.push(textFilter);
		}
		const depth = buildTemperaDepth({
			back: [watermarkLayer, images.back],
			front: [images.front, echoLayer]
		});
		const revealDoneTime = glyphs.length > 0 ? Math.max(...glyphs.map((glyph) => glyph.motion.settleTime)) : shot.startTime;
		shotContainer.pivot.set(width / 2, height / 2);
		shotContainer.position.set(width / 2, height / 2);
		shotContainer.visible = false;
		container.addChild(shotContainer);
		return {
			shot,
			container: shotContainer,
			glyphs,
			blocks,
			images,
			baseX: shotContainer.x,
			baseY: shotContainer.y,
			textLayer,
			depth,
			revealDoneTime,
			idHash: hashVisualizerSeed(shot.id)
		};
	});
	const baseFilters = [];
	if (tuning.postProcessEnabled && !options.staticMode) {
		const sceneFilters = applyTemperaScenePostProcess(pixi, container, tuning, sceneSeed, options.renderResolution);
		if (sceneFilters.length > 0) {
			container.filterArea = new pixi.Rectangle(0, 0, width, height);
			baseFilters.push(...sceneFilters);
			postProcessFilters.push(...sceneFilters);
		}
	}
	const transitionBlurFilter = tuning.enableTransitions && !options.staticMode ? new pixi.BlurFilter({
		strength: 0,
		quality: 1,
		kernelSize: 5,
		resolution: resolveTemperaTransitionBlurResolution(tuning, options.renderResolution)
	}) : null;
	if (transitionBlurFilter) {
		transitionBlurFilter.repeatEdgePixels = true;
		postProcessFilters.push(transitionBlurFilter);
	}
	container.visible = false;
	return {
		paragraph,
		container,
		shots,
		palette,
		postProcessFilters,
		bakedTextures,
		baseFilters,
		transitionBlurFilter,
		transitionBlurAttached: false,
		activeShotIndex: -1
	};
};
//#endregion
//#region src/components/visualizer/tempera/temperaImageTextures.ts
/**
* Decodes an image blob to something Pixi can wrap. `createImageBitmap` handles every raster
* format; SVG is the one it commonly refuses, so that falls back to an image element.
*/
var decodeImageBlob = async (blob) => {
	try {
		return await createImageBitmap(blob);
	} catch {
		const url = URL.createObjectURL(blob);
		try {
			const image = new Image();
			image.decoding = "async";
			await new Promise((resolve, reject) => {
				image.onload = () => resolve();
				image.onerror = () => reject(/* @__PURE__ */ new Error("Tempera layer image failed to decode"));
				image.src = url;
			});
			return image;
		} finally {
			URL.revokeObjectURL(url);
		}
	}
};
var closeImageBitmap = (source) => {
	if (typeof ImageBitmap !== "undefined" && source instanceof ImageBitmap) source.close();
};
var TemperaImageTextures = class {
	constructor(pixi) {
		this.pixi = pixi;
		this.textures = /* @__PURE__ */ new Map();
	}
	/**
	* Decodes the user's images straight from their blobs. `Assets.load` is deliberately not
	* used: it chooses a parser from the URL's file extension, and a blob URL has none, so it
	* refuses the load outright. Decoding here also means there is no object URL to leak.
	*/
	async load(blobs, isDestroyed) {
		if (!blobs || blobs.size === 0) return;
		await Promise.all([...blobs].map(async ([id, blob]) => {
			try {
				const source = await decodeImageBlob(blob);
				if (isDestroyed()) {
					closeImageBitmap(source);
					return;
				}
				this.textures.set(id, this.pixi.Texture.from(source));
			} catch {}
		}));
	}
	/**
	* These textures were built here rather than owned by a scene, so they are released
	* here too; app.destroy only walks what is still on the stage.
	*/
	destroy() {
		this.textures.forEach((texture) => {
			const source = texture.source.resource;
			texture.destroy(true);
			closeImageBitmap(source);
		});
		this.textures.clear();
	}
};
//#endregion
//#region src/components/visualizer/tempera/temperaOverlay.ts
var TemperaOverlay = class {
	constructor(pixi) {
		this.pixi = pixi;
		this.wipeGraphics = null;
		this.wipeKey = "";
		this.container = new pixi.Container();
	}
	draw(width, height, tuning, theme) {
		destroyPixiContainerChildren(this.container);
		this.wipeGraphics = new this.pixi.Graphics();
		this.wipeGraphics.visible = false;
		this.wipeKey = "";
		this.container.addChild(this.wipeGraphics);
		if (!tuning.showCornerMarks) return;
		const g = new this.pixi.Graphics();
		const primary = this.pixi.Color.shared.setValue(theme.primaryColor).toNumber();
		const paddingX = Math.max(28, width * .045);
		const paddingY = Math.max(28, height * .045);
		g.moveTo(paddingX, paddingY + 14).lineTo(paddingX, paddingY).lineTo(paddingX + 14, paddingY).stroke({
			color: primary,
			width: 1.5,
			alpha: .5
		});
		g.moveTo(width - paddingX - 14, height - paddingY).lineTo(width - paddingX, height - paddingY).lineTo(width - paddingX, height - paddingY - 14).stroke({
			color: primary,
			width: 1.5,
			alpha: .5
		});
		this.container.addChild(g);
	}
	drawWipe(travel, angle, width, height, color) {
		const wipe = this.wipeGraphics;
		if (!wipe) return;
		if (travel <= .001 || travel >= 1.999) {
			wipe.visible = false;
			return;
		}
		const span = Math.hypot(width, height);
		const notch = span * .08;
		const length = span + notch * 2;
		const key = `${width}x${height}|${color}`;
		if (key !== this.wipeKey) {
			this.wipeKey = key;
			const start = -span / 2 - notch;
			const end = start + length;
			const half = span / 2;
			wipe.clear();
			wipe.poly([
				start,
				-half,
				end,
				-half,
				end + notch,
				0,
				end,
				half,
				start,
				half,
				start + notch,
				0
			]).fill({ color: this.pixi.Color.shared.setValue(color).toNumber() });
		}
		const offset = (travel - 1) * length;
		wipe.pivot.set(0, 0);
		wipe.position.set(width / 2 + Math.cos(angle) * offset, height / 2 + Math.sin(angle) * offset);
		wipe.rotation = angle;
		wipe.scale.set(1, 1);
		wipe.visible = true;
	}
	/** Forgets the wipe block; its Graphics goes down with the stage in app.destroy. */
	release() {
		this.wipeGraphics = null;
	}
};
//#endregion
//#region src/components/visualizer/tempera/temperaInkFlash.ts
/** Noise field size; stretched over the screen, and cheap to generate because only the field is stored. */
var TEX_W = 512;
var TEX_H = 320;
/**
* Lattice cells across the lowest octave; each octave doubles, so the texture tiles. One texture
* is stretched over the whole screen (never repeated on it), so it holds many blots itself.
*/
var CELLS_X = 8;
var CELLS_Y = 5;
var TEXTURE_COUNT = 4;
/** Noise rows built per idle slot at the least (about a millisecond), and the slots' pacing. */
var INK_ROWS_PER_SLOT = 6;
var INK_SLOT_TIMEOUT_MS = 200;
var INK_FALLBACK_SLOT_MS = 6;
/** Hits weaker than this (rise share, 0.15..0.99) and hats never flash. */
var HIT_FLOOR = .4;
/** Two flashes at least this far apart (s). */
var HIT_GAP = .2;
/** Full strength for this long (s), then a fall with this time constant (s). */
var FLASH_HOLD = .16;
var FLASH_FALL = .09;
var FLASH_ATTACK = .015;
/** The ink's densest alpha at strength 1, and the resting grey stain's. */
var FLASH_ALPHA = .28;
var STAIN_ALPHA = .07;
/** The ink field's threshold: about three tenths of the screen is inked. */
var INK_THRESHOLD = .68;
/** How much of the stain a full flash wipes away. */
var STAIN_LIFT = .9;
var clamp01$1 = (value) => Math.min(1, Math.max(0, value));
var mix = (a, b, k) => a + (b - a) * k;
var seededRandom = (seed) => {
	let state = seed * 2654435761 + 12345 >>> 0 || 1;
	return () => {
		state = state * 1664525 + 1013904223 >>> 0;
		return state / 4294967296;
	};
};
/** Value noise whose lattice wraps at (periodX, periodY), so fBm built from it tiles. */
var tileableNoise = (seed) => {
	const random = seededRandom(seed);
	const table = /* @__PURE__ */ new Float32Array(65536);
	for (let i = 0; i < table.length; i += 1) table[i] = random();
	const wrap = (value, period) => (value % period + period) % period;
	return (x, y, periodX, periodY) => {
		const xi = Math.floor(x);
		const yi = Math.floor(y);
		const xf = x - xi;
		const yf = y - yi;
		const u = xf * xf * (3 - 2 * xf);
		const v = yf * yf * (3 - 2 * yf);
		const at = (a, b) => table[wrap(b, periodY) << 8 | wrap(a, periodX)];
		return mix(mix(at(xi, yi), at(xi + 1, yi), u), mix(at(xi, yi + 1), at(xi + 1, yi + 1), u), v);
	};
};
/** Tileable fBm over texture coordinates u, v in 0..1. */
var tileableFbm = (noise, u, v, cellsX, cellsY, octaves) => {
	let sum = 0;
	let amplitude = .5;
	let norm = 0;
	for (let octave = 0, scale = 1; octave < octaves; octave += 1, scale *= 2) {
		sum += amplitude * noise(u * cellsX * scale, v * cellsY * scale, cellsX * scale, cellsY * scale);
		norm += amplitude;
		amplitude *= .5;
	}
	return sum / norm;
};
var startInkCanvas = (index) => ({
	cloud: tileableNoise(101 + index * 17),
	warp: tileableNoise(907 + index * 31),
	shade: tileableNoise(4409 + index * 13),
	field: new Float32Array(TEX_W * TEX_H),
	mottle: new Float32Array(TEX_W * TEX_H),
	row: 0
});
/** Fills the field one row at a time while `hasTime` allows, at least INK_ROWS_PER_SLOT rows. */
var fillInkRows = (job, hasTime) => {
	const { cloud, warp, shade, field, mottle } = job;
	const minimum = Math.min(TEX_H, job.row + INK_ROWS_PER_SLOT);
	while (job.row < TEX_H && (job.row < minimum || hasTime())) {
		const y = job.row;
		for (let x = 0; x < TEX_W; x += 1) {
			const u = x / TEX_W;
			const v = y / TEX_H;
			const wx = tileableFbm(warp, u, v, CELLS_X, CELLS_Y, 2) - .5;
			const wy = tileableFbm(warp, u + .37, v + .61, CELLS_X, CELLS_Y, 2) - .5;
			field[y * TEX_W + x] = tileableFbm(cloud, u + wx * .04, v + wy * .06, CELLS_X, CELLS_Y, 5);
			mottle[y * TEX_W + x] = tileableFbm(shade, u + .5, v + .5, 24, 15, 3);
		}
		job.row += 1;
	}
};
/**
* One noise field texture: the ink field in R (high byte) and G (low byte), so linear filtering of
* the two bytes reconstructs a 16-bit field that stays smooth however far it is stretched, and the
* mottle in B. The shader turns it into ink. Built on a canvas once per process; every runtime
* makes its Pixi texture from the same canvas.
*/
var finishInkCanvas = ({ field, mottle }) => {
	const sorted = Float32Array.from(field).sort();
	const low = sorted[Math.floor(sorted.length * .02)];
	const high = sorted[Math.floor(sorted.length * .98)];
	const canvas = document.createElement("canvas");
	canvas.width = TEX_W;
	canvas.height = TEX_H;
	const context = canvas.getContext("2d");
	if (!context) return canvas;
	const image = context.createImageData(TEX_W, TEX_H);
	for (let i = 0; i < field.length; i += 1) {
		const n = Math.round(clamp01$1((field[i] - low) / (high - low)) * 65535);
		image.data[i * 4] = n >> 8;
		image.data[i * 4 + 1] = n & 255;
		image.data[i * 4 + 2] = Math.round(255 * clamp01$1(mottle[i]));
		image.data[i * 4 + 3] = 255;
	}
	context.putImageData(image, 0, 0);
	return canvas;
};
/** Runs `work` in the next idle slot (a short timer where there is no requestIdleCallback). */
var requestInkSlot = (work) => {
	if (typeof requestIdleCallback === "function") {
		requestIdleCallback((deadline) => work(() => deadline.timeRemaining() > 1), { timeout: INK_SLOT_TIMEOUT_MS });
		return;
	}
	setTimeout(() => {
		const until = performance.now() + INK_FALLBACK_SLOT_MS;
		work(() => performance.now() < until);
	}, 0);
};
/**
* Built once per process, off the frame loop: each one takes tens of ms, so the rows go a few at a
* time into idle slots and the percentile spread gets a slot of its own. The ink stays hidden until
* all of them are in.
*/
var inkCanvases = [];
var inkCanvasJob = null;
var inkCanvasesStarted = false;
var prepareInkCanvases = () => {
	if (inkCanvasesStarted) return;
	inkCanvasesStarted = true;
	const step = (hasTime) => {
		inkCanvasJob ??= startInkCanvas(inkCanvases.length);
		if (inkCanvasJob.row < TEX_H) fillInkRows(inkCanvasJob, hasTime);
		else {
			inkCanvases.push(finishInkCanvas(inkCanvasJob));
			inkCanvasJob = null;
		}
		if (inkCanvases.length < TEXTURE_COUNT) requestInkSlot(step);
	};
	requestInkSlot(step);
};
/** The kick and snare hits that flash, as indices into `hits`, cached per hit list. */
var flashIndexCache = /* @__PURE__ */ new WeakMap();
var resolveFlashIndices = (hits) => {
	const cached = flashIndexCache.get(hits);
	if (cached) return cached;
	const picked = [];
	let last = Number.NEGATIVE_INFINITY;
	for (let i = 0; i < hits.times.length; i += 1) {
		if (hits.kinds[i] === 2 || hits.strengths[i] < HIT_FLOOR) continue;
		if (hits.times[i] - last < HIT_GAP) continue;
		picked.push(i);
		last = hits.times[i];
	}
	const indices = Int32Array.from(picked);
	flashIndexCache.set(hits, indices);
	return indices;
};
/** The last flashing hit at or before `time`, as a position in `indices`; -1 for none. */
var findLastFlash = (hits, indices, time) => {
	let low = 0;
	let high = indices.length;
	while (low < high) {
		const middle = low + high >> 1;
		if (hits.times[indices[middle]] <= time) low = middle + 1;
		else high = middle;
	}
	return low - 1;
};
/** Strength of a flash `age` seconds after its hit: a 15 ms rise, a hold, then a fall. */
var flashEnvelope = (age) => {
	if (age < 0) return 0;
	if (age < FLASH_ATTACK) return age / FLASH_ATTACK;
	if (age < .175) return 1;
	return Math.exp(-(age - FLASH_ATTACK - FLASH_HOLD) / FLASH_FALL);
};
var vertex = `#version 300 es
in vec2 aPosition;
uniform mat3 uProjectionMatrix;
uniform mat3 uWorldTransformMatrix;
uniform mat3 uTransformMatrix;
uniform vec4 uColor;
out vec2 vPosition;
out vec4 vColor;
void main() {
    gl_Position = vec4((uProjectionMatrix * uWorldTransformMatrix * uTransformMatrix * vec3(aPosition, 1.0)).xy, 0.0, 1.0);
    vPosition = aPosition;
    vColor = uColor;
}`;
var fragment = `#version 300 es
precision highp float;
in vec2 vPosition;
in vec4 vColor;
out vec4 finalColor;
uniform sampler2D uStainTexture;
uniform sampler2D uFlashTextureA;
uniform sampler2D uFlashTextureB;
uniform vec4 uRows[3];
uniform vec2 uOffsets[3];
uniform vec3 uAlphas;
uniform vec3 uInk;
uniform float uThreshold;

float inkDensity(sampler2D field, int layer) {
    vec2 uv = vec2(dot(uRows[layer].xy, vPosition), dot(uRows[layer].zw, vPosition)) + uOffsets[layer];
    vec3 texel = texture(field, uv).rgb;
    float n = texel.r * (65280.0 / 65535.0) + texel.g * (255.0 / 65535.0);
    float edge = max(fwidth(n) * 0.75, 1e-5);
    float body = smoothstep(uThreshold - edge, uThreshold + edge, n);
    float rim = body * (1.0 - smoothstep(uThreshold + 0.01, uThreshold + 0.07, n));
    return clamp(body * (0.88 + 0.12 * texel.b) + rim * 0.3, 0.0, 1.0);
}

void main() {
    // Premultiplied "over", bottom to top: the black stain, then the older flash, then the newer.
    float alpha = inkDensity(uStainTexture, 0) * uAlphas.x;
    vec3 color = vec3(0.0);
    float a = inkDensity(uFlashTextureA, 1) * uAlphas.y;
    color = uInk * a + color * (1.0 - a);
    alpha = a + alpha * (1.0 - a);
    a = inkDensity(uFlashTextureB, 2) * uAlphas.z;
    color = uInk * a + color * (1.0 - a);
    alpha = a + alpha * (1.0 - a);
    finalColor = vec4(color, alpha) * vColor;
}`;
/** Below this combined opacity the pass is not drawn at all. */
var MIN_VISIBLE_ALPHA = .003;
var TemperaInkFlash = class {
	constructor(pixi) {
		this.pixi = pixi;
		this.textures = [];
		this.geometry = null;
		this.mesh = null;
		this.shader = null;
		this.size = {
			width: 0,
			height: 0
		};
		this.rows = /* @__PURE__ */ new Float32Array(12);
		this.offsets = /* @__PURE__ */ new Float32Array(6);
		this.alphas = /* @__PURE__ */ new Float32Array(3);
		this.ink = /* @__PURE__ */ new Float32Array(3);
		this.inkKey = "";
		this.container = new pixi.Container({ isRenderGroup: true });
		this.container.visible = false;
	}
	/**
	* Builds the mesh on the first frame the effect is live and its noise canvases are in (they are
	* built in idle slots from the first frame it is switched on), not at startup. False until then.
	*/
	ensureMesh() {
		if (this.textures.length < TEXTURE_COUNT) {
			prepareInkCanvases();
			if (inkCanvases.length < TEXTURE_COUNT) return false;
			const canvases = inkCanvases;
			while (this.textures.length < canvases.length) {
				const texture = this.pixi.Texture.from(canvases[this.textures.length], true);
				texture.source.style.addressMode = "repeat";
				texture.source.style.scaleMode = "linear";
				this.textures.push(texture);
			}
		}
		if (this.mesh) return true;
		const pixi = this.pixi;
		const group = new pixi.UniformGroup({
			uRows: {
				value: this.rows,
				type: "vec4<f32>",
				size: 3
			},
			uOffsets: {
				value: this.offsets,
				type: "vec2<f32>",
				size: 3
			},
			uAlphas: {
				value: this.alphas,
				type: "vec3<f32>"
			},
			uInk: {
				value: this.ink,
				type: "vec3<f32>"
			},
			uThreshold: {
				value: INK_THRESHOLD,
				type: "f32"
			}
		});
		const texture = this.textures[0];
		this.shader = new pixi.Shader({
			glProgram: pixi.GlProgram.from({
				vertex,
				fragment,
				name: "tempera-ink-flash"
			}),
			resources: {
				uStainTexture: texture.source,
				uFlashTextureA: texture.source,
				uFlashTextureB: texture.source,
				inkUniforms: group
			}
		});
		this.geometry = new pixi.MeshGeometry({
			positions: /* @__PURE__ */ new Float32Array(8),
			uvs: /* @__PURE__ */ new Float32Array(8),
			indices: new Uint32Array([
				0,
				1,
				2,
				0,
				2,
				3
			])
		});
		this.mesh = new pixi.Mesh({
			geometry: this.geometry,
			shader: this.shader,
			texture
		});
		this.container.addChild(this.mesh);
		return true;
	}
	resize(width, height) {
		if (this.size.width === width && this.size.height === height) return;
		this.size = {
			width,
			height
		};
		this.geometry.positions = new Float32Array([
			0,
			0,
			width,
			0,
			width,
			height,
			0,
			height
		]);
	}
	/**
	* Points layer `layer`'s texture map: screen px to texture uv, rotated by `rotation`, one texture
	* width spanning `scaleX` px (negative mirrors it), offset by `offsetX, offsetY` px.
	*/
	placeLayer(layer, resource, texture, rotation, scaleX, scaleY, offsetX, offsetY) {
		const cos = Math.cos(rotation);
		const sin = Math.sin(rotation);
		const spanX = TEX_W * scaleX;
		const spanY = TEX_H * scaleY;
		const row = layer * 4;
		this.rows[row] = cos / spanX;
		this.rows[row + 1] = sin / spanX;
		this.rows[row + 2] = -sin / spanY;
		this.rows[row + 3] = cos / spanY;
		this.offsets[layer * 2] = offsetX / spanX;
		this.offsets[layer * 2 + 1] = offsetY / spanY;
		if (this.shader.resources[resource] !== texture.source) this.shader.resources[resource] = texture.source;
	}
	update(frame) {
		const { hits, strength } = frame;
		if (strength <= 0 || !this.ensureMesh() || !hits) {
			this.container.visible = false;
			return;
		}
		this.resize(frame.width, frame.height);
		const indices = resolveFlashIndices(hits);
		const last = findLastFlash(hits, indices, frame.time);
		const unit = Math.min(frame.width, frame.height);
		const cover = Math.hypot(frame.width, frame.height) / TEX_H;
		if (frame.inkColor !== this.inkKey) {
			this.inkKey = frame.inkColor;
			this.ink.set(new this.pixi.Color(frame.inkColor || 16777215).toArray().slice(0, 3));
		}
		let lift = 0;
		for (let slot = 0; slot < 2; slot += 1) {
			const layer = 2 - slot;
			const position = last - slot;
			const hitTime = position >= 0 ? hits.times[indices[position]] : Number.NEGATIVE_INFINITY;
			const envelope = flashEnvelope(frame.time - hitTime);
			if (envelope < .01) {
				this.alphas[layer] = 0;
				continue;
			}
			lift = Math.max(lift, envelope);
			const random = seededRandom(Math.round(hitTime * 100));
			const texture = this.textures[Math.floor(random() * this.textures.length)];
			const rotation = (random() - .5) * .7;
			const scale = cover * (1 + random() * .15);
			const mirror = random() < .5 ? -1 : 1;
			this.placeLayer(layer, layer === 2 ? "uFlashTextureB" : "uFlashTextureA", texture, rotation, scale * mirror, scale, random() * TEX_W * scale, random() * TEX_H * scale);
			this.alphas[layer] = clamp01$1(envelope * FLASH_ALPHA * strength);
		}
		const stainRandom = seededRandom(Math.max(0, frame.paragraphIndex) * 7 + 3);
		const stainTexture = this.textures[Math.floor(stainRandom() * this.textures.length)];
		this.placeLayer(0, "uStainTexture", stainTexture, 0, cover, cover, stainRandom() * frame.width, stainRandom() * frame.height - frame.time * unit * .006);
		this.alphas[0] = STAIN_ALPHA * Math.min(1, strength) * (1 - STAIN_LIFT * lift);
		this.container.visible = Math.max(this.alphas[0], this.alphas[1], this.alphas[2]) >= MIN_VISIBLE_ALPHA;
	}
	destroy() {
		this.container.destroy({ children: true });
		this.shader?.destroy();
		this.geometry?.destroy();
		this.textures.forEach((texture) => texture.destroy(true));
		this.textures = [];
		this.geometry = null;
		this.mesh = null;
		this.shader = null;
	}
};
//#endregion
//#region src/components/visualizer/tempera/temperaCreditsLayer.ts
var resolveTemperaCreditsFrame = (time, finalEndTime) => {
	const lyricAlpha = 1 - easeTemperaInOut((time - finalEndTime - .1) / .9);
	const posterProgress = easeTemperaInOut((time - finalEndTime - .9) / 1.1);
	return {
		active: time > finalEndTime + .35,
		lyricAlpha,
		posterAlpha: posterProgress,
		posterOffsetY: (1 - posterProgress) * .06,
		posterScale: .96 + posterProgress * .04
	};
};
var TemperaCreditsLayer = class {
	constructor(pixi) {
		this.pixi = pixi;
		this.view = null;
		this.container = new pixi.Container();
	}
	/** Whether a poster is installed; read once per frame before the scenes are posed. */
	get hasPoster() {
		return this.container.children.length > 0;
	}
	/**
	* Builds the credits poster for a song without installing it, so a handover can prepare the
	* incoming one under the block rather than on the frame the swap lands.
	*/
	build(input, scenePalette, width, height) {
		if (!hasTemperaCreditsMetadata(input.metadata)) return null;
		const palette = scenePalette ?? resolveTemperaPalette(input.theme, input.tuning, input.coverColors);
		return buildTemperaCreditsPoster(this.pixi, {
			theme: input.theme,
			tuning: input.tuning,
			palette,
			metadata: input.metadata,
			width,
			height,
			lyricsFontScale: input.lyricsFontScale
		});
	}
	adopt(view, width, height) {
		this.dispose();
		this.view = view;
		if (!view) return;
		this.container.addChild(view.container);
		this.container.pivot.set(0, 0);
		this.container.position.set(width / 2, height / 2);
		this.container.visible = false;
	}
	dispose() {
		this.view?.container.children.forEach((child) => {
			child.filters = null;
		});
		this.view?.filters.forEach((filter) => filter.destroy());
		this.view = null;
		destroyTemperaGradientFills(this.pixi, this.container);
		destroyPixiContainerChildren(this.container);
	}
	/** Frees a poster that was never installed in the credits container. */
	destroyView(view) {
		view.container.children.forEach((child) => {
			child.filters = null;
		});
		view.filters.forEach((filter) => filter.destroy());
		destroyTemperaGradientFills(this.pixi, view.container);
		destroyPixiDisplayTree(view.container);
	}
	applyFrame(frame, hasPoster, time, finalEndTime, width, height) {
		this.container.visible = frame.active && hasPoster;
		this.container.alpha = frame.posterAlpha;
		if (this.container.visible) this.view?.updateTime(time - (finalEndTime ?? time));
		this.container.position.set(width / 2, height / 2 + frame.posterOffsetY * height);
		this.container.scale.set(frame.posterScale);
	}
};
//#endregion
//#region src/components/visualizer/tempera/temperaCamera.ts
var clamp01 = (value) => Math.min(1, Math.max(0, value));
var easeInOut = (value) => {
	const t = clamp01(value);
	return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
};
var lerp = (from, to, amount) => from + (to - from) * amount;
var resolveTemperaCameraFrame = (shot, progress) => {
	const clamped = clamp01(progress);
	const amount = clamped * .5 + easeInOut(clamped) * .5 + Math.max(0, progress - 1) * .35;
	const { camera: start, cameraEnd: end } = shot;
	return {
		x: lerp(start.x, end.x, amount),
		y: lerp(start.y, end.y, amount),
		scale: lerp(start.zoom, end.zoom, amount),
		rotation: lerp(start.rotation, end.rotation, amount)
	};
};
var TEMPERA_CAMERA_BREATH_MAX_OFFSET = .006;
var TEMPERA_CAMERA_BREATH_MAX_SCALE = .002;
var TEMPERA_CAMERA_BREATH_MAX_ROTATION = .0015;
var resolveTemperaCameraBreath = (time, phase = 0) => {
	const tau = time * Math.PI * 2;
	return {
		x: (Math.sin(tau * .13 + phase) * .65 + Math.sin(tau * .31 + phase * 1.7) * .35) * TEMPERA_CAMERA_BREATH_MAX_OFFSET,
		y: (Math.cos(tau * .11 + phase * 2.3) * .65 + Math.sin(tau * .29 + phase * .9) * .35) * TEMPERA_CAMERA_BREATH_MAX_OFFSET,
		scale: Math.sin(tau * .09 + phase * 1.3) * TEMPERA_CAMERA_BREATH_MAX_SCALE,
		rotation: Math.sin(tau * .07 + phase * 2.9) * TEMPERA_CAMERA_BREATH_MAX_ROTATION
	};
};
var resolveTemperaBreathWeight = (time, revealDoneTime, rampDuration = 1.2) => {
	if (rampDuration <= 0) return time >= revealDoneTime ? 1 : 0;
	return easeInOut(clamp01((time - revealDoneTime) / rampDuration));
};
//#endregion
//#region src/components/visualizer/tempera/temperaShotFrame.ts
/** The floor of that fade at 歌词远近 2x, so the furthest glyphs stay readable. */
var MIN_GLYPH_SHADE = .2;
var GLYPH_LAG_FAR = .4;
/** The most a glyph's parallax may move it off its laid-out spot, as a share of the short side. */
var GLYPH_PARALLAX_CAP = .07;
/** 移镜头: the four directions a shot's content can slide in; each shot picks one by its id. */
var PAN_DIRECTIONS = [
	[0, -1],
	[0, 1],
	[-1, 0],
	[1, 0]
];
/** How far back along its direction each shot starts (share of the height) and how long it takes to arrive. */
var RISE_ENTER = .2;
var RISE_ENTER_SECONDS = .9;
/** The slow climb that follows, across the whole shot, as a share of the height. */
var RISE_DRIFT = .18;
var resolveAnimationScale = (theme) => theme.animationIntensity === "calm" ? .65 : theme.animationIntensity === "chaotic" ? 1.35 : 1;
/**
* How long a finished shot keeps sliding out while the next one is already sliding in.
* The overlap is the whole point: two compositions share the frame and the outgoing one
* carries the eye into the incoming one instead of being cut away.
*/
var resolveShotHandoff = (view) => resolveShotPacedDuration(view.shot.endTime - view.shot.startTime, .3, .4, 1.1);
var resolveTemperaShotExit = (view, time) => clamp01$2((time - view.shot.endTime) / resolveShotHandoff(view));
var updateTemperaShot = (view, time, width, height, tuning, theme, depthMix) => {
	const duration = Math.max(view.shot.endTime - view.shot.startTime, .001);
	const rawProgress = (time - view.shot.startTime) / duration;
	const animationScale = resolveAnimationScale(theme);
	const camera = tuning.cameraIntensity * animationScale;
	const motion = tuning.glyphMotion * animationScale;
	const frame = resolveTemperaCameraFrame(view.shot, rawProgress);
	const breathWeight = resolveTemperaBreathWeight(time, view.revealDoneTime);
	if (breathWeight > 0) {
		const breath = resolveTemperaCameraBreath(time, view.idHash % 1024 / 1024 * Math.PI * 2);
		frame.x += breath.x * breathWeight;
		frame.y += breath.y * breathWeight;
		frame.scale += breath.scale * breathWeight;
		frame.rotation += breath.rotation * breathWeight;
	}
	const handoff = resolveShotHandoff(view);
	const span = Math.max(width, height);
	const enter = easeTemperaEnter(clamp01$2((time - view.shot.startTime) / (handoff * .8)));
	const exit = easeTemperaInOut(resolveTemperaShotExit(view, time));
	const travel = exit * span * .55 - (1 - enter) * span * .32;
	const [panX, panY] = PAN_DIRECTIONS[(view.idHash >>> 5) % PAN_DIRECTIONS.length];
	const pan = ((1 - easeTemperaEnter(clamp01$2((time - view.shot.startTime) / RISE_ENTER_SECONDS))) * RISE_ENTER + (.5 - clamp01$2(rawProgress)) * RISE_DRIFT) * height * camera * depthMix * tuning.depthPan;
	const cameraX = frame.x * width * camera + Math.cos(view.shot.flowAngle) * travel - panX * pan;
	const cameraY = frame.y * height * camera + Math.sin(view.shot.flowAngle) * travel - panY * pan;
	view.container.position.set(view.baseX + cameraX, view.baseY + cameraY);
	const parallax = depthMix * tuning.depthOfField;
	applyTemperaParallax(view.depth, cameraX * parallax, cameraY * parallax);
	view.container.alpha = 1 - exit;
	view.container.scale.set((1 + (frame.scale - 1) * camera) * (1 - exit * .08));
	view.container.rotation = frame.rotation * camera;
	view.blocks.updateTime(time, view.shot.startTime, view.shot.endTime, view.shot.lyricEndTime);
	view.images.updateTime(time, view.shot.startTime, view.shot.endTime, view.shot.lyricEndTime);
	const glyphParallaxCap = Math.min(width, height) * GLYPH_PARALLAX_CAP;
	const glyphDepth = depthMix * tuning.glyphDepth;
	view.glyphs.forEach((glyph) => {
		const frame = resolveTemperaGlyphMotion(glyph.motion, time, motion);
		const lead = (glyph.depth * .9 - GLYPH_LAG_FAR) * glyphDepth;
		const depthX = Math.max(-glyphParallaxCap, Math.min(glyphParallaxCap, cameraX * lead));
		const depthY = Math.max(-glyphParallaxCap, Math.min(glyphParallaxCap, cameraY * lead));
		const shade = Math.max(MIN_GLYPH_SHADE, 1 - .5 * (1 - glyph.depth) * glyphDepth);
		const x = glyph.baseX + frame.x + depthX;
		const y = glyph.baseY + frame.y + depthY;
		glyph.display.alpha = frame.alpha * shade;
		glyph.display.visible = frame.visible;
		glyph.display.position.set(x, y);
		glyph.display.scale.set(frame.scaleX, frame.scaleY);
		glyph.display.rotation = frame.rotation;
		if (glyph.shadow) {
			glyph.shadow.alpha = frame.alpha * shade * .34;
			glyph.shadow.visible = frame.visible;
			glyph.shadow.position.set(x + glyph.shadowDX, y + glyph.shadowDY);
			glyph.shadow.scale.set(frame.scaleX, frame.scaleY);
			glyph.shadow.rotation = frame.rotation;
		}
		const echoVisible = frame.visible && frame.echoAlpha > .004;
		glyph.echoes.forEach((echo, index) => {
			echo.visible = echoVisible;
			if (!echoVisible) return;
			const depth = 1 + index * .85;
			echo.alpha = frame.echoAlpha * shade / (index + 1.4);
			echo.position.set(glyph.baseX + depthX + frame.echoX * depth, glyph.baseY + depthY + frame.echoY * depth);
			echo.scale.set(frame.scaleX, frame.scaleY);
			echo.rotation = frame.rotation;
		});
	});
};
//#endregion
//#region src/components/visualizer/tempera/temperaTransitions.ts
var IDLE_TEMPERA_TRANSITION_FRAME = {
	x: 0,
	y: 0,
	scale: 1,
	rotation: 0,
	alpha: 1,
	blur: 0,
	wipe: 0,
	wipeAngle: 0
};
/**
* Resolves one side of a boundary. `exit` moves the outgoing composition further along the
* flow; `enter` starts the incoming one upstream and lets it arrive on the same vector, so
* across the swap the on-screen motion never changes direction.
*/
var resolveTemperaTransitionEffectFrame = (kind, phase, progress, flowAngle) => {
	const linear = clamp01$2(progress);
	const eased = easeTemperaInOut(linear);
	const flowX = Math.cos(flowAngle);
	const flowY = Math.sin(flowAngle);
	if (kind === "block-wipe") return {
		...IDLE_TEMPERA_TRANSITION_FRAME,
		wipe: phase === "exit" ? eased : 1 + eased,
		wipeAngle: flowAngle
	};
	if (kind === "camera-pan") {
		const travel = .5;
		const offset = phase === "exit" ? eased * travel : -(1 - eased) * travel;
		const alpha = phase === "exit" ? 1 - clamp01$2((linear - .72) / .28) : clamp01$2(linear / .3);
		return {
			...IDLE_TEMPERA_TRANSITION_FRAME,
			x: flowX * offset,
			y: flowY * offset,
			scale: 1 + (phase === "exit" ? eased : 1 - eased) * .03,
			alpha,
			wipeAngle: flowAngle
		};
	}
	const drift = (phase === "exit" ? eased : eased - 1) * .09;
	const away = phase === "exit" ? eased : 1 - eased;
	return {
		...IDLE_TEMPERA_TRANSITION_FRAME,
		x: flowX * drift,
		y: flowY * drift,
		scale: 1 + away * .07,
		alpha: phase === "exit" ? 1 - clamp01$2((linear - .55) / .45) : clamp01$2(linear / .45),
		blur: away * 6,
		wipeAngle: flowAngle
	};
};
var resolveTemperaExitTransitionFrame = (paragraph, time, enabled) => {
	const transition = paragraph.transitionOut;
	if (!enabled || !transition || time < transition.startTime) return IDLE_TEMPERA_TRANSITION_FRAME;
	const progress = (time - transition.startTime) / Math.max(transition.endTime - transition.startTime, .001);
	const flowAngle = paragraph.shots.at(-1)?.flowAngle ?? 0;
	return resolveTemperaTransitionEffectFrame(transition.kind, "exit", progress, flowAngle);
};
var resolveTemperaEnterTransitionFrame = (kind, timeSinceStart, duration, enabled, flowAngle) => {
	if (!enabled || !kind || timeSinceStart < 0 || timeSinceStart > duration) return IDLE_TEMPERA_TRANSITION_FRAME;
	return resolveTemperaTransitionEffectFrame(kind, "enter", timeSinceStart / Math.max(duration, .001), flowAngle);
};
//#endregion
//#region src/components/visualizer/tempera/temperaSceneFrame.ts
/**
* The transition frame a visible paragraph scene is posed with this frame. `isIncoming` marks the
* next paragraph pre-rolled through the outgoing window; `outgoingTransition` is the active
* paragraph's `transitionOut`.
*/
var resolveTemperaSceneTransitionFrame = (program, scene, index, time, isIncoming, outgoingTransition, transitionsEnabled) => {
	const previousTransition = index > 0 ? program.paragraphs[index - 1]?.transitionOut : null;
	const enterDuration = previousTransition ? Math.max(.35, Math.min(1, previousTransition.endTime - previousTransition.startTime)) : 0;
	const entering = transitionsEnabled && previousTransition !== null && previousTransition.kind === "block-wipe" && time >= scene.paragraph.startTime && time <= scene.paragraph.startTime + enterDuration;
	return isIncoming && outgoingTransition ? resolveTemperaEnterTransitionFrame(outgoingTransition.kind, time - outgoingTransition.startTime, Math.max(.001, outgoingTransition.endTime - outgoingTransition.startTime), true, scene.paragraph.shots[0]?.flowAngle ?? 0) : entering && previousTransition ? resolveTemperaEnterTransitionFrame(previousTransition.kind, time - scene.paragraph.startTime, enterDuration, true, scene.paragraph.shots[0]?.flowAngle ?? 0) : resolveTemperaExitTransitionFrame(scene.paragraph, time, transitionsEnabled);
};
/** Strictly determine the single active shot within this scene to avoid intra-scene residues. */
var findTemperaActiveShotIndex = (scene, time) => {
	let activeShotIndex = 0;
	for (let i = scene.shots.length - 1; i >= 0; i--) if (time >= scene.shots[i].shot.startTime) {
		activeShotIndex = i;
		break;
	}
	return activeShotIndex;
};
/**
* Which tuning fields change what a scene *is*, as opposed to how it is animated. Camera and
* glyph motion are read fresh every frame, and image placement is re-applied to the existing
* sprites, so neither needs the cached scenes thrown away. The image *set* does: a new id has
* no sprite yet.
*/
var requiresTemperaSceneRebuild = (previous, next) => previous.colorMode !== next.colorMode || previous.textureResolution !== next.textureResolution || previous.glyphSettleStretch !== next.glyphSettleStretch || previous.showBlocks !== next.showBlocks || previous.showDecor !== next.showDecor || previous.textInversion !== next.textInversion || previous.enableTransitions !== next.enableTransitions || previous.postProcessEnabled !== next.postProcessEnabled || previous.postProcessTextureCompression !== next.postProcessTextureCompression || previous.postProcessGrain !== next.postProcessGrain || previous.postProcessContrast !== next.postProcessContrast || previous.postProcessRgbShift !== next.postProcessRgbShift || previous.postProcessVignette !== next.postProcessVignette || previous.postProcessLensDistortion !== next.postProcessLensDistortion || previous.layerImageDepth !== next.layerImageDepth || previous.layerImageFrequency !== next.layerImageFrequency || previous.layerImages.length !== next.layerImages.length || previous.layerImages.some((image, index) => image.id !== next.layerImages[index]?.id || image.align !== next.layerImages[index]?.align || image.verticalAlign !== next.layerImages[index]?.verticalAlign);
//#endregion
//#region src/components/visualizer/tempera/createTemperaPixiRuntime.ts
/** How long 墨染奥行's camera and glyph depth take to ease in or out when the effect is switched. */
var DEPTH_EASE_SECONDS = .6;
/** How long the 景深 slider must rest before the scenes are rebuilt with the new baked blur. */
var DEPTH_BLUR_REBAKE_MS = 250;
/**
* 渲染器实际用的 resolution：`textureResolution` 是样式原来的像素密度（base），乘上分辨率倍数（#929）
* 后再吸附到纹理池档位。
*/
var resolveTemperaRenderResolution = (width, height, tuning, renderScale) => snapResolutionToTexturePool(width, height, resolveLyricPixelRatio(tuning.textureResolution, renderScale));
var TemperaPixiRuntime = class TemperaPixiRuntime {
	constructor(pixi, options, app) {
		this.pixi = pixi;
		this.options = options;
		this.app = app;
		this.sceneCache = new PixiSceneCache({
			count: () => this.options.program.paragraphs.length,
			build: (index) => {
				const scene = this.buildScene(this.liveSong, index);
				this.sceneContainer.addChild(scene.container);
				return scene;
			},
			destroy: (scene) => this.destroyScene(scene),
			detach: (scene) => this.sceneContainer.removeChild(scene.container)
		});
		this.activeParagraphIndex = -1;
		this.destroyed = false;
		this.resizeObserver = null;
		this.lastWidth = 0;
		this.lastHeight = 0;
		this.renderResolution = 1;
		this.depthOn = false;
		this.depthMix = 0;
		this.depthMixAt = null;
		this.depthBlurTimer = null;
		this.songSwap = new PixiSongSwap({
			stage: (song) => this.stageSong(song),
			commit: (song, staged) => this.commitSongContext(song, staged),
			discard: (staged) => this.discardStaged(staged)
		});
		this.renderFrame = () => {
			if (this.destroyed) return;
			const time = this.options.currentTime.get();
			this.songSwap.advance();
			this.updateDepthSwitch();
			if (this.options.program.paragraphs.length === 0) return;
			const paragraphIndex = findTemperaParagraphIndexAtTime(this.options.program, time);
			if (paragraphIndex !== this.activeParagraphIndex) {
				this.activeParagraphIndex = paragraphIndex;
				this.sceneCache.ensure(paragraphIndex);
				this.sceneCache.prune(paragraphIndex);
			} else if (!this.songSwap.active) {
				const next = paragraphIndex + 1;
				const previous = paragraphIndex - 1;
				if (this.sceneCache.hasRetired) this.sceneCache.drainRetired();
				else if (next < this.options.program.paragraphs.length && !this.sceneCache.has(next)) this.sceneCache.ensure(next);
				else if (previous >= 0 && !this.sceneCache.has(previous)) this.sceneCache.ensure(previous);
			}
			const width = this.lastWidth || Math.max(this.options.host.clientWidth, 320);
			const height = this.lastHeight || Math.max(this.options.host.clientHeight, 240);
			const finalParagraph = this.options.program.paragraphs.at(-1);
			const creditsFrame = resolveTemperaCreditsFrame(time, finalParagraph?.endTime ?? Number.POSITIVE_INFINITY);
			const hasCredits = this.creditsLayer.hasPoster;
			let wipeDrawn = false;
			const transitionsEnabled = this.options.tuning.enableTransitions && !this.options.staticMode;
			const outgoingTransition = this.options.program.paragraphs[paragraphIndex]?.transitionOut ?? null;
			/**
			* A translating transition needs something on the other side. Paragraph boundaries
			* often sit in a gap with no lyric at all, and the next scene used to be drawn only
			* once its own paragraph started - so the outgoing one slid away into the bare shell.
			* Pre-rolling the incoming scene through the same window gives the move a far side.
			*
			* `block-wipe` is excluded: its block already covers the swap, and its enter phase is
			* the *uncover*, which has to happen after the boundary, not before it.
			*/
			const preRoll = transitionsEnabled && outgoingTransition !== null && outgoingTransition.kind !== "block-wipe" && time >= outgoingTransition.startTime;
			this.sceneCache.forEach((scene, index) => {
				const isActive = index === paragraphIndex;
				const isIncoming = preRoll && index === paragraphIndex + 1;
				setPixiDisplayTreeVisibility(scene.container, isActive || isIncoming);
				scene.container.zIndex = index;
				if (!scene.container.visible) {
					scene.shots.forEach((shot) => {
						shot.container.visible = false;
					});
					scene.activeShotIndex = -1;
					return;
				}
				const paragraphTransitionFrame = resolveTemperaSceneTransitionFrame(this.options.program, scene, index, time, isIncoming, outgoingTransition, transitionsEnabled);
				const activeShotIndex = findTemperaActiveShotIndex(scene, time);
				const transitionFrame = paragraphTransitionFrame;
				scene.shots.forEach((shot, shotIndex) => {
					const isShotActive = shotIndex === activeShotIndex;
					const isHandingOff = shotIndex < activeShotIndex && resolveTemperaShotExit(shot, time) < 1;
					setPixiDisplayTreeVisibility(shot.container, isShotActive || isHandingOff);
					if (!shot.container.visible) return;
					updateTemperaShot(shot, time, width, height, this.options.tuning, this.options.theme, this.depthMix);
				});
				scene.activeShotIndex = activeShotIndex;
				const lyricAlpha = index === this.options.program.paragraphs.length - 1 && hasCredits ? creditsFrame.lyricAlpha : 1;
				scene.container.alpha = transitionFrame.alpha * lyricAlpha;
				scene.container.pivot.set(width / 2, height / 2);
				scene.container.position.set(width / 2 + transitionFrame.x * width, height / 2 + transitionFrame.y * height);
				scene.container.scale.set(transitionFrame.scale);
				scene.container.rotation = transitionFrame.rotation;
				setTemperaTransitionBlur(scene, transitionFrame.blur);
				if (transitionFrame.wipe > .001 && transitionFrame.wipe < 1.999) {
					this.overlay.drawWipe(transitionFrame.wipe, transitionFrame.wipeAngle, width, height, scene.palette.tone3);
					wipeDrawn = true;
				}
			});
			if (!wipeDrawn) this.overlay.drawWipe(0, 0, width, height, "#000000");
			this.updateInkFlash(time, width, height, paragraphIndex);
			this.creditsLayer.applyFrame(creditsFrame, hasCredits, time, finalParagraph?.endTime, width, height);
		};
	}
	static async create(options) {
		const pixi = await loadPixi();
		const contextOptions = {
			backgroundAlpha: 0,
			antialias: options.antialias,
			powerPreference: "high-performance",
			useBackBuffer: true
		};
		const context = await makePixiContext(pixi, contextOptions, options.signal);
		const app = new pixi.Application();
		const width = Math.max(options.host.clientWidth, 320);
		const height = Math.max(options.host.clientHeight, 240);
		const resolution = resolveTemperaRenderResolution(width, height, options.tuning, options.renderScale);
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
		const runtime = new TemperaPixiRuntime(pixi, options, app);
		runtime.renderResolution = resolution;
		runtime.depthOn = getBeatEffectStrength(BEAT_EFFECT_IDS.temperaInkFlash) > 0;
		runtime.depthMix = runtime.depthOn ? 1 : 0;
		runtime.sceneContainer = new pixi.Container();
		runtime.sceneContainer.sortableChildren = true;
		runtime.creditsLayer = new TemperaCreditsLayer(pixi);
		runtime.overlay = new TemperaOverlay(pixi);
		runtime.inkFlash = new TemperaInkFlash(pixi);
		app.stage.addChild(runtime.sceneContainer, runtime.creditsLayer.container, runtime.inkFlash.container, runtime.overlay.container);
		runtime.imageTextures = new TemperaImageTextures(pixi);
		await runtime.imageTextures.load(options.imageBlobs, () => runtime.destroyed);
		if (options.signal?.aborted) {
			runtime.destroy();
			throw new DOMException("Tempera runtime creation was cancelled", "AbortError");
		}
		await runtime.install();
		if (options.signal?.aborted) {
			runtime.destroy();
			throw new DOMException("Tempera runtime creation was cancelled", "AbortError");
		}
		return runtime;
	}
	/**
	* The first frame, in steps the page runs between: the first scene is built in a task of its own,
	* its shader programs are linked while the page goes on (linkPixiPrograms), and only then does the
	* canvas go on the page, drawn. Returns early when the creation is cancelled meanwhile.
	*/
	async install() {
		await new Promise((resolve) => {
			window.setTimeout(resolve);
		});
		if (this.options.signal?.aborted) return;
		this.resizeToHost();
		this.renderFrame();
		await linkPixiPrograms(this.pixi, this.app.renderer, this.app.stage, "Tempera", this.options.signal);
		if (this.options.signal?.aborted) return;
		this.options.host.appendChild(this.app.canvas);
		this.app.canvas.style.cssText = "width:100%;height:100%;display:block";
		this.app.ticker.add(this.renderFrame);
		this.resizeObserver = new ResizeObserver(() => {
			if (this.destroyed || !this.resizeToHost()) return;
			if (this.options.paused) this.renderOnce();
		});
		this.resizeObserver.observe(this.options.host);
		this.app.renderer.render(this.app.stage);
		if (!this.options.paused) this.app.start();
	}
	/**
	* The resolution to render this viewport at. Falls back to the host's own size so it is
	* still right if a tuning change arrives before the first resize pass has run.
	*/
	resolveRenderResolution(tuning) {
		return resolveTemperaRenderResolution(this.lastWidth || Math.max(this.options.host.clientWidth, 320), this.lastHeight || Math.max(this.options.host.clientHeight, 240), tuning, this.options.renderScale);
	}
	resizeToHost() {
		if (this.destroyed) return false;
		const width = Math.max(this.options.host.clientWidth, 320);
		const height = Math.max(this.options.host.clientHeight, 240);
		if (width === this.lastWidth && height === this.lastHeight) return false;
		this.lastWidth = width;
		this.lastHeight = height;
		this.renderResolution = this.resolveRenderResolution(this.options.tuning);
		this.app.renderer.resize(width, height, this.renderResolution);
		this.songSwap.dropStaged();
		this.clearScenes();
		this.drawCredits(width, height);
		this.drawOverlay(width, height);
		return true;
	}
	/** The incoming or live song's poster, against the metadata and tuning in force right now. */
	buildCreditsView(song, scenePalette, width, height) {
		return this.creditsLayer.build({
			theme: song.theme,
			coverColors: song.coverColors,
			tuning: this.options.tuning,
			metadata: {
				title: this.options.songTitle,
				artist: this.options.songArtist,
				album: this.options.songAlbum
			},
			lyricsFontScale: this.options.lyricsFontScale
		}, scenePalette, width, height);
	}
	drawCredits(width, height) {
		this.creditsLayer.adopt(this.buildCreditsView(this.liveSong, this.sceneCache.get(Math.max(0, this.activeParagraphIndex))?.palette, width, height), width, height);
	}
	setSongMetadata(metadata) {
		if (this.destroyed) return;
		if (!(this.options.songTitle !== metadata.title || this.options.songArtist !== metadata.artist || this.options.songAlbum !== metadata.album)) return;
		this.options.songTitle = metadata.title;
		this.options.songArtist = metadata.artist;
		this.options.songAlbum = metadata.album;
		const swap = this.songSwap;
		if (swap.active) {
			const pending = swap.song;
			const staged = swap.staged;
			if (pending && staged && this.lastWidth > 0 && this.lastHeight > 0) {
				const stale = staged.credits;
				staged.credits = this.buildCreditsView(pending, staged.scene.palette, this.lastWidth, this.lastHeight);
				if (stale) this.creditsLayer.destroyView(stale);
			}
			return;
		}
		if (this.lastWidth > 0 && this.lastHeight > 0) {
			this.drawCredits(this.lastWidth, this.lastHeight);
			if (this.options.paused) this.renderOnce();
		}
	}
	drawOverlay(width, height) {
		this.overlay.draw(width, height, this.options.tuning, this.options.theme);
	}
	clearScenes() {
		this.sceneCache.clear();
		this.activeParagraphIndex = -1;
	}
	/**
	* Takes the cache off screen without paying for its teardown yet. Used only by the song
	* handover: freeing every glyph's Text on the frame the swap lands is precisely the stall
	* the block was drawn to hide.
	*/
	retireScenes() {
		this.sceneCache.retireAll();
		this.activeParagraphIndex = -1;
	}
	destroyScene(scene) {
		this.sceneContainer.removeChild(scene.container);
		unloadPixiDisplayTree(scene.container);
		scene.container.filters = null;
		scene.shots.forEach((shot) => {
			shot.textLayer.filters = null;
		});
		scene.postProcessFilters.forEach((filter) => filter.destroy());
		scene.bakedTextures.forEach((texture) => texture.destroy(true));
		scene.bakedTextures.clear();
		destroyTemperaGradientFills(this.pixi, scene.container);
		destroyPixiDisplayTree(scene.container);
	}
	/**
	* Builds one paragraph scene. This is the expensive call in the whole runtime: it runs the
	* layout fit loop over every grapheme and then creates a `pixi.Text` per glyph, plus its
	* shadow and echo copies. Nothing here should ever run more than once per frame.
	*/
	buildScene(song, index) {
		return buildTemperaScene(this.pixi, {
			programSeed: song.program.seed,
			host: this.options.host,
			theme: song.theme,
			tuning: this.options.tuning,
			renderResolution: this.renderResolution,
			lyricsFontScale: this.options.lyricsFontScale,
			staticMode: this.options.staticMode,
			coverColors: song.coverColors,
			imageTextures: this.imageTextures.textures,
			renderer: this.depthOn ? this.app.renderer : null
		}, song.program.paragraphs[index]);
	}
	/** The live song as a context, for building scenes against what is currently on screen. */
	get liveSong() {
		return {
			seed: this.options.songSeed,
			program: this.options.program,
			theme: this.options.theme,
			coverColors: this.options.coverColors ?? []
		};
	}
	/**
	* Follows the 墨染奥行 switch. The scenes on hand were built with or without the depth blur, so a
	* change rebuilds them (once, on the frame it lands; not mid song handover); the camera and glyph
	* depth ease in and out over DEPTH_EASE_SECONDS instead of jumping.
	*/
	updateDepthSwitch() {
		const on = getBeatEffectStrength(BEAT_EFFECT_IDS.temperaInkFlash) > 0;
		if (on !== this.depthOn && !this.songSwap.active) {
			this.depthOn = on;
			this.clearScenes();
		}
		const now = performance.now();
		const dt = this.depthMixAt === null ? 0 : Math.min(.1, (now - this.depthMixAt) / 1e3);
		this.depthMixAt = now;
		const step = dt / DEPTH_EASE_SECONDS;
		this.depthMix = this.depthOn ? Math.min(1, this.depthMix + step) : Math.max(0, this.depthMix - step);
	}
	/**
	* 墨染奥行's ink reads the drum hits off the beat clock's heard track, as 时计 does: nothing until the
	* playing track's hits are in, and nothing past where a track still separating has them.
	*/
	updateInkFlash(time, width, height, paragraphIndex) {
		this.inkFlashSupported ??= typeof WebGL2RenderingContext !== "undefined" && this.app.renderer.gl instanceof WebGL2RenderingContext;
		const strength = this.options.staticMode || !this.inkFlashSupported ? 0 : getBeatEffectStrength(BEAT_EFFECT_IDS.temperaInkFlash);
		const heard = getBeatFxHeard();
		const known = strength > 0 ? getDrumHits(heard.key) : null;
		const hitTime = heard.time ?? time;
		const hits = known && (known.until === void 0 || hitTime < known.until) ? known : null;
		if (!hits) {
			this.inkFlash.update({
				time: hitTime,
				width,
				height,
				strength,
				hits: null,
				paragraphIndex,
				inkColor: ""
			});
			return;
		}
		const inkColor = this.sceneCache.get(paragraphIndex)?.palette.accent ?? this.options.theme.accentColor;
		this.inkFlash.update({
			time: hitTime,
			width,
			height,
			strength,
			hits,
			paragraphIndex,
			inkColor
		});
	}
	renderOnce() {
		if (this.destroyed || !this.app.canvas.isConnected) return;
		this.renderFrame();
		if (this.destroyed) return;
		this.app.renderer.render(this.app.stage);
	}
	/**
	* Hands the renderer a new track without rebuilding it. The argument is exactly the one that
	* `setTuning` makes for tuning changes: a rebuild re-initialises WebGL, re-decodes every
	* placed image and re-measures every line, and it does it with the canvas out of the DOM, so
	* the frame goes empty for the whole async build. Here only the scene layer changes, under
	* the block wipe that already exists for paragraph cuts.
	*
	* Resolves when the block has swept back off.
	*/
	swapSong(next, signal) {
		if (this.destroyed) return Promise.resolve();
		if (next.seed === this.options.songSeed || this.songSwap.active || this.lastWidth === 0 || this.options.program.paragraphs.length === 0 || this.options.paused || signal?.aborted) {
			this.commitSongContext(next);
			if (this.options.paused) this.renderOnce();
			return Promise.resolve();
		}
		return this.songSwap.begin(next, signal);
	}
	/** The cut itself. Mirrors `setTuning`'s rebuild branch, minus the synchronous teardown. */
	commitSongContext(next, staged) {
		this.options.songSeed = next.seed;
		this.options.program = next.program;
		this.options.theme = next.theme;
		this.options.coverColors = next.coverColors;
		if (staged) this.retireScenes();
		else this.clearScenes();
		if (staged) {
			staged.scene.container.visible = true;
			this.sceneContainer.addChild(staged.scene.container);
			this.sceneCache.adopt(staged.index, staged.scene);
			this.activeParagraphIndex = staged.index;
		}
		if (this.lastWidth > 0 && this.lastHeight > 0) {
			this.drawOverlay(this.lastWidth, this.lastHeight);
			if (staged) this.creditsLayer.adopt(staged.credits, this.lastWidth, this.lastHeight);
			else this.drawCredits(this.lastWidth, this.lastHeight);
		}
	}
	/** Frees a staged scene and poster that will never be adopted. */
	discardStaged(staged) {
		this.destroyScene(staged.scene);
		if (staged.credits) this.creditsLayer.destroyView(staged.credits);
	}
	/**
	* Builds the incoming scene and poster off screen. This is the expensive half of a track
	* change - the layout fit loop over every grapheme, a `pixi.Text` per glyph, and the poster's
	* own filters and discs - and it is spent here so the frame that cuts does none of it.
	*/
	stageSong(song) {
		const index = findTemperaParagraphIndexAtTime(song.program, this.options.currentTime.get());
		if (index < 0 || index >= song.program.paragraphs.length) return null;
		const scene = this.buildScene(song, index);
		scene.container.visible = false;
		this.sceneContainer.addChild(scene.container);
		return {
			scene,
			index,
			credits: this.buildCreditsView(song, scene.palette, this.lastWidth, this.lastHeight)
		};
	}
	/**
	* Applies a tuning change in place. Rebuilding the renderer for one is ruinous: sliders
	* fire continuously while dragged, and a rebuild re-initialises WebGL, re-decodes every
	* placed image and re-measures every line. Only settings that change what a scene *is*
	* drop the cached scenes; the rest are read live or re-applied to the sprites.
	*/
	setTuning(tuning) {
		if (this.destroyed) return;
		const previous = this.options.tuning;
		if (previous === tuning) return;
		this.options.tuning = tuning;
		const resolution = this.resolveRenderResolution(tuning);
		if (resolution !== this.renderResolution) {
			this.renderResolution = resolution;
			this.app.renderer.resolution = resolution;
		}
		if (requiresTemperaSceneRebuild(previous, tuning)) this.rebuildScenes();
		else {
			this.sceneCache.forEach((scene) => {
				scene.shots.forEach((shot) => shot.images.applyPool(tuning.layerImages));
			});
			if (previous.depthOfField !== tuning.depthOfField && this.depthOn) this.scheduleDepthBlurRebake();
			if (previous.showCornerMarks !== tuning.showCornerMarks && this.lastWidth > 0 && this.lastHeight > 0) this.drawOverlay(this.lastWidth, this.lastHeight);
		}
		if (this.options.paused) this.renderOnce();
	}
	/**
	* 换分辨率倍数（#929）：和 textureResolution 一样就地改渲染器的 resolution，不重建 WebGL 上下文、
	* 不重新解码图片；场景上的定分辨率滤镜都由 renderResolution 推出，所以吸附后的值变了就重建场景。
	*/
	setRenderScale(renderScale) {
		if (this.destroyed || this.options.renderScale === renderScale) return;
		this.options.renderScale = renderScale;
		const resolution = this.resolveRenderResolution(this.options.tuning);
		if (resolution === this.renderResolution) return;
		this.renderResolution = resolution;
		this.app.renderer.resolution = resolution;
		this.rebuildScenes();
		if (this.options.paused) this.renderOnce();
	}
	/** Drops every cached scene (they are rebuilt as playback reaches them) and redraws the overlay and poster. */
	rebuildScenes() {
		this.cancelDepthBlurRebake();
		this.songSwap.dropStaged();
		this.clearScenes();
		if (this.lastWidth > 0 && this.lastHeight > 0) {
			this.drawOverlay(this.lastWidth, this.lastHeight);
			this.drawCredits(this.lastWidth, this.lastHeight);
		}
	}
	/**
	* The depth blur is baked when a scene is built, so a 景深 change needs a rebuild; it waits until
	* the slider has rested, since rebuilding on every pointermove re-lays every line.
	*/
	scheduleDepthBlurRebake() {
		this.cancelDepthBlurRebake();
		this.depthBlurTimer = setTimeout(() => {
			this.depthBlurTimer = null;
			if (this.destroyed) return;
			if (this.songSwap.active) {
				this.scheduleDepthBlurRebake();
				return;
			}
			this.songSwap.dropStaged();
			this.clearScenes();
			if (this.options.paused) this.renderOnce();
		}, DEPTH_BLUR_REBAKE_MS);
	}
	cancelDepthBlurRebake() {
		if (this.depthBlurTimer === null) return;
		clearTimeout(this.depthBlurTimer);
		this.depthBlurTimer = null;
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
		this.cancelDepthBlurRebake();
		this.songSwap.settle(false);
		this.resizeObserver?.disconnect();
		this.resizeObserver = null;
		this.app.stop();
		this.app.ticker.remove(this.renderFrame);
		this.sceneCache.destroyAll();
		this.creditsLayer.dispose();
		this.overlay.release();
		this.inkFlash.destroy();
		this.imageTextures.destroy();
		this.app.destroy({ removeView: true }, {
			children: true,
			texture: true
		});
	}
};
//#endregion
export { TemperaPixiRuntime };
