import { r as __toESM } from "./rolldown-runtime-DC62tzP2.js";
import { a as requestUncappedAnimationFrame, r as cancelUncappedAnimationFrame } from "./perf-Dc6Wi4c0.js";
import { t as require_react } from "./react-DGJh82ui.js";
import { Mt as require_jsx_runtime, U as motion } from "./urlBackground-DWGA5EF_.js";
import { t as animate } from "./animate-DJqgadDT.js";
import { a as measurePrefixOffsets, n as mixColors, o as rememberBounded, t as colorWithAlpha } from "./colorMix-18bH04yK.js";
import { u as DEFAULT_CLADDAGH_TUNING } from "./visualizerModes-4mwLQU-i.js";
import { r as splitLyricGraphemes, t as buildLineGraphemeTimeline } from "./graphemeTiming-IA4FA-oV.js";
import { i as prepareWithSegments, r as measureNaturalWidth } from "./layout-XOiwsFxG.js";
import { F as resolveThemeFontStack, Gr as useSpring, I as resolveThemeFontWeight, L as resolveThemeTranslationFontStack, ct as isGlowBlurQuantized, lt as quantizeShadowBlur, qr as useMotionValue, w as buildWordColorRanges } from "./stage-f8PooAmZ.js";
import { a as useVisualizerRuntime } from "./runtime-C_wMBAjk.js";
import { t as VisualizerShell } from "./VisualizerShell-Dx969IpE.js";
import { t as VisualizerSubtitleOverlay } from "./VisualizerSubtitleOverlay-BzMiz8q4.js";
//#region src/components/visualizer/claddagh/claddaghTimeline.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
/**
* Checks if a character belongs to the CJK (Chinese, Japanese, Korean) block.
*/
var isCJKChar = (char) => {
	return /[\u4e00-\u9fa5\u3040-\u30ff\uac00-\ud7af]/.test(char);
};
/**
* Calculates a relative visual length score of a sentence.
* CJK characters are counted as 1.0, while other half-width characters count as 0.5.
*/
var getVisualLength = (text) => {
	if (!text) return 0;
	let score = 0;
	for (let i = 0; i < text.length; i++) score += isCJKChar(text[i]) ? 1 : .5;
	return score;
};
/**
* Adjusts character timeline specifically for Claddagh visualizer by smoothly
* distributing time durations over gap/space characters.
* If word spacing has zero or very small duration, it borrows time safely from neighboring characters.
*/
var adjustCladdaghTimeline = (timeline, line) => {
	if (timeline.length === 0) return timeline;
	const adjusted = timeline.map((item) => ({ ...item }));
	const n = adjusted.length;
	let i = 0;
	while (i < n) if (adjusted[i].startTime === adjusted[i].endTime) {
		let j = i;
		while (j < n && adjusted[j].startTime === adjusted[j].endTime) j++;
		const gapCount = j - i;
		let gapStart = i > 0 ? adjusted[i - 1].endTime : line.startTime;
		let gapEnd = j < n ? adjusted[j].startTime : line.endTime;
		const minNeeded = gapCount * .06;
		let duration = gapEnd - gapStart;
		if (duration < minNeeded) {
			const deficit = minNeeded - duration;
			if (i > 0 && j < n) {
				const half = deficit / 2;
				const prevDuration = adjusted[i - 1].endTime - adjusted[i - 1].startTime;
				const prevSteal = Math.min(half, Math.max(0, prevDuration - .04));
				const nextDuration = adjusted[j].endTime - adjusted[j].startTime;
				const nextSteal = Math.min(deficit - prevSteal, Math.max(0, nextDuration - .04));
				gapStart -= prevSteal;
				gapEnd += nextSteal;
				adjusted[i - 1].endTime = gapStart;
				adjusted[j].startTime = gapEnd;
			} else if (i > 0) {
				const prevDuration = adjusted[i - 1].endTime - adjusted[i - 1].startTime;
				const prevSteal = Math.min(deficit, Math.max(0, prevDuration - .04));
				gapStart -= prevSteal;
				adjusted[i - 1].endTime = gapStart;
			} else if (j < n) {
				const nextDuration = adjusted[j].endTime - adjusted[j].startTime;
				const nextSteal = Math.min(deficit, Math.max(0, nextDuration - .04));
				gapEnd += nextSteal;
				adjusted[j].startTime = gapEnd;
			}
			duration = gapEnd - gapStart;
		}
		const gapUnit = duration > 0 ? duration / gapCount : 0;
		for (let k = i; k < j; k++) {
			const idxInGap = k - i;
			adjusted[k].startTime = gapStart + gapUnit * idxInGap;
			adjusted[k].endTime = gapStart + gapUnit * (idxInGap + 1);
		}
		i = j;
	} else i++;
	return adjusted;
};
/**
* Calculates a fractional index corresponding to the current time,
* interpolating smoothly between grapheme timestamps.
*/
var getFractionalActiveIndex = (timeline, t, renderEnd) => {
	if (timeline.length === 0) return 0;
	if (timeline.length === 1) {
		const item = timeline[0];
		const targetEnd = typeof renderEnd === "number" && Number.isFinite(renderEnd) ? renderEnd : item.endTime;
		const dur = Math.max(.2, targetEnd - item.startTime);
		if (t <= item.startTime) return 0;
		return (t - item.startTime) / dur;
	}
	if (t <= timeline[0].startTime) return 0;
	const lastIdx = timeline.length - 1;
	if (t >= timeline[lastIdx].startTime) {
		const lastItem = timeline[lastIdx];
		if (typeof renderEnd === "number" && Number.isFinite(renderEnd) && renderEnd > lastItem.startTime) return lastIdx + clamp((t - lastItem.startTime) / (renderEnd - lastItem.startTime), 0, 1) * 2;
		const prevItem = timeline[lastIdx - 1];
		const itemDur = lastItem.endTime - lastItem.startTime;
		const gapDur = lastItem.startTime - prevItem.startTime;
		const stepDur = itemDur > 0 ? itemDur : gapDur > 0 ? gapDur : .5;
		const progress = (t - lastItem.startTime) / stepDur;
		return lastIdx + Math.min(progress, 1.8);
	}
	for (let i = 0; i < timeline.length - 1; i++) {
		const tStart = timeline[i].startTime;
		const tEnd = timeline[i + 1].startTime;
		if (t >= tStart && t < tEnd) {
			if (tEnd === tStart) return i;
			return i + (t - tStart) / (tEnd - tStart);
		}
	}
	return timeline.length - 1;
};
var clamp = (value, min, max) => Math.max(min, Math.min(max, value));
var getLineWordOffset = (spacingInfo, latestTime, renderEnd) => {
	if (spacingInfo.length === 0) return 0;
	const fractionalIndex = getFractionalActiveIndex(spacingInfo, latestTime, renderEnd);
	const lastIdx = spacingInfo.length - 1;
	if (fractionalIndex <= lastIdx) {
		const intPart = Math.floor(fractionalIndex);
		const fracPart = fractionalIndex - intPart;
		const angleA = spacingInfo[intPart]?.nominalAngle ?? 0;
		return angleA + ((spacingInfo[Math.min(intPart + 1, lastIdx)]?.nominalAngle ?? 0) - angleA) * fracPart;
	}
	const lastAngle = spacingInfo[lastIdx]?.nominalAngle ?? 0;
	return lastAngle + (lastAngle - (spacingInfo[Math.max(0, lastIdx - 1)]?.nominalAngle ?? 0)) * (fractionalIndex - lastIdx);
};
var getLinePlaybackProgress = (spacingInfo, latestTime, renderEnd) => {
	if (spacingInfo.length === 0) return 0;
	if (spacingInfo.length === 1) {
		const item = spacingInfo[0];
		const targetEnd = typeof renderEnd === "number" && Number.isFinite(renderEnd) ? renderEnd : item.endTime;
		const duration = Math.max(.001, targetEnd - item.startTime);
		return clamp((latestTime - item.startTime) / duration, 0, 1);
	}
	return clamp(getFractionalActiveIndex(spacingInfo, latestTime, renderEnd) / Math.max(1, spacingInfo.length - 1), 0, 1);
};
var shouldHoldCladdaghFrameForPlaybackReset = (previousTime, currentTime, centerLineIndex) => centerLineIndex > 0 && currentTime <= .5 && currentTime < previousTime - .5;
//#endregion
//#region src/components/visualizer/claddagh/claddaghLayout.ts
var CLADDAGH_MAX_ARC_SPAN = 4.25;
var CLADDAGH_LETTER_SPACING_EM = .04;
var CLADDAGH_BASE_TRACKING_EM = .18;
var CLADDAGH_BACK_FOLLOW_RATIO = .28;
var CLADDAGH_BACK_ORBIT_FOLLOW_RATIO = .52;
var CLADDAGH_NEXT_LINE_ENTRY_LEAD_SECONDS = .34;
var CLADDAGH_SPACING_CACHE_LIMIT = 240;
var claddaghSpacingCache = /* @__PURE__ */ new Map();
var getFallbackGraphemeWidth = (char, fontPx) => {
	if (/^\s+$/.test(char)) return fontPx * .36;
	if (isCJKChar(char)) return fontPx;
	return fontPx * .62;
};
var normalizeReadableAngle = (degrees) => {
	let normalized = degrees;
	while (normalized > 90) normalized -= 180;
	while (normalized < -90) normalized += 180;
	return normalized;
};
var measureCladdaghTextWidth = (text, fontSpec, fontPx, fallbackWidth) => {
	if (!text) return 0;
	const prepared = prepareWithSegments(text, fontSpec, {
		whiteSpace: "pre-wrap",
		letterSpacing: fontPx * CLADDAGH_LETTER_SPACING_EM
	});
	const measuredWidth = measureNaturalWidth(prepared);
	return Number.isFinite(measuredWidth) && measuredWidth > 0 ? measuredWidth : fallbackWidth;
};
var measureCladdaghGraphemeOffsets = (graphemes, fontSpec, fontPx, letterSpacingOffsetPx = 0) => {
	const cacheKey = `${fontPx}|${fontSpec}|${CLADDAGH_BASE_TRACKING_EM}|${letterSpacingOffsetPx}|${graphemes.join("")}`;
	const cached = claddaghSpacingCache.get(cacheKey);
	if (cached) return cached;
	let fallbackWidth = 0;
	const offsets = measurePrefixOffsets(graphemes, (prefix, index, previousOffset) => {
		fallbackWidth += getFallbackGraphemeWidth(graphemes[index - 1], fontPx);
		const baseTracking = Math.max(0, index - 1) * fontPx * CLADDAGH_BASE_TRACKING_EM;
		const extraOffset = Math.max(0, index - 1) * letterSpacingOffsetPx;
		return Math.max(previousOffset, measureCladdaghTextWidth(prefix, fontSpec, fontPx, fallbackWidth) + baseTracking + extraOffset);
	});
	return rememberBounded(claddaghSpacingCache, cacheKey, offsets, CLADDAGH_SPACING_CACHE_LIMIT);
};
var buildMeasuredSpacingInfo = (items, fontSpec, fontPx, radiusPx, spacingScale = 1, letterSpacingOffsetPx = 0) => {
	if (items.length === 0) return [];
	const offsets = measureCladdaghGraphemeOffsets(items.map((item) => item.char), fontSpec, fontPx, letterSpacingOffsetPx);
	const safeSpacingScale = Number.isFinite(spacingScale) ? Math.max(.1, spacingScale) : 1;
	const totalWidth = (offsets[offsets.length - 1] ?? 0) * safeSpacingScale;
	const safeRadius = Math.max(radiusPx, fontPx * 2, 1);
	const totalSpan = totalWidth / safeRadius;
	const scaleFactor = totalSpan > CLADDAGH_MAX_ARC_SPAN ? CLADDAGH_MAX_ARC_SPAN / totalSpan : 1;
	return items.map((item, index) => {
		const startAngle = ((offsets[index] ?? 0) + (offsets[index + 1] ?? offsets[index] ?? 0)) / 2 * safeSpacingScale / safeRadius;
		return {
			...item,
			startAngle,
			nominalAngle: (startAngle - totalSpan / 2) * scaleFactor,
			scaleFactor
		};
	});
};
//#endregion
//#region src/components/visualizer/claddagh/claddaghGlow.ts
var CLADDAGH_GLOW_DROP_SHADOW_SCALE = .5;
var CLADDAGH_CHORUS_DROP_SHADOW_SCALE = .4;
var CLADDAGH_CHORUS_MIDDLE_ALPHA = .2;
var buildCladdaghGlowFilter = (color, coreColor, radius, glyphAlpha, fade, isChorus) => {
	const glow = (alpha) => mixColors(color, color, 0, alpha);
	if (!isChorus) return `drop-shadow(0 0 ${(radius * CLADDAGH_GLOW_DROP_SHADOW_SCALE).toFixed(2)}px ${glow(fade)})`;
	const scale = CLADDAGH_CHORUS_DROP_SHADOW_SCALE;
	const core = mixColors(color, coreColor, .65, clamp(fade / Math.max(glyphAlpha, .01), 0, 1));
	return `drop-shadow(0 0 ${(radius * .35 * scale).toFixed(2)}px ${core}) drop-shadow(0 0 ${(radius * scale).toFixed(2)}px ${glow(fade * CLADDAGH_CHORUS_MIDDLE_ALPHA)}) drop-shadow(0 0 ${(radius * 1.6 * scale).toFixed(2)}px ${glow(fade)})`;
};
//#endregion
//#region src/components/visualizer/claddagh/CladdaghRingLine.tsx
var import_jsx_runtime = require_jsx_runtime();
var ringSettleCallbacks = /* @__PURE__ */ new Set();
var ringSettleFrame = 0;
var ringSettledAt = null;
var runRingSettle = () => {
	ringSettledAt = document.timeline.currentTime;
	ringSettleCallbacks.forEach((callback) => callback());
	ringSettleFrame = ringSettleCallbacks.size > 0 ? requestUncappedAnimationFrame(runRingSettle) : 0;
};
/**
* Adds a line to the ring settle and returns how to take it out again. The settle is asked for anew
* each time, which puts it behind the callbacks that were already waiting: a line joins when the
* lyric line changes, so for the turn that follows it runs after the song time has been written.
*/
var joinRingSettle = (callback) => {
	ringSettleCallbacks.forEach((waiting) => waiting());
	ringSettleCallbacks.add(callback);
	cancelUncappedAnimationFrame(ringSettleFrame);
	ringSettleFrame = requestUncappedAnimationFrame(runRingSettle);
	ringSettledAt = document.timeline.currentTime;
	return () => {
		ringSettleCallbacks.delete(callback);
	};
};
/** Whether the settle has yet to run in the frame that is being made. */
var isRingSettleStillToCome = () => document.timeline.currentTime !== ringSettledAt;
/** The translation's default size against the lyric's. */
var CLADDAGH_TRANSLATION_FONT_RATIO = .5;
/**
* Component representing a single line of lyrics projected onto a portion of the 3D ring.
*/
var RingLine = ({ line, lineIndex, centerLineIndex, currentTime, lineOffset, theme, lyricsFontScale = 1, Rx, Ry, audioPower, containerWidth, containerHeight, activeSpacingInfo, renderBaseIndex, lines, focusScaleRatio, ellipseTiltDeg, textSpacingScale = 1, letterSpacingOffset = 0, translation, translationFontStack, translationFontWeight = 600, translationScale = 1, translationLetterSpacingOffset = 0 }) => {
	const fontStack = resolveThemeFontStack(theme);
	const baseFontSize = 72 * lyricsFontScale;
	const fontWeight = resolveThemeFontWeight(theme, 700);
	const fontSpec = `${fontWeight} ${baseFontSize}px ${fontStack}`;
	const baseColor = (0, import_react.useMemo)(() => colorWithAlpha(theme.primaryColor, .55), [theme.primaryColor]);
	const highlightColor = theme.accentColor || theme.primaryColor;
	const isRawScaleRef = (0, import_react.useRef)(false);
	const normalizePower = (0, import_react.useCallback)((power) => {
		if (!Number.isFinite(power)) return 0;
		if (power > 1) isRawScaleRef.current = true;
		return Math.max(0, Math.min(1, isRawScaleRef.current ? power / 255 : power));
	}, []);
	const spacingInfo = (0, import_react.useMemo)(() => {
		const timeline = adjustCladdaghTimeline(buildLineGraphemeTimeline(line), line);
		const wordColorRanges = buildWordColorRanges(line.fullText, theme.wordColors);
		let codeUnitCursor = 0;
		return buildMeasuredSpacingInfo(timeline.map((t) => {
			const charLength = t.char.length;
			const startOffset = codeUnitCursor;
			const endOffset = codeUnitCursor + charLength;
			codeUnitCursor = endOffset;
			const matchedRange = wordColorRanges.find((range) => startOffset < range.endOffset && range.startOffset < endOffset);
			const charColor = matchedRange ? matchedRange.color : null;
			return {
				...t,
				charColor
			};
		}), fontSpec, baseFontSize, Rx, textSpacingScale, letterSpacingOffset);
	}, [
		line,
		theme.wordColors,
		fontSpec,
		baseFontSize,
		Rx,
		textSpacingScale,
		letterSpacingOffset
	]);
	const translationFontPx = baseFontSize * CLADDAGH_TRANSLATION_FONT_RATIO * translationScale;
	const resolvedTranslationFontStack = translationFontStack ?? fontStack;
	const translationSpacingInfo = (0, import_react.useMemo)(() => {
		const text = translation?.trim();
		if (!text) return [];
		return buildMeasuredSpacingInfo(splitLyricGraphemes(text).map((char) => ({ char })), `${translationFontWeight} ${translationFontPx}px ${resolvedTranslationFontStack}`, translationFontPx, Rx, 1, translationLetterSpacingOffset);
	}, [
		translation,
		translationFontWeight,
		translationFontPx,
		resolvedTranslationFontStack,
		Rx,
		translationLetterSpacingOffset
	]);
	const charRefs = (0, import_react.useRef)([]);
	const translationRefs = (0, import_react.useRef)([]);
	const previousTimeRef = (0, import_react.useRef)(currentTime.get());
	const holdResetFrameRef = (0, import_react.useRef)(false);
	(0, import_react.useLayoutEffect)(() => {
		const written = /* @__PURE__ */ new WeakMap();
		const writeGlyph = (el, next) => {
			const previous = written.get(el);
			if (previous?.transform !== next.transform) el.style.transform = next.transform;
			if (previous?.opacity !== next.opacity) el.style.opacity = next.opacity;
			if (previous?.color !== next.color) el.style.color = next.color;
			if (previous?.textShadow !== next.textShadow) el.style.textShadow = next.textShadow;
			if (previous?.filter !== next.filter) el.style.filter = next.filter;
			written.set(el, next);
		};
		const handler = (latestTime) => {
			if (shouldHoldCladdaghFrameForPlaybackReset(previousTimeRef.current, latestTime, centerLineIndex)) holdResetFrameRef.current = true;
			previousTimeRef.current = latestTime;
			if (holdResetFrameRef.current && centerLineIndex > 0) return;
			holdResetFrameRef.current = false;
			const mvsLength = spacingInfo.length;
			if (mvsLength === 0) return;
			const curLineOffset = lineOffset.get();
			const power = normalizePower(audioPower.get());
			const intensity = theme.animationIntensity || "normal";
			let intensityMultiplier = .25;
			let maxScale = 1.25;
			if (intensity === "calm") {
				intensityMultiplier = .08;
				maxScale = 1.08;
			} else if (intensity === "chaotic") {
				intensityMultiplier = .95;
				maxScale = 1.95;
			}
			const scaleFactor = Math.min(1 + power * intensityMultiplier, maxScale);
			const currentRx = Rx * scaleFactor;
			Ry * scaleFactor;
			const isUpcomingLine = lineIndex > centerLineIndex;
			const upcomingEntryProgress = isUpcomingLine ? clamp((latestTime - (line.startTime - CLADDAGH_NEXT_LINE_ENTRY_LEAD_SECONDS)) / CLADDAGH_NEXT_LINE_ENTRY_LEAD_SECONDS, 0, 1) : 0;
			const lineDiffFromCenter = Math.abs(curLineOffset - lineIndex * Math.PI) / Math.PI;
			const currentLine = lines[centerLineIndex];
			const currentLen = currentLine ? getVisualLength(currentLine.fullText) : 0;
			const targetLine = lines[lineIndex];
			const targetLen = targetLine ? getVisualLength(targetLine.fullText) : 0;
			let lengthFadeFactor = 1;
			let lengthScaleFactor = 1;
			if (lineIndex > centerLineIndex && currentLen > 10) {
				const combinedStrength = clamp((currentLen - 10) / 8, 0, 1) * clamp((targetLen - 5) / 5, .4, 1);
				const targetMinOpacity = 1 - combinedStrength;
				const targetMinScale = 1 - combinedStrength * .25;
				const transitionProgress = clamp((lineDiffFromCenter - .4) / .5, 0, 1);
				lengthFadeFactor = 1 - (1 - targetMinOpacity) * transitionProgress;
				lengthScaleFactor = 1 - (1 - targetMinScale) * transitionProgress;
			}
			const activeLine = lines[renderBaseIndex];
			const activeNextLine = lines[renderBaseIndex + 1];
			const activeRenderEnd = activeLine ? Math.max(activeLine.renderHints?.renderEndTime ?? activeLine.endTime, activeNextLine ? activeNextLine.startTime - CLADDAGH_NEXT_LINE_ENTRY_LEAD_SECONDS : activeLine.endTime + 10) : void 0;
			const nextLine = lines[lineIndex + 1];
			const ownRenderEnd = Math.max(line.renderHints?.renderEndTime ?? line.endTime, nextLine ? nextLine.startTime - CLADDAGH_NEXT_LINE_ENTRY_LEAD_SECONDS : line.endTime + 10);
			const activeWordOffset = getLineWordOffset(activeSpacingInfo, latestTime, activeRenderEnd);
			const ownWordOffset = getLineWordOffset(spacingInfo, latestTime, ownRenderEnd);
			const activeLineProgress = getLinePlaybackProgress(activeSpacingInfo, latestTime, activeRenderEnd);
			const backOrbitFollow = Math.PI * CLADDAGH_BACK_ORBIT_FOLLOW_RATIO * (1 - Math.pow(1 - activeLineProgress, 1.35));
			let wordOffset = ownWordOffset;
			if (lineIndex < centerLineIndex) {} else {
				const backFollowFactor = lineIndex > centerLineIndex ? 1 : clamp(lineDiffFromCenter, 0, 1);
				wordOffset += (activeWordOffset * CLADDAGH_BACK_FOLLOW_RATIO + backOrbitFollow) * backFollowFactor;
			}
			const R_ref = currentRx;
			const R_major = currentRx;
			const R_minor = currentRx * .09;
			for (let i = 0; i < mvsLength; i++) {
				const el = charRefs.current[i];
				if (!el) continue;
				const item = spacingInfo[i];
				const nominalAngle = item.nominalAngle;
				const deltaDist = (lineIndex * Math.PI + nominalAngle - curLineOffset - wordOffset) * R_ref;
				const thetaCurve = deltaDist / R_major;
				const localCos = Math.cos(thetaCurve);
				const D = (localCos + 1) / 2;
				const spacingFactor = .35 + .65 * Math.pow(D, 1.2);
				const rawX = Math.sin(thetaCurve) * R_major * spacingFactor;
				let rawY = localCos * R_minor;
				if (line.isChorus) {
					const staggerAmount = baseFontSize * (.06 + power * .12);
					rawY += (i % 2 === 0 ? 1 : -1) * staggerAmount;
				}
				const thetaRot = -((ellipseTiltDeg ?? 45) * Math.PI) / 180;
				const cosTheta = Math.cos(thetaRot);
				const sinTheta = Math.sin(thetaRot);
				const x = rawX * cosTheta - rawY * sinTheta;
				const y = rawX * sinTheta + rawY * cosTheta;
				const tangentX = Math.cos(thetaCurve) * R_major;
				const tangentY = -Math.sin(thetaCurve) * R_minor;
				const rotatedTangentX = tangentX * cosTheta - tangentY * sinTheta;
				const rotatedTangentY = tangentX * sinTheta + tangentY * cosTheta;
				const tangentAngle = normalizeReadableAngle(Math.atan2(rotatedTangentY, rotatedTangentX) * 180 / Math.PI);
				const lineDiffNormalized = lineDiffFromCenter;
				const activeLineFactor = Math.max(0, 1 - lineDiffNormalized);
				const maxVisibleDist = currentRx * .48;
				const distRatio = Math.min(1, Math.abs(deltaDist) / maxVisibleDist);
				const F = activeLineFactor * Math.pow(1 - distRatio, 1.8);
				const distanceOpacity = .68 + .32 * Math.pow(D, 1.9);
				let finalOpacity = (.35 + .65 * Math.pow(D, 1.5) * (.35 + .65 * F)) * distanceOpacity;
				const lineWindowFade = clamp(2 - lineDiffNormalized, 0, 1);
				finalOpacity = finalOpacity * lineWindowFade;
				if (lineIndex < centerLineIndex) {
					const pastFade = Math.max(0, 1 - lineDiffNormalized);
					finalOpacity = finalOpacity * pastFade;
				}
				finalOpacity = finalOpacity * lengthFadeFactor;
				if (isUpcomingLine) finalOpacity = finalOpacity * (.18 + .82 * upcomingEntryProgress);
				let boundaryFade = 1;
				if (lineDiffFromCenter > .02) {
					const cosThreshold = 1 - 1.2 * clamp((lineDiffFromCenter - .3) / .6, 0, 1);
					if (localCos > cosThreshold) boundaryFade = clamp(1 - (localCos - cosThreshold) / .15, 0, 1);
				}
				finalOpacity = finalOpacity * boundaryFade;
				const opacityText = finalOpacity.toFixed(3);
				if (Number(opacityText) === 0 && Number(written.get(el)?.opacity ?? 1) === 0) continue;
				const scale = (.22 + .98 * Math.pow(D, 1.5)) * (1 + (focusScaleRatio ?? .65) * F) * lengthScaleFactor * (item.scaleFactor ?? 1);
				const blur = 8 * (1 - D) * (1 - .5 * F);
				const tiltAngle = clamp(tangentAngle * (.4 + .6 * D), -38, 38);
				const transform = `translate3d(calc(-50% + ${x.toFixed(1)}px), calc(-50% + ${y.toFixed(1)}px), 0px) rotate(${tiltAngle.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
				const blurFilter = blur < .2 ? "" : `blur(${blur.toFixed(2)}px)`;
				let glowFilter = "";
				let charProgress = 0;
				if (latestTime >= item.endTime) charProgress = 1;
				else if (latestTime > item.startTime) {
					const dur = item.endTime - item.startTime;
					charProgress = dur > 0 ? (latestTime - item.startTime) / dur : 1;
				}
				const baseGlow = line.isChorus ? (36 + power * 24) * Math.pow(F, 1.5) : 24 * Math.pow(F, 2);
				const finalHighlightColor = item.charColor || highlightColor;
				let targetColor = baseColor;
				let currentAlpha = .55;
				let flashPop = 0;
				if (charProgress >= 1) {
					targetColor = finalHighlightColor;
					currentAlpha = 1;
				} else if (charProgress > 0) {
					const progressFactor = Math.min(1, charProgress * 15);
					currentAlpha = .55 + .45 * progressFactor;
					targetColor = mixColors(baseColor, finalHighlightColor, progressFactor, currentAlpha);
					if (charProgress < .4) flashPop = Math.pow(1 - charProgress / .4, 2) * .65;
				}
				const glowAsFilter = isGlowBlurQuantized();
				const currentGlowRadius = baseGlow * (1 + flashPop);
				let textShadow = "none";
				const shadowFade = clamp((currentGlowRadius - .5) / 2, 0, 1);
				if (currentGlowRadius > .5 && shadowFade > .01) {
					const fadedTargetColor = mixColors(targetColor, targetColor, 0, currentAlpha * shadowFade);
					if (glowAsFilter) glowFilter = buildCladdaghGlowFilter(targetColor, theme.primaryColor || "#ffffff", currentGlowRadius, currentAlpha, shadowFade, Boolean(line.isChorus));
					else if (line.isChorus) {
						const innerGlowColor = mixColors(targetColor, theme.primaryColor || "#ffffff", .65, shadowFade);
						textShadow = `0 0 ${quantizeShadowBlur(currentGlowRadius * .35)}px ${innerGlowColor}, 0 0 ${quantizeShadowBlur(currentGlowRadius)}px ${fadedTargetColor}, 0 0 ${quantizeShadowBlur(currentGlowRadius * 1.6)}px ${fadedTargetColor}`;
					} else textShadow = `0 0 ${quantizeShadowBlur(currentGlowRadius)}px ${fadedTargetColor}`;
				}
				writeGlyph(el, {
					transform,
					opacity: opacityText,
					color: targetColor,
					textShadow,
					filter: [glowFilter, blurFilter].filter(Boolean).join(" ") || "none"
				});
			}
			const translationLength = translationSpacingInfo.length;
			if (translationLength > 0) {
				const thetaRot = -((ellipseTiltDeg ?? 45) * Math.PI) / 180;
				const cosTheta = Math.cos(thetaRot);
				const sinTheta = Math.sin(thetaRot);
				const lineDiffNormalized = lineDiffFromCenter;
				const activeLineFactor = Math.max(0, 1 - lineDiffNormalized);
				const maxVisibleDist = currentRx * .48;
				const focusScale = focusScaleRatio ?? .65;
				const gapPx = baseFontSize * .62 * (1 + focusScale * .5) + translationFontPx * .8;
				const sungGlyphs = getLinePlaybackProgress(spacingInfo, latestTime, ownRenderEnd) * translationLength;
				for (let i = 0; i < translationLength; i++) {
					const el = translationRefs.current[i];
					if (!el) continue;
					const item = translationSpacingInfo[i];
					const deltaDist = (lineIndex * Math.PI + item.nominalAngle - curLineOffset - wordOffset) * R_ref;
					const thetaCurve = deltaDist / R_major;
					const localCos = Math.cos(thetaCurve);
					const D = (localCos + 1) / 2;
					const depthScale = .22 + .98 * Math.pow(D, 1.5);
					const spacingFactor = .35 + .65 * Math.pow(D, 1.2);
					const rawX = Math.sin(thetaCurve) * R_major * spacingFactor;
					const rawY = localCos * R_minor + gapPx * depthScale;
					const x = rawX * cosTheta - rawY * sinTheta;
					const y = rawX * sinTheta + rawY * cosTheta;
					const tangentX = Math.cos(thetaCurve) * R_major;
					const tangentY = -Math.sin(thetaCurve) * R_minor;
					const tangentAngle = normalizeReadableAngle(Math.atan2(tangentX * sinTheta + tangentY * cosTheta, tangentX * cosTheta - tangentY * sinTheta) * 180 / Math.PI);
					const F = activeLineFactor * Math.pow(1 - Math.min(1, Math.abs(deltaDist) / maxVisibleDist), 1.8);
					let opacity = (.35 + .65 * Math.pow(D, 1.5) * (.35 + .65 * F)) * (.68 + .32 * Math.pow(D, 1.9));
					opacity *= clamp(2 - lineDiffNormalized, 0, 1) * lengthFadeFactor * .9;
					if (lineIndex < centerLineIndex) opacity *= Math.max(0, 1 - lineDiffNormalized);
					if (isUpcomingLine) opacity *= .18 + .82 * upcomingEntryProgress;
					if (lineDiffFromCenter > .02) {
						const cosThreshold = 1 - 1.2 * clamp((lineDiffFromCenter - .3) / .6, 0, 1);
						if (localCos > cosThreshold) opacity *= clamp(1 - (localCos - cosThreshold) / .15, 0, 1);
					}
					const opacityText = opacity.toFixed(3);
					if (Number(opacityText) === 0 && Number(written.get(el)?.opacity ?? 1) === 0) continue;
					const scale = depthScale * (1 + focusScale * .35 * F) * lengthScaleFactor * item.scaleFactor;
					const blur = 8 * (1 - D) * (1 - .5 * F);
					const tiltAngle = clamp(tangentAngle * (.4 + .6 * D), -38, 38);
					const sung = clamp(sungGlyphs - i, 0, 1);
					writeGlyph(el, {
						transform: `translate3d(calc(-50% + ${x.toFixed(1)}px), calc(-50% + ${y.toFixed(1)}px), 0px) rotate(${tiltAngle.toFixed(2)}deg) scale(${scale.toFixed(3)})`,
						opacity: opacityText,
						color: sung > 0 ? mixColors(baseColor, highlightColor, sung, .55 + .3 * sung) : baseColor,
						textShadow: "none",
						filter: blur < .2 ? "none" : `blur(${blur.toFixed(2)}px)`
					});
				}
			}
		};
		let anglePending = false;
		const leaveRingSettle = joinRingSettle(() => {
			if (anglePending) {
				anglePending = false;
				handler(currentTime.get());
			}
		});
		const handleAngle = () => {
			if (lineOffset.isAnimating() && isRingSettleStillToCome()) anglePending = true;
			else handler(currentTime.get());
		};
		const handleTime = (latestTime) => {
			if (anglePending && shouldHoldCladdaghFrameForPlaybackReset(previousTimeRef.current, latestTime, centerLineIndex)) handler(previousTimeRef.current);
			anglePending = false;
			handler(latestTime);
		};
		const unsubscribeTime = currentTime.on("change", handleTime);
		const unsubscribeOffset = lineOffset.on("change", handleAngle);
		handler(currentTime.get());
		return () => {
			leaveRingSettle();
			unsubscribeTime();
			unsubscribeOffset();
		};
	}, [
		spacingInfo,
		translationSpacingInfo,
		translationFontPx,
		lineIndex,
		centerLineIndex,
		lineOffset,
		Rx,
		Ry,
		audioPower,
		currentTime,
		containerWidth,
		containerHeight,
		activeSpacingInfo,
		renderBaseIndex,
		highlightColor,
		baseColor,
		focusScaleRatio,
		ellipseTiltDeg,
		lines,
		line
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "absolute inset-0 pointer-events-none w-full h-full",
		children: [spacingInfo.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			ref: (el) => {
				charRefs.current[idx] = el;
			},
			style: {
				position: "absolute",
				left: "50%",
				top: "50%",
				opacity: 0,
				transform: "translate3d(-50%, -50%, 0px) scale(0.2)",
				transformOrigin: "center center",
				willChange: "transform, opacity, filter, color, text-shadow",
				fontFamily: fontStack,
				fontSize: `${baseFontSize}px`,
				fontWeight,
				letterSpacing: `${CLADDAGH_LETTER_SPACING_EM}em`,
				whiteSpace: "nowrap",
				color: baseColor
			},
			children: item.char
		}, idx)), translationSpacingInfo.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			ref: (el) => {
				translationRefs.current[idx] = el;
			},
			"data-claddagh-translation": true,
			style: {
				position: "absolute",
				left: "50%",
				top: "50%",
				opacity: 0,
				transform: "translate3d(-50%, -50%, 0px) scale(0.2)",
				transformOrigin: "center center",
				willChange: "transform, opacity, filter, color",
				fontFamily: resolvedTranslationFontStack,
				fontSize: `${translationFontPx}px`,
				fontWeight: translationFontWeight,
				letterSpacing: `${CLADDAGH_LETTER_SPACING_EM}em`,
				whiteSpace: "nowrap",
				color: baseColor
			},
			children: item.char
		}, `translation-${idx}`))]
	});
};
//#endregion
//#region src/components/visualizer/claddagh/VisualizerCladdagh.tsx
var VisualizerCladdagh = (props) => {
	const { currentTime, currentLineIndex, lines, theme, subtitleTheme, showText = true, lyricsFontScale = 1, subtitleFontScale = 1, subtitleOverlayOpacity, subtitleOverlayBackground, subtitleUpcomingLyricsBlur, hideTranslationSubtitle, subtitleOverlayLayout, audioPower, audioBands, claddaghTuning = DEFAULT_CLADDAGH_TUNING, paused = false } = props;
	const positionX = claddaghTuning.positionX ?? 0;
	const positionY = claddaghTuning.positionY ?? 0;
	const showRingTranslation = claddaghTuning.showTranslation === true;
	const translationFontStack = resolveThemeTranslationFontStack(subtitleTheme ?? theme);
	const translationFontWeight = resolveThemeFontWeight(subtitleTheme ?? theme, 600);
	const centerNormalTiltDeg = 90 - claddaghTuning.ellipseTiltDeg;
	const isRawScaleRef = (0, import_react.useRef)(false);
	const glowIntensityRef = (0, import_react.useRef)(0);
	const normalizePower = (0, import_react.useCallback)((power) => {
		if (!Number.isFinite(power)) return 0;
		if (power > 1) isRawScaleRef.current = true;
		return Math.max(0, Math.min(1, isRawScaleRef.current ? power / 255 : power));
	}, []);
	const { activeLine, upcomingLine, recentCompletedLine, nextLines } = useVisualizerRuntime({
		currentTime,
		currentLineIndex,
		lines
	});
	const isChorus = activeLine?.isChorus ?? false;
	const smoothedBass = useSpring(audioBands.bass, {
		stiffness: 150,
		damping: 25
	});
	const smoothedVocal = useSpring(audioBands.vocal, {
		stiffness: 120,
		damping: 24
	});
	const fontStack = resolveThemeFontStack(theme);
	const baseFontSize = 72 * lyricsFontScale;
	const fontSpec = `${resolveThemeFontWeight(theme, 700)} ${baseFontSize}px ${fontStack}`;
	const containerRef = (0, import_react.useRef)(null);
	const axisLineRef = (0, import_react.useRef)(null);
	const [dimensions, setDimensions] = (0, import_react.useState)({
		width: 800,
		height: 600
	});
	(0, import_react.useEffect)(() => {
		const lineEl = axisLineRef.current;
		if (!lineEl) return;
		let frameId = 0;
		const updateColors = () => {
			const bassPower = paused ? 0 : normalizePower(smoothedBass.get());
			const vocalPower = paused ? 0 : normalizePower(smoothedVocal.get());
			const fromColor = theme.primaryColor || "#ffffff";
			let toColor = theme.accentColor || "#ffffff";
			if (toColor === fromColor && theme.secondaryColor) toColor = theme.secondaryColor;
			if (toColor === fromColor) toColor = "#ffffff";
			const colorDelta = Math.max(0, Math.max(bassPower, vocalPower) - .02);
			const colorRatio = Math.min(1, colorDelta / .58);
			const mixed = mixColors(fromColor, toColor, colorRatio, .2 + .75 * colorRatio);
			const gradientString = `linear-gradient(90deg, transparent, ${mixed} 20%, ${mixed} 80%, transparent)`;
			lineEl.style.background = gradientString;
			lineEl.style.backgroundImage = gradientString;
			const bassSqr = bassPower * bassPower;
			const scaleX = 1 + bassSqr * 1.5;
			const scaleY = 1 + bassSqr * .5;
			lineEl.style.transform = `translate(-50%, -50%) rotate(${centerNormalTiltDeg}deg) scale(${scaleX}, ${scaleY})`;
			const targetIntensity = isChorus ? 1 : 0;
			const diff = targetIntensity - glowIntensityRef.current;
			if (Math.abs(diff) > .01) {
				glowIntensityRef.current += Math.sign(diff) * .05;
				glowIntensityRef.current = Math.max(0, Math.min(1, glowIntensityRef.current));
			} else glowIntensityRef.current = targetIntensity;
			const glowIntensity = glowIntensityRef.current;
			if (glowIntensity > .001) {
				const glowSize = (4 + bassPower * 12) * glowIntensity;
				const glowColor = colorWithAlpha(mixed, glowIntensity);
				lineEl.style.filter = `drop-shadow(0 0 ${glowSize.toFixed(1)}px ${glowColor})`;
			} else lineEl.style.filter = "none";
			frameId = requestAnimationFrame(updateColors);
		};
		frameId = requestAnimationFrame(updateColors);
		return () => {
			cancelAnimationFrame(frameId);
		};
	}, [
		smoothedBass,
		smoothedVocal,
		theme.primaryColor,
		theme.accentColor,
		theme.secondaryColor,
		centerNormalTiltDeg,
		paused,
		isChorus,
		claddaghTuning.showAxisLine
	]);
	(0, import_react.useEffect)(() => {
		const container = containerRef.current;
		if (container) {
			const rect = container.getBoundingClientRect();
			if (rect.width > 0 && rect.height > 0) setDimensions({
				width: rect.width,
				height: rect.height
			});
		}
		const observer = new ResizeObserver((entries) => {
			const entry = entries[0];
			if (entry) {
				const { width, height } = entry.contentRect;
				if (width > 0 && height > 0) setDimensions({
					width,
					height
				});
			}
		});
		if (container) observer.observe(container);
		return () => observer.disconnect();
	}, []);
	const Rx = (dimensions.width > 0 ? Math.min(dimensions.width * .44, 560) : 360) * claddaghTuning.radiusScale;
	const Ry = Rx > 0 ? Rx * .707 : 254;
	const activeTextSpacingScale = (1 + claddaghTuning.focusScaleRatio) / (1 + DEFAULT_CLADDAGH_TUNING.focusScaleRatio);
	if (typeof window !== "undefined") {
		window.visualizerDimensions = dimensions;
		window.visualizerRx = Rx;
		window.visualizerRy = Ry;
	}
	const focusIndex = currentLineIndex !== -1 ? currentLineIndex : recentCompletedLine ? lines.indexOf(recentCompletedLine) : -1;
	const centerLineIndex = Math.max(-1, focusIndex);
	const [renderBaseIndex, setRenderBaseIndex] = (0, import_react.useState)(centerLineIndex);
	const activeSpacingInfo = (0, import_react.useMemo)(() => {
		const line = lines[renderBaseIndex];
		if (!line) return [];
		return buildMeasuredSpacingInfo(adjustCladdaghTimeline(buildLineGraphemeTimeline(line), line), fontSpec, baseFontSize, Rx, activeTextSpacingScale, claddaghTuning.letterSpacingOffset);
	}, [
		lines,
		renderBaseIndex,
		fontSpec,
		baseFontSize,
		Rx,
		activeTextSpacingScale,
		claddaghTuning.letterSpacingOffset
	]);
	const lineOffset = useMotionValue(centerLineIndex * Math.PI);
	const lastIndexRef = (0, import_react.useRef)(centerLineIndex);
	(0, import_react.useEffect)(() => {
		const prev = lastIndexRef.current;
		const curr = centerLineIndex;
		lastIndexRef.current = curr;
		if (Math.abs(curr - prev) > 1) {
			lineOffset.set(curr * Math.PI);
			setRenderBaseIndex(curr);
		} else {
			setRenderBaseIndex(curr);
			const controls = animate(lineOffset, curr * Math.PI, {
				type: "spring",
				stiffness: 55,
				damping: 14,
				mass: .9
			});
			return () => controls.stop();
		}
	}, [centerLineIndex, lineOffset]);
	const lineIndicesToRender = (0, import_react.useMemo)(() => {
		const indices = [];
		if (lines.length === 0) return [];
		for (let i = renderBaseIndex - 1; i <= renderBaseIndex + 2; i++) if (i >= 0 && i < lines.length) indices.push(i);
		if (indices.length === 0) indices.push(Math.max(0, Math.min(centerLineIndex, lines.length - 1)));
		return indices;
	}, [
		centerLineIndex,
		lines.length,
		renderBaseIndex
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(VisualizerShell, {
		theme,
		audioPower,
		audioBands,
		sharedProps: props,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
			initial: {
				opacity: 0,
				scale: .96,
				filter: "blur(4px)"
			},
			animate: {
				opacity: 1,
				scale: 1,
				filter: "blur(0px)"
			},
			exit: {
				opacity: 0,
				scale: 1.04,
				filter: "blur(4px)"
			},
			transition: {
				duration: .8,
				ease: [
					.16,
					1,
					.3,
					1
				]
			},
			ref: containerRef,
			className: "relative flex flex-col items-center justify-center w-full h-full overflow-hidden select-none",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute inset-0 overflow-hidden pointer-events-none z-[1]",
				children: claddaghTuning.showAxisLine && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					ref: axisLineRef,
					style: {
						position: "absolute",
						left: `${50 + positionX}%`,
						top: `${50 + positionY}%`,
						width: "300px",
						height: "4px",
						transform: `translate(-50%, -50%) rotate(${centerNormalTiltDeg}deg) scale(1, 1)`,
						transformOrigin: "center center",
						willChange: "background, transform, filter"
					}
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				style: {
					width: "100%",
					height: "100%",
					position: "relative",
					zIndex: 10,
					transform: positionX !== 0 || positionY !== 0 ? `translate(${positionX}%, ${positionY}%)` : void 0
				},
				children: showText && Rx > 0 && Ry > 0 && lineIndicesToRender.map((idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RingLine, {
					line: lines[idx],
					lineIndex: idx,
					centerLineIndex,
					currentTime,
					lineOffset,
					theme,
					lyricsFontScale,
					Rx,
					Ry,
					audioPower: smoothedBass,
					containerWidth: dimensions.width,
					containerHeight: dimensions.height,
					activeSpacingInfo,
					renderBaseIndex,
					lines,
					focusScaleRatio: claddaghTuning.focusScaleRatio,
					ellipseTiltDeg: claddaghTuning.ellipseTiltDeg,
					textSpacingScale: activeTextSpacingScale,
					letterSpacingOffset: claddaghTuning.letterSpacingOffset,
					translation: showRingTranslation ? lines[idx].translation : void 0,
					translationFontStack,
					translationFontWeight,
					translationScale: claddaghTuning.translationScale ?? 1,
					translationLetterSpacingOffset: claddaghTuning.translationLetterSpacingOffset ?? 0
				}, idx))
			})]
		}), showText && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VisualizerSubtitleOverlay, {
			showText,
			activeLine,
			recentCompletedLine,
			nextLines,
			theme,
			subtitleTheme,
			translationFontSize: "clamp(1.1rem, 2.2vw, 1.45rem)",
			upcomingFontSize: "clamp(0.95rem, 1.8vw, 1.2rem)",
			subtitleOverlayOpacity,
			subtitleOverlayBackground,
			subtitleUpcomingLyricsBlur,
			subtitleFontScale,
			hideTranslationSubtitle,
			subtitleOverlayLayout
		})]
	});
};
//#endregion
export { VisualizerCladdagh as default };
