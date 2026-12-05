import { r as __toESM } from "./rolldown-runtime-DC62tzP2.js";
import { t as require_react } from "./react-DGJh82ui.js";
import { Ft as useShallow, Mt as require_jsx_runtime } from "./urlBackground-DWGA5EF_.js";
import { c as lyricCurrentTime, n as audioPower, t as audioBands } from "./motionSignals-RTRVfzYW.js";
import { r as resolveSingleTrackSubtitleMode } from "./alternateText-DGBAkOyw.js";
import { $n as selectDisplayCoverUrl, A as useTypographySettingsStore, B as useAppViewStore, R as useSettingsModalStore, a as stageLayersRegistry, c as useFoliumListeners, er as selectDisplayDuration, it as useVisualizerSettingsStore, k as NO_LYRIC_LINES, l as useFoliumNotifyOnChange, nr as selectDisplaySong, rr as usePlaybackStore, s as useFoliumRegistryEntries, tr as selectDisplayLyrics, z as useAppChromeStore } from "./stage-SVrsjqvh.js";
import { a as toFoliumSongFromMeta, i as toFoliumLines, n as FoliumMountHost, o as toFoliumTheme, r as foliumThemeVars, t as foliumMountName } from "./kinds-BkHq85IH.js";
//#region src/mods/folium/audio.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var normalize = (value) => {
	if (typeof value !== "number" || !Number.isFinite(value) || value <= 0) return 0;
	return value > 1 ? Math.min(1, value / 255) : value;
};
/**
* `readSource` is called on every read, so the caller can swap the underlying
* MotionValues (a new props object) without remounting the mod.
*/
var createFoliumAudio = (readSource) => {
	const bands = {
		bass: 0,
		lowMid: 0,
		mid: 0,
		vocal: 0,
		treble: 0
	};
	return Object.freeze({
		getPower: () => normalize(readSource().audioPower?.get()),
		getBands: () => {
			const source = readSource().audioBands;
			bands.bass = normalize(source?.bass.get());
			bands.lowMid = normalize(source?.lowMid.get());
			bands.mid = normalize(source?.mid.get());
			bands.vocal = normalize(source?.vocal.get());
			bands.treble = normalize(source?.treble.get());
			return bands;
		},
		getSpectrum: () => {
			const spectrum = readSource().audioBands?.spectrum?.get();
			return spectrum && spectrum.length > 0 ? spectrum : null;
		}
	});
};
//#endregion
//#region src/mods/folium/registries/stageContext.ts
var EMPTY_SETTINGS = Object.freeze({});
var NO_AUDIO = Object.freeze({});
var resolveFoliumDisplay = (display) => {
	const showSubtitleTranslation = display.showSubtitleTranslation ?? true;
	return {
		showText: display.showText ?? true,
		lyricsFontScale: display.lyricsFontScale ?? 1,
		subtitleFontScale: display.subtitleFontScale ?? 1,
		subtitleOverlayOpacity: display.subtitleOverlayOpacity ?? .6,
		subtitleOverlayBackground: display.subtitleOverlayBackground ?? true,
		subtitleUpcomingLyricsBlur: display.subtitleUpcomingLyricsBlur ?? true,
		showHarmonySubtitle: display.showHarmonySubtitle ?? true,
		harmonySubtitleBackground: display.harmonySubtitleBackground ?? true,
		showSubtitleTranslation,
		hideTranslationSubtitle: display.hideTranslationSubtitle ?? false,
		subtitleContentMode: resolveSingleTrackSubtitleMode(display.subtitleContentMode ?? (showSubtitleTranslation ? "translation" : "none")),
		isPlayerChromeHidden: display.isPlayerChromeHidden ?? false,
		isPanelOpen: display.isPanelOpen ?? false,
		visualizerOpacity: display.visualizerOpacity ?? 1
	};
};
var sameDisplay = (left, right) => Object.keys(left).every((key) => left[key] === right[key]);
/** Caches a theme projection per (theme, daylight) identity so per-frame reads allocate nothing. */
var createThemeReader = () => {
	const cache = {
		source: null,
		daylight: false,
		value: Object.freeze(toFoliumTheme(null, false))
	};
	return (theme, isDaylight) => {
		if (cache.source !== theme || cache.daylight !== isDaylight) {
			cache.source = theme;
			cache.daylight = isDaylight;
			cache.value = Object.freeze(toFoliumTheme(theme, isDaylight));
		}
		return cache.value;
	};
};
var useFoliumStageContext = (inputs) => {
	const inputsRef = (0, import_react.useRef)(inputs);
	inputsRef.current = inputs;
	const listeners = useFoliumListeners("stage subscriber");
	const { lines, songTitle, songArtist, songAlbum, staticMode, currentLineIndex, settings, currentTime, isPreview } = inputs;
	const staticLineIndex = staticMode ? currentLineIndex : null;
	const seed = inputs.seed === null || inputs.seed === void 0 ? null : String(inputs.seed);
	const nextDisplay = resolveFoliumDisplay(inputs.display);
	const displayRef = (0, import_react.useRef)(Object.freeze(nextDisplay));
	if (!sameDisplay(displayRef.current, nextDisplay)) displayRef.current = Object.freeze(nextDisplay);
	const display = displayRef.current;
	const ctx = (0, import_react.useMemo)(() => {
		const readTheme = createThemeReader();
		const readSubtitleTheme = createThemeReader();
		return Object.freeze({
			lines: toFoliumLines(lines),
			song: toFoliumSongFromMeta(songTitle, songArtist, songAlbum),
			staticMode,
			staticLineIndex,
			seed,
			isPreview,
			lyricTime: Object.freeze({
				get: () => inputsRef.current.currentTime.get(),
				on: (listener) => currentTime.on("change", listener)
			}),
			getDuration: () => inputsRef.current.duration,
			getLineIndex: () => inputsRef.current.currentLineIndex,
			isPaused: () => inputsRef.current.paused,
			getTheme: () => readTheme(inputsRef.current.theme, inputsRef.current.isDaylight),
			getSubtitleTheme: () => {
				const { theme, subtitleTheme, isDaylight } = inputsRef.current;
				return subtitleTheme ? readSubtitleTheme(subtitleTheme, isDaylight) : readTheme(theme, isDaylight);
			},
			getCoverUrl: () => inputsRef.current.coverUrl,
			getDisplay: () => displayRef.current,
			getSettings: () => inputsRef.current.settings?.get() ?? EMPTY_SETTINGS,
			getSurface: () => inputsRef.current.surface,
			getLayout: () => null,
			subscribe: listeners.subscribe,
			audio: createFoliumAudio(() => inputsRef.current.audio ?? NO_AUDIO)
		});
	}, [
		lines,
		songTitle,
		songArtist,
		songAlbum,
		staticMode,
		staticLineIndex,
		seed,
		isPreview,
		currentTime
	]);
	const { paused, theme, isDaylight, subtitleTheme, coverUrl, duration } = inputs;
	const { transparent, hostBackground } = inputs.surface;
	useFoliumNotifyOnChange(listeners, [
		currentLineIndex,
		paused,
		theme,
		isDaylight,
		subtitleTheme,
		coverUrl,
		display,
		transparent,
		hostBackground,
		duration
	]);
	(0, import_react.useEffect)(() => settings?.onChange(listeners.notify), [settings]);
	return ctx;
};
//#endregion
//#region src/mods/folium/registries/stageLayerView.tsx
var import_jsx_runtime = require_jsx_runtime();
var byOrder = (left, right) => (left.def.order ?? 500) - (right.def.order ?? 500) || left.id.localeCompare(right.id);
var STAGE_SURFACE = Object.freeze({
	transparent: false,
	hostBackground: true
});
var STAGE_LAYER = foliumMountName("stageLayers", "stageLayer");
var STAGE_AUDIO = Object.freeze({
	audioPower,
	audioBands
});
var useStageLayerDisplay = () => {
	const typography = useTypographySettingsStore(useShallow((state) => ({
		lyricsFontScale: state.lyricsFontScale,
		subtitleFontScale: state.subtitleFontScale,
		subtitleOverlayOpacity: state.subtitleOverlayOpacity,
		subtitleOverlayBackground: state.subtitleOverlayBackground,
		subtitleUpcomingLyricsBlur: state.subtitleUpcomingLyricsBlur,
		showHarmonySubtitle: state.showHarmonySubtitle,
		harmonySubtitleBackground: state.harmonySubtitleBackground,
		showSubtitleTranslation: state.showSubtitleTranslation,
		subtitleContentMode: state.subtitleContentMode
	})));
	const currentView = useAppViewStore((state) => state.view);
	const isPanelOpen = useAppViewStore((state) => state.isPanelOpen);
	const isPlayerChromeHidden = useAppChromeStore((state) => state.isPlayerChromeHidden);
	const isSettingsModalOpen = useSettingsModalStore((state) => state.settingsModalState.isOpen);
	const visualizerOpacity = useVisualizerSettingsStore((state) => state.visualizerOpacity);
	return {
		...typography,
		showText: currentView === "player" && !isSettingsModalOpen,
		isPanelOpen,
		isPlayerChromeHidden,
		visualizerOpacity
	};
};
var FoliumStageLayer = ({ entry, theme, isDaylight, paused }) => {
	const lyrics = usePlaybackStore(selectDisplayLyrics);
	const song = usePlaybackStore(selectDisplaySong);
	const currentLineIndex = usePlaybackStore((state) => state.currentLineIndex);
	const coverUrl = usePlaybackStore(selectDisplayCoverUrl);
	const duration = usePlaybackStore(selectDisplayDuration);
	const display = useStageLayerDisplay();
	const ctx = useFoliumStageContext({
		lines: lyrics?.lines ?? NO_LYRIC_LINES,
		currentTime: lyricCurrentTime,
		duration: Number.isFinite(duration) ? duration : 0,
		currentLineIndex,
		paused,
		theme,
		isDaylight,
		songTitle: song?.name ?? null,
		songArtist: (song?.artists ?? []).map((artist) => artist?.name).filter(Boolean).join(" / ") || null,
		songAlbum: song?.album?.name ?? null,
		staticMode: false,
		seed: song?.id ?? null,
		isPreview: false,
		coverUrl: coverUrl ?? null,
		display,
		surface: STAGE_SURFACE,
		settings: null,
		audio: STAGE_AUDIO
	});
	const foliumTheme = (0, import_react.useMemo)(() => toFoliumTheme(theme, isDaylight), [theme, isDaylight]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FoliumMountHost, {
		modId: entry.modId,
		where: `stage layer ${entry.id}`,
		entryKind: STAGE_LAYER,
		entryId: entry.id,
		mount: entry.def.mount,
		ctx,
		shadow: true,
		theme: foliumTheme,
		className: "absolute inset-0",
		pointerEvents: entry.def.interactive ? "auto" : "none"
	});
};
var FoliumStageLayerSlotView = ({ slot, theme, isDaylight, paused, className }) => {
	const layers = useFoliumRegistryEntries(stageLayersRegistry).filter((entry) => entry.def.slot === slot).sort(byOrder);
	if (layers.length === 0) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: className ?? "absolute inset-0 pointer-events-none",
		style: foliumThemeVars(toFoliumTheme(theme, isDaylight)),
		"data-folium-slot": slot,
		children: layers.map((entry) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FoliumStageLayer, {
			entry,
			theme,
			isDaylight,
			paused
		}, entry.id))
	});
};
//#endregion
export { FoliumStageLayerSlotView as default };
