import { r as __toESM } from "./rolldown-runtime-DC62tzP2.js";
import { t as require_react } from "./react-DGJh82ui.js";
import { Mt as require_jsx_runtime, Nt as useTranslation, U as motion, W as AnimatePresence } from "./urlBackground-DWGA5EF_.js";
import { n as mixColors, t as colorWithAlpha } from "./colorMix-18bH04yK.js";
import { c as DEFAULT_CADENZA_TUNING } from "./visualizerModes-4mwLQU-i.js";
import { a as getLineTransitionTiming, r as getLineRenderEndTime } from "./renderHints-Pal4_3Wz.js";
import { u as resolveLyricPixelRatio } from "./lyricRenderQuality-DBrYt9RT.js";
import { n as buildWordGraphemeTimings } from "./graphemeTiming-IA4FA-oV.js";
import { i as prepareWithSegments, n as layoutWithLines } from "./layout-XOiwsFxG.js";
import { F as resolveThemeFontStack, I as resolveThemeFontWeight, O as resolveWordColor } from "./stage-C42M-yc4.js";
import { a as useVisualizerRuntime, r as prepareActiveAndUpcoming } from "./runtime-C_wMBAjk.js";
import { t as VisualizerShell } from "./VisualizerShell-CqJ8Qjs5.js";
import { t as useLyricRenderQuality } from "./useLyricRenderQuality-CpNq8ev9.js";
import { t as VisualizerSubtitleOverlay } from "./VisualizerSubtitleOverlay-B7h8HA9A.js";
import { t as resolveSubtitleFontSizes } from "./subtitleFontSizes-DrbwP1Zd.js";
//#region src/components/visualizer/cadenza/cadenzaOverlayNodes.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var createOverlayWordNodes = () => {
	const outer = document.createElement("div");
	outer.className = "absolute left-0 top-0";
	outer.setAttribute("aria-hidden", "true");
	outer.style.transformOrigin = "0 0";
	const inner = document.createElement("div");
	inner.className = "whitespace-nowrap";
	inner.style.lineHeight = "1";
	inner.style.display = "inline-block";
	inner.style.position = "relative";
	const body = document.createElement("span");
	body.style.lineHeight = "1";
	body.style.display = "block";
	body.style.position = "relative";
	body.style.zIndex = "1";
	body.style.whiteSpace = "pre";
	const glow = document.createElement("span");
	glow.style.color = "transparent";
	glow.style.lineHeight = "1";
	glow.style.display = "block";
	glow.style.position = "absolute";
	glow.style.inset = "0";
	glow.style.zIndex = "0";
	glow.style.pointerEvents = "none";
	glow.style.whiteSpace = "pre";
	inner.appendChild(body);
	inner.appendChild(glow);
	outer.appendChild(inner);
	return {
		outer,
		inner,
		body,
		glow,
		glyphSpans: [],
		glyphSignature: "",
		written: null,
		glyphShadows: [],
		frame: -1
	};
};
/**
* Writes one frame of a word, skipping every value that is already on the node. Re-assigning
* `textContent` swaps the text node even when the string is the same, and the font and text
* are what make the browser lay the word out again - most words keep both for a whole line.
*/
var writeOverlayWord = (nodes, next) => {
	const written = nodes.written;
	if (written?.outerTransform !== next.outerTransform) nodes.outer.style.transform = next.outerTransform;
	if (written?.willChange !== next.willChange) nodes.outer.style.willChange = next.willChange;
	if (written?.font !== next.font) nodes.inner.style.font = next.font;
	if (written?.innerTransform !== next.innerTransform) nodes.inner.style.transform = next.innerTransform;
	if (written?.text !== next.text) nodes.body.textContent = next.text;
	if (written?.color !== next.color) nodes.body.style.color = next.color;
	if (written?.opacity !== next.opacity) nodes.body.style.opacity = next.opacity;
	if (written?.filter !== next.filter) nodes.body.style.filter = next.filter;
	nodes.written = next;
};
/** Sets a glyph span's text-shadow only when it differs from what the span already has. */
var writeOverlayGlyphShadow = (nodes, index, shadow) => {
	if (nodes.glyphShadows[index] === shadow) return;
	nodes.glyphShadows[index] = shadow;
	nodes.glyphSpans[index].style.textShadow = shadow;
};
var syncOverlayGlyphSpans = (nodes, texts) => {
	const glyphSignature = texts.join("");
	if (nodes.glyphSignature === glyphSignature) return;
	nodes.glow.replaceChildren();
	nodes.glyphSpans = texts.map((text) => {
		const span = document.createElement("span");
		span.textContent = text;
		span.style.color = "transparent";
		span.style.lineHeight = "1";
		nodes.glow.appendChild(span);
		return span;
	});
	nodes.glyphShadows = [];
	nodes.glyphSignature = glyphSignature;
};
var clearOverlayWordNodes = (overlayNodes) => {
	overlayNodes.forEach((nodes) => {
		nodes.outer.remove();
	});
	overlayNodes.clear();
};
//#endregion
//#region src/components/visualizer/cadenza/cadenzaEnvelopes.ts
var graphemeSegmenter = typeof Intl !== "undefined" ? new Intl.Segmenter(void 0, { granularity: "grapheme" }) : null;
var splitGraphemes = (text) => {
	if (!text) return [];
	if (graphemeSegmenter) return Array.from(graphemeSegmenter.segment(text), ({ segment }) => segment);
	return Array.from(text);
};
var clamp = (value, min, max) => Math.max(min, Math.min(max, value));
var mix = (from, to, amount) => from + (to - from) * amount;
var easeOutCubic = (value) => 1 - Math.pow(1 - clamp(value, 0, 1), 3);
var easeInOutQuad = (value) => {
	const normalized = clamp(value, 0, 1);
	return normalized < .5 ? 2 * normalized * normalized : 1 - Math.pow(-2 * normalized + 2, 2) / 2;
};
var isCJK = (text) => /[\u4e00-\u9fa5\u3040-\u30ff\uac00-\ud7af]/.test(text);
var getWordStatus = (time, lineTiming, word) => {
	const lookahead = lineTiming.wordRevealMode === "fast" ? .045 : lineTiming.wordRevealMode === "instant" ? 0 : .18;
	const activeEndTime = lineTiming.wordRevealMode === "instant" ? lineTiming.lineRenderEndTime : word.endTime;
	if (time >= word.startTime - lookahead && time <= activeEndTime) return "active";
	if (time > activeEndTime) return "passed";
	return "waiting";
};
var getWordProgress = (time, wordRevealMode, word) => {
	if (wordRevealMode === "instant") return time < word.startTime ? 0 : 1;
	const minDuration = wordRevealMode === "fast" ? .045 : .01;
	const duration = Math.max(word.endTime - word.startTime, minDuration);
	return clamp((time - word.startTime) / duration, 0, 1);
};
var getClassicKeyframedGlow = (progress) => {
	if (progress <= 0 || progress >= 1) return 0;
	if (progress < .3) return easeOutCubic(progress / .3);
	return 1 - clamp((progress - .3) / .7, 0, 1);
};
var getClassicGlowEnvelope = (time, lineTiming, word) => {
	if (lineTiming.wordRevealMode === "instant") {
		const activeEndTime = lineTiming.lineRenderEndTime;
		if (time < word.startTime || time > activeEndTime) return 0;
		return getClassicKeyframedGlow(clamp((time - word.startTime) / .067, 0, 1));
	}
	if (lineTiming.wordRevealMode === "fast") {
		const duration = Math.max(word.endTime - word.startTime, .045);
		if (time < word.startTime) return 0;
		if (time <= word.endTime) {
			const progress = clamp((time - word.startTime) / duration, 0, 1);
			if (progress < .14) return easeOutCubic(progress / .14);
			if (progress < .82) return 1;
			return mix(1, .92, (progress - .82) / .18);
		}
		const fadeOut = clamp((time - word.endTime) / .14, 0, 1);
		return Math.pow(1 - fadeOut, 2);
	}
	const duration = Math.max(word.endTime - word.startTime, .1);
	if (time < word.startTime) return 0;
	if (time <= word.endTime) {
		const progress = clamp((time - word.startTime) / duration, 0, 1);
		if (progress < .18) return easeOutCubic(progress / .18);
		if (progress < .9) return 1;
		return mix(1, .9, (progress - .9) / .1);
	}
	const fadeOut = clamp((time - word.endTime) / .9, 0, 1);
	return .9 * Math.pow(1 - fadeOut, 2);
};
var getClassicCharGlow = (time, word, glyphIndex, glyphCount, wordGraphemeTimings = []) => {
	const singleDuration = Math.max(word.endTime - word.startTime, .1) / Math.max(glyphCount, 1);
	const timing = wordGraphemeTimings[glyphIndex];
	const charDuration = timing ? Math.max(timing.endTime - timing.startTime, .001) : singleDuration;
	const charStartTime = timing?.startTime ?? word.startTime + singleDuration * glyphIndex;
	const animationDuration = charDuration * 6;
	const elapsed = time - charStartTime;
	const activeGlow = elapsed <= 0 ? 0 : getClassicKeyframedGlow(elapsed / animationDuration);
	if (time <= word.endTime) return activeGlow;
	return activeGlow * Math.pow(1 - clamp((time - word.endTime) / .9, 0, 1), 2);
};
var getClassicBodyMix = (time, lineTiming, word) => {
	if (lineTiming.wordRevealMode === "instant") {
		if (time < word.startTime) return 0;
		return time <= lineTiming.lineRenderEndTime ? 1 : 0;
	}
	if (time < word.startTime) return 0;
	if (time <= word.endTime) return getWordProgress(time, lineTiming.wordRevealMode, word);
	return 1 - clamp((time - word.endTime) / (lineTiming.wordRevealMode === "fast" ? .12 : .8), 0, 1);
};
var getClassicLineEnvelope = (time, line, lineTiming) => {
	if (!line) return {
		opacity: 1,
		scale: 1,
		blur: 0
	};
	const renderHints = lineTiming.renderHints;
	const lineEndTime = lineTiming.lineRenderEndTime;
	const linePassStart = Math.max(lineTiming.lastWordEndTime, line.startTime) + lineTiming.linePassHold;
	if (renderHints?.lineTransitionMode === "none") return {
		opacity: 1,
		scale: 1,
		blur: 0
	};
	if (renderHints?.lineTransitionMode === "fast") {
		const enterDuration = lineTiming.transitionTiming.enterDuration;
		const exitDuration = lineTiming.transitionTiming.exitDuration;
		const exitStart = Math.max(line.startTime + enterDuration + .01, linePassStart, lineEndTime - exitDuration);
		const enterProgress = easeOutCubic(clamp((time - line.startTime) / enterDuration, 0, 1));
		let opacity = mix(.65, 1, enterProgress);
		let scale = mix(.97, 1, enterProgress);
		let blur = mix(4, 0, enterProgress);
		const exitProgress = easeOutCubic(clamp((time - exitStart) / exitDuration, 0, 1));
		if (exitProgress > 0) {
			opacity = mix(opacity, 0, exitProgress);
			scale = mix(scale, 1.03, exitProgress);
			blur = Math.max(blur, mix(0, 6, exitProgress));
		}
		return {
			opacity: clamp(opacity, 0, 1),
			scale,
			blur
		};
	}
	const enterDuration = lineTiming.transitionTiming.enterDuration;
	const exitDuration = lineTiming.transitionTiming.exitDuration;
	const preEnter = Math.min(.1, enterDuration * .35);
	const enterProgress = easeOutCubic(clamp((time - (line.startTime - preEnter)) / (enterDuration + preEnter), 0, 1));
	let opacity = mix(0, 1, enterProgress);
	let scale = mix(.9, 1, enterProgress);
	let blur = mix(10, 0, enterProgress);
	const exitProgress = easeOutCubic(clamp((time - Math.max(linePassStart, lineEndTime - exitDuration)) / exitDuration, 0, 1));
	if (exitProgress > 0) {
		opacity *= 1 - exitProgress;
		scale = mix(scale, 1.1, exitProgress);
		blur = Math.max(blur, mix(0, 20, exitProgress));
	}
	return {
		opacity: clamp(opacity, 0, 1),
		scale,
		blur
	};
};
var getClassicPassedDrift = (time, word) => {
	if (time <= word.endTime) return 0;
	return easeInOutQuad(clamp((time - word.endTime) / 5, 0, 1));
};
var resolveLineRenderTiming = (line) => {
	const renderHints = line.renderHints ?? null;
	const wordRevealMode = renderHints?.wordRevealMode ?? "normal";
	const lastWord = line.words[line.words.length - 1];
	const rawDuration = renderHints?.rawDuration ?? Math.max(line.endTime - line.startTime, 0);
	const transitionTiming = getLineTransitionTiming(rawDuration, renderHints?.lineTransitionMode ?? "normal", wordRevealMode);
	return {
		renderHints,
		lineRenderEndTime: renderHints?.renderEndTime ?? line.endTime,
		wordRevealMode,
		lastWordEndTime: lastWord?.endTime ?? line.endTime,
		linePassHold: transitionTiming.linePassHold,
		transitionTiming
	};
};
var buildDomTextShadow = (color, intensity, blurScale = 1) => {
	const glow = clamp(intensity, 0, 1.6);
	if (glow <= .01) return "none";
	return [
		`0 0 40px ${colorWithAlpha(color, Math.min(.98, glow))}`,
		`0 0 40px ${colorWithAlpha(color, Math.min(.92, glow * .92))}`,
		`0 0 40px ${colorWithAlpha(color, Math.min(.35, glow * .26))}`
	].join(", ");
};
//#endregion
//#region src/components/visualizer/cadenza/cadenzaFragments.ts
var getActiveColor = (wordText, theme) => {
	return resolveWordColor(wordText, theme.wordColors, theme.accentColor);
};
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
		segmentMetas,
		graphemes
	};
};
var findWordRanges = (line, graphemes, theme) => {
	const ranges = [];
	let cursor = 0;
	for (let wordIndex = 0; wordIndex < line.words.length; wordIndex++) {
		const word = line.words[wordIndex];
		const target = splitGraphemes(word.text);
		let start = -1;
		for (let i = cursor; i <= graphemes.length - target.length; i++) {
			let isMatch = true;
			for (let j = 0; j < target.length; j++) if (graphemes[i + j] !== target[j]) {
				isMatch = false;
				break;
			}
			if (isMatch) {
				start = i;
				break;
			}
		}
		if (start === -1) start = clamp(cursor, 0, graphemes.length);
		const end = clamp(start + target.length, start, graphemes.length);
		ranges.push({
			wordIndex,
			word,
			start,
			end,
			color: getActiveColor(word.text, theme),
			graphemeTimings: buildWordGraphemeTimings(word)
		});
		cursor = end;
	}
	return ranges;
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
		for (let i = localStart; i < localEnd; i++) width += breakableFitAdvances[i] ?? 0;
		return width;
	}
	const fullWidth = prepared.widths[segmentIndex] ?? 0;
	if (segmentMeta.graphemeCount === 0) return fullWidth;
	return fullWidth * ((localEnd - localStart) / segmentMeta.graphemeCount);
};
var widthBetweenOffsets = (prepared, segmentMetas, startOffset, endOffset) => {
	if (endOffset <= startOffset) return 0;
	let width = 0;
	for (let segmentIndex = 0; segmentIndex < segmentMetas.length; segmentIndex++) {
		const meta = segmentMetas[segmentIndex];
		if (endOffset <= meta.graphemeStart) break;
		if (startOffset >= meta.graphemeEnd) continue;
		const sliceStart = Math.max(startOffset, meta.graphemeStart);
		const sliceEnd = Math.min(endOffset, meta.graphemeEnd);
		width += getPartialSegmentWidth(prepared, segmentIndex, meta, sliceStart, sliceEnd);
	}
	return width;
};
var buildLineFragments = (prepared, segmentMetas, graphemes, layout, ranges) => {
	const lineViews = layout.lines.map((line) => {
		const lineStart = cursorToGlobalOffset(line.start, segmentMetas);
		const lineEnd = cursorToGlobalOffset(line.end, segmentMetas);
		return {
			line,
			lineStart,
			lineEnd,
			fragments: ranges.flatMap((range) => {
				if (range.end <= lineStart || range.start >= lineEnd) return [];
				const fragmentStart = Math.max(range.start, lineStart);
				const fragmentEnd = Math.min(range.end, lineEnd);
				return [{
					wordIndex: range.wordIndex,
					lineIndex: 0,
					word: range.word,
					text: graphemes.slice(fragmentStart, fragmentEnd).join(""),
					color: range.color,
					startX: widthBetweenOffsets(prepared, segmentMetas, lineStart, fragmentStart),
					endX: widthBetweenOffsets(prepared, segmentMetas, lineStart, fragmentEnd),
					fragmentStartInWord: fragmentStart - range.start,
					fragmentEndInWord: fragmentEnd - range.start,
					wordGraphemeCount: Math.max(range.end - range.start, 1),
					wordGraphemeTimings: range.graphemeTimings,
					fragmentIndexInWord: 0,
					fragmentCountInWord: 1,
					isPrimaryFragment: true,
					isSplitAcrossLines: false
				}];
			})
		};
	});
	const fragmentCountByWord = /* @__PURE__ */ new Map();
	lineViews.forEach((lineView) => {
		lineView.fragments.forEach((fragment) => {
			fragmentCountByWord.set(fragment.wordIndex, (fragmentCountByWord.get(fragment.wordIndex) ?? 0) + 1);
		});
	});
	const seenFragmentsByWord = /* @__PURE__ */ new Map();
	return lineViews.map((lineView, lineIndex) => ({
		...lineView,
		fragments: lineView.fragments.map((fragment) => {
			const fragmentCountInWord = fragmentCountByWord.get(fragment.wordIndex) ?? 1;
			const fragmentIndexInWord = seenFragmentsByWord.get(fragment.wordIndex) ?? 0;
			seenFragmentsByWord.set(fragment.wordIndex, fragmentIndexInWord + 1);
			return {
				...fragment,
				lineIndex,
				fragmentIndexInWord,
				fragmentCountInWord,
				isPrimaryFragment: fragmentIndexInWord === 0,
				isSplitAcrossLines: fragmentCountInWord > 1
			};
		})
	}));
};
//#endregion
//#region src/components/visualizer/cadenza/cadenzaPlacements.ts
var buildEmphasisMap = (lineData, isInterlude) => {
	const emphasisMap = /* @__PURE__ */ new Map();
	if (isInterlude) return emphasisMap;
	const primaryFragments = lineData.flatMap((lineView) => lineView.fragments).filter((fragment) => fragment.isPrimaryFragment);
	const hero = primaryFragments.filter((fragment) => !fragment.isSplitAcrossLines && fragment.text.trim().length > 0).map((fragment) => {
		const graphemeCount = Math.max(fragment.wordGraphemeCount, splitGraphemes(fragment.word.text).length, 1);
		return {
			fragment,
			score: (isCJK(fragment.word.text) ? .18 : Math.min(graphemeCount * .08, .36)) + (1 - Math.abs(fragment.wordIndex - (primaryFragments.length - 1) / 2) / Math.max(primaryFragments.length, 1)) * .18
		};
	}).sort((a, b) => b.score - a.score)[0];
	if (hero) {
		const scoreBoost = 1 + clamp(hero.score - .48, 0, .52);
		emphasisMap.set(hero.fragment.wordIndex, 1.46 * scoreBoost);
	}
	return emphasisMap;
};
var buildWordPlacements = (lineData, fontPx, lineHeight, maxWidth, animationIntensity, seed, isInterlude) => {
	const totalHeight = Math.max(lineData.length, 1) * lineHeight;
	const baseMargin = animationIntensity === "calm" ? 4 : 6;
	const baseScale = animationIntensity === "chaotic" ? 1.02 : animationIntensity === "calm" ? 1 : 1.01;
	const emphasisMap = buildEmphasisMap(lineData, isInterlude);
	const heroWordIndex = [...emphasisMap.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] ?? null;
	const placements = [];
	const occupiedRects = [];
	const occupiedBands = /* @__PURE__ */ new Map();
	const occupiedMarks = [];
	let occupiedQueryStamp = 0;
	const collisionBandSize = Math.max(24, Math.round(lineHeight * .9));
	const getBandIndex = (value) => Math.floor(value / collisionBandSize);
	const registerOccupiedRect = (rect) => {
		const rectIndex = occupiedRects.length;
		occupiedRects.push(rect);
		const startBand = getBandIndex(rect.top);
		const endBand = getBandIndex(rect.bottom);
		for (let band = startBand; band <= endBand; band++) {
			const bucket = occupiedBands.get(band);
			if (bucket) bucket.push(rectIndex);
			else occupiedBands.set(band, [rectIndex]);
		}
	};
	const evaluateCollisionRect = (left, top, right, bottom) => {
		if (occupiedRects.length === 0) return {
			intersects: false,
			overlapArea: 0
		};
		occupiedQueryStamp += 1;
		const stamp = occupiedQueryStamp;
		const startBand = getBandIndex(top);
		const endBand = getBandIndex(bottom);
		let intersects = false;
		let overlapArea = 0;
		for (let band = startBand; band <= endBand; band++) {
			const bucket = occupiedBands.get(band);
			if (!bucket) continue;
			for (let bucketIndex = 0; bucketIndex < bucket.length; bucketIndex++) {
				const rectIndex = bucket[bucketIndex];
				if (occupiedMarks[rectIndex] === stamp) continue;
				occupiedMarks[rectIndex] = stamp;
				const rect = occupiedRects[rectIndex];
				const overlapWidth = Math.max(0, Math.min(right, rect.right) - Math.max(left, rect.left));
				const overlapHeight = Math.max(0, Math.min(bottom, rect.bottom) - Math.max(top, rect.top));
				if (overlapWidth <= 0 || overlapHeight <= 0) continue;
				intersects = true;
				overlapArea += overlapWidth * overlapHeight;
			}
		}
		return {
			intersects,
			overlapArea
		};
	};
	const pushPlacementRect = (left, top, width, height, padding) => {
		registerOccupiedRect({
			left: left - padding,
			top: top - height - padding,
			right: left + width + padding,
			bottom: top + padding
		});
	};
	const placementPlans = lineData.flatMap((lineView, lineIndex) => {
		const lineLeft = -lineView.line.width / 2;
		const baselineY = -totalHeight / 2 + fontPx + lineIndex * lineHeight;
		return lineView.fragments.map((fragment, fragmentIndex) => {
			const emphasis = emphasisMap.get(fragment.wordIndex) ?? 1;
			const width = Math.max(fragment.endX - fragment.startX, fontPx * .18);
			const scale = emphasis > 1 ? baseScale * emphasis : baseScale;
			const height = fontPx * scale * .95;
			return {
				fragment,
				lineIndex,
				fragmentIndex,
				baseX: lineLeft + fragment.startX,
				baseY: baselineY,
				emphasis,
				width,
				height,
				scale,
				collisionWidth: width * scale * (emphasis > 1 ? 1.48 : 1.26),
				collisionHeight: height * (emphasis > 1 ? 1.36 : 1.24),
				padding: baseMargin + (emphasis > 1 ? 10 : 2)
			};
		});
	}).sort((a, b) => {
		const emphasisDelta = b.emphasis - a.emphasis;
		if (Math.abs(emphasisDelta) > .001) return emphasisDelta;
		if (a.lineIndex !== b.lineIndex) return a.lineIndex - b.lineIndex;
		return a.fragment.startX - b.fragment.startX;
	});
	const primaryPlanByWordIndex = /* @__PURE__ */ new Map();
	placementPlans.forEach((plan) => {
		if (!primaryPlanByWordIndex.has(plan.fragment.wordIndex)) primaryPlanByWordIndex.set(plan.fragment.wordIndex, plan);
	});
	const heroPlan = heroWordIndex === null ? null : primaryPlanByWordIndex.get(heroWordIndex) ?? null;
	const heroMetrics = heroPlan ? {
		centerX: heroPlan.width * heroPlan.scale / 2,
		centerY: -heroPlan.height * .46,
		width: heroPlan.width * heroPlan.scale
	} : null;
	placementPlans.forEach((plan) => {
		const { fragment, lineIndex, fragmentIndex, emphasis, width, height, scale, collisionWidth, collisionHeight, padding } = plan;
		const wordSeed = seed + fragment.wordIndex * 17 + lineIndex * 31 + fragmentIndex * 13;
		const random = (offset) => {
			const x = Math.sin(wordSeed + offset) * 1e4;
			return x - Math.floor(x);
		};
		const rotate = 0;
		const passedRotate = (random(3) - .5) * (animationIntensity === "chaotic" ? 20 : 12);
		const entryOffsetX = 0;
		const entryOffsetY = 0;
		const step = Math.max(10, Math.round(fontPx * .14));
		const maxRadius = emphasis > 1 ? Math.max(20, lineHeight * .5) : Math.max(lineHeight * 2.2, collisionWidth * .75, 56);
		let preferredX = emphasis > 1 ? -width / 2 : plan.baseX;
		let preferredY = emphasis > 1 ? 0 : plan.baseY;
		if (!isInterlude && emphasis <= 1 && heroMetrics) {
			const wordCenterX = preferredX + width / 2;
			const wordCenterY = preferredY - height * .46;
			let dx = wordCenterX - heroMetrics.centerX;
			let dy = wordCenterY - heroMetrics.centerY;
			const distance = Math.hypot(dx, dy);
			if (distance < 1) {
				dx = preferredX >= 0 ? 1 : -1;
				dy = lineIndex % 2 === 0 ? -.65 : .65;
			}
			const minHeroSeparation = heroMetrics.width * .34 + width * .52 + padding * 2;
			if (distance < minHeroSeparation) {
				const normalizedDistance = Math.max(Math.hypot(dx, dy), 1);
				const ux = dx / normalizedDistance;
				const uy = dy / normalizedDistance;
				const push = minHeroSeparation - distance;
				preferredX += ux * push;
				preferredY += uy * push * .92;
			}
		}
		const horizontalMin = -maxWidth / 2 - 72;
		const horizontalMax = maxWidth / 2 + 72;
		const verticalMin = -Math.max(totalHeight * .9, lineHeight * 1.6);
		const verticalMax = Math.max(totalHeight * .9, lineHeight * 1.45);
		let chosenX = preferredX;
		let chosenY = preferredY;
		let found = false;
		let bestFallback = {
			x: preferredX,
			y: preferredY,
			score: Number.POSITIVE_INFINITY
		};
		const baseAngle = heroMetrics && emphasis <= 1 ? Math.atan2(preferredY, preferredX + width / 2) : 0;
		for (let radius = 0; radius <= maxRadius && !found; radius += step) {
			const sampleCount = radius === 0 ? 1 : emphasis > 1 ? 8 : Math.max(12, Math.round(Math.PI * 2 * radius / Math.max(step * 1.1, 10)));
			const candidates = radius === 0 ? [[0, 0]] : Array.from({ length: sampleCount }, (_, sampleIndex) => {
				const angle = baseAngle + sampleIndex / sampleCount * Math.PI * 2;
				const ellipseY = radius * (emphasis > 1 ? .8 : .92);
				return [Math.cos(angle) * radius, Math.sin(angle) * ellipseY];
			});
			for (const [dx, dy] of candidates) {
				const left = preferredX + dx - padding;
				const top = preferredY + dy - collisionHeight - padding;
				const right = left + collisionWidth + padding * 2;
				const bottom = top + collisionHeight + padding * 2;
				if (!(left >= horizontalMin && right <= horizontalMax && top >= verticalMin && bottom <= verticalMax)) continue;
				const collision = evaluateCollisionRect(left, top, right, bottom);
				const travel = Math.hypot(dx, dy);
				const score = collision.overlapArea * 2.2 + travel;
				if (score < bestFallback.score) bestFallback = {
					x: preferredX + dx,
					y: preferredY + dy,
					score
				};
				if (!collision.intersects) {
					chosenX = preferredX + dx;
					chosenY = preferredY + dy;
					pushPlacementRect(chosenX, chosenY, collisionWidth, collisionHeight, padding);
					found = true;
					break;
				}
			}
		}
		if (!found) {
			chosenX = bestFallback.x;
			chosenY = bestFallback.y;
			pushPlacementRect(chosenX, chosenY, collisionWidth, collisionHeight, padding);
		}
		const outwardX = chosenX + width / 2;
		const outwardY = chosenY - height * .46;
		const outwardLength = Math.max(Math.hypot(outwardX, outwardY), 1);
		const outwardUnitX = outwardX / outwardLength;
		const outwardUnitY = outwardY / outwardLength;
		const driftAmount = isInterlude ? 3 + random(6) * 3 : emphasis > 1 ? 4 + random(6) * 4 : animationIntensity === "chaotic" ? 8 + random(6) * 9 : 5 + random(6) * 6;
		const passedDriftX = outwardUnitX * driftAmount + (random(7) - .5) * 2.4;
		const passedDriftY = outwardUnitY * driftAmount * .72 + (random(8) - .5) * 2;
		placements.push({
			id: `${fragment.word.text}-${fragment.wordIndex}-${lineIndex}-${fragmentIndex}-${fragment.fragmentIndexInWord}`,
			wordIndex: fragment.wordIndex,
			word: fragment.word,
			text: fragment.text,
			color: fragment.color,
			x: chosenX,
			y: chosenY,
			width,
			height,
			rotate,
			scale,
			passedRotate,
			passedDriftX,
			passedDriftY,
			entryOffsetX,
			entryOffsetY,
			fragmentStartInWord: fragment.fragmentStartInWord,
			fragmentEndInWord: fragment.fragmentEndInWord,
			wordGraphemeCount: fragment.wordGraphemeCount,
			wordGraphemeTimings: fragment.wordGraphemeTimings,
			emphasis,
			isInterlude
		});
	});
	return placements;
};
//#endregion
//#region src/components/visualizer/cadenza/cadenzaPreparedState.ts
var chooseFontPx = (width, line) => {
	const graphemeCount = splitGraphemes(line.fullText).length || 1;
	const wordCount = line.words.length || 1;
	const widthBase = clamp(width * .086, 34, 94);
	const lengthPenalty = graphemeCount > 12 ? Math.min((graphemeCount - 12) * 1.8, 34) : 0;
	const densityPenalty = wordCount > 7 ? Math.min((wordCount - 7) * 1.5, 18) : 0;
	return clamp(widthBase - lengthPenalty - densityPenalty, 28, 104);
};
var buildCanvasFont = (theme, fontPx) => `${resolveThemeFontWeight(theme, 700)} ${fontPx}px ${resolveThemeFontStack(theme)}`;
var buildPreparedState = (line, context) => {
	const { showText, viewport, theme, tuning } = context;
	if (!showText || viewport.width <= 0 || viewport.height <= 0) return null;
	const fontPx = clamp(chooseFontPx(viewport.width, line) * tuning.fontScale, 24, 132);
	const font = buildCanvasFont(theme, fontPx);
	const prepared = prepareWithSegments(line.fullText, font);
	const text = prepared.segments.join("");
	const { segmentMetas, graphemes } = buildSegmentMetas(prepared);
	const lineHeight = Math.round(fontPx * (isCJK(text) ? 1.22 : 1.1));
	const availableWidth = Math.max(viewport.width - 48, 120);
	const minWidth = Math.min(220, availableWidth);
	const wrapCompression = graphemes.length > 12 ? clamp(.92 - (graphemes.length - 12) * .018, .62, .92) : .92;
	const compactWidthRatio = tuning.widthRatio * wrapCompression;
	const maxWidth = clamp(Math.min(viewport.width * compactWidthRatio, 820), minWidth, availableWidth);
	const layout = layoutWithLines(prepared, maxWidth, lineHeight);
	return {
		prepared,
		text,
		font,
		fontPx,
		lineHeight,
		maxWidth,
		layout,
		segmentMetas,
		graphemes,
		placements: buildWordPlacements(buildLineFragments(prepared, segmentMetas, graphemes, layout, findWordRanges(line, graphemes, theme)), fontPx, lineHeight, maxWidth, theme.animationIntensity, line.startTime * 1e3, line.fullText === "......")
	};
};
//#endregion
//#region src/components/visualizer/cadenza/VisualizerCadenza.tsx
var import_jsx_runtime = require_jsx_runtime();
/** Words are drawn waiting first and active last, so the word being sung sits on top. */
var STATUS_DRAW_ORDER = [
	"waiting",
	"passed",
	"active"
];
var VisualizerCadenza = (props) => {
	const { currentTime, currentLineIndex, lines, theme, subtitleTheme, audioPower, audioBands, showText = true, cadenzaTuning = DEFAULT_CADENZA_TUNING, lyricsFontScale = 1, subtitleFontScale = 1, subtitleOverlayOpacity, subtitleOverlayBackground, subtitleUpcomingLyricsBlur, isPlayerChromeHidden = false, hideTranslationSubtitle = false, subtitleOverlayLayout, isPreviewMode = false } = props;
	const { t } = useTranslation();
	const renderQuality = useLyricRenderQuality(cadenzaTuning.render);
	const renderScaleRef = (0, import_react.useRef)(isPreviewMode ? 1 : renderQuality.scale);
	(0, import_react.useEffect)(() => {
		renderScaleRef.current = isPreviewMode ? 1 : renderQuality.scale;
	}, [isPreviewMode, renderQuality.scale]);
	const [viewport, setViewport] = (0, import_react.useState)({
		width: 0,
		height: 0
	});
	const containerRef = (0, import_react.useRef)(null);
	const lineLayerRef = (0, import_react.useRef)(null);
	const overlayRef = (0, import_react.useRef)(null);
	const overlayNodesRef = (0, import_react.useRef)(/* @__PURE__ */ new Map());
	const textCanvasRef = (0, import_react.useRef)(null);
	const animatedPlacementRef = (0, import_react.useRef)(/* @__PURE__ */ new Map());
	const preparedStateCacheRef = (0, import_react.useRef)(/* @__PURE__ */ new Map());
	const preparedStateCacheContextKeyRef = (0, import_react.useRef)("");
	const lastFrameTimeRef = (0, import_react.useRef)(null);
	const { activeLine, recentCompletedLine, upcomingLine, nextLines } = useVisualizerRuntime({
		currentTime,
		currentLineIndex,
		lines,
		getLineEndTime: getLineRenderEndTime
	});
	const tuning = cadenzaTuning;
	const emptyFontSize = `clamp(${(1.5 * lyricsFontScale).toFixed(3)}rem, ${(3.5 * lyricsFontScale).toFixed(3)}vw, ${(2.25 * lyricsFontScale).toFixed(3)}rem)`;
	const { translationFontSize, upcomingFontSize } = resolveSubtitleFontSizes(lyricsFontScale);
	const preparedStateContext = (0, import_react.useMemo)(() => ({
		showText,
		viewport,
		theme,
		tuning: {
			fontScale: tuning.fontScale,
			widthRatio: tuning.widthRatio
		}
	}), [
		showText,
		theme,
		tuning.fontScale,
		tuning.widthRatio,
		viewport
	]);
	const preparedStateContextKey = (0, import_react.useMemo)(() => {
		const wordColorSignature = (theme.wordColors ?? []).map((entry) => `${typeof entry?.word === "string" ? entry.word : ""}:${typeof entry?.color === "string" ? entry.color : ""}`).join("||");
		return [
			showText ? "1" : "0",
			viewport.width,
			viewport.height,
			theme.fontStyle,
			theme.fontFamily ?? "",
			theme.fontFamilyStack?.join(",") ?? "",
			theme.fontWeight ?? "auto",
			theme.animationIntensity,
			theme.accentColor,
			tuning.fontScale,
			tuning.widthRatio,
			wordColorSignature
		].join("|");
	}, [
		theme.accentColor,
		showText,
		theme.animationIntensity,
		theme.fontFamily,
		theme.fontFamilyStack,
		theme.fontWeight,
		theme.fontStyle,
		theme.wordColors,
		tuning.fontScale,
		tuning.widthRatio,
		viewport.height,
		viewport.width
	]);
	if (preparedStateCacheContextKeyRef.current !== preparedStateContextKey) {
		preparedStateCacheRef.current.clear();
		preparedStateCacheContextKeyRef.current = preparedStateContextKey;
	}
	const getPreparedStateCacheKey = (line) => [
		line.startTime,
		line.endTime,
		line.fullText,
		line.words.length
	].join("|");
	(0, import_react.useEffect)(() => {
		const element = containerRef.current;
		if (!element) return;
		const observer = new ResizeObserver((entries) => {
			const entry = entries[0];
			if (!entry) return;
			setViewport({
				width: entry.contentRect.width,
				height: entry.contentRect.height
			});
		});
		observer.observe(element);
		return () => observer.disconnect();
	}, []);
	const preparedState = (0, import_react.useMemo)(() => {
		const getOrPrepareState = (line) => {
			if (!line) return null;
			const cacheKey = getPreparedStateCacheKey(line);
			const cached = preparedStateCacheRef.current.get(cacheKey);
			if (cached) return cached;
			const nextState = buildPreparedState(line, preparedStateContext);
			if (nextState) preparedStateCacheRef.current.set(cacheKey, nextState);
			return nextState;
		};
		if (!showText || viewport.width <= 0 || viewport.height <= 0) {
			getOrPrepareState(upcomingLine);
			return null;
		}
		return prepareActiveAndUpcoming({
			activeLine,
			upcomingLine,
			prepareLine: getOrPrepareState
		});
	}, [
		activeLine,
		preparedStateContext,
		upcomingLine,
		showText,
		viewport.height,
		viewport.width
	]);
	(0, import_react.useEffect)(() => {
		const textCanvas = textCanvasRef.current;
		const lineLayer = lineLayerRef.current;
		const overlay = overlayRef.current;
		if (!textCanvas || !lineLayer || !overlay || viewport.width <= 0 || viewport.height <= 0) return;
		let frameId = 0;
		const textContext = textCanvas.getContext("2d");
		if (!textContext) return;
		const placementIds = new Set(preparedState?.placements.map((placement) => placement.id));
		animatedPlacementRef.current.forEach((_value, key) => {
			if (!placementIds.has(key)) animatedPlacementRef.current.delete(key);
		});
		const placementGlyphs = /* @__PURE__ */ new Map();
		const glyphsOf = (placement) => {
			let entry = placementGlyphs.get(placement);
			if (!entry) {
				entry = {
					glyphs: splitGraphemes(placement.text),
					cjk: isCJK(placement.text)
				};
				placementGlyphs.set(placement, entry);
			}
			return entry;
		};
		const fontSet = typeof document !== "undefined" ? document.fonts : void 0;
		const forgetAscents = () => placementGlyphs.forEach((entry) => {
			entry.ascent = void 0;
		});
		fontSet?.addEventListener("loadingdone", forgetAscents);
		const byStatus = {
			waiting: [],
			passed: [],
			active: []
		};
		let frameNumber = 0;
		const draw = () => {
			const now = performance.now();
			const dt = lastFrameTimeRef.current === null ? 1 / 60 : clamp((now - lastFrameTimeRef.current) / 1e3, 1 / 240, .05);
			lastFrameTimeRef.current = now;
			const width = Math.max(Math.floor(viewport.width), 1);
			const height = Math.max(Math.floor(viewport.height), 1);
			const dpr = resolveLyricPixelRatio(window.devicePixelRatio || 1, renderScaleRef.current);
			if (textCanvas.width !== Math.floor(width * dpr) || textCanvas.height !== Math.floor(height * dpr)) {
				textCanvas.width = Math.floor(width * dpr);
				textCanvas.height = Math.floor(height * dpr);
				textCanvas.style.width = `${width}px`;
				textCanvas.style.height = `${height}px`;
			}
			textContext.setTransform(dpr, 0, 0, dpr, 0, 0);
			textContext.clearRect(0, 0, width, height);
			if (!showText || !preparedState || !activeLine) {
				lineLayer.style.opacity = "0";
				lineLayer.style.filter = "none";
				lineLayer.style.transform = "scale(1)";
				lineLayer.style.perspective = "1000px";
				clearOverlayWordNodes(overlayNodesRef.current);
				frameId = window.requestAnimationFrame(draw);
				return;
			}
			const time = currentTime.get();
			const lineTiming = resolveLineRenderTiming(activeLine);
			const lineEnvelope = getClassicLineEnvelope(time, activeLine, lineTiming);
			const wordRevealMode = lineTiming.wordRevealMode;
			const isInstantWordReveal = wordRevealMode === "instant";
			const lineSeed = Math.abs(Math.sin(activeLine.startTime * 997.1));
			const linePerspective = theme.animationIntensity === "chaotic" ? 500 + Math.round(lineSeed * 500) : 1e3;
			const energy = clamp(audioPower.get() / 255, 0, 1);
			const motionEnergy = energy * tuning.motionAmount;
			const verticalLift = Math.sin(time * 2.3) * (3 + motionEnergy * 8);
			const focusY = height * .42 + verticalLift;
			lineLayer.style.opacity = lineEnvelope.opacity.toString();
			lineLayer.style.filter = lineEnvelope.blur > .05 ? `blur(${lineEnvelope.blur.toFixed(2)}px)` : "none";
			lineLayer.style.transform = `scale(${lineEnvelope.scale})`;
			lineLayer.style.perspective = `${linePerspective}px`;
			textContext.font = preparedState.font;
			textContext.textBaseline = "alphabetic";
			textContext.lineJoin = "round";
			textContext.lineCap = "round";
			byStatus.waiting.length = 0;
			byStatus.passed.length = 0;
			byStatus.active.length = 0;
			for (const placement of preparedState.placements) byStatus[getWordStatus(time, lineTiming, placement.word)].push(placement);
			const overlayNodes = overlayNodesRef.current;
			frameNumber += 1;
			let placementIndex = -1;
			for (const status of STATUS_DRAW_ORDER) for (const placement of byStatus[status]) {
				placementIndex += 1;
				const progress = getWordProgress(time, wordRevealMode, placement.word);
				const passedAlpha = isInstantWordReveal ? 0 : theme.animationIntensity === "chaotic" ? .9 : .82;
				const pulse = status === "active" && !isInstantWordReveal ? 1 + Math.sin(time * 10 + placement.word.startTime * 5) * .04 * tuning.motionAmount : 1;
				const passedDriftProgress = isInstantWordReveal ? 0 : getClassicPassedDrift(time, placement.word);
				const targetScale = status === "waiting" ? isInstantWordReveal ? placement.scale : Math.max(placement.scale * .5, .5) : status === "active" ? isInstantWordReveal ? placement.scale : placement.scale * 1.3 * pulse : placement.scale;
				const targetRotation = status === "waiting" ? isInstantWordReveal ? placement.rotate : placement.rotate + 20 : status === "passed" ? isInstantWordReveal ? placement.rotate : placement.rotate + placement.passedRotate * passedDriftProgress : placement.rotate;
				const localFloatX = Math.sin(time * 1.2 + placementIndex * .6) * motionEnergy * 4;
				const localFloatY = Math.cos(time * 1.5 + placementIndex * .4) * motionEnergy * 2.5;
				const passedDriftX = status === "passed" ? placement.passedDriftX * passedDriftProgress : 0;
				const passedDriftY = status === "passed" ? placement.passedDriftY * passedDriftProgress : 0;
				const targetX = width / 2 + placement.x + localFloatX + passedDriftX + (status === "waiting" ? placement.entryOffsetX : 0);
				const targetY = focusY + placement.y + localFloatY + passedDriftY + (status === "waiting" ? placement.entryOffsetY : 0);
				const targetBodyAlpha = status === "waiting" ? 0 : status === "active" ? 1 : passedAlpha;
				const targetBlur = status === "waiting" && !isInstantWordReveal ? 10 : 0;
				const targetActiveMix = getClassicBodyMix(time, lineTiming, placement.word);
				const targetGlowAlpha = getClassicGlowEnvelope(time, lineTiming, placement.word);
				const transformTransitionAmount = 1 - Math.exp(-11 * dt);
				const visualTransitionAmount = 1 - Math.exp(-14 * dt);
				const stateMap = animatedPlacementRef.current;
				const existingState = stateMap.get(placement.id);
				const shouldInitializeAsActive = isInstantWordReveal && time >= placement.word.startTime;
				const animatedState = existingState ?? {
					x: width / 2 + placement.x + placement.entryOffsetX,
					y: focusY + placement.y + placement.entryOffsetY,
					rotation: shouldInitializeAsActive ? targetRotation : targetRotation + 16,
					scale: shouldInitializeAsActive ? targetScale : Math.max(placement.scale * .5, .5),
					bodyAlpha: shouldInitializeAsActive ? targetBodyAlpha : 0,
					blur: shouldInitializeAsActive ? targetBlur : 10,
					activeMix: shouldInitializeAsActive ? targetActiveMix : 0,
					glowAlpha: shouldInitializeAsActive ? targetGlowAlpha : 0
				};
				animatedState.x = mix(animatedState.x, targetX, transformTransitionAmount);
				animatedState.y = mix(animatedState.y, targetY, transformTransitionAmount);
				animatedState.rotation = mix(animatedState.rotation, targetRotation, transformTransitionAmount);
				animatedState.scale = mix(animatedState.scale, targetScale, transformTransitionAmount);
				animatedState.bodyAlpha = mix(animatedState.bodyAlpha, targetBodyAlpha, visualTransitionAmount);
				animatedState.blur = mix(animatedState.blur, targetBlur, visualTransitionAmount);
				animatedState.activeMix = mix(animatedState.activeMix, targetActiveMix, visualTransitionAmount);
				animatedState.glowAlpha = mix(animatedState.glowAlpha, targetGlowAlpha, 1 - Math.exp(-16 * dt));
				stateMap.set(placement.id, animatedState);
				if (animatedState.bodyAlpha < .015 && animatedState.glowAlpha < .015) continue;
				const drawX = animatedState.x;
				const drawBaselineY = animatedState.y;
				const visualWidth = placement.width * animatedState.scale;
				const visualHeight = placement.height * animatedState.scale;
				const highlightHeight = visualHeight * (status === "active" ? 1.08 : 1);
				const scaledLeft = drawX - (visualWidth - placement.width) / 2;
				if (status === "active" && !placement.isInterlude) {
					if (activeLine.isChorus) {
						const rippleRadius = Math.max(visualWidth, highlightHeight) * (.55 + progress * .45);
						textContext.strokeStyle = colorWithAlpha(placement.color, .45 * (1 - progress) * animatedState.bodyAlpha);
						textContext.lineWidth = 1.2;
						textContext.beginPath();
						textContext.arc(scaledLeft + visualWidth / 2, drawBaselineY - visualHeight * .42, rippleRadius, 0, Math.PI * 2);
						textContext.stroke();
					}
				}
				const textX = -placement.width / 2;
				const textY = placement.height * .42;
				const textColor = mixColors(theme.primaryColor, placement.color, animatedState.activeMix);
				const overlayAnchorX = drawX + placement.width / 2;
				const overlayAnchorY = drawBaselineY - placement.height * .42;
				const overlayOffsetX = textX;
				const placementText = glyphsOf(placement);
				placementText.ascent ??= textContext.measureText(placement.text).actualBoundingBoxAscent;
				const overlayOffsetY = textY - (placementText.ascent || preparedState.fontPx * .78);
				const glyphs = placementText.glyphs;
				const shouldSplitGlow = wordRevealMode === "normal" && !placementText.cjk && glyphs.length > 1;
				const blurScale = 1 + energy * .22;
				let overlayWord = overlayNodes.get(placement.id);
				if (!overlayWord) {
					overlayWord = createOverlayWordNodes();
					overlayNodes.set(placement.id, overlayWord);
					overlay.appendChild(overlayWord.outer);
				}
				overlayWord.frame = frameNumber;
				writeOverlayWord(overlayWord, {
					outerTransform: `translate3d(${overlayAnchorX}px, ${overlayAnchorY}px, 0) rotate(${animatedState.rotation}deg) scale(${animatedState.scale})`,
					willChange: "transform",
					font: preparedState.font,
					innerTransform: `translate3d(${overlayOffsetX}px, ${overlayOffsetY}px, 0)`,
					text: placement.text,
					color: textColor,
					opacity: animatedState.bodyAlpha.toString(),
					filter: animatedState.blur > .05 ? `blur(${animatedState.blur.toFixed(2)}px)` : "none"
				});
				const glowTexts = shouldSplitGlow ? glyphs : [placement.text];
				syncOverlayGlyphSpans(overlayWord, glowTexts);
				if (shouldSplitGlow) for (let glyphIndex = 0; glyphIndex < overlayWord.glyphSpans.length; glyphIndex += 1) {
					const absoluteIndex = placement.fragmentStartInWord + glyphIndex;
					const intensity = getClassicCharGlow(time, placement.word, absoluteIndex, Math.max(placement.wordGraphemeCount, glyphs.length), placement.wordGraphemeTimings) * clamp(animatedState.glowAlpha, 0, 1) * Math.max(tuning.glowIntensity, 0);
					writeOverlayGlyphShadow(overlayWord, glyphIndex, buildDomTextShadow(placement.color, intensity, blurScale));
				}
				else if (overlayWord.glyphSpans[0]) {
					const intensity = getClassicGlowEnvelope(time, lineTiming, placement.word) * clamp(animatedState.glowAlpha, 0, 1) * Math.max(tuning.glowIntensity, 0);
					writeOverlayGlyphShadow(overlayWord, 0, buildDomTextShadow(placement.color, intensity, blurScale));
				}
			}
			overlayNodes.forEach((nodes, key) => {
				if (nodes.frame !== frameNumber) {
					nodes.outer.remove();
					overlayNodes.delete(key);
				}
			});
			frameId = window.requestAnimationFrame(draw);
		};
		draw();
		return () => {
			window.cancelAnimationFrame(frameId);
			fontSet?.removeEventListener("loadingdone", forgetAscents);
			lastFrameTimeRef.current = null;
			clearOverlayWordNodes(overlayNodesRef.current);
		};
	}, [
		audioPower,
		currentTime,
		activeLine,
		preparedState,
		showText,
		theme,
		tuning.glowIntensity,
		tuning.motionAmount,
		viewport.height,
		viewport.width
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(VisualizerShell, {
		ref: containerRef,
		theme,
		audioPower,
		audioBands,
		sharedProps: props,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				ref: lineLayerRef,
				className: "absolute inset-0 z-10 pointer-events-none",
				style: {
					opacity: 0,
					filter: "none",
					transform: "scale(1)",
					transformOrigin: "50% 42%",
					perspective: "1000px"
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					ref: overlayRef,
					className: "absolute inset-0 w-full h-full pointer-events-none select-none"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
					ref: textCanvasRef,
					className: "absolute inset-0 w-full h-full"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "relative z-10 w-full h-[70vh] flex items-center justify-center p-8 pointer-events-none",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, {
					mode: "wait",
					children: showText && !activeLine && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
						initial: { opacity: 0 },
						animate: { opacity: 1 },
						exit: { opacity: 0 },
						className: "text-2xl opacity-50 absolute",
						style: {
							color: theme.secondaryColor,
							fontSize: emptyFontSize
						},
						children: t("ui.waitingForMusic")
					}, "empty")
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VisualizerSubtitleOverlay, {
				showText,
				activeLine,
				recentCompletedLine,
				nextLines,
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
			})
		]
	});
};
//#endregion
export { VisualizerCadenza as default };
