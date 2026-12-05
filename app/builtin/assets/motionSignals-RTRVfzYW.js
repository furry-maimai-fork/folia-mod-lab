import { i as motionValue } from "./playerBottomBarLayout-58U7Rkdx.js";
//#region src/stores/motionSignals.ts
/** Playback position of the deck the listener actually hears, in seconds. */
var currentTime = motionValue(0);
/** The lyric clock. Separate from `currentTime`: it carries the per-song timeline offset. */
var lyricCurrentTime = motionValue(0);
/**
* The song hand-off of an automix/crossfade blend, as the main window's visualizer draws it: how far
* it has come (0..1, transitionCue's getTransitionHandoffProgress), and the incoming track's lyric
* clock. Written by the visualizer bridge while a blend holds the picture on the outgoing track.
*/
var handoffProgress = motionValue(0);
var handoffLyricCurrentTime = motionValue(0);
/** Overall analyser energy, 0..1. */
var audioPower = motionValue(0);
var bass = motionValue(0);
var lowMid = motionValue(0);
var mid = motionValue(0);
var vocal = motionValue(0);
var treble = motionValue(0);
var spectrum = motionValue(/* @__PURE__ */ new Uint8Array(0));
/**
* Beat-synchronous impact envelopes, decaying after each beat / downbeat of the playing track:
* 0..1, times 智能动感模式's 轻拍 / 重拍 strengths (0..2). Only driven while 智能动感模式 is on and
* something on screen draws beat FX (see src/services/beatFx); they stay at 0 otherwise, so
* consumers can read them unconditionally.
*/
var beatImpact = motionValue(0);
var downbeatImpact = motionValue(0);
/** The band set as one stable object, so it can be passed straight to a visualizer. */
var audioBands = {
	bass,
	lowMid,
	mid,
	vocal,
	treble,
	spectrum
};
/** Global bottom baseline offset in px; positioning writes it at pointer-move frequency. */
var playerBottomBarLiveOffset = motionValue(32);
motionValue(0);
motionValue(0);
//#endregion
export { downbeatImpact as a, lyricCurrentTime as c, currentTime as i, playerBottomBarLiveOffset as l, audioPower as n, handoffLyricCurrentTime as o, beatImpact as r, handoffProgress as s, audioBands as t };
