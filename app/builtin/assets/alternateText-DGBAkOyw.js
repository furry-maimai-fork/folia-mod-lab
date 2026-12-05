//#region src/utils/lyrics/alternateText.ts
/**
* Collapses the dual-row mode to the one track a single-track consumer can show.
* Monet, Pendolo, Lattice and Still lay translation out inside their own lyric animation
* (a second lyric track rather than the shared bottom subtitle), so they cannot stack two
* rows yet; under 'both' they keep their existing translation-only behaviour.
*/
var resolveSingleTrackSubtitleMode = (mode) => mode === "both" ? "translation" : mode;
var findAlternateText = (alternateTexts, role) => alternateTexts?.find((entry) => entry.role === role && entry.text.trim())?.text.trim() ?? null;
var resolveTrackText = (source, role) => {
	return (role === "translation" ? source.translation : source.romanization)?.trim() || findAlternateText(source.alternateTexts, role);
};
/** Single-track text for a mode; 'both' is treated as translation (see resolveSingleTrackSubtitleMode). */
var resolveLyricAlternateText = (source, mode) => {
	const singleTrackMode = resolveSingleTrackSubtitleMode(mode);
	if (!source || singleTrackMode === "none") return null;
	return resolveTrackText(source, singleTrackMode);
};
/**
* Ordered subtitle rows for the shared bottom overlay: romanization first, translation second.
* Single-source modes return at most one row; 'both' returns whichever of the two exist, so a
* line with only one of them yields one row and never an empty placeholder. `isReadable` lets
* the caller drop placeholder strings (e.g. "//") per row before the rows are counted.
*/
var resolveLyricSubtitleTracks = (source, mode, isReadable = () => true) => {
	if (!source || mode === "none") return [];
	const roles = mode === "both" ? ["romanization", "translation"] : [mode];
	const tracks = [];
	for (const role of roles) {
		const text = resolveTrackText(source, role);
		if (!text || !isReadable(text)) continue;
		if (tracks.some((track) => track.text === text)) continue;
		tracks.push({
			role,
			text
		});
	}
	return tracks;
};
var resolveSubtitleContentMode = (mode, legacyShowTranslation = true) => mode ?? (legacyShowTranslation ? "translation" : "none");
//#endregion
export { resolveSubtitleContentMode as i, resolveLyricSubtitleTracks as n, resolveSingleTrackSubtitleMode as r, resolveLyricAlternateText as t };
