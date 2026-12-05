import { r as __toESM } from "./rolldown-runtime-DC62tzP2.js";
import { t as require_react } from "./react-DGJh82ui.js";
//#region src/components/visualizer/songHandover.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
/** Stable identity, so committing "no words" never looks like a content change. */
var EMPTY_COMMITTED_LINES = [];
/** Wall-clock cap (ms) so the gate can never hang when playback time never advances. */
var DEFAULT_READY_GRACE_MS = 8e3;
/**
* Fold of the saved word segmentation over the set, mixed into the signature below.
*
* Saving a segmentation rewrites the lines in place: same count, same text, only `wordSegments`
* added. Without this the signature could not see that, the gate answered `idle`, and the new
* split did not reach the screen until the song changed. It also covers the load order where the
* stored record resolves after the lyrics and is patched onto them (useLyricWordSegmentation).
*
* Hashing has to describe the split itself, not just how many lines carry one: re-running the AI
* or hand-editing a line leaves the coverage count untouched while changing what gets drawn.
* Boundary LENGTHS are enough, since the boundaries always join back to the line's own text.
*
* Numeric FNV-1a rather than the string key in wordSegmentation.ts because this runs over every
* line on every render of the modes that use it, and must not build a string per pass. Lyrics with
* no saved split cost one null check per line and always fold to the same constant.
*
* icu-folia's default split (`autoWordSegments`) is folded in the same way, for the same reason: its
* engines load asynchronously, so the first song can get its split baked on after it is already on
* screen, with the text unchanged. A saved split wins over it on screen, so it wins here too.
*/
var hashWordSegments = (lines) => {
	let hash = 2166136261;
	const mix = (value) => {
		hash = Math.imul(hash ^ value, 16777619);
	};
	lines.forEach((line, index) => {
		const segments = line.wordSegments ?? line.autoWordSegments;
		if (!segments) return;
		mix(index);
		mix(line.wordSegments ? 1 : 2);
		segments.forEach((segment) => mix(segment.length));
	});
	return hash >>> 0;
};
/**
* Content signature of a lyric set. Identity comparison is useless here: the parent hands down
* a FRESH `[]` on every render for a loading or lyric-less song, so a `lines` dependency would
* reset the gate's timer every render and it would never fire.
*
* An empty string means "no words", which is deliberately ambiguous between "still loading"
* and "instrumental" - only playback can tell those apart.
*/
var getLyricsSignature = (lines) => lines.length === 0 ? "" : `${lines.length}|${lines[0]?.fullText ?? ""}|${hashWordSegments(lines)}`;
/**
* The whole gate, as a pure decision. Kept separate from the hook so it can be tested without
* a DOM: the effect below only wires this to rAF and React state.
*/
var decideSongCommit = ({ seed, committedSeed, lyricsSignature, committedSignature, isCommittedInstrumental }) => {
	if (seed === committedSeed) {
		if (lyricsSignature === "") {
			if (isCommittedInstrumental) return { action: "idle" };
			return { action: "watch" };
		}
		if (lyricsSignature !== committedSignature) return {
			action: "commit",
			isInstrumental: false
		};
		return { action: "idle" };
	}
	if (lyricsSignature !== "" && lyricsSignature !== committedSignature) return {
		action: "commit",
		isInstrumental: false
	};
	return { action: "watch" };
};
/**
* Tied to PLAYBACK, not wall clock: a song that is merely loading has not advanced yet and
* keeps waiting for its words, while one that has genuinely played this far without any is
* treated as instrumental. `readyGraceMs` is the escape hatch for a song that never starts.
*/
var isInstrumentalConfirmed = ({ sawPlaybackReset, playbackTime, elapsedMs }, { instrumentalCommitSeconds, readyGraceMs }) => sawPlaybackReset && playbackTime >= instrumentalCommitSeconds || elapsedMs >= readyGraceMs;
/**
* Holds the outgoing song on screen until the incoming one is ready, then commits it in one
* step. Modes should build everything song-scoped from the returned values rather than from
* the raw `seed` / `lines` props.
*/
var useVisualizerSongCommit = ({ seed, lines, currentTime, instrumentalCommitSeconds = 2, readyGraceMs = DEFAULT_READY_GRACE_MS }) => {
	const [committed, setCommitted] = (0, import_react.useState)(() => ({
		seed,
		lines,
		isInstrumental: false
	}));
	const linesRef = (0, import_react.useRef)(lines);
	linesRef.current = lines;
	const lyricsSignature = getLyricsSignature(lines);
	const committedSignature = getLyricsSignature(committed.lines);
	const committedSeed = committed.seed;
	const isCommittedInstrumental = committed.isInstrumental;
	(0, import_react.useEffect)(() => {
		const decision = decideSongCommit({
			seed,
			committedSeed,
			lyricsSignature,
			committedSignature,
			isCommittedInstrumental
		});
		if (decision.action === "idle") return;
		if (decision.action === "commit") {
			setCommitted({
				seed,
				lines: linesRef.current,
				isInstrumental: decision.isInstrumental
			});
			return;
		}
		let raf = 0;
		let sawPlaybackReset = false;
		const startWall = performance.now();
		const watch = () => {
			const playbackTime = currentTime.get();
			if (!sawPlaybackReset && playbackTime < 1) sawPlaybackReset = true;
			if (isInstrumentalConfirmed({
				sawPlaybackReset,
				playbackTime,
				elapsedMs: performance.now() - startWall
			}, {
				instrumentalCommitSeconds,
				readyGraceMs
			})) {
				setCommitted({
					seed,
					lines: EMPTY_COMMITTED_LINES,
					isInstrumental: true
				});
				return;
			}
			raf = requestAnimationFrame(watch);
		};
		raf = requestAnimationFrame(watch);
		return () => cancelAnimationFrame(raf);
	}, [
		committedSeed,
		committedSignature,
		currentTime,
		instrumentalCommitSeconds,
		isCommittedInstrumental,
		lyricsSignature,
		readyGraceMs,
		seed
	]);
	return committed;
};
//#endregion
export { useVisualizerSongCommit as t };
