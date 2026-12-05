//#region src/components/visualizer/subtitleFontSizes.ts
var clampSize = (min, preferred, max, scale) => `clamp(${(min * scale).toFixed(3)}rem, ${(preferred * scale).toFixed(3)}vw, ${(max * scale).toFixed(3)}rem)`;
/**
* 译文 / 下一句预览的字号。`lyricsFontScale` 是宿主的歌词字号倍率，缺省 1。
* 各模式之间这两个数必须完全一致，否则字幕会在换模式的那一下跳一下大小。
*/
var resolveSubtitleFontSizes = (lyricsFontScale = 1) => {
	const scale = Number.isFinite(lyricsFontScale) && lyricsFontScale > 0 ? lyricsFontScale : 1;
	return {
		translationFontSize: clampSize(1.125, 2.6, 1.25, scale),
		upcomingFontSize: clampSize(.875, 2, 1, scale)
	};
};
//#endregion
export { resolveSubtitleFontSizes as t };
