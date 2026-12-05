const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/createMachiRuntime-BP3OrPCl.js","assets/urlBackground-DWGA5EF_.js","assets/rolldown-runtime-DC62tzP2.js","assets/react-DGJh82ui.js","assets/react-dom-CXSXGzSp.js","assets/db-BxgqjJGa.js","assets/storagePrimitives-BVqCqepy.js","assets/playerBottomBarLayout-58U7Rkdx.js","assets/check-DGLiTBjh.js","assets/createLucideIcon-CIOTlMsf.js","assets/chevron-down-BCqrOXiB.js","assets/chevron-right-C3xAZ0-t.js","assets/info-CLhAkrCE.js","assets/colorMix-18bH04yK.js","assets/urlBackground-D9fnbuF4.css","assets/renderHints-Pal4_3Wz.js","assets/drumHits-DiJovKUM.js","assets/appPlaybackHelpers-CpKfgjXr.js","assets/lyricRenderQuality-DBrYt9RT.js","assets/beatEffects-C9kXXtqz.js","assets/visualizerSeedHash-QUinXl6C.js","assets/graphemeTiming-IA4FA-oV.js","assets/stage-D88CC_mX.js","assets/perf-CKeMnCHJ.js","assets/audio-waveform-swrWTkEK.js","assets/camera-BoiwZa4p.js","assets/contrast-DL-xUR5x.js","assets/disc-3-hfhNK-mo.js","assets/download-CzDGnfCp.js","assets/eye-off-Bvp476xw.js","assets/face-slightly-smiling-VVcq4WW-.js","assets/frame-BQUj7hzI.js","assets/ghost-P-JN5gWf.js","assets/highlighter-BAdSwUuv.js","assets/image-plus-CKRnHNkP.js","assets/loader-circle-B8AH6Dma.js","assets/move-D2wZykwP.js","assets/orbit-zZEcNOib.js","assets/plus-BQJWhTJ4.js","assets/replace-huzx640U.js","assets/rotate-cw-w8BFIImW.js","assets/scan-BwfNe3Re.js","assets/scissors-BHUbIVxj.js","assets/separator-vertical-CQ3kaPRc.js","assets/sparkles-DnulpmEL.js","assets/spline--5ltWkE-.js","assets/text-align-start-DovdTEbB.js","assets/trash-BSaaCBVb.js","assets/upload-DvOqxpkz.js","assets/wand-sparkles-U0ZwvdVo.js","assets/x-TrZXFPXm.js","assets/visualizerModes-4mwLQU-i.js","assets/motionSignals-RTRVfzYW.js","assets/tuningDefinition-WdjLuKm6.js","assets/estimatedLineTiming-B9rLgWda.js","assets/layout-XOiwsFxG.js","assets/rich-inline-D3f8ZuNR.js","assets/alternateText-DGBAkOyw.js","assets/subtitleTrackStyle-g20IPkUQ.js","assets/stage-bublVm5Q.css","assets/three-Clta95do.js","assets/paragraphStructure-Dh28W-yD.js","assets/lucidePath2d-CSHW41a8.js"])))=>i.map(i=>d[i]);
import { r as __toESM } from "./rolldown-runtime-DC62tzP2.js";
import { t as __vitePreload } from "./perf-CKeMnCHJ.js";
import { t as require_react } from "./react-DGJh82ui.js";
import { M as SettingsKitThemeContext, Mt as require_jsx_runtime, N as settingsTokens, Nt as useTranslation, S as Button, U as motion, _ as Segmented, h as Slider, o as percent, p as Toggle, s as times, y as Tabs } from "./urlBackground-DWGA5EF_.js";
import { t as RotateCcw } from "./rotate-ccw-TjzB993q.js";
import { t as X } from "./x-TrZXFPXm.js";
import { r as getLineRenderEndTime } from "./renderHints-Pal4_3Wz.js";
import { $t as closeMachiCameraBar, B as useAppViewStore, Bt as MACHI_FOCUS_LABEL_KEYS, F as resolveThemeFontStack, Gt as signedReadout, Ht as apertureReadout, I as resolveThemeFontWeight, Jt as MACHI_CAMERA_MODES, Kt as DEFAULT_MACHI_TUNING, Pt as pinMachiQualityForExport, Q as loadLucideIcons, Qt as MACHI_VIEW_LIMITS, Rt as MACHI_APERTURE_TRACK_MAX, Ut as machiApertureFromTrack, Vt as MACHI_VIEW_SLIDERS, Wt as machiApertureToTrack, Xt as MACHI_FOCUS_MODES, Yt as MACHI_DOF_LIMITS, Zt as MACHI_MOTION_SPEED_LIMITS, en as isMachiCameraBarOpen, qt as DEFAULT_MACHI_VIEW, tn as subscribeMachiCameraBar, zt as MACHI_CAMERA_LABEL_KEYS } from "./stage-D88CC_mX.js";
import { a as useVisualizerRuntime } from "./runtime-C_wMBAjk.js";
import { t as VisualizerShell } from "./VisualizerShell-DBnogCr0.js";
import { n as useLyricRenderQualityPin, t as useGlobalLyricRenderQuality } from "./lyricRenderQualityPin-DwCJbugA.js";
import { n as usePlayerSubtitleBottomPx, t as VisualizerSubtitleOverlay } from "./VisualizerSubtitleOverlay-BGgpnwhP.js";
import { t as resolveSubtitleFontSizes } from "./subtitleFontSizes-DrbwP1Zd.js";
import { t as useVisualizerPixiHost } from "./pixiRuntimeHost-HPzBQVio.js";
import { t as useVisualizerSongCommit } from "./songHandover-DcCWhlD9.js";
//#region src/components/visualizer/machi/MachiCameraBar.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var TABS = [
	{
		id: "view",
		labelKey: "options.machiCameraBarView"
	},
	{
		id: "lens",
		labelKey: "options.machiCameraBarLens"
	},
	{
		id: "motion",
		labelKey: "options.machiCameraBarMotion"
	}
];
/** 上次停在哪一页：收起再打开还在那一页。 */
var lastTab = "view";
/** 一格：上面一行是名字和读数，下面是滑块（名字包着整格，滑块读得出自己叫什么）。 */
var BarSlider = ({ label, ...slider }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
	className: "flex min-w-0 flex-wrap items-center gap-x-2",
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: `text-[12px] text-[color:var(--st-t2)]${slider.disabled ? " opacity-40" : ""}`,
		children: label
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
		stacked: true,
		...slider
	})]
});
/** 一格里放的是一组选择（或开关）：名字在上，控件在下。 */
var BarChoice = ({ label, labelId, children }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
	className: "flex min-w-0 flex-col gap-1.5",
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		id: labelId,
		className: "text-[12px] text-[color:var(--st-t2)]",
		children: label
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-8 items-center",
		children
	})]
});
/** 取景框：四角、三分线、画面中心的准星。 */
var Viewfinder = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
	"aria-hidden": true,
	className: "pointer-events-none absolute inset-0",
	children: [
		[
			["left-6 top-6", "border-l-2 border-t-2"],
			["right-6 top-6", "border-r-2 border-t-2"],
			["bottom-6 left-6", "border-b-2 border-l-2"],
			["bottom-6 right-6", "border-b-2 border-r-2"]
		].map(([place, sides]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `absolute h-7 w-7 border-white/70 ${place} ${sides}` }, place)),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute inset-y-0 left-1/3 w-px bg-white/15" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute inset-y-0 left-2/3 w-px bg-white/15" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute inset-x-0 top-1/3 h-px bg-white/15" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute inset-x-0 top-2/3 h-px bg-white/15" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute left-1/2 top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/60" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute left-1/2 top-1/2 h-px w-3 -translate-x-1/2 -translate-y-1/2 bg-white/80" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute left-1/2 top-1/2 h-3 w-px -translate-x-1/2 -translate-y-1/2 bg-white/80" })
	]
});
var MachiCameraBar = ({ tuning, scene, theme, t, isPlayerChromeHidden, onPreview, onCommit, onTuningChange, onClose }) => {
	const [tab, setTab] = (0, import_react.useState)(lastTab);
	const motionLabelId = (0, import_react.useId)();
	const bottom = usePlayerSubtitleBottomPx(isPlayerChromeHidden);
	const view = tuning.camera === "custom" ? tuning.views[scene] : DEFAULT_MACHI_VIEW;
	const setView = (next) => onPreview({
		camera: "custom",
		views: {
			...tuning.views,
			[scene]: next
		}
	});
	(0, import_react.useEffect)(() => {
		window.addEventListener("pointerup", onCommit);
		return () => window.removeEventListener("pointerup", onCommit);
	}, [onCommit]);
	const selectTab = (id) => {
		const next = id;
		lastTab = next;
		setTab(next);
	};
	const reset = () => {
		if (tab === "view") onTuningChange({
			camera: "default",
			views: {
				...tuning.views,
				[scene]: DEFAULT_MACHI_VIEW
			}
		});
		else if (tab === "lens") {
			const { aperture, dof, dofRange, tiltShift, focus, focusOffset } = DEFAULT_MACHI_TUNING;
			onTuningChange({
				aperture,
				dof,
				dofRange,
				tiltShift,
				focus,
				focusOffset
			});
		} else onTuningChange({
			motion: DEFAULT_MACHI_TUNING.motion,
			motionSpeed: DEFAULT_MACHI_TUNING.motionSpeed
		});
	};
	const dofOff = tuning.dof === 0;
	const tokens = {
		...settingsTokens(false, theme),
		"--text-primary": "#f4f4f5"
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "pointer-events-none absolute inset-0 z-30",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Viewfinder, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
			className: "absolute inset-x-0 flex justify-center px-4",
			style: { bottom },
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsKitThemeContext.Provider, {
				value: {
					isDaylight: false,
					theme
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					role: "region",
					"aria-label": t("options.machiCameraBar"),
					style: tokens,
					className: "pointer-events-auto w-full max-w-[920px] rounded-2xl border border-white/10 bg-[rgba(18,18,20,0.74)] text-[13px] text-[color:var(--st-t1)] shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl",
					onKeyDown: (event) => {
						if (event.key === " " || event.key === "Enter") event.stopPropagation();
						if (event.key !== "Escape") return;
						event.stopPropagation();
						onClose();
					},
					onKeyUp: onCommit,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tabs, {
						tabs: TABS.map((item) => ({
							id: item.id,
							label: t(item.labelKey)
						})),
						activeId: tab,
						onSelect: selectTab,
						label: t("options.machiCameraBar"),
						className: "px-3",
						action: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1 pr-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "quiet",
								icon: RotateCcw,
								onClick: reset,
								children: t("options.machiCameraBarReset")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "quiet",
								icon: X,
								tip: t("options.machiCameraBarClose"),
								onClick: onClose
							})]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] items-end gap-x-6 gap-y-2 px-5 pb-4 pt-3",
						children: [
							tab === "view" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BarChoice, {
								label: t("options.machiCameraMode"),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Segmented, {
									value: tuning.camera,
									options: MACHI_CAMERA_MODES.map((mode) => ({
										value: mode,
										label: t(MACHI_CAMERA_LABEL_KEYS[mode])
									})),
									onChange: (camera) => onTuningChange({ camera })
								})
							}), MACHI_VIEW_SLIDERS.map((slider) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BarSlider, {
								label: t(slider.labelKey),
								value: view[slider.key],
								min: MACHI_VIEW_LIMITS[slider.key].min,
								max: MACHI_VIEW_LIMITS[slider.key].max,
								step: slider.step,
								format: slider.format,
								onChange: (value) => setView({
									...view,
									[slider.key]: value
								})
							}, slider.key))] }),
							tab === "lens" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BarSlider, {
									label: t("options.machiAperture"),
									value: machiApertureToTrack(tuning.aperture),
									min: 0,
									max: MACHI_APERTURE_TRACK_MAX,
									step: 1,
									format: (index) => apertureReadout(machiApertureFromTrack(index)),
									disabled: dofOff,
									onChange: (index) => onPreview({ aperture: machiApertureFromTrack(index) })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BarChoice, {
									label: t("options.machiFocus"),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Segmented, {
										value: tuning.focus,
										options: MACHI_FOCUS_MODES.map((focus) => ({
											value: focus,
											label: t(MACHI_FOCUS_LABEL_KEYS[focus])
										})),
										onChange: (focus) => onTuningChange({ focus })
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BarSlider, {
									label: t("options.machiFocusOffset"),
									value: tuning.focusOffset,
									min: MACHI_DOF_LIMITS.focusOffset.min,
									max: MACHI_DOF_LIMITS.focusOffset.max,
									step: .1,
									format: signedReadout(" m", 1),
									disabled: tuning.focus !== "manual",
									onChange: (focusOffset) => onPreview({ focusOffset })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BarSlider, {
									label: t("options.machiDofRange"),
									value: tuning.dofRange,
									min: MACHI_DOF_LIMITS.dofRange.min,
									max: MACHI_DOF_LIMITS.dofRange.max,
									step: .05,
									format: times,
									disabled: dofOff,
									onChange: (dofRange) => onPreview({ dofRange })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BarSlider, {
									label: t("options.machiDof"),
									value: tuning.dof,
									min: MACHI_DOF_LIMITS.dof.min,
									max: MACHI_DOF_LIMITS.dof.max,
									step: .05,
									format: percent,
									onChange: (dof) => onPreview({ dof })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BarSlider, {
									label: t("options.machiTiltShift"),
									value: tuning.tiltShift,
									min: MACHI_DOF_LIMITS.tiltShift.min,
									max: MACHI_DOF_LIMITS.tiltShift.max,
									step: .05,
									format: percent,
									onChange: (tiltShift) => onPreview({ tiltShift })
								})
							] }),
							tab === "motion" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BarChoice, {
								label: t("options.machiCameraMotion"),
								labelId: motionLabelId,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
									checked: tuning.motion,
									labelledBy: motionLabelId,
									onChange: (motion) => onTuningChange({ motion })
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BarSlider, {
								label: t("options.machiCameraMotionSpeed"),
								value: tuning.motionSpeed,
								min: MACHI_MOTION_SPEED_LIMITS.min,
								max: MACHI_MOTION_SPEED_LIMITS.max,
								step: .05,
								format: times,
								disabled: !tuning.motion,
								onChange: (motionSpeed) => onPreview({ motionSpeed })
							})] })
						]
					})]
				})
			})
		})]
	});
};
//#endregion
//#region src/components/visualizer/machi/VisualizerMachi.tsx
var EMPTY_LINES = [];
/** 主题没有图标时招牌上用的兜底图标。 */
var MACHI_FALLBACK_ICONS = [
	"Store",
	"Umbrella",
	"CloudRain",
	"Moon"
];
/** 招牌同步画图标：建运行时与换歌 / 换主题前先把主题图标和兜底图标加载好。 */
var loadMachiIcons = (theme) => loadLucideIcons([...theme.lyricsIcons ?? [], ...MACHI_FALLBACK_ICONS]);
var VisualizerMachi = (props) => {
	const { machiTuning, currentTime, currentLineIndex, lines, theme, audioPower, audioBands, showText = true, lyricsFontScale = 1, staticMode = false, paused = false, isPreviewMode = false, seed = "machi", songTitle, songArtist, songAlbum, isPlayerChromeHidden = false, hideTranslationSubtitle = false, subtitleOverlayLayout, subtitleTheme, subtitleFontScale, subtitleOverlayOpacity, subtitleOverlayBackground, subtitleUpcomingLyricsBlur, onVisualizerTuningChange } = props;
	const transparent = !isPreviewMode && (props.background?.transparent ?? false);
	const { t } = useTranslation();
	const hostRef = (0, import_react.useRef)(null);
	const [runtimeFailed, setRuntimeFailed] = (0, import_react.useState)(false);
	const renderQuality = useGlobalLyricRenderQuality();
	const renderPinned = useLyricRenderQualityPin() !== null;
	const [contextEpoch, setContextEpoch] = (0, import_react.useState)(0);
	const cameraBarAvailable = useAppViewStore((state) => state.view === "player") && !isPreviewMode && Boolean(onVisualizerTuningChange);
	const cameraBarOpen = (0, import_react.useSyncExternalStore)(subscribeMachiCameraBar, isMachiCameraBarOpen, isMachiCameraBarOpen) && cameraBarAvailable;
	const [shownScene, setShownScene] = (0, import_react.useState)(null);
	const barDraftRef = (0, import_react.useRef)(null);
	const [barDraft, setBarDraft] = (0, import_react.useState)(null);
	const shownTuning = (0, import_react.useMemo)(() => {
		const tuning = barDraft ? {
			...machiTuning,
			...barDraft
		} : machiTuning;
		if (!renderPinned) return tuning;
		const quality = pinMachiQualityForExport(tuning.quality);
		return quality === tuning.quality ? tuning : {
			...tuning,
			quality
		};
	}, [
		machiTuning,
		barDraft,
		renderPinned
	]);
	const latestRef = (0, import_react.useRef)({
		theme,
		paused,
		showText,
		staticMode,
		machiTuning,
		shownTuning,
		renderQuality,
		onVisualizerTuningChange
	});
	latestRef.current = {
		theme,
		paused,
		showText,
		staticMode,
		machiTuning,
		shownTuning,
		renderQuality,
		onVisualizerTuningChange
	};
	const previewFromBar = (0, import_react.useCallback)((patch) => {
		barDraftRef.current = {
			...barDraftRef.current,
			...patch
		};
		setBarDraft(barDraftRef.current);
	}, []);
	const commitFromBar = (0, import_react.useCallback)((patch) => {
		const draft = {
			...barDraftRef.current,
			...patch
		};
		barDraftRef.current = null;
		setBarDraft(null);
		if (Object.keys(draft).length > 0) latestRef.current.onVisualizerTuningChange?.(draft);
	}, []);
	const flushBar = (0, import_react.useCallback)(() => commitFromBar(), [commitFromBar]);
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
	const songContext = (0, import_react.useMemo)(() => ({
		seed: committedSong.seed ?? "machi",
		lines: committedLines,
		isInstrumental: committedSong.isInstrumental,
		title: songTitle ?? "",
		artist: songArtist ?? "",
		album: songAlbum ?? ""
	}), [
		committedLines,
		committedSong.isInstrumental,
		committedSong.seed,
		songAlbum,
		songArtist,
		songTitle
	]);
	const runtimeRef = useVisualizerPixiHost({
		hostRef,
		label: "Machi",
		rebuildKey: [
			currentTime,
			audioPower,
			audioBands,
			isPreviewMode,
			transparent,
			contextEpoch
		],
		song: songContext,
		create: async (host, song, signal) => {
			const [{ MachiRuntime: Runtime }] = await Promise.all([__vitePreload(() => import("./createMachiRuntime-BP3OrPCl.js"), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62])), loadMachiIcons(latestRef.current.theme)]);
			const latest = latestRef.current;
			const runtime = await Runtime.create({
				host,
				song,
				theme: latest.theme,
				tuning: latest.shownTuning,
				renderQuality: latest.renderQuality,
				currentTime,
				audioPower,
				audioBands,
				paused: latest.paused,
				staticMode: latest.staticMode,
				showText: latest.showText,
				previewMode: isPreviewMode,
				transparent,
				onViewChange: (view, scene) => {
					const latest = latestRef.current;
					latest.onVisualizerTuningChange?.({
						camera: "custom",
						views: {
							...latest.machiTuning.views,
							[scene]: view
						}
					});
				},
				onSceneShown: setShownScene,
				fallbackIcons: MACHI_FALLBACK_ICONS,
				onContextLost: () => setContextEpoch((epoch) => epoch + 1),
				signal
			});
			const current = latestRef.current;
			runtime.setTheme(current.theme);
			runtime.setTuning(current.shownTuning);
			runtime.setRenderQuality(current.renderQuality);
			runtime.setShowText(current.showText);
			runtime.setStaticMode(current.staticMode);
			runtime.setPaused(current.paused);
			return runtime;
		},
		swap: async (runtime, song) => {
			await loadMachiIcons(latestRef.current.theme);
			runtime.swapSong(song);
		},
		destroy: (runtime) => runtime.destroy(),
		onFailedChange: setRuntimeFailed
	});
	(0, import_react.useEffect)(() => {
		let cancelled = false;
		loadMachiIcons(theme).then(() => {
			if (!cancelled) runtimeRef.current?.setTheme(theme);
		});
		return () => {
			cancelled = true;
		};
	}, [theme, runtimeRef]);
	(0, import_react.useEffect)(() => {
		runtimeRef.current?.setTuning(shownTuning);
	}, [shownTuning, runtimeRef]);
	(0, import_react.useEffect)(() => {
		runtimeRef.current?.setRenderQuality(renderQuality);
	}, [renderQuality, runtimeRef]);
	(0, import_react.useEffect)(() => {
		runtimeRef.current?.setShowText(showText);
	}, [showText, runtimeRef]);
	(0, import_react.useEffect)(() => {
		runtimeRef.current?.setStaticMode(staticMode);
	}, [staticMode, runtimeRef]);
	(0, import_react.useEffect)(() => {
		runtimeRef.current?.setPaused(paused);
	}, [paused, runtimeRef]);
	(0, import_react.useEffect)(() => {
		if (!cameraBarAvailable) return void 0;
		return () => closeMachiCameraBar();
	}, [cameraBarAvailable]);
	(0, import_react.useEffect)(() => {
		if (!cameraBarOpen) commitFromBar();
	}, [cameraBarOpen, commitFromBar]);
	(0, import_react.useEffect)(() => currentTime.on("change", () => {
		if (paused || staticMode) runtimeRef.current?.renderOnce();
	}), [
		currentTime,
		paused,
		staticMode,
		runtimeRef
	]);
	const fallbackFontFamily = resolveThemeFontStack(theme);
	const fallbackFontWeight = resolveThemeFontWeight(theme, 700);
	const subtitleFontSizes = resolveSubtitleFontSizes(lyricsFontScale);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(VisualizerShell, {
		theme,
		audioPower,
		audioBands,
		sharedProps: props,
		renderBackground: false,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "absolute inset-0 z-10 overflow-hidden",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					ref: hostRef,
					className: `absolute inset-0 z-10 ${isPreviewMode ? "pointer-events-none" : ""}`,
					"aria-hidden": "true"
				}), runtimeFailed && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "pointer-events-none absolute inset-0 flex items-center justify-center px-10 text-center",
					style: {
						color: theme.primaryColor,
						fontFamily: fallbackFontFamily,
						fontWeight: fallbackFontWeight,
						fontSize: `clamp(2rem, ${5.4 * lyricsFontScale}vw, 5.6rem)`
					},
					children: showText && !committedSong.isInstrumental ? activeLine?.fullText || t("ui.waitingForMusic") : null
				})]
			}),
			cameraBarOpen && shownScene && onVisualizerTuningChange && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MachiCameraBar, {
				tuning: shownTuning,
				scene: shownScene,
				theme,
				t,
				isPlayerChromeHidden,
				onPreview: previewFromBar,
				onCommit: flushBar,
				onTuningChange: commitFromBar,
				onClose: closeMachiCameraBar
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VisualizerSubtitleOverlay, {
				showText: showText && !cameraBarOpen,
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
			})
		]
	});
};
//#endregion
export { MACHI_FALLBACK_ICONS, VisualizerMachi as default };
