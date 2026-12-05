import { r as __toESM } from "./rolldown-runtime-DC62tzP2.js";
import { t as require_react } from "./react-DGJh82ui.js";
import { Mt as require_jsx_runtime, Nt as useTranslation, U as motion, d as usePlayerChromeSettingsStore } from "./urlBackground-DWGA5EF_.js";
import { h as isMainAppSurface } from "./db-BxgqjJGa.js";
import { t as ChevronLeft } from "./chevron-left-tcykuAbr.js";
import { F as resolveThemeFontStack, I as resolveThemeFontWeight, Qn as usePlayerOverlayReservation, V as useIsPlayerBottomBarHost, i as FoliumStageLayerSlot, ir as useNativeTrafficLights, n as VisualizerBackdropContext, r as VisualizerBackdropLayers } from "./stage-f8PooAmZ.js";
//#region src/hooks/useWindowButtonsAtTopLeft.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var useWindowButtonsAtTopLeft = () => {
	const side = usePlayerChromeSettingsStore((state) => state.titlebarSide);
	const nativeTrafficLights = useNativeTrafficLights();
	return typeof window !== "undefined" && Boolean(window.electron) && (side === "left" || nativeTrafficLights);
};
//#endregion
//#region src/components/visualizer/usePlayerChrome.tsx
var import_jsx_runtime = require_jsx_runtime();
var PLAYER_CHROME_HOTSPOT_SIZE = 120;
var PLAYER_PANEL_HOTSPOT_WIDTH = 240;
var PLAYER_PANEL_HOTSPOT_HEIGHT = 200;
var TOUCH_GUIDE_DISPLAY_MS = 1400;
var backRevealArea = (bounds) => ({
	left: bounds.left,
	top: bounds.top,
	width: PLAYER_CHROME_HOTSPOT_SIZE,
	height: PLAYER_CHROME_HOTSPOT_SIZE
});
var panelRevealArea = (bounds) => ({
	left: bounds.left + bounds.width - PLAYER_PANEL_HOTSPOT_WIDTH,
	top: bounds.top + bounds.height - PLAYER_PANEL_HOTSPOT_HEIGHT,
	width: PLAYER_PANEL_HOTSPOT_WIDTH,
	height: PLAYER_PANEL_HOTSPOT_HEIGHT
});
var isNearPlayerPanelHotspot = (clientX, clientY) => typeof window !== "undefined" && clientX >= window.innerWidth - PLAYER_PANEL_HOTSPOT_WIDTH && clientY >= window.innerHeight - PLAYER_PANEL_HOTSPOT_HEIGHT;
/**
* The chrome for a box that covers the player page: the handlers its box's pointer goes to, and the
* back button to put in it (null without a back action). `enabled` false draws and reserves nothing.
*/
var usePlayerChrome = (props, enabled = true) => {
	const { t } = useTranslation();
	const lowerBackButton = useWindowButtonsAtTopLeft();
	const [showBackButton, setShowBackButton] = (0, import_react.useState)(false);
	const backVisibilityRef = (0, import_react.useRef)(false);
	const isPlayerPage = useIsPlayerBottomBarHost();
	const playerPanelGuideHotspotRef = (0, import_react.useRef)(false);
	const touchGuideHideTimeoutRef = (0, import_react.useRef)(null);
	const onBack = enabled ? props?.onBack : void 0;
	const isPanelOpen = props?.isPanelOpen ?? false;
	const onPlayerPanelGuideHotspotChange = enabled ? props?.onPlayerPanelGuideHotspotChange : void 0;
	const isBackButtonVisible = props?.alwaysShowBackButton || showBackButton;
	const publishLayout = enabled && isPlayerPage && !props?.isPreviewMode && isMainAppSurface;
	usePlayerOverlayReservation("back-reveal", "navigation", backRevealArea, publishLayout && Boolean(onBack));
	usePlayerOverlayReservation("panel-reveal", "panel", panelRevealArea, publishLayout && !isPanelOpen);
	const updateBackVisibility = (0, import_react.useCallback)((visible) => {
		if (backVisibilityRef.current === visible) return;
		backVisibilityRef.current = visible;
		setShowBackButton(visible);
	}, []);
	const updatePlayerPanelGuideHotspot = (isActive) => {
		if (playerPanelGuideHotspotRef.current === isActive) return;
		playerPanelGuideHotspotRef.current = isActive;
		onPlayerPanelGuideHotspotChange?.(isActive);
	};
	const clearTouchGuideHideTimeout = () => {
		if (touchGuideHideTimeoutRef.current === null) return;
		window.clearTimeout(touchGuideHideTimeoutRef.current);
		touchGuideHideTimeoutRef.current = null;
	};
	const showTouchPanelGuide = () => {
		clearTouchGuideHideTimeout();
		updatePlayerPanelGuideHotspot(true);
		touchGuideHideTimeoutRef.current = window.setTimeout(() => {
			touchGuideHideTimeoutRef.current = null;
			updatePlayerPanelGuideHotspot(false);
		}, TOUCH_GUIDE_DISPLAY_MS);
	};
	(0, import_react.useEffect)(() => () => {
		clearTouchGuideHideTimeout();
		if (playerPanelGuideHotspotRef.current) {
			playerPanelGuideHotspotRef.current = false;
			onPlayerPanelGuideHotspotChange?.(false);
		}
	}, [onPlayerPanelGuideHotspotChange]);
	return {
		pointer: {
			move: (event) => {
				updateBackVisibility(event.clientX <= PLAYER_CHROME_HOTSPOT_SIZE && event.clientY <= PLAYER_CHROME_HOTSPOT_SIZE);
				updatePlayerPanelGuideHotspot(!isPanelOpen && isNearPlayerPanelHotspot(event.clientX, event.clientY));
			},
			leave: () => {
				updateBackVisibility(false);
				updatePlayerPanelGuideHotspot(false);
			},
			down: (event) => {
				if (isPanelOpen || event.pointerType !== "touch" || !isNearPlayerPanelHotspot(event.clientX, event.clientY)) return;
				showTouchPanelGuide();
			},
			cancel: () => {
				clearTouchGuideHideTimeout();
				updatePlayerPanelGuideHotspot(false);
			}
		},
		backButton: onBack ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.button, {
			type: "button",
			"aria-label": t("ui.backToHome"),
			initial: false,
			animate: {
				opacity: isBackButtonVisible ? 1 : 0,
				scale: isBackButtonVisible ? 1 : .92,
				x: isBackButtonVisible ? 0 : -6
			},
			transition: {
				duration: .2,
				ease: "easeOut"
			},
			onClick: (event) => {
				event.stopPropagation();
				onBack();
			},
			className: `absolute ${lowerBackButton ? "top-12" : "top-6"} left-6 z-30 h-10 w-10 rounded-full flex items-center justify-center transition-colors backdrop-blur-md bg-black/20 hover:bg-white/10 text-white/60 pointer-events-auto`,
			style: { pointerEvents: isBackButtonVisible ? "auto" : "none" },
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { size: 20 })
		}) : null
	};
};
//#endregion
//#region src/components/visualizer/VisualizerShell.tsx
var VisualizerShell = (0, import_react.forwardRef)(({ theme, audioPower, audioBands, sharedProps, visualizerOpacity = 1, renderBackground = true, children, className = "" }, ref) => {
	const backdrop = (0, import_react.useContext)(VisualizerBackdropContext);
	const isInBackdrop = backdrop !== null;
	const pointerArea = backdrop?.pointerArea ?? null;
	const resolvedIsDaylight = sharedProps?.isDaylight ?? false;
	const resolvedVisualizerOpacity = sharedProps?.visualizerOpacity ?? visualizerOpacity;
	const resolvedStaticMode = sharedProps?.staticMode ?? false;
	const resolvedPaused = sharedProps?.paused ?? false;
	const showStageLayers = !isInBackdrop && !sharedProps?.isPreviewMode && !resolvedStaticMode;
	const { pointer, backButton } = usePlayerChrome(sharedProps);
	const pointerRef = (0, import_react.useRef)(pointer);
	(0, import_react.useLayoutEffect)(() => {
		pointerRef.current = pointer;
	});
	(0, import_react.useEffect)(() => {
		if (!pointerArea) return void 0;
		const move = (event) => pointerRef.current.move(event);
		const leave = () => pointerRef.current.leave();
		const down = (event) => pointerRef.current.down(event);
		const cancel = () => pointerRef.current.cancel();
		pointerArea.addEventListener("mousemove", move, true);
		pointerArea.addEventListener("mouseleave", leave);
		pointerArea.addEventListener("pointerdown", down);
		pointerArea.addEventListener("pointercancel", cancel);
		return () => {
			pointerArea.removeEventListener("mousemove", move, true);
			pointerArea.removeEventListener("mouseleave", leave);
			pointerArea.removeEventListener("pointerdown", down);
			pointerArea.removeEventListener("pointercancel", cancel);
			cancel();
		};
	}, [pointerArea]);
	const fontClassName = theme.fontStyle === "mono" ? "font-mono" : theme.fontStyle === "serif" ? "font-serif" : "font-sans";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		ref,
		className: `w-full h-full flex flex-col items-center justify-center overflow-hidden relative ${fontClassName} transition-colors duration-1000 ${className}`.trim(),
		style: {
			backgroundColor: "transparent",
			fontFamily: resolveThemeFontStack(theme),
			fontWeight: resolveThemeFontWeight(theme, 400),
			opacity: isInBackdrop ? void 0 : resolvedVisualizerOpacity,
			pointerEvents: isInBackdrop ? "none" : void 0
		},
		onMouseMoveCapture: isInBackdrop ? void 0 : pointer.move,
		onMouseLeave: isInBackdrop ? void 0 : pointer.leave,
		onPointerDown: isInBackdrop ? void 0 : pointer.down,
		onPointerCancel: isInBackdrop ? void 0 : pointer.cancel,
		children: [
			backButton,
			!isInBackdrop && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VisualizerBackdropLayers, {
				theme,
				audioPower,
				audioBands,
				sharedProps,
				renderBackground
			}),
			showStageLayers && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FoliumStageLayerSlot, {
				slot: "player.stage.back",
				theme,
				isDaylight: resolvedIsDaylight,
				paused: resolvedPaused
			}),
			isInBackdrop ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				style: {
					display: "contents",
					pointerEvents: "auto"
				},
				children
			}) : children,
			showStageLayers && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FoliumStageLayerSlot, {
				slot: "player.stage.front",
				theme,
				isDaylight: resolvedIsDaylight,
				paused: resolvedPaused,
				className: "absolute inset-0 pointer-events-none z-20"
			})
		]
	});
});
VisualizerShell.displayName = "VisualizerShell";
//#endregion
export { VisualizerShell as t };
