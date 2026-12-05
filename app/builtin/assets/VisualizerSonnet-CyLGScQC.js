const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/createSonnetPixiRuntime-_VOBt4JU.js","assets/rolldown-runtime-DC62tzP2.js","assets/react-DGJh82ui.js","assets/react-dom-CXSXGzSp.js","assets/colorMix-18bH04yK.js","assets/motionSignals-RTRVfzYW.js","assets/playerBottomBarLayout-58U7Rkdx.js","assets/lyricRenderQuality-DBrYt9RT.js","assets/visualizerSeedHash-QUinXl6C.js","assets/layout-XOiwsFxG.js","assets/stage-D88CC_mX.js","assets/perf-CKeMnCHJ.js","assets/urlBackground-DWGA5EF_.js","assets/db-BxgqjJGa.js","assets/storagePrimitives-BVqCqepy.js","assets/check-DGLiTBjh.js","assets/createLucideIcon-CIOTlMsf.js","assets/chevron-down-BCqrOXiB.js","assets/chevron-right-C3xAZ0-t.js","assets/info-CLhAkrCE.js","assets/urlBackground-D9fnbuF4.css","assets/audio-waveform-swrWTkEK.js","assets/camera-BoiwZa4p.js","assets/contrast-DL-xUR5x.js","assets/disc-3-hfhNK-mo.js","assets/download-CzDGnfCp.js","assets/eye-off-Bvp476xw.js","assets/face-slightly-smiling-VVcq4WW-.js","assets/frame-BQUj7hzI.js","assets/ghost-P-JN5gWf.js","assets/highlighter-BAdSwUuv.js","assets/image-plus-CKRnHNkP.js","assets/loader-circle-B8AH6Dma.js","assets/move-D2wZykwP.js","assets/orbit-zZEcNOib.js","assets/plus-BQJWhTJ4.js","assets/replace-huzx640U.js","assets/rotate-cw-w8BFIImW.js","assets/scan-BwfNe3Re.js","assets/scissors-BHUbIVxj.js","assets/separator-vertical-CQ3kaPRc.js","assets/sparkles-DnulpmEL.js","assets/spline--5ltWkE-.js","assets/text-align-start-DovdTEbB.js","assets/trash-BSaaCBVb.js","assets/upload-DvOqxpkz.js","assets/wand-sparkles-U0ZwvdVo.js","assets/x-TrZXFPXm.js","assets/visualizerModes-4mwLQU-i.js","assets/appPlaybackHelpers-CpKfgjXr.js","assets/renderHints-Pal4_3Wz.js","assets/drumHits-DiJovKUM.js","assets/tuningDefinition-WdjLuKm6.js","assets/beatEffects-C9kXXtqz.js","assets/graphemeTiming-IA4FA-oV.js","assets/estimatedLineTiming-B9rLgWda.js","assets/rich-inline-D3f8ZuNR.js","assets/alternateText-DGBAkOyw.js","assets/subtitleTrackStyle-g20IPkUQ.js","assets/stage-bublVm5Q.css","assets/Shader-B-ThFsYS.js","assets/VividLightBlend-DcYH0TYl.js","assets/pixiFilterVertex-CsXWd74V.js","assets/pixiDisplayResources-DebuT7OS.js","assets/sonnetPostProcess-B5-hHU5b.js"])))=>i.map(i=>d[i]);
import { n as __exportAll, r as __toESM } from "./rolldown-runtime-DC62tzP2.js";
import { t as __vitePreload } from "./perf-CKeMnCHJ.js";
import { t as require_react } from "./react-DGJh82ui.js";
import { Mt as require_jsx_runtime, Nt as useTranslation } from "./urlBackground-DWGA5EF_.js";
import { u as create } from "./db-BxgqjJGa.js";
import { S as DEFAULT_SONNET_TUNING } from "./visualizerModes-4mwLQU-i.js";
import { r as getLineRenderEndTime } from "./renderHints-Pal4_3Wz.js";
import { l as resolveLyricAntialias } from "./lyricRenderQuality-DBrYt9RT.js";
import { l as smartBeatActive } from "./beatEffects-C9kXXtqz.js";
import { r as hashVisualizerSeed } from "./visualizerSeedHash-QUinXl6C.js";
import { r as splitLyricGraphemes, t as buildLineGraphemeTimeline } from "./graphemeTiming-IA4FA-oV.js";
import { F as resolveThemeFontStack, G as segmentLyricWords, I as resolveThemeFontWeight, dt as getVisualizerRegistryEntry, ft as hasVisualizerMode, it as useVisualizerSettingsStore, o as createFoliumRegistry } from "./stage-D88CC_mX.js";
import { a as useVisualizerRuntime } from "./runtime-C_wMBAjk.js";
import { t as VisualizerShell } from "./VisualizerShell-DBnogCr0.js";
import { t as useLyricRenderQuality } from "./useLyricRenderQuality-DGODvNV_.js";
import { t as VisualizerSubtitleOverlay } from "./VisualizerSubtitleOverlay-BGgpnwhP.js";
import { t as useVisualizerPixiHost } from "./pixiRuntimeHost-HPzBQVio.js";
import { t as useVisualizerSongCommit } from "./songHandover-DcCWhlD9.js";
import { s as reportFoliumIssue, t as foliumMountName } from "./kinds-BqLk9j9b.js";
//#region src/mods/params/params.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var PARAM_TYPES = [
	"number",
	"text",
	"boolean",
	"select",
	"color"
];
var SECRET_TYPE = "secret";
/** Whether a field is a `secret`, whose value the host keeps in the main process (folium/secrets.ts). */
var isFoliumSecretParam = (param) => param.type === SECRET_TYPE;
/** A `color` value: #rrggbb, six hex digits. */
var HEX_COLOR = /^#[0-9a-f]{6}$/i;
var DEFAULT_COLOR = "#ffffff";
var isFiniteNumber = (value) => typeof value === "number" && Number.isFinite(value);
var wellFormedOptions = (options) => Array.isArray(options) ? options.filter((option) => Boolean(option) && typeof option === "object" && typeof option.value === "string") : [];
/** Why a declared field is dropped, or null when it is kept. `seen` holds the keys kept so far. */
var rejectFoliumParam = (raw, seen, allowSecret) => {
	if (!raw || typeof raw !== "object") return "not an object";
	const param = raw;
	if (typeof param.key !== "string" || !param.key) return "key must be a non-empty string";
	if (seen.has(param.key)) return "the key is used by an earlier field";
	const { type, defaultValue: fallback } = param;
	if (type === SECRET_TYPE) return allowSecret ? null : "a secret field is only allowed in settings sections";
	if (!PARAM_TYPES.includes(type)) return `type must be one of ${(allowSecret ? [...PARAM_TYPES, SECRET_TYPE] : PARAM_TYPES).join(", ")}`;
	if (fallback !== void 0) {
		if (type === "number" && !isFiniteNumber(fallback)) return "defaultValue must be a finite number";
		if (type === "boolean" && typeof fallback !== "boolean") return "defaultValue must be true or false";
		if ((type === "text" || type === "select") && typeof fallback !== "string") return "defaultValue must be a string";
		if (type === "color" && (typeof fallback !== "string" || !HEX_COLOR.test(fallback))) return "defaultValue must be a #rrggbb color";
	}
	if (type === "select" && wellFormedOptions(param.options).length === 0) return "a select needs at least one option with a string value";
	return null;
};
var sanitizeFoliumParams = (params, modId, options = {}) => {
	if (!Array.isArray(params)) return [];
	const allowSecret = options.allowSecret === true;
	const seen = /* @__PURE__ */ new Set();
	const out = [];
	params.forEach((raw, index) => {
		const reason = rejectFoliumParam(raw, seen, allowSecret);
		if (reason !== null) {
			if (modId !== void 0) {
				const key = raw?.key;
				reportFoliumIssue(modId, `settings ${typeof key === "string" && key ? key : `#${index}`}`, reason);
			}
			return;
		}
		const param = raw;
		const type = param.type;
		const fallback = param.defaultValue;
		const options = type === "select" ? wellFormedOptions(param.options) : void 0;
		let min = isFiniteNumber(param.min) ? param.min : void 0;
		let max = isFiniteNumber(param.max) ? param.max : void 0;
		if (min !== void 0 && max !== void 0 && min > max) [min, max] = [max, min];
		seen.add(param.key);
		out.push({
			key: param.key,
			type,
			label: param.label && typeof param.label === "object" ? param.label : {},
			description: param.description && typeof param.description === "object" ? param.description : void 0,
			group: param.group && typeof param.group === "object" ? param.group : void 0,
			defaultValue: type === SECRET_TYPE ? void 0 : type === "color" && typeof fallback === "string" ? fallback.toLowerCase() : fallback,
			min,
			max,
			step: isFiniteNumber(param.step) && param.step > 0 ? param.step : void 0,
			placeholder: typeof param.placeholder === "string" ? param.placeholder : void 0,
			options
		});
	});
	return out;
};
/** The value a field has before the user touched it. */
var resolveFoliumParamDefault = (param) => {
	if (param.defaultValue !== void 0) return param.defaultValue;
	switch (param.type) {
		case "number": return param.min ?? 0;
		case "boolean": return false;
		case "select": return param.options?.[0]?.value ?? "";
		case "color": return DEFAULT_COLOR;
		default: return "";
	}
};
var coerceFoliumParamValue = (param, value) => {
	switch (param.type) {
		case "number": {
			if (!isFiniteNumber(value)) return void 0;
			let next = value;
			if (param.min !== void 0) next = Math.max(param.min, next);
			if (param.max !== void 0) next = Math.min(param.max, next);
			return next;
		}
		case "boolean": return typeof value === "boolean" ? value : void 0;
		case "select": return typeof value === "string" && param.options?.some((option) => option.value === value) ? value : void 0;
		case "color": return typeof value === "string" && HEX_COLOR.test(value) ? value.toLowerCase() : void 0;
		case "secret": return;
		default: return typeof value === "string" ? value : void 0;
	}
};
/** Keeps only the keys the schema declares, each coerced; invalid entries and `secret` fields are dropped. */
var filterFoliumParamPatch = (schema, patch) => {
	const out = {};
	schema.forEach((param) => {
		if (isFoliumSecretParam(param) || !(param.key in patch)) return;
		const coerced = coerceFoliumParamValue(param, patch[param.key]);
		if (coerced !== void 0) out[param.key] = coerced;
	});
	return out;
};
var mergeFoliumParamValues = (schema, stored) => {
	const out = {};
	schema.forEach((param) => {
		if (isFoliumSecretParam(param)) return;
		const saved = stored && param.key in stored ? coerceFoliumParamValue(param, stored[param.key]) : void 0;
		out[param.key] = saved !== void 0 ? saved : resolveFoliumParamDefault(param);
	});
	return out;
};
//#endregion
//#region src/mods/params/paramStore.ts
var STORAGE_KEY = "folia_folium_params_v1";
var isPlainObject = (value) => Boolean(value) && typeof value === "object" && !Array.isArray(value);
var secretKeysByScope = /* @__PURE__ */ new Map();
var withoutSecretValues = (scope, values) => {
	const secretKeys = secretKeysByScope.get(scope);
	if (!secretKeys || !Object.keys(values).some((key) => secretKeys.has(key))) return values;
	return Object.fromEntries(Object.entries(values).filter(([key]) => !secretKeys.has(key)));
};
var withoutSecrets = (byScope) => {
	if (secretKeysByScope.size === 0) return byScope;
	let changed = false;
	const out = {};
	Object.entries(byScope).forEach(([scope, values]) => {
		const kept = withoutSecretValues(scope, values);
		if (kept !== values) changed = true;
		out[scope] = kept;
	});
	return changed ? out : byScope;
};
var normalizeFoliumParamsPayload = (raw) => {
	if (!isPlainObject(raw)) return {};
	return Object.fromEntries(Object.entries(raw).filter(([, value]) => isPlainObject(value)));
};
var load = () => {
	try {
		return normalizeFoliumParamsPayload(JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}"));
	} catch {
		return {};
	}
};
var SAVE_DEBOUNCE_MS = 250;
var saveTimer = null;
var pendingSave = null;
var persistenceEnabled = true;
var flushFoliumParamsSave = () => {
	if (saveTimer !== null) {
		clearTimeout(saveTimer);
		saveTimer = null;
	}
	const snapshot = pendingSave;
	pendingSave = null;
	if (!snapshot || !persistenceEnabled) return;
	try {
		localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
	} catch {}
};
var save = (byScope) => {
	if (!persistenceEnabled) return;
	pendingSave = byScope;
	if (saveTimer !== null) return;
	saveTimer = setTimeout(flushFoliumParamsSave, SAVE_DEBOUNCE_MS);
};
if (typeof window !== "undefined") {
	window.addEventListener("pagehide", flushFoliumParamsSave);
	document.addEventListener("visibilitychange", () => {
		if (document.visibilityState === "hidden") flushFoliumParamsSave();
	});
}
var useFoliumParamStore = create((set) => ({
	byScope: load(),
	setValues: (scope, patch) => set((state) => {
		const byScope = {
			...state.byScope,
			[scope]: {
				...state.byScope[scope] ?? {},
				...withoutSecretValues(scope, patch)
			}
		};
		save(byScope);
		return { byScope };
	}),
	resetScope: (scope) => set((state) => {
		if (!(scope in state.byScope)) return state;
		const byScope = { ...state.byScope };
		delete byScope[scope];
		save(byScope);
		return { byScope };
	}),
	replaceAll: (byScope) => {
		const next = withoutSecrets(normalizeFoliumParamsPayload(byScope));
		save(next);
		set({ byScope: next });
	},
	excludeSecretKeys: (scope, keys) => {
		if (keys.length === 0) return;
		const secretKeys = secretKeysByScope.get(scope) ?? /* @__PURE__ */ new Set();
		keys.forEach((key) => secretKeys.add(key));
		secretKeysByScope.set(scope, secretKeys);
		set((state) => {
			const stored = state.byScope[scope];
			if (!stored) return state;
			const kept = withoutSecretValues(scope, stored);
			if (kept === stored) return state;
			const byScope = {
				...state.byScope,
				[scope]: kept
			};
			save(byScope);
			return { byScope };
		});
	}
}));
var createFoliumParamAccess = (scope, schema) => {
	useFoliumParamStore.getState().excludeSecretKeys(scope, schema.filter(isFoliumSecretParam).map((param) => param.key));
	let cachedSource;
	let cachedMerged = Object.freeze(mergeFoliumParamValues(schema, void 0));
	const read = () => {
		const stored = useFoliumParamStore.getState().byScope[scope];
		if (stored !== cachedSource) {
			cachedSource = stored;
			cachedMerged = Object.freeze(mergeFoliumParamValues(schema, stored));
		}
		return cachedMerged;
	};
	return {
		schema,
		get: read,
		set: (patch) => {
			const filtered = filterFoliumParamPatch(schema, patch ?? {});
			if (Object.keys(filtered).length > 0) useFoliumParamStore.getState().setValues(scope, filtered);
		},
		reset: () => useFoliumParamStore.getState().resetScope(scope),
		onChange: (listener) => useFoliumParamStore.subscribe((state, previous) => {
			if (state.byScope[scope] !== previous.byScope[scope]) listener();
		})
	};
};
//#endregion
//#region src/mods/params/FoliumSelectField.tsx
var import_jsx_runtime = require_jsx_runtime();
foliumMountName("tunings", "settings");
var keyOwners = /* @__PURE__ */ new Map();
var claimKeys = (target, id, keys) => {
	let owners = keyOwners.get(target);
	if (!owners) {
		owners = /* @__PURE__ */ new Map();
		keyOwners.set(target, owners);
	}
	keys.forEach((key) => owners.set(key, id));
};
var releaseKeys = (target, id) => {
	const owners = keyOwners.get(target);
	if (!owners) return;
	Array.from(owners.entries()).forEach(([key, owner]) => {
		if (owner === id) owners.delete(key);
	});
};
var tuningsRegistry = createFoliumRegistry("tunings", {
	validate: (def, { id, modId }) => {
		const target = typeof def.target === "string" ? def.target : "";
		const tunables = hasVisualizerMode(target) ? getVisualizerRegistryEntry(target).foliumTunables : void 0;
		if (!tunables) throw new Error(`tunings.register: "${target}" is not a mode with Folium tunables`);
		const owners = keyOwners.get(target);
		const settings = [];
		sanitizeFoliumParams(def.settings, modId).forEach((param) => {
			const tunable = tunables[param.key];
			if (param.type !== "number" || !tunable) {
				reportFoliumIssue(modId, `tuning ${id}`, `"${param.key}" is not a numeric tunable of ${target}`);
				return;
			}
			const owner = owners?.get(param.key);
			if (owner && owner !== id) {
				reportFoliumIssue(modId, `tuning ${id}`, `"${target}.${param.key}" is already tuned by ${owner}`);
				return;
			}
			const min = Math.max(tunable.min, param.min ?? tunable.min);
			const max = Math.min(tunable.max, param.max ?? tunable.max);
			if (min > max) {
				reportFoliumIssue(modId, `tuning ${id}`, `"${param.key}" range does not overlap ${target}'s [${tunable.min}, ${tunable.max}]`);
				return;
			}
			const requested = typeof param.defaultValue === "number" ? param.defaultValue : tunable.identity;
			settings.push({
				...param,
				min,
				max,
				defaultValue: Math.min(max, Math.max(min, requested))
			});
		});
		if (settings.length === 0) throw new Error(`tunings.register: no usable tunable keys for "${target}"`);
		return {
			def,
			target,
			settings,
			access: createFoliumParamAccess(`tuning:${id}`, settings)
		};
	},
	onAdd: (entry) => claimKeys(entry.def.target, entry.id, entry.def.settings.map((param) => param.key)),
	onRemove: (entry) => releaseKeys(entry.def.target, entry.id)
});
var EMPTY_TUNINGS = Object.freeze({});
var tuningCache = /* @__PURE__ */ new Map();
var readFoliumTunings = (target) => {
	const list = tuningsRegistry.list();
	const byScope = useFoliumParamStore.getState().byScope;
	const cached = tuningCache.get(target);
	if (cached && cached.list === list && cached.byScope === byScope) return cached.value;
	const merged = {};
	list.forEach((entry) => {
		if (entry.def.target !== target) return;
		const values = entry.def.access.get();
		entry.def.settings.forEach((param) => {
			const value = values[param.key];
			if (typeof value === "number") merged[param.key] = value;
		});
	});
	const value = Object.keys(merged).length > 0 ? Object.freeze(merged) : EMPTY_TUNINGS;
	tuningCache.set(target, {
		list,
		byScope,
		value
	});
	return value;
};
var subscribeTunings = (listener) => {
	const offRegistry = tuningsRegistry.subscribe(listener);
	const offStore = useFoliumParamStore.subscribe(listener);
	return () => {
		offRegistry();
		offStore();
	};
};
/** What a builtin mode reads every render: `{ [tunableKey]: value }` from every tuning targeting it. */
var useFoliumTunings = (target) => (0, import_react.useSyncExternalStore)(subscribeTunings, () => readFoliumTunings(target), () => readFoliumTunings(target));
//#endregion
//#region src/components/visualizer/sonnet/types.ts
var SONNET_TRANSITION_KINDS = [
	"fast-blur",
	"mono-glitch",
	"camera-pull"
];
//#endregion
//#region src/components/visualizer/sonnet/sonnetSemantic.ts
var getGraphemeRanges = (text) => {
	let cursor = 0;
	return splitLyricGraphemes(text).map((grapheme) => {
		const range = {
			start: cursor,
			end: cursor + grapheme.length
		};
		cursor = range.end;
		return range;
	});
};
var timingForRange = (line, startOffset, endOffset, timeline, ranges) => {
	const graphemes = ranges.flatMap((range, index) => range.end > startOffset && range.start < endOffset ? [index] : []).map((index) => timeline[index]).filter(Boolean);
	return {
		graphemes,
		wordIndices: [...new Set(graphemes.flatMap((item) => typeof item.wordIndex === "number" ? [item.wordIndex] : []))],
		startTime: graphemes[0]?.startTime ?? line.startTime,
		endTime: graphemes[graphemes.length - 1]?.endTime ?? line.endTime
	};
};
var buildSonnetSemanticSegments = (line) => {
	if (!line.fullText) return [];
	const timeline = buildLineGraphemeTimeline(line);
	const ranges = getGraphemeRanges(line.fullText);
	const parts = segmentLyricWords(line);
	const segments = parts.map((part, index) => {
		const startOffset = part.index;
		const endOffset = parts[index + 1]?.index ?? line.fullText.length;
		return {
			text: line.fullText.slice(startOffset, endOffset),
			startOffset,
			endOffset,
			...timingForRange(line, startOffset, endOffset, timeline, ranges),
			isWordLike: part.isWordLike
		};
	});
	const sticky = [];
	for (const segment of segments) {
		const previous = sticky[sticky.length - 1];
		if (previous && !segment.isWordLike && !/^\s+$/u.test(segment.text)) {
			previous.text += segment.text;
			previous.endOffset = segment.endOffset;
			previous.endTime = Math.max(previous.endTime, segment.endTime);
			previous.graphemes.push(...segment.graphemes);
			previous.wordIndices = [.../* @__PURE__ */ new Set([...previous.wordIndices, ...segment.wordIndices])];
		} else sticky.push({
			...segment,
			graphemes: [...segment.graphemes],
			wordIndices: [...segment.wordIndices]
		});
	}
	return sticky;
};
//#endregion
//#region src/components/visualizer/sonnet/sonnetProgram.ts
var SONNET_SHOT_KINDS = [
	"editorial-column",
	"type-impact",
	"fragment-collage",
	"tracking-ribbon",
	"mask-reveal",
	"poster-blocks",
	"quiet-tableau"
];
var resolveSonnetDebugShotKind = () => null;
var clamp = (value, min, max) => Math.min(max, Math.max(min, value));
var median = (values) => {
	if (values.length === 0) return .5;
	const sorted = [...values].sort((a, b) => a - b);
	const middle = Math.floor(sorted.length / 2);
	return sorted.length % 2 === 0 ? ((sorted[middle - 1] ?? sorted[middle]) + sorted[middle]) / 2 : sorted[middle];
};
var resolveSonnetParagraphGapThreshold = (lines) => {
	return clamp(median(lines.slice(1).map((line, index) => line.startTime - Math.min(getLineRenderEndTime(lines[index]), line.startTime)).filter((gap) => gap > 0)) * 2.5, 1.25, 3.5);
};
var metadataChanged = (previous, next) => previous.blockIndex !== void 0 && next.blockIndex !== void 0 && previous.blockIndex !== next.blockIndex || previous.songPart !== void 0 && next.songPart !== void 0 && previous.songPart !== next.songPart;
var splitOversizedDraft = (draft) => {
	const output = [];
	let remaining = draft.lines;
	let boundary = draft.boundary;
	let loopGuard = 0;
	while (remaining.length > 6 || remaining.length > 1 && remaining.at(-1).renderEndTime - remaining[0].line.startTime > 18) {
		if (loopGuard++ > 1e3) {
			console.error("splitOversizedDraft: Infinite loop detected, breaking");
			break;
		}
		const rawSplitIndex = remaining.slice(2, -1).map((line, offset) => ({
			splitIndex: offset + 2,
			gap: line.line.startTime - remaining[offset + 1].renderEndTime
		})).filter((c) => !Number.isNaN(c.gap)).sort((a, b) => b.gap - a.gap)[0]?.splitIndex ?? Math.min(4, remaining.length - 1);
		const splitIndex = Math.max(1, rawSplitIndex);
		output.push({
			lines: remaining.slice(0, splitIndex),
			boundary
		});
		remaining = remaining.slice(splitIndex);
		boundary = output.at(-1).lines.length >= 6 ? "line-cap" : "duration-cap";
	}
	output.push({
		lines: remaining,
		boundary
	});
	return output;
};
var classifyParagraph = (lines, index, total) => {
	if (lines.some((item) => item.line.isChorus || /chorus|副歌/i.test(item.line.songPart ?? ""))) return "chorus";
	if (lines.some((item) => /bridge|break|間奏|ブリッジ/i.test(item.line.songPart ?? ""))) return "break";
	if (index === total - 1) return "outro";
	const duration = lines.at(-1).renderEndTime - lines[0].line.startTime;
	const segmentCount = lines.reduce((sum, line) => sum + line.segments.filter((segment) => segment.isWordLike).length, 0);
	const punctuationCount = lines.reduce((sum, line) => sum + (line.line.fullText.match(/[!?！？…]/g)?.length ?? 0), 0);
	if (duration <= 3.5 || segmentCount <= 3) return "breath";
	if (punctuationCount >= 2 || segmentCount / Math.max(duration, 1) > 2.5) return "lift";
	return "verse";
};
var chooseWithoutRepeat = (choices, seed, previous) => {
	const start = hashVisualizerSeed(seed) % choices.length;
	for (let offset = 0; offset < choices.length; offset += 1) {
		const candidate = choices[(start + offset) % choices.length];
		if (candidate !== previous) return candidate;
	}
	return choices[start];
};
var buildCues = (lines) => {
	const segments = lines.flatMap((line) => line.segments).filter((segment) => segment.text.length > 0);
	return segments.map((segment, index) => ({
		at: segment.startTime,
		duration: Math.max(.08, segment.endTime - segment.startTime),
		kind: index === segments.length - 1 ? "accent" : "enter",
		segmentStart: index,
		segmentEnd: index + 1
	}));
};
var groupShotLines = (lines) => {
	const groups = [];
	let currentGroup = [];
	let groupStartTime = 0;
	for (let index = 0; index < lines.length; index += 1) {
		const line = lines[index];
		if (currentGroup.length === 0) {
			currentGroup.push(line);
			groupStartTime = line.line.startTime;
		} else {
			const durationSoFar = line.renderEndTime - groupStartTime;
			if (currentGroup.length < 4 && durationSoFar <= 6) currentGroup.push(line);
			else {
				groups.push(currentGroup);
				currentGroup = [line];
				groupStartTime = line.line.startTime;
			}
		}
	}
	if (currentGroup.length > 0) groups.push(currentGroup);
	return groups;
};
var buildShots = (lines, kind, paragraphIndex, seed, previousKind) => {
	let lastKind = previousKind;
	return groupShotLines(lines).map((group, shotIndex) => {
		const signature = group.map((item) => item.line.fullText).join("|");
		const debugShotKind = resolveSonnetDebugShotKind();
		let shotKind = debugShotKind ?? chooseWithoutRepeat(SONNET_SHOT_KINDS, `${seed}:${paragraphIndex}:${shotIndex}:${signature}`, lastKind);
		const wordCount = group.reduce((sum, item) => sum + item.segments.filter((s) => s.isWordLike).length, 0);
		if (debugShotKind === null) {
			if (kind === "breath" && shotIndex === 0 && wordCount <= 2) shotKind = "quiet-tableau";
			if (kind === "chorus" && shotKind === "quiet-tableau") shotKind = "type-impact";
		}
		lastKind = shotKind;
		const random = hashVisualizerSeed(`${seed}:${paragraphIndex}:${shotIndex}:camera`);
		const zoomRandom = (random >>> 16 & 255) / 255;
		const zoomBase = shotKind === "poster-blocks" ? 1.02 : shotKind === "quiet-tableau" ? 1.12 : 1.22;
		const zoomSpan = shotKind === "poster-blocks" ? .16 : shotKind === "quiet-tableau" ? .2 : .26;
		return {
			id: `p${paragraphIndex}-s${shotIndex}`,
			kind: shotKind,
			startTime: group[0].line.startTime,
			endTime: group.at(-1).renderEndTime,
			lineIndices: group.map((item) => item.sourceIndex),
			cues: buildCues(group),
			camera: {
				x: ((random & 255) / 255 - .5) * .18,
				y: ((random >>> 8 & 255) / 255 - .5) * .14,
				zoom: zoomBase + zoomRandom * zoomSpan,
				rotation: ((random >>> 24 & 255) / 255 - .5) * .08
			}
		};
	});
};
var compileSonnetProgram = (lines, seed = "sonnet") => {
	const compiled = lines.map((line, sourceIndex) => ({
		sourceIndex,
		line,
		renderEndTime: Math.max(line.startTime, Math.min(getLineRenderEndTime(line), lines[sourceIndex + 1]?.startTime ?? Number.POSITIVE_INFINITY)),
		segments: buildSonnetSemanticSegments(line)
	}));
	const paragraphGapThreshold = resolveSonnetParagraphGapThreshold(lines);
	const drafts = [];
	let current = {
		lines: [],
		boundary: "song-start"
	};
	compiled.forEach((line, index) => {
		const previous = compiled[index - 1];
		const gap = previous ? line.line.startTime - previous.renderEndTime : 0;
		const boundary = previous && metadataChanged(previous.line, line.line) ? "metadata" : previous && gap >= paragraphGapThreshold ? "time-gap" : null;
		if (boundary && current.lines.length > 0) {
			drafts.push(...splitOversizedDraft(current));
			current = {
				lines: [],
				boundary
			};
		}
		current.lines.push(line);
	});
	if (current.lines.length > 0) drafts.push(...splitOversizedDraft(current));
	const resolvedSeed = String(seed);
	let previousShot = null;
	let previousTransition = null;
	return {
		version: 1,
		seed: resolvedSeed,
		paragraphGapThreshold,
		paragraphs: drafts.map((draft, index) => {
			const kind = classifyParagraph(draft.lines, index, drafts.length);
			const shots = buildShots(draft.lines, kind, index, resolvedSeed, previousShot);
			previousShot = shots.at(-1)?.kind ?? previousShot;
			const next = drafts[index + 1];
			const endTime = draft.lines.at(-1).renderEndTime;
			const gap = next ? next.lines[0].line.startTime - endTime : 0;
			const availableTransitions = [...SONNET_TRANSITION_KINDS];
			const transitionKind = next ? chooseWithoutRepeat(availableTransitions, `${resolvedSeed}:${index}:transition`, previousTransition) : null;
			if (transitionKind) previousTransition = transitionKind;
			const transitionDuration = next ? Math.min(.3, Math.max(.16, gap > 0 ? gap * .5 : .2)) : 0;
			const transitionEndTime = next?.lines[0].line.startTime ?? endTime;
			return {
				id: `sonnet-p${index}`,
				kind,
				boundary: draft.boundary,
				startTime: draft.lines[0].line.startTime,
				endTime,
				lines: draft.lines,
				shots,
				transitionOut: transitionKind ? {
					kind: transitionKind,
					startTime: Math.max(draft.lines[0].line.startTime, transitionEndTime - transitionDuration),
					endTime: transitionEndTime
				} : null
			};
		})
	};
};
var findSonnetParagraphIndexAtTime = (program, time) => {
	for (let index = program.paragraphs.length - 1; index >= 0; index -= 1) if (time >= program.paragraphs[index].startTime) return index;
	return 0;
};
//#endregion
//#region src/components/visualizer/sonnet/VisualizerSonnet.tsx
var VisualizerSonnet_exports = /* @__PURE__ */ __exportAll({ default: () => VisualizerSonnet });
var EMPTY_SONNET_LINES = [];
var VisualizerSonnet = (props) => {
	const { currentTime, currentLineIndex, lines, theme, audioPower, audioBands, showText = true, lyricsFontScale = 1, staticMode = false, paused = false, seed = "sonnet", songTitle, songArtist, songAlbum, isPlayerChromeHidden = false, hideTranslationSubtitle = false, subtitleOverlayLayout, subtitleTheme, subtitleFontScale, subtitleOverlayOpacity, subtitleOverlayBackground, subtitleUpcomingLyricsBlur, background, isPreviewMode = false, sonnetTuning = DEFAULT_SONNET_TUNING } = props;
	const transparentBackground = background?.transparent ?? false;
	const { t } = useTranslation();
	const modulation = useFoliumTunings("sonnet");
	const hostRef = (0, import_react.useRef)(null);
	const pausedRef = (0, import_react.useRef)(paused);
	pausedRef.current = paused;
	const sonnetTuningRef = (0, import_react.useRef)(sonnetTuning);
	sonnetTuningRef.current = sonnetTuning;
	const renderQuality = useLyricRenderQuality(sonnetTuning.render);
	const renderScale = isPreviewMode ? 1 : renderQuality.scale;
	const antialiasMode = isPreviewMode ? "auto" : renderQuality.antialias;
	const antialias = resolveLyricAntialias(antialiasMode, !sonnetTuning.postProcessEnabled);
	const renderScaleRef = (0, import_react.useRef)(renderScale);
	renderScaleRef.current = renderScale;
	const smartBeatEnabled = useVisualizerSettingsStore((state) => smartBeatActive(state.smartBeat));
	const smartBeatEnabledRef = (0, import_react.useRef)(smartBeatEnabled);
	smartBeatEnabledRef.current = smartBeatEnabled;
	const latestSongMetadataRef = (0, import_react.useRef)({
		title: songTitle,
		artist: songArtist,
		album: songAlbum
	});
	latestSongMetadataRef.current = {
		title: songTitle,
		artist: songArtist,
		album: songAlbum
	};
	const [runtimeFailed, setRuntimeFailed] = (0, import_react.useState)(false);
	const committedSong = useVisualizerSongCommit({
		seed,
		lines,
		currentTime,
		readyGraceMs: 3e3
	});
	const committedSeed = committedSong.seed;
	const committedLines = committedSong.lines;
	const isInstrumental = committedSong.isInstrumental;
	const virtualLines = (0, import_react.useMemo)(() => {
		if (!isInstrumental) return EMPTY_SONNET_LINES;
		const generated = [];
		for (let i = 0; i < 60; i++) generated.push({
			id: `virtual-staff-${i}`,
			startTime: i * 8,
			endTime: i * 8 + 6,
			fullText: "♪",
			words: [],
			isChorus: false
		});
		return generated;
	}, [isInstrumental]);
	const programLines = showText ? committedLines.length > 0 ? committedLines : virtualLines : EMPTY_SONNET_LINES;
	const program = (0, import_react.useMemo)(() => compileSonnetProgram(programLines, committedSeed), [programLines, committedSeed]);
	const { activeLine, recentCompletedLine, nextLines } = useVisualizerRuntime({
		currentTime,
		currentLineIndex,
		lines,
		getLineEndTime: getLineRenderEndTime
	});
	const songContext = (0, import_react.useMemo)(() => ({
		seed: committedSeed,
		program,
		theme
	}), [
		committedSeed,
		program,
		theme
	]);
	const runtimeRef = useVisualizerPixiHost({
		hostRef,
		label: "Sonnet",
		rebuildKey: [
			currentTime,
			lyricsFontScale,
			sonnetTuning.textureResolution,
			antialias,
			antialiasMode,
			sonnetTuning.showOnlyText,
			sonnetTuning.showBackgroundDecor,
			staticMode,
			transparentBackground
		],
		song: songContext,
		create: async (host, song, signal) => {
			const { SonnetPixiRuntime } = await __vitePreload(async () => {
				const { SonnetPixiRuntime } = await import("./createSonnetPixiRuntime-_VOBt4JU.js");
				return { SonnetPixiRuntime };
			}, __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64]));
			const metadata = latestSongMetadataRef.current;
			const runtime = await SonnetPixiRuntime.create({
				host,
				songSeed: song.seed,
				program: song.program,
				theme: song.theme,
				tuning: sonnetTuningRef.current,
				renderScale: renderScaleRef.current,
				antialias,
				antialiasMode,
				smartBeatEnabled: smartBeatEnabledRef.current,
				currentTime,
				audioPower,
				audioBands,
				lyricsFontScale,
				staticMode,
				transparentBackground,
				paused: pausedRef.current,
				songTitle: metadata.title,
				songArtist: metadata.artist,
				songAlbum: metadata.album,
				signal,
				modulation
			});
			runtime.setSongMetadata(latestSongMetadataRef.current);
			runtime.setTuning(sonnetTuningRef.current);
			runtime.setRenderScale(renderScaleRef.current);
			runtime.setSmartBeatEnabled(smartBeatEnabledRef.current);
			runtime.setPaused(pausedRef.current);
			return runtime;
		},
		swap: (runtime, song, signal) => runtime.swapSong(song, signal),
		destroy: (runtime) => runtime.destroy(),
		onFailedChange: setRuntimeFailed
	});
	(0, import_react.useEffect)(() => {
		runtimeRef.current?.setSongMetadata(latestSongMetadataRef.current);
	}, [
		songAlbum,
		songArtist,
		songTitle
	]);
	(0, import_react.useEffect)(() => {
		runtimeRef.current?.setPaused(paused);
	}, [paused]);
	(0, import_react.useEffect)(() => {
		runtimeRef.current?.setTuning(sonnetTuning);
	}, [sonnetTuning]);
	(0, import_react.useEffect)(() => {
		runtimeRef.current?.setRenderScale(renderScale);
	}, [renderScale]);
	(0, import_react.useEffect)(() => {
		runtimeRef.current?.setSmartBeatEnabled(smartBeatEnabled);
	}, [smartBeatEnabled]);
	(0, import_react.useEffect)(() => {
		runtimeRef.current?.setModulation(modulation);
	}, [modulation]);
	(0, import_react.useEffect)(() => currentTime.on("change", () => {
		if (paused) runtimeRef.current?.renderOnce();
	}), [currentTime, paused]);
	const fallbackFontFamily = resolveThemeFontStack(theme);
	const fallbackFontWeight = resolveThemeFontWeight(theme, 600);
	const creditsRecentCompletedLine = recentCompletedLine === lines.at(-1) ? null : recentCompletedLine;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(VisualizerShell, {
		theme,
		audioPower,
		audioBands,
		sharedProps: props,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "pointer-events-none absolute inset-0 z-10 overflow-hidden",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				ref: hostRef,
				className: "absolute inset-0 z-10",
				"aria-hidden": "true"
			}), (runtimeFailed || program.paragraphs.length === 0) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute inset-0 flex items-center justify-center px-10 text-center transition-opacity duration-300",
				style: {
					color: theme.primaryColor,
					fontFamily: fallbackFontFamily,
					fontWeight: fallbackFontWeight,
					fontSize: `clamp(2rem, ${5.4 * lyricsFontScale}vw, 5.6rem)`
				},
				children: showText && !isInstrumental ? activeLine?.fullText || t("ui.waitingForMusic") : null
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VisualizerSubtitleOverlay, {
			showText,
			activeLine,
			recentCompletedLine: creditsRecentCompletedLine,
			nextLines,
			theme,
			subtitleTheme,
			translationFontSize: `clamp(${1.05 * lyricsFontScale}rem, ${2.2 * lyricsFontScale}vw, ${1.25 * lyricsFontScale}rem)`,
			upcomingFontSize: `clamp(${.9 * lyricsFontScale}rem, ${1.8 * lyricsFontScale}vw, ${1.05 * lyricsFontScale}rem)`,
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
export { VisualizerSonnet as default, findSonnetParagraphIndexAtTime as n, SONNET_TRANSITION_KINDS as r, VisualizerSonnet_exports as t };
