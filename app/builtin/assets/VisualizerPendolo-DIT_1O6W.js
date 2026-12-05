import { r as __toESM } from "./rolldown-runtime-DC62tzP2.js";
import { t as require_react } from "./react-DGJh82ui.js";
import { Mt as require_jsx_runtime, U as motion } from "./urlBackground-DWGA5EF_.js";
import { t as Star } from "./star-BxZb1ogz.js";
import { n as mixColors, r as parseColorChannels, t as colorWithAlpha } from "./colorMix-18bH04yK.js";
import { b as DEFAULT_PENDOLO_TUNING } from "./visualizerModes-4mwLQU-i.js";
import { r as getDrumHits } from "./drumHits-c3jXkrFr.js";
import { l as resolveLyricAntialias, u as resolveLyricPixelRatio } from "./lyricRenderQuality-DBrYt9RT.js";
import { l as smartBeatActive, n as BEAT_EFFECT_IDS } from "./beatEffects-C9kXXtqz.js";
import { r as splitLyricGraphemes, t as buildLineGraphemeTimeline } from "./graphemeTiming-IA4FA-oV.js";
import { i as prepareWithSegments, n as layoutWithLines } from "./layout-XOiwsFxG.js";
import { i as resolveSubtitleContentMode, n as resolveLyricSubtitleTracks } from "./alternateText-DGBAkOyw.js";
import { n as SECONDARY_TRACK_OPACITY, r as SECONDARY_TRACK_SIZE_FACTOR, t as SECONDARY_TRACK_GAP_EM } from "./subtitleTrackStyle-g20IPkUQ.js";
import { $ as resolveLucideIcon, Bn as getBeatFxHeard, Ct as buildPendoloTiltProjection, D as resolveTokenColorMap, E as prepareWordColorMatchers, Et as resolvePendoloSpaceCssTransform, F as resolveThemeFontStack, Gn as getBeatFxTrackScale, Gr as useSpring, Hn as getBeatFxLastBeat, I as resolveThemeFontWeight, In as getBeatEffectStrength, Kr as useTransform, L as resolveThemeTranslationFontStack, Ln as getBeatFxBeatPeriod, St as buildPendoloLayerProjection, T as buildWordColorRangesFromMatchers, Tt as resolvePendoloPlaneCssTransform, Un as getBeatFxLastDownbeat, Vn as getBeatFxIntensities, X as useLucideIcons, Xn as resolveBeatFxAccentGain, Yn as BEAT_FX_WEAK_BEAT_FLOOR, bt as buildPendoloDialProjection, g as measureMonetGraphemeOffsets, it as useVisualizerSettingsStore, qr as useMotionValue, wt as invertPendoloProjectionMatrix, xt as buildPendoloHubViewProjection, zn as getBeatFxFiredCounts } from "./stage-BQwVm3pe.js";
import { t as VisualizerShell } from "./VisualizerShell-DnxgBb7T.js";
import { t as useLyricRenderQuality } from "./useLyricRenderQuality-BTAps2mZ.js";
//#region src/components/visualizer/pendolo/pendoloClockworkScene.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
/** Builds theme-tinted stroke/fill colors for the current decor intensity. */
var buildPendoloClockworkPalette = (primaryTextColor, accentTextColor, showGearDecor) => {
	const m = showGearDecor === "full" ? 1 : .6;
	return {
		decorOpacityMultiplier: m,
		primaryAlpha10: colorWithAlpha(primaryTextColor, .1 * m),
		primaryAlpha15: colorWithAlpha(primaryTextColor, .15 * m),
		accentAlpha35: colorWithAlpha(accentTextColor, .35 * m),
		gearPrimaryAlpha: colorWithAlpha(primaryTextColor, .42 * m),
		gearPrimarySubtleAlpha: colorWithAlpha(primaryTextColor, .32 * m),
		gearAccentAlpha: colorWithAlpha(accentTextColor, .58 * m),
		gearAccentStrongAlpha: colorWithAlpha(accentTextColor, .72 * m),
		planetGearAlpha: colorWithAlpha(primaryTextColor, .24 * m),
		jewelFillColor: colorWithAlpha(accentTextColor, .28 * m),
		jewelStrokeColor: colorWithAlpha(accentTextColor, .65 * m),
		mainGearFill: colorWithAlpha(accentTextColor, .08 * m),
		balanceGearFill: colorWithAlpha(accentTextColor, .1 * m),
		secondGearFill: colorWithAlpha(accentTextColor, .06 * m),
		bevelRing: colorWithAlpha(primaryTextColor, .18 * m),
		rivetStroke: colorWithAlpha(primaryTextColor, .25 * m),
		guillocheAlt: colorWithAlpha(primaryTextColor, .07 * m),
		genevaAlt: colorWithAlpha(primaryTextColor, .06 * m),
		idlerStroke: colorWithAlpha(primaryTextColor, .28 * m),
		idlerInner: colorWithAlpha(primaryTextColor, .18 * m)
	};
};
/** Shared layout anchors used by both Canvas2D and WebGL paths. */
var resolvePendoloClockworkAnchors = (layout) => {
	const { centerX, centerY, baseRadius, lyricRingRadius } = layout;
	const balanceCx = centerX + baseRadius * .2;
	const balanceCy = centerY - baseRadius * .75;
	const balanceR = baseRadius * .28;
	const transCx = centerX + baseRadius * .32;
	const transCy = centerY + baseRadius * .78;
	const transR = baseRadius * .34;
	const secondGearCx = centerX + baseRadius * .68;
	const secondGearCy = centerY + baseRadius * .76;
	return {
		balanceCx,
		balanceCy,
		balanceR,
		transCx,
		transCy,
		transR,
		secondGearCx,
		secondGearCy,
		secondGearR: baseRadius * .16,
		idlerCx: (transCx + secondGearCx) * .5 + baseRadius * .04,
		idlerCy: (transCy + secondGearCy) * .5 - baseRadius * .02,
		idlerR: baseRadius * .08,
		focalAxisEndRadius: Math.min(lyricRingRadius - Math.max(14, baseRadius * .025)),
		orbitR: baseRadius * .52,
		planetR: baseRadius * .16,
		coverRadius: baseRadius * .88,
		gradientR: baseRadius * 1.65
	};
};
/** Resolves the furthest clockwork pixel from the wheel centre in CSS pixels. */
var resolveClockworkReach = (baseRadius, hasCenterGradient) => baseRadius * (hasCenterGradient ? 1.65 : 1.4) + 16;
/** Bounds the canvas to the clockwork instead of allocating transparent pixels for the viewport. */
var resolvePendoloClockworkBox = (centerX, centerY, baseRadius, lyricRingRadius, viewportWidth, viewportHeight, hasCenterGradient, mirrored = false, tilted = false) => {
	if (tilted) return {
		left: 0,
		top: 0,
		width: Math.max(0, viewportWidth),
		height: Math.max(0, viewportHeight)
	};
	const reach = resolveClockworkReach(baseRadius, hasCenterGradient);
	const sideReach = Math.max(reach, lyricRingRadius + 16);
	const left = Math.max(0, Math.floor(centerX - (mirrored ? sideReach : reach)));
	const top = Math.max(0, Math.floor(centerY - reach));
	const right = Math.min(viewportWidth, Math.ceil(centerX + (mirrored ? reach : sideReach)));
	const bottom = Math.min(viewportHeight, Math.ceil(centerY + reach));
	return {
		left,
		top,
		width: Math.max(0, right - left),
		height: Math.max(0, bottom - top)
	};
};
//#endregion
//#region src/components/visualizer/pendolo/pendoloClockworkDraw2d.ts
/** Draws wireframe gear with N trapezoidal gear teeth. */
function drawGearTeeth(ctx, cx, cy, radius, teethCount, toothDepth, rotationRad, strokeColor, lineWidth, fillColor) {
	ctx.save();
	ctx.translate(cx, cy);
	ctx.rotate(rotationRad);
	const innerR = radius - toothDepth;
	const outerR = radius;
	const anglePerTooth = Math.PI * 2 / teethCount;
	ctx.beginPath();
	for (let i = 0; i < teethCount; i++) {
		const baseAngle = i * anglePerTooth;
		const a0 = baseAngle - anglePerTooth * .22;
		const a1 = baseAngle - anglePerTooth * .12;
		const a2 = baseAngle + anglePerTooth * .12;
		const a3 = baseAngle + anglePerTooth * .22;
		const x0 = innerR * Math.cos(a0);
		const y0 = innerR * Math.sin(a0);
		const x1 = outerR * Math.cos(a1);
		const y1 = outerR * Math.sin(a1);
		const x2 = outerR * Math.cos(a2);
		const y2 = outerR * Math.sin(a2);
		const x3 = innerR * Math.cos(a3);
		const y3 = innerR * Math.sin(a3);
		if (i === 0) ctx.moveTo(x0, y0);
		else ctx.lineTo(x0, y0);
		ctx.lineTo(x1, y1);
		ctx.lineTo(x2, y2);
		ctx.lineTo(x3, y3);
	}
	ctx.closePath();
	if (fillColor) {
		ctx.fillStyle = fillColor;
		ctx.fill();
	}
	ctx.strokeStyle = strokeColor;
	ctx.lineWidth = lineWidth;
	ctx.stroke();
	ctx.restore();
}
/** Draws a spoked wheel with circular weight reduction windows. */
function drawSpokedWheel(ctx, cx, cy, hubR, rimR, spokeCount, rotationRad, strokeColor, lineWidth) {
	ctx.save();
	ctx.translate(cx, cy);
	ctx.rotate(rotationRad);
	ctx.strokeStyle = strokeColor;
	ctx.lineWidth = lineWidth;
	ctx.beginPath();
	ctx.arc(0, 0, hubR, 0, Math.PI * 2);
	ctx.stroke();
	ctx.beginPath();
	ctx.arc(0, 0, rimR, 0, Math.PI * 2);
	ctx.stroke();
	const angleStep = Math.PI * 2 / spokeCount;
	for (let i = 0; i < spokeCount; i++) {
		const a = i * angleStep;
		ctx.beginPath();
		ctx.moveTo(hubR * Math.cos(a), hubR * Math.sin(a));
		ctx.lineTo(rimR * Math.cos(a), rimR * Math.sin(a));
		ctx.stroke();
	}
	const midR = (hubR + rimR) * .5;
	const holeR = (rimR - hubR) * .22;
	for (let i = 0; i < spokeCount; i++) {
		const a = i * angleStep + angleStep * .5;
		ctx.beginPath();
		ctx.arc(midR * Math.cos(a), midR * Math.sin(a), holeR, 0, Math.PI * 2);
		ctx.stroke();
	}
	ctx.restore();
}
/** Draws wireframe spiral hairspring (游丝). */
function drawHairspring(ctx, cx, cy, startR, endR, coils, oscillationRad, strokeColor, lineWidth) {
	ctx.save();
	ctx.translate(cx, cy);
	ctx.rotate(oscillationRad);
	ctx.strokeStyle = strokeColor;
	ctx.lineWidth = lineWidth;
	const totalAngle = coils * Math.PI * 2;
	const steps = coils * 60;
	ctx.beginPath();
	for (let i = 0; i <= steps; i++) {
		const t = i / steps;
		const angle = t * totalAngle;
		const r = startR + (endR - startR) * Math.pow(t, .9);
		const x = r * Math.cos(angle);
		const y = r * Math.sin(angle);
		if (i === 0) ctx.moveTo(x, y);
		else ctx.lineTo(x, y);
	}
	ctx.stroke();
	ctx.restore();
}
function drawJewel(ctx, cx, cy, outerR, innerR, strokeOuter, strokeInner, outerWidth, innerWidth) {
	ctx.strokeStyle = strokeOuter;
	ctx.lineWidth = outerWidth;
	ctx.beginPath();
	ctx.arc(cx, cy, outerR, 0, Math.PI * 2);
	ctx.stroke();
	ctx.strokeStyle = strokeInner;
	ctx.lineWidth = innerWidth;
	ctx.beginPath();
	ctx.arc(cx, cy, innerR, 0, Math.PI * 2);
	ctx.stroke();
}
/** Renders one clockwork frame with Canvas2D (fallback when WebGL2 is unavailable). */
var drawPendoloClockwork2d = (ctx, input) => {
	const { centerX, centerY, baseRadius, escapementAngle, phase, bassOscillation, secondGearAngle, transBeatAngle = 0, primaryTextColor, accentTextColor, backgroundColor, showGearDecor, showCenterGradient, showCover, coverImage } = input;
	const anchors = resolvePendoloClockworkAnchors(input);
	if (showCenterGradient) {
		const bgCol = backgroundColor || "#000000";
		const grad = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, anchors.gradientR);
		grad.addColorStop(0, colorWithAlpha(bgCol, .72));
		grad.addColorStop(.35, colorWithAlpha(bgCol, .52));
		grad.addColorStop(.7, colorWithAlpha(bgCol, .2));
		grad.addColorStop(1, colorWithAlpha(bgCol, 0));
		ctx.fillStyle = grad;
		ctx.beginPath();
		ctx.arc(centerX, centerY, anchors.gradientR, 0, Math.PI * 2);
		ctx.fill();
	}
	if (showCover && coverImage) {
		const coverRadius = anchors.coverRadius;
		ctx.save();
		ctx.beginPath();
		ctx.arc(centerX, centerY, coverRadius, 0, Math.PI * 2);
		ctx.clip();
		ctx.globalAlpha = .42 * (showGearDecor === "full" ? 1 : .6);
		const size = coverRadius * 2;
		if (input.mirrored) {
			ctx.translate(centerX, 0);
			ctx.scale(-1, 1);
			ctx.translate(-centerX, 0);
		}
		ctx.drawImage(coverImage, centerX - coverRadius, centerY - coverRadius, size, size);
		ctx.restore();
	}
	if (showGearDecor === "none") return;
	const palette = buildPendoloClockworkPalette(primaryTextColor, accentTextColor, showGearDecor);
	const m = palette.decorOpacityMultiplier;
	ctx.strokeStyle = palette.primaryAlpha15;
	ctx.lineWidth = 1;
	[
		baseRadius * .3,
		baseRadius * .6,
		baseRadius * .85,
		baseRadius * 1.15,
		baseRadius * 1.4
	].forEach((r) => {
		ctx.beginPath();
		ctx.arc(centerX, centerY, r, 0, Math.PI * 2);
		ctx.stroke();
	});
	const tickCount = 60;
	const outerTickR = baseRadius * 1.15;
	for (let i = 0; i < tickCount; i++) {
		const angle = i * Math.PI * 2 / tickCount + escapementAngle * .2;
		const isMajor = i % 5 === 0;
		const tickLen = isMajor ? 12 : 6;
		ctx.strokeStyle = isMajor ? palette.accentAlpha35 : palette.primaryAlpha15;
		ctx.lineWidth = isMajor ? 1.5 : 1;
		ctx.beginPath();
		ctx.moveTo(centerX + outerTickR * Math.cos(angle), centerY + outerTickR * Math.sin(angle));
		ctx.lineTo(centerX + (outerTickR + tickLen) * Math.cos(angle), centerY + (outerTickR + tickLen) * Math.sin(angle));
		ctx.stroke();
	}
	drawGearTeeth(ctx, centerX, centerY, baseRadius + 8, 36, 10, escapementAngle, palette.gearAccentAlpha, 2.2, palette.mainGearFill);
	drawSpokedWheel(ctx, centerX, centerY, baseRadius * .2, baseRadius * .85, 6, escapementAngle, palette.gearPrimaryAlpha, 1.8);
	ctx.strokeStyle = palette.bevelRing;
	ctx.lineWidth = .8;
	ctx.beginPath();
	ctx.arc(centerX, centerY, baseRadius * .88, 0, Math.PI * 2);
	ctx.stroke();
	ctx.beginPath();
	ctx.arc(centerX, centerY, baseRadius * .92, 0, Math.PI * 2);
	ctx.stroke();
	ctx.save();
	ctx.translate(centerX, centerY);
	ctx.rotate(escapementAngle);
	const guillocheInnerR = baseRadius * .62;
	const guillocheOuterR = baseRadius * .83;
	for (let i = 0; i < 48; i++) {
		const a = i * Math.PI * 2 / 48;
		const innerOffset = i % 2 === 0 ? guillocheInnerR : guillocheInnerR + (guillocheOuterR - guillocheInnerR) * .3;
		ctx.strokeStyle = i % 2 === 0 ? palette.primaryAlpha10 : palette.guillocheAlt;
		ctx.lineWidth = .7;
		ctx.beginPath();
		ctx.moveTo(innerOffset * Math.cos(a), innerOffset * Math.sin(a));
		ctx.lineTo(guillocheOuterR * Math.cos(a), guillocheOuterR * Math.sin(a));
		ctx.stroke();
	}
	ctx.restore();
	const rivetR = baseRadius * .96;
	for (let i = 0; i < 12; i++) {
		const a = i * Math.PI * 2 / 12 + escapementAngle;
		ctx.strokeStyle = palette.rivetStroke;
		ctx.lineWidth = .8;
		ctx.beginPath();
		ctx.arc(centerX + rivetR * Math.cos(a), centerY + rivetR * Math.sin(a), 2.2, 0, Math.PI * 2);
		ctx.stroke();
	}
	drawGearTeeth(ctx, centerX, centerY, baseRadius * .22, 12, 6, -escapementAngle * 2.5, palette.gearAccentStrongAlpha, 2.1);
	drawJewel(ctx, centerX, centerY, 4.5, 2.5, palette.jewelStrokeColor, palette.jewelFillColor, 1.2, .8);
	const orbitAngleBase = escapementAngle * .4;
	for (let planetIdx = 0; planetIdx < 3; planetIdx++) {
		const planetAngle = orbitAngleBase + planetIdx * Math.PI * 2 / 3;
		const px = centerX + anchors.orbitR * Math.cos(planetAngle);
		const py = centerY + anchors.orbitR * Math.sin(planetAngle);
		drawGearTeeth(ctx, px, py, anchors.planetR, 14, 5, -escapementAngle * 3 + planetIdx * .5, palette.planetGearAlpha, 1.7);
		drawJewel(ctx, px, py, 3.5, 1.8, palette.jewelStrokeColor, palette.jewelFillColor, 1, .7);
	}
	const balanceGearAngle = phase * .1;
	drawGearTeeth(ctx, anchors.balanceCx, anchors.balanceCy, anchors.balanceR, 20, 7, balanceGearAngle, palette.gearAccentStrongAlpha, 2.1, palette.balanceGearFill);
	ctx.strokeStyle = palette.gearPrimarySubtleAlpha;
	ctx.lineWidth = 1.8;
	ctx.beginPath();
	ctx.arc(anchors.balanceCx, anchors.balanceCy, anchors.balanceR * .52, 0, Math.PI * 2);
	ctx.stroke();
	drawHairspring(ctx, anchors.balanceCx, anchors.balanceCy, anchors.balanceR * .56, anchors.balanceR * .88, 3.5, bassOscillation * .6 + balanceGearAngle * .3, colorWithAlpha(accentTextColor, .3 * m), .8);
	drawJewel(ctx, anchors.balanceCx, anchors.balanceCy, 3.5, 1.8, palette.jewelStrokeColor, palette.jewelFillColor, 1, .7);
	const transAngle = -escapementAngle * 1.4 + transBeatAngle;
	drawGearTeeth(ctx, anchors.transCx, anchors.transCy, anchors.transR, 24, 7, transAngle, palette.gearPrimaryAlpha, 1.8);
	drawSpokedWheel(ctx, anchors.transCx, anchors.transCy, anchors.transR * .25, anchors.transR * .85, 5, transAngle, palette.gearPrimarySubtleAlpha, 1.5);
	ctx.save();
	ctx.translate(anchors.transCx, anchors.transCy);
	ctx.rotate(transAngle);
	ctx.beginPath();
	ctx.arc(0, 0, anchors.transR * .8, 0, Math.PI * 2);
	ctx.clip();
	const genevaSpan = anchors.transR * 1.6;
	const genevaStep = genevaSpan / 10;
	for (let i = 1; i <= 9; i++) {
		const yOff = -genevaSpan * .5 + i * genevaStep;
		ctx.strokeStyle = i % 2 === 0 ? palette.primaryAlpha10 : palette.genevaAlt;
		ctx.lineWidth = .7;
		ctx.beginPath();
		ctx.moveTo(-anchors.transR, yOff);
		ctx.lineTo(anchors.transR, yOff);
		ctx.stroke();
	}
	ctx.restore();
	drawJewel(ctx, anchors.transCx, anchors.transCy, 3.5, 1.8, palette.jewelStrokeColor, palette.jewelFillColor, 1, .7);
	drawGearTeeth(ctx, anchors.secondGearCx, anchors.secondGearCy, anchors.secondGearR, 15, 5, secondGearAngle, palette.gearAccentAlpha, 1.8, palette.secondGearFill);
	drawSpokedWheel(ctx, anchors.secondGearCx, anchors.secondGearCy, anchors.secondGearR * .28, anchors.secondGearR * .76, 4, -secondGearAngle, palette.gearPrimarySubtleAlpha, 1.3);
	drawJewel(ctx, anchors.secondGearCx, anchors.secondGearCy, 2.8, 1.5, palette.jewelStrokeColor, palette.jewelFillColor, .8, .6);
	drawGearTeeth(ctx, anchors.idlerCx, anchors.idlerCy, anchors.idlerR, 10, 3.5, escapementAngle * 2.2, palette.idlerStroke, 1.3);
	ctx.strokeStyle = palette.idlerInner;
	ctx.lineWidth = .8;
	ctx.beginPath();
	ctx.arc(anchors.idlerCx, anchors.idlerCy, anchors.idlerR * .45, 0, Math.PI * 2);
	ctx.stroke();
	drawJewel(ctx, anchors.idlerCx, anchors.idlerCy, 2.2, 1.2, palette.jewelStrokeColor, palette.jewelFillColor, .7, .5);
	ctx.strokeStyle = palette.gearAccentStrongAlpha;
	ctx.lineWidth = 2;
	ctx.beginPath();
	ctx.moveTo(centerX + baseRadius * .8, centerY);
	ctx.lineTo(centerX + anchors.focalAxisEndRadius, centerY);
	ctx.stroke();
	const arrowX = centerX + anchors.focalAxisEndRadius;
	ctx.fillStyle = palette.gearAccentStrongAlpha;
	ctx.beginPath();
	ctx.moveTo(arrowX, centerY - 4);
	ctx.lineTo(arrowX + 8, centerY);
	ctx.lineTo(arrowX, centerY + 4);
	ctx.closePath();
	ctx.fill();
};
//#endregion
//#region src/components/visualizer/pendolo/pendoloBeatFx.ts
var FLARE_DECAY_SECONDS = .25;
var SPARK_GRAVITY = 120;
/**
* How long a wave takes to cross the screen: most of a beat, so it is out past the clock before the
* next beat's wave starts over from the hub (a longer one was cut short inside the clock every beat),
* between a floor and this longest. The longest was 1.1 s, which a slow song (李玉刚's 新贵妃醉酒)
* reached and read as sluggish: the wave keeps one punchy speed however slow the beat, and only a
* fast song shortens it.
*/
var PENDOLO_WAVE_SECONDS = .5;
var WAVE_SHARE_OF_BEAT = .85;
var WAVE_MIN_SECONDS = .3;
/** The dials the wave lights as it passes (shares of the wheel's radius): the ticks' and the outermost. */
var PENDOLO_TICK_DIAL = 1.15;
var PENDOLO_OUTER_DIAL = 1.4;
var DIAL_LIGHT_DECAY_SECONDS = .45;
var SHAKE_PX = 8;
var createPendoloBeatCounter = () => ({
	beats: 0,
	downbeats: 0,
	synced: false
});
var NO_TRIGGERS = {
	beats: 0,
	downbeats: 0,
	beatGain: 0,
	downbeatGain: 0,
	beatAccentGain: 0,
	downbeatAccentGain: 0
};
/** Of the last plain beat and the last downbeat, the one that fired last. */
var latestOf = (beat, downbeat) => {
	if (!beat) return downbeat;
	if (!downbeat) return beat;
	return downbeat.t >= beat.t ? downbeat : beat;
};
/**
* The triggers for fired counts and the beats that fired, from the clock's ever-growing counts. A
* beat the rhythm gate turned off (`rhythmic: false`) is not counted at all - not even a gear step.
* The plain-beat count includes downbeats (the clock counts a downbeat as a beat too), so it is gated
* on whichever fired last: the clock's last plain beat alone missed a downbeat, and a track opening
* on one in a gated bar fired its first beat while there was no plain beat yet.
*/
var resolvePendoloBeatTriggers = (counter, fired, lastBeat, lastDownbeat, trackScale, intensities, out = { ...NO_TRIGGERS }) => {
	const beats = counter.synced ? Math.max(0, fired.beats - counter.beats) : 0;
	const downbeats = counter.synced ? Math.max(0, fired.downbeats - counter.downbeats) : 0;
	counter.beats = fired.beats;
	counter.downbeats = fired.downbeats;
	counter.synced = true;
	const latest = latestOf(lastBeat, lastDownbeat);
	out.beats = latest?.rhythmic === false ? 0 : beats;
	out.downbeats = lastDownbeat?.rhythmic === false ? 0 : downbeats;
	out.beatGain = intensities.beat;
	out.downbeatGain = intensities.downbeat;
	out.beatAccentGain = resolveBeatFxAccentGain(latest, trackScale) * intensities.beat;
	out.downbeatAccentGain = resolveBeatFxAccentGain(lastDownbeat, trackScale) * intensities.downbeat;
	return out;
};
/** `resolvePendoloBeatTriggers` on the live beat clock. */
var readPendoloBeatTriggers = (counter, out) => resolvePendoloBeatTriggers(counter, getBeatFxFiredCounts(), getBeatFxLastBeat(), getBeatFxLastDownbeat(), getBeatFxTrackScale(), getBeatFxIntensities(), out);
var createPendoloBeatFxState = () => ({
	jewelFlare: 0,
	smallJewelFlare: 0,
	sparks: /* @__PURE__ */ new Float32Array(1152),
	sparkCursor: 0,
	waveStart: -1,
	waveDuration: PENDOLO_WAVE_SECONDS,
	waveGain: 0,
	waveX: 0,
	waveY: 0,
	wavePunch: 0,
	waveDials: 0,
	tickDialLight: 0,
	outerDialLight: 0,
	shake: 0
});
var spawnSparks = (state, points, gain, random) => {
	const perPoint = Math.round(10 + 10 * Math.min(1.5, gain));
	for (const point of points) {
		const length = Math.hypot(point.tx, point.ty) || 1;
		const tx = point.tx / length;
		const ty = point.ty / length;
		for (let index = 0; index < perPoint; index += 1) {
			const direction = random() < .5 ? 1 : -1;
			const speed = 180 + random() * 320;
			const spread = (random() - .5) * .9;
			const life = .18 + random() * .22;
			const at = state.sparkCursor * 6;
			state.sparks[at] = point.x;
			state.sparks[at + 1] = point.y;
			state.sparks[at + 2] = (tx * direction + ty * spread) * speed;
			state.sparks[at + 3] = (ty * direction - tx * spread) * speed;
			state.sparks[at + 4] = life;
			state.sparks[at + 5] = life;
			state.sparkCursor = (state.sparkCursor + 1) % 192;
		}
	}
};
/** Fires what `triggers` asks for and advances every effect by `dt`. */
var stepPendoloBeatFx = (state, triggers, context) => {
	const { now, dt } = context;
	const waveGain = triggers.downbeats > 0 ? triggers.downbeatAccentGain : triggers.beats > 0 ? triggers.beatAccentGain : 0;
	if (waveGain > 0) {
		state.waveStart = now;
		state.waveDuration = context.waveSeconds ?? Math.min(.5, Math.max(WAVE_MIN_SECONDS, WAVE_SHARE_OF_BEAT * context.beatPeriod));
		state.waveGain = Math.min(1.5, waveGain);
		state.waveX = 0;
		state.waveY = 0;
		state.waveDials = 0;
		const strength = triggers.downbeats > 0 ? triggers.downbeatGain : triggers.beatGain;
		const punch = strength > 0 ? resolvePendoloWavePunch(waveGain / strength, strength) : resolvePendoloWavePunch(waveGain, 1);
		state.wavePunch = punch;
		state.jewelFlare = Math.max(state.jewelFlare, punch);
		state.smallJewelFlare = Math.max(state.smallJewelFlare, punch);
	}
	const gain = triggers.downbeatGain;
	if (triggers.downbeats > 0 && gain > 0) {
		spawnSparks(state, context.meshPoints, gain, context.random);
		state.shake = Math.max(state.shake, Math.min(1.5, gain));
	}
	const flareDecay = Math.exp(-dt / FLARE_DECAY_SECONDS * 2.3);
	state.jewelFlare *= flareDecay;
	state.smallJewelFlare *= flareDecay;
	state.shake *= Math.exp(-9 * dt);
	const dialDecay = Math.exp(-dt / DIAL_LIGHT_DECAY_SECONDS * 2.3);
	state.tickDialLight *= dialDecay;
	state.outerDialLight *= dialDecay;
	if (state.tickDialLight < .001) state.tickDialLight = 0;
	if (state.outerDialLight < .001) state.outerDialLight = 0;
	if (state.jewelFlare < .001) state.jewelFlare = 0;
	if (state.smallJewelFlare < .001) state.smallJewelFlare = 0;
	if (state.shake < .01) state.shake = 0;
	if (state.waveStart >= 0 && now - state.waveStart > state.waveDuration) state.waveStart = -1;
	const drag = Math.exp(-3 * dt);
	for (let at = 0; at < state.sparks.length; at += 6) {
		if (state.sparks[at + 4] <= 0) continue;
		state.sparks[at] += state.sparks[at + 2] * dt;
		state.sparks[at + 1] += state.sparks[at + 3] * dt;
		state.sparks[at + 2] *= drag;
		state.sparks[at + 3] = state.sparks[at + 3] * drag + SPARK_GRAVITY * dt;
		state.sparks[at + 4] -= dt;
	}
	return state;
};
/** Where the shockwave is, travelling from the hub to `maxRadius`; null when none is on. */
var resolvePendoloWave = (state, now, baseRadius, maxRadius) => {
	if (state.waveStart < 0) return null;
	const progress = (now - state.waveStart) / state.waveDuration;
	if (progress < 0 || progress > 1) return null;
	const eased = .3 * progress + .7 * progress * progress;
	const start = baseRadius * .08;
	return {
		radius: start + (maxRadius - start) * eased,
		band: 200 + 140 * state.waveGain,
		strength: (1 - progress) ** .8 * Math.min(1.3, 1.3 * state.waveGain),
		x: state.waveX,
		y: state.waveY
	};
};
/**
* The halo's opacity: the wave's punch (a weak beat faint, a strong one full), held while it spreads
* and fading only toward its end, so it is seen out past the clock and not only inside it. Exactly 0
* when no wave is on.
*/
var resolvePendoloHaloOpacity = (state, now) => {
	if (state.waveStart < 0) return 0;
	const progress = (now - state.waveStart) / state.waveDuration;
	if (progress < 0 || progress > 1) return 0;
	return state.wavePunch * (1 - progress) ** .5;
};
/**
* How much a wave's beat shows - its halo, the dial lights and the jewel flares - from its accent
* gain (`accent`, resolveBeatFxAccentGain: the floor 0.35 up to 1, times the track scale) read as
* decibels, times the 轻拍 / 重拍 strength (`strength`, 0..2), at most 1.
*/
var resolvePendoloWavePunch = (accent, strength) => {
	const a = Math.min(1, Math.max(0, accent));
	if (!(a > 0) || !(strength > 0)) return 0;
	const below = (1 - a) / (1 - BEAT_FX_WEAK_BEAT_FLOOR);
	return Math.min(1, strength * 10 ** (-1.5 * below));
};
/** Lights each dial once, the frame the wave's crest passes it, as strong as the wave's downbeat. */
var lightPendoloDials = (state, wave, baseRadius) => {
	if (!wave) return;
	const light = state.wavePunch;
	if (!(state.waveDials & 1) && wave.radius >= baseRadius * 1.15) {
		state.waveDials |= 1;
		state.tickDialLight = Math.max(state.tickDialLight, light);
	}
	if (!(state.waveDials & 2) && wave.radius >= baseRadius * 1.4) {
		state.waveDials |= 2;
		state.outerDialLight = Math.max(state.outerDialLight, light);
	}
};
/** The lens' bell (0 outside, 1 at the crest) at `distance` from the hub. */
var resolvePendoloWaveBump = (wave, distance) => {
	const u = (distance - (wave.radius - wave.band)) / wave.band;
	if (u <= 0 || u >= 1) return 0;
	const s = Math.sin(Math.PI * u);
	return s * s;
};
/** How far the lens pushes what it passes (a share of its distance from the hub) and how much it lights it. */
var PENDOLO_WAVE_PUSH = .2;
var PENDOLO_WAVE_LIGHT = 1.8;
/** How far the lens tints what it lights toward the effect colour (times its light, capped at 1). */
var PENDOLO_WAVE_TINT = .5;
/**
* How far the lens pushes a point `dx, dy` from the hub (CSS px), exactly as the mesh shader moves a
* vertex there: for what sits on the clockwork in the DOM (the balance's icon) and has to move with it.
*/
var resolvePendoloPointWave = (dx, dy, radius, band, strength) => {
	if (strength <= 0 || band <= 0) return {
		x: 0,
		y: 0
	};
	const bump = resolvePendoloWaveBump({
		radius,
		band,
		strength
	}, Math.hypot(dx, dy));
	if (bump <= 0) return {
		x: 0,
		y: 0
	};
	const push = PENDOLO_WAVE_PUSH * strength * bump;
	return {
		x: dx * push,
		y: dy * push
	};
};
/** Where a lyric line's anchor sits relative to the line's text centre, CSS px along the radius. */
var LINE_TEXT_REACH = 40;
/**
* The lens on one lyric line `dx, dy` from the hub (CSS px): how far it pushes the line outward and
* how much it lights it (0..1). Lines outside the lens get exactly { x: 0, y: 0, light: 0 }.
*/
var resolvePendoloLineWave = (dx, dy, radius, band, strength) => {
	if (strength <= 0 || band <= 0) return {
		x: 0,
		y: 0,
		light: 0
	};
	const length = Math.hypot(dx, dy);
	const bump = resolvePendoloWaveBump({
		radius,
		band,
		strength
	}, length + LINE_TEXT_REACH);
	if (bump <= 0 || length === 0) return {
		x: 0,
		y: 0,
		light: 0
	};
	const push = (length + LINE_TEXT_REACH) * PENDOLO_WAVE_PUSH * strength * bump;
	return {
		x: dx / length * push,
		y: dy / length * push,
		light: Math.min(1, PENDOLO_WAVE_LIGHT * strength * bump)
	};
};
/** A line's opacity lit by the lens; a line hidden off the arc stays hidden. */
var resolvePendoloLitOpacity = (opacity, light) => light > 0 ? opacity + (1 - opacity) * light * Math.min(1, opacity * 4) : opacity;
/** Screen shake offset for this frame, CSS px. */
var resolvePendoloShake = (state, random) => {
	if (state.shake < .01) return {
		x: 0,
		y: 0
	};
	const amount = SHAKE_PX * state.shake;
	return {
		x: (random() - .5) * 2 * amount,
		y: (random() - .5) * 2 * amount
	};
};
/** Whether anything is still moving or lit, so a renderer can skip the overlay pass entirely. */
var isPendoloBeatFxIdle = (state, now) => {
	if (state.jewelFlare > .01 || state.smallJewelFlare > .01 || state.shake > .01) return false;
	if (state.tickDialLight > 0 || state.outerDialLight > 0) return false;
	if (state.waveStart >= 0) return false;
	for (let at = 4; at < state.sparks.length; at += 6) if (state.sparks[at] > 0) return false;
	return true;
};
var GOLD = [
	243,
	196,
	107
];
var toHsl = (r, g, b) => {
	const rn = r / 255;
	const gn = g / 255;
	const bn = b / 255;
	const max = Math.max(rn, gn, bn);
	const min = Math.min(rn, gn, bn);
	const l = (max + min) / 2;
	if (max === min) return [
		0,
		0,
		l
	];
	const d = max - min;
	const s = l > .5 ? d / (2 - max - min) : d / (max + min);
	return [
		(max === rn ? (gn - bn) / d + (gn < bn ? 6 : 0) : max === gn ? (bn - rn) / d + 2 : (rn - gn) / d + 4) / 6,
		s,
		l
	];
};
var fromHsl = (h, s, l) => {
	if (s === 0) return [
		l,
		l,
		l
	].map((v) => Math.round(v * 255));
	const q = l < .5 ? l * (1 + s) : l + s - l * s;
	const p = 2 * l - q;
	const channel = (t0) => {
		const t = (t0 % 1 + 1) % 1;
		if (t < 1 / 6) return p + (q - p) * 6 * t;
		if (t < 1 / 2) return q;
		if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
		return p;
	};
	return [
		channel(h + 1 / 3),
		channel(h),
		channel(h - 1 / 3)
	].map((v) => Math.round(v * 255));
};
/**
* The effects' colour from the theme accent: lifted to at least 60% saturation and 70% lightness so
* it glows on a dark background; gold when the accent is near grey (a black-and-white theme).
*/
var resolvePendoloBeatFxColor = (accent) => {
	const channels = parseColorChannels(accent);
	if (!channels) return GOLD;
	const [h, s, l] = toHsl(channels.r, channels.g, channels.b);
	if (s < .12) return GOLD;
	return fromHsl(h, Math.max(s, .6), Math.max(l, .7));
};
/** `color` pushed toward white by `heat` (0..1): the white-hot core of a spark or a flare. */
var heatPendoloBeatFxColor = (color, heat) => [
	Math.round(color[0] + (255 - color[0]) * heat),
	Math.round(color[1] + (255 - color[1]) * heat),
	Math.round(color[2] + (255 - color[2]) * heat)
];
//#endregion
//#region src/components/visualizer/pendolo/pendoloParallax.ts
/** 表盘平面上的东西：中心渐变、封面、外圈刻度环。 */
var DIAL_FACE = 0;
/** 几根轴上最上面那层齿轮的顶面高度（轮盘半径的比例）；中心环和宝石跟着它们。行星轮、惰轮的宝石按前缀和齿轮同高。 */
var MAIN_SUN_TOP = .09;
var SECOND_TOP = .1;
var TRANS_TOP = .14;
/** 摆轮（最高的齿轮）顶面的高度。 */
var PENDOLO_BALANCE_TOP = .2;
/** 网格各部件离表盘平面的高度（轮盘半径的比例）；按 pendoloClockworkMeshes 里 pushPart 的 key 前缀找。 */
var PART_HEIGHTS = [
	["main-static", DIAL_FACE],
	["main-jewel", MAIN_SUN_TOP],
	["main-ticks", .02],
	["main-esc", .05],
	["main-sun", MAIN_SUN_TOP],
	["idler", .08],
	["second-spin", SECOND_TOP],
	["second-spoke", SECOND_TOP],
	["second-jewel", SECOND_TOP],
	["planet-", .11],
	["trans-spin", TRANS_TOP],
	["trans-jewel", TRANS_TOP],
	["balance-static", PENDOLO_BALANCE_TOP],
	["balance-gear", PENDOLO_BALANCE_TOP],
	["hairspring", PENDOLO_BALANCE_TOP],
	["axis", .1]
];
/**
* 歌词弧线那一层：和刻度针同高，针尖始终指着焦点句。只略高于主轮：浮得太高（之前 0.28），
* 倾斜加上视差强度后整层会被甩离表盘，看起来错位。
*/
var PENDOLO_LYRIC_LAYER_HEIGHT = .1;
/** 摆轮上的主题图标：和摆轮顶面同高，倾斜时才正好落在摆轮中心。 */
var PENDOLO_BALANCE_ICON_HEIGHT = PENDOLO_BALANCE_TOP;
/** 随拍的叠加层（刻度点亮、宝石闪光、火花）：贴着刻度。 */
var PENDOLO_BEAT_OVERLAY_HEIGHT = .02;
/** 齿轮的厚度（轮盘半径的比例）：低处线比高处线低这么多，不低于表盘平面。0.05 时小齿轮显得太厚。 */
var PENDOLO_GEAR_THICKNESS = .025;
/** 部件 key 加上它，就是这个齿轮的低处线（齿轮底面那圈齿形）。 */
var PENDOLO_PART_BASE_SUFFIX = "#base";
/** 一个网格部件的高度（轮盘半径的比例）；没登记的部件留在表盘平面上。 */
var resolvePendoloPartHeight = (partKey) => {
	if (partKey.endsWith("#base")) {
		const top = resolvePendoloPartHeight(partKey.slice(0, -5));
		return Math.max(0, top - PENDOLO_GEAR_THICKNESS);
	}
	for (const [prefix, height] of PART_HEIGHTS) if (partKey.startsWith(prefix)) return height;
	return DIAL_FACE;
};
//#endregion
//#region src/components/visualizer/pendolo/pendoloBeatFxDraw.ts
var TICK_COUNT = 60;
/** Segments of the lit outermost dial; a glow under it and a bright line on top. */
var DIAL_SEGMENTS = 120;
var DIAL_GLOW_WIDTH = 10;
/** The jewel bearings that flare: the hub and the balance are the large ones. */
var resolveJewels = (input) => {
	const anchors = resolvePendoloClockworkAnchors(input);
	const jewels = [
		{
			x: input.centerX,
			y: input.centerY,
			small: false,
			height: resolvePendoloPartHeight("main-jewel")
		},
		{
			x: anchors.balanceCx,
			y: anchors.balanceCy,
			small: false,
			height: resolvePendoloPartHeight("balance-static")
		},
		{
			x: anchors.transCx,
			y: anchors.transCy,
			small: true,
			height: resolvePendoloPartHeight("trans-jewel")
		},
		{
			x: anchors.secondGearCx,
			y: anchors.secondGearCy,
			small: true,
			height: resolvePendoloPartHeight("second-jewel")
		},
		{
			x: anchors.idlerCx,
			y: anchors.idlerCy,
			small: true,
			height: resolvePendoloPartHeight("idler-static")
		}
	];
	for (let index = 0; index < 3; index += 1) {
		const angle = input.escapementAngle * .4 + index * Math.PI * 2 / 3;
		jewels.push({
			x: input.centerX + anchors.orbitR * Math.cos(angle),
			y: input.centerY + anchors.orbitR * Math.sin(angle),
			small: true,
			height: resolvePendoloPartHeight(`planet-${index}-jewel`)
		});
	}
	return jewels;
};
/** Where the gears mesh, for the sparks (same space as the layout passed in). */
var resolvePendoloMeshPoints = (layout) => {
	const anchors = resolvePendoloClockworkAnchors(layout);
	const between = (ax, ay, bx, by) => ({
		x: (ax + bx) / 2,
		y: (ay + by) / 2,
		tx: -(by - ay),
		ty: bx - ax
	});
	const towardTransX = anchors.transCx - layout.centerX;
	const towardTransY = anchors.transCy - layout.centerY;
	const length = Math.hypot(towardTransX, towardTransY) || 1;
	return [
		between(anchors.transCx, anchors.transCy, anchors.idlerCx, anchors.idlerCy),
		between(anchors.idlerCx, anchors.idlerCy, anchors.secondGearCx, anchors.secondGearCy),
		{
			x: layout.centerX + towardTransX / length * layout.baseRadius,
			y: layout.centerY + towardTransY / length * layout.baseRadius,
			tx: -towardTransY,
			ty: towardTransX
		}
	];
};
var flareRadius = (flare, small) => (small ? 26 : 40) * (.6 + Math.min(1.5, flare));
var sparkAlpha = (life) => Math.min(1, Math.max(0, life / .3));
/** A spark's trail and white-hot head: seconds of its velocity, and widths (CSS px). */
var SPARK_TRAIL = .045;
var SPARK_HEAD = .012;
var SPARK_WIDTH = 2.2;
var SPARK_HEAD_WIDTH = 2.6;
/** Whether a frame has anything for the overlay pass to draw. */
var hasOverlay = (fx) => {
	if (fx.jewelFlare > .01 || fx.smallJewelFlare > .01) return true;
	if (fx.tickDialLight > 0 || fx.outerDialLight > 0) return true;
	for (let at = 4; at < fx.sparks.length; at += 6) if (fx.sparks[at] > 0) return true;
	return false;
};
/** Enough for every tick, the dial twice, every jewel and two segments per spark, six vertices per quad. */
var PENDOLO_OVERLAY_MAX_VERTICES = 5592;
var pushQuad = (out, at, corners, color, alpha, radial, height = PENDOLO_BEAT_OVERLAY_HEIGHT) => {
	const [x0, y0, x1, y1, x2, y2, x3, y3] = corners;
	const r = color[0] / 255 * alpha;
	const g = color[1] / 255 * alpha;
	const b = color[2] / 255 * alpha;
	const verts = [
		[
			x0,
			y0,
			-1,
			-1
		],
		[
			x1,
			y1,
			1,
			-1
		],
		[
			x2,
			y2,
			-1,
			1
		],
		[
			x2,
			y2,
			-1,
			1
		],
		[
			x1,
			y1,
			1,
			-1
		],
		[
			x3,
			y3,
			1,
			1
		]
	];
	let offset = at * 9;
	for (const [x, y, u, v] of verts) {
		out[offset] = x;
		out[offset + 1] = y;
		out[offset + 2] = r;
		out[offset + 3] = g;
		out[offset + 4] = b;
		out[offset + 5] = alpha;
		out[offset + 6] = radial ? u : -2;
		out[offset + 7] = radial ? v : -2;
		out[offset + 8] = height;
		offset += 9;
	}
	return at + 6;
};
/** A line segment as a quad `width` px wide. */
var pushSegment = (out, at, ax, ay, bx, by, width, color, alpha, height = PENDOLO_BEAT_OVERLAY_HEIGHT) => {
	const length = Math.hypot(bx - ax, by - ay) || 1;
	const nx = -(by - ay) / length * width * .5;
	const ny = (bx - ax) / length * width * .5;
	return pushQuad(out, at, [
		ax + nx,
		ay + ny,
		bx + nx,
		by + ny,
		ax - nx,
		ay - ny,
		bx - nx,
		by - ny
	], color, alpha, false, height);
};
/** A dial ring lit as bright as `light`: a soft wide glow under a hot thin line. */
var pushLitRing = (out, at, centerX, centerY, dialR, light, color) => {
	const height = 0;
	const hot = heatPendoloBeatFxColor(color, .3 * light);
	for (let index = 0; index < DIAL_SEGMENTS; index += 1) {
		const a0 = index * Math.PI * 2 / DIAL_SEGMENTS;
		const a1 = (index + 1) * Math.PI * 2 / DIAL_SEGMENTS;
		const x0 = centerX + dialR * Math.cos(a0);
		const y0 = centerY + dialR * Math.sin(a0);
		const x1 = centerX + dialR * Math.cos(a1);
		const y1 = centerY + dialR * Math.sin(a1);
		at = pushSegment(out, at, x0, y0, x1, y1, DIAL_GLOW_WIDTH, color, .22 * light, height);
		at = pushSegment(out, at, x0, y0, x1, y1, 1.5 + 1.5 * light, hot, light, height);
	}
	return at;
};
/** Fills `out` with the overlay for this frame; answers the vertex count (0 = skip the pass). */
var buildPendoloBeatFxOverlay = (out, input, fx) => {
	if (!hasOverlay(fx)) return 0;
	let at = 0;
	const { centerX, centerY, baseRadius, escapementAngle } = input;
	if (fx.tickDialLight > 0) {
		const outerTickR = baseRadius * PENDOLO_TICK_DIAL;
		const light = fx.tickDialLight;
		for (let index = 0; index < TICK_COUNT; index += 1) {
			const angle = index * Math.PI * 2 / TICK_COUNT + escapementAngle * .2;
			const tickLen = index % 5 === 0 ? 12 : 6;
			const cos = Math.cos(angle);
			const sin = Math.sin(angle);
			at = pushSegment(out, at, centerX + outerTickR * cos, centerY + outerTickR * sin, centerX + (outerTickR + tickLen) * cos, centerY + (outerTickR + tickLen) * sin, 1.5 + 2.5 * light, heatPendoloBeatFxColor(fx.color, .25 * light), .35 + .65 * light);
		}
	}
	if (fx.tickDialLight > 0) at = pushLitRing(out, at, centerX, centerY, baseRadius * PENDOLO_TICK_DIAL, fx.tickDialLight, fx.color);
	if (fx.outerDialLight > 0) at = pushLitRing(out, at, centerX, centerY, baseRadius * PENDOLO_OUTER_DIAL, fx.outerDialLight, fx.color);
	if (fx.jewelFlare > .01 || fx.smallJewelFlare > .01) {
		const hot = heatPendoloBeatFxColor(fx.color, .6);
		for (const jewel of resolveJewels(input)) {
			const flare = jewel.small ? Math.max(fx.jewelFlare, fx.smallJewelFlare) : fx.jewelFlare;
			if (flare <= .01) continue;
			const r = flareRadius(flare, jewel.small);
			at = pushQuad(out, at, [
				jewel.x - r,
				jewel.y - r,
				jewel.x + r,
				jewel.y - r,
				jewel.x - r,
				jewel.y + r,
				jewel.x + r,
				jewel.y + r
			], hot, Math.min(1, flare), true, jewel.height);
		}
	}
	const tail = fx.color;
	const head = heatPendoloBeatFxColor(fx.color, .8);
	for (let p = 0; p < fx.sparks.length; p += 6) {
		const life = fx.sparks[p + 4];
		if (life <= 0) continue;
		const x = fx.sparks[p] - fx.offsetX;
		const y = fx.sparks[p + 1] - fx.offsetY;
		const vx = fx.sparks[p + 2];
		const vy = fx.sparks[p + 3];
		const alpha = sparkAlpha(life);
		at = pushSegment(out, at, x, y, x - vx * SPARK_TRAIL, y - vy * SPARK_TRAIL, SPARK_WIDTH, tail, alpha);
		at = pushSegment(out, at, x, y, x - vx * SPARK_HEAD, y - vy * SPARK_HEAD, SPARK_HEAD_WIDTH, head, alpha);
	}
	return at;
};
/**
* The lens as the mesh shader takes it: crest radius, width, push share, light share; all zero when
* no shockwave is on, which leaves every vertex and colour exactly as without it.
*/
var resolvePendoloWaveUniform = (wave) => wave ? [
	wave.radius,
	wave.band,
	PENDOLO_WAVE_PUSH * wave.strength,
	PENDOLO_WAVE_LIGHT * wave.strength
] : [
	0,
	0,
	0,
	0
];
var rgba = (color, alpha) => `rgba(${color[0]},${color[1]},${color[2]},${alpha})`;
var WAVE_SLICES = 14;
/**
* The shockwave lens on the clockwork already drawn into `canvas`: thin rings of it redrawn a little
* enlarged about the hub (bell-shaped, so no edge shows) and added once more to light them. Uses
* `scratch` to hold the frame; only called while a wave is on. `ctx` has the dpr transform set.
*/
var drawPendoloWaveLens2d = (ctx, canvas, scratch, input, wave, color, cssWidth, cssHeight) => {
	if (scratch.width !== canvas.width || scratch.height !== canvas.height) {
		scratch.width = canvas.width;
		scratch.height = canvas.height;
	}
	const scratchCtx = scratch.getContext("2d");
	if (!scratchCtx) return;
	scratchCtx.setTransform(1, 0, 0, 1, 0, 0);
	scratchCtx.clearRect(0, 0, scratch.width, scratch.height);
	scratchCtx.drawImage(canvas, 0, 0);
	const cx = input.centerX + wave.x;
	const cy = input.centerY + wave.y;
	for (let index = 0; index < WAVE_SLICES; index += 1) {
		const u0 = index / WAVE_SLICES;
		const u1 = (index + 1) / WAVE_SLICES;
		const r0 = Math.max(0, wave.radius - wave.band + wave.band * u0);
		const r1 = wave.radius - wave.band + wave.band * u1;
		if (r1 <= 0) continue;
		const bump = resolvePendoloWaveBump(wave, (r0 + r1) / 2);
		if (bump <= 0) continue;
		const scale = 1 + PENDOLO_WAVE_PUSH * wave.strength * bump;
		ctx.save();
		ctx.beginPath();
		ctx.arc(cx, cy, r1, 0, Math.PI * 2);
		ctx.arc(cx, cy, r0, 0, Math.PI * 2, true);
		ctx.clip("evenodd");
		ctx.translate(cx * (1 - scale), cy * (1 - scale));
		ctx.scale(scale, scale);
		ctx.clearRect(0, 0, cssWidth, cssHeight);
		ctx.drawImage(scratch, 0, 0, cssWidth, cssHeight);
		const light = PENDOLO_WAVE_LIGHT * wave.strength * bump;
		ctx.globalCompositeOperation = "lighter";
		ctx.globalAlpha = Math.min(1, light);
		ctx.drawImage(scratch, 0, 0, cssWidth, cssHeight);
		ctx.globalCompositeOperation = "source-atop";
		ctx.globalAlpha = Math.min(1, PENDOLO_WAVE_TINT * light);
		ctx.fillStyle = rgba(color, 1);
		ctx.fillRect(0, 0, cssWidth, cssHeight);
		ctx.restore();
	}
};
/** The overlay (lit ticks, jewel flares, sparks) with Canvas2D; `ctx` has the dpr transform set. */
var drawPendoloBeatFxOverlay2d = (ctx, input, fx) => {
	if (!hasOverlay(fx)) return;
	const { centerX, centerY, baseRadius, escapementAngle } = input;
	ctx.save();
	ctx.globalCompositeOperation = "lighter";
	ctx.lineCap = "butt";
	if (fx.tickDialLight > 0) {
		const outerTickR = baseRadius * PENDOLO_TICK_DIAL;
		const light = fx.tickDialLight;
		for (let index = 0; index < TICK_COUNT; index += 1) {
			const angle = index * Math.PI * 2 / TICK_COUNT + escapementAngle * .2;
			const tickLen = index % 5 === 0 ? 12 : 6;
			ctx.strokeStyle = rgba(heatPendoloBeatFxColor(fx.color, .25 * light), .35 + .65 * light);
			ctx.lineWidth = 1.5 + 2.5 * light;
			ctx.beginPath();
			ctx.moveTo(centerX + outerTickR * Math.cos(angle), centerY + outerTickR * Math.sin(angle));
			ctx.lineTo(centerX + (outerTickR + tickLen) * Math.cos(angle), centerY + (outerTickR + tickLen) * Math.sin(angle));
			ctx.stroke();
		}
	}
	const strokeLitRing = (dialR, light) => {
		ctx.strokeStyle = rgba(fx.color, .22 * light);
		ctx.lineWidth = DIAL_GLOW_WIDTH;
		ctx.beginPath();
		ctx.arc(centerX, centerY, dialR, 0, Math.PI * 2);
		ctx.stroke();
		ctx.strokeStyle = rgba(heatPendoloBeatFxColor(fx.color, .3 * light), light);
		ctx.lineWidth = 1.5 + 1.5 * light;
		ctx.beginPath();
		ctx.arc(centerX, centerY, dialR, 0, Math.PI * 2);
		ctx.stroke();
	};
	if (fx.tickDialLight > 0) strokeLitRing(baseRadius * PENDOLO_TICK_DIAL, fx.tickDialLight);
	if (fx.outerDialLight > 0) strokeLitRing(baseRadius * PENDOLO_OUTER_DIAL, fx.outerDialLight);
	if (fx.jewelFlare > .01 || fx.smallJewelFlare > .01) {
		const hot = heatPendoloBeatFxColor(fx.color, .6);
		for (const jewel of resolveJewels(input)) {
			const flare = jewel.small ? Math.max(fx.jewelFlare, fx.smallJewelFlare) : fx.jewelFlare;
			if (flare <= .01) continue;
			const r = flareRadius(flare, jewel.small);
			const gradient = ctx.createRadialGradient(jewel.x, jewel.y, 0, jewel.x, jewel.y, r);
			gradient.addColorStop(0, rgba(hot, Math.min(1, flare)));
			gradient.addColorStop(.5, rgba(hot, Math.min(1, flare) * .25));
			gradient.addColorStop(1, rgba(hot, 0));
			ctx.fillStyle = gradient;
			ctx.beginPath();
			ctx.arc(jewel.x, jewel.y, r, 0, Math.PI * 2);
			ctx.fill();
		}
	}
	const head = heatPendoloBeatFxColor(fx.color, .8);
	for (let p = 0; p < fx.sparks.length; p += 6) {
		const life = fx.sparks[p + 4];
		if (life <= 0) continue;
		const x = fx.sparks[p] - fx.offsetX;
		const y = fx.sparks[p + 1] - fx.offsetY;
		const vx = fx.sparks[p + 2];
		const vy = fx.sparks[p + 3];
		const alpha = sparkAlpha(life);
		ctx.strokeStyle = rgba(fx.color, alpha);
		ctx.lineWidth = SPARK_WIDTH;
		ctx.beginPath();
		ctx.moveTo(x, y);
		ctx.lineTo(x - vx * SPARK_TRAIL, y - vy * SPARK_TRAIL);
		ctx.stroke();
		ctx.strokeStyle = rgba(head, alpha);
		ctx.lineWidth = SPARK_HEAD_WIDTH;
		ctx.beginPath();
		ctx.moveTo(x, y);
		ctx.lineTo(x - vx * SPARK_HEAD, y - vy * SPARK_HEAD);
		ctx.stroke();
	}
	ctx.restore();
};
//#endregion
//#region src/components/visualizer/pendolo/pendoloClockworkMotion.ts
/** Creates the mutable simulation state carried across RAF frames. */
var createPendoloClockworkMotionState = () => ({
	phase: 0,
	smoothedBass: .15,
	secondGearElapsed: 0,
	secondGearStep: 0,
	secondGearAngle: 0,
	secondGearVelocity: 0,
	balanceDirection: 1,
	balanceAmplitude: 0,
	balanceAngle: 0,
	balanceVelocity: 0,
	transBeatTarget: 0,
	transBeatAngle: 0,
	transBeatVelocity: 0
});
/** Teeth of the transmission and seconds gears (pendoloClockworkMeshes.ts): one step is one tooth. */
var TRANS_TEETH = 24;
var SECOND_TEETH = 15;
/**
* The beat escapement: stiff and a little underdamped (damping ratio ~0.6), so a step lands in ~0.1 s
* and overshoots by under a tenth before it settles - a light jolt (the user found ~0.43, a fifth's
* overshoot, too strong). A whole turn takes ~0.3 s.
*/
var BEAT_GEAR_STIFFNESS = 260;
/** Metronome swing: amplitude at gain 0 and the share the gain adds, before the profile multiplier. */
var SWING_BASE = .25;
var SWING_GAIN = .6;
var SWING_STIFFNESS = 140;
/** Normalizes analyser bass values that may arrive as 0..1 or 0..255. */
var normalizePendoloBass = (value) => {
	const norm = value > 1 ? value / 255 : value;
	return Math.max(0, Math.min(1, norm));
};
/**
* Advances balance-wheel phase and seconds-gear spring toward the next tooth.
* When paused, only returns derived oscillation from the frozen phase.
*/
var stepPendoloClockworkMotion = (state, dt, rawBass, paused, profile, beat) => {
	const clampedBass = normalizePendoloBass(rawBass);
	state.smoothedBass += (clampedBass - state.smoothedBass) * Math.min(.24, .12 * profile.bassResponseMultiplier);
	const bass = state.smoothedBass;
	if (!paused) {
		state.phase += dt * (2.8 + bass * 3.5 * profile.bassResponseMultiplier) * profile.balanceSpeedMultiplier;
		if (beat) {
			if (beat.downbeats > 0) {
				state.transBeatTarget += Math.PI * 2;
				state.secondGearStep -= SECOND_TEETH;
			} else if (beat.beats > 0) {
				state.transBeatTarget += Math.PI * 2 / TRANS_TEETH;
				state.secondGearStep -= 1;
			}
			const secondTarget = state.secondGearStep * (Math.PI * 2 / SECOND_TEETH);
			const damping = Math.exp(-19 * dt);
			state.secondGearVelocity += (secondTarget - state.secondGearAngle) * BEAT_GEAR_STIFFNESS * dt;
			state.secondGearVelocity *= damping;
			state.secondGearAngle += state.secondGearVelocity * dt;
			state.transBeatVelocity += (state.transBeatTarget - state.transBeatAngle) * BEAT_GEAR_STIFFNESS * dt;
			state.transBeatVelocity *= damping;
			state.transBeatAngle += state.transBeatVelocity * dt;
			if (beat.beats > 0 || beat.downbeats > 0) {
				state.balanceDirection = -state.balanceDirection;
				const gain = beat.downbeats > 0 ? beat.downbeatGain : beat.beatGain;
				state.balanceAmplitude = (SWING_BASE + SWING_GAIN * Math.min(1, gain)) * profile.balanceAmplitudeMultiplier;
			}
			const target = state.balanceDirection * state.balanceAmplitude;
			state.balanceVelocity += (target - state.balanceAngle) * SWING_STIFFNESS * dt;
			state.balanceVelocity *= Math.exp(-9 * dt);
			state.balanceAngle += state.balanceVelocity * dt;
		} else {
			state.secondGearElapsed += dt;
			const completedSteps = Math.floor(state.secondGearElapsed);
			if (completedSteps > 0) {
				state.secondGearStep += completedSteps;
				state.secondGearElapsed -= completedSteps;
			}
			const displacement = state.secondGearStep * (Math.PI * 2 / 15) - state.secondGearAngle;
			state.secondGearVelocity += displacement * 92 * profile.escapementSpringMultiplier * dt;
			state.secondGearVelocity *= Math.exp(-13 * profile.escapementDampingMultiplier * dt);
			state.secondGearAngle += state.secondGearVelocity * dt;
		}
	}
	return {
		bass,
		bassOscillation: beat ? state.balanceAngle : Math.sin(state.phase) * (.15 + bass * .7 * profile.bassResponseMultiplier) * profile.balanceAmplitudeMultiplier,
		secondGearAngle: state.secondGearAngle,
		transBeatAngle: beat ? state.transBeatAngle : 0,
		phase: state.phase
	};
};
/** Canvas2D's default miterLimit; sharper joins are bevelled, as Canvas2D does. */
var PENDOLO_MITER_LIMIT = 10;
var PendoloMeshBuilder = class {
	constructor() {
		this.data = [];
		this.activePartId = 0;
		this.activePartKey = "";
		this.gearOutlines = null;
		this.faceOutlines = null;
		this.faceHoles = null;
	}
	get vertexCount() {
		return this.data.length / 7;
	}
	toFloat32() {
		return new Float32Array(this.data);
	}
	setActivePartId(partId) {
		this.activePartId = partId;
	}
	pushVert(x, y, r, g, b, a) {
		this.data.push(x, y, r, g, b, a, this.activePartId);
	}
	pushTri(ax, ay, bx, by, cx, cy, r, g, b, a) {
		this.pushVert(ax, ay, r, g, b, a);
		this.pushVert(bx, by, r, g, b, a);
		this.pushVert(cx, cy, r, g, b, a);
	}
	appendLine(x0, y0, x1, y1, width, rgba, extend = 0) {
		const dx = x1 - x0;
		const dy = y1 - y0;
		const len = Math.hypot(dx, dy);
		if (len < 1e-6) return;
		const ux = dx / len;
		const uy = dy / len;
		const hw = width * .5;
		const nx = -uy * hw;
		const ny = ux * hw;
		const ax = x0 - ux * extend;
		const ay = y0 - uy * extend;
		const bx = x1 + ux * extend;
		const by = y1 + uy * extend;
		const [r, g, b, a] = rgba;
		this.pushTri(ax + nx, ay + ny, ax - nx, ay - ny, bx + nx, by + ny, r, g, b, a);
		this.pushTri(ax - nx, ay - ny, bx - nx, by - ny, bx + nx, by + ny, r, g, b, a);
	}
	/**
	* Strokes a polyline the way Canvas2D does by default: miter joins (falling back to a bevel
	* past a miter limit of 10) and butt caps. Neighbouring segments share their join vertices, so
	* a translucent stroke covers every pixel once; overlapping the segments instead blends the
	* joints twice and they show up as brighter dots.
	*/
	appendPolyline(points, width, rgba, closed = false) {
		const pts = points.filter((point, index) => {
			const previous = index > 0 ? points[index - 1] : null;
			return !previous || Math.hypot(point.x - previous.x, point.y - previous.y) > 1e-6;
		});
		if (closed && pts.length > 2) {
			const first = pts[0];
			const last = pts[pts.length - 1];
			if (Math.hypot(first.x - last.x, first.y - last.y) <= 1e-6) pts.pop();
		}
		const n = pts.length;
		if (n < 2) return;
		const hw = width * .5;
		const segmentCount = closed ? n : n - 1;
		const normals = [];
		for (let i = 0; i < segmentCount; i++) {
			const a = pts[i];
			const b = pts[(i + 1) % n];
			const len = Math.hypot(b.x - a.x, b.y - a.y);
			normals.push({
				x: -(b.y - a.y) / len,
				y: (b.x - a.x) / len
			});
		}
		const starts = [];
		const ends = [];
		const bevels = [];
		for (let i = 0; i < segmentCount; i++) {
			starts.push({
				x: normals[i].x * hw,
				y: normals[i].y * hw
			});
			ends.push({
				x: normals[i].x * hw,
				y: normals[i].y * hw
			});
		}
		const joinCount = closed ? n : n - 2;
		for (let j = 0; j < joinCount; j++) {
			const incoming = closed ? (j + segmentCount - 1) % segmentCount : j;
			const outgoing = closed ? j : j + 1;
			const vertex = pts[closed ? j : j + 1];
			const n1 = normals[incoming];
			const n2 = normals[outgoing];
			const mx = n1.x + n2.x;
			const my = n1.y + n2.y;
			const mLen = Math.hypot(mx, my);
			const cosHalf = mLen / 2;
			if (mLen > 1e-6 && 1 / cosHalf <= PENDOLO_MITER_LIMIT) {
				const scale = hw / cosHalf / mLen;
				const miter = {
					x: mx * scale,
					y: my * scale
				};
				ends[incoming] = miter;
				starts[outgoing] = miter;
			} else {
				const side = n1.x * n2.y - n1.y * n2.x > 0 ? -1 : 1;
				bevels.push({
					point: vertex,
					from: {
						x: n1.x * hw * side,
						y: n1.y * hw * side
					},
					to: {
						x: n2.x * hw * side,
						y: n2.y * hw * side
					}
				});
			}
		}
		const [r, g, b, a] = rgba;
		for (let i = 0; i < segmentCount; i++) {
			const p0 = pts[i];
			const p1 = pts[(i + 1) % n];
			const s0 = starts[i];
			const e0 = ends[i];
			this.pushTri(p0.x + s0.x, p0.y + s0.y, p0.x - s0.x, p0.y - s0.y, p1.x + e0.x, p1.y + e0.y, r, g, b, a);
			this.pushTri(p0.x - s0.x, p0.y - s0.y, p1.x - e0.x, p1.y - e0.y, p1.x + e0.x, p1.y + e0.y, r, g, b, a);
		}
		for (const bevel of bevels) {
			const { point, from, to } = bevel;
			this.pushTri(point.x, point.y, point.x + from.x, point.y + from.y, point.x + to.x, point.y + to.y, r, g, b, a);
		}
	}
	appendCircleStroke(cx, cy, radius, width, rgba, segments = 64) {
		if (radius <= 0 || width <= 0) return;
		const hw = width * .5;
		const inner = Math.max(0, radius - hw);
		const outer = radius + hw;
		const segs = Math.max(segments, Math.ceil(radius * 1.25));
		const [r, g, b, a] = rgba;
		for (let i = 0; i < segs; i++) {
			const a0 = i * Math.PI * 2 / segs;
			const a1 = (i + 1) * Math.PI * 2 / segs;
			const c0 = Math.cos(a0);
			const s0 = Math.sin(a0);
			const c1 = Math.cos(a1);
			const s1 = Math.sin(a1);
			this.pushTri(cx + outer * c0, cy + outer * s0, cx + inner * c0, cy + inner * s0, cx + outer * c1, cy + outer * s1, r, g, b, a);
			this.pushTri(cx + inner * c0, cy + inner * s0, cx + inner * c1, cy + inner * s1, cx + outer * c1, cy + outer * s1, r, g, b, a);
		}
	}
	appendFilledPolygonFromCenter(cx, cy, points, rgba) {
		if (points.length < 3) return;
		const [r, g, b, a] = rgba;
		for (let i = 0; i < points.length; i++) {
			const p0 = points[i];
			const p1 = points[(i + 1) % points.length];
			this.pushTri(cx, cy, p0.x, p0.y, p1.x, p1.y, r, g, b, a);
		}
	}
	/**
	* 分层视差的齿轮侧壁：沿齿形每一段立一块四边形，上沿顶点属于 `topPartId`（齿轮本身），下沿属于
	* `bottomPartId`（它的低处线），原点、转角相同、高度不同，投影后连成齿轮的侧面。被齿轮自己顶面
	* 挡住的那一半靠深度测试剔掉，只露出朝外的一侧。
	*/
	appendWall(points, topPartId, bottomPartId, rgba) {
		const [r, g, b, a] = rgba;
		const vert = (p, partId) => {
			this.data.push(p.x, p.y, r, g, b, a, partId);
		};
		for (let i = 0; i < points.length; i++) {
			const p0 = points[i];
			const p1 = points[(i + 1) % points.length];
			vert(p0, topPartId);
			vert(p0, bottomPartId);
			vert(p1, topPartId);
			vert(p1, topPartId);
			vert(p0, bottomPartId);
			vert(p1, bottomPartId);
		}
	}
	appendArrowHead(tipX, tipY, rgba) {
		const [r, g, b, a] = rgba;
		this.pushTri(tipX, tipY - 4, tipX + 8, tipY, tipX, tipY + 4, r, g, b, a);
	}
};
/** Parses CSS color strings into RGBA 0..1. */
var parseRgba = (color) => {
	const rgbaMatch = color.match(/rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*(?:,\s*([\d.]+)\s*)?\)/i);
	if (rgbaMatch) return [
		Number(rgbaMatch[1]) / 255,
		Number(rgbaMatch[2]) / 255,
		Number(rgbaMatch[3]) / 255,
		rgbaMatch[4] === void 0 ? 1 : Number(rgbaMatch[4])
	];
	const ch = parseColorChannels(color);
	if (!ch) return [
		1,
		1,
		1,
		1
	];
	return [
		ch.r / 255,
		ch.g / 255,
		ch.b / 255,
		1
	];
};
/** Cache key for layout + palette; motion angles are applied as uniforms. */
var buildPendoloClockworkCacheKey = (input) => [
	input.centerX,
	input.centerY,
	Math.round(input.baseRadius * 10),
	Math.round(input.lyricRingRadius * 10),
	input.showGearDecor,
	input.primaryTextColor,
	input.accentTextColor,
	input.parallaxScalePx ? "parallax" : ""
].join("|");
var gearTeethPointsLocal = (radius, teethCount, toothDepth) => {
	const innerR = radius - toothDepth;
	const outerR = radius;
	const anglePerTooth = Math.PI * 2 / teethCount;
	const pts = [];
	for (let i = 0; i < teethCount; i++) {
		const baseAngle = i * anglePerTooth;
		const angles = [
			baseAngle - anglePerTooth * .22,
			baseAngle - anglePerTooth * .12,
			baseAngle + anglePerTooth * .12,
			baseAngle + anglePerTooth * .22
		];
		const radii = [
			innerR,
			outerR,
			outerR,
			innerR
		];
		for (let k = 0; k < 4; k++) pts.push({
			x: radii[k] * Math.cos(angles[k]),
			y: radii[k] * Math.sin(angles[k])
		});
	}
	return pts;
};
var appendGearLocal = (mesh, radius, teethCount, toothDepth, stroke, lineWidth, fill) => {
	const pts = gearTeethPointsLocal(radius, teethCount, toothDepth);
	if (fill) mesh.appendFilledPolygonFromCenter(0, 0, pts, parseRgba(fill));
	mesh.appendPolyline(pts, lineWidth, parseRgba(stroke), true);
	mesh.gearOutlines?.push({
		partKey: mesh.activePartKey,
		kind: "polyline",
		pts,
		lineWidth,
		rgba: parseRgba(stroke)
	});
	mesh.faceOutlines?.push({
		partKey: mesh.activePartKey,
		pts,
		filled: Boolean(fill)
	});
};
var appendSpokedWheelLocal = (mesh, hubR, rimR, spokeCount, stroke, lineWidth) => {
	const rgba = parseRgba(stroke);
	const circle = (cx, cy, radius, segments = 64) => {
		mesh.appendCircleStroke(cx, cy, radius, lineWidth, rgba, segments);
		mesh.gearOutlines?.push({
			partKey: mesh.activePartKey,
			kind: "circle",
			cx,
			cy,
			radius,
			segments,
			lineWidth,
			rgba
		});
	};
	circle(0, 0, hubR);
	circle(0, 0, rimR);
	const angleStep = Math.PI * 2 / spokeCount;
	for (let i = 0; i < spokeCount; i++) {
		const a = i * angleStep;
		mesh.appendLine(hubR * Math.cos(a), hubR * Math.sin(a), rimR * Math.cos(a), rimR * Math.sin(a), lineWidth, rgba);
	}
	const midR = (hubR + rimR) * .5;
	const holeR = (rimR - hubR) * .22;
	for (let i = 0; i < spokeCount; i++) {
		const a = i * angleStep + angleStep * .5;
		circle(midR * Math.cos(a), midR * Math.sin(a), holeR, 24);
		mesh.faceHoles?.push({
			partKey: mesh.activePartKey,
			cx: midR * Math.cos(a),
			cy: midR * Math.sin(a),
			radius: holeR
		});
	}
};
var appendHairspringLocal = (mesh, startR, endR, coils, stroke, lineWidth) => {
	const totalAngle = coils * Math.PI * 2;
	const steps = Math.round(coils * 60);
	const pts = [];
	for (let i = 0; i <= steps; i++) {
		const t = i / steps;
		const angle = t * totalAngle;
		const r = startR + (endR - startR) * Math.pow(t, .9);
		pts.push({
			x: r * Math.cos(angle),
			y: r * Math.sin(angle)
		});
	}
	mesh.appendPolyline(pts, lineWidth, parseRgba(stroke), false);
};
var appendJewelLocal = (mesh, outerR, innerR, strokeOuter, strokeInner, outerWidth, innerWidth) => {
	mesh.appendCircleStroke(0, 0, outerR, outerWidth, parseRgba(strokeOuter), 28);
	mesh.appendCircleStroke(0, 0, innerR, innerWidth, parseRgba(strokeInner), 20);
};
var fixedOrigin = (x, y) => () => ({
	x,
	y
});
var fixedRotation = (angle) => () => angle;
/**
* Builds a rest-pose mesh scene. Same-transform pieces share a partId for one draw call.
*/
var buildPendoloClockworkCachedScene = (input) => {
	const key = buildPendoloClockworkCacheKey(input);
	const mesh = new PendoloMeshBuilder();
	const parts = [];
	const partKeys = /* @__PURE__ */ new Map();
	if (input.showGearDecor === "none") return {
		key,
		data: mesh.toFloat32(),
		parts,
		vertexCount: 0
	};
	const { centerX, centerY, baseRadius, primaryTextColor, accentTextColor, showGearDecor } = input;
	const anchors = resolvePendoloClockworkAnchors(input);
	const palette = buildPendoloClockworkPalette(primaryTextColor, accentTextColor, showGearDecor);
	const m = palette.decorOpacityMultiplier;
	const mainOrigin = fixedOrigin(centerX, centerY);
	const pushPart = (transformKey, build, getOrigin, getRotation) => {
		let partId = partKeys.get(transformKey);
		if (partId === void 0) {
			if (parts.length >= 44) {
				console.warn("[pendoloClockworkMeshes] exceeded PENDOLO_MAX_PARTS");
				return;
			}
			partId = parts.length;
			partKeys.set(transformKey, partId);
			parts.push({
				getOrigin,
				getRotation,
				height: resolvePendoloPartHeight(transformKey)
			});
		}
		mesh.setActivePartId(partId);
		mesh.activePartKey = transformKey;
		build();
	};
	const parallax = Boolean(input.parallaxScalePx);
	if (parallax) {
		mesh.gearOutlines = [];
		mesh.faceOutlines = [];
		mesh.faceHoles = [];
	}
	pushPart("main-static", () => {
		const ringRgba = parseRgba(palette.primaryAlpha15);
		for (const r of [
			.3,
			.6,
			.85,
			1.15,
			1.4
		].map((f) => baseRadius * f)) mesh.appendCircleStroke(0, 0, r, 1, ringRgba);
		const bevel = parseRgba(palette.bevelRing);
		mesh.appendCircleStroke(0, 0, baseRadius * .88, .8, bevel);
		mesh.appendCircleStroke(0, 0, baseRadius * .92, .8, bevel);
	}, mainOrigin, fixedRotation(0));
	pushPart("main-jewel", () => {
		appendJewelLocal(mesh, 4.5, 2.5, palette.jewelStrokeColor, palette.jewelFillColor, 1.2, .8);
	}, mainOrigin, fixedRotation(0));
	pushPart("main-ticks", () => {
		const outerTickR = baseRadius * 1.15;
		for (let i = 0; i < 60; i++) {
			const angle = i * Math.PI * 2 / 60;
			const isMajor = i % 5 === 0;
			const tickLen = isMajor ? 12 : 6;
			mesh.appendLine(outerTickR * Math.cos(angle), outerTickR * Math.sin(angle), (outerTickR + tickLen) * Math.cos(angle), (outerTickR + tickLen) * Math.sin(angle), isMajor ? 1.5 : 1, parseRgba(isMajor ? palette.accentAlpha35 : palette.primaryAlpha15));
		}
	}, mainOrigin, (motion) => motion.escapementAngle * .2);
	pushPart("main-esc", () => {
		appendGearLocal(mesh, baseRadius + 8, 36, 10, palette.gearAccentAlpha, 2.2, palette.mainGearFill);
		appendSpokedWheelLocal(mesh, baseRadius * .2, baseRadius * .85, 6, palette.gearPrimaryAlpha, 1.8);
		const guillocheInnerR = baseRadius * .62;
		const guillocheOuterR = baseRadius * .83;
		for (let i = 0; i < 48; i++) {
			const a = i * Math.PI * 2 / 48;
			const innerOffset = i % 2 === 0 ? guillocheInnerR : guillocheInnerR + (guillocheOuterR - guillocheInnerR) * .3;
			mesh.appendLine(innerOffset * Math.cos(a), innerOffset * Math.sin(a), guillocheOuterR * Math.cos(a), guillocheOuterR * Math.sin(a), .7, parseRgba(i % 2 === 0 ? palette.primaryAlpha10 : palette.guillocheAlt));
		}
		const rivetR = baseRadius * .96;
		const rivet = parseRgba(palette.rivetStroke);
		for (let i = 0; i < 12; i++) {
			const a = i * Math.PI * 2 / 12;
			mesh.appendCircleStroke(rivetR * Math.cos(a), rivetR * Math.sin(a), 2.2, .8, rivet, 16);
		}
	}, mainOrigin, (motion) => motion.escapementAngle);
	pushPart("main-sun", () => appendGearLocal(mesh, baseRadius * .22, 12, 6, palette.gearAccentStrongAlpha, 2.1), mainOrigin, (motion) => -motion.escapementAngle * 2.5);
	for (let planetIdx = 0; planetIdx < 3; planetIdx++) {
		const idx = planetIdx;
		const planetOrigin = (motion) => {
			const planetAngle = motion.escapementAngle * .4 + idx * Math.PI * 2 / 3;
			return {
				x: centerX + anchors.orbitR * Math.cos(planetAngle),
				y: centerY + anchors.orbitR * Math.sin(planetAngle)
			};
		};
		pushPart(`planet-${idx}-gear`, () => appendGearLocal(mesh, anchors.planetR, 14, 5, palette.planetGearAlpha, 1.7), planetOrigin, (motion) => -motion.escapementAngle * 3 + idx * .5);
		pushPart(`planet-${idx}-jewel`, () => appendJewelLocal(mesh, 3.5, 1.8, palette.jewelStrokeColor, palette.jewelFillColor, 1, .7), planetOrigin, fixedRotation(0));
	}
	const balanceOrigin = fixedOrigin(anchors.balanceCx, anchors.balanceCy);
	pushPart("balance-gear", () => appendGearLocal(mesh, anchors.balanceR, 20, 7, palette.gearAccentStrongAlpha, 2.1, palette.balanceGearFill), balanceOrigin, (motion) => motion.phase * .1);
	pushPart("balance-static", () => {
		mesh.appendCircleStroke(0, 0, anchors.balanceR * .52, 1.8, parseRgba(palette.gearPrimarySubtleAlpha));
		appendJewelLocal(mesh, 3.5, 1.8, palette.jewelStrokeColor, palette.jewelFillColor, 1, .7);
	}, balanceOrigin, fixedRotation(0));
	pushPart("hairspring", () => appendHairspringLocal(mesh, anchors.balanceR * .56, anchors.balanceR * .88, 3.5, colorWithAlpha(accentTextColor, .3 * m), .8), balanceOrigin, (motion) => motion.bassOscillation * .6 + motion.phase * .1 * .3);
	const transOrigin = fixedOrigin(anchors.transCx, anchors.transCy);
	pushPart("trans-spin", () => {
		appendGearLocal(mesh, anchors.transR, 24, 7, palette.gearPrimaryAlpha, 1.8);
		appendSpokedWheelLocal(mesh, anchors.transR * .25, anchors.transR * .85, 5, palette.gearPrimarySubtleAlpha, 1.5);
		const genevaSpan = anchors.transR * 1.6;
		const genevaStep = genevaSpan / 10;
		const clipR = anchors.transR * .8;
		for (let i = 1; i <= 9; i++) {
			const yOff = -genevaSpan * .5 + i * genevaStep;
			const halfChord = Math.sqrt(Math.max(0, clipR * clipR - yOff * yOff));
			if (halfChord < .5) continue;
			mesh.appendLine(-halfChord, yOff, halfChord, yOff, .7, parseRgba(i % 2 === 0 ? palette.primaryAlpha10 : palette.genevaAlt));
		}
	}, transOrigin, (motion) => -motion.escapementAngle * 1.4 + (motion.transBeatAngle ?? 0));
	pushPart("trans-jewel", () => appendJewelLocal(mesh, 3.5, 1.8, palette.jewelStrokeColor, palette.jewelFillColor, 1, .7), transOrigin, fixedRotation(0));
	const secondOrigin = fixedOrigin(anchors.secondGearCx, anchors.secondGearCy);
	pushPart("second-spin", () => appendGearLocal(mesh, anchors.secondGearR, 15, 5, palette.gearAccentAlpha, 1.8, palette.secondGearFill), secondOrigin, (motion) => motion.secondGearAngle);
	pushPart("second-spoke", () => appendSpokedWheelLocal(mesh, anchors.secondGearR * .28, anchors.secondGearR * .76, 4, palette.gearPrimarySubtleAlpha, 1.3), secondOrigin, (motion) => -motion.secondGearAngle);
	pushPart("second-jewel", () => appendJewelLocal(mesh, 2.8, 1.5, palette.jewelStrokeColor, palette.jewelFillColor, .8, .6), secondOrigin, fixedRotation(0));
	const idlerOrigin = fixedOrigin(anchors.idlerCx, anchors.idlerCy);
	pushPart("idler-spin", () => appendGearLocal(mesh, anchors.idlerR, 10, 3.5, palette.idlerStroke, 1.3), idlerOrigin, (motion) => motion.escapementAngle * 2.2);
	pushPart("idler-static", () => {
		mesh.appendCircleStroke(0, 0, anchors.idlerR * .45, .8, parseRgba(palette.idlerInner));
		appendJewelLocal(mesh, 2.2, 1.2, palette.jewelStrokeColor, palette.jewelFillColor, .7, .5);
	}, idlerOrigin, fixedRotation(0));
	pushPart("axis", () => {
		const axis = parseRgba(palette.gearAccentStrongAlpha);
		mesh.appendLine(centerX + baseRadius * .8, centerY, centerX + anchors.focalAxisEndRadius, centerY, 2, axis);
		mesh.appendArrowHead(centerX + anchors.focalAxisEndRadius, centerY, axis);
	}, fixedOrigin(0, 0), fixedRotation(0));
	if (!parallax || !mesh.gearOutlines?.length) return {
		key,
		data: mesh.toFloat32(),
		parts,
		vertexCount: mesh.vertexCount
	};
	const base = new PendoloMeshBuilder();
	const baseIds = /* @__PURE__ */ new Map();
	for (const outline of mesh.gearOutlines) {
		const sourceId = partKeys.get(outline.partKey);
		if (sourceId === void 0) continue;
		const source = parts[sourceId];
		let baseId = baseIds.get(outline.partKey);
		if (baseId === void 0) {
			if (parts.length >= 44) {
				console.warn("[pendoloClockworkMeshes] exceeded PENDOLO_MAX_PARTS (gear bases)");
				continue;
			}
			baseId = parts.length;
			baseIds.set(outline.partKey, baseId);
			parts.push({
				getOrigin: source.getOrigin,
				getRotation: source.getRotation,
				height: resolvePendoloPartHeight(`${outline.partKey}${PENDOLO_PART_BASE_SUFFIX}`)
			});
		}
		base.setActivePartId(baseId);
		if (outline.kind === "polyline") {
			const [wr, wg, wb, wa] = outline.rgba;
			base.appendWall(outline.pts, sourceId, baseId, [
				wr,
				wg,
				wb,
				wa * PENDOLO_GEAR_WALL_ALPHA
			]);
			base.setActivePartId(baseId);
			base.appendPolyline(outline.pts, outline.lineWidth, outline.rgba, true);
		} else base.appendCircleStroke(outline.cx, outline.cy, outline.radius, outline.lineWidth, outline.rgba, outline.segments);
	}
	const front = base.toFloat32();
	const back = mesh.toFloat32();
	const data = new Float32Array(front.length + back.length);
	data.set(front, 0);
	data.set(back, front.length);
	const occluders = buildOccluderFaces(mesh, partKeys, parseRgba(palette.secondGearFill));
	return {
		key,
		data,
		parts,
		vertexCount: base.vertexCount + mesh.vertexCount,
		faceData: occluders.data,
		faces: occluders.faces
	};
};
/** 齿轮侧壁相对齿形描边的不透明度。 */
var PENDOLO_GEAR_WALL_ALPHA = .18;
/** 洞所在的部件和它要抠的那块面不是同一个部件时（转向不同），在这里对上。 */
var HOLE_FACE_PART = { "second-spoke": "second-spin" };
/**
* 分层视差的遮挡面：每个齿轮的齿形围成一块面（从中心扇形三角化），面上的洞是圆盘。
* 每个顶点带自己部件的编号，跟着各自的原点、转角和高度走；洞可以属于别的部件（秒轮的辐条）。
* 本身没有填色的齿轮（行星轮、过桥轮）挡住下面的底色后会像个黑洞，面上补一层淡淡的 `unfilledRgba`。
*/
var buildOccluderFaces = (mesh, partKeys, unfilledRgba) => {
	const out = new PendoloMeshBuilder();
	const faces = [];
	const holeRgba = [
		0,
		0,
		0,
		0
	];
	for (const face of mesh.faceOutlines ?? []) {
		const partId = partKeys.get(face.partKey);
		if (partId === void 0) continue;
		const fanStart = out.vertexCount;
		out.setActivePartId(partId);
		out.appendFilledPolygonFromCenter(0, 0, face.pts, face.filled ? holeRgba : unfilledRgba);
		const fanCount = out.vertexCount - fanStart;
		const holeStart = out.vertexCount;
		for (const hole of mesh.faceHoles ?? []) {
			if ((HOLE_FACE_PART[hole.partKey] ?? hole.partKey) !== face.partKey) continue;
			const holePart = partKeys.get(hole.partKey);
			if (holePart === void 0) continue;
			out.setActivePartId(holePart);
			const pts = Array.from({ length: 24 }, (_, i) => {
				const a = i * Math.PI * 2 / 24;
				return {
					x: hole.cx + hole.radius * Math.cos(a),
					y: hole.cy + hole.radius * Math.sin(a)
				};
			});
			out.appendFilledPolygonFromCenter(hole.cx, hole.cy, pts, holeRgba);
		}
		faces.push({
			fanStart,
			fanCount,
			holeStart,
			holeCount: out.vertexCount - holeStart
		});
	}
	return {
		data: out.toFloat32(),
		faces
	};
};
/** Fills parallel origin/rotation tables for the single-draw uniform path. */
var fillPendoloTransformTables = (parts, motion, origins, rotations) => {
	for (let i = 0; i < parts.length; i++) {
		const origin = parts[i].getOrigin(motion);
		origins[i * 2] = origin.x;
		origins[i * 2 + 1] = origin.y;
		rotations[i] = parts[i].getRotation(motion);
	}
};
//#endregion
//#region src/components/visualizer/pendolo/pendoloClockworkWebGL.ts
/** 投影的近平面（w，焦点处是 1）：比它更贴近相机的被裁掉，深度从这里起算。写成 GLSL 浮点字面量。 */
var PENDOLO_PROJECTION_NEAR = "0.02";
var VERT = `#version 300 es
precision highp float;
layout(location = 0) in vec2 a_pos;
layout(location = 1) in vec4 a_color;
layout(location = 2) in float a_part;
uniform vec2 u_resolution;
uniform float u_dpr;
uniform vec2 u_origins[44];
uniform float u_rotations[44];
// 各部件离表盘平面的高度（CSS px）；不倾斜时全是 0
uniform float u_heights[44];
// 遮挡面那一遍把面往下压一点（CSS px），和面同高的线、填色才不会被自己的面挡住
uniform float u_depthBias;
// Shockwave lens: centre (CSS px), and crest radius, width, push share, light share.
uniform vec2 u_waveCenter;
uniform vec4 u_wave;
// 表盘投影（pendoloDialProjection.ts）：镜像 / 倾斜时 u_projOn = 1，平面上相对轮心的点 p 投到
// u_hub + (M·p).xy / (M·p).z；关着时不碰顶点，画面和原来一样。
uniform float u_projOn;
uniform vec2 u_hub;
uniform mat3 u_proj;
// 分层视差：离表盘平面高 hgt（CSS px，朝观看者）的点先在平面内缩 1 - hgt/f，再加上抬高方向；
// hgt = 0 时就是平面本身的投影（pendoloDialProjection.ts 的 buildPendoloLayerProjection 同一个式子）。
uniform vec3 u_lift;
uniform float u_invFocal;
vec3 projectDial(vec2 world, float hgt) {
  return u_proj * vec3((world - u_hub) * (1.0 - hgt * u_invFocal), 1.0) + hgt * u_lift;
}
// 投影后的齐次坐标直接交给 GPU：透视除法和 w ≤ 0（轮心视角时相机背后）的裁剪都由它做，
// 跨过相机平面的三角形不会被拉成长刺。深度 z/w = 1 - 2·near/w 是 1/w 的线性函数，近处小；
// 只有分层视差的遮挡打开深度测试时才用得上。w 比 near 还小的（贴着相机）被近平面裁掉。
vec4 projectedClip(vec3 h) {
  float w = h.z;
  vec2 px = (u_hub * w + h.xy) * u_dpr;
  return vec4(
    (px.x / u_resolution.x) * 2.0 - w,
    w - (px.y / u_resolution.y) * 2.0,
    w - ${PENDOLO_PROJECTION_NEAR} * 2.0,
    w
  );
}
out vec4 v_color;
out float v_light;
void main() {
  v_color = a_color;
  int id = int(a_part + 0.5);
  vec2 origin = u_origins[id];
  float rotation = u_rotations[id];
  float c = cos(rotation);
  float s = sin(rotation);
  vec2 world = vec2(a_pos.x * c - a_pos.y * s, a_pos.x * s + a_pos.y * c) + origin;
  v_light = 0.0;
  if (u_wave.y > 0.0) {
    vec2 rel = world - u_waveCenter;
    float u = (length(rel) - (u_wave.x - u_wave.y)) / u_wave.y;
    if (u > 0.0 && u < 1.0) {
      float b = sin(3.14159265 * u);
      b *= b;
      world += rel * (u_wave.z * b);
      v_light = u_wave.w * b;
    }
  }
  if (u_projOn > 0.5) {
    vec3 h = projectDial(world, u_heights[id] - u_depthBias);
    gl_Position = projectedClip(h);
    return;
  }
  vec2 px = world * u_dpr;
  vec2 clip = vec2(
    (px.x / u_resolution.x) * 2.0 - 1.0,
    1.0 - (px.y / u_resolution.y) * 2.0
  );
  gl_Position = vec4(clip, 0.0, 1.0);
}
`;
var FRAG = `#version 300 es
precision highp float;
in vec4 v_color;
in float v_light;
uniform vec3 u_waveColor;
uniform float u_waveTint;
out vec4 outColor;
void main() {
  // The lens lights what it passes, like the frame added onto itself, and tints it toward the effect
  // colour; v_light is 0 outside it, where both are exact no-ops (mix by 0 is the colour itself).
  float a = min(1.0, v_color.a * (1.0 + v_light));
  vec3 rgb = mix(v_color.rgb, u_waveColor, min(1.0, u_waveTint * v_light));
  outColor = vec4(rgb * a, a);
}
`;
var FX_VERT = `#version 300 es
precision highp float;
layout(location = 0) in vec2 a_pos;
layout(location = 1) in vec4 a_color;
layout(location = 2) in vec2 a_uv;
// 分层视差的高度（轮盘半径的比例）：刻度、火花贴着刻度，宝石亮斑和各自的宝石同高
layout(location = 3) in float a_height;
uniform vec2 u_resolution;
uniform float u_dpr;
// 高度比例换成 CSS px 的倍数（视差强度乘轮盘半径）
uniform float u_fxHeight;
// 表盘投影（pendoloDialProjection.ts）：镜像 / 倾斜时 u_projOn = 1，平面上相对轮心的点 p 投到
// u_hub + (M·p).xy / (M·p).z；关着时不碰顶点，画面和原来一样。
uniform float u_projOn;
uniform vec2 u_hub;
uniform mat3 u_proj;
// 分层视差：离表盘平面高 hgt（CSS px，朝观看者）的点先在平面内缩 1 - hgt/f，再加上抬高方向；
// hgt = 0 时就是平面本身的投影（pendoloDialProjection.ts 的 buildPendoloLayerProjection 同一个式子）。
uniform vec3 u_lift;
uniform float u_invFocal;
vec3 projectDial(vec2 world, float hgt) {
  return u_proj * vec3((world - u_hub) * (1.0 - hgt * u_invFocal), 1.0) + hgt * u_lift;
}
// 投影后的齐次坐标直接交给 GPU：透视除法和 w ≤ 0（轮心视角时相机背后）的裁剪都由它做，
// 跨过相机平面的三角形不会被拉成长刺。深度 z/w = 1 - 2·near/w 是 1/w 的线性函数，近处小；
// 只有分层视差的遮挡打开深度测试时才用得上。w 比 near 还小的（贴着相机）被近平面裁掉。
vec4 projectedClip(vec3 h) {
  float w = h.z;
  vec2 px = (u_hub * w + h.xy) * u_dpr;
  return vec4(
    (px.x / u_resolution.x) * 2.0 - w,
    w - (px.y / u_resolution.y) * 2.0,
    w - ${PENDOLO_PROJECTION_NEAR} * 2.0,
    w
  );
}
out vec4 v_color;
out vec2 v_uv;
void main() {
  v_color = a_color;
  v_uv = a_uv;
  vec2 world = a_pos;
  if (u_projOn > 0.5) {
    gl_Position = projectedClip(projectDial(world, a_height * u_fxHeight));
    return;
  }
  vec2 px = world * u_dpr;
  gl_Position = vec4((px.x / u_resolution.x) * 2.0 - 1.0, 1.0 - (px.y / u_resolution.y) * 2.0, 0.0, 1.0);
}
`;
var FX_FRAG = `#version 300 es
precision highp float;
in vec4 v_color;
in vec2 v_uv;
out vec4 outColor;
void main() {
  float a = 1.0;
  if (v_uv.x > -1.5) {
    a = clamp(1.0 - length(v_uv), 0.0, 1.0);
    a *= a;
  }
  outColor = v_color * a;
}
`;
var GRAD_VERT = `#version 300 es
precision highp float;
const vec2 pos[4] = vec2[4](
  vec2(-1.0, -1.0), vec2(1.0, -1.0), vec2(-1.0, 1.0), vec2(1.0, 1.0)
);
out vec2 v_uv;
void main() {
  v_uv = pos[gl_VertexID] * 0.5 + 0.5;
  gl_Position = vec4(pos[gl_VertexID], 0.0, 1.0);
}
`;
var GRAD_FRAG = `#version 300 es
precision highp float;
in vec2 v_uv;
uniform vec2 u_center;
uniform float u_radius;
uniform vec2 u_resolution;
uniform vec3 u_bg;
// 镜像 / 倾斜时从屏幕像素反查回表盘平面（u_projInv 是投影的逆，CSS px 相对轮心），渐变跟着表盘变成椭圆
uniform float u_projOn;
uniform float u_gdpr;
uniform mat3 u_projInv;
out vec4 outColor;
// Match Canvas2D stops: 0→0.72, 0.35→0.52, 0.7→0.20, 1→0
float radialAlpha(float t) {
  if (t <= 0.35) return mix(0.72, 0.52, t / 0.35);
  if (t <= 0.7) return mix(0.52, 0.20, (t - 0.35) / 0.35);
  return mix(0.20, 0.0, (t - 0.7) / 0.3);
}
void main() {
  // u_center is measured from the top like every CSS coordinate here; v_uv.y runs bottom-up.
  vec2 px = vec2(v_uv.x, 1.0 - v_uv.y) * u_resolution;
  float dist = distance(px, u_center);
  if (u_projOn > 0.5) {
    vec3 q = u_projInv * vec3((px - u_center) / u_gdpr, 1.0);
    if (q.z <= 0.0) discard;
    dist = length(q.xy / q.z) * u_gdpr;
  }
  float t = clamp(dist / max(u_radius, 1.0), 0.0, 1.0);
  float a = radialAlpha(t);
  outColor = vec4(u_bg * a, a);
}
`;
var COVER_VERT = `#version 300 es
precision highp float;
layout(location = 0) in vec2 a_pos;
layout(location = 1) in vec2 a_uv;
uniform vec2 u_resolution;
uniform float u_dpr;
// 表盘投影（pendoloDialProjection.ts）：镜像 / 倾斜时 u_projOn = 1，平面上相对轮心的点 p 投到
// u_hub + (M·p).xy / (M·p).z；关着时不碰顶点，画面和原来一样。
uniform float u_projOn;
uniform vec2 u_hub;
uniform mat3 u_proj;
// 分层视差：离表盘平面高 hgt（CSS px，朝观看者）的点先在平面内缩 1 - hgt/f，再加上抬高方向；
// hgt = 0 时就是平面本身的投影（pendoloDialProjection.ts 的 buildPendoloLayerProjection 同一个式子）。
uniform vec3 u_lift;
uniform float u_invFocal;
vec3 projectDial(vec2 world, float hgt) {
  return u_proj * vec3((world - u_hub) * (1.0 - hgt * u_invFocal), 1.0) + hgt * u_lift;
}
// 投影后的齐次坐标直接交给 GPU：透视除法和 w ≤ 0（轮心视角时相机背后）的裁剪都由它做，
// 跨过相机平面的三角形不会被拉成长刺。深度 z/w = 1 - 2·near/w 是 1/w 的线性函数，近处小；
// 只有分层视差的遮挡打开深度测试时才用得上。w 比 near 还小的（贴着相机）被近平面裁掉。
vec4 projectedClip(vec3 h) {
  float w = h.z;
  vec2 px = (u_hub * w + h.xy) * u_dpr;
  return vec4(
    (px.x / u_resolution.x) * 2.0 - w,
    w - (px.y / u_resolution.y) * 2.0,
    w - ${PENDOLO_PROJECTION_NEAR} * 2.0,
    w
  );
}
out vec2 v_uv;
void main() {
  v_uv = a_uv;
  vec2 world = a_pos;
  if (u_projOn > 0.5) {
    // 齐次坐标交给 GPU 做透视除法，贴图按透视正确插值
    gl_Position = projectedClip(projectDial(world, 0.0));
    return;
  }
  vec2 px = world * u_dpr;
  vec2 clip = vec2(
    (px.x / u_resolution.x) * 2.0 - 1.0,
    1.0 - (px.y / u_resolution.y) * 2.0
  );
  gl_Position = vec4(clip, 0.0, 1.0);
}
`;
var COVER_FRAG = `#version 300 es
precision highp float;
in vec2 v_uv;
uniform sampler2D u_tex;
uniform float u_opacity;
out vec4 outColor;
void main() {
  vec2 c = v_uv * 2.0 - 1.0;
  if (dot(c, c) > 1.0) discard;
  vec4 tex = texture(u_tex, v_uv);
  float a = tex.a * u_opacity;
  outColor = vec4(tex.rgb * a, a);
}
`;
var compileShader = (gl, type, source) => {
	const shader = gl.createShader(type);
	if (!shader) return null;
	gl.shaderSource(shader, source);
	gl.compileShader(shader);
	if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
		console.warn("[pendoloClockworkWebGL] shader compile", gl.getShaderInfoLog(shader));
		gl.deleteShader(shader);
		return null;
	}
	return shader;
};
var linkProgram = (gl, vert, frag) => {
	const vs = compileShader(gl, gl.VERTEX_SHADER, vert);
	const fs = compileShader(gl, gl.FRAGMENT_SHADER, frag);
	if (!vs || !fs) return null;
	const program = gl.createProgram();
	if (!program) return null;
	gl.attachShader(program, vs);
	gl.attachShader(program, fs);
	gl.linkProgram(program);
	gl.deleteShader(vs);
	gl.deleteShader(fs);
	if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
		console.warn("[pendoloClockworkWebGL] program link", gl.getProgramInfoLog(program));
		gl.deleteProgram(program);
		return null;
	}
	return program;
};
var getProjectionUniforms = (gl, program) => ({
	on: gl.getUniformLocation(program, "u_projOn"),
	hub: gl.getUniformLocation(program, "u_hub"),
	proj: gl.getUniformLocation(program, "u_proj"),
	lift: gl.getUniformLocation(program, "u_lift"),
	invFocal: gl.getUniformLocation(program, "u_invFocal")
});
/** 把表盘投影交给一个着色器；没有投影时只把开关置 0，顶点原样走。 */
var setProjectionUniforms = (gl, locs, input) => {
	if (!locs) return;
	const m = input.projection;
	gl.uniform1f(locs.on, m ? 1 : 0);
	if (!m) return;
	gl.uniform2f(locs.hub, input.centerX, input.centerY);
	gl.uniformMatrix3fv(locs.proj, true, m);
	const lift = input.parallaxScalePx ? input.parallaxLift : null;
	gl.uniform3f(locs.lift, lift?.[0] ?? 0, lift?.[1] ?? 0, lift?.[2] ?? 0);
	gl.uniform1f(locs.invFocal, lift ? input.parallaxInvFocal ?? 0 : 0);
};
var colorToRgb = (color) => {
	const ch = parseColorChannels(color);
	if (!ch) return [
		0,
		0,
		0
	];
	return [
		ch.r / 255,
		ch.g / 255,
		ch.b / 255
	];
};
/**
* Lightweight WebGL2 clockwork renderer; the canvas component falls back to Canvas2D when it is
* not ready. Gear geometry is cached per layout and theme, and each frame only uploads the part
* transforms, so steady-state frames make no buffer uploads.
*/
var PendoloClockworkRenderer = class {
	/**
	* `antialias` 是上下文的 MSAA（#929，默认开）。建上下文时就定了，一块画布只认第一次拿到的上下文，
	* 所以改它要换一块新画布、建一个新的渲染器（PendoloClockworkCanvas 按它给画布换 key）。
	*/
	constructor(canvas, antialias = true, depthStencil = false) {
		this.canvas = canvas;
		this.gl = null;
		this.meshProgram = null;
		this.gradProgram = null;
		this.coverProgram = null;
		this.fxProgram = null;
		this.fxVbo = null;
		this.fxVao = null;
		this.fxUniformRes = null;
		this.fxUniformDpr = null;
		this.fxProjection = null;
		this.meshProjection = null;
		this.coverProjection = null;
		this.gradUniformProjOn = null;
		this.gradUniformDpr = null;
		this.gradUniformProjInv = null;
		this.gradInverseSource = null;
		this.gradInverse = null;
		this.fxVerts = null;
		this.fxFailed = false;
		this.meshUniformWaveCenter = null;
		this.meshUniformWave = null;
		this.meshUniformWaveColor = null;
		this.meshUniformWaveTint = null;
		this.meshVbo = null;
		this.meshVao = null;
		this.coverVbo = null;
		this.coverVao = null;
		this.fullscreenVao = null;
		this.coverTex = null;
		this.coverSource = null;
		this.failedCoverSource = null;
		this.coverQuadKey = "";
		this.cachedScene = null;
		this.meshUniformRes = null;
		this.meshUniformDpr = null;
		this.meshUniformOrigins = null;
		this.meshUniformRotations = null;
		this.gradUniformCenter = null;
		this.gradUniformRadius = null;
		this.gradUniformRes = null;
		this.gradUniformBg = null;
		this.coverUniformRes = null;
		this.coverUniformDpr = null;
		this.coverUniformTex = null;
		this.coverUniformOpacity = null;
		this.originTable = /* @__PURE__ */ new Float32Array(88);
		this.rotationTable = /* @__PURE__ */ new Float32Array(44);
		this.heightTable = /* @__PURE__ */ new Float32Array(44);
		this.meshUniformHeights = null;
		this.meshUniformDepthBias = null;
		this.faceVbo = null;
		this.faceVao = null;
		this.faceSceneKey = "";
		this.fxUniformHeight = null;
		this.coverVerts = /* @__PURE__ */ new Float32Array(16);
		this.canOcclude = false;
		const gl = canvas.getContext("webgl2", {
			alpha: true,
			premultipliedAlpha: true,
			antialias,
			depth: depthStencil,
			stencil: depthStencil,
			powerPreference: "high-performance"
		});
		if (!gl) return;
		this.gl = gl;
		const attributes = gl.getContextAttributes();
		this.canOcclude = Boolean(depthStencil && attributes?.depth && attributes.stencil);
		this.meshProgram = linkProgram(gl, VERT, FRAG);
		this.gradProgram = linkProgram(gl, GRAD_VERT, GRAD_FRAG);
		this.coverProgram = linkProgram(gl, COVER_VERT, COVER_FRAG);
		if (this.meshProgram) {
			this.meshUniformRes = gl.getUniformLocation(this.meshProgram, "u_resolution");
			this.meshUniformDpr = gl.getUniformLocation(this.meshProgram, "u_dpr");
			this.meshUniformOrigins = gl.getUniformLocation(this.meshProgram, "u_origins");
			this.meshUniformRotations = gl.getUniformLocation(this.meshProgram, "u_rotations");
			this.meshUniformWaveCenter = gl.getUniformLocation(this.meshProgram, "u_waveCenter");
			this.meshUniformWave = gl.getUniformLocation(this.meshProgram, "u_wave");
			this.meshUniformWaveColor = gl.getUniformLocation(this.meshProgram, "u_waveColor");
			this.meshUniformWaveTint = gl.getUniformLocation(this.meshProgram, "u_waveTint");
			this.meshProjection = getProjectionUniforms(gl, this.meshProgram);
			this.meshUniformHeights = gl.getUniformLocation(this.meshProgram, "u_heights");
			this.meshUniformDepthBias = gl.getUniformLocation(this.meshProgram, "u_depthBias");
		}
		if (this.gradProgram) {
			this.gradUniformCenter = gl.getUniformLocation(this.gradProgram, "u_center");
			this.gradUniformRadius = gl.getUniformLocation(this.gradProgram, "u_radius");
			this.gradUniformRes = gl.getUniformLocation(this.gradProgram, "u_resolution");
			this.gradUniformBg = gl.getUniformLocation(this.gradProgram, "u_bg");
			this.gradUniformProjOn = gl.getUniformLocation(this.gradProgram, "u_projOn");
			this.gradUniformDpr = gl.getUniformLocation(this.gradProgram, "u_gdpr");
			this.gradUniformProjInv = gl.getUniformLocation(this.gradProgram, "u_projInv");
		}
		if (this.coverProgram) {
			this.coverUniformRes = gl.getUniformLocation(this.coverProgram, "u_resolution");
			this.coverUniformDpr = gl.getUniformLocation(this.coverProgram, "u_dpr");
			this.coverUniformTex = gl.getUniformLocation(this.coverProgram, "u_tex");
			this.coverUniformOpacity = gl.getUniformLocation(this.coverProgram, "u_opacity");
			this.coverProjection = getProjectionUniforms(gl, this.coverProgram);
		}
		this.meshVbo = gl.createBuffer();
		this.meshVao = gl.createVertexArray();
		gl.bindVertexArray(this.meshVao);
		gl.bindBuffer(gl.ARRAY_BUFFER, this.meshVbo);
		const strideBytes = 28;
		gl.enableVertexAttribArray(0);
		gl.enableVertexAttribArray(1);
		gl.enableVertexAttribArray(2);
		gl.vertexAttribPointer(0, 2, gl.FLOAT, false, strideBytes, 0);
		gl.vertexAttribPointer(1, 4, gl.FLOAT, false, strideBytes, 8);
		gl.vertexAttribPointer(2, 1, gl.FLOAT, false, strideBytes, 24);
		gl.bindVertexArray(null);
		this.coverVbo = gl.createBuffer();
		this.coverVao = gl.createVertexArray();
		gl.bindVertexArray(this.coverVao);
		gl.bindBuffer(gl.ARRAY_BUFFER, this.coverVbo);
		gl.bufferData(gl.ARRAY_BUFFER, this.coverVerts.byteLength, gl.DYNAMIC_DRAW);
		gl.enableVertexAttribArray(0);
		gl.enableVertexAttribArray(1);
		gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 16, 0);
		gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 16, 8);
		gl.bindVertexArray(null);
		this.fullscreenVao = gl.createVertexArray();
		gl.disable(gl.CULL_FACE);
		gl.enable(gl.BLEND);
		gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
	}
	get isReady() {
		return Boolean(this.gl && !this.gl.isContextLost() && this.meshProgram && this.gradProgram && this.coverProgram && this.meshVbo && this.meshVao);
	}
	dispose() {
		const gl = this.gl;
		if (!gl) return;
		if (this.meshVao) gl.deleteVertexArray(this.meshVao);
		if (this.coverVao) gl.deleteVertexArray(this.coverVao);
		if (this.fullscreenVao) gl.deleteVertexArray(this.fullscreenVao);
		if (this.meshVbo) gl.deleteBuffer(this.meshVbo);
		if (this.faceVbo) gl.deleteBuffer(this.faceVbo);
		if (this.faceVao) gl.deleteVertexArray(this.faceVao);
		this.faceVbo = null;
		this.faceVao = null;
		this.faceSceneKey = "";
		if (this.coverVbo) gl.deleteBuffer(this.coverVbo);
		if (this.meshProgram) gl.deleteProgram(this.meshProgram);
		if (this.gradProgram) gl.deleteProgram(this.gradProgram);
		if (this.coverProgram) gl.deleteProgram(this.coverProgram);
		if (this.fxVao) gl.deleteVertexArray(this.fxVao);
		if (this.fxVbo) gl.deleteBuffer(this.fxVbo);
		if (this.fxProgram) gl.deleteProgram(this.fxProgram);
		this.fxVao = null;
		this.fxVbo = null;
		this.fxProgram = null;
		if (this.coverTex) gl.deleteTexture(this.coverTex);
		this.coverTex = null;
		this.coverSource = null;
		this.cachedScene = null;
		this.gl = null;
	}
	/**
	* Disposes and, once the canvas has left the document, gives the context back to the
	* browser. Chromium keeps only about 16 live WebGL contexts and drops the oldest past that,
	* which may belong to another visualizer. A canvas still in the document (StrictMode's
	* simulated unmount) keeps its context, so the remount can attach to it again.
	*/
	release() {
		const gl = this.gl;
		this.dispose();
		if (gl && !this.canvas.isConnected && !gl.isContextLost()) gl.getExtension("WEBGL_lose_context")?.loseContext();
	}
	/** Whether this cover image could not be uploaded (a cross-origin cover without CORS). */
	isCoverRejected(image) {
		return image !== null && image === this.failedCoverSource;
	}
	/** Uploads cover art when the decoded image changes; returns whether a cover is ready. */
	syncCoverImage(image) {
		const gl = this.gl;
		if (!image || image === this.failedCoverSource) {
			if (this.coverTex) {
				gl.deleteTexture(this.coverTex);
				this.coverTex = null;
			}
			this.coverSource = null;
			return false;
		}
		if (image === this.coverSource && this.coverTex) return true;
		if (!this.coverTex) this.coverTex = gl.createTexture();
		gl.bindTexture(gl.TEXTURE_2D, this.coverTex);
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
		try {
			gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
		} catch {
			this.failedCoverSource = image;
			gl.deleteTexture(this.coverTex);
			this.coverTex = null;
			this.coverSource = null;
			return false;
		}
		this.coverSource = image;
		return true;
	}
	resize(pixelWidth, pixelHeight) {
		const gl = this.gl;
		if (this.canvas.width !== pixelWidth || this.canvas.height !== pixelHeight) {
			this.canvas.width = pixelWidth;
			this.canvas.height = pixelHeight;
		}
		gl.viewport(0, 0, pixelWidth, pixelHeight);
	}
	/**
	* Draws one clockwork frame. Positions in the mesh are CSS pixels. `beatFx` is 智能动感模式'
	* frame; absent, the frame is exactly the one drawn before it existed.
	*/
	draw(options) {
		const gl = this.gl;
		if (!gl || !this.isReady) return;
		const { input, cssWidth, cssHeight, dpr, beatFx = null } = options;
		const pixelW = Math.round(cssWidth * dpr);
		const pixelH = Math.round(cssHeight * dpr);
		if (pixelW <= 0 || pixelH <= 0) return;
		this.resize(pixelW, pixelH);
		const hasCover = input.showCover && this.syncCoverImage(input.coverImage);
		gl.bindFramebuffer(gl.FRAMEBUFFER, null);
		gl.clearColor(0, 0, 0, 0);
		gl.clear(gl.COLOR_BUFFER_BIT);
		if (input.showCenterGradient) this.drawGradient(input, pixelW, pixelH, dpr);
		if (hasCover) this.drawCover(input, pixelW, pixelH, dpr);
		if (input.showGearDecor !== "none") {
			this.drawMesh(input, pixelW, pixelH, dpr, beatFx);
			if (beatFx) this.drawBeatFx(input, beatFx, pixelW, pixelH, dpr);
		}
	}
	/** Builds the overlay program on first use; false (and never again) if it cannot. */
	ensureFx() {
		if (this.fxProgram) return true;
		if (this.fxFailed) return false;
		const gl = this.gl;
		this.fxProgram = linkProgram(gl, FX_VERT, FX_FRAG);
		if (!this.fxProgram) {
			this.fxFailed = true;
			return false;
		}
		this.fxUniformRes = gl.getUniformLocation(this.fxProgram, "u_resolution");
		this.fxUniformDpr = gl.getUniformLocation(this.fxProgram, "u_dpr");
		this.fxProjection = getProjectionUniforms(gl, this.fxProgram);
		this.fxUniformHeight = gl.getUniformLocation(this.fxProgram, "u_fxHeight");
		this.fxVerts = new Float32Array(PENDOLO_OVERLAY_MAX_VERTICES * 9);
		this.fxVbo = gl.createBuffer();
		this.fxVao = gl.createVertexArray();
		gl.bindVertexArray(this.fxVao);
		gl.bindBuffer(gl.ARRAY_BUFFER, this.fxVbo);
		gl.bufferData(gl.ARRAY_BUFFER, this.fxVerts.byteLength, gl.DYNAMIC_DRAW);
		const strideBytes = 36;
		gl.enableVertexAttribArray(0);
		gl.enableVertexAttribArray(1);
		gl.enableVertexAttribArray(2);
		gl.vertexAttribPointer(0, 2, gl.FLOAT, false, strideBytes, 0);
		gl.vertexAttribPointer(1, 4, gl.FLOAT, false, strideBytes, 8);
		gl.vertexAttribPointer(2, 2, gl.FLOAT, false, strideBytes, 24);
		gl.enableVertexAttribArray(3);
		gl.vertexAttribPointer(3, 1, gl.FLOAT, false, strideBytes, 32);
		gl.bindVertexArray(null);
		return true;
	}
	/** The additive overlay: lit ticks, jewel flares, sparks. Nothing at all on a frame without any. */
	drawBeatFx(input, beatFx, pixelW, pixelH, dpr) {
		if (!this.fxVerts && !this.ensureFx()) return;
		const verts = this.fxVerts;
		const count = buildPendoloBeatFxOverlay(verts, input, beatFx);
		if (count === 0) return;
		const gl = this.gl;
		gl.useProgram(this.fxProgram);
		gl.bindVertexArray(this.fxVao);
		gl.bindBuffer(gl.ARRAY_BUFFER, this.fxVbo);
		gl.bufferSubData(gl.ARRAY_BUFFER, 0, verts, 0, count * 9);
		gl.uniform2f(this.fxUniformRes, pixelW, pixelH);
		gl.uniform1f(this.fxUniformDpr, dpr);
		setProjectionUniforms(gl, this.fxProjection, input);
		gl.uniform1f(this.fxUniformHeight, input.parallaxScalePx ?? 0);
		gl.blendFunc(gl.ONE, gl.ONE);
		gl.drawArrays(gl.TRIANGLES, 0, count);
		gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
		gl.bindVertexArray(null);
	}
	drawGradient(input, pixelW, pixelH, dpr) {
		const gl = this.gl;
		const anchors = resolvePendoloClockworkAnchors(input);
		gl.useProgram(this.gradProgram);
		gl.bindVertexArray(this.fullscreenVao);
		const rgb = colorToRgb(input.backgroundColor || "#000000");
		gl.uniform2f(this.gradUniformCenter, input.centerX * dpr, input.centerY * dpr);
		gl.uniform1f(this.gradUniformRadius, anchors.gradientR * dpr);
		gl.uniform2f(this.gradUniformRes, pixelW, pixelH);
		gl.uniform3f(this.gradUniformBg, rgb[0], rgb[1], rgb[2]);
		const m = input.projection;
		gl.uniform1f(this.gradUniformProjOn, m ? 1 : 0);
		if (m) {
			if (this.gradInverseSource !== m || !this.gradInverse) {
				this.gradInverseSource = m;
				this.gradInverse = invertPendoloProjectionMatrix(m);
			}
			gl.uniform1f(this.gradUniformDpr, dpr);
			gl.uniformMatrix3fv(this.gradUniformProjInv, true, this.gradInverse);
		}
		gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
		gl.bindVertexArray(null);
	}
	drawCover(input, pixelW, pixelH, dpr) {
		const gl = this.gl;
		const r = resolvePendoloClockworkAnchors(input).coverRadius;
		const { centerX, centerY, showGearDecor } = input;
		const opacity = .42 * (showGearDecor === "full" ? 1 : .6);
		gl.useProgram(this.coverProgram);
		gl.bindVertexArray(this.coverVao);
		const flipU = input.mirrored === true;
		const quadKey = `${centerX}|${centerY}|${r}|${flipU ? 1 : 0}`;
		if (quadKey !== this.coverQuadKey) {
			this.coverQuadKey = quadKey;
			const u0 = flipU ? 1 : 0;
			const u1 = flipU ? 0 : 1;
			this.coverVerts.set([
				centerX - r,
				centerY - r,
				u0,
				0,
				centerX + r,
				centerY - r,
				u1,
				0,
				centerX - r,
				centerY + r,
				u0,
				1,
				centerX + r,
				centerY + r,
				u1,
				1
			]);
			gl.bindBuffer(gl.ARRAY_BUFFER, this.coverVbo);
			gl.bufferSubData(gl.ARRAY_BUFFER, 0, this.coverVerts);
		}
		gl.uniform2f(this.coverUniformRes, pixelW, pixelH);
		gl.uniform1f(this.coverUniformDpr, dpr);
		gl.activeTexture(gl.TEXTURE0);
		gl.bindTexture(gl.TEXTURE_2D, this.coverTex);
		gl.uniform1i(this.coverUniformTex, 0);
		gl.uniform1f(this.coverUniformOpacity, opacity);
		setProjectionUniforms(gl, this.coverProjection, input);
		gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
		gl.bindVertexArray(null);
	}
	ensureCachedScene(input) {
		const key = buildPendoloClockworkCacheKey(input);
		if (this.cachedScene?.key === key) return this.cachedScene;
		const next = buildPendoloClockworkCachedScene(input);
		const gl = this.gl;
		gl.bindBuffer(gl.ARRAY_BUFFER, this.meshVbo);
		gl.bufferData(gl.ARRAY_BUFFER, next.data, gl.STATIC_DRAW);
		this.cachedScene = next;
		return next;
	}
	drawMesh(input, pixelW, pixelH, dpr, beatFx) {
		const gl = this.gl;
		const scene = this.ensureCachedScene(input);
		if (scene.vertexCount === 0 || scene.parts.length === 0) return;
		const motion = {
			escapementAngle: input.escapementAngle,
			phase: input.phase,
			bassOscillation: input.bassOscillation,
			secondGearAngle: input.secondGearAngle,
			transBeatAngle: input.transBeatAngle
		};
		fillPendoloTransformTables(scene.parts, motion, this.originTable, this.rotationTable);
		gl.useProgram(this.meshProgram);
		gl.bindVertexArray(this.meshVao);
		gl.uniform2f(this.meshUniformRes, pixelW, pixelH);
		gl.uniform1f(this.meshUniformDpr, dpr);
		gl.uniform2fv(this.meshUniformOrigins, this.originTable);
		gl.uniform1fv(this.meshUniformRotations, this.rotationTable);
		const wave = resolvePendoloWaveUniform(beatFx?.wave ?? null);
		const waveSide = input.mirrored ? -1 : 1;
		gl.uniform2f(this.meshUniformWaveCenter, input.centerX + waveSide * (beatFx?.wave?.x ?? 0), input.centerY + (beatFx?.wave?.y ?? 0));
		setProjectionUniforms(gl, this.meshProjection, input);
		const heightScale = input.projection ? input.parallaxScalePx ?? 0 : 0;
		for (let i = 0; i < scene.parts.length; i++) this.heightTable[i] = scene.parts[i].height * heightScale;
		gl.uniform1fv(this.meshUniformHeights, this.heightTable);
		gl.uniform4f(this.meshUniformWave, wave[0], wave[1], wave[2], wave[3]);
		const tint = beatFx?.wave ? beatFx.color : null;
		gl.uniform3f(this.meshUniformWaveColor, tint ? tint[0] / 255 : 0, tint ? tint[1] / 255 : 0, tint ? tint[2] / 255 : 0);
		gl.uniform1f(this.meshUniformWaveTint, tint ? PENDOLO_WAVE_TINT : 0);
		gl.uniform1f(this.meshUniformDepthBias, 0);
		const occluding = this.canOcclude && heightScale > 0 && Boolean(scene.faces?.length) && this.drawOccluders(scene, heightScale);
		gl.bindVertexArray(this.meshVao);
		gl.drawArrays(gl.TRIANGLES, 0, scene.vertexCount);
		if (occluding) {
			gl.disable(gl.DEPTH_TEST);
			gl.depthMask(true);
		}
		gl.bindVertexArray(null);
	}
	/**
	* 分层视差的遮挡：先把各齿轮的顶面写进深度缓冲（不出颜色），每块面先用模板把自己的洞标出来、
	* 写深度时跳过洞；之后的线和填色按深度测试画，被上层齿轮挡住的就不画。网格程序和高度表已经设好。
	*/
	drawOccluders(scene, heightScale) {
		const gl = this.gl;
		if (!gl || !scene.faceData || !scene.faces) return false;
		if (!this.faceVbo) {
			this.faceVbo = gl.createBuffer();
			this.faceVao = gl.createVertexArray();
			gl.bindVertexArray(this.faceVao);
			gl.bindBuffer(gl.ARRAY_BUFFER, this.faceVbo);
			const strideBytes = 28;
			gl.enableVertexAttribArray(0);
			gl.enableVertexAttribArray(1);
			gl.enableVertexAttribArray(2);
			gl.vertexAttribPointer(0, 2, gl.FLOAT, false, strideBytes, 0);
			gl.vertexAttribPointer(1, 4, gl.FLOAT, false, strideBytes, 8);
			gl.vertexAttribPointer(2, 1, gl.FLOAT, false, strideBytes, 24);
		}
		gl.bindVertexArray(this.faceVao);
		if (this.faceSceneKey !== scene.key) {
			gl.bindBuffer(gl.ARRAY_BUFFER, this.faceVbo);
			gl.bufferData(gl.ARRAY_BUFFER, scene.faceData, gl.STATIC_DRAW);
			this.faceSceneKey = scene.key;
		}
		gl.depthMask(true);
		gl.stencilMask(255);
		gl.clearDepth(1);
		gl.clearStencil(0);
		gl.clear(gl.DEPTH_BUFFER_BIT | gl.STENCIL_BUFFER_BIT);
		gl.enable(gl.DEPTH_TEST);
		gl.enable(gl.STENCIL_TEST);
		gl.uniform1f(this.meshUniformDepthBias, Math.max(.02, .0025 * heightScale));
		scene.faces.forEach((face, index) => {
			const ref = index % 255 + 1;
			if (face.holeCount > 0) {
				gl.disable(gl.DEPTH_TEST);
				gl.depthMask(false);
				gl.stencilFunc(gl.ALWAYS, ref, 255);
				gl.stencilOp(gl.KEEP, gl.KEEP, gl.REPLACE);
				gl.drawArrays(gl.TRIANGLES, face.holeStart, face.holeCount);
				gl.enable(gl.DEPTH_TEST);
			}
			gl.depthMask(true);
			gl.depthFunc(gl.LESS);
			gl.stencilFunc(gl.NOTEQUAL, ref, 255);
			gl.stencilOp(gl.KEEP, gl.KEEP, gl.KEEP);
			gl.drawArrays(gl.TRIANGLES, face.fanStart, face.fanCount);
		});
		gl.disable(gl.STENCIL_TEST);
		gl.uniform1f(this.meshUniformDepthBias, 0);
		gl.depthFunc(gl.LEQUAL);
		gl.depthMask(false);
		return true;
	}
};
//#endregion
//#region src/components/visualizer/pendolo/PendoloClockworkCanvas.tsx
var import_jsx_runtime = require_jsx_runtime();
/**
* PendoloClockworkCanvas: Renders dynamic wireframe clockwork gear train background.
* PendoloClockworkCanvas: Wireframe clockwork gear train.
* Prefers WebGL2; falls back to Canvas2D when unavailable.
*/
var PendoloClockworkCanvas = ({ centerX, centerY, viewportWidth, viewportHeight, baseRadius, lyricRingRadius, escapementAngleMotionValue, audioBassMotionValue, audioBass = .18, primaryTextColor, accentTextColor, backgroundColor = "#000000", showGearDecor, showCenterGradient = true, showCover = false, coverUrl = null, enableLineGlow = false, paused = false, motionProfile, beatFxRef, renderScale = 1, antialias = true, mirrored = false, projection, parallaxScalePx = 0, depthStencil = false, onBackendChange }) => {
	const webglCanvasRef = (0, import_react.useRef)(null);
	const canvas2dRef = (0, import_react.useRef)(null);
	const rendererRef = (0, import_react.useRef)(null);
	const useWebglRef = (0, import_react.useRef)(false);
	const lastBackendRef = (0, import_react.useRef)(null);
	const onBackendChangeRef = (0, import_react.useRef)(onBackendChange);
	onBackendChangeRef.current = onBackendChange;
	const motionStateRef = (0, import_react.useRef)(createPendoloClockworkMotionState());
	const lastTimestampRef = (0, import_react.useRef)(null);
	const coverImageRef = (0, import_react.useRef)(null);
	const coverNeeds2dRef = (0, import_react.useRef)(false);
	const noCorsCoverOriginsRef = (0, import_react.useRef)(/* @__PURE__ */ new Set());
	const beatCounterRef = (0, import_react.useRef)(createPendoloBeatCounter());
	const beatTriggersRef = (0, import_react.useRef)(readPendoloBeatTriggers(createPendoloBeatCounter()));
	const beatInputRef = (0, import_react.useRef)({
		beats: 0,
		downbeats: 0,
		beatGain: 0,
		downbeatGain: 0
	});
	const beatFxFrameRef = (0, import_react.useRef)(null);
	const waveScratchRef = (0, import_react.useRef)(null);
	const contentBox = (0, import_react.useMemo)(() => resolvePendoloClockworkBox(centerX, centerY, baseRadius, lyricRingRadius, viewportWidth, viewportHeight, showCenterGradient, mirrored, Boolean(projection && !projection.flat)), [
		baseRadius,
		centerX,
		centerY,
		lyricRingRadius,
		mirrored,
		projection,
		showCenterGradient,
		viewportHeight,
		viewportWidth
	]);
	const projectionMatrix = mirrored || projection && !projection.flat ? projection?.matrix ?? null : null;
	const propsRef = (0, import_react.useRef)({
		contentBox,
		centerX,
		centerY,
		baseRadius,
		lyricRingRadius,
		audioBass,
		primaryTextColor,
		accentTextColor,
		backgroundColor,
		showGearDecor,
		showCenterGradient,
		showCover,
		coverUrl,
		enableLineGlow,
		paused,
		motionProfile,
		renderScale,
		projectionMatrix,
		projectionPerspective: Boolean(projection && !projection.flat),
		mirrored,
		parallaxScalePx: projection && !projection.flat ? parallaxScalePx : 0,
		parallaxLift: projection?.lift,
		parallaxInvFocal: projection?.invFocal
	});
	(0, import_react.useEffect)(() => {
		propsRef.current = {
			contentBox,
			centerX,
			centerY,
			baseRadius,
			lyricRingRadius,
			audioBass,
			primaryTextColor,
			accentTextColor,
			backgroundColor,
			showGearDecor,
			showCenterGradient,
			showCover,
			coverUrl,
			enableLineGlow,
			paused,
			motionProfile,
			renderScale,
			projectionMatrix,
			projectionPerspective: Boolean(projection && !projection.flat),
			mirrored,
			parallaxScalePx: projection && !projection.flat ? parallaxScalePx : 0,
			parallaxLift: projection?.lift,
			parallaxInvFocal: projection?.invFocal
		};
	}, [
		projectionMatrix,
		projection,
		mirrored,
		parallaxScalePx,
		contentBox,
		centerX,
		centerY,
		baseRadius,
		lyricRingRadius,
		audioBass,
		primaryTextColor,
		accentTextColor,
		backgroundColor,
		showGearDecor,
		showCenterGradient,
		showCover,
		coverUrl,
		enableLineGlow,
		paused,
		motionProfile,
		renderScale
	]);
	(0, import_react.useEffect)(() => {
		if (showGearDecor !== "none" || showCenterGradient || showCover) return;
		lastBackendRef.current = null;
		onBackendChangeRef.current?.(true);
	}, [
		showGearDecor,
		showCenterGradient,
		showCover
	]);
	(0, import_react.useEffect)(() => {
		coverImageRef.current = null;
		coverNeeds2dRef.current = false;
		if (!showCover || !coverUrl) return void 0;
		let origin = "";
		try {
			origin = new URL(coverUrl, window.location.href).origin;
		} catch {
			origin = "";
		}
		coverNeeds2dRef.current = noCorsCoverOriginsRef.current.has(origin);
		let cancelled = false;
		let img = null;
		const load = (crossOrigin) => {
			const next = new Image();
			if (crossOrigin) next.crossOrigin = "anonymous";
			next.onload = () => {
				if (cancelled) return;
				coverImageRef.current = next;
				coverNeeds2dRef.current = !crossOrigin;
				if (crossOrigin) noCorsCoverOriginsRef.current.delete(origin);
				else noCorsCoverOriginsRef.current.add(origin);
			};
			next.onerror = () => {
				if (cancelled) return;
				if (crossOrigin) load(false);
				else {
					coverImageRef.current = null;
					coverNeeds2dRef.current = false;
				}
			};
			next.src = coverUrl;
			img = next;
		};
		load(true);
		return () => {
			cancelled = true;
			if (img) {
				img.onload = null;
				img.onerror = null;
			}
		};
	}, [coverUrl, showCover]);
	(0, import_react.useEffect)(() => {
		const webglCanvas = webglCanvasRef.current;
		if (rendererRef.current && rendererRef.current.canvas !== webglCanvas) {
			rendererRef.current.release();
			rendererRef.current = null;
			useWebglRef.current = false;
		}
		if (showGearDecor === "none" && !showCenterGradient && !showCover) return void 0;
		const attachRenderer = () => {
			if (!webglCanvas || rendererRef.current) return;
			const created = new PendoloClockworkRenderer(webglCanvas, antialias, depthStencil);
			if (created.isReady) {
				rendererRef.current = created;
				useWebglRef.current = true;
				if (canvas2dRef.current) canvas2dRef.current.style.visibility = "hidden";
			} else {
				created.release();
				useWebglRef.current = false;
				webglCanvas.style.visibility = "hidden";
				if (canvas2dRef.current) canvas2dRef.current.style.visibility = "visible";
			}
		};
		attachRenderer();
		const handleContextLost = (event) => {
			event.preventDefault();
			rendererRef.current?.dispose();
			rendererRef.current = null;
			useWebglRef.current = false;
		};
		const handleContextRestored = () => attachRenderer();
		webglCanvas?.addEventListener("webglcontextlost", handleContextLost);
		webglCanvas?.addEventListener("webglcontextrestored", handleContextRestored);
		let animationFrameId = 0;
		const render = (timestamp) => {
			const p = propsRef.current;
			if (p.showGearDecor === "none" && !p.showCenterGradient && !p.showCover) return;
			if (lastTimestampRef.current === null) lastTimestampRef.current = timestamp;
			const dt = Math.min((timestamp - lastTimestampRef.current) / 1e3, .05);
			lastTimestampRef.current = timestamp;
			const rawBass = audioBassMotionValue ? audioBassMotionValue.get() : p.audioBass;
			const gearBeats = beatFxRef?.current.active && getBeatEffectStrength(BEAT_EFFECT_IDS.pendoloGearBeats) > 0;
			const beatFx = beatFxRef?.current.active ? beatFxRef.current : null;
			let beatInput = null;
			if (gearBeats) {
				const triggers = readPendoloBeatTriggers(beatCounterRef.current, beatTriggersRef.current);
				beatInput = beatInputRef.current;
				beatInput.beats = triggers.beats;
				beatInput.downbeats = triggers.downbeats;
				beatInput.beatGain = triggers.beatGain;
				beatInput.downbeatGain = triggers.downbeatGain;
			} else beatCounterRef.current.synced = false;
			const motion = stepPendoloClockworkMotion(motionStateRef.current, dt, rawBass, p.paused, p.motionProfile, beatInput);
			const escapementAngle = escapementAngleMotionValue.get();
			const box = p.contentBox;
			const frame = {
				centerX: p.centerX - box.left,
				centerY: p.centerY - box.top,
				baseRadius: p.baseRadius,
				lyricRingRadius: p.lyricRingRadius,
				escapementAngle,
				phase: motion.phase,
				bassOscillation: motion.bassOscillation,
				secondGearAngle: motion.secondGearAngle,
				transBeatAngle: motion.transBeatAngle,
				primaryTextColor: p.primaryTextColor,
				accentTextColor: p.accentTextColor,
				backgroundColor: p.backgroundColor || "#000000",
				showGearDecor: p.showGearDecor,
				showCenterGradient: p.showCenterGradient,
				showCover: p.showCover,
				coverImage: coverImageRef.current,
				projection: p.projectionMatrix,
				projectionPerspective: p.projectionPerspective,
				mirrored: p.mirrored,
				parallaxScalePx: p.parallaxScalePx,
				parallaxLift: p.parallaxLift,
				parallaxInvFocal: p.parallaxInvFocal
			};
			let fxFrame = null;
			if (beatFx && !(beatFx.wave === null && isPendoloBeatFxIdle(beatFx.state, beatFx.now))) {
				fxFrame = beatFxFrameRef.current ?? {
					jewelFlare: 0,
					smallJewelFlare: 0,
					tickDialLight: 0,
					outerDialLight: 0,
					sparks: beatFx.state.sparks,
					offsetX: 0,
					offsetY: 0,
					wave: null,
					color: beatFx.color
				};
				beatFxFrameRef.current = fxFrame;
				fxFrame.jewelFlare = beatFx.state.jewelFlare;
				fxFrame.smallJewelFlare = beatFx.state.smallJewelFlare;
				fxFrame.tickDialLight = beatFx.state.tickDialLight;
				fxFrame.outerDialLight = beatFx.state.outerDialLight;
				fxFrame.sparks = beatFx.state.sparks;
				fxFrame.offsetX = box.left;
				fxFrame.offsetY = box.top;
				fxFrame.wave = beatFx.wave;
				fxFrame.color = beatFx.color;
			}
			const width = box.width;
			const height = box.height;
			if (width <= 0 || height <= 0) {
				animationFrameId = window.requestAnimationFrame(render);
				return;
			}
			const dpr = resolveLyricPixelRatio(window.devicePixelRatio || 1, p.renderScale);
			const renderer = rendererRef.current;
			if (useWebglRef.current && !renderer?.isReady) useWebglRef.current = false;
			const coverNeeds2d = Boolean(frame.showCover && (coverNeeds2dRef.current || renderer?.isCoverRejected(frame.coverImage)));
			const drawWebgl = Boolean(useWebglRef.current && renderer && !coverNeeds2d);
			if (lastBackendRef.current !== drawWebgl) {
				lastBackendRef.current = drawWebgl;
				onBackendChangeRef.current?.(drawWebgl);
			}
			if (drawWebgl && renderer) {
				if (webglCanvasRef.current) webglCanvasRef.current.style.visibility = "visible";
				if (canvas2dRef.current) canvas2dRef.current.style.visibility = "hidden";
				renderer.draw({
					input: frame,
					cssWidth: width,
					cssHeight: height,
					dpr,
					beatFx: fxFrame
				});
			} else {
				if (webglCanvasRef.current) webglCanvasRef.current.style.visibility = "hidden";
				const canvas = canvas2dRef.current;
				if (!canvas) {
					animationFrameId = window.requestAnimationFrame(render);
					return;
				}
				canvas.style.visibility = "visible";
				const ctx = canvas.getContext("2d");
				if (!ctx) {
					animationFrameId = window.requestAnimationFrame(render);
					return;
				}
				const pixelWidth = Math.round(width * dpr);
				const pixelHeight = Math.round(height * dpr);
				if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
					canvas.width = pixelWidth;
					canvas.height = pixelHeight;
				}
				ctx.save();
				ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
				ctx.clearRect(0, 0, width, height);
				const applyDialTransform = () => {
					const m = frame.projection;
					if (!m) return;
					ctx.translate(frame.centerX, frame.centerY);
					ctx.transform(m[0], m[3], m[1], m[4], 0, 0);
					ctx.translate(-frame.centerX, -frame.centerY);
				};
				ctx.save();
				applyDialTransform();
				drawPendoloClockwork2d(ctx, frame);
				ctx.restore();
				if (fxFrame) {
					if (fxFrame.wave) {
						waveScratchRef.current ??= document.createElement("canvas");
						drawPendoloWaveLens2d(ctx, canvas, waveScratchRef.current, frame, fxFrame.wave, fxFrame.color, width, height);
					}
					ctx.save();
					applyDialTransform();
					drawPendoloBeatFxOverlay2d(ctx, frame, fxFrame);
					ctx.restore();
				}
				ctx.restore();
			}
			animationFrameId = window.requestAnimationFrame(render);
		};
		animationFrameId = window.requestAnimationFrame(render);
		return () => {
			if (animationFrameId) window.cancelAnimationFrame(animationFrameId);
			webglCanvas?.removeEventListener("webglcontextlost", handleContextLost);
			webglCanvas?.removeEventListener("webglcontextrestored", handleContextRestored);
		};
	}, [
		showGearDecor,
		showCenterGradient,
		showCover,
		audioBassMotionValue,
		escapementAngleMotionValue,
		beatFxRef,
		antialias,
		depthStencil
	]);
	(0, import_react.useEffect)(() => () => {
		rendererRef.current?.release();
		rendererRef.current = null;
	}, []);
	if (showGearDecor === "none" && !showCenterGradient && !showCover) return null;
	const canvasClass = "absolute inset-0 w-full h-full pointer-events-none";
	const boxStyle = {
		left: `${contentBox.left}px`,
		top: `${contentBox.top}px`,
		width: `${contentBox.width}px`,
		height: `${contentBox.height}px`,
		zIndex: 1
	};
	const lineGlow = enableLineGlow ? `drop-shadow(0 0 4px ${colorWithAlpha(accentTextColor, .65)}) drop-shadow(0 0 12px ${colorWithAlpha(accentTextColor, .3)})` : void 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "absolute pointer-events-none",
		style: boxStyle,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
			ref: webglCanvasRef,
			className: canvasClass,
			style: { filter: lineGlow },
			"aria-hidden": "true"
		}, `${antialias ? "msaa" : "plain"}${depthStencil ? "-depth" : ""}`), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
			ref: canvas2dRef,
			className: canvasClass,
			style: {
				visibility: "hidden",
				filter: lineGlow
			},
			"aria-hidden": "true"
		})]
	});
};
//#endregion
//#region src/components/visualizer/pendolo/pendoloGeometry.ts
/** 轮心的屏幕横坐标：wheelCenterX 原样从左边缘量，镜像时从右边缘量。 */
var resolvePendoloWheelCenterX = (viewportWidth, tuning) => tuning.mirrorLayout === true ? viewportWidth * (1 - tuning.wheelCenterX) : viewportWidth * tuning.wheelCenterX;
/**
* Calculates wheel geometry and placement for lyric lines along the pendulum escapement arc.
*/
function calculatePendoloWheelLayout(lines, targetLineIndex, escapementAngleOffsetRad, viewportWidth, viewportHeight, tuning, radiusOffsetPx = 0, lineBlockHeights) {
	const mirrored = tuning.mirrorLayout === true;
	const centerX = resolvePendoloWheelCenterX(viewportWidth, tuning);
	const sideSign = mirrored ? -1 : 1;
	const centerY = viewportHeight * tuning.wheelCenterY;
	const baseRadius = Math.min(viewportWidth, viewportHeight) * tuning.arcRadius + radiusOffsetPx;
	const angleStepRad = tuning.arcAngleDeg * Math.PI / 180 / Math.max(1, 8);
	const activeIndex = Number.isInteger(targetLineIndex) && targetLineIndex >= 0 && targetLineIndex < lines.length ? targetLineIndex : -1;
	const hasActive = activeIndex >= 0;
	const items = [];
	const centerRef = Math.max(0, Math.min(lines.length - 1, Math.floor(targetLineIndex >= 0 ? targetLineIndex : 0)));
	const windowStart = Math.max(0, centerRef - 8);
	const windowEnd = Math.min(lines.length - 1, centerRef + 8);
	const visualAngles = /* @__PURE__ */ new Map();
	if (Number.isInteger(targetLineIndex) && targetLineIndex >= windowStart && targetLineIndex <= windowEnd) {
		const activeIndex = targetLineIndex;
		visualAngles.set(activeIndex, 0);
		for (let index = activeIndex + 1; index <= windowEnd; index += 1) {
			const previousHeight = lineBlockHeights?.[index - 1] ?? 0;
			const currentHeight = lineBlockHeights?.[index] ?? 0;
			const spacing = Math.max(angleStepRad, (previousHeight + currentHeight + 24) / (2 * baseRadius));
			visualAngles.set(index, (visualAngles.get(index - 1) ?? 0) + spacing);
		}
		for (let index = activeIndex - 1; index >= windowStart; index -= 1) {
			const nextHeight = lineBlockHeights?.[index + 1] ?? 0;
			const currentHeight = lineBlockHeights?.[index] ?? 0;
			const spacing = Math.max(angleStepRad, (nextHeight + currentHeight + 24) / (2 * baseRadius));
			visualAngles.set(index, (visualAngles.get(index + 1) ?? 0) - spacing);
		}
	}
	for (let i = windowStart; i <= windowEnd; i++) {
		const line = lines[i];
		if (!line) continue;
		const distanceIndex = i - targetLineIndex;
		const rawAngleRad = (visualAngles.get(i) ?? distanceIndex * angleStepRad) + escapementAngleOffsetRad;
		if (Math.abs(rawAngleRad) >= Math.PI / 2) continue;
		const x = centerX + sideSign * baseRadius * Math.cos(rawAngleRad);
		const y = centerY + baseRadius * Math.sin(rawAngleRad);
		const isActive = hasActive && i === activeIndex;
		const absDistance = Math.abs(distanceIndex);
		const alpha = Math.max(.12, Math.pow(Math.cos(rawAngleRad * .75), 2.5) * (1 - absDistance * .18));
		const scale = isActive ? tuning.activeScale : Math.max(.7, 1 - absDistance * .08);
		items.push({
			line,
			index: i,
			angleRad: rawAngleRad,
			angleDeg: rawAngleRad * 180 / Math.PI,
			x,
			y,
			isActive,
			distanceFromActive: absDistance,
			alpha,
			scale
		});
	}
	return items;
}
//#endregion
//#region src/components/visualizer/pendolo/pendoloTextLayout.ts
/** Builds stable visual lines so timed fills and vertical spacing share one wrap result. */
var buildPendoloTextLayout = (text, fontSpec, maxWidth, lineHeight) => {
	const prepared = prepareWithSegments(text || " ", fontSpec, { whiteSpace: "pre-wrap" });
	const layout = layoutWithLines(prepared, Math.max(1, maxWidth), lineHeight);
	let graphemeCursor = 0;
	const lines = layout.lines.map((line) => {
		const graphemeCount = splitLyricGraphemes(line.text).length;
		const result = {
			text: line.text,
			width: line.width,
			graphemeStart: graphemeCursor,
			graphemeEnd: graphemeCursor + graphemeCount
		};
		graphemeCursor += graphemeCount;
		return result;
	});
	return {
		lines,
		lineHeight,
		height: Math.max(lines.length, 1) * lineHeight
	};
};
//#endregion
//#region src/components/visualizer/pendolo/pendoloColorRuns.ts
/** Coalesces adjacent graphemes with the same resolved color into one shaping-safe text run. */
var buildPendoloColorRuns = (text, graphemeStart, tokenColors, fallbackColor) => {
	const runs = [];
	splitLyricGraphemes(text).forEach((grapheme, localIndex) => {
		const color = tokenColors.get(String(graphemeStart + localIndex)) ?? fallbackColor;
		const previous = runs[runs.length - 1];
		if (previous?.color === color) {
			previous.text += grapheme;
			return;
		}
		runs.push({
			key: `${graphemeStart + localIndex}-${color}`,
			text: grapheme,
			color
		});
	});
	return runs;
};
//#endregion
//#region src/components/visualizer/pendolo/PendoloActiveLyricSweep.tsx
var PendoloSweepLine = ({ layoutLine, timings, currentTime, fontPx, fontSpec, lineHeight, lineEndTime, primaryTextColor, colorRuns, glowFilter, glowPaddingPx }) => {
	const graphemeOffsets = (0, import_react.useMemo)(() => measureMonetGraphemeOffsets(layoutLine.text, fontPx, fontSpec), [
		fontPx,
		fontSpec,
		layoutLine.text
	]);
	const fillWidth = useTransform(currentTime, (latest) => {
		const fullWidth = graphemeOffsets[graphemeOffsets.length - 1] ?? layoutLine.width;
		if (timings.length === 0) return latest >= lineEndTime ? fullWidth : 0;
		if (latest <= timings[0].startTime) return 0;
		for (let index = 0; index < timings.length; index += 1) {
			const timing = timings[index];
			const startWidth = graphemeOffsets[index] ?? 0;
			const endWidth = graphemeOffsets[index + 1] ?? startWidth;
			if (latest < timing.startTime) return startWidth;
			if (latest <= timing.endTime) return startWidth + (endWidth - startWidth) * ((latest - timing.startTime) / Math.max(.001, timing.endTime - timing.startTime));
		}
		return fullWidth;
	});
	const maskImage = useTransform(fillWidth, (width) => {
		const edgeSoftness = Math.min(Math.max(fontPx * .42, 8), 16);
		const paddedFillWidth = glowPaddingPx + width;
		return `linear-gradient(90deg, #000 0px, #000 ${Math.max(paddedFillWidth - edgeSoftness, 0)}px, rgba(0, 0, 0, 0.84) ${paddedFillWidth}px, transparent ${paddedFillWidth + edgeSoftness}px)`;
	});
	const fillOpacity = useTransform(currentTime, (latest) => latest < (timings[0]?.startTime ?? lineEndTime) ? 0 : 1);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: "relative block whitespace-pre overflow-visible",
		style: {
			width: `${layoutLine.width}px`,
			height: `${lineHeight}px`
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			style: { color: colorWithAlpha(primaryTextColor, .52) },
			children: colorRuns.map((run) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: run.text }, run.key))
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			"aria-hidden": true,
			className: "pointer-events-none absolute inset-0 block whitespace-pre overflow-visible",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "absolute block whitespace-pre overflow-visible",
				style: {
					inset: `${-glowPaddingPx}px`,
					filter: glowFilter
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
					className: "absolute inset-0 block whitespace-pre",
					style: {
						boxSizing: "border-box",
						padding: `${glowPaddingPx}px`,
						opacity: fillOpacity,
						WebkitMaskImage: maskImage,
						maskImage,
						WebkitMaskSize: "100% 100%",
						maskSize: "100% 100%",
						WebkitMaskRepeat: "no-repeat",
						maskRepeat: "no-repeat"
					},
					children: colorRuns.map((run) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						style: { color: run.color },
						children: run.text
					}, run.key))
				})
			})
		})]
	});
};
/** Draws a wrapped Monet-style timed text sweep without its glow treatment. */
var PendoloActiveLyricSweep = ({ line, currentTime, fontFamily, fontWeight, maxWidth, primaryTextColor, accentTextColor, fontPx = 28, wordColors, isChorus = false, accentMix = .32, chorusGlowMultiplier = 0, alignRight = false, alignCenter = false }) => {
	const text = line.fullText;
	const fontSpec = `${fontWeight} ${fontPx}px ${fontFamily}`;
	const graphemeTimings = (0, import_react.useMemo)(() => buildLineGraphemeTimeline(line), [line]);
	const matchers = (0, import_react.useMemo)(() => prepareWordColorMatchers(wordColors ?? [], true), [wordColors]);
	const wordColorRanges = (0, import_react.useMemo)(() => buildWordColorRangesFromMatchers(text, matchers), [text, matchers]);
	const charTokens = (0, import_react.useMemo)(() => {
		let cursor = 0;
		return splitLyricGraphemes(text).map((char, index) => {
			const startOffset = cursor;
			cursor += char.length;
			return {
				key: String(index),
				timed: true,
				startOffset,
				endOffset: cursor
			};
		});
	}, [text]);
	const tokenColors = (0, import_react.useMemo)(() => resolveTokenColorMap(charTokens, wordColorRanges), [charTokens, wordColorRanges]);
	const lineHeight = Math.round(fontPx * 1.2);
	const textLayout = (0, import_react.useMemo)(() => buildPendoloTextLayout(text, fontSpec, maxWidth, lineHeight), [
		fontSpec,
		lineHeight,
		maxWidth,
		text
	]);
	const fillColor = mixColors(primaryTextColor, accentTextColor, accentMix);
	const colorRunsByLine = (0, import_react.useMemo)(() => textLayout.lines.map((layoutLine) => buildPendoloColorRuns(layoutLine.text, layoutLine.graphemeStart, tokenColors, fillColor)), [
		fillColor,
		textLayout.lines,
		tokenColors
	]);
	const glowFilter = isChorus ? `drop-shadow(0 0 ${Math.round(fontPx * .3 * chorusGlowMultiplier)}px ${colorWithAlpha(fillColor, .72)}) drop-shadow(0 0 ${Math.round(fontPx * .62 * chorusGlowMultiplier)}px ${colorWithAlpha(accentTextColor, .28)})` : void 0;
	const glowPaddingPx = isChorus ? Math.ceil(fontPx * .7 * chorusGlowMultiplier + 10) : 0;
	const textLayoutStyle = {
		fontSize: `${fontPx}px`,
		lineHeight: `${lineHeight}px`,
		width: `${maxWidth}px`,
		...alignCenter || alignRight ? {
			display: "flex",
			flexDirection: "column",
			alignItems: alignCenter ? "center" : "flex-end"
		} : null
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "block",
		style: textLayoutStyle,
		children: textLayout.lines.map((layoutLine, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PendoloSweepLine, {
			layoutLine,
			timings: graphemeTimings.slice(layoutLine.graphemeStart, layoutLine.graphemeEnd),
			currentTime,
			fontPx,
			fontSpec,
			lineHeight: textLayout.lineHeight,
			lineEndTime: line.endTime,
			primaryTextColor,
			colorRuns: colorRunsByLine[index] ?? [],
			glowFilter,
			glowPaddingPx
		}, `${layoutLine.graphemeStart}-${layoutLine.graphemeEnd}`))
	});
};
//#endregion
//#region src/components/visualizer/pendolo/pendoloSubtitleTracks.ts
/** Subtitle row font size at the focal / non-focal state, before the user's subtitle scale. */
var FOCAL_SUBTITLE_PX = 16;
var IDLE_SUBTITLE_PX = 12;
/** Gap between the lyric and the first subtitle row, in em of that row's own font size. */
var LEAD_TRACK_GAP_EM = .25;
/** Fallback weight for the first row when the theme sets none (the second row uses SECONDARY_TRACK_FONT_WEIGHT_FALLBACK). */
var LEAD_TRACK_FONT_WEIGHT_FALLBACK = 500;
var SUBTITLE_LINE_HEIGHT_RATIO = 1.5;
var READABLE_TEXT_PATTERN = /[\p{L}\p{N}]/u;
var isPendoloReadableSubtitle = (text) => READABLE_TEXT_PATTERN.test(text);
/**
* Resolves the subtitle rows for one wheel line. The first row keeps the original single-row look;
* the second row (only in 'both' with two distinct readable texts) is smaller, quieter and spaced below it.
*/
var resolvePendoloSubtitleTracks = (line, { mode, hidden, focal, subtitleFontScale }) => {
	if (hidden) return [];
	const basePx = (focal ? FOCAL_SUBTITLE_PX : IDLE_SUBTITLE_PX) * subtitleFontScale;
	return resolveLyricSubtitleTracks(line, mode, isPendoloReadableSubtitle).map((track, index) => {
		const isSecondary = index > 0;
		const fontPx = Math.round(isSecondary ? basePx * SECONDARY_TRACK_SIZE_FACTOR : basePx);
		return {
			role: track.role,
			text: track.text,
			fontPx,
			lineHeightPx: fontPx * SUBTITLE_LINE_HEIGHT_RATIO,
			fontWeightFallback: isSecondary ? 400 : LEAD_TRACK_FONT_WEIGHT_FALLBACK,
			gapEm: isSecondary ? SECONDARY_TRACK_GAP_EM : LEAD_TRACK_GAP_EM,
			opacityFactor: isSecondary ? SECONDARY_TRACK_OPACITY : 1
		};
	});
};
/** pretext font spec for a row; `fontWeight` must be the resolved (theme or fallback) weight the DOM row uses. */
var buildPendoloSubtitleFontSpec = (track, fontWeight, fontFamily) => `${fontWeight} ${track.fontPx}px ${fontFamily}`;
/** Total height of the stacked rows: each row's wrapped text height plus its own top gap. `measureText` returns the text-only height. */
var sumPendoloSubtitleTrackHeights = (tracks, measureText) => {
	let total = 0;
	for (const track of tracks) total += measureText(track) + track.gapEm * track.fontPx;
	return total;
};
//#endregion
//#region src/components/visualizer/pendolo/pendoloMotionProfile.ts
var PENDOLO_MOTION_PROFILES = {
	calm: {
		balanceSpeedMultiplier: .72,
		balanceAmplitudeMultiplier: .58,
		bassResponseMultiplier: .62,
		escapementSpringMultiplier: .72,
		escapementDampingMultiplier: 1.2,
		chorusHaloOpacity: .22,
		chorusHaloScale: 1.012,
		chorusGlowMultiplier: .72,
		chorusTransitionDuration: .52
	},
	normal: {
		balanceSpeedMultiplier: 1,
		balanceAmplitudeMultiplier: 1,
		bassResponseMultiplier: 1,
		escapementSpringMultiplier: 1,
		escapementDampingMultiplier: 1,
		chorusHaloOpacity: .34,
		chorusHaloScale: 1.026,
		chorusGlowMultiplier: 1,
		chorusTransitionDuration: .42
	},
	chaotic: {
		balanceSpeedMultiplier: 1.3,
		balanceAmplitudeMultiplier: 1.42,
		bassResponseMultiplier: 1.38,
		escapementSpringMultiplier: 1.3,
		escapementDampingMultiplier: .84,
		chorusHaloOpacity: .5,
		chorusHaloScale: 1.045,
		chorusGlowMultiplier: 1.42,
		chorusTransitionDuration: .3
	}
};
/** Resolves the stable visual parameters for Pendolo's theme-level animation intensity. */
var resolvePendoloMotionProfile = (intensity) => intensity === "calm" || intensity === "chaotic" ? PENDOLO_MOTION_PROFILES[intensity] : PENDOLO_MOTION_PROFILES.normal;
/** Keeps chorus emphasis limited to the lyric line currently being sung. */
var resolvePendoloChorusPresentation = (isChorus, isPlaybackActive, profile) => {
	const isActive = Boolean(isChorus && isPlaybackActive);
	return {
		isActive,
		accentMix: isActive ? .58 : .32,
		haloOpacity: isActive ? profile.chorusHaloOpacity : 0,
		haloScale: isActive ? profile.chorusHaloScale : 1,
		glowMultiplier: isActive ? profile.chorusGlowMultiplier : 0,
		transitionDuration: profile.chorusTransitionDuration
	};
};
//#endregion
//#region src/components/visualizer/pendolo/pendoloTimeline.ts
/** Resolves the wheel anchor when playback is outside an actively timed lyric line. */
var resolvePendoloFallbackAnchorIndex = (lines, currentLineIndex, lastValidLineIndex, hasObservedLine, currentTime) => {
	if (currentLineIndex >= 0 && currentLineIndex < lines.length) return currentLineIndex;
	if (!hasObservedLine) return -1;
	const finalLine = lines.at(-1);
	const finalRenderEndTime = finalLine?.renderHints?.renderEndTime ?? finalLine?.endTime;
	if (finalRenderEndTime !== void 0 && currentTime > finalRenderEndTime) return lines.length;
	return lastValidLineIndex + .5;
};
var PENDOLO_VISIBLE_ARC_DEG = 110;
var PENDOLO_EDGE_FADE_DEG = 28;
/** Fades a lyric in only when its unwrapped wheel angle reaches the visible right-hand arc. */
var resolvePendoloRotatingLineOpacity = (baseAngleDeg, wheelRotationDeg, baseOpacity) => {
	const visibleAngleDeg = Math.abs(baseAngleDeg + wheelRotationDeg);
	if (visibleAngleDeg >= PENDOLO_VISIBLE_ARC_DEG) return 0;
	return baseOpacity * Math.min(1, (PENDOLO_VISIBLE_ARC_DEG - visibleAngleDeg) / PENDOLO_EDGE_FADE_DEG);
};
//#endregion
//#region src/components/visualizer/pendolo/PendoloRotatingLine.tsx
var PENDOLO_STAND_HIDE_DEG = 75;
var resolvePendoloStandEdgeFade = (angleDeg) => Math.max(0, Math.min(1, (PENDOLO_STAND_HIDE_DEG - Math.abs(angleDeg)) / 10));
/** Keeps lyrics hidden outside the unwrapped visible arc while the wheel preserves its full rotation. */
var PendoloRotatingLine = ({ wheelRotationDeg, mirrored = false, railWidth = 0, baseAngleDeg, baseOpacity, left, top, hubX = 0, hubY = 0, waveRadius, waveBand, waveStrength, waveX, waveY, standUp, fontFamily, fontWeight, canSeek, onClick, children }) => {
	const lensInputs = waveRadius && waveBand && waveStrength ? waveX && waveY ? [
		waveRadius,
		waveBand,
		waveStrength,
		waveX,
		waveY,
		wheelRotationDeg
	] : [
		waveRadius,
		waveBand,
		waveStrength
	] : null;
	const resolveLens = (values) => {
		let originX = 0;
		let originY = 0;
		if (values.length > 3 && (values[3] !== 0 || values[4] !== 0)) {
			const turn = -values[5] * Math.PI / 180;
			originX = values[3] * Math.cos(turn) - values[4] * Math.sin(turn);
			originY = values[3] * Math.sin(turn) + values[4] * Math.cos(turn);
		}
		return resolvePendoloLineWave(left - hubX - originX, top - hubY - originY, values[0], values[1], values[2]);
	};
	const opacity = useTransform(lensInputs ? [wheelRotationDeg, ...lensInputs] : [wheelRotationDeg], ([rotationDeg, ...lens]) => {
		const unmirrored = mirrored ? -rotationDeg : rotationDeg;
		let base = resolvePendoloRotatingLineOpacity(baseAngleDeg, unmirrored, baseOpacity);
		if (standUp) base *= resolvePendoloStandEdgeFade(baseAngleDeg + unmirrored);
		return lens.length ? resolvePendoloLitOpacity(base, resolveLens(lens).light) : base;
	});
	const standPointerEvents = useTransform(opacity, (value) => value < .01 ? "none" : "auto");
	const x = useTransform(lensInputs ?? [wheelRotationDeg], (values) => lensInputs ? resolveLens(values).x : 0);
	const y = useTransform(lensInputs ?? [wheelRotationDeg], (values) => lensInputs ? resolveLens(values).y : 0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		className: `absolute pointer-events-auto ${canSeek ? "cursor-pointer" : ""}`,
		style: {
			...mirrored ? { right: railWidth - left } : { left },
			top,
			transformOrigin: `${mirrored ? "right" : "left"} ${standUp ? "top" : "center"}`,
			x,
			y,
			...standUp ? {
				rotate: standUp.rotationDeg,
				rotateX: standUp.tiltDeg
			} : null,
			pointerEvents: standUp ? standPointerEvents : "auto",
			opacity,
			fontFamily,
			fontWeight
		},
		onClick,
		children
	});
};
var PendoloRotatingLine_default = import_react.memo(PendoloRotatingLine);
//#endregion
//#region src/components/visualizer/pendolo/usePendoloBeatFx.ts
/** How far the shockwave (and its halo) reaches: past the far corner of the viewport, wherever the wheel sits. */
var resolvePendoloWaveReach = (layout) => Math.hypot(Math.max(layout.centerX, layout.viewportWidth - layout.centerX), Math.max(layout.centerY, layout.viewportHeight - layout.centerY)) * 1.05;
/** A jump further than this (a seek) repositions without firing what it skipped. */
var DRUM_MAX_STEP_SECONDS = .25;
/** A snare at least this strong tilts the head toward where it struck, up to DRUM_TILT_PX. */
var DRUM_TILT_SHARE = .4;
var DRUM_TILT_PX = 10;
var DRUM_TILT_HZ = 8;
/** A kick swells the whole head by up to this share, wobbling at DRUM_BREATH_HZ, settling over DRUM_BREATH_SECONDS. */
var DRUM_BREATH = .035;
var DRUM_BREATH_HZ = 6;
var DRUM_BREATH_SECONDS = .15;
/** A kick at least this strong also shakes the screen, as a downbeat does. */
var DRUM_SHAKE_SHARE = .6;
/** How fast the drum-lit halo falls after a hit (time constant, seconds). */
var DRUM_GLOW_FALL_SECONDS = .15;
/** The halo's size at rest share of its full reach; a full-strength hit grows it to the whole reach. */
var DRUM_GLOW_SCALE = .55;
/** How much a hat lights the tick dial (its ticks and the ring under them), times its strength. */
var DRUM_HAT_LIGHT = .7;
/** Fills `out` with the drum hits heard since the last frame (none across a seek). */
var readDrumFrame = (hits, key, time, cursor, out) => {
	out.kick = 0;
	out.snare = 0;
	out.hat = 0;
	if (time === null) {
		cursor.time = null;
		return;
	}
	if (cursor.key !== key || cursor.time === null || time < cursor.time || time - cursor.time > DRUM_MAX_STEP_SECONDS) {
		let next = 0;
		while (next < hits.times.length && hits.times[next] <= time) next += 1;
		cursor.key = key;
		cursor.time = time;
		cursor.next = next;
		cursor.list = hits;
		return;
	}
	if (cursor.list !== hits) {
		let next = 0;
		while (next < hits.times.length && hits.times[next] <= (cursor.time ?? time)) next += 1;
		cursor.next = next;
		cursor.list = hits;
	}
	while (cursor.next < hits.times.length && hits.times[cursor.next] <= time) {
		const strength = hits.strengths[cursor.next];
		const kind = hits.kinds[cursor.next];
		if (kind === 0) out.kick = Math.max(out.kick, strength);
		else if (kind === 1) out.snare = Math.max(out.snare, strength);
		else if (kind === 2) out.hat = Math.max(out.hat, strength);
		cursor.next += 1;
	}
	cursor.time = time;
};
var usePendoloBeatFx = (enabled, layout, accentColor) => {
	const shared = (0, import_react.useRef)({
		active: false,
		state: createPendoloBeatFxState(),
		now: 0,
		wave: null,
		color: resolvePendoloBeatFxColor(accentColor)
	});
	const waveRadius = useMotionValue(0);
	const waveBand = useMotionValue(0);
	const waveStrength = useMotionValue(0);
	const shakeX = useMotionValue(0);
	const shakeY = useMotionValue(0);
	const haloScale = useMotionValue(0);
	const haloOpacity = useMotionValue(0);
	const waveX = useMotionValue(0);
	const waveY = useMotionValue(0);
	const haloX = useMotionValue(0);
	const haloY = useMotionValue(0);
	const breath = useMotionValue(1);
	const color = (0, import_react.useMemo)(() => resolvePendoloBeatFxColor(accentColor), [accentColor]);
	(0, import_react.useEffect)(() => {
		shared.current.color = color;
	}, [color]);
	const meshPoints = (0, import_react.useMemo)(() => resolvePendoloMeshPoints(layout), [
		layout.baseRadius,
		layout.centerX,
		layout.centerY,
		layout.lyricRingRadius
	]);
	const layoutRef = (0, import_react.useRef)({
		layout,
		meshPoints
	});
	layoutRef.current = {
		layout,
		meshPoints
	};
	(0, import_react.useEffect)(() => {
		const rest = () => {
			shared.current.active = false;
			shared.current.wave = null;
			shared.current.state = createPendoloBeatFxState();
			for (const value of [
				waveRadius,
				waveBand,
				waveStrength,
				shakeX,
				shakeY,
				haloScale,
				haloOpacity,
				waveX,
				waveY,
				haloX,
				haloY
			]) if (value.get() !== 0) value.set(0);
			if (breath.get() !== 1) breath.set(1);
		};
		if (!enabled) {
			rest();
			return;
		}
		const counter = createPendoloBeatCounter();
		const triggers = readPendoloBeatTriggers(counter);
		let last = null;
		let frame = 0;
		const drumCursor = {
			key: null,
			time: null,
			next: 0,
			list: null
		};
		const drumFrame = {
			kick: 0,
			snare: 0,
			hat: 0
		};
		const drumScaled = {
			kick: 0,
			snare: 0,
			hat: 0
		};
		let glow = 0;
		const tilt = {
			x: 0,
			y: 0,
			amount: 0,
			at: 0
		};
		const swell = {
			amount: 0,
			at: 0
		};
		const step = (timestamp) => {
			frame = window.requestAnimationFrame(step);
			const now = timestamp / 1e3;
			const dt = last === null ? 0 : Math.min(.05, now - last);
			last = now;
			const drumStrength = getBeatEffectStrength(BEAT_EFFECT_IDS.pendoloDrumhead);
			const heard = getBeatFxHeard();
			const known = drumStrength > 0 ? getDrumHits(heard.key) : null;
			const hits = known && (known.until === void 0 || heard.time === null || heard.time < known.until) ? known : null;
			const drumHits = hits !== null;
			if (!drumHits && true) {
				counter.synced = false;
				glow = 0;
				if (shared.current.active) rest();
				return;
			}
			const { layout: current, meshPoints: points } = layoutRef.current;
			readPendoloBeatTriggers(counter, triggers);
			if (hits) {
				readDrumFrame(hits, heard.key, heard.time, drumCursor, drumFrame);
				drumScaled.kick = drumFrame.kick * drumStrength;
				drumScaled.snare = drumFrame.snare * drumStrength;
				drumScaled.hat = drumFrame.hat * drumStrength;
				triggers.beats = 0;
				triggers.downbeats = 0;
				triggers.beatAccentGain = 0;
				triggers.downbeatAccentGain = 0;
			}
			const snareStrike = drumHits && drumFrame.snare > drumFrame.kick;
			const state = stepPendoloBeatFx(shared.current.state, triggers, {
				now,
				dt,
				beatPeriod: getBeatFxBeatPeriod(),
				meshPoints: drumHits ? [] : points,
				random: Math.random
			});
			if (drumHits) {
				glow *= Math.exp(-dt / DRUM_GLOW_FALL_SECONDS);
				const hit = Math.max(drumFrame.kick, drumFrame.snare);
				if (hit > 0) {
					const punch = resolvePendoloWavePunch(hit, drumStrength);
					glow = Math.max(glow, punch);
					state.jewelFlare = Math.max(state.jewelFlare, punch);
					state.smallJewelFlare = Math.max(state.smallJewelFlare, punch);
					state.tickDialLight = Math.max(state.tickDialLight, punch);
					state.outerDialLight = Math.max(state.outerDialLight, punch);
				}
				if (snareStrike) {
					const angle = Math.random() * Math.PI * 2;
					if (drumFrame.snare >= DRUM_TILT_SHARE) Object.assign(tilt, {
						x: Math.cos(angle),
						y: Math.sin(angle),
						amount: drumScaled.snare,
						at: now
					});
				} else if (drumFrame.kick > 0) {
					Object.assign(swell, {
						amount: drumScaled.kick,
						at: now
					});
					if (drumFrame.kick >= DRUM_SHAKE_SHARE) state.shake = Math.max(state.shake, Math.min(1.5, drumScaled.kick));
				}
				if (drumFrame.hat > 0) state.tickDialLight = Math.max(state.tickDialLight, Math.min(1, DRUM_HAT_LIGHT * drumScaled.hat));
				if (glow < .005) glow = 0;
			}
			const maxRadius = resolvePendoloWaveReach(current);
			const wave = resolvePendoloWave(state, now, current.baseRadius, maxRadius);
			lightPendoloDials(state, wave, current.baseRadius);
			shared.current.active = true;
			shared.current.now = now;
			shared.current.wave = wave;
			waveRadius.set(wave?.radius ?? 0);
			waveBand.set(wave?.band ?? 0);
			waveStrength.set(wave?.strength ?? 0);
			waveX.set(wave?.x ?? 0);
			waveY.set(wave?.y ?? 0);
			haloX.set(drumHits ? 0 : wave?.x ?? 0);
			haloY.set(drumHits ? 0 : wave?.y ?? 0);
			if (drumHits) {
				haloOpacity.set(glow);
				haloScale.set(DRUM_GLOW_SCALE + .44999999999999996 * glow);
			} else {
				haloOpacity.set(wave ? resolvePendoloHaloOpacity(state, now) : 0);
				if (wave) haloScale.set(wave.radius / maxRadius);
			}
			const shake = resolvePendoloShake(state, Math.random);
			if (drumHits) {
				const since = now - tilt.at;
				const lean = tilt.amount * Math.exp(-9 * since) * Math.cos(2 * Math.PI * DRUM_TILT_HZ * since);
				if (Math.abs(lean) >= .01) {
					shake.x += tilt.x * DRUM_TILT_PX * lean;
					shake.y += tilt.y * DRUM_TILT_PX * lean;
				}
				const grown = now - swell.at;
				const swellNow = swell.amount * Math.exp(-grown / DRUM_BREATH_SECONDS) * Math.cos(2 * Math.PI * DRUM_BREATH_HZ * grown);
				breath.set(Math.abs(swellNow) < .01 ? 1 : 1 + DRUM_BREATH * swellNow);
			} else if (breath.get() !== 1) breath.set(1);
			shakeX.set(shake.x);
			shakeY.set(shake.y);
		};
		frame = window.requestAnimationFrame(step);
		return () => {
			window.cancelAnimationFrame(frame);
			rest();
		};
	}, [
		breath,
		enabled,
		haloOpacity,
		haloScale,
		shakeX,
		shakeY,
		waveBand,
		waveRadius,
		waveStrength,
		waveX,
		waveY,
		haloX,
		haloY
	]);
	return {
		shared,
		waveRadius,
		waveBand,
		waveStrength,
		shakeX,
		shakeY,
		haloScale,
		haloOpacity,
		waveX,
		waveY,
		haloX,
		haloY,
		breath,
		color
	};
};
//#endregion
//#region src/components/visualizer/pendolo/VisualizerPendolo.tsx
var PENDOLO_SCROLL_IDLE_RESET_MS = 2500;
/** Peak alpha of the beat halo's front, at full strength (additive). */
var PENDOLO_HALO_ALPHA = .45;
var PENDOLO_SCROLL_STEP_PX = 90;
var PENDOLO_TOUCH_STEP_PX = 60;
var PENDOLO_SCROLL_EVENT_OPTIONS = { passive: false };
var READY_GRACE_MS = 3e3;
var INSTRUMENTAL_COMMIT_SECONDS = 2;
var INSTRUMENTAL_SECONDS_PER_FRAME = 5;
var getScrollDirection = (delta) => {
	if (Math.abs(delta) < 1) return 0;
	return delta > 0 ? 1 : -1;
};
var clampScrollSteps = (steps) => {
	if (Math.abs(steps) > 5) return steps > 0 ? 5 : -5;
	return steps;
};
/**
* VisualizerPendolo: Escapement wheel & pendulum clockwork lyric visualizer.
* Renders lyrics arranged in an adjustable circular arc on the left side of the screen.
* Advance of song lines triggers a springy mechanical escapement ratchet step and subtle balance wheel motion.
*/
/**
* 轮心视角下非焦点句的不透明度倍数：立起来以后离焦点句越近越容易和它叠在一起，所以越近越淡。
* 紧挨着的前后句最淡（0.18），往外每一句加一档，到第 4 句回到原来的不透明度。
*/
var PENDOLO_STAND_SIDE_LINE_ALPHA_MIN = .18;
var resolvePendoloStandSideLineAlpha = (distance) => Math.min(1, PENDOLO_STAND_SIDE_LINE_ALPHA_MIN + .8200000000000001 * (Math.max(1, distance) - 1) / 3);
var VisualizerPendolo = (props) => {
	const { currentTime, currentLineIndex, lines, theme, audioBands, audioPower, showText = true, showSubtitleTranslation = true, subtitleContentMode = "translation", pendoloTuning = DEFAULT_PENDOLO_TUNING, onLyricLineSeek, lyricsFontScale = 1, subtitleTheme, subtitleOverlayOpacity, subtitleOverlayBackground, subtitleFontScale, isPlayerChromeHidden = false, hideTranslationSubtitle = false, isPreviewMode = false } = props;
	const renderQuality = useLyricRenderQuality(pendoloTuning.render);
	const clockworkRenderScale = isPreviewMode ? 1 : renderQuality.scale;
	const clockworkAntialias = isPreviewMode ? true : resolveLyricAntialias(renderQuality.antialias, true);
	const [viewportSize, setViewportSize] = (0, import_react.useState)({
		width: typeof window !== "undefined" ? window.innerWidth : 1920,
		height: typeof window !== "undefined" ? window.innerHeight : 1080
	});
	const visualizerRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const element = visualizerRef.current;
		if (!element) return;
		const updateViewportSize = () => {
			const width = Math.round(element.clientWidth);
			const height = Math.round(element.clientHeight);
			if (width === 0 || height === 0) return;
			setViewportSize((previous) => previous.width === width && previous.height === height ? previous : {
				width,
				height
			});
		};
		updateViewportSize();
		const observer = new ResizeObserver(updateViewportSize);
		observer.observe(element);
		return () => {
			observer.disconnect();
		};
	}, []);
	const lastValidLineIndexRef = import_react.useRef(0);
	const hasObservedLineRef = (0, import_react.useRef)(false);
	if (currentLineIndex >= 0 && currentLineIndex < lines.length) {
		lastValidLineIndexRef.current = currentLineIndex;
		hasObservedLineRef.current = true;
	}
	const wheelRailRef = (0, import_react.useRef)(null);
	const [manualScrollAnchorIndex, setManualScrollAnchorIndex] = (0, import_react.useState)(null);
	const manualScrollResetRef = (0, import_react.useRef)(null);
	const wheelAccumulatorRef = (0, import_react.useRef)(0);
	const wheelDirectionRef = (0, import_react.useRef)(0);
	const touchLastYRef = (0, import_react.useRef)(null);
	const touchAccumulatorRef = (0, import_react.useRef)(0);
	const touchDirectionRef = (0, import_react.useRef)(0);
	const pendingSeekIndexRef = (0, import_react.useRef)(null);
	const getFallbackAnchorIndex = (0, import_react.useCallback)(() => {
		if (manualScrollAnchorIndex !== null) return manualScrollAnchorIndex;
		return resolvePendoloFallbackAnchorIndex(lines, currentLineIndex, lastValidLineIndexRef.current, hasObservedLineRef.current, currentTime.get());
	}, [
		currentLineIndex,
		currentTime,
		lines,
		manualScrollAnchorIndex
	]);
	const [isInstrumental, setIsInstrumental] = (0, import_react.useState)(false);
	const lyricsSig = lines.length === 0 ? "" : `${lines.length}|${lines[0]?.fullText ?? ""}`;
	const seedRef = (0, import_react.useRef)(props.seed);
	(0, import_react.useEffect)(() => {
		if (lyricsSig !== "") {
			setIsInstrumental(false);
			seedRef.current = props.seed;
			return;
		}
		if (props.seed !== seedRef.current) {
			setIsInstrumental(false);
			seedRef.current = props.seed;
		}
		let raf = 0;
		let sawReset = false;
		const startWall = performance.now();
		const watch = () => {
			const t = currentTime.get();
			const capped = performance.now() - startWall >= READY_GRACE_MS;
			if (!sawReset && t < 1) sawReset = true;
			if (sawReset && t >= INSTRUMENTAL_COMMIT_SECONDS || capped) {
				setIsInstrumental(true);
				return;
			}
			raf = requestAnimationFrame(watch);
		};
		raf = requestAnimationFrame(watch);
		return () => cancelAnimationFrame(raf);
	}, [
		props.seed,
		lyricsSig,
		currentTime
	]);
	const [instrumentalIndex, setInstrumentalIndex] = (0, import_react.useState)(0);
	const instrumentalIndexRef = (0, import_react.useRef)(0);
	(0, import_react.useEffect)(() => {
		if (!isInstrumental) return void 0;
		let raf = 0;
		const tick = () => {
			const t = currentTime.get();
			const idx = Math.floor(t / INSTRUMENTAL_SECONDS_PER_FRAME);
			if (idx !== instrumentalIndexRef.current) {
				instrumentalIndexRef.current = idx;
				setInstrumentalIndex(idx);
			}
			raf = requestAnimationFrame(tick);
		};
		raf = requestAnimationFrame(tick);
		return () => cancelAnimationFrame(raf);
	}, [isInstrumental, currentTime]);
	const targetLineIndex = (0, import_react.useMemo)(() => {
		if (lines.length === 0) return isInstrumental ? instrumentalIndex : 0;
		return getFallbackAnchorIndex();
	}, [
		getFallbackAnchorIndex,
		lines.length,
		isInstrumental,
		instrumentalIndex
	]);
	const scheduleManualScrollReset = (0, import_react.useCallback)(() => {
		if (manualScrollResetRef.current !== null) window.clearTimeout(manualScrollResetRef.current);
		manualScrollResetRef.current = window.setTimeout(() => {
			setManualScrollAnchorIndex(null);
			wheelAccumulatorRef.current = 0;
			wheelDirectionRef.current = 0;
			touchAccumulatorRef.current = 0;
			touchDirectionRef.current = 0;
			manualScrollResetRef.current = null;
		}, PENDOLO_SCROLL_IDLE_RESET_MS);
	}, []);
	(0, import_react.useEffect)(() => () => {
		if (manualScrollResetRef.current !== null) window.clearTimeout(manualScrollResetRef.current);
	}, []);
	(0, import_react.useEffect)(() => {
		if (pendingSeekIndexRef.current !== currentLineIndex) return;
		pendingSeekIndexRef.current = null;
		setManualScrollAnchorIndex(null);
	}, [currentLineIndex]);
	const moveManualScrollAnchor = (0, import_react.useCallback)((steps) => {
		if (lines.length === 0) return;
		setManualScrollAnchorIndex((current) => {
			const baseIndex = current ?? getFallbackAnchorIndex();
			return Math.max(0, Math.min(lines.length - 1, Math.round(baseIndex + steps)));
		});
		scheduleManualScrollReset();
	}, [
		getFallbackAnchorIndex,
		lines.length,
		scheduleManualScrollReset
	]);
	const handleLineSeek = (0, import_react.useCallback)((lineIndex, startTime) => {
		if (!onLyricLineSeek) return;
		if (manualScrollResetRef.current !== null) {
			window.clearTimeout(manualScrollResetRef.current);
			manualScrollResetRef.current = null;
		}
		if (lineIndex === currentLineIndex) {
			pendingSeekIndexRef.current = null;
			setManualScrollAnchorIndex(null);
			onLyricLineSeek(startTime);
			return;
		}
		pendingSeekIndexRef.current = lineIndex;
		setManualScrollAnchorIndex(lineIndex);
		wheelAccumulatorRef.current = 0;
		wheelDirectionRef.current = 0;
		touchAccumulatorRef.current = 0;
		touchDirectionRef.current = 0;
		onLyricLineSeek(startTime);
	}, [currentLineIndex, onLyricLineSeek]);
	const handleRailWheel = (0, import_react.useCallback)((event) => {
		if (lines.length === 0) return;
		if (event.cancelable) event.preventDefault();
		event.stopPropagation();
		const direction = getScrollDirection(event.deltaY);
		if (direction !== 0 && wheelDirectionRef.current !== 0 && direction !== wheelDirectionRef.current) wheelAccumulatorRef.current = 0;
		wheelDirectionRef.current = direction || wheelDirectionRef.current;
		wheelAccumulatorRef.current += event.deltaY;
		const steps = clampScrollSteps(Math.trunc(wheelAccumulatorRef.current / PENDOLO_SCROLL_STEP_PX));
		if (steps !== 0) {
			wheelAccumulatorRef.current = 0;
			moveManualScrollAnchor(steps);
		} else scheduleManualScrollReset();
	}, [
		lines.length,
		moveManualScrollAnchor,
		scheduleManualScrollReset
	]);
	const handleRailTouchStart = (0, import_react.useCallback)((event) => {
		if (lines.length === 0) return;
		event.stopPropagation();
		touchLastYRef.current = event.touches[0]?.clientY ?? null;
		touchAccumulatorRef.current = 0;
		touchDirectionRef.current = 0;
		setManualScrollAnchorIndex(getFallbackAnchorIndex());
		scheduleManualScrollReset();
	}, [
		getFallbackAnchorIndex,
		lines.length,
		scheduleManualScrollReset
	]);
	const handleRailTouchMove = (0, import_react.useCallback)((event) => {
		if (lines.length === 0 || touchLastYRef.current === null) return;
		event.stopPropagation();
		const nextY = event.touches[0]?.clientY;
		if (typeof nextY !== "number") return;
		const deltaY = touchLastYRef.current - nextY;
		touchLastYRef.current = nextY;
		const direction = getScrollDirection(deltaY);
		if (direction !== 0 && touchDirectionRef.current !== 0 && direction !== touchDirectionRef.current) touchAccumulatorRef.current = 0;
		touchDirectionRef.current = direction || touchDirectionRef.current;
		touchAccumulatorRef.current += deltaY;
		const steps = clampScrollSteps(Math.trunc(touchAccumulatorRef.current / PENDOLO_TOUCH_STEP_PX));
		if (steps !== 0) {
			touchAccumulatorRef.current = 0;
			moveManualScrollAnchor(steps);
		} else scheduleManualScrollReset();
	}, [
		lines.length,
		moveManualScrollAnchor,
		scheduleManualScrollReset
	]);
	const handleRailTouchEnd = (0, import_react.useCallback)(() => {
		touchLastYRef.current = null;
		touchDirectionRef.current = 0;
		touchAccumulatorRef.current = 0;
		scheduleManualScrollReset();
	}, [scheduleManualScrollReset]);
	(0, import_react.useEffect)(() => {
		const rail = wheelRailRef.current;
		if (!rail) return void 0;
		const wheelListener = (event) => handleRailWheel(event);
		const touchStartListener = (event) => handleRailTouchStart(event);
		const touchMoveListener = (event) => handleRailTouchMove(event);
		const touchEndListener = () => handleRailTouchEnd();
		rail.addEventListener("wheel", wheelListener, PENDOLO_SCROLL_EVENT_OPTIONS);
		rail.addEventListener("touchstart", touchStartListener, PENDOLO_SCROLL_EVENT_OPTIONS);
		rail.addEventListener("touchmove", touchMoveListener, PENDOLO_SCROLL_EVENT_OPTIONS);
		rail.addEventListener("touchend", touchEndListener, PENDOLO_SCROLL_EVENT_OPTIONS);
		rail.addEventListener("touchcancel", touchEndListener, PENDOLO_SCROLL_EVENT_OPTIONS);
		return () => {
			rail.removeEventListener("wheel", wheelListener);
			rail.removeEventListener("touchstart", touchStartListener);
			rail.removeEventListener("touchmove", touchMoveListener);
			rail.removeEventListener("touchend", touchEndListener);
			rail.removeEventListener("touchcancel", touchEndListener);
		};
	}, [
		handleRailTouchEnd,
		handleRailTouchMove,
		handleRailTouchStart,
		handleRailWheel
	]);
	const springSnappiness = pendoloTuning.tickSnappiness;
	const motionProfile = (0, import_react.useMemo)(() => resolvePendoloMotionProfile(theme.animationIntensity), [theme.animationIntensity]);
	const tickSpring = useSpring(targetLineIndex, {
		stiffness: 180 * springSnappiness * motionProfile.escapementSpringMultiplier,
		damping: (18 + 4 / Math.max(.5, springSnappiness)) * motionProfile.escapementDampingMultiplier,
		mass: .8
	});
	(0, import_react.useEffect)(() => {
		tickSpring.set(targetLineIndex);
	}, [targetLineIndex, tickSpring]);
	const fontFamily = (0, import_react.useMemo)(() => resolveThemeFontStack(theme), [theme]);
	const fontWeight = (0, import_react.useMemo)(() => resolveThemeFontWeight(theme, 400), [theme]);
	const mirrored = pendoloTuning.mirrorLayout === true;
	const sideSign = mirrored ? -1 : 1;
	const centerX = resolvePendoloWheelCenterX(viewportSize.width, pendoloTuning);
	const centerY = viewportSize.height * pendoloTuning.wheelCenterY;
	const baseRadius = Math.min(viewportSize.width, viewportSize.height) * pendoloTuning.arcRadius;
	const lyricRadiusOffset = Math.min(viewportSize.width, viewportSize.height) * .06;
	const lyricRingRadius = baseRadius + lyricRadiusOffset;
	const maxItemX = centerX + baseRadius;
	const availableTextWidth = Math.max(140, Math.min(viewportSize.width * .46, mirrored ? centerX - baseRadius - 48 : viewportSize.width - maxItemX - 48));
	const [clockworkWebgl, setClockworkWebgl] = (0, import_react.useState)(true);
	const requestedTiltDeg = pendoloTuning.tiltDeg ?? 0;
	const tiltDeg = clockworkWebgl ? requestedTiltDeg : 0;
	const tiltAxisDeg = pendoloTuning.tiltAxisDeg ?? 0;
	const requestedHubView = pendoloTuning.hubView === true;
	const hubView = clockworkWebgl && requestedHubView;
	const hubCameraHeightPx = baseRadius * Math.max(pendoloTuning.hubViewHeight ?? DEFAULT_PENDOLO_TUNING.hubViewHeight ?? 1.4, PENDOLO_BALANCE_ICON_HEIGHT * (pendoloTuning.parallaxDepth ?? 1) + .15);
	const hubCameraBackPx = baseRadius * (pendoloTuning.hubViewBack ?? 1.2);
	const tiltProjection = (0, import_react.useMemo)(() => hubView ? buildPendoloHubViewProjection(hubCameraHeightPx, hubCameraBackPx, lyricRingRadius, sideSign, centerX, centerY, viewportSize.width, viewportSize.height) : buildPendoloTiltProjection(tiltDeg, tiltAxisDeg, viewportSize.width, viewportSize.height), [
		centerX,
		centerY,
		hubCameraBackPx,
		hubCameraHeightPx,
		hubView,
		lyricRingRadius,
		sideSign,
		tiltAxisDeg,
		tiltDeg,
		viewportSize.height,
		viewportSize.width
	]);
	const dialProjection = (0, import_react.useMemo)(() => buildPendoloDialProjection(tiltProjection, mirrored), [mirrored, tiltProjection]);
	const angleStepRad = pendoloTuning.arcAngleDeg * Math.PI / 180 / Math.max(1, 8);
	const smartBeatEnabled = useVisualizerSettingsStore((state) => smartBeatActive(state.smartBeat));
	const beatFx = usePendoloBeatFx(smartBeatEnabled, {
		centerX,
		centerY,
		baseRadius,
		lyricRingRadius,
		viewportWidth: viewportSize.width,
		viewportHeight: viewportSize.height
	}, theme.accentColor || "#3B82F6");
	const wheelRotationDeg = useTransform(tickSpring, (value) => -(value - targetLineIndex) * angleStepRad * (180 / Math.PI));
	const railRotationDeg = useTransform(wheelRotationDeg, (value) => value * sideSign);
	const textRotationCorrectionDeg = useTransform(railRotationDeg, (value) => -value * .65);
	const standUpRotationDeg = useTransform(railRotationDeg, (value) => sideSign * 90 - value);
	const gearRotationAngleRad = useTransform(tickSpring, (value) => value * angleStepRad);
	const resolvedMode = (0, import_react.useMemo)(() => resolveSubtitleContentMode(subtitleContentMode, showSubtitleTranslation), [subtitleContentMode, showSubtitleTranslation]);
	const subtitleFontFamily = (0, import_react.useMemo)(() => resolveThemeTranslationFontStack(subtitleTheme ?? theme), [subtitleTheme, theme]);
	const lineBlockHeights = (0, import_react.useMemo)(() => {
		const measureWidth = availableTextWidth / pendoloTuning.activeScale;
		return lines.map((line, index) => {
			if (Math.abs(index - targetLineIndex) > 10) return 0;
			const fontPx = Math.round(28 * lyricsFontScale);
			return (buildPendoloTextLayout(line.fullText, `${fontWeight} ${fontPx}px ${fontFamily}`, measureWidth, Math.round(fontPx * 1.2)).height + sumPendoloSubtitleTrackHeights(resolvePendoloSubtitleTracks(line, {
				mode: resolvedMode,
				hidden: hideTranslationSubtitle,
				focal: true,
				subtitleFontScale: subtitleFontScale ?? 1
			}), (track) => buildPendoloTextLayout(track.text, buildPendoloSubtitleFontSpec(track, resolveThemeFontWeight(subtitleTheme ?? theme, track.fontWeightFallback), subtitleFontFamily), measureWidth, track.lineHeightPx).height)) * pendoloTuning.activeScale;
		});
	}, [
		availableTextWidth,
		fontFamily,
		fontWeight,
		hideTranslationSubtitle,
		lines,
		lyricsFontScale,
		pendoloTuning.activeScale,
		resolvedMode,
		subtitleFontFamily,
		subtitleFontScale,
		subtitleTheme,
		targetLineIndex,
		theme
	]);
	const lineItems = (0, import_react.useMemo)(() => {
		return calculatePendoloWheelLayout(lines, targetLineIndex, 0, viewportSize.width, viewportSize.height, pendoloTuning, lyricRadiusOffset, lineBlockHeights);
	}, [
		lineBlockHeights,
		lines,
		targetLineIndex,
		viewportSize,
		pendoloTuning
	]);
	const primaryTextColor = theme.primaryColor || "#FFFFFF";
	const accentTextColor = theme.accentColor || "#3B82F6";
	const secondaryTextColor = theme.secondaryColor || "#9CA3AF";
	const balanceIconName = theme.lyricsIcons?.[0];
	const lucideIconRevision = useLucideIcons(balanceIconName ? [balanceIconName] : void 0);
	const BalanceIcon = (0, import_react.useMemo)(() => resolveLucideIcon(balanceIconName) ?? Star, [balanceIconName, lucideIconRevision]);
	const haloReach = resolvePendoloWaveReach({
		centerX,
		centerY,
		baseRadius,
		lyricRingRadius: 0,
		viewportWidth: viewportSize.width,
		viewportHeight: viewportSize.height
	});
	const haloBackground = (0, import_react.useMemo)(() => {
		const [r, g, b] = beatFx.color;
		const at = (alpha) => `rgba(${r},${g},${b},${alpha})`;
		return `radial-gradient(circle closest-side, ${at(0)} 0%, ${at(0)} 45%, ${at(PENDOLO_HALO_ALPHA * .15)} 65%, ${at(PENDOLO_HALO_ALPHA)} 88%, ${at(0)} 100%)`;
	}, [beatFx.color]);
	const balanceGearX = centerX + sideSign * baseRadius * .2;
	const balanceGearY = centerY - baseRadius * .75;
	const planeCssTransform = tiltProjection.flat ? null : resolvePendoloPlaneCssTransform(tiltProjection);
	const haloTransformTemplate = (0, import_react.useCallback)((_, generated) => `${planeCssTransform} ${generated === "none" ? "" : generated}`, [planeCssTransform]);
	const parallaxScalePx = tiltProjection.flat ? 0 : (pendoloTuning.parallaxDepth ?? 1) * baseRadius;
	const resolveLayerStyle = (heightRatio, zIndex, standUp = false) => {
		if (tiltProjection.flat) return void 0;
		const layer = buildPendoloLayerProjection(tiltProjection, heightRatio * parallaxScalePx);
		return {
			transform: standUp ? resolvePendoloSpaceCssTransform(layer) : resolvePendoloPlaneCssTransform(layer),
			transformOrigin: `${centerX}px ${centerY}px`,
			transformStyle: standUp ? "preserve-3d" : void 0,
			zIndex
		};
	};
	const iconLayerStyle = resolveLayerStyle(PENDOLO_BALANCE_ICON_HEIGHT, 1);
	const standLyrics = hubView;
	const standUpTiltDeg = -Math.atan2(lyricRingRadius + hubCameraBackPx, hubCameraHeightPx) * 180 / Math.PI;
	const lyricStandUp = (0, import_react.useMemo)(() => standLyrics ? {
		rotationDeg: standUpRotationDeg,
		tiltDeg: standUpTiltDeg
	} : void 0, [
		standLyrics,
		standUpRotationDeg,
		standUpTiltDeg
	]);
	const lyricLayerStyle = resolveLayerStyle(PENDOLO_LYRIC_LAYER_HEIGHT, 2, standLyrics);
	const textOrigin = standLyrics ? "center center" : mirrored ? "right center" : "left center";
	const balanceLensInputs = [
		beatFx.waveRadius,
		beatFx.waveBand,
		beatFx.waveStrength,
		beatFx.waveX,
		beatFx.waveY
	];
	const balanceIconX = useTransform(balanceLensInputs, ([radius, band, strength, x, y]) => resolvePendoloPointWave(balanceGearX - centerX - x, balanceGearY - centerY - y, radius, band, strength).x);
	const balanceIconY = useTransform(balanceLensInputs, ([radius, band, strength, x, y]) => resolvePendoloPointWave(balanceGearX - centerX - x, balanceGearY - centerY - y, radius, band, strength).y);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VisualizerShell, {
		theme,
		audioPower,
		audioBands,
		sharedProps: props,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			ref: visualizerRef,
			className: "relative w-full h-full overflow-hidden select-none pointer-events-none",
			children: [smartBeatEnabled && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				"aria-hidden": true,
				className: "absolute pointer-events-none",
				transformTemplate: planeCssTransform ? haloTransformTemplate : void 0,
				style: {
					left: centerX - haloReach,
					top: centerY - haloReach,
					width: haloReach * 2,
					height: haloReach * 2,
					zIndex: 0,
					background: haloBackground,
					mixBlendMode: "plus-lighter",
					willChange: "transform",
					x: beatFx.haloX,
					y: beatFx.haloY,
					scale: beatFx.haloScale,
					opacity: beatFx.haloOpacity
				}
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
				className: "absolute inset-0 pointer-events-none",
				style: {
					x: beatFx.shakeX,
					y: beatFx.shakeY,
					scale: beatFx.breath,
					transformOrigin: `${centerX}px ${centerY}px`
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PendoloClockworkCanvas, {
						centerX,
						centerY,
						viewportWidth: viewportSize.width,
						viewportHeight: viewportSize.height,
						baseRadius,
						lyricRingRadius,
						escapementAngleMotionValue: gearRotationAngleRad,
						audioBassMotionValue: audioBands.bass,
						primaryTextColor,
						accentTextColor,
						backgroundColor: theme.backgroundColor,
						showGearDecor: pendoloTuning.showGearDecor,
						showCenterGradient: pendoloTuning.showCenterGradient ?? true,
						showCover: pendoloTuning.showCoverOnWatchFace ?? false,
						coverUrl: props.coverUrl,
						enableLineGlow: pendoloTuning.enableLineGlow ?? false,
						paused: props.paused,
						motionProfile,
						beatFxRef: beatFx.shared,
						renderScale: clockworkRenderScale,
						antialias: clockworkAntialias,
						mirrored,
						projection: dialProjection,
						parallaxScalePx,
						depthStencil: (requestedTiltDeg !== 0 || requestedHubView) && (pendoloTuning.parallaxDepth ?? 1) > 0,
						onBackendChange: setClockworkWebgl
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "absolute inset-0 pointer-events-none",
						style: iconLayerStyle,
						children: pendoloTuning.showGearDecor !== "none" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "absolute pointer-events-none",
							style: {
								left: `${balanceGearX}px`,
								top: `${balanceGearY}px`,
								zIndex: 1,
								transform: "translate(-50%, -50%)"
							},
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
								style: {
									x: balanceIconX,
									y: balanceIconY
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BalanceIcon, {
									size: Math.max(14, baseRadius * .13),
									strokeWidth: 1.2,
									absoluteStrokeWidth: true,
									color: colorWithAlpha(accentTextColor, .62)
								})
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "absolute inset-0 pointer-events-none",
						style: lyricLayerStyle,
						children: showText && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
							ref: wheelRailRef,
							className: "absolute inset-0 w-full h-full pointer-events-auto",
							style: {
								zIndex: 2,
								rotate: railRotationDeg,
								transformOrigin: `${centerX}px ${centerY}px`,
								WebkitTransform: "translateZ(0)",
								transformStyle: standLyrics ? "preserve-3d" : void 0
							},
							children: lineItems.map((item) => {
								const isFocal = item.isActive;
								const showChorusMarker = manualScrollAnchorIndex !== null && item.line.isChorus;
								const chorusPresentation = resolvePendoloChorusPresentation(item.line.isChorus, isFocal && item.index === currentLineIndex, motionProfile);
								const maxTextWidth = availableTextWidth / item.scale;
								const fontPx = Math.round((isFocal ? 28 : 22) * lyricsFontScale);
								const subtitleTracks = resolvePendoloSubtitleTracks(item.line, {
									mode: resolvedMode,
									hidden: hideTranslationSubtitle,
									focal: isFocal,
									subtitleFontScale: subtitleFontScale ?? 1
								});
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PendoloRotatingLine_default, {
									wheelRotationDeg: railRotationDeg,
									mirrored,
									railWidth: viewportSize.width,
									baseAngleDeg: item.angleDeg,
									baseOpacity: standLyrics && !isFocal ? item.alpha * resolvePendoloStandSideLineAlpha(item.distanceFromActive) : item.alpha,
									left: item.x,
									top: item.y,
									hubX: centerX,
									hubY: centerY,
									waveRadius: beatFx.waveRadius,
									waveBand: beatFx.waveBand,
									waveStrength: beatFx.waveStrength,
									waveX: beatFx.waveX,
									waveY: beatFx.waveY,
									standUp: lyricStandUp,
									fontFamily,
									fontWeight,
									canSeek: Boolean(onLyricLineSeek),
									onClick: (e) => {
										e.stopPropagation();
										handleLineSeek(item.index, item.line.startTime);
									},
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
										className: "inline-block",
										style: {
											rotate: standLyrics ? 0 : textRotationCorrectionDeg,
											x: standLyrics ? mirrored ? "50%" : "-50%" : 0,
											transformOrigin: textOrigin,
											WebkitTransform: "translateZ(0)"
										},
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "relative inline-block",
											style: {
												transform: `rotate(${standLyrics ? 0 : sideSign * item.angleDeg * .35}deg) scale(${item.scale}) translateZ(0)`,
												transformOrigin: textOrigin,
												textAlign: standLyrics ? "center" : mirrored ? "right" : void 0,
												isolation: "isolate"
											},
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
												initial: false,
												animate: { scale: chorusPresentation.haloScale },
												transition: {
													duration: chorusPresentation.transitionDuration,
													ease: "easeOut"
												},
												style: { transformOrigin: textOrigin },
												children: [chorusPresentation.isActive && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
													"aria-hidden": true,
													className: "absolute pointer-events-none -z-10 rounded-2xl",
													initial: {
														opacity: 0,
														scale: .96
													},
													animate: {
														opacity: chorusPresentation.haloOpacity,
														scale: 1
													},
													transition: {
														duration: chorusPresentation.transitionDuration,
														ease: "easeOut"
													},
													style: {
														inset: "-0.7em -1.1em",
														background: `radial-gradient(circle at ${mirrored ? 58 : 42}% 50%, ${colorWithAlpha(accentTextColor, .14 * chorusPresentation.haloOpacity)} 0%, ${colorWithAlpha(accentTextColor, .035 * chorusPresentation.haloOpacity)} 55%, transparent 82%)`,
														filter: `blur(${Math.round(10 * motionProfile.chorusGlowMultiplier)}px)`
													}
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													style: { transform: standLyrics ? "translateY(-100%)" : "translateY(-50%)" },
													children: [
														showChorusMarker && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															"aria-hidden": true,
															className: "absolute pointer-events-none rounded-full",
															style: {
																width: "0.42em",
																height: "0.42em",
																...mirrored ? { right: "-0.95em" } : { left: "-0.95em" },
																top: "0.52em",
																backgroundColor: accentTextColor,
																boxShadow: `0 0 7px ${colorWithAlpha(accentTextColor, .58)}`
															}
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: isFocal ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PendoloActiveLyricSweep, {
															line: item.line,
															currentTime,
															fontFamily,
															fontWeight,
															maxWidth: maxTextWidth,
															primaryTextColor,
															accentTextColor,
															fontPx,
															wordColors: theme.wordColors,
															isChorus: chorusPresentation.isActive,
															accentMix: chorusPresentation.accentMix,
															chorusGlowMultiplier: chorusPresentation.glowMultiplier,
															alignRight: mirrored,
															alignCenter: standLyrics
														}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "transition-all duration-200 whitespace-pre-wrap",
															style: {
																fontSize: `${fontPx}px`,
																maxWidth: `${maxTextWidth}px`,
																color: colorWithAlpha(primaryTextColor, .75),
																letterSpacing: "0.01em",
																whiteSpace: "pre-wrap",
																overflowWrap: "anywhere",
																wordBreak: "break-word"
															},
															children: item.line.fullText
														}) }),
														subtitleTracks.map((track) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															"data-pendolo-subtitle-track": track.role,
															className: "whitespace-pre-wrap transition-opacity duration-200",
															style: {
																fontFamily: subtitleFontFamily,
																fontWeight: resolveThemeFontWeight(subtitleTheme ?? theme, track.fontWeightFallback),
																fontSize: `${track.fontPx}px`,
																maxWidth: `${maxTextWidth}px`,
																color: isFocal ? secondaryTextColor : colorWithAlpha(secondaryTextColor, .6),
																opacity: track.opacityFactor === 1 ? void 0 : track.opacityFactor,
																letterSpacing: "0.01em",
																whiteSpace: "pre-wrap",
																overflowWrap: "anywhere",
																wordBreak: "break-word",
																marginTop: `${track.gapEm}em`
															},
															children: track.text
														}, track.role))
													]
												})]
											})
										})
									})
								}, item.line.id ?? `pendolo-line-${item.index}`);
							})
						})
					})
				]
			})]
		})
	});
};
var VisualizerPendolo_default = import_react.memo(VisualizerPendolo);
//#endregion
export { VisualizerPendolo_default as default };
