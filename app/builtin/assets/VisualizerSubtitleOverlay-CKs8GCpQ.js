import { r as __toESM } from "./rolldown-runtime-DC62tzP2.js";
import { t as require_react } from "./react-DGJh82ui.js";
import { Mt as require_jsx_runtime, U as motion, W as AnimatePresence, d as usePlayerChromeSettingsStore } from "./urlBackground-DWGA5EF_.js";
import { u as create } from "./db-BxgqjJGa.js";
import { t as resolvePlayerSubtitleBottomFromPresence } from "./playerBottomBarLayout-58U7Rkdx.js";
import { t as colorWithAlpha } from "./colorMix-18bH04yK.js";
import { l as playerBottomBarLiveOffset } from "./motionSignals-RTRVfzYW.js";
import { t as resolveLyricAlternateText } from "./alternateText-DGBAkOyw.js";
import "./subtitleTrackStyle-g20IPkUQ.js";
import { Gr as useSpring, H as usePreviewBottomBarOffset, I as resolveThemeFontWeight, Kr as useTransform, L as resolveThemeTranslationFontStack, M as getSubtitleOverlayRows, N as subtitleOverlayPreviewsUpcoming, V as useIsPlayerBottomBarHost, j as DEFAULT_SUBTITLE_OVERLAY_LAYOUT } from "./stage-qS4oB2L9.js";
//#region src/hooks/useMediaQuery.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
//#endregion
//#region src/stores/useBottomDockStore.ts
var withKey = (record, id, on) => {
	if (on === id in record) return record;
	if (on) return {
		...record,
		[id]: true
	};
	return Object.fromEntries(Object.entries(record).filter(([key]) => key !== id));
};
var useBottomDockStore = create((set) => ({
	layout: "desktop",
	layoutChangedAt: 0,
	isTracking: false,
	capsule: "none",
	companions: {},
	companionHovered: false,
	openCompanions: {},
	wallLocates: [],
	setLayout: (layout) => set((state) => state.layout === layout ? state : {
		layout,
		layoutChangedAt: typeof performance === "undefined" ? 0 : performance.now()
	}),
	setTracking: (isTracking) => set((state) => state.isTracking === isTracking ? state : { isTracking }),
	setCapsule: (capsule) => set((state) => state.capsule === capsule ? state : { capsule }),
	setCompanion: (id, attached) => set((state) => {
		const companions = withKey(state.companions, id, attached);
		return companions === state.companions ? state : { companions };
	}),
	setCompanionHovered: (companionHovered) => set((state) => state.companionHovered === companionHovered ? state : { companionHovered }),
	setCompanionOpen: (id, open) => set((state) => {
		const openCompanions = withKey(state.openCompanions, id, open);
		return openCompanions === state.openCompanions ? state : { openCompanions };
	}),
	setWallLocate: (owner, action) => set((state) => {
		const index = state.wallLocates.findIndex((entry) => entry.owner === owner);
		if (!action) return index < 0 ? state : { wallLocates: state.wallLocates.filter((entry) => entry.owner !== owner) };
		if (index >= 0) {
			const next = [...state.wallLocates];
			next[index] = {
				owner,
				action
			};
			return { wallLocates: next };
		}
		return { wallLocates: [...state.wallLocates, {
			owner,
			action
		}] };
	})
}));
if (typeof document !== "undefined") {
	const sync = (state) => {
		const root = document.documentElement;
		if (!state.isTracking) {
			root.removeAttribute("data-bottom-layout");
			root.removeAttribute("data-capsule");
			return;
		}
		if (root.getAttribute("data-bottom-layout") !== state.layout) root.setAttribute("data-bottom-layout", state.layout);
		if (root.getAttribute("data-capsule") !== state.capsule) root.setAttribute("data-capsule", state.capsule);
	};
	useBottomDockStore.subscribe(sync);
}
//#endregion
//#region src/hooks/usePlayerBottomBarBottomPx.ts
/** 控制条出现/消失时字幕让位的过渡，沿用它原本挂在 animate.bottom 上的那组参数。 */
var SUBTITLE_PRESENCE_SPRING = {
	stiffness: 280,
	damping: 28
};
/**
* 字幕层的 `bottom`：在基线之上再留出胶囊净空。
*
* 只有播放页那棵树接入底栏布局。VisPlayground 和 Theme Park 预览渲染的是同一个字幕组件，
* 但它们没有底栏，读全局偏移量只会让预览莫名其妙地抬高；它们走
* PlayerBottomBarLayoutContext 的默认值，维持基线 + 净空的固定位置
* （缩放舞台上由 PreviewBottomBarOffsetContext 换算成框里该有的距离）。
*
* 在播放页内，两种位置变化的手感刻意不同：
* - 控制条出现/消失是离散切换，走 spring，保留原来 animate.bottom 的过渡；
* - 跟随基线抬高要跟手，直接读共享信号，不经过 spring，否则会落后于其他组件。
*/
var usePlayerSubtitleBottomPx = (isPlayerChromeHidden) => {
	const isBottomBarHost = useIsPlayerBottomBarHost();
	const previewOffset = usePreviewBottomBarOffset();
	const isControlBarHidden = usePlayerChromeSettingsStore((state) => state.hidePlayerProgressBar);
	const isCompact = useBottomDockStore((state) => state.layout === "compact") && isBottomBarHost;
	const isControlBarAbsent = isPlayerChromeHidden || isBottomBarHost && isControlBarHidden;
	const controlBarPresence = useSpring(isControlBarAbsent ? 0 : 1, SUBTITLE_PRESENCE_SPRING);
	(0, import_react.useEffect)(() => {
		controlBarPresence.set(isControlBarAbsent ? 0 : 1);
	}, [controlBarPresence, isControlBarAbsent]);
	return useTransform([controlBarPresence, playerBottomBarLiveOffset], ([presence, offset]) => resolvePlayerSubtitleBottomFromPresence(isBottomBarHost ? offset : previewOffset, presence, isCompact ? COMPACT_SUBTITLE_GEOMETRY : void 0));
};
var COMPACT_SUBTITLE_GEOMETRY = {
	baseBottomPx: 16,
	clearancePx: 72
};
/**
* 紧凑档里胶囊展开（或出了快捷行）时会盖住字幕那一带，字幕淡出让位，收起再淡回来。
* 只改透明度：字幕层不能用 transform 挪（下面压着 blur 辉光，多一个合成层会变色），也不该逐帧改 bottom。
*/
var usePlayerSubtitleYieldsToDock = () => {
	const isBottomBarHost = useIsPlayerBottomBarHost();
	const yields = useBottomDockStore((state) => state.layout === "compact" && (state.capsule === "expanded" || state.capsule === "quick"));
	return isBottomBarHost && yields;
};
//#endregion
//#region src/components/visualizer/VisualizerSubtitleOverlay.tsx
var import_jsx_runtime = require_jsx_runtime();
var hasReadableText = (text) => !!text && /[\p{L}\p{N}]/u.test(text);
var getUpcomingLyricsClassName = (blur = true) => `truncate max-w-2xl mx-auto transition-all duration-500${blur ? " blur-[1px]" : ""}`;
var resolveVisualizerSubtitleOverlayContent = ({ showText, activeLine, recentCompletedLine, nextLines, hideTranslationSubtitle = false, subtitleOverlayLayout = DEFAULT_SUBTITLE_OVERLAY_LAYOUT }) => {
	if (!showText || hideTranslationSubtitle) return {
		shouldRenderOverlay: false,
		rows: [],
		upcomingLines: []
	};
	const line = activeLine ?? recentCompletedLine;
	const previewLines = nextLines.filter((next) => hasReadableText(next.fullText));
	const rows = [];
	let nextIndex = 0;
	for (const source of line ? getSubtitleOverlayRows(subtitleOverlayLayout) : []) {
		if (source === "next") {
			const next = previewLines[nextIndex];
			nextIndex += 1;
			if (next) rows.push({
				key: `next-${nextIndex}`,
				source,
				text: next.fullText
			});
			continue;
		}
		const text = source === "current" ? line?.fullText.trim() : resolveLyricAlternateText(line, source);
		if (!text || !hasReadableText(text)) continue;
		if (source !== "current" && rows.some((row) => row.source !== "next" && row.text === text)) continue;
		rows.push({
			key: source,
			source,
			text
		});
	}
	if (rows.every((row) => row.source === "next")) rows.length = 0;
	return {
		shouldRenderOverlay: true,
		rows,
		upcomingLines: rows.length === 0 && activeLine && subtitleOverlayPreviewsUpcoming(subtitleOverlayLayout) ? previewLines : []
	};
};
var VisualizerSubtitleOverlay = ({ showText, activeLine, recentCompletedLine, nextLines, theme, subtitleTheme, translationFontSize, upcomingFontSize, subtitleFontScale = 1, opacity = .6, subtitleOverlayOpacity, subtitleOverlayBackground = true, subtitleUpcomingLyricsBlur = true, isPlayerChromeHidden = false, hideTranslationSubtitle = false, subtitleOverlayLayout }) => {
	const subtitleBottomPx = usePlayerSubtitleBottomPx(Boolean(isPlayerChromeHidden));
	const yieldsToDock = usePlayerSubtitleYieldsToDock();
	const { shouldRenderOverlay, rows, upcomingLines } = resolveVisualizerSubtitleOverlayContent({
		showText,
		activeLine,
		recentCompletedLine,
		nextLines,
		hideTranslationSubtitle,
		subtitleOverlayLayout
	});
	const resolvedOpacity = subtitleOverlayOpacity ?? opacity;
	const scaleFontSize = (fontSize, factor = 1) => fontSize.replace(/(-?\d*\.?\d+)(rem|vw|px)/g, (_match, value, unit) => `${(Number(value) * subtitleFontScale * factor).toFixed(3)}${unit}`);
	const contentClassName = subtitleOverlayBackground ? "relative isolate inline-block px-1.5 py-0.5" : "inline-block";
	const subtitleGlowStyle = subtitleOverlayBackground ? {
		background: `radial-gradient(ellipse 115% 130% at center, ${colorWithAlpha(theme.backgroundColor, .96)} 0%, ${colorWithAlpha(theme.backgroundColor, .78)} 62%, transparent 100%)`,
		transform: "translateZ(0)",
		WebkitTransform: "translateZ(0)",
		WebkitBackfaceVisibility: "hidden"
	} : void 0;
	const textShadow = `0 1px 2px ${colorWithAlpha(theme.backgroundColor, .24)}`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: shouldRenderOverlay && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		initial: {
			opacity: 0,
			y: 20
		},
		animate: {
			opacity: yieldsToDock ? 0 : resolvedOpacity,
			y: 0
		},
		exit: {
			opacity: 0,
			y: 20
		},
		transition: {
			opacity: {
				duration: .24,
				ease: "easeOut"
			},
			y: {
				duration: .24,
				ease: "easeOut"
			}
		},
		style: { bottom: subtitleBottomPx },
		className: "absolute left-0 right-0 text-center space-y-2 px-4 z-20 pointer-events-none",
		children: rows.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: contentClassName,
			children: [subtitleOverlayBackground && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"aria-hidden": "true",
				className: "pointer-events-none absolute -inset-x-10 -inset-y-6 z-0 blur-2xl",
				style: subtitleGlowStyle
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				initial: {
					opacity: 0,
					y: 10
				},
				animate: {
					opacity: 1,
					y: 0
				},
				exit: { opacity: 0 },
				className: "relative z-10 max-w-4xl mx-auto",
				children: rows.map((row, index) => {
					const isSecondaryRow = index > 0;
					const isUpcomingRow = row.source === "next";
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						"data-font-debug-target": "visualizer-translation",
						"data-subtitle-track": row.source,
						className: isUpcomingRow ? getUpcomingLyricsClassName(subtitleUpcomingLyricsBlur) : void 0,
						style: {
							color: theme.secondaryColor,
							fontSize: scaleFontSize(translationFontSize, isSecondaryRow ? .88 : 1),
							fontFamily: resolveThemeTranslationFontStack(subtitleTheme ?? theme),
							fontWeight: resolveThemeFontWeight(subtitleTheme ?? theme, isSecondaryRow ? 400 : 500),
							opacity: isSecondaryRow ? .82 : void 0,
							marginTop: isSecondaryRow ? `0.25em` : void 0,
							textShadow
						},
						children: row.text
					}, row.key);
				})
			}, `trans-${activeLine?.startTime || recentCompletedLine?.startTime}`)]
		}) : activeLine && upcomingLines.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: `${contentClassName} space-y-2`,
			children: [subtitleOverlayBackground && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"aria-hidden": "true",
				className: "pointer-events-none absolute -inset-x-10 -inset-y-6 z-0 blur-2xl",
				style: subtitleGlowStyle
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "relative z-10 space-y-2",
				children: upcomingLines.map((line, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: getUpcomingLyricsClassName(subtitleUpcomingLyricsBlur),
					style: {
						color: theme.secondaryColor,
						fontSize: scaleFontSize(upcomingFontSize),
						fontWeight: resolveThemeFontWeight(subtitleTheme ?? theme, 400),
						textShadow
					},
					children: line.fullText
				}, index))
			})]
		}) : null
	}) });
};
//#endregion
export { usePlayerSubtitleBottomPx as n, VisualizerSubtitleOverlay as t };
