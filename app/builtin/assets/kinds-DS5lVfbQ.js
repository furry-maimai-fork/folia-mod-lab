import { r as __toESM } from "./rolldown-runtime-DC62tzP2.js";
import { t as require_react } from "./react-DGJh82ui.js";
import { Mt as require_jsx_runtime } from "./urlBackground-DWGA5EF_.js";
import { u as create } from "./db-BxgqjJGa.js";
import { o as cancelFrame, s as frame } from "./playerBottomBarLayout-58U7Rkdx.js";
import { i as getLineRenderHints } from "./renderHints-Pal4_3Wz.js";
import { F as resolveThemeFontStack, u as getLineBackgroundVocals } from "./stage-qS4oB2L9.js";
//#region src/mods/runtime/status.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var FLUSH_INTERVAL_MS = 1e3;
var LOG_INTERVAL_MS = 1e3;
var MAX_PLACES_PER_MOD = 50;
var OTHER_PLACES = "other places";
var MAX_MESSAGE_LENGTH = 500;
var MUTED_STORAGE_KEY = "folia_folium_fault_notice_muted_v1";
var readMuted = () => {
	try {
		const saved = JSON.parse(localStorage.getItem(MUTED_STORAGE_KEY) ?? "[]");
		return Array.isArray(saved) ? saved.filter((id) => typeof id === "string") : [];
	} catch {
		return [];
	}
};
var useFoliumStatusStore = create((set) => ({
	issues: {},
	mutedNotices: readMuted(),
	clear: (modId) => {
		forget(modId);
		set((state) => {
			if (!(modId in state.issues)) return state;
			const issues = { ...state.issues };
			delete issues[modId];
			return { issues };
		});
	}
}));
var describeError = (error) => {
	let text;
	try {
		if (error instanceof Error) text = error.message || error.name;
		else if (typeof error === "string") text = error;
		else text = JSON.stringify(error);
		if (typeof text !== "string") text = String(error);
	} catch {
		try {
			text = String(error);
		} catch {
			text = "an error that cannot be printed";
		}
	}
	return text.slice(0, MAX_MESSAGE_LENGTH);
};
var records = /* @__PURE__ */ new Map();
var messageOf = (live) => live.message ??= describeError(live.lastError);
var toIssue = (live) => ({
	where: live.where,
	message: messageOf(live),
	count: live.count,
	firstAt: live.firstAt,
	lastAt: live.lastAt,
	...live.piece ? { piece: live.piece } : {}
});
var write = (modId, record) => {
	record.writtenAt = Date.now();
	const issues = Array.from(record.places.values(), toIssue);
	useFoliumStatusStore.setState((state) => ({ issues: {
		...state.issues,
		[modId]: issues
	} }));
};
var forget = (modId) => {
	const record = records.get(modId);
	if (record?.timer != null) clearTimeout(record.timer);
	records.delete(modId);
};
var log = (modId, live) => {
	const line = `[Folium:${modId}] ${live.where}: ${messageOf(live)}${live.count > 1 ? ` (${live.count} times)` : ""}`;
	try {
		console.warn(line, live.lastError);
	} catch {
		console.warn(line);
	}
};
var record = (modId, where, error, piece) => {
	const now = Date.now();
	let mod = records.get(modId);
	if (!mod) {
		mod = {
			places: /* @__PURE__ */ new Map(),
			writtenAt: -Infinity,
			timer: null
		};
		records.set(modId, mod);
	}
	let live = mod.places.get(where);
	if (!live) {
		const place = mod.places.size < MAX_PLACES_PER_MOD ? where : OTHER_PLACES;
		live = mod.places.get(place);
		if (!live) {
			live = {
				where: place,
				count: 0,
				firstAt: now,
				lastAt: now,
				lastError: error,
				message: null,
				piece,
				loggedAt: -Infinity
			};
			mod.places.set(place, live);
		}
	}
	live.count += 1;
	live.lastAt = now;
	if (error !== live.lastError) {
		live.lastError = error;
		live.message = null;
	}
	if (now - live.loggedAt >= LOG_INTERVAL_MS) {
		live.loggedAt = now;
		log(modId, live);
	}
	if (mod.timer !== null) return;
	const wait = mod.writtenAt + FLUSH_INTERVAL_MS - now;
	if (wait <= 0) {
		write(modId, mod);
		return;
	}
	const pending = mod;
	mod.timer = setTimeout(() => {
		pending.timer = null;
		if (records.get(modId) === pending) write(modId, pending);
	}, wait);
};
/**
* Records a failure that is an ordinary result: a command that failed, a hook that timed out, a
* registration the host turned down, the mod's own `log.error`. It shows on the mod's row; no
* notice.
*/
var reportFoliumIssue = (modId, where, error) => {
	record(modId, where, error, void 0);
};
var notifier = null;
var announced = /* @__PURE__ */ new Set();
var muted = new Set(useFoliumStatusStore.getState().mutedNotices);
/**
* Records a fault of a mod's code (a mount, a listener, a helper, activate, a disposer that
* threw or rejected) and has the user told, once per mod per run, unless they asked not to be.
* `piece` says which kind of piece failed, for the words of the notice.
*/
var reportFoliumFault = (modId, where, error, piece) => {
	record(modId, where, error, piece);
	if (announced.has(modId) || notifier === null || muted.has(modId)) return;
	announced.add(modId);
	notifier(modId, piece);
};
//#endregion
//#region src/mods/folium/dto.ts
var lineCache = /* @__PURE__ */ new WeakMap();
var freezeRubies = (rubies) => Object.freeze(rubies.map((ruby) => Object.freeze({
	text: ruby.text,
	startTime: ruby.startTime,
	endTime: ruby.endTime
})));
var freezeSyllables = (syllables) => Object.freeze(syllables.map((syllable) => Object.freeze({
	text: syllable.text,
	startTime: syllable.startTime,
	endTime: syllable.endTime,
	...syllable.endsWithSpace !== void 0 ? { endsWithSpace: syllable.endsWithSpace } : {},
	...syllable.ruby?.length ? { ruby: freezeRubies(syllable.ruby) } : {},
	...syllable.obscene !== void 0 ? { obscene: syllable.obscene } : {},
	...syllable.emptyBeat !== void 0 ? { emptyBeat: syllable.emptyBeat } : {}
})));
var freezeWords = (words) => Object.freeze((words ?? []).map((word) => Object.freeze({
	text: word.text,
	startTime: word.startTime,
	endTime: word.endTime,
	...word.syllables?.length ? { syllables: freezeSyllables(word.syllables) } : {}
})));
var freezeAlternateTexts = (texts) => Object.freeze(texts.map((alternate) => Object.freeze({
	role: alternate.role,
	...alternate.language !== void 0 ? { language: alternate.language } : {},
	text: alternate.text,
	...alternate.syllables?.length ? { syllables: freezeSyllables(alternate.syllables) } : {}
})));
var freezeBackgroundVocal = (vocal) => Object.freeze({
	text: vocal.text,
	startTime: vocal.startTime,
	endTime: vocal.endTime,
	words: freezeWords(vocal.words),
	...vocal.agentId !== void 0 ? { agentId: vocal.agentId } : {},
	...vocal.translation ? { translation: vocal.translation } : {},
	...vocal.romanization ? { romanization: vocal.romanization } : {},
	...vocal.alternateTexts?.length ? { alternateTexts: freezeAlternateTexts(vocal.alternateTexts) } : {}
});
var toFoliumLine = (line) => {
	const backgroundVocals = getLineBackgroundVocals(line);
	const renderHints = getLineRenderHints(line);
	return Object.freeze({
		words: freezeWords(line.words),
		startTime: line.startTime,
		endTime: line.endTime,
		fullText: line.fullText ?? (line.words ?? []).map((word) => word.text).join(""),
		renderHints: Object.freeze({ ...renderHints }),
		...line.translation ? { translation: line.translation } : {},
		...line.romanization ? { romanization: line.romanization } : {},
		...line.alternateTexts?.length ? { alternateTexts: freezeAlternateTexts(line.alternateTexts) } : {},
		...line.id !== void 0 ? { id: line.id } : {},
		...line.agentId !== void 0 ? { agentId: line.agentId } : {},
		...line.songPart !== void 0 ? { songPart: line.songPart } : {},
		...line.blockIndex !== void 0 ? { blockIndex: line.blockIndex } : {},
		...line.isChorus !== void 0 ? { isChorus: line.isChorus } : {},
		...line.chorusEffect !== void 0 ? { chorusEffect: line.chorusEffect } : {},
		...backgroundVocals.length > 0 ? { backgroundVocals: Object.freeze(backgroundVocals.map(freezeBackgroundVocal)) } : {},
		...line.wordSegments?.length ? { wordSegments: Object.freeze([...line.wordSegments]) } : {}
	});
};
var toFoliumLines = (lines) => {
	if (!lines || lines.length === 0) return Object.freeze([]);
	const cached = lineCache.get(lines);
	if (cached) return cached;
	const projected = Object.freeze(lines.map(toFoliumLine));
	lineCache.set(lines, projected);
	return projected;
};
var DEFAULT_THEME = {
	name: "default",
	backgroundColor: "#09090b",
	primaryColor: "#fafafa",
	accentColor: "#fafafa",
	secondaryColor: "#a1a1aa",
	fontStyle: "sans",
	animationIntensity: "normal"
};
/** The host Theme field for field (see contract.ts), plus isDaylight. */
var toFoliumTheme = (theme, isDaylight) => {
	const source = theme ?? DEFAULT_THEME;
	return {
		name: source.name ?? DEFAULT_THEME.name,
		backgroundColor: source.backgroundColor ?? DEFAULT_THEME.backgroundColor,
		primaryColor: source.primaryColor ?? DEFAULT_THEME.primaryColor,
		accentColor: source.accentColor ?? DEFAULT_THEME.accentColor,
		secondaryColor: source.secondaryColor ?? DEFAULT_THEME.secondaryColor,
		fontStyle: source.fontStyle ?? DEFAULT_THEME.fontStyle,
		...source.fontFamily ? { fontFamily: source.fontFamily } : {},
		...source.fontFamilyStack?.length ? { fontFamilyStack: Object.freeze([...source.fontFamilyStack]) } : {},
		...source.fontWeight !== void 0 ? { fontWeight: source.fontWeight } : {},
		animationIntensity: source.animationIntensity ?? DEFAULT_THEME.animationIntensity,
		...source.wordColors?.length ? { wordColors: Object.freeze(source.wordColors.map((entry) => Object.freeze({
			word: entry.word,
			color: entry.color
		}))) } : {},
		...source.lyricsIcons?.length ? { lyricsIcons: Object.freeze([...source.lyricsIcons]) } : {},
		...source.provider ? { provider: source.provider } : {},
		...source.description ? { description: source.description } : {},
		isDaylight
	};
};
Object.freeze({
	"sign-in-needed": "auth",
	"account-refused": "restricted",
	"subscription-required": "restricted",
	"purchase-required": "restricted",
	"entitlement-required": "restricted",
	"preview-only": "restricted",
	"region-restricted": "restricted",
	"not-public": "restricted",
	"taken-down": "taken-down",
	unreachable: "network",
	"local-service-stopped": "network",
	"retry-later": "network",
	"not-configured": "unknown",
	"no-audio": "unknown",
	"audio-unplayable": "unknown",
	refused: "unknown",
	unknown: "unknown"
});
/** Song DTO from the title/artist pair visualizers receive (no SongResult there). */
var toFoliumSongFromMeta = (title, artist, album) => title || artist ? {
	id: null,
	title: title ?? "",
	artist: artist ?? "",
	album: album ?? null,
	source: null,
	ref: null
} : null;
//#endregion
//#region src/mods/runtime/guard.ts
var statsByMod = /* @__PURE__ */ new Map();
var statsOf = (modId) => {
	let stats = statsByMod.get(modId);
	if (!stats) {
		stats = {
			calls: 0,
			totalMs: 0,
			longestMs: 0,
			failures: 0,
			listenerMs: 0,
			listenerSeconds: 0,
			listenerSecond: -1
		};
		statsByMod.set(modId, stats);
	}
	return stats;
};
var count = (stats, elapsed) => {
	stats.calls += 1;
	stats.totalMs += elapsed;
	if (elapsed > stats.longestMs) stats.longestMs = elapsed;
};
var isThenable = (value) => {
	if (value === null || typeof value !== "object" && typeof value !== "function") return false;
	try {
		return typeof value.then === "function";
	} catch {
		return false;
	}
};
var run = (modId, where, call, rethrow, slowMs, piece) => {
	const stats = statsOf(modId);
	let result;
	let failure;
	let failed = false;
	const started = performance.now();
	try {
		result = call();
	} catch (error) {
		failure = error;
		failed = true;
	}
	const elapsed = performance.now() - started;
	count(stats, elapsed);
	if (slowMs !== void 0 && elapsed > slowMs) console.warn(`[Folium:${modId}] ${where} took ${elapsed.toFixed(1)}ms`);
	if (failed) {
		stats.failures += 1;
		if (rethrow) throw failure;
		reportFoliumFault(modId, where, failure, piece);
		return;
	}
	if (isThenable(result)) {
		const followed = Promise.resolve(result);
		followed.then(void 0, (error) => {
			stats.failures += 1;
			if (!rethrow) reportFoliumFault(modId, where, error, piece);
		});
		return followed;
	}
	return result;
};
/**
* Calls into a mod and keeps a failure away from the host: a throw or a
* rejected promise is reported against the mod as `where`. Yields undefined
* when the call threw.
*/
var callFoliumMod = (modId, where, call, slowMs, piece) => run(modId, where, call, false, slowMs, piece);
var gateFoliumCallback = (modId, where, callback, piece) => {
	const stats = statsOf(modId);
	const fail = (error) => {
		stats.failures += 1;
		reportFoliumFault(modId, where, error, piece);
	};
	return (arg) => {
		let result;
		let failure;
		let failed = false;
		const started = performance.now();
		try {
			result = callback(arg);
		} catch (error) {
			failure = error;
			failed = true;
		}
		const elapsed = performance.now() - started;
		count(stats, elapsed);
		stats.listenerMs += elapsed;
		const second = Math.floor(started / 1e3);
		if (second !== stats.listenerSecond) {
			stats.listenerSecond = second;
			stats.listenerSeconds += 1;
		}
		if (failed) fail(failure);
		else if (result !== void 0 && isThenable(result)) {
			const followed = Promise.resolve(result);
			followed.then(void 0, fail);
			return followed;
		}
		return result;
	};
};
var IGNORED = () => {};
var createFoliumGatedChannel = (modId, where, unique, piece) => {
	const wrappers = /* @__PURE__ */ new WeakMap();
	const live = /* @__PURE__ */ new Map();
	let released = false;
	return {
		subscribe: (listener, attach) => {
			if (typeof listener !== "function") throw new TypeError(`${where}: listener must be a function`);
			if (released) {
				console.warn(`[Folium:${modId}] ${where}: called after it ended, ignored`);
				return IGNORED;
			}
			let gated = wrappers.get(listener);
			if (!gated) {
				gated = gateFoliumCallback(modId, where, listener, piece);
				wrappers.set(listener, gated);
			}
			const off = attach(gated);
			const key = unique ? gated : off;
			live.set(key, off);
			return () => {
				live.delete(key);
				return off();
			};
		},
		release: () => {
			released = true;
			const offs = Array.from(live.values());
			live.clear();
			offs.forEach((off) => off());
		}
	};
};
/** Settings values as one owner sees them: `onChange` goes through the gate and is recorded. */
var gateFoliumSettingAccess = (access, modId, where, piece) => {
	const channel = createFoliumGatedChannel(modId, `${where} settings.onChange`, false, piece);
	return {
		view: Object.freeze({
			...access,
			onChange: (listener) => channel.subscribe(listener, access.onChange)
		}),
		release: channel.release
	};
};
/** Each clock a context can carry, and the helper that calls a listener on its every change (contract.ts). */
var FOLIUM_CLOCK_HELPERS = Object.freeze({
	lyricTime: "onLyricTime",
	playbackTime: "onPlaybackTime"
});
var createFoliumMountView = (ctx, modId, where, piece) => {
	const { subscribe, ...source } = ctx;
	const members = {};
	const releases = [];
	if (typeof subscribe === "function") {
		const channel = createFoliumGatedChannel(modId, `${where} onChange`, true, piece);
		members.onChange = (listener) => channel.subscribe(listener, subscribe);
		releases.push(channel.release);
	}
	Object.keys(FOLIUM_CLOCK_HELPERS).forEach((name) => {
		const clock = source[name];
		if (!clock || typeof clock.on !== "function") return;
		const helper = FOLIUM_CLOCK_HELPERS[name];
		const channel = createFoliumGatedChannel(modId, `${where} ${helper}`, true, piece);
		members[name] = Object.freeze({ get: () => clock.get() });
		members[helper] = (listener) => channel.subscribe(listener, (gated) => clock.on(gated));
		releases.push(channel.release);
	});
	const { settings } = source;
	if (settings && typeof settings.onChange === "function") {
		const owned = gateFoliumSettingAccess(settings, modId, where, piece);
		members.settings = owned.view;
		releases.push(owned.release);
	}
	return {
		view: Object.freeze({
			...source,
			...members
		}),
		release: () => releases.forEach((release) => release())
	};
};
//#endregion
//#region src/mods/folium/helpers.ts
var MIN_INTERVAL_MS = 16;
var MAX_INTERVAL_MS = 2147483647;
var frameListeners = /* @__PURE__ */ new Set();
var frameList = null;
var runFrame = (data) => {
	const list = frameList ??= Array.from(frameListeners);
	for (let index = 0; index < list.length; index += 1) {
		const listener = list[index];
		if (frameListeners.has(listener)) listener(data.timestamp);
	}
};
var joinFrameLoop = (listener) => {
	const first = frameListeners.size === 0;
	if (!frameListeners.has(listener)) {
		frameListeners.add(listener);
		frameList = null;
	}
	if (first) frame.render(runFrame, true);
	return () => {
		if (!frameListeners.delete(listener)) return;
		frameList = null;
		if (frameListeners.size === 0) cancelFrame(runFrame);
	};
};
/**
* One owner's helpers. `where` names the owner in failure reports, e.g. "visualizer aurora:text";
* `piece` is the kind of piece it is, for the notice a failure raises.
*/
var createFoliumScope = (modId, where, piece) => {
	const timers = createFoliumGatedChannel(modId, `${where} every`, false, piece);
	const frames = createFoliumGatedChannel(modId, `${where} onFrame`, true, piece);
	const sizes = createFoliumGatedChannel(modId, `${where} onResize`, false, piece);
	const disposers = [];
	let ended = false;
	const dispose = (disposer) => {
		callFoliumMod(modId, `${where} dispose`, disposer, void 0, piece);
	};
	return {
		every: (ms, listener) => {
			if (typeof ms !== "number" || !Number.isFinite(ms)) throw new TypeError(`${where} every: ms must be a number`);
			return timers.subscribe(listener, (gated) => {
				const timer = setInterval(gated, Math.min(MAX_INTERVAL_MS, Math.max(MIN_INTERVAL_MS, ms)));
				return () => clearInterval(timer);
			});
		},
		onFrame: (listener) => frames.subscribe(listener, joinFrameLoop),
		onResize: (target, listener) => sizes.subscribe(listener, (gated) => {
			const observer = new ResizeObserver((entries) => {
				const { width, height } = entries[entries.length - 1].contentRect;
				gated(Object.freeze({
					width,
					height
				}));
			});
			observer.observe(target);
			return () => observer.disconnect();
		}),
		onDispose: (disposer) => {
			if (typeof disposer !== "function") throw new TypeError(`${where} onDispose: disposer must be a function`);
			if (ended) dispose(disposer);
			else disposers.push(disposer);
		},
		end: () => {
			if (ended) return;
			ended = true;
			while (disposers.length > 0) dispose(disposers.pop());
			timers.release();
			frames.release();
			sizes.release();
		}
	};
};
var createFoliumMountScope = (ctx, modId, where, container, piece) => {
	const owned = createFoliumMountView(ctx, modId, where, piece);
	const scope = createFoliumScope(modId, where, piece);
	const helpers = {
		onFrame: scope.onFrame,
		onResize: (listener) => scope.onResize(container, listener),
		every: scope.every,
		onDispose: scope.onDispose
	};
	const end = () => {
		scope.end();
		owned.release();
	};
	const adopt = (result) => {
		if (typeof result === "function") scope.onDispose(result);
		else if (result instanceof Promise) result.then(adopt, end);
	};
	return {
		ctx: Object.freeze({
			...owned.view,
			...helpers
		}),
		adopt,
		end
	};
};
//#endregion
//#region src/mods/runtime/FoliumMountHost.tsx
var import_jsx_runtime = require_jsx_runtime();
var foliumThemeVars = (theme) => theme ? {
	"--folium-bg": theme.backgroundColor,
	"--folium-primary": theme.primaryColor,
	"--folium-secondary": theme.secondaryColor,
	"--folium-accent": theme.accentColor,
	"--folium-font": resolveThemeFontStack(theme)
} : {};
/** The attributes that name an entry's container (see FoliumEntryKind). */
var foliumEntryAttributes = (modId, kind, entryId) => ({
	"data-folium-owner": modId,
	"data-folium-kind": kind,
	"data-folium-entry": entryId
});
function FoliumMountHost({ modId, where, entryKind, entryId, mount, ctx, shadow = false, fill = true, pointerEvents = "auto", theme, className, style }) {
	const hostRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const host = hostRef.current;
		if (!host) return void 0;
		let container = host;
		let shadowRoot = null;
		if (shadow) {
			shadowRoot = host.shadowRoot ?? host.attachShadow({ mode: "open" });
			container = document.createElement("div");
			container.style.cssText = `all: initial; display: block; width: 100%;${fill ? " height: 100%;" : ""} pointer-events: ${pointerEvents}; font-family: var(--folium-font, inherit); color: var(--folium-primary, inherit);`;
			shadowRoot.replaceChildren(container);
		} else {
			container = document.createElement("div");
			container.style.cssText = `position: relative; width: 100%;${fill ? " height: 100%;" : ""} pointer-events: ${pointerEvents};`;
			host.replaceChildren(container);
		}
		const scope = createFoliumMountScope(ctx, modId, where, container, entryKind);
		let returned = false;
		scope.adopt(callFoliumMod(modId, `${where} mount`, () => {
			const result = mount(container, scope.ctx);
			returned = true;
			return result;
		}, void 0, entryKind));
		if (!returned) scope.end();
		return () => {
			scope.end();
			container.remove();
		};
	}, [
		modId,
		where,
		entryKind,
		mount,
		ctx,
		shadow,
		fill,
		pointerEvents
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		ref: hostRef,
		className,
		style: {
			...foliumThemeVars(theme),
			pointerEvents,
			...style
		},
		...foliumEntryAttributes(modId, entryKind, entryId)
	});
}
//#endregion
//#region src/mods/folium/kinds.ts
var FOLIUM_KINDS = {
	visualizers: {
		use: "歌词动画模式",
		uiOnly: false,
		permission: null,
		mounts: {
			visualizer: "visualizer",
			"visualizer-settings": "settings"
		}
	},
	tunings: {
		use: "给声明了 Folium 可调键的内置模式调参",
		uiOnly: false,
		permission: null,
		mounts: { tuning: "settings" }
	},
	commands: {
		use: "命令：出现在模组面板与命令面板",
		uiOnly: true,
		permission: null,
		mounts: {}
	},
	backgrounds: {
		use: "背景类型（出现在背景选择器，预览与导出同样生效）",
		uiOnly: false,
		permission: null,
		mounts: {
			background: "background",
			"background-settings": "settings"
		}
	},
	stageLayers: {
		use: "播放页图层",
		uiOnly: true,
		permission: "stageLayers",
		mounts: { "stage-layer": "stageLayer" }
	},
	settingsSections: {
		use: "模组自己的设置，显示在模组面板里该模组展开后的区域",
		uiOnly: false,
		permission: null,
		mounts: { "settings-section": "settings" }
	},
	playerPanelTabs: {
		use: "播放器面板的标签页",
		uiOnly: true,
		permission: null,
		mounts: { "panel-tab": "panelTab" }
	},
	homeTabs: {
		use: "首页导航末尾的整页（网格与 Bravais 首页都有），用 `folium.ui.openHomeTab` 打开",
		uiOnly: true,
		permission: null,
		mounts: { "home-tab": "homeTab" }
	},
	progressButtons: {
		use: "进度条左右的按钮（`progress.leading` / `progress.trailing`）",
		uiOnly: true,
		permission: null,
		mounts: { "progress-button": "progressButton" }
	},
	progressLayers: {
		use: "叠在进度条轨道上的图层",
		uiOnly: true,
		permission: null,
		mounts: { "progress-layer": "progressLayer" }
	},
	styles: {
		use: "模组 CSS，只针对公开 part",
		uiOnly: true,
		permission: null,
		mounts: {}
	}
};
/** The kind names in the order `folium.registries` lists them. */
var FOLIUM_KIND_NAMES = Object.freeze(Object.keys(FOLIUM_KINDS));
Object.freeze(Object.assign({}, ...FOLIUM_KIND_NAMES.map((name) => FOLIUM_KINDS[name].mounts)));
/**
* The name a container of `kind` is marked with, read from the table so that a mount site never spells
* it: the kind's mount whose notice words are `words` (within one kind no two mounts share them; a test
* holds the table to that). `foliumMountName('progressButtons', 'progressButton')` is 'progress-button',
* `foliumMountName('visualizers', 'settings')` is 'visualizer-settings'.
*/
var foliumMountName = (kind, words) => {
	const mounts = FOLIUM_KINDS[kind].mounts;
	const name = Object.keys(mounts).find((mount) => mounts[mount] === words);
	if (name === void 0) throw new Error(`kinds.ts: ${kind} has no container with the words "${String(words)}"`);
	return name;
};
//#endregion
export { toFoliumSongFromMeta as a, toFoliumLines as i, FoliumMountHost as n, toFoliumTheme as o, foliumThemeVars as r, reportFoliumIssue as s, foliumMountName as t };
