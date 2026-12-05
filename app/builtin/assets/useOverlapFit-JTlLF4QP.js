import { r as __toESM } from "./rolldown-runtime-DC62tzP2.js";
import { t as require_react } from "./react-DGJh82ui.js";
import { Mt as require_jsx_runtime, U as motion, W as AnimatePresence } from "./urlBackground-DWGA5EF_.js";
import { t as colorWithAlpha } from "./colorMix-18bH04yK.js";
import { i as getLineRenderHints, r as getLineRenderEndTime } from "./renderHints-Pal4_3Wz.js";
import { n as buildWordGraphemeTimings } from "./graphemeTiming-IA4FA-oV.js";
import { G as segmentLyricWords, I as resolveThemeFontWeight, Jr as useMotionValueEvent, W as hasWordSegmentationOverride, ct as isGlowBlurQuantized } from "./stage-D88CC_mX.js";
//#region src/utils/lyrics/cjkSemanticLayout.ts
var CJK_REGEX = /[\u4e00-\u9fa5\u3040-\u30ff\uac00-\ud7af]/;
var APOSTROPHE_ONLY_REGEX = /^['’]\s*$/;
var CONTRACTION_SUFFIX_REGEX = /^(s|t|m|d|ll|re|ve|em)\s*$/i;
var DIRECT_CONTRACTION_REGEX = /^['’](s|t|m|d|ll|re|ve|em)\s*$/i;
var TRAILING_APOSTROPHE_REGEX = /['’]\s*$/;
var TRAILING_WORD_CHAR_REGEX = /[\p{L}\p{N}]$/u;
var INLINE_CONTRACTION_REGEX = /[\p{L}\p{N}]+['’](s|t|m|d|ll|re|ve|em)/iu;
var STICKY_TRAILING_PUNCTUATION_REGEX = /^[,.;:!?，。！？、：；）】》」』〉〕］)}\]"'’”’]+$/u;
var hasCjkText = (text) => CJK_REGEX.test(text);
var createSingleWordLayoutUnits = (words) => words.map((word) => ({
	text: word.text,
	words: [word],
	startTime: word.startTime,
	endTime: word.endTime,
	isSemantic: false
}));
var getWordSegments = (line) => {
	const segments = segmentLyricWords(line);
	return segments.length > 0 ? segments.map(({ segment, isWordLike }) => ({
		segment,
		isWordLike
	})) : null;
};
var appendWordsToUnit = (unit, text, words) => {
	unit.text += text;
	unit.words.push(...words);
	unit.endTime = words[words.length - 1]?.endTime ?? unit.endTime;
};
var cloneUnit = (unit) => ({
	...unit,
	words: [...unit.words]
});
var appendUnitToStickyUnit = (target, unit) => {
	target.text += unit.text;
	target.words.push(...unit.words);
	target.endTime = unit.endTime;
	target.isSticky = true;
};
var canAttachToPrevious = (text) => TRAILING_WORD_CHAR_REGEX.test(text.trimEnd());
var endsWithApostrophe = (text) => TRAILING_APOSTROPHE_REGEX.test(text.trimEnd());
var isApostropheOnlyUnit = (unit) => APOSTROPHE_ONLY_REGEX.test(unit.text.trim());
var isContractionSuffixUnit = (unit) => CONTRACTION_SUFFIX_REGEX.test(unit.text.trim());
var isDirectContractionUnit = (unit) => DIRECT_CONTRACTION_REGEX.test(unit.text.trim());
var isStickyTrailingPunctuationUnit = (unit) => STICKY_TRAILING_PUNCTUATION_REGEX.test(unit.text.trim());
var hasAttachedTrailingPunctuation = (unit) => {
	if (unit.words.length <= 1) return false;
	const lastWord = unit.words[unit.words.length - 1];
	return Boolean(lastWord && isStickyTrailingPunctuationUnit({
		text: lastWord.text,
		words: [lastWord],
		startTime: lastWord.startTime,
		endTime: lastWord.endTime,
		isSemantic: false
	}));
};
var hasInlineContraction = (unit) => unit.words.length > 1 && !unit.isSemantic && INLINE_CONTRACTION_REGEX.test(unit.text);
var stripWhitespace = (text) => text.replace(/\s+/g, "");
var mapSegmentsToWords = (segments, words) => {
	const keyedSegments = segments.map((segment) => ({
		isWordLike: segment.isWordLike,
		key: stripWhitespace(segment.segment)
	})).filter((segment) => segment.key);
	const wordKeys = words.map((word) => stripWhitespace(word.text));
	if (keyedSegments.map((segment) => segment.key).join("") !== wordKeys.join("")) return null;
	const units = [];
	let wordIndex = 0;
	let segmentIndex = 0;
	const absorbWhitespaceWords = () => {
		const previous = units[units.length - 1];
		while (previous && wordIndex < words.length && !stripWhitespace(words[wordIndex].text)) {
			appendWordsToUnit(previous, words[wordIndex].text, [words[wordIndex]]);
			wordIndex += 1;
		}
	};
	while (segmentIndex < keyedSegments.length) {
		absorbWhitespaceWords();
		const startWordIndex = wordIndex;
		let segmentLength = 0;
		let wordLength = 0;
		let isWordLike = false;
		do {
			const segment = keyedSegments[segmentIndex];
			segmentLength += segment.key.length;
			isWordLike ||= Boolean(segment.isWordLike);
			segmentIndex += 1;
			while (wordIndex < words.length && wordLength < segmentLength) {
				wordLength += wordKeys[wordIndex].length;
				wordIndex += 1;
			}
		} while (segmentLength !== wordLength && segmentIndex < keyedSegments.length);
		const segmentWords = words.slice(startWordIndex, wordIndex);
		const firstWord = segmentWords[0];
		const lastWord = segmentWords[segmentWords.length - 1];
		if (!firstWord || !lastWord) return null;
		const segmentText = segmentWords.map((word) => word.text).join("");
		if (!isWordLike && units.length > 0) {
			appendWordsToUnit(units[units.length - 1], segmentText, segmentWords);
			continue;
		}
		const glyphWordCount = segmentWords.filter((word) => stripWhitespace(word.text)).length;
		units.push({
			text: segmentText,
			words: segmentWords,
			startTime: firstWord.startTime,
			endTime: lastWord.endTime,
			isSemantic: isWordLike && hasCjkText(segmentText) && glyphWordCount > 1
		});
	}
	absorbWhitespaceWords();
	if (wordIndex !== words.length || units.length === 0) return null;
	return units;
};
var buildCjkSemanticLayoutUnits = (line) => {
	if (line.words.length === 0) return [];
	const fallbackUnits = createSingleWordLayoutUnits(line.words);
	if (!hasCjkText(line.fullText) && !hasWordSegmentationOverride(line)) return fallbackUnits;
	const segments = getWordSegments(line);
	if (!segments) return fallbackUnits;
	return mapSegmentsToWords(segments, line.words) ?? fallbackUnits;
};
var applyStickyPunctuationLayoutUnits = (units) => {
	const merged = [];
	for (let index = 0; index < units.length; index += 1) {
		const current = units[index];
		const previous = merged[merged.length - 1];
		if (!previous) {
			merged.push(cloneUnit(current));
			continue;
		}
		const next = units[index + 1];
		if (isApostropheOnlyUnit(current) && next && canAttachToPrevious(previous.text) && isContractionSuffixUnit(next)) {
			appendUnitToStickyUnit(previous, current);
			appendUnitToStickyUnit(previous, next);
			index += 1;
			continue;
		}
		if (isDirectContractionUnit(current) && canAttachToPrevious(previous.text)) {
			appendUnitToStickyUnit(previous, current);
			continue;
		}
		if (isContractionSuffixUnit(current) && endsWithApostrophe(previous.text)) {
			appendUnitToStickyUnit(previous, current);
			continue;
		}
		if (isStickyTrailingPunctuationUnit(current) && canAttachToPrevious(previous.text)) {
			appendUnitToStickyUnit(previous, current);
			continue;
		}
		merged.push(cloneUnit(current));
	}
	return merged.map((unit) => hasAttachedTrailingPunctuation(unit) || hasInlineContraction(unit) ? {
		...unit,
		isSticky: true
	} : unit);
};
var buildPostLyricLayoutUnits = (line, options = {}) => {
	const rawUnits = options.semantic ? buildCjkSemanticLayoutUnits(line) : createSingleWordLayoutUnits(line.words);
	return options.sticky ? applyStickyPunctuationLayoutUnits(rawUnits) : rawUnits;
};
var buildDisplayWordsFromLayoutUnits = (units) => units.flatMap((unit) => {
	if (!unit.isSticky || unit.isSemantic) return unit.words;
	return [{
		text: unit.text,
		startTime: unit.startTime,
		endTime: unit.endTime
	}];
});
//#endregion
//#region src/components/visualizer/wordGlow.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
/** drop-shadow radius per text-shadow radius, fitted by pixel difference (see above). */
var DROP_SHADOW_RADIUS_SCALE = .4;
/** Alpha of the inner drop-shadow: chained, the outer one also shadows it, so it must be weaker. */
var DROP_SHADOW_INNER_ALPHA = .7;
/** colorWithAlpha only parses hex and rgb(); anything else keeps its own alpha rather than turning white. */
var withAlpha = (color, alpha) => /^\s*(#|rgba?\()/.test(color) ? colorWithAlpha(color, alpha) : color;
/** The text-shadow halo at `inner` / `outer` radii - the original glow. */
var textShadowAt = (color, inner, outer) => `0 0 ${inner}px ${color}, 0 0 ${outer}px ${color}`;
/** The same halo as a compositor filter, for text-shadow radii `inner` / `outer`. */
var dropShadowAt = (color, inner, outer) => `drop-shadow(0 0 ${inner * DROP_SHADOW_RADIUS_SCALE}px ${withAlpha(color, DROP_SHADOW_INNER_ALPHA)}) drop-shadow(0 0 ${outer * DROP_SHADOW_RADIUS_SCALE}px ${color})`;
/** text-shadow halo radii per reveal mode: [inner, outer]. */
var glowRadii = (wordRevealMode) => wordRevealMode === "instant" ? [14, 24] : wordRevealMode === "fast" ? [18, 32] : [20, 40];
/**
* One glow ramp as framer keyframes: from nothing to the halo (or back), with `peaks[i]` in 0..1.
* text-shadow: the halo stays at its peak radii and opacity carries the ramp. text-shadow is a paint
* property, so the old `none` <-> halo sweep re-rastered every glowing glyph on every frame (classic,
* 120 Hz Mac: the raster worker spent 160-220 ms a second on it); opacity is applied by the compositor.
* The halo is set in `waiting` already, so the string never changes and framer never animates it.
* At the peak it is pixel-identical; on the way up the halo is full size and faint rather than small
* and bright. drop-shadow: the same radii ramp on the filter, opacity again carrying the alpha.
*/
var glowKeyframes = (color, inner, outer, peaks) => {
	if (!isGlowBlurQuantized()) return {
		color: "transparent",
		textShadow: textShadowAt(color, inner, outer),
		opacity: peaks
	};
	return {
		color,
		opacity: peaks,
		filter: peaks.map((peak) => dropShadowAt(color, inner * peak, outer * peak))
	};
};
/**
* Glow layer is transparent text + text-shadow only (or, leak-free, the glyph under a drop-shadow),
* which is why active highlights can look large without changing the readable body thickness. The
* form is resolved each time a word turns active, so flipping the switch applies from the next word on.
*/
var wordGlowVariants = {
	waiting: ({ activeColor = "", wordRevealMode }) => isGlowBlurQuantized() ? {
		color: "transparent",
		opacity: 0,
		filter: "none",
		transition: { duration: 0 }
	} : {
		color: "transparent",
		textShadow: textShadowAt(activeColor, ...glowRadii(wordRevealMode)),
		opacity: 0,
		filter: "none",
		transition: { duration: 0 }
	},
	active: ({ activeColor = "", duration, index, total, charStartTime, charEndTime, wordStartTime, wordRevealMode }) => {
		if (wordRevealMode === "instant") return {
			...glowKeyframes(activeColor, ...glowRadii(wordRevealMode), [
				0,
				1,
				0
			]),
			transition: {
				duration: Math.min(duration || .08, .12),
				times: [
					0,
					.35,
					1
				],
				ease: "easeOut"
			}
		};
		if (wordRevealMode === "fast") return {
			...glowKeyframes(activeColor, ...glowRadii(wordRevealMode), [
				0,
				1,
				0
			]),
			transition: {
				duration: Math.min(Math.max(duration || .12, .12), .2),
				times: [
					0,
					.4,
					1
				],
				ease: "easeInOut"
			}
		};
		if (total !== void 0 && total > 1) {
			const singleDuration = (duration ?? 0) / total;
			const hasCharTiming = typeof charStartTime === "number" && typeof charEndTime === "number" && typeof wordStartTime === "number";
			const charDuration = hasCharTiming ? Math.max(charEndTime - charStartTime, .001) : singleDuration;
			const charDelay = hasCharTiming ? Math.max(0, charStartTime - wordStartTime) : singleDuration * (index ?? 0);
			return {
				...glowKeyframes(activeColor, ...glowRadii(wordRevealMode), [
					0,
					1,
					0
				]),
				transition: {
					duration: charDuration * 6,
					times: [
						0,
						.3,
						1
					],
					delay: charDelay,
					ease: "easeInOut"
				}
			};
		}
		return {
			...glowKeyframes(activeColor, ...glowRadii(wordRevealMode), [
				0,
				1,
				1
			]),
			transition: {
				duration: duration || .1,
				times: [
					0,
					.9,
					1
				],
				ease: "easeInOut"
			}
		};
	},
	passed: ({ activeColor = "", wordRevealMode }) => {
		const transition = {
			duration: wordRevealMode === "instant" ? .12 : wordRevealMode === "fast" ? .22 : .9,
			ease: "easeOut"
		};
		if (!isGlowBlurQuantized()) return {
			color: "transparent",
			textShadow: textShadowAt(activeColor, ...glowRadii(wordRevealMode)),
			opacity: 0,
			transition
		};
		return {
			color: activeColor,
			opacity: 0,
			filter: dropShadowAt(activeColor, 0, 0),
			transition
		};
	}
};
//#endregion
//#region src/components/visualizer/glowWordTiming.ts
var resolveGlowWordRenderProfile = (line) => {
	if (!line) return null;
	const renderHints = getLineRenderHints(line);
	const wordRevealMode = renderHints?.wordRevealMode ?? "normal";
	return {
		renderHints,
		lineRenderEndTime: getLineRenderEndTime(line),
		lineTransitionMode: renderHints?.lineTransitionMode ?? "normal",
		wordRevealMode,
		wordLookahead: wordRevealMode === "instant" ? .03 : wordRevealMode === "fast" ? .08 : .15
	};
};
var getGlowWordActiveEndTime = (word, renderProfile) => {
	if (renderProfile.wordRevealMode === "instant") return renderProfile.lineRenderEndTime;
	if (renderProfile.wordRevealMode === "fast") return Math.min(renderProfile.lineRenderEndTime, Math.max(word.endTime, word.startTime + .12));
	return word.endTime;
};
var getGlowWordDisplayDuration = (word, renderProfile) => {
	const activeEndTime = getGlowWordActiveEndTime(word, renderProfile);
	const minDuration = renderProfile.wordRevealMode === "instant" ? .08 : renderProfile.wordRevealMode === "fast" ? .12 : .1;
	return Math.max(activeEndTime - word.startTime, minDuration);
};
var getGlowWordLineContainerMotion = (renderProfile) => {
	if (renderProfile?.lineTransitionMode === "none") return {
		initial: {
			opacity: 1,
			scale: 1,
			filter: "blur(0px)"
		},
		animate: {
			opacity: 1,
			scale: 1,
			filter: "blur(0px)",
			transitionEnd: { filter: "none" }
		},
		exit: {
			opacity: 0,
			scale: 1.02,
			filter: "blur(6px)",
			transition: {
				duration: .12,
				ease: "easeOut"
			}
		}
	};
	if (renderProfile?.lineTransitionMode === "fast") return {
		initial: {
			opacity: .35,
			scale: .96,
			filter: "blur(4px)"
		},
		animate: {
			opacity: 1,
			scale: 1,
			filter: "blur(0px)",
			transition: {
				duration: .16,
				ease: "easeOut"
			},
			transitionEnd: { filter: "none" }
		},
		exit: {
			opacity: 0,
			scale: 1.04,
			filter: "blur(10px)",
			transition: {
				duration: .16,
				ease: "easeInOut"
			}
		}
	};
	return {
		initial: {
			opacity: 0,
			scale: .9,
			filter: "blur(10px)"
		},
		animate: {
			opacity: 1,
			scale: 1,
			filter: "blur(0px)",
			transitionEnd: { filter: "none" }
		},
		exit: {
			opacity: 0,
			scale: 1.1,
			filter: "blur(20px)",
			transition: { duration: .3 }
		}
	};
};
//#endregion
//#region src/components/visualizer/glowWordVariants.ts
/** An active word grows to its config scale times this; glowWordOverlap.ts reserves room for it. */
var GLOW_WORD_ACTIVE_SCALE = 1.4;
var buildGlowWordLayoutVariants = (animationIntensity, enableWordRotation = true) => ({
	waiting: ({ config }) => ({
		opacity: 0,
		scale: .5,
		x: config.x + Math.sin(config.y) * 100,
		y: config.y + Math.cos(config.x) * 50,
		rotate: enableWordRotation ? config.rotate + 20 : 0,
		transition: { duration: .4 }
	}),
	active: ({ config }) => ({
		opacity: 1,
		scale: isNaN(config.scale) ? 1.5 : config.scale * GLOW_WORD_ACTIVE_SCALE,
		x: config.x,
		y: config.y,
		rotate: config.rotate,
		transition: {
			type: "spring",
			stiffness: 200,
			damping: 20,
			opacity: { duration: .1 }
		}
	}),
	passed: ({ config, baseColor }) => ({
		opacity: animationIntensity === "chaotic" ? .9 : .82,
		scale: config.scale || 1,
		x: config.x,
		y: config.y,
		rotate: config.rotate + config.passedRotate,
		transition: {
			duration: .5,
			rotate: {
				duration: 5,
				ease: "linear"
			}
		}
	})
});
var glowWordBodyVariants = {
	waiting: ({ baseColor }) => ({
		color: baseColor,
		filter: "blur(10px)",
		transition: { duration: .4 }
	}),
	active: ({ activeColor, duration, wordRevealMode }) => ({
		color: activeColor,
		filter: "none",
		transition: {
			color: {
				duration: duration || .2,
				ease: "linear"
			},
			filter: {
				type: "tween",
				duration: wordRevealMode === "instant" ? .08 : wordRevealMode === "fast" ? .12 : .2
			}
		},
		transitionEnd: { filter: "none" }
	}),
	passed: ({ baseColor, wordRevealMode }) => ({
		color: baseColor,
		filter: "blur(0px)",
		transition: {
			color: {
				duration: wordRevealMode === "instant" ? .12 : wordRevealMode === "fast" ? .24 : .8,
				ease: "easeInOut"
			},
			filter: { duration: wordRevealMode === "instant" ? .12 : wordRevealMode === "fast" ? .2 : .5 }
		},
		transitionEnd: { filter: "none" }
	})
};
//#endregion
//#region src/components/visualizer/glowWordOverlap.ts
/** The line box of a GlowWord, in em. GlowWord.tsx sets it; the overlap math needs the same value. */
var GLOW_WORD_LINE_HEIGHT = 1.22;
/** Glyphs fill about one em of the line box: what a word draws, rather than the box it sits in. */
var GLYPH_HEIGHT_EM = 1;
/** Angles sampled along the passed state's slow turn, whose widest point can lie between its ends. */
var PASSED_TURN_SAMPLES = 8;
var measureCanvas = null;
/**
* Measures the width of a given word text using a 2D canvas context.
*/
var measureGlowWordWidth = (text, pxSize, fontStack, fontWeight) => {
	if (typeof document === "undefined") return text.length * pxSize * .65;
	if (!measureCanvas) measureCanvas = document.createElement("canvas");
	const context = measureCanvas.getContext("2d");
	if (!context) return text.length * pxSize * .65;
	context.font = `${fontWeight} ${pxSize}px ${fontStack}`;
	return context.measureText(text).width;
};
var reachAt = (width, glyphHeight, scale, rotateDeg) => {
	const radians = rotateDeg * Math.PI / 180;
	const cos = Math.abs(Math.cos(radians));
	const sin = Math.abs(Math.sin(radians));
	return {
		halfWidth: scale * (width * cos + glyphHeight * sin) / 2,
		halfHeight: scale * (glyphHeight * cos + width * sin) / 2
	};
};
/**
* The widest the word is drawn while it can be seen: active (config scale times the active scale,
* at its rotate) and passed (config scale, turning from its rotate to rotate + passedRotate). Width
* and font size in any one unit; the result is in that unit too.
*/
var getGlowWordReach = (width, fontSize, pose) => {
	const glyphHeight = fontSize * GLYPH_HEIGHT_EM;
	const active = reachAt(width, glyphHeight, pose.scale * GLOW_WORD_ACTIVE_SCALE, pose.rotate);
	let halfWidth = active.halfWidth;
	let halfHeight = active.halfHeight;
	for (let step = 0; step <= PASSED_TURN_SAMPLES; step += 1) {
		const passed = reachAt(width, glyphHeight, pose.scale, pose.rotate + pose.passedRotate * step / PASSED_TURN_SAMPLES);
		halfWidth = Math.max(halfWidth, passed.halfWidth);
		halfHeight = Math.max(halfHeight, passed.halfHeight);
	}
	return {
		halfWidth,
		halfHeight
	};
};
/**
* The space two neighbouring words need between their layout boxes so their drawings only just do not
* meet: how far the first reaches toward the second plus how far the second reaches back, with their
* actual offsets, rather than each keeping its widest reach on both sides. Negative when they would
* clear each other with less than no gap. In `direction` 'rtl' the second word sits to the left.
*
* Horizontal only, even when the two offsets part them vertically: spacing every pair this way keeps
* words two apart clear too (the middle word's own width bridges them), and a pair let off because it
* sits apart vertically would leave its neighbours free to meet across it.
*/
var getGlowWordPairGap = (first, second, fontSize, direction = "ltr") => {
	const firstReach = getGlowWordReach(first.width, fontSize, first.pose);
	const secondReach = getGlowWordReach(second.width, fontSize, second.pose);
	const firstOffset = first.offset ?? {
		x: 0,
		y: 0
	};
	const secondOffset = second.offset ?? {
		x: 0,
		y: 0
	};
	const towardEachOther = direction === "rtl" ? secondOffset.x - firstOffset.x : firstOffset.x - secondOffset.x;
	return firstReach.halfWidth - first.width / 2 + (secondReach.halfWidth - second.width / 2) + towardEachOther;
};
/**
* How far the drawn word reaches past its layout box, with the word's own x / y offset (same unit as
* width and font size) moving the drawing off the box's center.
*/
var getGlowWordOverflow = (width, fontSize, pose, offset = {
	x: 0,
	y: 0
}) => {
	const { halfWidth, halfHeight } = getGlowWordReach(width, fontSize, pose);
	const overWidth = halfWidth - width / 2;
	const overHeight = halfHeight - fontSize * GLOW_WORD_LINE_HEIGHT / 2;
	return {
		left: Math.max(0, overWidth - offset.x),
		right: Math.max(0, overWidth + offset.x),
		top: Math.max(0, overHeight - offset.y),
		bottom: Math.max(0, overHeight + offset.y)
	};
};
//#endregion
//#region src/components/visualizer/GlowWord.tsx
var import_jsx_runtime = require_jsx_runtime();
var GlowWord = ({ word, config, currentTime, theme, layoutVariants, bodyVariants, baseColor, activeColor, renderProfile, isChorus, fontSize, layoutStyle }) => {
	const [status, setStatus] = (0, import_react.useState)("waiting");
	const rippleScale = (0, import_react.useMemo)(() => 1.5 + Math.random() * 2, []);
	const duration = getGlowWordDisplayDuration(word, renderProfile);
	const activeEndTime = getGlowWordActiveEndTime(word, renderProfile);
	const graphemeTimings = (0, import_react.useMemo)(() => buildWordGraphemeTimings(word), [word]);
	useMotionValueEvent(currentTime, "change", (latest) => {
		let newStatus = "waiting";
		if (latest >= word.startTime - renderProfile.wordLookahead && latest <= activeEndTime) newStatus = "active";
		else if (latest > activeEndTime) newStatus = "passed";
		if (newStatus !== status) setStatus(newStatus);
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
		custom: {
			config,
			activeColor,
			baseColor,
			duration,
			wordRevealMode: renderProfile.wordRevealMode
		},
		variants: layoutVariants,
		initial: "waiting",
		animate: status,
		className: "inline-block origin-center relative will-change-transform whitespace-nowrap",
		style: {
			fontSize,
			fontWeight: resolveThemeFontWeight(theme, 700),
			lineHeight: GLOW_WORD_LINE_HEIGHT,
			...layoutStyle
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "absolute inset-0 select-none pointer-events-none block",
				"aria-hidden": "true",
				children: graphemeTimings.length > 1 ? graphemeTimings.map((timing, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
					variants: wordGlowVariants,
					custom: {
						config,
						activeColor,
						baseColor,
						duration,
						index,
						total: graphemeTimings.length,
						charStartTime: timing.startTime,
						charEndTime: timing.endTime,
						wordStartTime: word.startTime,
						wordRevealMode: renderProfile.wordRevealMode
					},
					children: timing.char
				}, index)) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
					variants: wordGlowVariants,
					custom: {
						config,
						activeColor,
						baseColor,
						duration,
						wordRevealMode: renderProfile.wordRevealMode
					},
					children: word.text
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
				variants: bodyVariants,
				custom: {
					config,
					activeColor,
					baseColor,
					duration,
					wordRevealMode: renderProfile.wordRevealMode
				},
				className: "relative z-10 block",
				children: word.text
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: isChorus && status === "active" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
				className: "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[150%] aspect-square rounded-full border-1 pointer-events-none z-0",
				style: {
					borderColor: activeColor,
					filter: "blur(1px)"
				},
				initial: {
					scale: .2,
					opacity: .8
				},
				animate: {
					scale: rippleScale,
					opacity: 0
				},
				exit: { opacity: 0 },
				transition: {
					duration: .5,
					ease: "easeOut"
				}
			}, "ripple") })
		]
	}, `${config.id}`);
};
//#endregion
//#region src/components/visualizer/useOverlapFit.ts
/**
* The data attribute a style puts on its line container, holding the line's key. The container's
* layout height must be its content's (no min-height while the fit is on), or a short window would
* shrink every line to the floor without it ever fitting.
*/
var OVERLAP_FIT_LINE_ATTRIBUTE = "data-overlap-fit-line";
/**
* The attribute a style puts on each row that does not wrap (Partita's chunks), so the widest one is
* checked against the area's width. Rows that wrap (Classic) need no width check.
*/
var OVERLAP_FIT_ROW_ATTRIBUTE = "data-overlap-fit-row";
/** Never shrink a line below this share of its size: past that, clipping reads better than dust. */
var MIN_FIT = .5;
/** Shrink a hair more than the ratio, so rounding in the next layout does not leave a pixel over. */
var FIT_SLACK = .98;
/**
* The factor a style multiplies its main font size by so the line with `lineKey` fits the area. 1
* when `enabled` is off, and again for every new line until it has been measured. Measures in a
* layout effect, before paint, so a line that needs shrinking is never shown at full size; it only
* re-measures when the line, the factor or something in `layoutKeys` changes.
*/
var useOverlapFit = (enabled, lineKey, areaRef, layoutKeys) => {
	const [fit, setFit] = (0, import_react.useState)({
		key: null,
		scale: 1
	});
	const scale = enabled && fit.key === lineKey ? fit.scale : 1;
	(0, import_react.useLayoutEffect)(() => {
		if (!enabled || lineKey === null || lineKey === void 0) return;
		const area = areaRef.current;
		const line = area?.querySelector(`[${OVERLAP_FIT_LINE_ATTRIBUTE}="${String(lineKey)}"]`);
		if (!area || !line) return;
		const style = getComputedStyle(area);
		const availableHeight = area.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom);
		const availableWidth = area.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
		const rows = line.querySelectorAll(`[${OVERLAP_FIT_ROW_ATTRIBUTE}]`);
		const widestRow = Array.from(rows).reduce((widest, row) => Math.max(widest, row.offsetWidth), 0);
		const ratio = Math.min(availableHeight / line.offsetHeight, widestRow > 0 ? availableWidth / widestRow : Number.POSITIVE_INFINITY);
		if (!(ratio < 1)) return;
		const next = Math.max(MIN_FIT, scale * ratio * FIT_SLACK);
		if (next < scale - .005) setFit({
			key: lineKey,
			scale: next
		});
	}, [
		enabled,
		lineKey,
		scale,
		areaRef,
		...layoutKeys
	]);
	return scale;
};
//#endregion
export { GLOW_WORD_LINE_HEIGHT as a, getGlowWordReach as c, glowWordBodyVariants as d, getGlowWordActiveEndTime as f, buildPostLyricLayoutUnits as g, buildDisplayWordsFromLayoutUnits as h, GlowWord as i, measureGlowWordWidth as l, resolveGlowWordRenderProfile as m, OVERLAP_FIT_ROW_ATTRIBUTE as n, getGlowWordOverflow as o, getGlowWordLineContainerMotion as p, useOverlapFit as r, getGlowWordPairGap as s, OVERLAP_FIT_LINE_ATTRIBUTE as t, buildGlowWordLayoutVariants as u };
