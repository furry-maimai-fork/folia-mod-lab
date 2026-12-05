import { c as isBlob, l as setStatusMessage, n as removeFromCache, p as config_default, r as saveToCache, t as getFromCache, u as create } from "./db-BxgqjJGa.js";
import { a as setStoredBoolean, i as removeStoredKey, n as getStoredString, o as setStoredString, t as getStoredBoolean } from "./storagePrimitives-BVqCqepy.js";
//#region src/utils/appPlaybackGuards.ts
var isNavidromePlaybackSong = (song) => {
	return Boolean(song && song.isNavidrome === true);
};
var resolveNavidromePlaybackCarrier = (song) => {
	if (!song) return null;
	const candidate = song;
	if (candidate.navidromeData && candidate.navidromeData.isNavidrome === true) return candidate.navidromeData;
	if (candidate.isNavidrome === true && candidate.navidromeData) return candidate;
	return null;
};
var isLocalPlaybackSong = (song) => {
	return Boolean(song && !isNavidromePlaybackSong(song) && (song.isLocal === true || Boolean(song.localRef?.songId)));
};
var isStagePlaybackSong = (song) => {
	return Boolean(song && (song.sourceRef?.kind === "stage" || song.isStage === true));
};
var getPlaybackSourceRef = (song) => {
	if (song.sourceRef) return song.sourceRef;
	if (isStagePlaybackSong(song)) return {
		kind: "stage",
		mediaId: String(song.id)
	};
	if (isLocalPlaybackSong(song)) return {
		kind: "local",
		mediaId: song.localRef.songId
	};
	if (isNavidromePlaybackSong(song)) {
		const carrier = resolveNavidromePlaybackCarrier(song);
		return {
			kind: "navidrome",
			mediaId: String(carrier?.navidromeData.id || song.id)
		};
	}
	const isLegacyCloudSong = song.sourceType === "cloud" || song.t === 1 || song.t === 2;
	return {
		kind: "online",
		providerId: song.providerId || "netease",
		mediaId: String(song.id),
		...isLegacyCloudSong ? { variant: "cloud" } : {}
	};
};
var getPlaybackSongKey = (song) => {
	const sourceRef = getPlaybackSourceRef(song);
	if (sourceRef.kind === "online") return `online:${sourceRef.providerId}:${sourceRef.mediaId}`;
	return `${sourceRef.kind}:${sourceRef.mediaId}`;
};
//#endregion
//#region src/types/onlineMusic.ts
var OnlineProviderError = class extends Error {
	constructor(code, message, providerId, cause, httpStatus, retryAfterMs) {
		super(message);
		this.code = code;
		this.providerId = providerId;
		this.cause = cause;
		this.httpStatus = httpStatus;
		this.retryAfterMs = retryAfterMs;
		this.name = "OnlineProviderError";
	}
};
//#endregion
//#region src/dev/devLaunchFlags.ts
var readPageQuery = () => {
	try {
		return typeof window === "undefined" ? "" : window.location.search;
	} catch {
		return "";
	}
};
new URLSearchParams(readPageQuery());
//#endregion
//#region src/utils/audioEffects.ts
var AUDIO_EFFECT_CONTROLS = [
	{
		id: "highpass",
		min: 20,
		max: 2e3,
		step: 1,
		neutral: 20,
		scale: "log",
		unit: "hz"
	},
	{
		id: "lowpass",
		min: 500,
		max: 2e4,
		step: 1,
		neutral: 2e4,
		scale: "log",
		unit: "hz"
	},
	{
		id: "drive",
		min: 0,
		max: 1,
		step: .01,
		neutral: 0,
		scale: "linear",
		unit: "ratio"
	},
	{
		id: "crush",
		min: 0,
		max: 1,
		step: .01,
		neutral: 0,
		scale: "linear",
		unit: "ratio",
		addsNoise: true
	},
	{
		id: "wow",
		min: 0,
		max: 1,
		step: .01,
		neutral: 0,
		scale: "linear",
		unit: "ratio"
	},
	{
		id: "noise",
		min: 0,
		max: 1,
		step: .01,
		neutral: 0,
		scale: "linear",
		unit: "ratio",
		addsNoise: true
	},
	{
		id: "width",
		min: 0,
		max: 2,
		step: .01,
		neutral: 1,
		scale: "linear",
		unit: "ratio"
	},
	{
		id: "space",
		min: 0,
		max: 1,
		step: .01,
		neutral: 0,
		scale: "linear",
		unit: "ratio"
	},
	{
		id: "punch",
		min: 0,
		max: 1,
		step: .01,
		neutral: 0,
		scale: "linear",
		unit: "ratio"
	}
];
AUDIO_EFFECT_CONTROLS.reduce((map, control) => {
	map[control.id] = control;
	return map;
}, {});
var DEFAULT_AUDIO_EFFECT_SETTINGS = AUDIO_EFFECT_CONTROLS.reduce((settings, control) => {
	settings[control.id] = control.neutral;
	return settings;
}, {});
var clampEffectValue = (control, value) => {
	const parsed = typeof value === "number" ? value : Number(value);
	if (!Number.isFinite(parsed)) return control.neutral;
	return Math.min(control.max, Math.max(control.min, parsed));
};
var normalizeAudioEffects = (value) => {
	const candidate = value && typeof value === "object" ? value : {};
	return AUDIO_EFFECT_CONTROLS.reduce((settings, control) => {
		settings[control.id] = Object.hasOwn(candidate, control.id) ? clampEffectValue(control, candidate[control.id]) : control.neutral;
		return settings;
	}, {});
};
var areAudioEffectsEqual = (left, right) => AUDIO_EFFECT_CONTROLS.every((control) => left[control.id] === right[control.id]);
var createNeutralAudioEffects = () => ({ ...DEFAULT_AUDIO_EFFECT_SETTINGS });
//#endregion
//#region src/utils/audioPresets.ts
var withEffects = (overrides) => ({
	...DEFAULT_AUDIO_EFFECT_SETTINGS,
	...overrides
});
var AUDIO_SOUND_PRESETS = {
	flat: {
		gains: [
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0
		],
		effects: withEffects({})
	},
	lofi: {
		gains: [
			-4,
			-2,
			0,
			2,
			3,
			2,
			0,
			-3,
			-7,
			-10
		],
		effects: withEffects({
			highpass: 90,
			lowpass: 6e3,
			drive: .28,
			crush: .45,
			wow: .32,
			noise: .22,
			width: .7,
			space: .16,
			punch: .4
		})
	},
	radio: {
		gains: [
			-12,
			-8,
			-3,
			2,
			4,
			4,
			2,
			-3,
			-8,
			-12
		],
		effects: withEffects({
			highpass: 420,
			lowpass: 3800,
			drive: .42,
			crush: .3,
			wow: .1,
			noise: .2,
			width: .12,
			punch: .6
		})
	},
	hall: {
		gains: [
			1,
			1,
			0,
			0,
			0,
			0,
			1,
			1,
			1,
			0
		],
		effects: withEffects({
			lowpass: 16e3,
			width: 1.3,
			space: .55,
			punch: .15
		})
	},
	vocal: {
		gains: [
			-2,
			-1,
			0,
			2,
			4,
			4,
			3,
			1,
			0,
			-1
		],
		effects: withEffects({
			highpass: 110,
			width: .9,
			space: .08,
			punch: .35
		})
	},
	bass: {
		gains: [
			6,
			5,
			3,
			1,
			0,
			-1,
			-1,
			0,
			1,
			2
		],
		effects: withEffects({
			drive: .1,
			width: 1.15,
			punch: .45
		})
	}
};
Object.keys(AUDIO_SOUND_PRESETS);
var isAudioSoundPresetId = (value) => typeof value === "string" && Object.hasOwn(AUDIO_SOUND_PRESETS, value);
//#endregion
//#region src/utils/audioEqualizer.ts
var AUDIO_EQUALIZER_STORAGE_KEY = "audio_equalizer_settings";
var AUDIO_EQUALIZER_BANDS = [
	{
		frequency: 31,
		label: "31"
	},
	{
		frequency: 62,
		label: "62"
	},
	{
		frequency: 125,
		label: "125"
	},
	{
		frequency: 250,
		label: "250"
	},
	{
		frequency: 500,
		label: "500"
	},
	{
		frequency: 1e3,
		label: "1k"
	},
	{
		frequency: 2e3,
		label: "2k"
	},
	{
		frequency: 4e3,
		label: "4k"
	},
	{
		frequency: 8e3,
		label: "8k"
	},
	{
		frequency: 16e3,
		label: "16k"
	}
];
var AUDIO_EQUALIZER_CUSTOM_SLOT_IDS = ["custom1", "custom2"];
var AUDIO_EQUALIZER_PRESETS = Object.fromEntries(Object.entries(AUDIO_SOUND_PRESETS).map(([presetId, preset]) => [presetId, preset.gains]));
var isAudioEqualizerCustomSlotId = (value) => AUDIO_EQUALIZER_CUSTOM_SLOT_IDS.includes(value);
var getAudioEqualizerCustomSlotIndex = (slotId) => AUDIO_EQUALIZER_CUSTOM_SLOT_IDS.indexOf(slotId);
var createEmptyCustomSlot = () => ({
	gains: [...AUDIO_SOUND_PRESETS.flat.gains],
	effects: createNeutralAudioEffects()
});
var createEmptyCustomSlots = () => AUDIO_EQUALIZER_CUSTOM_SLOT_IDS.map(createEmptyCustomSlot);
var DEFAULT_AUDIO_EQUALIZER_SETTINGS = {
	enabled: false,
	gains: [...AUDIO_EQUALIZER_PRESETS.flat],
	preset: "flat",
	effects: createNeutralAudioEffects(),
	customSlots: createEmptyCustomSlots()
};
var clampGain = (value) => {
	const parsed = typeof value === "number" ? value : Number(value);
	if (!Number.isFinite(parsed)) return 0;
	return Math.min(12, Math.max(-12, parsed));
};
/** Ten gains from untrusted input: a band left out or not a finite number reads 0, each one clamped to ±12 dB. */
var normalizeAudioEqualizerGains = (value) => {
	const rawGains = Array.isArray(value) ? value : [];
	return AUDIO_EQUALIZER_BANDS.map((_, index) => clampGain(rawGains[index]));
};
var RETIRED_PRESET_IDS = ["tape", "vinyl"];
var isRetiredPresetId = (value) => typeof value === "string" && RETIRED_PRESET_IDS.includes(value);
var normalizeCustomSlot = (value) => {
	const candidate = value && typeof value === "object" ? value : {};
	return {
		gains: normalizeAudioEqualizerGains(candidate.gains),
		effects: normalizeAudioEffects(candidate.effects)
	};
};
var resolveModeId = (value, gains, effects) => {
	if (isAudioSoundPresetId(value) || isAudioEqualizerCustomSlotId(value)) return value;
	if (value === "custom" || isRetiredPresetId(value)) return "custom1";
	return Object.entries(AUDIO_SOUND_PRESETS).find(([, preset]) => preset.gains.every((gain, index) => gain === gains[index]) && areAudioEffectsEqual(preset.effects, effects))?.[0] ?? "custom1";
};
var resolveCustomSlots = (candidate, gains, effects, mode) => {
	const storedSlots = Array.isArray(candidate.customSlots) ? candidate.customSlots : null;
	const hasLegacyCustom = Array.isArray(candidate.customGains) || Boolean(candidate.customEffects && typeof candidate.customEffects === "object");
	const slots = storedSlots ? AUDIO_EQUALIZER_CUSTOM_SLOT_IDS.map((_, index) => normalizeCustomSlot(storedSlots[index])) : [hasLegacyCustom ? normalizeCustomSlot({
		gains: candidate.customGains,
		effects: candidate.customEffects
	}) : createEmptyCustomSlot(), createEmptyCustomSlot()];
	if (isRetiredPresetId(candidate.preset)) {
		slots[1] = slots[0];
		slots[0] = {
			gains: [...gains],
			effects: { ...effects }
		};
		return slots;
	}
	if (isAudioEqualizerCustomSlotId(mode) && !storedSlots && !hasLegacyCustom) slots[getAudioEqualizerCustomSlotIndex(mode)] = {
		gains: [...gains],
		effects: { ...effects }
	};
	return slots;
};
var resolveAudioEqualizerSettings = (value) => {
	if (!value || typeof value !== "object") return {
		enabled: DEFAULT_AUDIO_EQUALIZER_SETTINGS.enabled,
		gains: [...DEFAULT_AUDIO_EQUALIZER_SETTINGS.gains],
		preset: DEFAULT_AUDIO_EQUALIZER_SETTINGS.preset,
		effects: createNeutralAudioEffects(),
		customSlots: createEmptyCustomSlots()
	};
	const candidate = value;
	const gains = normalizeAudioEqualizerGains(candidate.gains);
	const storedEffects = Boolean(candidate.effects) && typeof candidate.effects === "object" ? normalizeAudioEffects(candidate.effects) : createNeutralAudioEffects();
	const preset = resolveModeId(candidate.preset, gains, storedEffects);
	const effects = storedEffects;
	return {
		enabled: candidate.enabled === true,
		gains,
		preset,
		effects,
		customSlots: resolveCustomSlots(candidate, gains, effects, preset)
	};
};
/**
* The settings a built-in sound or a saved custom slot leaves: its curve and its effects, under its id,
* and processing on unless `keepEnabled` (then the switch stays as it is). Writes no custom slot. Null
* when there is no such sound. The store's action and the Folium host layer's check of whether a write
* changes anything both read it, so the two never disagree.
*/
var planAudioSoundPreset = (settings, modeId, { keepEnabled = false } = {}) => {
	const source = isAudioEqualizerCustomSlotId(modeId) ? settings.customSlots[getAudioEqualizerCustomSlotIndex(modeId)] : isAudioSoundPresetId(modeId) ? AUDIO_SOUND_PRESETS[modeId] : void 0;
	if (!source) return null;
	return resolveAudioEqualizerSettings({
		...settings,
		enabled: keepEnabled ? settings.enabled : true,
		preset: modeId,
		gains: [...source.gains],
		effects: { ...source.effects }
	});
};
var areGainsEqual = (left, right) => left.length === right.length && left.every((gain, index) => gain === right[index]);
/** Whether two settings are the same in every field: the switch, the mode, the gains, the effects and both custom slots. */
var areAudioEqualizerSettingsEqual = (left, right) => left.enabled === right.enabled && left.preset === right.preset && areGainsEqual(left.gains, right.gains) && areAudioEffectsEqual(left.effects, right.effects) && left.customSlots.length === right.customSlots.length && left.customSlots.every((slot, index) => areGainsEqual(slot.gains, right.customSlots[index].gains) && areAudioEffectsEqual(slot.effects, right.customSlots[index].effects));
var readStoredAudioEqualizerSettings = () => {
	if (typeof window === "undefined") return resolveAudioEqualizerSettings(DEFAULT_AUDIO_EQUALIZER_SETTINGS);
	const saved = window.localStorage.getItem(AUDIO_EQUALIZER_STORAGE_KEY);
	if (!saved) return resolveAudioEqualizerSettings(DEFAULT_AUDIO_EQUALIZER_SETTINGS);
	try {
		return resolveAudioEqualizerSettings(JSON.parse(saved));
	} catch {
		return resolveAudioEqualizerSettings(DEFAULT_AUDIO_EQUALIZER_SETTINGS);
	}
};
var writeStoredAudioEqualizerSettings = (settings) => {
	if (typeof window !== "undefined") window.localStorage.setItem(AUDIO_EQUALIZER_STORAGE_KEY, JSON.stringify(settings));
};
/**
* A mod's gains as the host keeps them: ten bands (one left out reads 0), each clamped to ±12 dB like the
* window's, then rounded to 0.1 dB so the window shows no long fractions and the same curve compares the same.
*/
var normalizeAudioEqualizerModCurveGains = (gains) => normalizeAudioEqualizerGains(gains).map((gain) => {
	const rounded = Math.round(gain * 10) / 10;
	return rounded === 0 ? 0 : rounded;
});
/** Whether two curve records are the same curve: both none, or the same mod with the same gains. The name and the base are not compared. */
var areAudioEqualizerModCurvesEqual = (left, right) => {
	if (!left || !right) return left === right;
	return left.modId === right.modId && left.gains.length === right.gains.length && left.gains.every((gain, index) => gain === right.gains[index]);
};
/**
* Whether the listener's own sound is still the one a curve went on over. `base` is put through this
* build's normalization first, so an effect added since it was saved reads as neutral and is no change.
* The switch is not part of it: turning processing off and on under a curve is allowed.
*/
var isSameOwnSound = (base, settings) => {
	const then = resolveAudioEqualizerSettings({
		...settings,
		preset: base.preset,
		gains: base.gains,
		effects: base.effects
	});
	return then.preset === settings.preset && then.gains.length === settings.gains.length && then.gains.every((gain, index) => gain === settings.gains[index]) && areAudioEffectsEqual(then.effects, settings.effects);
};
/**
* The window's "save to custom N": that slot becomes the curve with the listener's current effects and is
* chosen, the other slot and the switch stay as they are.
*/
var saveAudioEqualizerModCurveToSlot = (settings, curve, slotId) => {
	const slotIndex = getAudioEqualizerCustomSlotIndex(slotId);
	return resolveAudioEqualizerSettings({
		...settings,
		preset: slotId,
		gains: [...curve.gains],
		effects: { ...settings.effects },
		customSlots: settings.customSlots.map((slot, index) => index === slotIndex ? {
			gains: [...curve.gains],
			effects: { ...settings.effects }
		} : slot)
	});
};
/** The stored form of a curve: JSON with a version, so a later build's value is told apart from a broken one. */
var serializeAudioEqualizerModCurve = (curve) => JSON.stringify({
	v: 1,
	modId: curve.modId,
	modName: curve.modName,
	gains: curve.gains,
	base: {
		preset: curve.base.preset,
		gains: curve.base.gains,
		effects: curve.base.effects
	}
});
var isPlainObject = (value) => typeof value === "object" && value !== null && !Array.isArray(value);
/** Reads a stored curve (see StoredAudioEqualizerModCurve). Throws nothing. */
var parseStoredAudioEqualizerModCurve = (raw) => {
	let parsed;
	try {
		parsed = JSON.parse(raw);
	} catch {
		return { drop: true };
	}
	if (!isPlainObject(parsed)) return { drop: true };
	if (parsed.v !== 1) return {
		ignore: true,
		version: parsed.v
	};
	const { modId, modName, gains, base } = parsed;
	if (typeof modId !== "string" || modId === "" || !Array.isArray(gains) || !isPlainObject(base)) return { drop: true };
	const { preset, gains: baseGains, effects } = base;
	if (!(isAudioSoundPresetId(preset) || isAudioEqualizerCustomSlotId(preset)) || !Array.isArray(baseGains) || !isPlainObject(effects)) return { drop: true };
	return { curve: {
		modId,
		modName: typeof modName === "string" && modName !== "" ? modName : modId,
		gains: normalizeAudioEqualizerModCurveGains(gains),
		base: {
			preset,
			gains: normalizeAudioEqualizerGains(baseGains),
			effects: normalizeAudioEffects(effects)
		}
	} };
};
//#endregion
//#region src/utils/loopMode.ts
/**
* 循环按钮显示、各处读到的循环模式。私人 FM 里单曲循环照常生效，列表循环没有可绕回的队首，
* 显示为不循环；存着的偏好不变，退出 FM 后原样回来（#1225）。
*/
var shownLoopMode = (loopMode, isFmMode) => isFmMode && loopMode === "all" ? "off" : loopMode;
/** 按一下循环按钮之后的模式：不循环 → 列表循环 → 单曲循环 → 不循环；私人 FM 里跳过列表循环，从显示的模式往下走。 */
var nextLoopMode = (loopMode, isFmMode) => {
	const shown = shownLoopMode(loopMode, isFmMode);
	if (shown === "off") return isFmMode ? "one" : "all";
	return shown === "all" ? "one" : "off";
};
//#endregion
//#region src/stores/useAudioSettingsStore.ts
var ENABLE_MEDIA_CACHE_KEY = "folia_enable_media_cache";
/** What the toggle used to write to, before it was corrected to the prefixed key above. */
var LEGACY_ENABLE_MEDIA_CACHE_KEY = "enable_media_cache";
var MEDIA_CACHE_LIMIT_GB_KEY = "folia_media_cache_limit_gb";
/** Lab switch: start the restored last session playing instead of waiting for a press. */
var AUTO_PLAY_ON_LAUNCH_KEY = "folia_auto_play_on_launch";
var ENABLE_TRANSCODE_FALLBACK_KEY = "folia_enable_transcode_fallback";
/** Whether finished plays of online NetEase tracks are reported to the signed-in account. */
var NETEASE_SCROBBLE_KEY = "folia_netease_scrobble";
var PLAYBACK_REPORT_KEY_PREFIX = "folia_playback_report:";
var LEGACY_PLAYBACK_REPORT_KEYS = { netease: NETEASE_SCROBBLE_KEY };
var writeStoredPlaybackReport = (providerId, enable) => {
	const legacyKey = LEGACY_PLAYBACK_REPORT_KEYS[providerId];
	if (legacyKey) setStoredBoolean(legacyKey, enable);
	else setStoredBoolean(PLAYBACK_REPORT_KEY_PREFIX + providerId, enable);
};
/** Whether pause fades out and resume fades in (services/playbackFade). On unless switched off. */
var PLAYBACK_FADE_KEY = "folia_playback_fade_enabled";
/**
* Whether a song that cannot be played for an account restriction or an unknown reason counts down to
* a skip, like a taken-down one (services/onlineMusic/failure/onlineFailureCase). Off unless asked for.
*/
var AUTO_SKIP_UNPLAYABLE_KEY = "folia_auto_skip_unplayable";
/**
* 「一轮不重复」：打乱队列、合集与歌手页的随机播放按轮洗，一轮里听过的歌排到后面，列表循环时整轮听完自动重洗
* （components/app/playback/shuffle）。关着时洗牌与原来一样。默认关。
*/
var SHUFFLE_ROUND_NO_REPEAT_KEY = "folia_shuffle_round_no_repeat";
/**
* Folium 1.7: the equalizer curve a mod put in place over the listener's own sound (utils/audioEqualizerModCurve.ts),
* removed when the listener's own sound plays again. audio_equalizer_settings never holds it.
*/
var AUDIO_EQUALIZER_MOD_CURVE_KEY = "folia_audio_equalizer_mod_curve";
var resolveStoredAudioQuality = (saved) => saved === "standard" || saved === "ultra" || saved === "lossless" || saved === "hires" ? saved : "high";
/**
* Reads the media cache toggle, honouring the key its own setter used to write to.
*
* The setter wrote a bare 'enable_media_cache' while startup read the folia-prefixed key, so the
* setting silently reverted to off on every restart. Anyone who switched it on has their real
* preference sitting under the legacy key, and simply correcting the setter would throw that
* away once more - so read it as a fallback and promote it to the canonical key.
*/
var readStoredEnableMediaCache = () => {
	if (typeof window === "undefined") return false;
	const canonical = localStorage.getItem(ENABLE_MEDIA_CACHE_KEY);
	if (canonical !== null) return canonical === "true";
	const legacy = localStorage.getItem(LEGACY_ENABLE_MEDIA_CACHE_KEY);
	if (legacy === null) return false;
	localStorage.setItem(ENABLE_MEDIA_CACHE_KEY, legacy);
	return legacy === "true";
};
var readStoredMediaCacheLimitGb = () => {
	if (typeof window === "undefined") return 5;
	const saved = localStorage.getItem(MEDIA_CACHE_LIMIT_GB_KEY);
	const parsed = saved === null ? NaN : Number(saved);
	return Number.isFinite(parsed) && parsed >= 0 ? parsed : 5;
};
var readStoredAudioQuality = () => {
	if (typeof window === "undefined") return "high";
	const saved = localStorage.getItem("default_audio_quality");
	const quality = resolveStoredAudioQuality(saved);
	if (saved === "exhigh") localStorage.setItem("default_audio_quality", "high");
	return quality;
};
var readStoredQueueAddBehavior = () => {
	if (typeof window === "undefined") return "append";
	return localStorage.getItem("queue_add_behavior") === "next" ? "next" : "append";
};
var readStoredAudioOutputDeviceId = () => {
	if (typeof window === "undefined") return "";
	return localStorage.getItem("audio_output_device_id") ?? "";
};
var readStoredLoopMode = () => {
	if (typeof window === "undefined") return "off";
	const saved = localStorage.getItem("player_loop_mode");
	return saved === "all" || saved === "one" ? saved : "off";
};
/**
* The mod curve kept from the last run, checked against the listener's own sound: one saved by a later
* version is left in place unused (going back to that version finds it again), a broken one is removed, and
* so is one whose base the listener's sound no longer matches (it was changed where nothing ended the curve,
* an older version for one: the listener has chosen since).
*/
var readStoredAudioEqualizerModCurve = (settings) => {
	const raw = getStoredString(AUDIO_EQUALIZER_MOD_CURVE_KEY, "");
	if (!raw) return null;
	const stored = parseStoredAudioEqualizerModCurve(raw);
	if ("ignore" in stored) {
		console.info(`[AudioEqualizer] kept a mod curve saved by a later version (v=${String(stored.version)}); not used here`);
		return null;
	}
	if ("drop" in stored) {
		console.info("[AudioEqualizer] dropped a stored mod curve that could not be read");
		removeStoredKey(AUDIO_EQUALIZER_MOD_CURVE_KEY);
		return null;
	}
	if (!isSameOwnSound(stored.curve.base, settings)) {
		console.info(`[AudioEqualizer] dropped the curve of ${stored.curve.modId}: your own sound changed since it was applied`);
		removeStoredKey(AUDIO_EQUALIZER_MOD_CURVE_KEY);
		return null;
	}
	return stored.curve;
};
var writeStoredAudioEqualizerModCurve = (curve) => {
	if (curve) setStoredString(AUDIO_EQUALIZER_MOD_CURVE_KEY, serializeAudioEqualizerModCurve(curve));
	else removeStoredKey(AUDIO_EQUALIZER_MOD_CURVE_KEY);
};
var USER_ORIGIN = { kind: "user" };
var COMMAND_ORIGIN = { kind: "command" };
var HOST_ORIGIN = { kind: "host" };
var readStoredVolume = () => {
	if (typeof window === "undefined") return 1;
	const saved = localStorage.getItem("player_volume");
	const parsed = saved !== null ? parseFloat(saved) : 1;
	return Number.isFinite(parsed) ? parsed : 1;
};
var commitAudioEqualizerChange = (get, set, settings, curve, origin) => {
	const current = get();
	const settingsChanged = !areAudioEqualizerSettingsEqual(settings, current.audioEqualizerSettings);
	const curveChanged = !areAudioEqualizerModCurvesEqual(curve, current.audioEqualizerModCurve);
	if (!settingsChanged && !curveChanged) return false;
	if (settingsChanged) writeStoredAudioEqualizerSettings(settings);
	if (curveChanged) writeStoredAudioEqualizerModCurve(curve);
	set({
		...settingsChanged ? { audioEqualizerSettings: settings } : {},
		...curveChanged ? {
			audioEqualizerModCurve: curve,
			audioEqualizerModCurveSuspended: false
		} : {},
		audioEqualizerChangeOrigin: origin
	});
	return true;
};
var initialAudioEqualizerSettings = readStoredAudioEqualizerSettings();
var useAudioSettingsStore = create((set, get) => ({
	audioQuality: readStoredAudioQuality(),
	enableMediaCache: readStoredEnableMediaCache(),
	mediaCacheLimitGb: readStoredMediaCacheLimitGb(),
	queueAddBehavior: readStoredQueueAddBehavior(),
	autoPlayOnLaunch: getStoredBoolean(AUTO_PLAY_ON_LAUNCH_KEY, false),
	enableTranscodeFallback: getStoredBoolean(ENABLE_TRANSCODE_FALLBACK_KEY, typeof window !== "undefined" && Boolean(window.electron?.requestTranscodeFallback)),
	playbackReportEnabled: { netease: getStoredBoolean(NETEASE_SCROBBLE_KEY, false) },
	playbackFadeEnabled: getStoredBoolean(PLAYBACK_FADE_KEY, true),
	autoSkipUnplayable: getStoredBoolean(AUTO_SKIP_UNPLAYABLE_KEY, false),
	shuffleRoundNoRepeat: getStoredBoolean(SHUFFLE_ROUND_NO_REPEAT_KEY, false),
	audioOutputDeviceId: readStoredAudioOutputDeviceId(),
	audioEqualizerSettings: initialAudioEqualizerSettings,
	audioEqualizerModCurve: readStoredAudioEqualizerModCurve(initialAudioEqualizerSettings),
	audioEqualizerModCurveSuspended: false,
	audioEqualizerChangeOrigin: HOST_ORIGIN,
	isAudioEqualizerOpen: false,
	volume: readStoredVolume(),
	isMuted: getStoredBoolean("player_is_muted", false),
	loopMode: readStoredLoopMode(),
	setAudioQuality: (quality) => {
		if (typeof window !== "undefined") localStorage.setItem("default_audio_quality", quality);
		set({ audioQuality: quality });
	},
	handleToggleMediaCache: (enable) => {
		setStoredBoolean(ENABLE_MEDIA_CACHE_KEY, enable);
		set({ enableMediaCache: enable });
	},
	handleSetMediaCacheLimitGb: (gigabytes) => {
		const next = Number.isFinite(gigabytes) && gigabytes >= 0 ? gigabytes : 5;
		if (typeof window !== "undefined") localStorage.setItem(MEDIA_CACHE_LIMIT_GB_KEY, String(next));
		set({ mediaCacheLimitGb: next });
	},
	handleSetQueueAddBehavior: (behavior) => {
		if (typeof window !== "undefined") localStorage.setItem("queue_add_behavior", behavior);
		set({ queueAddBehavior: behavior });
		setStatusMessage({
			type: "info",
			text: config_default.t("notifications." + (behavior === "next" ? "queueInsertNext" : "queueAppend"))
		});
	},
	handleToggleAutoPlayOnLaunch: (enable) => {
		setStoredBoolean(AUTO_PLAY_ON_LAUNCH_KEY, enable);
		set({ autoPlayOnLaunch: enable });
		setStatusMessage({
			type: "info",
			text: config_default.t("notifications." + (enable ? "autoPlayOnLaunchOn" : "autoPlayOnLaunchOff"))
		});
	},
	handleToggleTranscodeFallback: (enable) => {
		setStoredBoolean(ENABLE_TRANSCODE_FALLBACK_KEY, enable);
		set({ enableTranscodeFallback: enable });
	},
	handleSetPlaybackReport: (providerId, enable) => {
		writeStoredPlaybackReport(providerId, enable);
		set((state) => ({ playbackReportEnabled: {
			...state.playbackReportEnabled,
			[providerId]: enable
		} }));
	},
	handleTogglePlaybackFade: (enable) => {
		setStoredBoolean(PLAYBACK_FADE_KEY, enable);
		set({ playbackFadeEnabled: enable });
	},
	handleToggleAutoSkipUnplayable: (enable) => {
		setStoredBoolean(AUTO_SKIP_UNPLAYABLE_KEY, enable);
		set({ autoSkipUnplayable: enable });
	},
	handleToggleShuffleRoundNoRepeat: (enable) => {
		setStoredBoolean(SHUFFLE_ROUND_NO_REPEAT_KEY, enable);
		set({ shuffleRoundNoRepeat: enable });
	},
	handleSetAudioOutputDeviceId: (deviceId) => {
		set({ audioOutputDeviceId: deviceId });
		if (typeof window === "undefined") return;
		if (deviceId) localStorage.setItem("audio_output_device_id", deviceId);
		else localStorage.removeItem("audio_output_device_id");
	},
	handleSetAudioEqualizerSettings: (settings, origin = USER_ORIGIN) => commitAudioEqualizerChange(get, set, resolveAudioEqualizerSettings(settings), null, origin),
	handleSetAudioEqualizerEnabled: (enabled, origin = USER_ORIGIN) => {
		const current = get();
		return commitAudioEqualizerChange(get, set, {
			...current.audioEqualizerSettings,
			enabled
		}, current.audioEqualizerModCurve, origin);
	},
	handleApplyAudioSoundPreset: (modeId, options = {}) => {
		const next = planAudioSoundPreset(get().audioEqualizerSettings, modeId, { keepEnabled: options.keepEnabled });
		if (!next) return false;
		return commitAudioEqualizerChange(get, set, next, null, options.origin ?? COMMAND_ORIGIN);
	},
	handleApplyModEqualizerCurve: ({ modId, modName, gains }) => {
		const settings = get().audioEqualizerSettings;
		return commitAudioEqualizerChange(get, set, settings, {
			modId,
			modName,
			gains: normalizeAudioEqualizerModCurveGains(gains),
			base: {
				preset: settings.preset,
				gains: [...settings.gains],
				effects: { ...settings.effects }
			}
		}, {
			kind: "mod",
			modId
		});
	},
	handleReleaseModEqualizerCurve: (origin) => {
		const current = get();
		if (!current.audioEqualizerModCurve) return false;
		return commitAudioEqualizerChange(get, set, current.audioEqualizerSettings, null, origin);
	},
	handleSaveModEqualizerCurveToSlot: (slotId) => {
		const current = get();
		if (!current.audioEqualizerModCurve) return false;
		return commitAudioEqualizerChange(get, set, saveAudioEqualizerModCurveToSlot(current.audioEqualizerSettings, current.audioEqualizerModCurve, slotId), null, USER_ORIGIN);
	},
	handleSetAudioEqualizerModCurveSuspended: (suspended) => {
		const current = get();
		const next = current.audioEqualizerModCurve ? suspended : false;
		if (next === current.audioEqualizerModCurveSuspended) return false;
		set({
			audioEqualizerModCurveSuspended: next,
			audioEqualizerChangeOrigin: HOST_ORIGIN
		});
		return true;
	},
	openAudioEqualizer: () => set({ isAudioEqualizerOpen: true }),
	closeAudioEqualizer: () => set({ isAudioEqualizerOpen: false }),
	handleSetVolume: (val) => {
		if (typeof window !== "undefined") localStorage.setItem("player_volume", String(val));
		set({ volume: val });
	},
	handleSetMuted: (muted) => {
		if (muted === get().isMuted) return;
		setStoredBoolean("player_is_muted", muted);
		set({ isMuted: muted });
	},
	handleToggleMute: () => {
		get().handleSetMuted(!get().isMuted);
	},
	handleSetLoopMode: (mode) => {
		if (mode === get().loopMode) return;
		if (typeof window !== "undefined") localStorage.setItem("player_loop_mode", mode);
		set({ loopMode: mode });
		const loopModeKey = mode === "off" ? "loopOff" : mode === "one" ? "loopOne" : "loopAll";
		setStatusMessage({
			type: "success",
			text: config_default.t(`player.${loopModeKey}`),
			nonce: Date.now()
		});
	},
	handleToggleLoopMode: (isFmMode = false) => {
		get().handleSetLoopMode(nextLoopMode(get().loopMode, isFmMode));
	}
}));
//#endregion
//#region src/services/audioCache.ts
/**
* The ceiling the desktop cache is pruned back to after each write, in bytes.
*
* Read here rather than passed in, because every caller would otherwise have to know about a
* setting that has nothing to do with the song it is saving. Zero means the listener asked for
* no ceiling and reaches the main process unchanged.
*/
var cacheLimitBytes = () => useAudioSettingsStore.getState().mediaCacheLimitGb * 1024 * 1024 * 1024;
/**
* Names the ceiling to the main process before a source keeps a file in a cache of its own
* (`keepProviderSongAudio`): that cache is in the same budget, and the source's main entry asks
* the host to prune it without knowing the listener's setting.
*/
var announceCacheLimit = async () => {
	try {
		await window.electron?.setMediaCacheLimit?.(cacheLimitBytes());
	} catch {}
};
var isElectronAudioCacheAvailable = () => Boolean(window.electron && typeof window.electron.getAudioCache === "function" && typeof window.electron.hasAudioCache === "function" && typeof window.electron.saveAudioCache === "function");
var toBlob = (entry) => {
	if (!entry.found || !entry.data) return null;
	const mimeType = entry.mimeType || "audio/mpeg";
	const blobData = entry.data instanceof ArrayBuffer ? entry.data : new Uint8Array(entry.data);
	return new Blob([blobData], { type: mimeType });
};
async function getCachedAudioBlob(cacheKey) {
	if (isElectronAudioCacheAvailable()) {
		const electronBlob = toBlob(await window.electron.getAudioCache(cacheKey));
		if (electronBlob) return electronBlob;
	}
	const indexedDbValue = await getFromCache(cacheKey);
	if (!isBlob(indexedDbValue)) {
		if (indexedDbValue != null) await removeFromCache(cacheKey);
		return null;
	}
	const indexedDbBlob = indexedDbValue;
	if (isElectronAudioCacheAvailable()) try {
		await saveAudioBlob(cacheKey, indexedDbBlob);
		await removeFromCache(cacheKey);
	} catch (error) {
		console.warn("[AudioCache] Failed to migrate IndexedDB audio cache to Electron file cache", error);
	}
	return indexedDbBlob;
}
async function hasCachedAudio(cacheKey) {
	if (isElectronAudioCacheAvailable()) {
		if (await window.electron.hasAudioCache(cacheKey)) return true;
	}
	const indexedDbValue = await getFromCache(cacheKey);
	if (isBlob(indexedDbValue)) return true;
	if (indexedDbValue != null) await removeFromCache(cacheKey);
	return false;
}
/**
* Notified after bytes land in the media cache, with the key they landed under.
*
* Separation is what this exists for. It is allowed to read cached bytes and never to download any,
* and for an online track the cache is EMPTY at the moment it is asked: separation is requested when
* a track starts, and the file only arrives when analysis downloads it seconds later. Left to guess,
* it read the empty cache, gave up for good, and the blend fell back to the master crossfade while
* the bytes sat on disk from four seconds later onwards. See `parked` in stems.ts.
*/
var cacheWriteListeners = /* @__PURE__ */ new Set();
/** Subscribe to media-cache writes. Returns the unsubscribe. */
function onAudioCached(listener) {
	cacheWriteListeners.add(listener);
	return () => {
		cacheWriteListeners.delete(listener);
	};
}
/**
* Tells the subscribers that a song's bytes are now on this machine, under `cacheKey`.
*
* Called by the write below, and by whoever had a provider keep a song in a cache of its own
* (`keepProviderSongAudio`): to a waiting separation the two are the same news. A song kept by
* its provider is not in the media cache: it is read by the URL it plays from, so that URL is
* handed over as `keptUrl`.
*/
function notifyAudioCached(cacheKey, keptUrl) {
	for (const listener of [...cacheWriteListeners]) try {
		listener(cacheKey, keptUrl);
	} catch (error) {
		console.warn("[AudioCache] a cache-write listener threw", error);
	}
}
async function saveAudioBlob(cacheKey, blob) {
	if (!isBlob(blob)) throw new TypeError("Audio cache only accepts Blob values");
	if (isElectronAudioCacheAvailable()) {
		const buffer = await blob.arrayBuffer();
		await window.electron.saveAudioCache(cacheKey, buffer, blob.type || "audio/mpeg", cacheLimitBytes());
	} else await saveToCache(cacheKey, blob);
	notifyAudioCached(cacheKey);
}
//#endregion
//#region src/services/onlineMusic/providerRegistry.ts
var providers = /* @__PURE__ */ new Map();
var BUILT_IN_SOURCE_ORDER = [
	"netease",
	"kugou",
	"qq",
	"bodian",
	"ytm",
	"spotify",
	"qishui",
	"appleMusic",
	"fnmusic",
	"lxmusic"
];
var registeredAt = /* @__PURE__ */ new Map();
var orderedProviders = null;
var rankOf = (providerId) => {
	const builtInIndex = BUILT_IN_SOURCE_ORDER.indexOf(providerId);
	return builtInIndex >= 0 ? builtInIndex : BUILT_IN_SOURCE_ORDER.length + (registeredAt.get(providerId) ?? 0);
};
var registryVersion = 0;
var registryListeners = /* @__PURE__ */ new Set();
/** Bumped by every registration and removal. */
var getOnlineMusicProviderRegistryVersion = () => registryVersion;
/** Calls `listener` after every registration and removal; returns the unsubscribe function. */
var subscribeOnlineMusicProviderRegistry = (listener) => {
	registryListeners.add(listener);
	return () => {
		registryListeners.delete(listener);
	};
};
var getOnlineMusicProvider = (providerId) => providers.get(providerId) || null;
/** The registered sources in the order the lists show them (BUILT_IN_SOURCE_ORDER above); a fresh array each call. */
var listOnlineMusicProviders = () => {
	orderedProviders ??= Array.from(providers.values()).sort((a, b) => rankOf(a.id) - rankOf(b.id));
	return orderedProviders.slice();
};
/**
* `ids` in the order of listOnlineMusicProviders: the nine built-in platforms in their place, then the other
* registered sources by registration, then the ids not registered now (a source mod switched off), as given.
*/
var sortOnlineMusicSourceIds = (ids) => {
	const rank = (id) => BUILT_IN_SOURCE_ORDER.includes(id) || providers.has(id) ? rankOf(id) : Number.POSITIVE_INFINITY;
	return [...ids].sort((a, b) => {
		const left = rank(a);
		const right = rank(b);
		return left === right ? 0 : left < right ? -1 : 1;
	});
};
var requireOnlineMusicProvider = (providerId) => {
	const provider = getOnlineMusicProvider(providerId);
	if (!provider) throw new OnlineProviderError("unavailable", `Online music provider is not registered: ${providerId}`, providerId);
	return provider;
};
var providerSupports = (provider, capability) => Boolean(provider?.capabilities[capability]);
var getOnlineMusicProviderForSong = (song) => {
	const sourceRef = getPlaybackSourceRef(song);
	return sourceRef.kind === "online" ? getOnlineMusicProvider(sourceRef.providerId) : null;
};
var keepsOwnSongAudio = (song) => {
	const playback = getOnlineMusicProviderForSong(song)?.playback;
	return Boolean(playback?.keepAudio && playback.hasKeptAudio);
};
var askProviderCache = async (song, ask, url) => {
	try {
		return Boolean(await getOnlineMusicProviderForSong(song)?.playback?.[ask]?.(url));
	} catch {
		return false;
	}
};
/** Whether the provider's own cache holds the file `url` plays. */
var hasProviderKeptSongAudio = (song, url) => askProviderCache(song, "hasKeptAudio", url);
/**
* Puts the file `url` plays into the provider's own cache; resolves to whether it is there. That cache
* is in the media cache budget: the main process hears the listener's limit first, to prune to it.
*/
var keepProviderSongAudio = async (song, url) => {
	await announceCacheLimit();
	return askProviderCache(song, "keepAudio", url);
};
/**
* The provider sounds this song in a player of its own outside this app (or behind the player page, `surface`):
* it has one, and the song's route (`routeOf`, where it has more than one way) is not its address.
*/
var canPlaySongExternally = (song) => {
	const provider = getOnlineMusicProviderForSong(song);
	return providerSupports(provider, "externalPlayback") && Boolean(provider?.externalPlayback) && provider?.routeOf?.(song) !== "audio";
};
/** The song plays in its provider's player and shows that player's picture on the player page (`surface`, plan §4.2). */
var playsSongOnSurface = (song) => {
	const provider = getOnlineMusicProviderForSong(song);
	return canPlaySongExternally(song) && typeof provider?.externalPlayback?.mount === "function" && provider.routeOf?.(song) === "surface";
};
//#endregion
//#region src/utils/appPlaybackHelpers.ts
var findLatestActiveLineIndex = (lines, time) => {
	for (let index = lines.length - 1; index >= 0; index -= 1) {
		const line = lines[index];
		if (!line || time < line.startTime) continue;
		if (time <= (line.renderHints?.renderEndTime ?? line.endTime)) return index;
	}
	return -1;
};
var toSafeRemoteUrl = (url) => {
	if (!url) return url;
	const normalizedUrl = url.split(/,\s*(?=https?:\/\/)/i)[0]?.trim() || url;
	if (normalizedUrl.startsWith("http:") && normalizedUrl.includes("music.126.net")) return normalizedUrl.replace("http:", "https:");
	return normalizedUrl;
};
var toSafePlaybackUrl = (url) => toSafeRemoteUrl(url);
//#endregion
export { OnlineProviderError as C, resolveNavidromePlaybackCarrier as E, useAudioSettingsStore as S, getPlaybackSourceRef as T, getCachedAudioBlob as _, getOnlineMusicProvider as a, onAudioCached as b, hasProviderKeptSongAudio as c, listOnlineMusicProviders as d, playsSongOnSurface as f, subscribeOnlineMusicProviderRegistry as g, sortOnlineMusicSourceIds as h, canPlaySongExternally as i, keepProviderSongAudio as l, requireOnlineMusicProvider as m, toSafePlaybackUrl as n, getOnlineMusicProviderForSong as o, providerSupports as p, toSafeRemoteUrl as r, getOnlineMusicProviderRegistryVersion as s, findLatestActiveLineIndex as t, keepsOwnSongAudio as u, hasCachedAudio as v, getPlaybackSongKey as w, saveAudioBlob as x, notifyAudioCached as y };
