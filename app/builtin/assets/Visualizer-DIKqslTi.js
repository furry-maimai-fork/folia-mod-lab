import { r as __toESM } from "./rolldown-runtime-DC62tzP2.js";
import { t as require_react } from "./react-DGJh82ui.js";
import { Mt as require_jsx_runtime, Nt as useTranslation, U as motion, W as AnimatePresence } from "./urlBackground-DWGA5EF_.js";
import { d as DEFAULT_CLASSIC_TUNING } from "./visualizerModes-4mwLQU-i.js";
import { r as getLineRenderEndTime } from "./renderHints-Pal4_3Wz.js";
import { F as resolveThemeFontStack, I as resolveThemeFontWeight, O as resolveWordColor } from "./stage-D88CC_mX.js";
import { a as useVisualizerRuntime } from "./runtime-C_wMBAjk.js";
import { t as VisualizerShell } from "./VisualizerShell-DBnogCr0.js";
import { t as VisualizerSubtitleOverlay } from "./VisualizerSubtitleOverlay-BGgpnwhP.js";
import { t as resolveSubtitleFontSizes } from "./subtitleFontSizes-DrbwP1Zd.js";
import { t as resolveLyricTextDirection } from "./textDirection-Bd7csl2R.js";
import { d as glowWordBodyVariants, g as buildPostLyricLayoutUnits, h as buildDisplayWordsFromLayoutUnits, i as GlowWord, l as measureGlowWordWidth, m as resolveGlowWordRenderProfile, o as getGlowWordOverflow, p as getGlowWordLineContainerMotion, r as useOverlapFit, s as getGlowWordPairGap, u as buildGlowWordLayoutVariants } from "./useOverlapFit-JTlLF4QP.js";
//#region src/components/visualizer/classic/Visualizer.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var clampClassicBreathingFloatMultiplier = (value) => Math.min(2, Math.max(0, value));
var clampClassicWordSpacing = (value) => Math.min(2, Math.max(0, value));
var resolveClassicTuning = (tuning) => ({
	enableWordRotation: tuning?.enableWordRotation ?? DEFAULT_CLASSIC_TUNING.enableWordRotation,
	breathingFloatMultiplier: clampClassicBreathingFloatMultiplier(tuning?.breathingFloatMultiplier ?? DEFAULT_CLASSIC_TUNING.breathingFloatMultiplier),
	useLegacyLayout: tuning?.useLegacyLayout ?? DEFAULT_CLASSIC_TUNING.useLegacyLayout,
	wordSpacing: clampClassicWordSpacing(tuning?.wordSpacing ?? DEFAULT_CLASSIC_TUNING.wordSpacing ?? .7),
	avoidOverlap: tuning?.avoidOverlap ?? DEFAULT_CLASSIC_TUNING.avoidOverlap
});
/** How the shown line leaves when the text is hidden, rather than replaced by the next line. */
var TEXT_HIDDEN_EXIT = {
	opacity: 0,
	transition: {
		duration: .2,
		ease: "easeOut"
	}
};
var Visualizer = (props) => {
	const { currentTime, currentLineIndex, lines, theme, subtitleTheme, audioPower, audioBands, showText = true, lyricsFontScale = 1, subtitleFontScale = 1, subtitleOverlayOpacity, subtitleOverlayBackground, subtitleUpcomingLyricsBlur, isPlayerChromeHidden = false, hideTranslationSubtitle = false, subtitleOverlayLayout, classicTuning } = props;
	const { t } = useTranslation();
	const resolvedClassicTuning = (0, import_react.useMemo)(() => resolveClassicTuning(classicTuning), [classicTuning]);
	const { activeLine, recentCompletedLine, nextLines } = useVisualizerRuntime({
		currentTime,
		currentLineIndex,
		lines,
		getLineEndTime: getLineRenderEndTime
	});
	const activeLineRenderProfile = activeLine ? resolveGlowWordRenderProfile(activeLine) : null;
	const activeWordRenderProfile = activeLineRenderProfile ?? (activeLine ? resolveGlowWordRenderProfile(activeLine) : null);
	const activeLineContainerMotion = getGlowWordLineContainerMotion(activeLineRenderProfile);
	const [viewportWidth, setViewportWidth] = (0, import_react.useState)(() => typeof window === "undefined" ? 1200 : window.innerWidth);
	const [viewportHeight, setViewportHeight] = (0, import_react.useState)(() => typeof window === "undefined" ? 800 : window.innerHeight);
	(0, import_react.useEffect)(() => {
		const handleResize = () => {
			setViewportWidth(window.innerWidth);
			setViewportHeight(window.innerHeight);
		};
		window.addEventListener("resize", handleResize);
		return () => window.removeEventListener("resize", handleResize);
	}, []);
	const displayWords = (0, import_react.useMemo)(() => {
		if (!activeLine) return [];
		if (resolvedClassicTuning.useLegacyLayout) return activeLine.words;
		const layoutUnits = buildPostLyricLayoutUnits(activeLine, {
			semantic: true,
			sticky: true
		});
		return buildDisplayWordsFromLayoutUnits(layoutUnits);
	}, [activeLine, resolvedClassicTuning.useLegacyLayout]);
	const lyricAreaRef = (0, import_react.useRef)(null);
	const lineFontScale = lyricsFontScale * useOverlapFit(Boolean(resolvedClassicTuning.avoidOverlap) && !resolvedClassicTuning.useLegacyLayout, activeLine?.startTime, lyricAreaRef, [
		displayWords,
		lyricsFontScale,
		viewportWidth,
		viewportHeight,
		resolvedClassicTuning,
		theme
	]);
	const mainFontSize = `clamp(${(2.25 * lineFontScale).toFixed(3)}rem, ${(6 * lineFontScale).toFixed(3)}vw, ${(4.5 * lineFontScale).toFixed(3)}rem)`;
	const emptyFontSize = `clamp(${(1.5 * lyricsFontScale).toFixed(3)}rem, ${(3.5 * lyricsFontScale).toFixed(3)}vw, ${(2.25 * lyricsFontScale).toFixed(3)}rem)`;
	const { translationFontSize, upcomingFontSize } = resolveSubtitleFontSizes(lyricsFontScale);
	const { wordConfigs, lineConfig } = (0, import_react.useMemo)(() => {
		if (!activeLine) return {
			wordConfigs: [],
			lineConfig: {
				justifyContent: "center",
				alignItems: "center",
				perspective: 1e3
			}
		};
		const seed = activeLine.startTime;
		const intensity = theme.animationIntensity;
		const isChaotic = intensity === "chaotic";
		const isCalm = intensity === "calm";
		const justifyOptions = isCalm ? ["justify-center"] : [
			"justify-start",
			"justify-center",
			"justify-end",
			"justify-around",
			"justify-between"
		];
		const alignOptions = isCalm ? ["items-center"] : [
			"items-start",
			"items-center",
			"items-end"
		];
		const isInterlude = activeLine.fullText === "......";
		const lineConfig = {
			justifyContent: isInterlude ? "justify-center" : justifyOptions[Math.floor(seed % justifyOptions.length)],
			alignItems: alignOptions[Math.floor(seed * 2 % alignOptions.length)],
			perspective: isChaotic ? 500 + seed % 500 : 1e3
		};
		const fontStack = resolveThemeFontStack(theme);
		const fontWeight = resolveThemeFontWeight(theme, 700);
		const getPixelFontSize = (fontScale, width) => {
			const rem = 16;
			const minPx = 2.25 * fontScale * rem;
			const valPx = 6 * fontScale * width / 100;
			const maxPx = 4.5 * fontScale * rem;
			return Math.max(minPx, Math.min(valPx, maxPx));
		};
		const pxFontSize = getPixelFontSize(lineFontScale, viewportWidth);
		const wordWidths = displayWords.map((w) => measureGlowWordWidth(w.text, pxFontSize, fontStack, fontWeight));
		const baseSpread = isChaotic ? 60 : isCalm ? 0 : 20;
		const baseRotate = isChaotic ? 30 : isCalm ? 0 : 5;
		const rtl = resolveLyricTextDirection(activeLine.fullText) === "rtl";
		const avoidOverlap = Boolean(resolvedClassicTuning.avoidOverlap) && !resolvedClassicTuning.useLegacyLayout;
		let rowReachTop = 0;
		let rowReachBottom = 0;
		const placementOf = (i) => {
			const random = (offset) => {
				const x = Math.sin(seed + i + offset) * 1e4;
				return x - Math.floor(x);
			};
			return {
				width: wordWidths[i] ?? 0,
				pose: {
					scale: isChaotic ? .8 + random(4) * .6 : 1.1 + random(4) * .2,
					rotate: resolvedClassicTuning.enableWordRotation ? (random(3) - .5) * baseRotate * 2 : 0,
					passedRotate: resolvedClassicTuning.enableWordRotation ? (random(8) - .5) * 45 : 0
				},
				offset: {
					x: (random(1) - .5) * baseSpread * 2,
					y: (random(2) - .5) * baseSpread * 2
				}
			};
		};
		const wordConfigs = displayWords.map((w, i) => {
			const wordSeed = seed + i;
			const random = (offset) => {
				const x = Math.sin(wordSeed + offset) * 1e4;
				return x - Math.floor(x);
			};
			if (isInterlude) return {
				id: `${w.text}-${i}-${seed}`,
				x: 0,
				y: (random(2) - .5) * 15,
				rotate: 0,
				scale: 1.5,
				marginRight: "3rem",
				alignSelf: "center",
				passedRotate: 0
			};
			const placement = placementOf(i);
			const wordConfigScale = placement.pose.scale;
			const xVal = placement.offset.x;
			const yVal = placement.offset.y;
			let marginRight = isChaotic ? `${random(5) * 1.5}rem` : "0.8rem";
			if (!resolvedClassicTuning.useLegacyLayout) {
				const w_i = wordWidths[i] ?? 0;
				const s_i = wordConfigScale * 1.4;
				let w_next = 0;
				let s_next = 1;
				let x_next = 0;
				if (i + 1 < displayWords.length) {
					const next = placementOf(i + 1);
					s_next = next.pose.scale * 1.4;
					x_next = next.offset.x;
					w_next = next.width;
				}
				const spacingMultiplier = resolvedClassicTuning.wordSpacing ?? .7;
				const gap = .05 * pxFontSize;
				const halfOverflow_i = w_i * (s_i - 1) / 2;
				const halfOverflow_next = w_next * (s_next - 1) / 2;
				const xOffsetDiff = rtl ? x_next - xVal : xVal - x_next;
				const calculatedMargin = (halfOverflow_i + halfOverflow_next + xOffsetDiff + gap) * spacingMultiplier;
				const minMargin = (isChaotic ? .08 * pxFontSize : .12 * pxFontSize) * spacingMultiplier;
				let finalMargin = Math.max(minMargin, calculatedMargin);
				if (avoidOverlap) {
					if (i + 1 < displayWords.length) {
						const pairGap = getGlowWordPairGap(placement, placementOf(i + 1), pxFontSize, rtl ? "rtl" : "ltr");
						finalMargin = Math.max(finalMargin, pairGap + gap);
					}
					const overflow = getGlowWordOverflow(placement.width, pxFontSize, placement.pose, placement.offset);
					rowReachTop = Math.max(rowReachTop, overflow.top);
					rowReachBottom = Math.max(rowReachBottom, overflow.bottom);
				}
				marginRight = `${finalMargin.toFixed(1)}px`;
			}
			return {
				id: `${w.text}-${i}-${seed}`,
				x: xVal,
				y: yVal,
				rotate: placement.pose.rotate,
				scale: wordConfigScale,
				marginRight,
				alignSelf: isChaotic && random(6) > .7 ? random(7) > .5 ? "flex-start" : "flex-end" : "auto",
				passedRotate: placement.pose.passedRotate
			};
		});
		if (avoidOverlap) {
			lineConfig.rowGap = Math.ceil(rowReachTop + rowReachBottom);
			lineConfig.reachTop = Math.ceil(rowReachTop);
			lineConfig.reachBottom = Math.ceil(rowReachBottom);
		}
		return {
			wordConfigs,
			lineConfig
		};
	}, [
		activeLine,
		displayWords,
		resolvedClassicTuning.enableWordRotation,
		resolvedClassicTuning.useLegacyLayout,
		resolvedClassicTuning.wordSpacing,
		resolvedClassicTuning.avoidOverlap,
		theme,
		lineFontScale,
		viewportWidth
	]);
	const layoutVariants = buildGlowWordLayoutVariants(theme.animationIntensity, resolvedClassicTuning.enableWordRotation);
	const bodyVariants = glowWordBodyVariants;
	const lyricContainerFloat = (0, import_react.useMemo)(() => {
		const multiplier = resolvedClassicTuning.breathingFloatMultiplier;
		if (multiplier <= 0) return null;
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
		const scaledDistance = distance * multiplier;
		return {
			animate: {
				y: [
					0,
					-scaledDistance,
					0,
					scaledDistance * .45,
					0
				],
				scale: [
					1,
					1 + .01 * multiplier,
					1,
					1 - .005 * multiplier,
					1
				]
			},
			transition: {
				duration,
				repeat: Infinity,
				ease: "easeInOut"
			}
		};
	}, [resolvedClassicTuning.breathingFloatMultiplier, theme.animationIntensity]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(VisualizerShell, {
		theme,
		audioPower,
		audioBands,
		sharedProps: props,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
			ref: lyricAreaRef,
			className: "relative z-10 w-full h-[70vh] flex items-center justify-center p-8 pointer-events-none will-change-transform",
			animate: lyricContainerFloat?.animate,
			transition: lyricContainerFloat?.transition,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AnimatePresence, {
				mode: "popLayout",
				custom: !showText,
				children: [showText && activeLine && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
					initial: activeLineContainerMotion.initial,
					animate: activeLineContainerMotion.animate,
					custom: !showText,
					variants: { leave: (hidden) => hidden ? TEXT_HIDDEN_EXIT : activeLineContainerMotion.exit },
					exit: "leave",
					dir: resolveLyricTextDirection(activeLine.fullText),
					className: `flex flex-wrap w-full max-w-6xl content-center ${lineConfig.justifyContent} ${lineConfig.alignItems}`,
					["data-overlap-fit-line"]: activeLine.startTime,
					style: {
						perspective: `${lineConfig.perspective}px`,
						minHeight: lineConfig.rowGap === void 0 ? "300px" : void 0,
						rowGap: lineConfig.rowGap,
						paddingTop: lineConfig.reachTop,
						paddingBottom: lineConfig.reachBottom
					},
					children: displayWords.map((word, idx) => {
						const config = wordConfigs[idx] || {
							id: `fallback-${idx}`,
							x: 0,
							y: 0,
							rotate: 0,
							scale: 1,
							marginRight: "0.5rem",
							alignSelf: "auto",
							passedRotate: 0
						};
						const activeColor = resolveWordColor(word.text, theme.wordColors, theme.accentColor);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GlowWord, {
							word,
							config,
							currentTime,
							theme,
							layoutVariants,
							bodyVariants,
							baseColor: theme.primaryColor,
							activeColor,
							renderProfile: activeWordRenderProfile,
							isChorus: activeLine.isChorus,
							fontSize: mainFontSize,
							layoutStyle: {
								marginInlineEnd: config.marginRight,
								alignSelf: config.alignSelf
							}
						}, `${word.text}-${idx}-${activeLine.startTime}`);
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
export { Visualizer as default };
