const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./createMetaphorRuntime-BEQrbDAk.js","./colorMix-18bH04yK.js","./lyricRenderQuality-DBrYt9RT.js","./beatEffects-C9kXXtqz.js","./visualizerSeedHash-QUinXl6C.js","./graphemeTiming-IA4FA-oV.js","./stage-BQwVm3pe.js","./rolldown-runtime-DC62tzP2.js","./perf-C386DRgs.js","./react-DGJh82ui.js","./react-dom-CXSXGzSp.js","./urlBackground-DWGA5EF_.js","./db-BxgqjJGa.js","./storagePrimitives-BVqCqepy.js","./playerBottomBarLayout-58U7Rkdx.js","./check-DGLiTBjh.js","./createLucideIcon-CIOTlMsf.js","./chevron-down-BCqrOXiB.js","./chevron-right-C3xAZ0-t.js","./info-CLhAkrCE.js","./urlBackground-D9fnbuF4.css","./audio-waveform-swrWTkEK.js","./camera-BoiwZa4p.js","./contrast-DL-xUR5x.js","./disc-3-hfhNK-mo.js","./download-CzDGnfCp.js","./eye-off-Bvp476xw.js","./face-slightly-smiling-VVcq4WW-.js","./frame-BQUj7hzI.js","./ghost-P-JN5gWf.js","./highlighter-BAdSwUuv.js","./image-plus-CKRnHNkP.js","./loader-circle-B8AH6Dma.js","./move-D2wZykwP.js","./orbit-zZEcNOib.js","./plus-BQJWhTJ4.js","./replace-huzx640U.js","./rotate-cw-w8BFIImW.js","./scan-BwfNe3Re.js","./scissors-BHUbIVxj.js","./separator-vertical-CQ3kaPRc.js","./sparkles-DnulpmEL.js","./spline--5ltWkE-.js","./text-align-start-DovdTEbB.js","./trash-BSaaCBVb.js","./upload-DvOqxpkz.js","./wand-sparkles-U0ZwvdVo.js","./x-TrZXFPXm.js","./visualizerModes-4mwLQU-i.js","./appPlaybackHelpers-CpKfgjXr.js","./renderHints-Pal4_3Wz.js","./motionSignals-RTRVfzYW.js","./drumHits-c3jXkrFr.js","./tuningDefinition-WdjLuKm6.js","./estimatedLineTiming-B9rLgWda.js","./layout-XOiwsFxG.js","./rich-inline-D3f8ZuNR.js","./alternateText-DGBAkOyw.js","./subtitleTrackStyle-g20IPkUQ.js","./stage-bublVm5Q.css","./three-Clta95do.js"])))=>i.map(i=>d[i]);
import { r as __toESM } from "./rolldown-runtime-DC62tzP2.js";
import { t as __vitePreload } from "./perf-C386DRgs.js";
import { t as require_react } from "./react-DGJh82ui.js";
import { Mt as require_jsx_runtime, Nt as useTranslation } from "./urlBackground-DWGA5EF_.js";
import { r as getLineRenderEndTime } from "./renderHints-Pal4_3Wz.js";
import { F as resolveThemeFontStack, I as resolveThemeFontWeight } from "./stage-BQwVm3pe.js";
import { a as useVisualizerRuntime } from "./runtime-C_wMBAjk.js";
import { t as VisualizerShell } from "./VisualizerShell-DnxgBb7T.js";
import { t as useLyricRenderQuality } from "./useLyricRenderQuality-BTAps2mZ.js";
import { t as VisualizerSubtitleOverlay } from "./VisualizerSubtitleOverlay-DslAeK0B.js";
import { t as resolveSubtitleFontSizes } from "./subtitleFontSizes-DrbwP1Zd.js";
import { t as useVisualizerPixiHost } from "./pixiRuntimeHost-DTLn0a3H.js";
import { t as useVisualizerSongCommit } from "./songHandover-DcCWhlD9.js";
//#region src/components/visualizer/metaphor/VisualizerMetaphor.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var EMPTY_LINES = [];
var VisualizerMetaphor = (props) => {
	const { metaphorTuning, currentTime, currentLineIndex, lines, theme, audioPower, audioBands, showText = true, lyricsFontScale = 1, staticMode = false, paused = false, isPreviewMode = false, seed = "metaphor", songTitle, isPlayerChromeHidden = false, hideTranslationSubtitle = false, subtitleOverlayLayout, subtitleTheme, subtitleFontScale, subtitleOverlayOpacity, subtitleOverlayBackground, subtitleUpcomingLyricsBlur } = props;
	const seeThrough = !isPreviewMode && (props.background?.transparent ?? false);
	const { t } = useTranslation();
	const hostRef = (0, import_react.useRef)(null);
	const [runtimeFailed, setRuntimeFailed] = (0, import_react.useState)(false);
	const [contextEpoch, setContextEpoch] = (0, import_react.useState)(0);
	const renderQuality = useLyricRenderQuality(metaphorTuning.render);
	const renderScale = isPreviewMode ? 1 : renderQuality.scale;
	const latestRef = (0, import_react.useRef)({
		theme,
		paused,
		showText,
		staticMode,
		metaphorTuning,
		renderScale
	});
	latestRef.current = {
		theme,
		paused,
		showText,
		staticMode,
		metaphorTuning,
		renderScale
	};
	const committedSong = useVisualizerSongCommit({
		seed,
		lines,
		currentTime,
		readyGraceMs: 3e3
	});
	const committedLines = committedSong.isInstrumental ? EMPTY_LINES : committedSong.lines;
	const { activeLine, recentCompletedLine, nextLines } = useVisualizerRuntime({
		currentTime,
		currentLineIndex,
		lines,
		getLineEndTime: getLineRenderEndTime
	});
	const song = (0, import_react.useMemo)(() => ({
		seed: committedSong.seed ?? "metaphor",
		lines: committedLines,
		title: songTitle ?? ""
	}), [
		committedLines,
		committedSong.seed,
		songTitle
	]);
	const runtimeRef = useVisualizerPixiHost({
		hostRef,
		label: "Metaphor",
		rebuildKey: [
			currentTime,
			audioPower,
			seeThrough,
			contextEpoch
		],
		song,
		create: async (host, initialSong, signal) => {
			const { MetaphorRuntime: Runtime } = await __vitePreload(async () => {
				const { MetaphorRuntime: Runtime } = await import("./createMetaphorRuntime-BEQrbDAk.js");
				return { MetaphorRuntime: Runtime };
			}, __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60]), import.meta.url);
			const latest = latestRef.current;
			const runtime = await Runtime.create({
				host,
				song: initialSong,
				theme: latest.theme,
				tuning: latest.metaphorTuning,
				renderScale: latest.renderScale,
				currentTime,
				audioPower,
				paused: latest.paused,
				staticMode: latest.staticMode,
				showText: latest.showText,
				seeThrough,
				onContextLost: () => setContextEpoch((epoch) => epoch + 1),
				signal
			});
			const current = latestRef.current;
			runtime.setTheme(current.theme);
			runtime.setTuning(current.metaphorTuning);
			runtime.setRenderScale(current.renderScale);
			runtime.setShowText(current.showText);
			runtime.setPlayback(current.paused, current.staticMode);
			return runtime;
		},
		swap: (runtime, nextSong) => runtime.swapSong(nextSong),
		destroy: (runtime) => runtime.destroy(),
		onFailedChange: setRuntimeFailed
	});
	(0, import_react.useEffect)(() => {
		runtimeRef.current?.setTheme(theme);
	}, [theme, runtimeRef]);
	(0, import_react.useEffect)(() => {
		runtimeRef.current?.setTuning(metaphorTuning);
	}, [metaphorTuning, runtimeRef]);
	(0, import_react.useEffect)(() => {
		runtimeRef.current?.setRenderScale(renderScale);
	}, [renderScale, runtimeRef]);
	(0, import_react.useEffect)(() => {
		runtimeRef.current?.setShowText(showText);
	}, [showText, runtimeRef]);
	(0, import_react.useEffect)(() => {
		runtimeRef.current?.setPlayback(paused, staticMode);
	}, [
		paused,
		staticMode,
		runtimeRef
	]);
	(0, import_react.useEffect)(() => currentTime.on("change", () => {
		if (paused) runtimeRef.current?.requestFrame();
	}), [
		currentTime,
		paused,
		runtimeRef
	]);
	const subtitleFontSizes = resolveSubtitleFontSizes(lyricsFontScale);
	const fallbackText = currentLineIndex >= 0 && currentLineIndex < lines.length ? lines[currentLineIndex].fullText : "";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(VisualizerShell, {
		theme,
		audioPower,
		audioBands,
		sharedProps: props,
		renderBackground: false,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "pointer-events-none absolute inset-0 z-10 overflow-hidden",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				ref: hostRef,
				className: "absolute inset-0",
				"aria-hidden": "true"
			}), runtimeFailed && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute inset-0 flex items-center justify-center px-10 text-center",
				style: {
					color: theme.primaryColor,
					fontFamily: resolveThemeFontStack(theme),
					fontWeight: resolveThemeFontWeight(theme, 800),
					fontSize: `clamp(2rem, ${5.4 * lyricsFontScale}vw, 5.6rem)`
				},
				children: showText && !committedSong.isInstrumental ? fallbackText || t("ui.waitingForMusic") : null
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VisualizerSubtitleOverlay, {
			showText,
			activeLine,
			recentCompletedLine,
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
export { VisualizerMetaphor as default };
