//#region src/utils/lyricRenderQuality.ts
var LYRIC_RENDER_QUALITY_STORAGE_KEY = "lyric_render_quality";
var LYRIC_RENDER_SCALES = [
	.5,
	.75,
	1,
	1.5,
	2
];
var LYRIC_ANTIALIAS_MODES = [
	"auto",
	"on",
	"off"
];
/** 样式覆盖里抗锯齿的取值（「自动」只在全局挡位里有：就是跟着样式自己的默认）。 */
var LYRIC_ANTIALIAS_OVERRIDES = [
	"global",
	"on",
	"off"
];
/** 默认就是各样式原来的样子：分辨率不加不减，抗锯齿按样式自己的默认。 */
var DEFAULT_LYRIC_RENDER_QUALITY = {
	scale: 1,
	antialias: "auto"
};
var DEFAULT_LYRIC_RENDER_OVERRIDE = {
	scale: "global",
	antialias: "global"
};
var isLyricRenderScale = (value) => LYRIC_RENDER_SCALES.includes(value);
/** 存着的（或模组给的）全局挡位读成合法值，缺的、不认识的取默认。 */
var normalizeLyricRenderQuality = (raw) => {
	const input = raw && typeof raw === "object" ? raw : {};
	return {
		scale: isLyricRenderScale(input.scale) ? input.scale : DEFAULT_LYRIC_RENDER_QUALITY.scale,
		antialias: LYRIC_ANTIALIAS_MODES.includes(input.antialias) ? input.antialias : DEFAULT_LYRIC_RENDER_QUALITY.antialias
	};
};
/** 样式 tuning 里存着的覆盖读成合法值；没有这一项（旧的存档）就是全跟随全局。 */
var normalizeLyricRenderOverride = (raw) => {
	const input = raw && typeof raw === "object" ? raw : {};
	return {
		scale: isLyricRenderScale(input.scale) ? input.scale : "global",
		antialias: input.antialias === "on" || input.antialias === "off" ? input.antialias : "global"
	};
};
/** 一个样式实际用的分辨率倍数与抗锯齿：覆盖里写了具体值就用它，否则用全局挡位。 */
var resolveLyricRenderQuality = (global, override) => ({
	scale: override && override.scale !== "global" ? override.scale : global.scale,
	antialias: override && override.antialias !== "global" ? override.antialias : global.antialias
});
/**
* 渲染倍率：样式自己的默认像素密度（base，各样式原来怎么算还怎么算）乘上分辨率倍数，最多 MAX_LYRIC_PIXEL_RATIO；
* 默认密度本来就超过上限时不再往上加，但缩小照样生效。
*/
var resolveLyricPixelRatio = (base, scale, max = 3) => {
	const safeBase = Number.isFinite(base) && base > 0 ? base : 1;
	const ratio = safeBase * scale;
	return scale > 1 ? Math.max(safeBase, Math.min(ratio, max)) : ratio;
};
/** 抗锯齿开不开：auto 用样式自己的默认。 */
var resolveLyricAntialias = (antialias, styleDefault) => antialias === "auto" ? styleDefault : antialias === "on";
/** 面板和命令面板里显示的分辨率倍数（“1.5×”）。 */
var formatLyricRenderScale = (scale) => `${scale}×`;
//#endregion
export { LYRIC_RENDER_SCALES as a, normalizeLyricRenderQuality as c, resolveLyricRenderQuality as d, LYRIC_RENDER_QUALITY_STORAGE_KEY as i, resolveLyricAntialias as l, DEFAULT_LYRIC_RENDER_QUALITY as n, formatLyricRenderScale as o, LYRIC_ANTIALIAS_OVERRIDES as r, normalizeLyricRenderOverride as s, DEFAULT_LYRIC_RENDER_OVERRIDE as t, resolveLyricPixelRatio as u };
