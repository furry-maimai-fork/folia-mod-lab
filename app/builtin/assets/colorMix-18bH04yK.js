//#region src/utils/textMeasureCache.ts
/**
* Stores `value` under `key` in an insertion-ordered Map, first evicting the oldest entry when a new
* key would push the cache past `limit`. Returns `value` so callers can `return rememberBounded(...)`.
*/
var rememberBounded = (cache, key, value, limit) => {
	if (!cache.has(key) && cache.size >= limit) {
		const oldest = cache.keys().next();
		if (!oldest.done) cache.delete(oldest.value);
	}
	cache.set(key, value);
	return value;
};
/**
* Cumulative grapheme offsets: `offsets[i]` is the advance of the first `i` graphemes, with
* `offsets[0] = 0`. Each prefix is measured as a whole string (not as a sum of single glyphs) so
* kerning and shaping across glyph boundaries stay exact; `measurePrefix` also receives the count and
* the previous offset for modes that add tracking or keep the offsets monotonic.
*/
var measurePrefixOffsets = (graphemes, measurePrefix) => {
	const offsets = new Array(graphemes.length + 1).fill(0);
	for (let count = 1; count <= graphemes.length; count += 1) offsets[count] = measurePrefix(graphemes.slice(0, count).join(""), count, offsets[count - 1]);
	return offsets;
};
//#endregion
//#region src/utils/colorMix.ts
var clamp = (value, min, max) => Math.max(min, Math.min(max, value));
var mix = (from, to, amount) => from + (to - from) * amount;
var FALLBACK_RGB = {
	r: 255,
	g: 255,
	b: 255
};
var isFiniteChannel = (value) => Number.isFinite(value);
var formatRgba = (channels, alpha) => `rgba(${Math.round(clamp(channels.r, 0, 255))}, ${Math.round(clamp(channels.g, 0, 255))}, ${Math.round(clamp(channels.b, 0, 255))}, ${alpha})`;
var readColor = (normalizedColor) => {
	if (!normalizedColor) return "fallback";
	if (normalizedColor.startsWith("#")) {
		const hex = normalizedColor.slice(1);
		const parse = (value) => Number.parseInt(value, 16);
		if (/^[0-9a-fA-F]{3}$/.test(hex)) return {
			r: parse(hex[0] + hex[0]),
			g: parse(hex[1] + hex[1]),
			b: parse(hex[2] + hex[2])
		};
		if (/^[0-9a-fA-F]{6}$/.test(hex)) return {
			r: parse(hex.slice(0, 2)),
			g: parse(hex.slice(2, 4)),
			b: parse(hex.slice(4, 6))
		};
		return "fallback";
	}
	const rgbMatch = normalizedColor.match(/^rgba?\(([^)]+)\)$/);
	if (rgbMatch) {
		const [r, g, b] = rgbMatch[1].split(",").slice(0, 3).map((part) => Number.parseFloat(part.trim()));
		if ([
			r,
			g,
			b
		].every(isFiniteChannel)) return {
			r,
			g,
			b
		};
		return "fallback";
	}
	return "passthrough";
};
var parsedColors = /* @__PURE__ */ new Map();
var PARSED_COLOR_LIMIT = 512;
var parseColor = (color) => {
	const normalized = typeof color === "string" ? color.trim() : "";
	let parsed = parsedColors.get(normalized);
	if (parsed === void 0) parsed = rememberBounded(parsedColors, normalized, readColor(normalized), PARSED_COLOR_LIMIT);
	return {
		normalized,
		parsed
	};
};
var colorWithAlpha = (color, alpha) => {
	const normalizedAlpha = clamp(alpha, 0, 1);
	const { normalized, parsed } = parseColor(color);
	if (parsed === "passthrough") return normalized;
	return formatRgba(parsed === "fallback" ? FALLBACK_RGB : parsed, normalizedAlpha);
};
/** The colour's channels, or null when it is not a hex or rgb() colour. Returns a fresh object. */
var parseColorChannels = (color) => {
	const { parsed } = parseColor(color);
	return typeof parsed === "string" ? null : { ...parsed };
};
/**
* Suppress dark, muddy halos; fade in over midtones so animated RGB (0–255) does not pop.
* Gated on HSV value (the brightest channel), not luma: saturated keyword colours such as red
* #ef4444 or blue #2563eb have low luma but still glow cleanly, while near-black navy stays dark.
*/
var resolveGlowColorStrength = (r, g, b) => {
	const progress = clamp((Math.max(r, g, b) - 110) / 50, 0, 1);
	return progress * progress * (3 - 2 * progress);
};
var mixColors = (from, to, amount, alpha = 1) => {
	const normalizedAmount = clamp(amount, 0, 1);
	const fromParsed = parseColor(from).parsed;
	const toParsed = parseColor(to).parsed;
	if (typeof fromParsed === "string" || typeof toParsed === "string") return colorWithAlpha(normalizedAmount >= .5 ? to : from, alpha);
	return `rgba(${Math.round(mix(fromParsed.r, toParsed.r, normalizedAmount))}, ${Math.round(mix(fromParsed.g, toParsed.g, normalizedAmount))}, ${Math.round(mix(fromParsed.b, toParsed.b, normalizedAmount))}, ${clamp(alpha, 0, 1)})`;
};
//#endregion
export { measurePrefixOffsets as a, resolveGlowColorStrength as i, mixColors as n, rememberBounded as o, parseColorChannels as r, colorWithAlpha as t };
