//#region src/utils/textMeasureCache.ts
/**
* Stores `value` under `key` in an insertion-ordered Map, first evicting the oldest entry when a new
* key would push the cache past `limit`. Returns `value` so callers can `return rememberBounded(...)`.
*/
const rememberBounded = (cache, key, value, limit) => {
	if (!cache.has(key) && cache.size >= limit) {
		const oldest = cache.keys().next();
		if (!oldest.done) cache.delete(oldest.value);
	}
	cache.set(key, value);
	return value;
};
//#endregion
//#region src/utils/colorMix.ts
const clamp$1 = (value, min, max) => Math.max(min, Math.min(max, value));
const FALLBACK_RGB = {
	r: 255,
	g: 255,
	b: 255
};
const isFiniteChannel = (value) => Number.isFinite(value);
const formatRgba = (channels, alpha) => `rgba(${Math.round(clamp$1(channels.r, 0, 255))}, ${Math.round(clamp$1(channels.g, 0, 255))}, ${Math.round(clamp$1(channels.b, 0, 255))}, ${alpha})`;
const readColor = (normalizedColor) => {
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
const parsedColors = /* @__PURE__ */ new Map();
const PARSED_COLOR_LIMIT = 512;
const parseColor = (color) => {
	const normalized = typeof color === "string" ? color.trim() : "";
	let parsed = parsedColors.get(normalized);
	if (parsed === void 0) parsed = rememberBounded(parsedColors, normalized, readColor(normalized), PARSED_COLOR_LIMIT);
	return {
		normalized,
		parsed
	};
};
const colorWithAlpha = (color, alpha) => {
	const normalizedAlpha = clamp$1(alpha, 0, 1);
	const { normalized, parsed } = parseColor(color);
	if (parsed === "passthrough") return normalized;
	return formatRgba(parsed === "fallback" ? FALLBACK_RGB : parsed, normalizedAlpha);
};
/** The colour's channels, or null when it is not a hex or rgb() colour. Returns a fresh object. */
const parseColorChannels = (color) => {
	const { parsed } = parseColor(color);
	return typeof parsed === "string" ? null : { ...parsed };
};
//#endregion
//#region src/components/visualizer/monet/monetBackgroundPaint.ts
const MONET_BACKGROUND_WIDTH = 1920;
const MONET_BACKGROUND_HEIGHT = 1080;
const FALLBACK_DARK = {
	r: 10,
	g: 10,
	b: 12
};
const FALLBACK_LIGHT = {
	r: 245,
	g: 245,
	b: 245
};
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const mix = (from, to, amount) => from + (to - from) * amount;
const luminanceOf = (r, g, b) => .2126 * r + .7152 * g + .0722 * b;
const resolveWashEndpoints = (background, primary) => {
	return luminanceOf(background.r, background.g, background.b) <= luminanceOf(primary.r, primary.g, primary.b) ? {
		shadow: background,
		highlight: primary
	} : {
		shadow: primary,
		highlight: background
	};
};
const drawCoverCropped = (context, image, width, height) => {
	const imageWidth = image.width;
	const imageHeight = image.height;
	if (!imageWidth || !imageHeight) return;
	const scale = Math.max(width / imageWidth, height / imageHeight);
	const drawWidth = imageWidth * scale;
	const drawHeight = imageHeight * scale;
	const offsetX = (width - drawWidth) / 2;
	const offsetY = (height - drawHeight) / 2;
	context.drawImage(image, offsetX, offsetY, drawWidth, drawHeight);
};
const resolveThemeChannel = (color, fallback) => {
	const parsed = parseColorChannels(color);
	return parsed ? {
		r: clamp(parsed.r, 0, 255),
		g: clamp(parsed.g, 0, 255),
		b: clamp(parsed.b, 0, 255)
	} : fallback;
};
const resolveWashColor = (normalizedLuminance, background, accent, primary) => {
	const { shadow, highlight } = resolveWashEndpoints(background, primary);
	if (normalizedLuminance <= .55) {
		const amount = normalizedLuminance / .55;
		return {
			r: mix(shadow.r, accent.r, amount),
			g: mix(shadow.g, accent.g, amount),
			b: mix(shadow.b, accent.b, amount)
		};
	}
	const amount = (normalizedLuminance - .55) / .45;
	return {
		r: mix(accent.r, highlight.r, amount),
		g: mix(accent.g, highlight.g, amount),
		b: mix(accent.b, highlight.b, amount)
	};
};
const applyBackgroundPostProcessing = (context, width, height, theme, tuning) => {
	const grayscale = clamp(tuning.backgroundGrayscale, 0, 1);
	const saturation = clamp(tuning.backgroundSaturation, 0, 2);
	const wash = clamp(tuning.backgroundWash, 0, 1);
	if (grayscale <= 0 && Math.abs(saturation - 1) < .001 && wash <= 0) return;
	const imageData = context.getImageData(0, 0, width, height);
	const data = imageData.data;
	const background = resolveThemeChannel(theme.backgroundColor, FALLBACK_DARK);
	const accent = resolveThemeChannel(theme.accentColor, background);
	const primary = resolveThemeChannel(theme.primaryColor, FALLBACK_LIGHT);
	const customWash = resolveThemeChannel(tuning.backgroundWashCustomColor, accent);
	const washAccent = tuning.backgroundWashColorMode === "custom" ? customWash : accent;
	for (let index = 0; index < data.length; index += 4) {
		let r = data[index];
		let g = data[index + 1];
		let b = data[index + 2];
		if (data[index + 3] === 0) continue;
		const luminance = luminanceOf(r, g, b);
		if (grayscale > 0) {
			r = mix(r, luminance, grayscale);
			g = mix(g, luminance, grayscale);
			b = mix(b, luminance, grayscale);
		}
		if (Math.abs(saturation - 1) >= .001) {
			const saturatedLuminance = luminanceOf(r, g, b);
			r = saturatedLuminance + (r - saturatedLuminance) * saturation;
			g = saturatedLuminance + (g - saturatedLuminance) * saturation;
			b = saturatedLuminance + (b - saturatedLuminance) * saturation;
		}
		if (wash > 0) {
			const washColor = resolveWashColor(clamp(luminance / 255, 0, 1), background, washAccent, primary);
			r = mix(r, washColor.r, wash);
			g = mix(g, washColor.g, wash);
			b = mix(b, washColor.b, wash);
		}
		data[index] = Math.round(clamp(r, 0, 255));
		data[index + 1] = Math.round(clamp(g, 0, 255));
		data[index + 2] = Math.round(clamp(b, 0, 255));
	}
	context.putImageData(imageData, 0, 0);
};
const paintMonetOverlay = (context, width, height, theme, tuning) => {
	const overlay = clamp(tuning.backgroundOverlayOpacity, 0, 1);
	const overlayGradient = context.createLinearGradient(0, 0, width, height);
	overlayGradient.addColorStop(0, colorWithAlpha(theme.accentColor, .08 + overlay * .62));
	overlayGradient.addColorStop(.44, colorWithAlpha(theme.backgroundColor, .16 + overlay * .58));
	overlayGradient.addColorStop(1, colorWithAlpha(theme.primaryColor, .06 + overlay * .36));
	context.fillStyle = overlayGradient;
	context.fillRect(0, 0, width, height);
	const leftBloom = context.createRadialGradient(width * .18, height * .34, 0, width * .18, height * .34, width * .55);
	leftBloom.addColorStop(0, colorWithAlpha(theme.accentColor, overlay * .42));
	leftBloom.addColorStop(1, colorWithAlpha(theme.backgroundColor, 0));
	context.fillStyle = leftBloom;
	context.fillRect(0, 0, width, height);
	const rightVeil = context.createLinearGradient(width * .45, 0, width, 0);
	rightVeil.addColorStop(0, colorWithAlpha(theme.backgroundColor, 0));
	rightVeil.addColorStop(1, colorWithAlpha(theme.backgroundColor, .18 + overlay * .38));
	context.fillStyle = rightVeil;
	context.fillRect(0, 0, width, height);
	if (tuning.backgroundStreaksEnabled === false) return;
	context.fillStyle = colorWithAlpha(theme.backgroundColor, .1 + overlay * .08);
	for (let index = 0; index < 18; index += 1) {
		const x = index * 127 % width;
		const y = index * 211 % height - 40;
		context.fillRect(x, y, 1, height * .28);
	}
};
/**
* The whole picture on a canvas of MONET_BACKGROUND_WIDTH x MONET_BACKGROUND_HEIGHT. `blurPx` is
* the canvas blur, or null where the page blurs the picture with CSS instead.
*/
const paintMonetBackground = (context, image, colors, tuning, blurPx) => {
	const { width, height } = context.canvas;
	context.fillStyle = colors.backgroundColor;
	context.fillRect(0, 0, width, height);
	context.save();
	if (blurPx !== null) context.filter = `blur(${blurPx}px)`;
	drawCoverCropped(context, image, width, height);
	context.restore();
	applyBackgroundPostProcessing(context, width, height, colors, tuning);
	paintMonetOverlay(context, width, height, colors, tuning);
};
//#endregion
//#region src/components/visualizer/monet/monetBackground.worker.ts
self.onmessage = async (event) => {
	const { id, image, colors, tuning, blurPx } = event.data;
	try {
		const canvas = new OffscreenCanvas(MONET_BACKGROUND_WIDTH, MONET_BACKGROUND_HEIGHT);
		const context = canvas.getContext("2d");
		if (!context) throw new Error("no 2D context");
		paintMonetBackground(context, image, colors, tuning, blurPx);
		const picture = await canvas.convertToBlob({
			type: "image/jpeg",
			quality: .92
		});
		self.postMessage({
			id,
			picture
		});
	} catch (error) {
		self.postMessage({
			id,
			error: String(error)
		});
	} finally {
		image.close();
	}
};
//#endregion
