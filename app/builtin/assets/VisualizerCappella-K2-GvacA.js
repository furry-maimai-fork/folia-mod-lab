import { n as __exportAll, r as __toESM } from "./rolldown-runtime-DC62tzP2.js";
import { t as require_react } from "./react-DGJh82ui.js";
import { Mt as require_jsx_runtime, Nt as useTranslation, U as motion, W as AnimatePresence } from "./urlBackground-DWGA5EF_.js";
import { n as mixColors, o as rememberBounded } from "./colorMix-18bH04yK.js";
import { l as DEFAULT_CAPPELLA_TUNING } from "./visualizerModes-4mwLQU-i.js";
import { i as getLineRenderHints, r as getLineRenderEndTime } from "./renderHints-Pal4_3Wz.js";
import { n as buildWordGraphemeTimings, r as splitLyricGraphemes, t as buildLineGraphemeTimeline } from "./graphemeTiming-IA4FA-oV.js";
import { i as prepareWithSegments, n as layoutWithLines } from "./layout-XOiwsFxG.js";
import { F as resolveThemeFontStack, I as resolveThemeFontWeight, Jr as useMotionValueEvent } from "./stage-BQwVm3pe.js";
import { a as useVisualizerRuntime, i as shouldPreheatLine } from "./runtime-C_wMBAjk.js";
import { t as VisualizerShell } from "./VisualizerShell-DnxgBb7T.js";
import { t as VisualizerSubtitleOverlay } from "./VisualizerSubtitleOverlay-DslAeK0B.js";
//#region src/components/visualizer/cappella/emo/happy1.png
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var happy1_exports = /* @__PURE__ */ __exportAll({ default: () => happy1_default });
var happy1_default = new URL("happy1-Cv5XJc7k.png", import.meta.url).href;
//#endregion
//#region src/components/visualizer/cappella/emo/love1.png
var love1_exports = /* @__PURE__ */ __exportAll({ default: () => love1_default });
var love1_default = new URL("love1-DlyFBRdf.png", import.meta.url).href;
//#endregion
//#region src/components/visualizer/cappella/emo/normal1.png
var normal1_exports = /* @__PURE__ */ __exportAll({ default: () => normal1_default });
var normal1_default = new URL("normal1-DdKyzCI1.png", import.meta.url).href;
//#endregion
//#region src/components/visualizer/cappella/emo/sleepy1.png
var sleepy1_exports = /* @__PURE__ */ __exportAll({ default: () => sleepy1_default });
var sleepy1_default = new URL("sleepy1-CFKtKEz1.png", import.meta.url).href;
//#endregion
//#region src/components/visualizer/cappella/emo/sleepy2.png
var sleepy2_exports = /* @__PURE__ */ __exportAll({ default: () => sleepy2_default });
var sleepy2_default = new URL("sleepy2-Bt7GSEow.png", import.meta.url).href;
//#endregion
//#region src/components/visualizer/cappella/emo/sleepy3.png
var sleepy3_exports = /* @__PURE__ */ __exportAll({ default: () => sleepy3_default });
var sleepy3_default = new URL("sleepy3-BRCSL4xz.png", import.meta.url).href;
//#endregion
//#region src/components/visualizer/cappella/emo/vibe1.png
var vibe1_exports = /* @__PURE__ */ __exportAll({ default: () => vibe1_default });
var vibe1_default = new URL("vibe1-D5hnimRc.png", import.meta.url).href;
//#endregion
//#region src/components/visualizer/cappella/emo/vibe2.png
var vibe2_exports = /* @__PURE__ */ __exportAll({ default: () => vibe2_default });
var vibe2_default = new URL("vibe2-LWIM9ces.png", import.meta.url).href;
//#endregion
//#region src/components/visualizer/cappella/emo/vibe3.png
var vibe3_exports = /* @__PURE__ */ __exportAll({ default: () => vibe3_default });
var vibe3_default = new URL("vibe3-DwUTsaJA.png", import.meta.url).href;
//#endregion
//#region src/components/visualizer/cappella/emoImages.ts
var builtinEmoImages = Object.entries(/* @__PURE__ */ Object.assign({
	"./emo/happy1.png": happy1_exports,
	"./emo/love1.png": love1_exports,
	"./emo/normal1.png": normal1_exports,
	"./emo/sleepy1.png": sleepy1_exports,
	"./emo/sleepy2.png": sleepy2_exports,
	"./emo/sleepy3.png": sleepy3_exports,
	"./emo/vibe1.png": vibe1_exports,
	"./emo/vibe2.png": vibe2_exports,
	"./emo/vibe3.png": vibe3_exports
})).map(([path, mod]) => {
	const name = (path.split("/").pop() ?? "").replace(/\.[^.]+$/, "");
	return {
		id: `builtin-${name}`,
		url: mod.default,
		name
	};
});
//#endregion
//#region src/components/visualizer/cappella/cappellaConstants.ts
var LEFT_AVATAR_INDICES = [
	0,
	3,
	6,
	1,
	4
];
var CAPPELLA_PREHEAT_WINDOW = {
	minLead: .18,
	maxLead: 1.1
};
var CAPPELLA_WIDTH_LOOKAHEAD_SECONDS = .2;
var CAPPELLA_BUBBLE_TEXT_OPTIONS = { whiteSpace: "pre-wrap" };
var INTERLUDE_TEXT = "......";
//#endregion
//#region src/components/visualizer/cappella/cappellaIntensity.ts
var getCappellaIntensityConfig = (animationIntensity) => {
	if (animationIntensity === "calm") return {
		sequencing: {
			forceRightEveryLines: 7,
			shortLineCarryChance: .92,
			sideSequence: [
				"left",
				"left",
				"right",
				"left",
				"right"
			],
			sideFlipChance: .08,
			randomEmoChance: 0,
			minLinesBetweenRandomEmos: 6,
			maxRandomEmoRatio: 0
		},
		motion: {
			rowEnterY: 14,
			rowEnterScale: .992,
			rowEnterDuration: .28,
			rowExitY: -10,
			rowExitScale: .985,
			rowExitDuration: .22,
			avatarSpring: {
				stiffness: 280,
				damping: 30,
				mass: .78
			},
			activeScale: 1.07,
			passedScale: .96,
			passedOpacity: .88,
			activeFontMultiplier: 1.22,
			inactiveFontMultiplier: .96,
			activePaddingX: 18,
			activePaddingY: 14,
			inactivePaddingX: 16,
			inactivePaddingY: 12,
			activeMinHeight: 58,
			inactiveMinHeight: 44,
			glowOpacity: .26,
			glowDuration: 2.2,
			glowRightAlpha: .26,
			glowLeftAlpha: .14,
			activeShadowAlpha: .24,
			emoActiveSize: 132,
			emoInactiveSize: 96,
			emoEnterScale: .74,
			emoSizeTransitionDuration: .22
		}
	};
	if (animationIntensity === "chaotic") return {
		sequencing: {
			forceRightEveryLines: 3,
			shortLineCarryChance: .36,
			sideSequence: [
				"left",
				"right",
				"right",
				"left",
				"right",
				"left"
			],
			sideFlipChance: .42,
			randomEmoChance: .22,
			minLinesBetweenRandomEmos: 2,
			maxRandomEmoRatio: 1 / 6
		},
		motion: {
			rowEnterY: 30,
			rowEnterScale: .968,
			rowEnterDuration: .38,
			rowExitY: -26,
			rowExitScale: .94,
			rowExitDuration: .28,
			avatarSpring: {
				stiffness: 360,
				damping: 24,
				mass: .68
			},
			activeScale: 1.18,
			passedScale: .88,
			passedOpacity: .76,
			activeFontMultiplier: 1.4,
			inactiveFontMultiplier: .92,
			activePaddingX: 22,
			activePaddingY: 17,
			inactivePaddingX: 15,
			inactivePaddingY: 11,
			activeMinHeight: 68,
			inactiveMinHeight: 42,
			glowOpacity: .52,
			glowDuration: 1.35,
			glowRightAlpha: .42,
			glowLeftAlpha: .24,
			activeShadowAlpha: .42,
			emoActiveSize: 178,
			emoInactiveSize: 122,
			emoEnterScale: .54,
			emoSizeTransitionDuration: .28
		}
	};
	return {
		sequencing: {
			forceRightEveryLines: 5,
			shortLineCarryChance: .68,
			sideSequence: [
				"left",
				"right",
				"left",
				"right",
				"right"
			],
			sideFlipChance: .18,
			randomEmoChance: .1,
			minLinesBetweenRandomEmos: 3,
			maxRandomEmoRatio: 1 / 8
		},
		motion: {
			rowEnterY: 22,
			rowEnterScale: .98,
			rowEnterDuration: .32,
			rowExitY: -18,
			rowExitScale: .965,
			rowExitDuration: .24,
			avatarSpring: {
				stiffness: 340,
				damping: 28,
				mass: .72
			},
			activeScale: 1.12,
			passedScale: .92,
			passedOpacity: .82,
			activeFontMultiplier: 1.34,
			inactiveFontMultiplier: .94,
			activePaddingX: 20,
			activePaddingY: 16,
			inactivePaddingX: 16,
			inactivePaddingY: 12,
			activeMinHeight: 64,
			inactiveMinHeight: 44,
			glowOpacity: .4,
			glowDuration: 1.8,
			glowRightAlpha: .34,
			glowLeftAlpha: .18,
			activeShadowAlpha: .34,
			emoActiveSize: 160,
			emoInactiveSize: 110,
			emoEnterScale: .6,
			emoSizeTransitionDuration: .25
		}
	};
};
//#endregion
//#region src/components/visualizer/cappella/cappellaMessageSenders.ts
var normalizeAgentId = (agentId) => {
	const trimmed = agentId?.trim();
	return trimmed ? trimmed : null;
};
var collectDistinctAgentIds = (lines) => {
	const ids = [];
	const seen = /* @__PURE__ */ new Set();
	lines.forEach((line) => {
		const agentId = normalizeAgentId(line.agentId);
		if (!agentId || seen.has(agentId)) return;
		seen.add(agentId);
		ids.push(agentId);
	});
	return ids;
};
var createCappellaAgentSenderResolver = (lines, options) => {
	const agentIds = collectDistinctAgentIds(lines);
	if (agentIds.length < 2) return null;
	const rightAgentId = agentIds[0];
	const leftAvatarCount = Math.max(1, options.leftAvatarCount);
	const senderByAgentId = /* @__PURE__ */ new Map();
	agentIds.forEach((agentId, index) => {
		senderByAgentId.set(agentId, agentId === rightAgentId ? {
			side: "right",
			avatarIndex: options.rightAvatarIndex
		} : {
			side: "left",
			avatarIndex: (index - 1) % leftAvatarCount
		});
	});
	return { resolve: (line) => {
		const agentId = normalizeAgentId(line.agentId);
		return agentId ? senderByAgentId.get(agentId) ?? null : null;
	} };
};
//#endregion
//#region src/components/visualizer/cappella/cappellaMessages.ts
var countCompactChars = (text) => Array.from(text.replace(/\s/g, "")).length;
var hashString$1 = (input) => {
	let hash = 2166136261;
	for (let index = 0; index < input.length; index += 1) {
		hash ^= input.charCodeAt(index);
		hash = Math.imul(hash, 16777619);
	}
	return hash >>> 0;
};
var seededUnit = (...parts) => hashString$1(parts.join("|")) / 4294967295;
var pickStableEmoImage = (imagePool, ...seedParts) => {
	if (imagePool.length === 0) return null;
	return imagePool[Math.floor(seededUnit(...seedParts) * imagePool.length) % imagePool.length] ?? imagePool[0];
};
var getEffectiveRenderEndTime = (line, nextLine) => Math.min(getLineRenderEndTime(line), nextLine?.startTime ?? Number.POSITIVE_INFINITY);
var buildCappellaMessages = (lines, titleText, config, tuning, emoImagePool, forcePreviewEmo) => {
	const messages = [{
		id: "title",
		kind: "title",
		text: titleText,
		side: "right",
		avatarIndex: 8
	}];
	const showEmoMessages = tuning.showEmoMessages && emoImagePool.length > 0;
	if (lines.length === 0) {
		const fallbackEmo = showEmoMessages ? pickStableEmoImage(emoImagePool, "no-lyrics", titleText, config.sequencing.forceRightEveryLines) : null;
		if (fallbackEmo && showEmoMessages) messages.push({
			id: "emo-no-lyrics",
			kind: "emo",
			line: {
				words: [],
				startTime: 0,
				endTime: 0,
				fullText: INTERLUDE_TEXT
			},
			lineIndex: 0,
			side: "right",
			avatarIndex: 8,
			emoImageUrl: fallbackEmo.url,
			activationStartTime: 0,
			activationEndTime: 999999
		});
		return messages;
	}
	let sideSequenceCursor = 0;
	let nextLeftAvatarCursor = 0;
	let lastLyricSender = null;
	let lyricMessagesSinceRandomEmo = Number.POSITIVE_INFINITY;
	let randomEmoCount = 0;
	const randomEmoCap = Math.floor(lines.length * config.sequencing.maxRandomEmoRatio);
	const agentSenderResolver = createCappellaAgentSenderResolver(lines, {
		rightAvatarIndex: 8,
		leftAvatarCount: LEFT_AVATAR_INDICES.length
	});
	lines.forEach((line, lineIndex) => {
		const nextLine = lines[lineIndex + 1];
		const isShortLine = countCompactChars(line.fullText) <= 12;
		const agentSender = agentSenderResolver?.resolve(line) ?? null;
		const shouldForceRight = !agentSender && (lineIndex + 1) % config.sequencing.forceRightEveryLines === 0;
		const shouldCarrySender = Boolean(!agentSender && isShortLine && lastLyricSender && seededUnit("carry", line.startTime, lineIndex) <= config.sequencing.shortLineCarryChance);
		const baseSide = config.sequencing.sideSequence[sideSequenceCursor % config.sequencing.sideSequence.length];
		const resolvedSide = !shouldForceRight && seededUnit("flip", line.startTime, lineIndex) < config.sequencing.sideFlipChance ? baseSide === "left" ? "right" : "left" : baseSide;
		let sender;
		if (agentSender) sender = agentSender;
		else if (shouldForceRight) sender = {
			side: "right",
			avatarIndex: 8
		};
		else if (shouldCarrySender && lastLyricSender) sender = lastLyricSender;
		else sender = {
			side: resolvedSide,
			avatarIndex: resolvedSide === "left" ? nextLeftAvatarCursor : 8
		};
		const isInterlude = line.fullText === INTERLUDE_TEXT;
		const emoImage = isInterlude && showEmoMessages ? pickStableEmoImage(emoImagePool, "interlude", line.startTime, lineIndex) : null;
		const effectiveRenderEndTime = getEffectiveRenderEndTime(line, nextLine);
		if (isInterlude && emoImage && showEmoMessages) messages.push({
			id: `emo-${line.startTime}-${lineIndex}`,
			kind: "emo",
			line,
			lineIndex,
			side: sender.side,
			avatarIndex: sender.avatarIndex,
			emoImageUrl: emoImage.url,
			activationStartTime: line.startTime,
			activationEndTime: Math.max(line.startTime + .12, effectiveRenderEndTime)
		});
		else messages.push({
			id: `line-${line.startTime}-${lineIndex}`,
			kind: "lyric",
			line,
			lineIndex,
			side: sender.side,
			avatarIndex: sender.avatarIndex
		});
		lyricMessagesSinceRandomEmo += 1;
		const renderHints = getLineRenderHints(line);
		if (!isInterlude && showEmoMessages && config.sequencing.randomEmoChance > 0 && randomEmoCount < randomEmoCap && lyricMessagesSinceRandomEmo >= config.sequencing.minLinesBetweenRandomEmos && renderHints?.timingClass === "normal") {
			if (seededUnit("random-emo", line.startTime, line.endTime, lineIndex, config.sequencing.randomEmoChance) < config.sequencing.randomEmoChance) {
				const reactionImage = pickStableEmoImage(emoImagePool, "reaction", line.startTime, line.endTime, lineIndex, sender.side);
				if (reactionImage) {
					messages.push({
						id: `emo-reaction-${line.startTime}-${lineIndex}`,
						kind: "emo",
						line,
						lineIndex,
						side: sender.side,
						avatarIndex: sender.avatarIndex,
						emoImageUrl: reactionImage.url,
						activationStartTime: line.endTime,
						activationEndTime: Math.max(line.endTime + .08, effectiveRenderEndTime)
					});
					randomEmoCount += 1;
					lyricMessagesSinceRandomEmo = 0;
				}
			}
		}
		if (agentSender) lastLyricSender = sender;
		else if (shouldForceRight) {
			sideSequenceCursor = 0;
			lastLyricSender = null;
		} else if (!shouldCarrySender) {
			if (sender.side === "left") nextLeftAvatarCursor += 1;
			sideSequenceCursor += 1;
			lastLyricSender = sender;
		} else lastLyricSender = sender;
	});
	if (forcePreviewEmo && showEmoMessages && !messages.some((message) => message.kind === "emo")) {
		const previewLine = lines[0] ?? {
			words: [],
			startTime: 0,
			endTime: 0,
			fullText: "......"
		};
		const previewEmo = pickStableEmoImage(emoImagePool, "preview-emo", titleText, lines.length);
		if (previewEmo) messages.splice(1, 0, {
			id: "emo-preview",
			kind: "emo",
			line: previewLine,
			lineIndex: -1,
			side: "right",
			avatarIndex: 8,
			emoImageUrl: previewEmo.url,
			activationStartTime: 0,
			activationEndTime: Number.POSITIVE_INFINITY
		});
	}
	return messages;
};
//#endregion
//#region src/components/visualizer/cappella/cappellaTypes.ts
var isTimedMessage = (m) => m.kind === "lyric" || m.kind === "emo";
//#endregion
//#region src/components/visualizer/cappella/cappellaReveal.ts
var getLineCharacters = (line) => splitLyricGraphemes(line.fullText);
var getWordTextRanges = (line) => {
	const ranges = [];
	let searchCursor = 0;
	line.words.forEach((word) => {
		const start = line.fullText.indexOf(word.text, searchCursor);
		if (start < 0) {
			ranges.push(null);
			return;
		}
		const end = start + word.text.length;
		ranges.push({
			start,
			end
		});
		searchCursor = end;
	});
	return ranges;
};
var buildCharacterRevealTimes = (line, characters) => {
	const revealTimes = characters.map(() => Number.POSITIVE_INFINITY);
	const lineTimeline = buildLineGraphemeTimeline(line);
	if (lineTimeline.length === characters.length) {
		lineTimeline.forEach((timing, index) => {
			revealTimes[index] = timing.startTime;
		});
		return revealTimes;
	}
	const ranges = getWordTextRanges(line);
	let previousWordEndCharacterIndex = 0;
	let lastResolvedRevealTime = line.startTime;
	let hasResolvedRevealTime = false;
	line.words.forEach((word, index) => {
		const range = ranges[index];
		if (!range) return;
		const startCharacterIndex = splitLyricGraphemes(line.fullText.slice(0, range.start)).length;
		const endCharacterIndex = splitLyricGraphemes(line.fullText.slice(0, range.end)).length;
		const wordTimings = buildWordGraphemeTimings(word);
		for (let characterIndex = previousWordEndCharacterIndex; characterIndex < startCharacterIndex; characterIndex += 1) revealTimes[characterIndex] = word.startTime;
		wordTimings.forEach((timing, characterIndex) => {
			const targetIndex = startCharacterIndex + characterIndex;
			if (targetIndex >= revealTimes.length) return;
			revealTimes[targetIndex] = timing.startTime;
			lastResolvedRevealTime = Math.max(lastResolvedRevealTime, revealTimes[targetIndex]);
			hasResolvedRevealTime = true;
		});
		previousWordEndCharacterIndex = endCharacterIndex;
	});
	const trailingRevealTime = hasResolvedRevealTime ? lastResolvedRevealTime : line.endTime;
	for (let characterIndex = previousWordEndCharacterIndex; characterIndex < revealTimes.length; characterIndex += 1) revealTimes[characterIndex] = trailingRevealTime;
	return revealTimes;
};
var getCharacterCountAtTime = (revealTimes, currentTime) => {
	let low = 0;
	let high = revealTimes.length;
	while (low < high) {
		const mid = Math.floor((low + high) / 2);
		if (revealTimes[mid] <= currentTime) low = mid + 1;
		else high = mid;
	}
	return low;
};
var getBubbleTargetCharacterCount = (metrics, currentTime) => getCharacterCountAtTime(metrics.bubbleTargetTimes, currentTime);
var getTimestampReadyTime = (metrics, line) => metrics?.timestampReadyTime ?? line.endTime;
var buildCharacterFadeDurationsMs = (line, characters) => {
	const fadeDurationsMs = characters.map(() => 220);
	const lineTimeline = buildLineGraphemeTimeline(line);
	if (lineTimeline.length === characters.length) {
		lineTimeline.forEach((timing, index) => {
			fadeDurationsMs[index] = Math.max((timing.endTime - timing.startTime) * 1e3, 40);
		});
		return fadeDurationsMs;
	}
	const ranges = getWordTextRanges(line);
	line.words.forEach((word, index) => {
		const range = ranges[index];
		if (!range) return;
		const startCharacterIndex = splitLyricGraphemes(line.fullText.slice(0, range.start)).length;
		const wordTimings = buildWordGraphemeTimings(word);
		for (let characterIndex = 0; characterIndex < wordTimings.length; characterIndex += 1) {
			const targetIndex = startCharacterIndex + characterIndex;
			if (targetIndex >= fadeDurationsMs.length) break;
			const timing = wordTimings[characterIndex];
			fadeDurationsMs[targetIndex] = timing ? Math.max((timing.endTime - timing.startTime) * 1e3, 40) : 220;
		}
	});
	return fadeDurationsMs;
};
var getTimestampReadyTimeFromMetrics = (line, revealTimes, fadeDurationsMs) => {
	if (revealTimes.length === 0) return line.endTime;
	return revealTimes.reduce((latest, time, index) => {
		if (!Number.isFinite(time)) return latest;
		return Math.max(latest, time + (fadeDurationsMs[index] ?? 220) / 1e3);
	}, line.startTime);
};
var getCharacterRevealPlan = (line) => {
	const characters = Array.from(line.fullText);
	return {
		characters,
		fadeDurationsMs: buildCharacterFadeDurationsMs(line, characters)
	};
};
//#endregion
//#region src/components/visualizer/cappella/cappellaBubbleMetrics.ts
var measureBubbleText = ({ text, theme, fontSize, lineHeightPx, maxTextWidth, paddingX, paddingY }) => {
	const prepared = prepareWithSegments(text || " ", `${resolveThemeFontWeight(theme, 400)} ${fontSize}px ${resolveThemeFontStack(theme)}`, CAPPELLA_BUBBLE_TEXT_OPTIONS);
	const layout = layoutWithLines(prepared, Math.max(1, maxTextWidth), Math.round(lineHeightPx));
	const textWidth = Math.max(...layout.lines.map((line) => line.width), fontSize);
	const textHeight = Math.max(layout.lines.length, 1) * lineHeightPx;
	return {
		width: Math.ceil(Math.min(textWidth, maxTextWidth) + paddingX * 2 + 2),
		height: Math.ceil(textHeight + paddingY * 2 + 2)
	};
};
var getBubbleMetricsCacheKey = ({ line, theme, fontSize, lineHeightPx, maxTextWidth, paddingX, paddingY }) => [
	line.startTime,
	line.endTime,
	line.words.length,
	theme.name,
	resolveThemeFontStack(theme),
	resolveThemeFontWeight(theme, 400),
	fontSize.toFixed(3),
	lineHeightPx.toFixed(3),
	maxTextWidth,
	paddingX,
	paddingY
].join("|");
var getOrBuildBubbleMetrics = (cache, { line, theme, fontSize, lineHeightPx, maxTextWidth, paddingX, paddingY }) => {
	const cacheKey = getBubbleMetricsCacheKey({
		line,
		theme,
		fontSize,
		lineHeightPx,
		maxTextWidth,
		paddingX,
		paddingY
	});
	const cached = cache.get(cacheKey);
	if (cached) {
		cache.delete(cacheKey);
		cache.set(cacheKey, cached);
		return cached;
	}
	const characters = getLineCharacters(line);
	const revealTimes = buildCharacterRevealTimes(line, characters);
	const timestampReadyTime = getTimestampReadyTimeFromMetrics(line, revealTimes, buildCharacterFadeDurationsMs(line, characters));
	const bubbleTargetTimes = revealTimes.map((time) => time - CAPPELLA_WIDTH_LOOKAHEAD_SECONDS);
	const sizes = [];
	for (let visibleCount = 0; visibleCount <= characters.length; visibleCount += 1) {
		const measuredText = characters.slice(0, visibleCount).join("");
		sizes.push(measureBubbleText({
			text: measuredText,
			theme,
			fontSize,
			lineHeightPx,
			maxTextWidth,
			paddingX,
			paddingY
		}));
	}
	return rememberBounded(cache, cacheKey, {
		characters,
		sizes,
		revealTimes,
		bubbleTargetTimes,
		timestampReadyTime
	}, 32);
};
//#endregion
//#region src/components/visualizer/cappella/cappellaMessageLayout.ts
var getAvatarPosition = (avatarIndex) => {
	const safeIndex = (avatarIndex % 9 + 9) % 9;
	const col = safeIndex % 3;
	const row = Math.floor(safeIndex / 3);
	return {
		backgroundPosition: `${col * 50}% ${row * 50}%`,
		backgroundSize: `300% 300%`
	};
};
/**
* 估算特定消息渲染后的高度，用于动态控制可见消息列表的行数，避免超出视口。
*/
var getEstimatedMessageHeight = (message, isActive, motionConfig, theme, baseFontSize, maxTextWidth) => {
	if (message.kind === "emo") {
		const imageSize = isActive ? motionConfig.emoActiveSize : motionConfig.emoInactiveSize;
		return imageSize + (isActive && motionConfig.activeScale > 1 ? Math.ceil(imageSize * (motionConfig.activeScale - 1)) : 0) + 48 + 12;
	}
	const fontSize = message.kind === "title" ? baseFontSize : baseFontSize * (isActive ? motionConfig.activeFontMultiplier : motionConfig.inactiveFontMultiplier);
	const paddingX = isActive ? motionConfig.activePaddingX : motionConfig.inactivePaddingX;
	const paddingY = isActive ? motionConfig.activePaddingY : motionConfig.inactivePaddingY;
	const lineHeightPx = fontSize * 1.45;
	const measuredHeight = measureBubbleText({
		text: message.kind === "title" ? message.text : message.line.fullText,
		theme,
		fontSize,
		lineHeightPx,
		maxTextWidth,
		paddingX,
		paddingY
	}).height;
	const minHeight = Math.max(isActive ? motionConfig.activeMinHeight : motionConfig.inactiveMinHeight, lineHeightPx + paddingY * 2);
	const renderedHeight = Math.max(measuredHeight, minHeight);
	return renderedHeight + (isActive && motionConfig.activeScale > 1 ? Math.ceil(renderedHeight * (motionConfig.activeScale - 1)) : 0) + 12;
};
/**
* 根据视口高度以及所有消息的累积估算高度，动态筛选在视口中展示的最新歌词消息列表，从而防止底部超出。
*/
var getVisibleMessages = (messages, visibleLineIndex, viewportHeight, currentLineIndex, currentTime, motionConfig, theme, baseFontSize, maxTextWidth) => {
	const visible = messages.filter((message) => {
		if (message.kind === "title") return true;
		if (message.kind === "emo") return currentTime >= message.activationStartTime;
		return message.lineIndex <= visibleLineIndex;
	});
	const usableHeight = Math.max(200, viewportHeight - 240);
	let accumulatedHeight = 0;
	const result = [];
	for (let i = visible.length - 1; i >= 0; i--) {
		const message = visible[i];
		const timedData = isTimedMessage(message) ? message : null;
		const estHeight = getEstimatedMessageHeight(message, timedData ? getTimedMessageState(timedData, currentTime, currentLineIndex).isActive : false, motionConfig, theme, baseFontSize, maxTextWidth);
		if (accumulatedHeight + estHeight > usableHeight && result.length >= 2) break;
		accumulatedHeight += estHeight;
		result.unshift(message);
		if (result.length >= 20) break;
	}
	return result;
};
var getVisibleLineIndexAtTime = (lines, currentTime) => {
	for (let index = lines.length - 1; index >= 0; index--) if (currentTime >= lines[index].startTime) return index;
	return -1;
};
var getTimedMessageState = (message, currentTime, currentLineIndex) => {
	if (message.kind === "emo") return {
		isActive: currentTime >= message.activationStartTime && currentTime < message.activationEndTime,
		isPassed: currentTime >= message.activationEndTime
	};
	return {
		isActive: message.lineIndex === currentLineIndex,
		isPassed: message.lineIndex < currentLineIndex
	};
};
var getBubbleColors = (message, theme) => {
	if (message.side === "right") return {
		backgroundColor: mixColors(theme.accentColor, theme.primaryColor, .18, .94),
		borderColor: mixColors(theme.accentColor, theme.primaryColor, .34, .3),
		textColor: theme.backgroundColor
	};
	const accentMix = .18 + message.avatarIndex % 9 / 8 * .62;
	return {
		backgroundColor: mixColors(theme.secondaryColor, theme.accentColor, accentMix, 1),
		borderColor: mixColors(theme.secondaryColor, theme.accentColor, Math.min(accentMix + .18, 1), .26),
		textColor: theme.primaryColor
	};
};
var formatTimestamp = (seconds) => {
	if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
	const totalSeconds = Math.max(0, Math.floor(seconds));
	return `${Math.floor(totalSeconds / 60)}:${(totalSeconds % 60).toString().padStart(2, "0")}`;
};
//#endregion
//#region src/components/visualizer/cappella/avatar/avatar10.png
var avatar10_exports = /* @__PURE__ */ __exportAll({ default: () => avatar10_default });
var avatar10_default = new URL("avatar10-CEta-Hap.png", import.meta.url).href;
//#endregion
//#region src/components/visualizer/cappella/avatar/avatar11.png
var avatar11_exports = /* @__PURE__ */ __exportAll({ default: () => avatar11_default });
var avatar11_default = new URL("avatar11-D5EpZmXh.png", import.meta.url).href;
//#endregion
//#region src/components/visualizer/cappella/avatar/avatar12.png
var avatar12_exports = /* @__PURE__ */ __exportAll({ default: () => avatar12_default });
var avatar12_default = new URL("avatar12-B4LHfwpL.png", import.meta.url).href;
//#endregion
//#region src/components/visualizer/cappella/avatar/avatar13.png
var avatar13_exports = /* @__PURE__ */ __exportAll({ default: () => avatar13_default });
var avatar13_default = new URL("avatar13-BLkVmCpT.png", import.meta.url).href;
//#endregion
//#region src/components/visualizer/cappella/avatar/avatar14.png
var avatar14_exports = /* @__PURE__ */ __exportAll({ default: () => avatar14_default });
var avatar14_default = new URL("avatar14-CBpDl60V.png", import.meta.url).href;
//#endregion
//#region src/components/visualizer/cappella/avatar/avatar15.png
var avatar15_exports = /* @__PURE__ */ __exportAll({ default: () => avatar15_default });
var avatar15_default = new URL("avatar15-C2OxZCj0.png", import.meta.url).href;
//#endregion
//#region src/components/visualizer/cappella/avatar/avatar16.png
var avatar16_exports = /* @__PURE__ */ __exportAll({ default: () => avatar16_default });
var avatar16_default = new URL("avatar16-ArnYpui1.png", import.meta.url).href;
//#endregion
//#region src/components/visualizer/cappella/avatar/avatar17.png
var avatar17_exports = /* @__PURE__ */ __exportAll({ default: () => avatar17_default });
var avatar17_default = new URL("avatar17-BZuTMTOs.png", import.meta.url).href;
//#endregion
//#region src/components/visualizer/cappella/avatar/avatar2.png
var avatar2_exports = /* @__PURE__ */ __exportAll({ default: () => avatar2_default });
var avatar2_default = new URL("avatar2-BRI_tODq.png", import.meta.url).href;
//#endregion
//#region src/components/visualizer/cappella/avatar/avatar3.png
var avatar3_exports = /* @__PURE__ */ __exportAll({ default: () => avatar3_default });
var avatar3_default = new URL("avatar3-B6cnFWjw.png", import.meta.url).href;
//#endregion
//#region src/components/visualizer/cappella/avatar/avatar4.png
var avatar4_exports = /* @__PURE__ */ __exportAll({ default: () => avatar4_default });
var avatar4_default = new URL("avatar4-Y-KcrTzT.png", import.meta.url).href;
//#endregion
//#region src/components/visualizer/cappella/avatar/avatar5.png
var avatar5_exports = /* @__PURE__ */ __exportAll({ default: () => avatar5_default });
var avatar5_default = new URL("avatar5-BxY7-zr6.png", import.meta.url).href;
//#endregion
//#region src/components/visualizer/cappella/avatar/avatar6.png
var avatar6_exports = /* @__PURE__ */ __exportAll({ default: () => avatar6_default });
var avatar6_default = new URL("avatar6-1W132-ET.png", import.meta.url).href;
//#endregion
//#region src/components/visualizer/cappella/avatar/avatar8.png
var avatar8_exports = /* @__PURE__ */ __exportAll({ default: () => avatar8_default });
var avatar8_default = new URL("avatar8-DIg2eqo0.png", import.meta.url).href;
//#endregion
//#region src/components/visualizer/cappella/avatar/avatar9.png
var avatar9_exports = /* @__PURE__ */ __exportAll({ default: () => avatar9_default });
var avatar9_default = new URL("avatar9-BWpdcbTN.png", import.meta.url).href;
//#endregion
//#region src/components/visualizer/cappella/avatarImages.ts
var avatarModules = /* #__PURE__ */ Object.assign({
	"./avatar/avatar10.png": avatar10_exports,
	"./avatar/avatar11.png": avatar11_exports,
	"./avatar/avatar12.png": avatar12_exports,
	"./avatar/avatar13.png": avatar13_exports,
	"./avatar/avatar14.png": avatar14_exports,
	"./avatar/avatar15.png": avatar15_exports,
	"./avatar/avatar16.png": avatar16_exports,
	"./avatar/avatar17.png": avatar17_exports,
	"./avatar/avatar2.png": avatar2_exports,
	"./avatar/avatar3.png": avatar3_exports,
	"./avatar/avatar4.png": avatar4_exports,
	"./avatar/avatar5.png": avatar5_exports,
	"./avatar/avatar6.png": avatar6_exports,
	"./avatar/avatar8.png": avatar8_exports,
	"./avatar/avatar9.png": avatar9_exports
});
var toStableAvatarImages = () => Object.entries(avatarModules).sort(([leftPath], [rightPath]) => leftPath.localeCompare(rightPath)).map(([path, mod]) => {
	const name = (path.split("/").pop() ?? "").replace(/\.[^.]+$/, "");
	return {
		id: `builtin-avatar-${name}`,
		name,
		url: mod.default
	};
});
var builtinAvatarImages = toStableAvatarImages();
var hashString = (input) => {
	let hash = 2166136261;
	for (let index = 0; index < input.length; index += 1) {
		hash ^= input.charCodeAt(index);
		hash = Math.imul(hash, 16777619);
	}
	return hash >>> 0;
};
var getSeededIndex = (seed, side, length) => hashString(`${seed}|${side}|${length}`) % length;
var pickStableBuiltinAvatarImage = (avatars, avatarIndex, side, seed = "cappella") => {
	if (avatars.length === 0) return null;
	const rightAvatarIndex = getSeededIndex(seed, "right", avatars.length);
	if (side === "right") return avatars[rightAvatarIndex] ?? null;
	const leftAvatarPool = avatars.filter((_, index) => index !== rightAvatarIndex);
	if (leftAvatarPool.length === 0) return avatars[rightAvatarIndex] ?? null;
	const leftSeedOffset = getSeededIndex(seed, "left", leftAvatarPool.length);
	return leftAvatarPool[Math.abs(Math.trunc(avatarIndex + leftSeedOffset)) % leftAvatarPool.length] ?? null;
};
var resolveCappellaAvatarUrl = ({ avatarSource, coverUrl, avatarIndex, side, seed, avatars = builtinAvatarImages, customAvatarImages }) => {
	if (avatarSource === "color") return null;
	if (avatarSource === "cover" && coverUrl) return coverUrl;
	if (avatarSource === "custom" && customAvatarImages && customAvatarImages.length > 0) return pickStableBuiltinAvatarImage(customAvatarImages, avatarIndex, side, seed)?.url ?? null;
	return pickStableBuiltinAvatarImage(avatars, avatarIndex, side, seed)?.url ?? null;
};
//#endregion
//#region src/components/visualizer/cappella/CappellaBubbleParts.tsx
var import_jsx_runtime = require_jsx_runtime();
var CappellaAvatar = ({ avatarUrl, avatarIndex, theme, side, useAvatarGridCrop }) => {
	const shouldUseAvatarGridCrop = useAvatarGridCrop || !avatarUrl;
	const avatarPosition = getAvatarPosition(shouldUseAvatarGridCrop ? side === "right" ? 8 : LEFT_AVATAR_INDICES[avatarIndex % LEFT_AVATAR_INDICES.length] : avatarIndex);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		initial: { opacity: 0 },
		animate: { opacity: 1 },
		transition: {
			duration: .2,
			ease: "easeOut"
		},
		className: "h-10 w-10 shrink-0 overflow-hidden rounded-full border shadow-lg",
		style: {
			borderColor: "rgba(255,255,255,0.24)",
			backgroundColor: theme.secondaryColor,
			backgroundImage: avatarUrl ? `url("${avatarUrl}")` : `linear-gradient(135deg, ${theme.primaryColor}, ${theme.accentColor})`,
			backgroundClip: "padding-box",
			backgroundPosition: shouldUseAvatarGridCrop ? avatarPosition.backgroundPosition : "center",
			backgroundRepeat: "no-repeat",
			backgroundSize: shouldUseAvatarGridCrop ? avatarPosition.backgroundSize : "cover"
		}
	});
};
var CappellaText = ({ message }) => {
	if (message.kind === "title") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: message.text });
	if (message.kind === "emo") return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: message.line.fullText });
};
var CappellaTimestamp = ({ line, color, isVisible, style }) => {
	if (!isVisible) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
		initial: {
			opacity: 0,
			y: 4
		},
		animate: {
			opacity: .62,
			y: 0
		},
		transition: {
			duration: .18,
			ease: "easeOut"
		},
		className: "pointer-events-none absolute text-[11px] font-medium tabular-nums",
		style: {
			color,
			...style
		},
		children: formatTimestamp(line.endTime)
	});
};
var AnimatedBubbleFrame = ({ children, className, floatingAdornment, targetSize, style }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
		className: "relative shrink-0",
		animate: { ...targetSize ? {
			width: targetSize.width,
			height: targetSize.height
		} : {} },
		transition: {
			scale: {
				type: "spring",
				stiffness: 340,
				damping: 28,
				mass: .72
			},
			...targetSize ? {
				width: {
					duration: .2,
					ease: "easeOut"
				},
				height: {
					duration: .2,
					ease: "easeOut"
				}
			} : {}
		},
		style: {
			width: targetSize ? targetSize.width : "fit-content",
			height: targetSize ? targetSize.height : "auto"
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className,
			style: {
				...style,
				height: targetSize ? "100%" : "auto",
				overflow: "hidden",
				whiteSpace: "pre-wrap",
				overflowWrap: "anywhere"
			},
			children
		}), floatingAdornment]
	});
};
var ActiveCappellaText = ({ line, visibleCharacterCount }) => {
	const revealPlan = (0, import_react.useMemo)(() => getCharacterRevealPlan(line), [line]);
	const visibleCharacters = revealPlan.characters.slice(0, Math.max(0, visibleCharacterCount));
	const visibleFadeDurations = revealPlan.fadeDurationsMs.slice(0, Math.max(0, visibleCharacterCount));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: visibleCharacters.map((character, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		style: {
			animationName: "cappella-char-fade",
			animationDuration: `${visibleFadeDurations[index] ?? 220}ms`,
			animationTimingFunction: "ease-out"
		},
		children: character
	}, `${index}-${character}`)) });
};
var CappellaBubbleGlow = ({ isActive, isRight, motionConfig }) => {
	if (!isActive) return null;
	const glowColor = `rgba(255,255,255,${isRight ? motionConfig.glowRightAlpha : motionConfig.glowLeftAlpha})`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "pointer-events-none absolute inset-y-0 left-0",
		style: {
			width: "200%",
			opacity: motionConfig.glowOpacity,
			background: `linear-gradient(105deg, transparent 0%, ${glowColor} 23%, transparent 34%, transparent 50%, transparent 50%, ${glowColor} 73%, transparent 84%, transparent 100%)`,
			animation: `cappella-bubble-glow-pan ${motionConfig.glowDuration}s linear infinite`,
			willChange: "transform"
		}
	});
};
//#endregion
//#region src/components/visualizer/cappella/CappellaMessageRow.tsx
var CappellaMessageRow = import_react.forwardRef(({ message, currentTime, currentLineIndex, theme, coverUrl, cappellaTuning, avatarSeed, baseFontSize, maxTextWidth, metricsCache, intensityConfig, customAvatarImages }, ref) => {
	const isRight = message.side === "right";
	const timedData = isTimedMessage(message) ? message : null;
	const timedState = timedData ? getTimedMessageState(timedData, currentTime.get(), currentLineIndex) : null;
	const isActiveMessage = timedState?.isActive ?? false;
	const isPassedMessage = timedState?.isPassed ?? false;
	const isEmoMessage = message.kind === "emo";
	const motionConfig = intensityConfig.motion;
	const bubbleFontSize = isActiveMessage ? baseFontSize * motionConfig.activeFontMultiplier : message.kind === "title" ? baseFontSize : baseFontSize * motionConfig.inactiveFontMultiplier;
	const bubblePaddingX = isActiveMessage ? motionConfig.activePaddingX : motionConfig.inactivePaddingX;
	const bubblePaddingY = isActiveMessage ? motionConfig.activePaddingY : motionConfig.inactivePaddingY;
	const bubbleColors = getBubbleColors(message, theme);
	const avatarUrl = resolveCappellaAvatarUrl({
		avatarSource: cappellaTuning.avatarSource,
		coverUrl,
		avatarIndex: message.avatarIndex,
		side: message.side,
		seed: avatarSeed,
		avatars: builtinAvatarImages,
		customAvatarImages
	});
	const useAvatarGridCrop = cappellaTuning.avatarSource === "cover" && Boolean(coverUrl);
	const lineHeightPx = bubbleFontSize * 1.45;
	const preparedMetrics = (0, import_react.useMemo)(() => message.kind === "lyric" && isActiveMessage ? getOrBuildBubbleMetrics(metricsCache.current, {
		line: message.line,
		theme,
		fontSize: bubbleFontSize,
		lineHeightPx,
		maxTextWidth,
		paddingX: bubblePaddingX,
		paddingY: bubblePaddingY
	}) : null, [
		bubbleFontSize,
		bubblePaddingX,
		bubblePaddingY,
		isActiveMessage,
		lineHeightPx,
		maxTextWidth,
		message,
		metricsCache,
		theme
	]);
	const [visibleCharacterCount, setVisibleCharacterCount] = (0, import_react.useState)(() => preparedMetrics ? getCharacterCountAtTime(preparedMetrics.revealTimes, currentTime.get()) : 0);
	const [targetCharacterCount, setTargetCharacterCount] = (0, import_react.useState)(() => preparedMetrics ? getBubbleTargetCharacterCount(preparedMetrics, currentTime.get()) : 0);
	const [isTimestampVisible, setIsTimestampVisible] = (0, import_react.useState)(() => timedData !== null && (timedData.kind === "emo" ? currentTime.get() >= timedData.activationEndTime : isPassedMessage || currentTime.get() >= getTimestampReadyTime(preparedMetrics, timedData.line)));
	const emoImageSize = isActiveMessage ? motionConfig.emoActiveSize : motionConfig.emoInactiveSize;
	const targetSize = (0, import_react.useMemo)(() => {
		if (isEmoMessage) return {
			width: emoImageSize,
			height: emoImageSize
		};
		if (message.kind !== "lyric") return null;
		if (isActiveMessage) {
			const prepared = preparedMetrics ?? getOrBuildBubbleMetrics(metricsCache.current, {
				line: message.line,
				theme,
				fontSize: bubbleFontSize,
				lineHeightPx,
				maxTextWidth,
				paddingX: bubblePaddingX,
				paddingY: bubblePaddingY
			});
			const clampedTargetCount = Math.max(0, Math.min(targetCharacterCount, prepared.sizes.length - 1));
			return prepared.sizes[clampedTargetCount];
		}
		return measureBubbleText({
			text: message.line.fullText,
			theme,
			fontSize: bubbleFontSize,
			lineHeightPx,
			maxTextWidth,
			paddingX: bubblePaddingX,
			paddingY: bubblePaddingY
		});
	}, [
		bubbleFontSize,
		bubblePaddingX,
		bubblePaddingY,
		emoImageSize,
		isActiveMessage,
		isEmoMessage,
		lineHeightPx,
		maxTextWidth,
		message,
		metricsCache,
		preparedMetrics,
		theme,
		targetCharacterCount
	]);
	const scaleOverflow = isActiveMessage && motionConfig.activeScale > 1 ? Math.ceil(Math.max(isEmoMessage ? emoImageSize : message.kind === "lyric" && preparedMetrics ? preparedMetrics.sizes[preparedMetrics.sizes.length - 1]?.height ?? motionConfig.activeMinHeight : motionConfig.activeMinHeight, 40) * (motionConfig.activeScale - 1)) : 0;
	(0, import_react.useEffect)(() => {
		if (message.kind !== "lyric" && message.kind !== "emo") return;
		const latest = currentTime.get();
		const nextVisibleCount = message.kind === "lyric" && preparedMetrics ? getCharacterCountAtTime(preparedMetrics.revealTimes, latest) : 0;
		const nextTargetCount = message.kind === "lyric" && preparedMetrics ? getBubbleTargetCharacterCount(preparedMetrics, latest) : 0;
		setVisibleCharacterCount((current) => current === nextVisibleCount ? current : nextVisibleCount);
		setTargetCharacterCount((current) => current === nextTargetCount ? current : nextTargetCount);
		const nextTimestampVisible = message.kind === "emo" ? latest >= message.activationEndTime : isPassedMessage || latest >= getTimestampReadyTime(preparedMetrics, message.line);
		setIsTimestampVisible(nextTimestampVisible);
	}, [
		currentTime,
		isActiveMessage,
		isPassedMessage,
		message,
		preparedMetrics
	]);
	useMotionValueEvent(currentTime, "change", (latest) => {
		if (message.kind === "lyric" || message.kind === "emo") {
			const nextTimestampVisible = message.kind === "emo" ? latest >= message.activationEndTime : isPassedMessage || latest >= getTimestampReadyTime(preparedMetrics, message.line);
			setIsTimestampVisible((current) => current === nextTimestampVisible ? current : nextTimestampVisible);
		}
		if (isActiveMessage) {
			const nextVisibleCount = message.kind === "lyric" && preparedMetrics ? getCharacterCountAtTime(preparedMetrics.revealTimes, latest) : 0;
			const nextTargetCount = message.kind === "lyric" && preparedMetrics ? getBubbleTargetCharacterCount(preparedMetrics, latest) : 0;
			setVisibleCharacterCount((current) => current === nextVisibleCount ? current : nextVisibleCount);
			setTargetCharacterCount((current) => current === nextTargetCount ? current : nextTargetCount);
		}
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		ref,
		layout: "position",
		initial: {
			opacity: 0,
			y: motionConfig.rowEnterY,
			scale: motionConfig.rowEnterScale
		},
		animate: {
			opacity: 1,
			y: 0,
			scale: 1
		},
		exit: {
			opacity: 0,
			y: motionConfig.rowExitY,
			scale: motionConfig.rowExitScale,
			transition: {
				duration: motionConfig.rowExitDuration,
				ease: "easeIn"
			}
		},
		transition: {
			duration: motionConfig.rowEnterDuration,
			ease: "easeOut"
		},
		className: `flex w-full items-end gap-3 ${isRight ? "justify-end" : "justify-start"} ${isEmoMessage ? "pt-12" : ""}`,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
			animate: {
				opacity: isPassedMessage ? motionConfig.passedOpacity : 1,
				scale: isActiveMessage ? motionConfig.activeScale : isPassedMessage ? motionConfig.passedScale : 1,
				marginTop: scaleOverflow
			},
			transition: {
				type: "spring",
				...motionConfig.avatarSpring
			},
			className: `flex w-full max-w-[78%] items-end gap-3 sm:max-w-[68%] ${isRight ? "flex-row-reverse" : "flex-row"}`,
			style: { transformOrigin: isRight ? "100% 100%" : "0% 100%" },
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CappellaAvatar, {
				avatarUrl,
				avatarIndex: message.avatarIndex,
				theme,
				side: message.side,
				useAvatarGridCrop
			}), isEmoMessage ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
				className: "relative shrink-0",
				animate: {
					width: emoImageSize,
					height: emoImageSize
				},
				transition: {
					width: {
						duration: motionConfig.emoSizeTransitionDuration,
						ease: "easeOut"
					},
					height: {
						duration: motionConfig.emoSizeTransitionDuration,
						ease: "easeOut"
					}
				},
				style: {
					width: emoImageSize,
					height: emoImageSize
				},
				children: [timedData && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CappellaTimestamp, {
					line: timedData.line,
					color: theme.secondaryColor,
					isVisible: isTimestampVisible,
					style: {
						bottom: -2,
						[isRight ? "right" : "left"]: "calc(100% + 8px)"
					}
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
					initial: {
						opacity: 0,
						scale: motionConfig.emoEnterScale
					},
					animate: {
						opacity: 1,
						scale: 1
					},
					transition: {
						duration: motionConfig.rowEnterDuration,
						ease: "easeOut"
					},
					style: {
						width: "100%",
						height: "100%",
						display: "block"
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: message.emoImageUrl,
						alt: "emo",
						className: "rounded-2xl",
						style: {
							width: "100%",
							height: "100%",
							objectFit: "contain",
							display: "block",
							animation: "cappella-emo-wiggle 1.9s ease-in-out infinite",
							willChange: "transform"
						}
					})
				})]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AnimatedBubbleFrame, {
				className: `relative rounded-3xl shadow-lg transition-[min-height,box-shadow,background-color] duration-200 ease-out ${isRight ? "rounded-br-md" : "rounded-bl-md"}`,
				floatingAdornment: timedData ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CappellaTimestamp, {
					line: timedData.line,
					color: theme.secondaryColor,
					isVisible: isTimestampVisible,
					style: {
						bottom: 4,
						[isRight ? "right" : "left"]: "calc(100% + 8px)"
					}
				}) : void 0,
				targetSize: targetSize ?? void 0,
				style: {
					backgroundColor: bubbleColors.backgroundColor,
					border: `1px solid ${bubbleColors.borderColor}`,
					color: bubbleColors.textColor,
					fontSize: bubbleFontSize,
					fontWeight: resolveThemeFontWeight(theme, 400),
					lineHeight: 1.45,
					maxWidth: maxTextWidth + bubblePaddingX * 2 + 2,
					minHeight: Math.max(isActiveMessage ? motionConfig.activeMinHeight : motionConfig.inactiveMinHeight, bubbleFontSize * 1.45 + bubblePaddingY * 2),
					minWidth: isActiveMessage ? 72 : void 0,
					padding: `${bubblePaddingY}px ${bubblePaddingX}px`,
					boxShadow: isActiveMessage ? `0 18px 48px ${mixColors(theme.backgroundColor, theme.accentColor, .2, motionConfig.activeShadowAlpha)}` : void 0,
					whiteSpace: "pre-wrap",
					overflowWrap: "anywhere"
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute inset-0 overflow-hidden rounded-[inherit]",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CappellaBubbleGlow, {
						isActive: isActiveMessage,
						isRight,
						motionConfig
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "relative z-10",
					children: message.kind === "lyric" && isActiveMessage && preparedMetrics ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActiveCappellaText, {
						line: message.line,
						visibleCharacterCount
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CappellaText, { message })
				})]
			})]
		})
	});
});
CappellaMessageRow.displayName = "CappellaMessageRow";
//#endregion
//#region src/components/visualizer/cappella/VisualizerCappella.tsx
var VisualizerCappella = (props) => {
	const { currentTime, currentLineIndex, lines, theme, subtitleTheme, audioPower, audioBands, showText = true, songTitle, coverUrl, seed, lyricsFontScale = 1, subtitleFontScale = 1, subtitleOverlayOpacity, subtitleOverlayBackground, subtitleUpcomingLyricsBlur, isPlayerChromeHidden = false, hideTranslationSubtitle = false, subtitleOverlayLayout, cappellaTuning = DEFAULT_CAPPELLA_TUNING, cappellaCustomEmojiImages = [], cappellaCustomAvatarImages = [], isPreviewMode = false } = props;
	const { t } = useTranslation();
	const [viewportSize, setViewportSize] = (0, import_react.useState)(() => typeof window === "undefined" ? {
		width: 1280,
		height: 900
	} : {
		width: window.innerWidth,
		height: window.innerHeight
	});
	const bubbleMetricsCacheRef = (0, import_react.useRef)(/* @__PURE__ */ new Map());
	const [visibleLineIndex, setVisibleLineIndex] = (0, import_react.useState)(() => getVisibleLineIndexAtTime(lines, currentTime.get()));
	const visibleLineIndexRef = (0, import_react.useRef)(visibleLineIndex);
	const titleText = songTitle?.trim() || t("ui.noTrack");
	const avatarSeed = seed ?? titleText;
	const intensityConfig = (0, import_react.useMemo)(() => getCappellaIntensityConfig(theme.animationIntensity), [theme.animationIntensity]);
	const resolvedCappellaTuning = (0, import_react.useMemo)(() => ({
		showEmoMessages: cappellaTuning.showEmoMessages ?? DEFAULT_CAPPELLA_TUNING.showEmoMessages,
		emojiPackSource: cappellaTuning.emojiPackSource === "custom" && cappellaCustomEmojiImages.length > 0 ? "custom" : DEFAULT_CAPPELLA_TUNING.emojiPackSource,
		avatarSource: cappellaTuning.avatarSource === "builtin" || cappellaTuning.avatarSource === "color" || cappellaTuning.avatarSource === "cover" || cappellaTuning.avatarSource === "custom" && cappellaCustomAvatarImages.length > 0 ? cappellaTuning.avatarSource : DEFAULT_CAPPELLA_TUNING.avatarSource
	}), [
		cappellaCustomEmojiImages.length,
		cappellaCustomAvatarImages.length,
		cappellaTuning.avatarSource,
		cappellaTuning.emojiPackSource,
		cappellaTuning.showEmoMessages
	]);
	const activeEmoImages = (0, import_react.useMemo)(() => resolvedCappellaTuning.emojiPackSource === "custom" && cappellaCustomEmojiImages.length > 0 ? cappellaCustomEmojiImages : builtinEmoImages, [cappellaCustomEmojiImages, resolvedCappellaTuning.emojiPackSource]);
	const customAvatarImages = (0, import_react.useMemo)(() => resolvedCappellaTuning.avatarSource === "custom" ? cappellaCustomAvatarImages : [], [cappellaCustomAvatarImages, resolvedCappellaTuning.avatarSource]);
	const messages = (0, import_react.useMemo)(() => buildCappellaMessages(lines, titleText, intensityConfig, resolvedCappellaTuning, activeEmoImages, isPreviewMode), [
		activeEmoImages,
		intensityConfig,
		isPreviewMode,
		lines,
		resolvedCappellaTuning,
		titleText
	]);
	const baseFontSize = Math.max(15, Math.min(26, 18 * lyricsFontScale));
	const maxPanelWidth = Math.min(Math.max(viewportSize.width - 32, 1), 896);
	const bubbleGroupRatio = viewportSize.width >= 640 ? .68 : .78;
	const maxTextWidth = Math.max(96, Math.floor(maxPanelWidth * bubbleGroupRatio - 56));
	const visibleMessages = (0, import_react.useMemo)(() => getVisibleMessages(messages, visibleLineIndex, viewportSize.height, currentLineIndex, currentTime.get(), intensityConfig.motion, theme, baseFontSize, maxTextWidth), [
		baseFontSize,
		currentLineIndex,
		currentTime,
		intensityConfig.motion,
		maxTextWidth,
		messages,
		theme,
		viewportSize.height,
		visibleLineIndex
	]);
	const { activeLine, recentCompletedLine, upcomingLine, nextLines } = useVisualizerRuntime({
		currentTime,
		currentLineIndex,
		lines,
		getLineEndTime: getLineRenderEndTime
	});
	(0, import_react.useEffect)(() => {
		const handleResize = () => {
			setViewportSize({
				width: window.innerWidth,
				height: window.innerHeight
			});
		};
		window.addEventListener("resize", handleResize);
		return () => window.removeEventListener("resize", handleResize);
	}, []);
	(0, import_react.useEffect)(() => {
		const nextVisibleLineIndex = getVisibleLineIndexAtTime(lines, currentTime.get());
		visibleLineIndexRef.current = nextVisibleLineIndex;
		setVisibleLineIndex(nextVisibleLineIndex);
	}, [currentTime, lines]);
	useMotionValueEvent(currentTime, "change", (latest) => {
		const nextVisibleLineIndex = getVisibleLineIndexAtTime(lines, latest);
		if (nextVisibleLineIndex !== visibleLineIndexRef.current) {
			visibleLineIndexRef.current = nextVisibleLineIndex;
			setVisibleLineIndex(nextVisibleLineIndex);
		}
		if (!upcomingLine || !shouldPreheatLine(upcomingLine, latest, CAPPELLA_PREHEAT_WINDOW)) return;
		getOrBuildBubbleMetrics(bubbleMetricsCacheRef.current, {
			line: upcomingLine,
			theme,
			fontSize: baseFontSize * intensityConfig.motion.activeFontMultiplier,
			lineHeightPx: baseFontSize * intensityConfig.motion.activeFontMultiplier * 1.45,
			maxTextWidth,
			paddingX: intensityConfig.motion.activePaddingX,
			paddingY: intensityConfig.motion.activePaddingY
		});
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(VisualizerShell, {
		theme,
		audioPower,
		audioBands,
		sharedProps: props,
		children: [
			showText && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "relative z-10 flex h-full w-full items-start justify-center overflow-visible px-4 pb-36 pt-12 sm:px-8 sm:pb-40 sm:pt-16 lg:px-14 lg:pt-20",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "relative flex w-full max-w-4xl flex-col justify-start gap-3 overflow-visible",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, {
						initial: false,
						mode: "popLayout",
						children: visibleMessages.map((message) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CappellaMessageRow, {
							message,
							currentTime,
							currentLineIndex,
							theme,
							coverUrl,
							cappellaTuning: resolvedCappellaTuning,
							avatarSeed,
							baseFontSize,
							maxTextWidth,
							metricsCache: bubbleMetricsCacheRef,
							intensityConfig,
							customAvatarImages
						}, message.id))
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { children: `
                @keyframes cappella-char-fade {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }

                @keyframes cappella-bubble-glow-pan {
                    from { transform: translateX(0); }
                    to { transform: translateX(-50%); }
                }

                @keyframes cappella-emo-wiggle {
                    0%, 100% { transform: rotate(-1.6deg); }
                    50% { transform: rotate(1.6deg); }
                }
            ` }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VisualizerSubtitleOverlay, {
				showText,
				activeLine,
				recentCompletedLine,
				nextLines,
				theme,
				subtitleTheme,
				translationFontSize: `${Math.max(14, 16 * lyricsFontScale)}px`,
				upcomingFontSize: `${Math.max(12, 14 * lyricsFontScale)}px`,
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
export { VisualizerCappella as default };
