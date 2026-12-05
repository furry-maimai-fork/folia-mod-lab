//#region src/services/beatFx/beatEffects.ts
var BEAT_EFFECT_DEFAULT = {
	on: true,
	strength: 1
};
/** Every effect id in the app, so code that plays one names it rather than spelling it. */
var BEAT_EFFECT_IDS = {
	sonnetLensTear: "sonnet.lensTear",
	dioramaRipple: "diorama.ripple",
	pendoloDrumhead: "pendolo.drumhead",
	pendoloGearBeats: "pendolo.gearBeats",
	latentPulse: "latent.pulse",
	hanabiBeatBursts: "hanabi.beatBursts",
	hanabiBeatPulse: "hanabi.beatPulse",
	temperaInkFlash: "tempera.inkFlash",
	machiNeonPulse: "machi.neonPulse",
	machiDrumRipple: "machi.drumRipple",
	machiScreenFlash: "machi.screenFlash",
	nebbiaDrizzleRide: "nebbia.drizzleRide",
	nebbiaAquaBeat: "nebbia.aquaBeat",
	metaphorAnnihilation: "metaphor.annihilation"
};
/**
* The effects the old 轻拍 / 重拍 strengths scaled (one pair for every picture, before effects had
* their own): a stored or imported pair is folded into these.
*/
var LEGACY_BEAT_LIST_EFFECT_IDS = [BEAT_EFFECT_IDS.sonnetLensTear, BEAT_EFFECT_IDS.dioramaRipple];
/** The id a part plays under in the live strengths (beatFxLive.ts `getBeatEffectStrength`). */
var beatEffectPartId = (id, part) => `${id}:${part}`;
/** A part's strength in an effect's setting, 1 for one never touched. */
var resolveBeatEffectPartStrength = (setting, part) => setting.parts?.[part] ?? 1;
/** The effect's setting, or the default for one never touched. */
var resolveBeatEffectSetting = (settings, id) => settings.effects[id] ?? BEAT_EFFECT_DEFAULT;
/**
* The effects that read drum hits (`source: 'drums'`), on any picture. Their declarations live on the
* registry entries, which this service may not import, so the list is spelled out here.
*/
var DRUM_BEAT_EFFECT_IDS = [
	BEAT_EFFECT_IDS.pendoloDrumhead,
	BEAT_EFFECT_IDS.temperaInkFlash,
	BEAT_EFFECT_IDS.machiDrumRipple,
	BEAT_EFFECT_IDS.machiScreenFlash
];
/** Whether any drum-hit effect is switched on, whichever picture is on screen. */
var anyDrumBeatEffectOn = (settings) => DRUM_BEAT_EFFECT_IDS.some((id) => resolveBeatEffectSetting(settings, id).on);
/** Whether the effects play at all: 智能动感模式 on, or on what is already stored (`cached`). */
var smartBeatActive = (settings) => settings.mode !== "off";
/**
* Whether a track with nothing stored is analysed now (`on`). Under `cached` no run is ever started
* for the beat FX - see SmartBeatMode.
*/
var smartBeatMayAnalyse = (settings) => settings.mode === "on";
/** Whether the effect plays: 智能动感模式 active, the effect not retired and switched on itself. */
var isBeatEffectLive = (settings, effect) => smartBeatActive(settings) && !effect.retired && resolveBeatEffectSetting(settings, effect.id).on;
//#endregion
export { beatEffectPartId as a, resolveBeatEffectSetting as c, anyDrumBeatEffectOn as i, smartBeatActive as l, BEAT_EFFECT_IDS as n, isBeatEffectLive as o, LEGACY_BEAT_LIST_EFFECT_IDS as r, resolveBeatEffectPartStrength as s, BEAT_EFFECT_DEFAULT as t, smartBeatMayAnalyse as u };
