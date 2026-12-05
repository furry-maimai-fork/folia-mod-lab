import { r as __toESM } from "./rolldown-runtime-DC62tzP2.js";
import { t as require_react } from "./react-DGJh82ui.js";
import { Mt as require_jsx_runtime, Nt as useTranslation, U as motion, W as AnimatePresence } from "./urlBackground-DWGA5EF_.js";
import { o as rememberBounded } from "./colorMix-18bH04yK.js";
import { y as DEFAULT_PARTITA_TUNING } from "./visualizerModes-4mwLQU-i.js";
import { r as getLineRenderEndTime } from "./renderHints-Pal4_3Wz.js";
import { F as resolveThemeFontStack, I as resolveThemeFontWeight, Jr as useMotionValueEvent, O as resolveWordColor, U as getWordSegmentationKey } from "./stage-SVrsjqvh.js";
import { a as useVisualizerRuntime, i as shouldPreheatLine } from "./runtime-C_wMBAjk.js";
import { t as VisualizerShell } from "./VisualizerShell-XjT4rjbb.js";
import { t as VisualizerSubtitleOverlay } from "./VisualizerSubtitleOverlay-BtYjE-N9.js";
import { t as resolveLyricTextDirection } from "./textDirection-Bd7csl2R.js";
import { a as GLOW_WORD_LINE_HEIGHT, c as getGlowWordReach, d as glowWordBodyVariants, f as getGlowWordActiveEndTime, g as buildPostLyricLayoutUnits, h as buildDisplayWordsFromLayoutUnits, i as GlowWord, l as measureGlowWordWidth, m as resolveGlowWordRenderProfile, n as OVERLAP_FIT_ROW_ATTRIBUTE, p as getGlowWordLineContainerMotion, r as useOverlapFit, s as getGlowWordPairGap, u as buildGlowWordLayoutVariants } from "./useOverlapFit-DiGrLzMR.js";
//#region src/components/visualizer/partita/partitaLayout.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var EMPTY_PARTITA_LAYOUT = {
	columns: [],
	totalGraphemes: 0,
	lineConfig: {
		perspective: 1e3,
		justifyContent: "justify-center",
		alignItems: "items-center",
		columnGap: "1.6rem"
	}
};
var PARTITA_LAYOUT_CACHE_LIMIT = 48;
var PARTITA_WORD_LAYOUT_STYLE = { marginInlineEnd: "0.8rem" };
var PARTITA_PREHEAT_WINDOW = {
	minLead: .18,
	maxLead: 1.2
};
var graphemeSegmenter = typeof Intl !== "undefined" ? new Intl.Segmenter(void 0, { granularity: "grapheme" }) : null;
var splitGraphemes = (text) => {
	if (!text) return [];
	if (graphemeSegmenter) return Array.from(graphemeSegmenter.segment(text), ({ segment }) => segment);
	return Array.from(text);
};
var clamp = (value, min, max) => Math.max(min, Math.min(max, value));
var clampPartitaStagger = (value, fallback) => Number.isFinite(value) ? clamp(value, 0, 180) : fallback;
var resolvePartitaTuning = (tuning) => {
	const rawMin = clampPartitaStagger(tuning?.staggerMin ?? DEFAULT_PARTITA_TUNING.staggerMin, DEFAULT_PARTITA_TUNING.staggerMin);
	const rawMax = clampPartitaStagger(tuning?.staggerMax ?? DEFAULT_PARTITA_TUNING.staggerMax, DEFAULT_PARTITA_TUNING.staggerMax);
	return {
		showGuideLines: tuning?.showGuideLines ?? DEFAULT_PARTITA_TUNING.showGuideLines,
		useSemanticLayout: tuning?.useSemanticLayout ?? DEFAULT_PARTITA_TUNING.useSemanticLayout,
		staggerMin: Math.min(rawMin, rawMax),
		staggerMax: Math.max(rawMin, rawMax),
		avoidOverlap: tuning?.avoidOverlap ?? DEFAULT_PARTITA_TUNING.avoidOverlap
	};
};
/** Each display word's own small random offset, turn and drift inside its chunk (the chunk's position is on its container). */
var buildPartitaWordConfigs = (displayWords, rowConfig, intensity) => {
	const isCalm = intensity === "calm";
	const isChaotic = intensity === "chaotic";
	const baseSpread = isChaotic ? 15 : isCalm ? 0 : 6;
	const baseRotate = isChaotic ? 8 : isCalm ? 0 : 3;
	return displayWords.map((_, idx) => {
		const wordSeed = displayWords[0].startTime + idx * 7.13;
		const random = (offset) => {
			const x = Math.sin(wordSeed + offset) * 1e4;
			return x - Math.floor(x);
		};
		return {
			id: `${rowConfig.id}-w${idx}`,
			x: (random(1) - .5) * baseSpread * 2,
			y: (random(2) - .5) * baseSpread * 2,
			rotate: (random(3) - .5) * baseRotate * 2,
			scale: rowConfig.scale,
			marginBottom: "0",
			alignSelf: "auto",
			passedRotate: (random(8) - .5) * 20
		};
	});
};
var getActiveColor = (wordText, theme) => {
	return resolveWordColor(wordText, theme.wordColors, theme.accentColor);
};
var buildSequentialColumns = (line, theme, windowHeight, tuning) => {
	const intensity = theme.animationIntensity;
	const isChaotic = intensity === "chaotic";
	const isCalm = intensity === "calm";
	const totalGraphemes = Math.max(splitGraphemes(line.fullText.replace(/\s+/g, "")).length, line.words.length, 1);
	const layoutUnits = buildPostLyricLayoutUnits(line, {
		semantic: tuning.useSemanticLayout,
		sticky: true
	});
	const columns = [];
	let currentWords = [];
	const baseRowHeight = 100;
	const availableHeight = windowHeight * .65;
	const targetRowCount = Math.max(1, Math.floor(availableHeight / baseRowHeight));
	const actualRowCount = Math.min(layoutUnits.length, targetRowCount);
	let seed = line.startTime;
	const random = () => {
		const x = Math.sin(seed++) * 1e4;
		return x - Math.floor(x);
	};
	const chunks = [];
	let remainingUnits = layoutUnits.length;
	let remainingChunks = actualRowCount;
	let unitIndex = 0;
	for (let c = 0; c < actualRowCount; c++) {
		const isLastChunk = c === actualRowCount - 1;
		const avg = remainingUnits / remainingChunks;
		let chunkLength = 1;
		if (isLastChunk) chunkLength = remainingUnits;
		else {
			const max = Math.ceil(avg * 1.5);
			const min = 1;
			const randVal = random();
			chunkLength = Math.max(min, Math.min(max, Math.round(avg + (randVal - .5) * avg)));
		}
		chunkLength = Math.max(1, Math.min(chunkLength, remainingUnits - (remainingChunks - 1)));
		chunks.push(layoutUnits.slice(unitIndex, unitIndex + chunkLength));
		unitIndex += chunkLength;
		remainingUnits -= chunkLength;
		remainingChunks--;
	}
	chunks.forEach((chunkUnits, rowIndex) => {
		const chunkWords = chunkUnits.flatMap((unit) => unit.words);
		const displayWords = buildDisplayWordsFromLayoutUnits(chunkUnits);
		if (chunkWords.length === 0) return;
		const graphemeCount = splitGraphemes(chunkWords.map((w) => w.text.trim()).join("").replace(/\s+/g, "")).length;
		const rowBias = rowIndex - (actualRowCount - 1) / 2;
		const isStaggeredLeft = rowIndex % 2 === 0;
		const staggerMagnitude = tuning.staggerMin + random() * Math.max(tuning.staggerMax - tuning.staggerMin, 0);
		const staggerX = isStaggeredLeft ? -staggerMagnitude : staggerMagnitude;
		const staggerScale = isCalm ? 1 : .8 + random() * .9;
		currentWords.push({
			chunkUnits,
			chunkWords,
			displayWords,
			order: rowIndex,
			rowIndex,
			config: {
				id: `${rowIndex}-${chunkWords[0].startTime}`,
				x: staggerX,
				y: isCalm ? 0 : rowBias * 2.5,
				rotate: isChaotic ? isStaggeredLeft ? -3 : 3 : 0,
				scale: (isChaotic ? 1 + Math.min(graphemeCount * .01, .05) : 1) * staggerScale,
				marginBottom: isChaotic ? "0.4rem" : "0.6rem",
				alignSelf: "center",
				passedRotate: (rowIndex % 2 === 0 ? 1 : -1) * (isChaotic ? 6 : 3)
			}
		});
	});
	if (currentWords.length > 0) columns.push({
		id: `column-${line.startTime}-0`,
		words: currentWords
	});
	return {
		columns,
		totalGraphemes,
		lineConfig: {
			perspective: theme.animationIntensity === "chaotic" ? 720 : 1e3,
			alignItems: "items-center",
			justifyContent: "justify-center",
			columnGap: "2rem"
		}
	};
};
var buildPartitaLayoutCacheKey = (line, theme, windowHeight, tuning) => {
	const windowHeightBucket = Math.round(windowHeight / 24);
	return [
		"semantic-layout-v1",
		line.startTime,
		line.endTime,
		line.words.length,
		line.fullText,
		getWordSegmentationKey(line),
		theme.animationIntensity,
		theme.fontWeight ?? "auto",
		windowHeightBucket,
		tuning.staggerMin,
		tuning.staggerMax,
		tuning.showGuideLines ? 1 : 0,
		tuning.useSemanticLayout ? 1 : 0
	].join("|");
};
var getOrBuildPartitaLayout = (cache, line, theme, windowHeight, tuning) => {
	const cacheKey = buildPartitaLayoutCacheKey(line, theme, windowHeight, tuning);
	const cached = cache.get(cacheKey);
	if (cached) return cached;
	const layout = buildSequentialColumns(line, theme, windowHeight, tuning);
	return rememberBounded(cache, cacheKey, layout, PARTITA_LAYOUT_CACHE_LIMIT);
};
//#endregion
//#region src/components/visualizer/partita/PartitaChunk.tsx
var import_jsx_runtime = require_jsx_runtime();
var PartitaChunk = ({ chunkWords, displayWords, config, guideIndex, currentTime, theme, layoutVariants, bodyVariants, baseColor, renderProfile, isChorus, showGuideLines, overlapSpacing, fontSize }) => {
	const [chunkStatus, setChunkStatus] = (0, import_react.useState)("waiting");
	const chunkStartTime = chunkWords[0].startTime;
	const chunkEndTime = getGlowWordActiveEndTime(chunkWords[chunkWords.length - 1], renderProfile);
	useMotionValueEvent(currentTime, "change", (latest) => {
		let newStatus = "waiting";
		if (latest >= chunkStartTime - renderProfile.wordLookahead && latest <= chunkEndTime) newStatus = "active";
		else if (latest > chunkEndTime) newStatus = "passed";
		if (newStatus !== chunkStatus) setChunkStatus(newStatus);
	});
	const activeColor = getActiveColor(displayWords.map((w) => w.text).join(" "), theme);
	const guidePosition = guideIndex % 2 === 0 ? "left" : "right";
	const direction = resolveLyricTextDirection(displayWords.map((w) => w.text).join(" "));
	const wordConfigs = (0, import_react.useMemo)(() => buildPartitaWordConfigs(displayWords, config, theme.animationIntensity), [
		displayWords,
		config,
		theme.animationIntensity
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
		dir: direction,
		...overlapSpacing ? { [OVERLAP_FIT_ROW_ATTRIBUTE]: "" } : null,
		className: "inline-flex origin-center relative whitespace-nowrap items-center justify-center flex-row",
		style: {
			...overlapSpacing ? {
				fontSize,
				marginTop: overlapSpacing.marginTop
			} : null,
			marginBottom: overlapSpacing?.marginBottom ?? config.marginBottom,
			alignSelf: config.alignSelf,
			lineHeight: 1,
			minWidth: "auto",
			minHeight: "auto",
			padding: "0.2rem 0.5rem"
		},
		animate: {
			opacity: chunkStatus === "waiting" ? 0 : 1,
			scale: chunkStatus === "waiting" ? .85 : 1,
			x: chunkStatus === "waiting" ? config.x + (guidePosition === "left" ? -40 : 40) : config.x,
			y: config.y,
			rotate: config.rotate
		},
		transition: chunkStatus === "active" ? {
			type: "spring",
			stiffness: 200,
			damping: 20,
			opacity: { duration: .1 }
		} : {
			duration: .4,
			ease: "easeOut"
		},
		children: [
			showGuideLines && guidePosition === "left" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
				className: "absolute w-px pointer-events-none",
				style: {
					left: "-8px",
					bottom: "-16px",
					height: "32px",
					transformOrigin: "bottom",
					backgroundColor: chunkStatus === "active" ? activeColor : chunkStatus === "passed" ? "rgba(255,255,255,0.22)" : "rgba(255,255,255,0.14)",
					boxShadow: chunkStatus === "active" ? `0 0 10px ${activeColor}45` : "none"
				},
				animate: {
					scaleY: chunkStatus === "waiting" ? 0 : 1,
					opacity: chunkStatus === "waiting" ? 0 : 1
				},
				transition: {
					duration: .4,
					ease: "easeOut"
				},
				"aria-hidden": "true"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
				className: "absolute h-px pointer-events-none",
				style: {
					left: "-16px",
					bottom: "-8px",
					width: "calc(100% + 36px)",
					transformOrigin: "left",
					backgroundColor: chunkStatus === "active" ? activeColor : chunkStatus === "passed" ? "rgba(255,255,255,0.22)" : "rgba(255,255,255,0.14)",
					boxShadow: chunkStatus === "active" ? `0 0 10px ${activeColor}35` : "none"
				},
				animate: {
					scaleX: chunkStatus === "waiting" ? 0 : 1,
					opacity: chunkStatus === "waiting" ? 0 : 1
				},
				transition: {
					duration: .4,
					ease: "easeOut"
				},
				"aria-hidden": "true"
			})] }),
			showGuideLines && guidePosition === "right" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
				className: "absolute w-px pointer-events-none",
				style: {
					right: "-8px",
					bottom: "-16px",
					height: "32px",
					transformOrigin: "bottom",
					backgroundColor: chunkStatus === "active" ? activeColor : chunkStatus === "passed" ? "rgba(255,255,255,0.22)" : "rgba(255,255,255,0.14)",
					boxShadow: chunkStatus === "active" ? `0 0 10px ${activeColor}45` : "none"
				},
				animate: {
					scaleY: chunkStatus === "waiting" ? 0 : 1,
					opacity: chunkStatus === "waiting" ? 0 : 1
				},
				transition: {
					duration: .4,
					ease: "easeOut"
				},
				"aria-hidden": "true"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
				className: "absolute h-px pointer-events-none",
				style: {
					right: "-16px",
					bottom: "-8px",
					width: "calc(100% + 36px)",
					transformOrigin: "right",
					backgroundColor: chunkStatus === "active" ? activeColor : chunkStatus === "passed" ? "rgba(255,255,255,0.22)" : "rgba(255,255,255,0.14)",
					boxShadow: chunkStatus === "active" ? `0 0 10px ${activeColor}35` : "none"
				},
				animate: {
					scaleX: chunkStatus === "waiting" ? 0 : 1,
					opacity: chunkStatus === "waiting" ? 0 : 1
				},
				transition: {
					duration: .4,
					ease: "easeOut"
				},
				"aria-hidden": "true"
			})] }),
			displayWords.map((w, idx) => {
				const wordConfig = wordConfigs[idx];
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GlowWord, {
					word: w,
					config: wordConfig,
					currentTime,
					theme,
					layoutVariants,
					bodyVariants,
					baseColor,
					activeColor: getActiveColor(w.text, theme),
					renderProfile,
					isChorus,
					fontSize,
					layoutStyle: overlapSpacing?.words[idx] ?? PARTITA_WORD_LAYOUT_STYLE
				}, `${w.text}-${idx}`);
			})
		]
	});
};
//#endregion
//#region src/components/visualizer/partita/partitaOverlap.ts
/** The word gap Partita always had (PARTITA_WORD_LAYOUT_STYLE): the least two words ever sit apart. */
var WORD_GAP = "0.8rem";
/** A hair of room past touching, in em. */
var BREATH_EM = .05;
/**
* The 0.8rem word gap in em at its largest, for the row's turn estimate: the main size can come down
* to about 1rem (2.5rem, times the long-line density 0.8, times the fit's floor 0.5).
*/
var WORD_GAP_EM_AT_MOST = .8;
/** PartitaChunk's vertical padding (0.2rem a side), which already parts two rows' word boxes. */
var CHUNK_PADDING_Y = "0.2rem";
var lengthOf = (em, px) => `calc(${em.toFixed(3)}em + ${px.toFixed(1)}px)`;
/** How far a row's words reach above and below their boxes: the em part and the px part, each at its deepest. */
var rowReach = (row) => {
	let topEm = Number.NEGATIVE_INFINITY;
	let bottomEm = Number.NEGATIVE_INFINITY;
	let topPx = Number.NEGATIVE_INFINITY;
	let bottomPx = Number.NEGATIVE_INFINITY;
	let rowWidthEm = 0;
	row.wordConfigs.forEach((wordConfig, index) => {
		const widthEm = row.widthsEm[index] ?? 0;
		const reach = getGlowWordReach(widthEm, 1, wordConfig);
		const overHeight = reach.halfHeight - GLOW_WORD_LINE_HEIGHT / 2;
		topEm = Math.max(topEm, overHeight);
		bottomEm = Math.max(bottomEm, overHeight);
		topPx = Math.max(topPx, -wordConfig.y);
		bottomPx = Math.max(bottomPx, wordConfig.y);
		rowWidthEm += Math.max(widthEm, 2 * reach.halfWidth) + WORD_GAP_EM_AT_MOST;
	});
	const turnEm = rowWidthEm / 2 * Math.abs(Math.sin(row.config.rotate * Math.PI / 180));
	return {
		topEm: topEm + turnEm,
		bottomEm: bottomEm + turnEm,
		topPx,
		bottomPx
	};
};
/**
* The spacing of every chunk of one column, top to bottom. Two neighbouring words are parted by how
* far the two reach toward each other (their offsets included), two neighbouring rows by how far the
* upper reaches down plus how far the lower reaches up; never by less than Partita's own gaps.
*/
var getPartitaOverlapSpacing = (rows) => {
	const reaches = rows.map(rowReach);
	return rows.map((row, rowIndex) => {
		row.rtl;
		const words = row.wordConfigs.map((wordConfig, index) => {
			const next = row.wordConfigs[index + 1];
			if (!next) return { marginInlineEnd: WORD_GAP };
			const gapEm = getGlowWordPairGap({
				width: row.widthsEm[index] ?? 0,
				pose: wordConfig
			}, {
				width: row.widthsEm[index + 1] ?? 0,
				pose: next
			}, 1);
			const gapPx = row.rtl ? next.x - wordConfig.x : wordConfig.x - next.x;
			return { marginInlineEnd: `max(${WORD_GAP}, ${lengthOf(gapEm + BREATH_EM, gapPx)})` };
		});
		const reach = reaches[rowIndex];
		const below = reaches[rowIndex + 1];
		const marginBottom = below ? `max(${row.config.marginBottom}, calc(${lengthOf(reach.bottomEm + below.topEm + BREATH_EM, reach.bottomPx + below.topPx)} - 2 * ${CHUNK_PADDING_Y}))` : `max(${row.config.marginBottom}, calc(${lengthOf(reach.bottomEm, reach.bottomPx)} - ${CHUNK_PADDING_Y}))`;
		return {
			words,
			marginTop: rowIndex === 0 ? `max(0px, calc(${lengthOf(reach.topEm, reach.topPx)} - ${CHUNK_PADDING_Y}))` : void 0,
			marginBottom
		};
	});
};
//#endregion
//#region src/components/visualizer/partita/VisualizerPartita.tsx
/** Words are measured at this size and divided back down to em. */
var OVERLAP_MEASURE_PX = 100;
/** How the shown line leaves when the text is hidden, rather than replaced by the next line. */
var TEXT_HIDDEN_EXIT = {
	opacity: 0,
	transition: {
		duration: .2,
		ease: "easeOut"
	}
};
var VisualizerPartita = (props) => {
	const { currentTime, currentLineIndex, lines, theme, subtitleTheme, audioPower, audioBands, showText = true, partitaTuning = DEFAULT_PARTITA_TUNING, lyricsFontScale = 1, subtitleFontScale = 1, subtitleOverlayOpacity, subtitleOverlayBackground, subtitleUpcomingLyricsBlur, isPlayerChromeHidden = false, hideTranslationSubtitle = false, subtitleOverlayLayout } = props;
	const { t } = useTranslation();
	const [windowHeight, setWindowHeight] = (0, import_react.useState)(800);
	const resolvedPartitaTuning = (0, import_react.useMemo)(() => resolvePartitaTuning(partitaTuning), [partitaTuning]);
	const layoutCacheRef = (0, import_react.useRef)(/* @__PURE__ */ new Map());
	(0, import_react.useEffect)(() => {
		setWindowHeight(window.innerHeight);
		const handleResize = () => setWindowHeight(window.innerHeight);
		window.addEventListener("resize", handleResize);
		return () => window.removeEventListener("resize", handleResize);
	}, []);
	const { activeLine, upcomingLine, recentCompletedLine, nextLines } = useVisualizerRuntime({
		currentTime,
		currentLineIndex,
		lines,
		getLineEndTime: getLineRenderEndTime
	});
	const activeLineRenderProfile = activeLine ? resolveGlowWordRenderProfile(activeLine) : null;
	const activeLineContainerMotion = getGlowWordLineContainerMotion(activeLineRenderProfile);
	const sequentialLayout = (0, import_react.useMemo)(() => {
		if (!activeLine) return EMPTY_PARTITA_LAYOUT;
		return getOrBuildPartitaLayout(layoutCacheRef.current, activeLine, theme, windowHeight, resolvedPartitaTuning);
	}, [
		activeLine,
		theme,
		windowHeight,
		resolvedPartitaTuning
	]);
	const nextLineRef = (0, import_react.useRef)(upcomingLine);
	(0, import_react.useEffect)(() => {
		nextLineRef.current = upcomingLine;
	}, [upcomingLine]);
	useMotionValueEvent(currentTime, "change", (latest) => {
		const nextLine = nextLineRef.current;
		if (!nextLine) return;
		if (!shouldPreheatLine(nextLine, latest, PARTITA_PREHEAT_WINDOW)) return;
		getOrBuildPartitaLayout(layoutCacheRef.current, nextLine, theme, windowHeight, resolvedPartitaTuning);
	});
	const overlapSpacing = (0, import_react.useMemo)(() => {
		if (!resolvedPartitaTuning.avoidOverlap) return null;
		const fontStack = resolveThemeFontStack(theme);
		const fontWeight = resolveThemeFontWeight(theme, 700);
		const spacing = /* @__PURE__ */ new Map();
		sequentialLayout.columns.forEach((column) => {
			getPartitaOverlapSpacing(column.words.map(({ displayWords, config }) => ({
				widthsEm: displayWords.map((w) => measureGlowWordWidth(w.text, OVERLAP_MEASURE_PX, fontStack, fontWeight) / OVERLAP_MEASURE_PX),
				wordConfigs: buildPartitaWordConfigs(displayWords, config, theme.animationIntensity),
				config,
				rtl: resolveLyricTextDirection(displayWords.map((w) => w.text).join(" ")) === "rtl"
			}))).forEach((rowSpacing, index) => {
				spacing.set(column.words[index].config.id, rowSpacing);
			});
		});
		return spacing;
	}, [
		resolvedPartitaTuning.avoidOverlap,
		sequentialLayout,
		theme
	]);
	const lyricAreaRef = (0, import_react.useRef)(null);
	const overlapFit = useOverlapFit(Boolean(resolvedPartitaTuning.avoidOverlap), activeLine?.startTime, lyricAreaRef, [
		sequentialLayout,
		lyricsFontScale,
		windowHeight,
		theme
	]);
	const densityScale = (sequentialLayout.totalGraphemes > 40 ? .8 : 1) * overlapFit;
	const mainFontSize = `clamp(${(2.5 * densityScale * lyricsFontScale).toFixed(3)}rem, ${(5.5 * densityScale * lyricsFontScale).toFixed(3)}vw, ${(4.5 * densityScale * lyricsFontScale).toFixed(3)}rem)`;
	const emptyFontSize = `clamp(${(1.2 * lyricsFontScale).toFixed(3)}rem, ${(2.8 * lyricsFontScale).toFixed(3)}vw, ${(1.9 * lyricsFontScale).toFixed(3)}rem)`;
	const translationFontSize = `clamp(${(1.05 * lyricsFontScale).toFixed(3)}rem, ${(2.2 * lyricsFontScale).toFixed(3)}vw, ${(1.2 * lyricsFontScale).toFixed(3)}rem)`;
	const upcomingFontSize = `clamp(${(.875 * lyricsFontScale).toFixed(3)}rem, ${(1.8 * lyricsFontScale).toFixed(3)}vw, ${(1 * lyricsFontScale).toFixed(3)}rem)`;
	const layoutVariants = buildGlowWordLayoutVariants(theme.animationIntensity);
	const bodyVariants = glowWordBodyVariants;
	const lyricContainerFloat = (0, import_react.useMemo)(() => {
		const { distance, duration } = {
			calm: {
				distance: 10,
				duration: 8.5
			},
			normal: {
				distance: 14,
				duration: 7
			},
			chaotic: {
				distance: 18,
				duration: 5.8
			}
		}[theme.animationIntensity];
		return {
			animate: {
				y: [
					0,
					-distance,
					0,
					distance * .45,
					0
				],
				scale: [
					1,
					1.01,
					1,
					.995,
					1
				]
			},
			transition: {
				duration,
				repeat: Infinity,
				ease: "easeInOut"
			}
		};
	}, [theme.animationIntensity]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(VisualizerShell, {
		theme,
		audioPower,
		audioBands,
		sharedProps: props,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
			ref: lyricAreaRef,
			className: "relative z-10 w-full h-[70vh] flex items-center justify-center p-8 pointer-events-none will-change-transform",
			animate: lyricContainerFloat.animate,
			transition: lyricContainerFloat.transition,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AnimatePresence, {
				mode: "popLayout",
				custom: !showText,
				children: [showText && activeLine && activeLineRenderProfile && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
					initial: activeLineContainerMotion.initial,
					animate: activeLineContainerMotion.animate,
					custom: !showText,
					variants: { leave: (hidden) => hidden ? TEXT_HIDDEN_EXIT : activeLineContainerMotion.exit },
					exit: "leave",
					["data-overlap-fit-line"]: activeLine.startTime,
					className: "flex flex-row-reverse items-stretch justify-center w-full max-w-5xl",
					style: {
						perspective: `${sequentialLayout.lineConfig.perspective}px`,
						gap: sequentialLayout.lineConfig.columnGap,
						minHeight: overlapSpacing ? void 0 : "320px"
					},
					children: sequentialLayout.columns.map((column) => {
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: `relative flex ${overlapSpacing ? "" : "min-h-[24rem] "}min-w-[3.8rem] items-center justify-center px-3`,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "relative z-10 flex flex-col items-center justify-start",
								children: column.words.map(({ chunkWords, displayWords, config, order, rowIndex }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PartitaChunk, {
									chunkWords,
									displayWords,
									config,
									guideIndex: rowIndex,
									currentTime,
									theme,
									layoutVariants,
									bodyVariants,
									baseColor: theme.primaryColor,
									renderProfile: activeLineRenderProfile,
									isChorus: activeLine.isChorus,
									showGuideLines: resolvedPartitaTuning.showGuideLines,
									overlapSpacing: overlapSpacing?.get(config.id),
									fontSize: mainFontSize
								}, `${config.id}`))
							})
						}, column.id);
					})
				}, activeLine.startTime), showText && !activeLine && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
					initial: { opacity: 0 },
					animate: { opacity: 1 },
					exit: { opacity: 0 },
					className: "text-2xl opacity-50 absolute",
					style: {
						color: theme.secondaryColor,
						fontSize: emptyFontSize
					},
					children: t("ui.waitingForMusic")
				}, "empty")]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VisualizerSubtitleOverlay, {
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
		})]
	});
};
//#endregion
export { VisualizerPartita as default };
