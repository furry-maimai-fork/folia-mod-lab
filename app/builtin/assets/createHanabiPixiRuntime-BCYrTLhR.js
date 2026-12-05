import { r as parseColorChannels } from "./colorMix-18bH04yK.js";
import { a as downbeatImpact, r as beatImpact } from "./motionSignals-RTRVfzYW.js";
import { u as resolveLyricPixelRatio } from "./lyricRenderQuality-DBrYt9RT.js";
import { n as BEAT_EFFECT_IDS } from "./beatEffects-C9kXXtqz.js";
import { r as hashVisualizerSeed } from "./visualizerSeedHash-QUinXl6C.js";
import { r as splitLyricGraphemes, t as buildLineGraphemeTimeline } from "./graphemeTiming-IA4FA-oV.js";
import { F as resolveThemeFontStack, G as segmentLyricWords, Gn as getBeatFxTrackScale, I as resolveThemeFontWeight, In as getBeatEffectStrength, Jn as isBeatFxReady, Rn as getBeatFxEvents, Vn as getBeatFxIntensities, Wn as getBeatFxRotationSign, Xn as resolveBeatFxAccentGain, an as requiresHanabiSceneRebuild, et as resolveLucideIconNames, in as changedHanabiKeys, nn as HANABI_OVERLAY_KEYS, on as resolveHanabiBaseResolution, rn as HANABI_QUALITY_PROFILES, sn as resolveHanabiGlowQuality, tt as resolveLucideIconNode } from "./stage-C42M-yc4.js";
import { A as createRng, C as mixColor$1, D as resolveShotProfile, E as findHanabiParagraphIndexAtTime, F as planSpin, I as resolveHanabiChorusWeight, L as resolveHanabiScreenBloomStrength, M as resolveHanabiEnterDuration, N as LAUNCH_DURATION, O as shotLine, P as buildTimeline, S as lerp, T as wrap, _ as easeOutCubic$2, a as ICON_INKS, b as hash01$1, c as EMBER, d as WHITE$1, f as beatSteps, g as easeOutBack$2, h as easeInCubic$1, j as HANABI_TRANSITIONS, k as burstPreset, l as GOLD, m as easeInBack$1, n as CANDY, o as pickCollageKeyword, p as clamp01$2, r as CANDY_INK, s as planShotCollage, u as TAU, v as easeOutExpo$2, w as spring, x as hashString, y as fract } from "./VisualizerHanabi-B3_J4GRm.js";
import { a as loadPixi, i as linkPixiPrograms, n as PixiSceneCache, r as makePixiContext } from "./pixiFilterVertex-BEODBx_p.js";
import { t as destroyPixiContainerChildren } from "./pixiDisplayResources-DebuT7OS.js";
import { t as PixiSongSwap } from "./pixiSongSwap-DVQSKkLr.js";
import { t as lucideIconPath2d } from "./lucidePath2d-CSHW41a8.js";
import { t as createBloomFilter } from "./bloomFilter-BULS2IAb.js";
//#region src/components/visualizer/hanabi/collage/collagePainters.ts
/** 装饰字用的圆体：系统里有就用，没有回落到主题字体。 */
var POP_FONT_FAMILIES = "\"M PLUS Rounded 1c\", \"Zen Maru Gothic\", \"Kosugi Maru\", \"Hiragino Maru Gothic ProN\", \"Arial Rounded MT Bold\", \"Yu Gothic UI\", \"Meiryo UI\", \"Microsoft YaHei UI\"";
var css = (color, alpha = 1) => `rgba(${color >> 16 & 255},${color >> 8 & 255},${color & 255},${alpha})`;
var pathHeart = (context, c, r) => {
	context.moveTo(c, c + r * .85);
	context.bezierCurveTo(c - r * 1.25, c + r * .05, c - r * .95, c - r * .95, c, c - r * .42);
	context.bezierCurveTo(c + r * .95, c - r * .95, c + r * 1.25, c + r * .05, c, c + r * .85);
};
var pathStar = (context, c, r, points, inner, rotation = -Math.PI / 2) => {
	for (let i = 0; i < points * 2; i += 1) {
		const radius = i % 2 === 0 ? r : r * inner;
		const angle = rotation + i * Math.PI / points;
		const x = c + Math.cos(angle) * radius;
		const y = c + Math.sin(angle) * radius;
		if (i === 0) context.moveTo(x, y);
		else context.lineTo(x, y);
	}
	context.closePath();
};
var pathSparkle = (context, c, r) => {
	const pinch = r * .16;
	context.moveTo(c, c - r);
	context.quadraticCurveTo(c + pinch, c - pinch, c + r, c);
	context.quadraticCurveTo(c + pinch, c + pinch, c, c + r);
	context.quadraticCurveTo(c - pinch, c + pinch, c - r, c);
	context.quadraticCurveTo(c - pinch, c - pinch, c, c - r);
	context.closePath();
};
var pathFlower = (context, c, r) => {
	for (let i = 0; i < 5; i += 1) {
		const angle = -Math.PI / 2 + i * Math.PI * 2 / 5;
		context.moveTo(c + Math.cos(angle) * r * .55 + r * .42, c + Math.sin(angle) * r * .55);
		context.arc(c + Math.cos(angle) * r * .55, c + Math.sin(angle) * r * .55, r * .42, 0, Math.PI * 2);
	}
};
var pathCloud = (context, c, r) => {
	[
		[
			-.5,
			.15,
			.38
		],
		[
			-.12,
			-.18,
			.48
		],
		[
			.38,
			-.02,
			.42
		],
		[
			.62,
			.25,
			.28
		],
		[
			.05,
			.3,
			.4
		]
	].forEach(([dx, dy, k]) => {
		context.moveTo(c + dx * r + k * r, c + dy * r);
		context.arc(c + dx * r, c + dy * r, k * r, 0, Math.PI * 2);
	});
};
var pathRibbon = (context, c, r) => {
	context.moveTo(c, c);
	context.bezierCurveTo(c - r * .5, c - r * .75, c - r * 1.05, c - r * .55, c - r * .95, c);
	context.bezierCurveTo(c - r * 1.05, c + r * .55, c - r * .5, c + r * .75, c, c);
	context.bezierCurveTo(c + r * .5, c - r * .75, c + r * 1.05, c - r * .55, c + r * .95, c);
	context.bezierCurveTo(c + r * 1.05, c + r * .55, c + r * .5, c + r * .75, c, c);
	context.moveTo(c + r * .24, c);
	context.arc(c, c, r * .24, 0, Math.PI * 2);
};
var pathCat = (context, c, r) => {
	context.moveTo(c + r * .78, c + r * .12);
	context.arc(c, c + r * .12, r * .78, 0, Math.PI * 2);
	context.moveTo(c - r * .72, c - r * .2);
	context.lineTo(c - r * .62, c - r * .95);
	context.lineTo(c - r * .12, c - r * .6);
	context.closePath();
	context.moveTo(c + r * .72, c - r * .2);
	context.lineTo(c + r * .62, c - r * .95);
	context.lineTo(c + r * .12, c - r * .6);
	context.closePath();
};
var pathBubble = (context, c, r) => {
	const w = r * 1;
	const h = r * .72;
	const top = c - h * .95;
	const radius = h * .55;
	context.roundRect(c - w, top, w * 2, h * 1.6, radius);
	context.moveTo(c - w * .35, top + h * 1.55);
	context.lineTo(c - w * .62, top + h * 2.15);
	context.lineTo(c - w * .02, top + h * 1.55);
	context.closePath();
};
var SHAPE_PATHS = {
	heart: pathHeart,
	star: (context, c, r) => pathStar(context, c, r, 5, .48),
	sparkle: pathSparkle,
	flower: pathFlower,
	cloud: pathCloud,
	ribbon: pathRibbon,
	cat: pathCat,
	bubble: pathBubble
};
/** 圆体粗字的 font 串。 */
var popFont = (px, fallback) => `800 ${px}px ${POP_FONT_FAMILIES}, ${fallback}`;
var createCollageTextureCache = (pixi, resolution, fallbackFont) => {
	const scale = Math.max(1, Math.min(2, resolution || 1));
	const cache = /* @__PURE__ */ new Map();
	const measureContext = document.createElement("canvas").getContext("2d");
	/** 按逻辑尺寸开一张画布，返回已经按倍率缩放好的 context。 */
	const canvasOf = (width, height) => {
		const canvas = document.createElement("canvas");
		canvas.width = Math.max(1, Math.ceil(width * scale));
		canvas.height = Math.max(1, Math.ceil(height * scale));
		const context = canvas.getContext("2d");
		context.setTransform(scale, 0, 0, scale, 0, 0);
		return {
			canvas,
			context
		};
	};
	const finish = (key, canvas) => {
		const source = new pixi.CanvasSource({
			resource: canvas,
			resolution: scale
		});
		const texture = new pixi.Texture({ source });
		cache.set(key, texture);
		return texture;
	};
	const cached = (key, paint) => cache.get(key) ?? finish(key, paint());
	const measure = (text, font) => {
		measureContext.font = font;
		return measureContext.measureText(text).width;
	};
	const sticker = (shape, color, label) => cached(`sticker:${shape}:${color}:${label ?? ""}`, () => {
		const side = 112;
		const { canvas, context } = canvasOf(side, side);
		const c = side / 2;
		const r = side * .34;
		const path = SHAPE_PATHS[shape];
		context.lineJoin = "round";
		context.lineCap = "round";
		context.save();
		context.translate(side * .035, side * .05);
		context.beginPath();
		path(context, c, r);
		context.lineWidth = side * .13;
		context.strokeStyle = "rgba(30,16,48,0.28)";
		context.fillStyle = "rgba(30,16,48,0.28)";
		context.stroke();
		context.fill();
		context.restore();
		context.beginPath();
		path(context, c, r);
		context.lineWidth = side * .13;
		context.strokeStyle = "#ffffff";
		context.fillStyle = "#ffffff";
		context.stroke();
		context.fill();
		context.beginPath();
		path(context, c, r);
		context.fillStyle = css(color);
		context.fill();
		context.save();
		context.beginPath();
		path(context, c, r);
		context.clip();
		context.fillStyle = "rgba(255,255,255,0.4)";
		context.beginPath();
		context.ellipse(c - r * .35, c - r * .4, r * .28, r * .16, -.6, 0, Math.PI * 2);
		context.fill();
		context.restore();
		if (shape === "cat") {
			context.fillStyle = css(2826045);
			context.beginPath();
			context.arc(c - r * .3, 59.0464, r * .08, 0, Math.PI * 2);
			context.arc(67.424, 59.0464, r * .08, 0, Math.PI * 2);
			context.fill();
			context.strokeStyle = css(2826045);
			context.lineWidth = r * .07;
			context.beginPath();
			context.arc(c - r * .09, 66.6624, r * .09, .1, Math.PI - .1);
			context.arc(59.4272, 66.6624, r * .09, .1, Math.PI - .1);
			context.stroke();
			context.fillStyle = "rgba(255,120,160,0.55)";
			context.beginPath();
			context.ellipse(c - r * .5, 67.424, r * .12, r * .07, 0, 0, Math.PI * 2);
			context.ellipse(75.04, 67.424, r * .12, r * .07, 0, 0, Math.PI * 2);
			context.fill();
		}
		if (label) {
			let px = r * .62;
			const font = () => popFont(px, fallbackFont);
			while (px > 8 && measure(label, font()) > r * 1.7) px -= 1;
			context.font = font();
			context.textAlign = "center";
			context.textBaseline = "middle";
			context.fillStyle = css(2826045);
			context.fillText(label, c, c - r * .08);
		}
		return canvas;
	});
	const tape = (color, pattern) => cached(`tape:${color}:${pattern}`, () => {
		const length = 160;
		const width = 48;
		const { canvas, context } = canvasOf(length, width);
		const tooth = 6;
		context.beginPath();
		context.moveTo(0, 0);
		for (let y = 0; y <= width; y += tooth) context.lineTo(y % 12 === 0 ? 0 : tooth * .7, y);
		context.lineTo(length, width);
		for (let y = width; y >= 0; y -= tooth) context.lineTo(y % 12 === 0 ? length : length - tooth * .7, y);
		context.closePath();
		context.fillStyle = css(color, .78);
		context.fill();
		context.save();
		context.clip();
		if (pattern === "stripe") {
			context.strokeStyle = "rgba(255,255,255,0.55)";
			context.lineWidth = 7;
			for (let x = -48; x < 208; x += 18) {
				context.beginPath();
				context.moveTo(x, width);
				context.lineTo(x + width, 0);
				context.stroke();
			}
		} else if (pattern === "dot") {
			context.fillStyle = "rgba(255,255,255,0.65)";
			for (let y = 8; y < width; y += 16) for (let x = y / 16 % 2 === 0 ? 8 : 16; x < length; x += 16) {
				context.beginPath();
				context.arc(x, y, 3.2, 0, Math.PI * 2);
				context.fill();
			}
		} else {
			context.fillStyle = "rgba(255,255,255,0.38)";
			for (let y = 0; y < width; y += 12) for (let x = y / 12 % 2 === 0 ? 0 : 12; x < length; x += 24) context.fillRect(x, y, 12, 12);
		}
		context.restore();
		return canvas;
	});
	const pattern = (kind) => cached(`pattern:${kind}`, () => {
		const tile = 24;
		const { canvas, context } = canvasOf(tile, tile);
		context.fillStyle = "#ffffff";
		context.strokeStyle = "#ffffff";
		if (kind === "grid") {
			context.lineWidth = 1.2;
			context.beginPath();
			context.moveTo(0, .6);
			context.lineTo(tile, .6);
			context.moveTo(.6, 0);
			context.lineTo(.6, tile);
			context.stroke();
		} else if (kind === "dots") {
			context.beginPath();
			context.arc(tile / 4, tile / 4, 2.4, 0, Math.PI * 2);
			context.arc(18, 18, 2.4, 0, Math.PI * 2);
			context.fill();
		} else {
			context.globalAlpha = .55;
			context.fillRect(0, 0, tile / 2, tile);
			context.fillRect(0, 0, tile, tile / 2);
		}
		return canvas;
	});
	/** 胶片：深色片基，上下两排齿孔挖空透出后面，中间三格画面（三种粉彩，各有一个白色小图案）。 */
	const paintFilm = (color, height) => {
		const frame = height * 1.18;
		const width = Math.round(frame * 3);
		const { canvas, context } = canvasOf(width, height);
		context.fillStyle = css(CANDY_INK, .92);
		context.fillRect(0, 0, width, height);
		const pitch = frame / 4;
		const holeW = pitch * .48;
		const holeH = height * .11;
		context.save();
		context.globalCompositeOperation = "destination-out";
		for (let k = 0; k < 12; k += 1) {
			const x = k * pitch + (pitch - holeW) / 2;
			[height * .07, height * .93 - holeH].forEach((y) => {
				context.beginPath();
				context.roundRect(x, y, holeW, holeH, holeH * .3);
				context.fill();
			});
		}
		context.restore();
		const base = Math.max(0, CANDY.indexOf(color));
		const colors = [
			color,
			CANDY[(base + 2) % CANDY.length],
			CANDY[(base + 4) % CANDY.length]
		];
		const icons = [
			"heart",
			"star",
			"sparkle"
		];
		for (let k = 0; k < 3; k += 1) {
			const x = k * frame + frame * .07;
			const y = height * .25;
			const w = frame * .86;
			const h = height * .5;
			context.fillStyle = css(colors[k], .92);
			context.beginPath();
			context.roundRect(x, y, w, h, h * .12);
			context.fill();
			context.fillStyle = "rgba(255,255,255,0.28)";
			context.beginPath();
			context.roundRect(x + w * .06, y + h * .1, w * .4, h * .16, h * .08);
			context.fill();
			context.fillStyle = "rgba(255,255,255,0.9)";
			context.save();
			context.beginPath();
			context.translate(x + w / 2, y + h / 2);
			SHAPE_PATHS[icons[k]](context, 0, h * .24);
			context.fill();
			context.restore();
		}
		return canvas;
	};
	/** 剪切线：一段虚线（圆头）+ 底下一道浅阴影，线上下留白给剪刀。 */
	const paintCut = (color, height) => {
		const period = Math.max(10, height * .9);
		const { canvas, context } = canvasOf(period, height);
		const line = Math.max(2, height * .11);
		const dash = period * .55;
		context.lineCap = "round";
		context.lineWidth = line;
		context.strokeStyle = "rgba(30,16,48,0.35)";
		context.beginPath();
		context.moveTo(line, height / 2 + line * .6);
		context.lineTo(line + dash - line, height / 2 + line * .6);
		context.stroke();
		context.strokeStyle = css(color);
		context.beginPath();
		context.moveTo(line, height / 2);
		context.lineTo(line + dash - line, height / 2);
		context.stroke();
		return canvas;
	};
	/**
	* 蕾丝花边：白色蕾丝带身，上下两排细密的小波浪边（每个波浪里镂一个小孔），带身靠边各一排孔眼，
	* 中间穿一条糖果色缎带（带一道高光）。一节两个波浪。
	*/
	const paintLace = (color, height) => {
		const scallop = Math.max(3, height * .21);
		const width = scallop * 4;
		const { canvas, context } = canvasOf(width, height);
		const top = height * .25;
		const bottom = height * .75;
		const centers = [scallop, scallop * 3];
		const shape = (dy) => {
			context.beginPath();
			context.rect(0, top + dy, width, bottom - top);
			centers.forEach((cx) => {
				context.moveTo(cx + scallop, top + dy);
				context.arc(cx, top + dy, scallop, 0, Math.PI, true);
				context.moveTo(cx - scallop, bottom + dy);
				context.arc(cx, bottom + dy, scallop, Math.PI, 0, true);
			});
		};
		context.fillStyle = "rgba(30,16,48,0.22)";
		shape(height * .05);
		context.fill();
		context.fillStyle = "rgba(255,255,255,0.96)";
		shape(0);
		context.fill();
		context.save();
		context.globalCompositeOperation = "destination-out";
		centers.forEach((cx) => {
			[
				[top - scallop * .45, scallop * .3],
				[bottom + scallop * .45, scallop * .3],
				[top + height * .075, height * .035],
				[bottom - height * .075, height * .035]
			].forEach(([y, radius]) => {
				context.beginPath();
				context.arc(cx, y, Math.max(.8, radius), 0, Math.PI * 2);
				context.fill();
			});
		});
		context.restore();
		const ribbonTop = height * .4;
		const ribbonHeight = height * .2;
		context.fillStyle = css(color);
		context.fillRect(0, ribbonTop, width, ribbonHeight);
		context.fillStyle = "rgba(255,255,255,0.45)";
		context.fillRect(0, ribbonTop + ribbonHeight * .18, width, Math.max(1, ribbonHeight * .16));
		context.fillStyle = "rgba(43,31,61,0.16)";
		context.fillRect(0, ribbonTop + ribbonHeight * .86, width, Math.max(1, ribbonHeight * .14));
		return canvas;
	};
	const strip = (style, color, thickness) => {
		const height = Math.max(10, Math.round(thickness));
		return cached(`strip:${style}:${color}:${height}`, () => style === "film" ? paintFilm(color, height) : style === "cut" ? paintCut(color, height) : paintLace(color, height));
	};
	/** 剪刀：两个指环 + 两片在轴心交叉的刀刃，白身深色描边（像贴纸），尖朝 +x。 */
	const scissors = (thickness) => {
		const side = Math.max(20, Math.round(thickness * 2.3));
		return cached(`scissors:${side}`, () => {
			const { canvas, context } = canvasOf(side, side);
			const c = side / 2;
			const ring = side * .15;
			context.lineJoin = "round";
			context.lineCap = "round";
			const outline = (path, fill) => {
				context.beginPath();
				path();
				context.lineWidth = side * .09;
				context.strokeStyle = css(CANDY_INK);
				context.stroke();
				context.fillStyle = fill;
				context.fill();
			};
			[-1, 1].forEach((dir) => outline(() => {
				context.moveTo(c - side * .12, c + dir * side * .1);
				context.quadraticCurveTo(c + side * .15, c - dir * side * .02, c + side * .46, c - dir * side * .06);
				context.quadraticCurveTo(c + side * .12, c + dir * side * .08, c - side * .12, c + dir * side * .16);
				context.closePath();
			}, "#ffffff"));
			[-1, 1].forEach((dir) => {
				context.beginPath();
				context.arc(c - side * .28, c + dir * side * .2, ring, 0, Math.PI * 2);
				context.lineWidth = side * .1;
				context.strokeStyle = css(CANDY_INK);
				context.stroke();
				context.lineWidth = side * .06;
				context.strokeStyle = css(CANDY[0]);
				context.stroke();
			});
			context.beginPath();
			context.arc(c - side * .06, c, side * .04, 0, Math.PI * 2);
			context.fillStyle = css(CANDY_INK);
			context.fill();
			return canvas;
		});
	};
	const echo = (text, color, size, axis) => {
		const px = Math.max(10, Math.round(size));
		return cached(`echo:${text}:${color}:${px}:${axis}`, () => {
			const font = popFont(px, fallbackFont);
			const textWidth = measure(text, font);
			const gapX = axis === "x" ? px * .6 : px * .2;
			const width = Math.ceil(textWidth + gapX * 2);
			const height = Math.ceil(px * (axis === "x" ? 1.25 : 1.3));
			const { canvas, context } = canvasOf(width, height);
			context.font = font;
			context.textAlign = "center";
			context.textBaseline = "middle";
			context.lineJoin = "round";
			context.lineWidth = Math.max(1.5, px * .045);
			context.strokeStyle = css(color);
			context.strokeText(text, width / 2, height * .52);
			return canvas;
		});
	};
	const icon = (name, color, size) => {
		const node = resolveLucideIconNode(name) ?? resolveLucideIconNode("Flower");
		const side = Math.max(16, Math.round(size));
		return cached(`icon:${node ? name : "-"}:${color}:${side}`, () => {
			const { canvas, context } = canvasOf(side, side);
			const pad = side * .16;
			const scale = (side - pad * 2) / 24;
			context.translate(pad, pad);
			context.scale(scale, scale);
			context.lineJoin = "round";
			context.lineCap = "round";
			const path = node ? lucideIconPath2d(node) : null;
			const draw = (stroke, width, dx = 0, dy = 0) => {
				context.save();
				context.translate(dx, dy);
				context.strokeStyle = stroke;
				context.lineWidth = width;
				if (path) context.stroke(path);
				else {
					context.beginPath();
					SHAPE_PATHS.flower(context, 12, 8);
					context.stroke();
				}
				context.restore();
			};
			draw("rgba(30,16,48,0.3)", 7.2, .7, 1);
			draw("#ffffff", 7.2);
			draw(css(color), 2.8);
			return canvas;
		});
	};
	const sound = (text, color, size) => {
		const px = Math.max(12, Math.round(size));
		return cached(`sound:${text}:${color}:${px}`, () => {
			const font = popFont(px, fallbackFont);
			const stroke = px * .2;
			const shadow = px * .09;
			const width = Math.ceil(measure(text, font) + stroke * 2 + shadow + px * .2);
			const height = Math.ceil(px * 1.35 + stroke * 2 + shadow);
			const { canvas, context } = canvasOf(width, height);
			const x = width / 2 - shadow / 2;
			const y = height / 2 - shadow / 2;
			context.font = font;
			context.textAlign = "center";
			context.textBaseline = "middle";
			context.lineJoin = "round";
			context.lineWidth = stroke * 2;
			context.strokeStyle = "rgba(43,31,61,0.9)";
			context.strokeText(text, x + shadow, y + shadow);
			context.strokeStyle = "#ffffff";
			context.strokeText(text, x, y);
			context.fillStyle = css(color);
			context.fillText(text, x, y);
			context.lineWidth = Math.max(1, px * .04);
			context.strokeStyle = "rgba(43,31,61,0.85)";
			context.strokeText(text, x, y);
			return canvas;
		});
	};
	const label = (text, color, size) => {
		const px = Math.max(10, Math.round(size));
		return cached(`label:${text}:${color}:${px}`, () => {
			const font = popFont(px, fallbackFont);
			const padX = px * .7;
			const height = Math.ceil(px * 1.7);
			const width = Math.ceil(measure(text, font) + padX * 2);
			const { canvas, context } = canvasOf(width + 4, height + 4);
			context.fillStyle = "rgba(43,31,61,0.85)";
			context.beginPath();
			context.roundRect(3, 3, width, height, height / 2);
			context.fill();
			context.fillStyle = "#ffffff";
			context.beginPath();
			context.roundRect(0, 0, width, height, height / 2);
			context.fill();
			context.fillStyle = css(color);
			context.beginPath();
			context.roundRect(2, 2, width - 4, height - 4, (height - 4) / 2);
			context.fill();
			context.font = font;
			context.textAlign = "center";
			context.textBaseline = "middle";
			context.fillStyle = css(2826045);
			context.fillText(text, width / 2, height * .54);
			return canvas;
		});
	};
	return {
		sticker,
		tape,
		pattern,
		strip,
		scissors,
		echo,
		sound,
		icon,
		label,
		destroy: () => {
			cache.forEach((texture) => texture.destroy(true));
			cache.clear();
		}
	};
};
//#endregion
//#region src/components/visualizer/hanabi/collage/collageViews.ts
/** 弹出：0.32 秒 easeOutBack 到 1。 */
var popIn = (time, at, duration = .32) => easeOutBack$2((time - at) / duration, 2.4);
/** 退场进度 0..1。 */
var leave = (time, exitAt, exitDuration) => clamp01$2((time - exitAt) / Math.max(exitDuration, .05));
/** 贴纸精灵的缩放：形状半径约是纹理边长的 0.34，加白边约 0.4。 */
var stickerScale = (size) => size / (112 * .8);
var createShotCollage = (pixi, plan, cache, textures) => {
	const back = new pixi.Container();
	const front = new pixi.Container();
	const parts = [];
	const rect = (parent, color, alpha = 1) => {
		const sprite = new pixi.Sprite(pixi.Texture.WHITE);
		sprite.tint = color;
		sprite.alpha = alpha;
		parent.addChild(sprite);
		return sprite;
	};
	const setRect = (sprite, x, y, width, height) => {
		sprite.position.set(x, y);
		sprite.width = Math.max(0, width);
		sprite.height = Math.max(0, height);
	};
	const build = (item) => {
		switch (item.kind) {
			case "strip": {
				const holder = new pixi.Container();
				holder.position.set(item.x, item.y);
				holder.rotation = item.rotation;
				const shadow = item.style === "film" ? rect(holder, CANDY_INK, .3) : null;
				const band = new pixi.TilingSprite({
					texture: cache.strip(item.style, item.color, item.thickness),
					width: item.length,
					height: item.thickness
				});
				holder.addChild(band);
				const blade = item.style === "cut" ? new pixi.Sprite(cache.scissors(item.thickness)) : null;
				if (blade) {
					blade.anchor.set(.5);
					holder.addChild(blade);
				}
				back.addChild(holder);
				const half = item.length / 2;
				const tile = band.texture.width || 1;
				const lift = item.thickness * .14;
				const wipe = item.style === "cut" ? 1.25 : item.style === "lace" ? .55 : .42;
				parts.push({ update: (time) => {
					const raw = clamp01$2((time - item.at) / wipe);
					const enter = item.style === "cut" ? raw * raw * (3 - 2 * raw) : easeOutCubic$2(raw);
					const exit = easeInCubic$1(leave(time, item.exitAt, item.exitDuration));
					holder.visible = time > item.at && exit < 1;
					if (!holder.visible) return;
					const startAt = item.from < 0 ? exit : 1 - enter;
					const endAt = item.from < 0 ? enter : 1 - exit;
					const x0 = -half + item.length * Math.min(startAt, endAt);
					const width = item.length * Math.max(0, Math.abs(endAt - startAt));
					band.position.set(x0, -item.thickness / 2);
					band.width = width;
					band.height = item.thickness;
					band.tilePosition.x = ((item.speed * time - (x0 + half)) % tile + tile) % tile;
					if (shadow) setRect(shadow, x0 + lift, -item.thickness / 2 + lift * 1.3, width, item.thickness);
					if (blade) {
						blade.visible = raw < 1 && exit <= 0;
						if (!blade.visible) return;
						const age = time - item.at;
						blade.position.set(item.from < 0 ? x0 + width : x0, 0);
						blade.scale.set(item.from < 0 ? 1 : -1, 1 - .3 * Math.abs(Math.sin(age * 16)));
						blade.alpha = clamp01$2(age / .12);
					}
				} });
				return;
			}
			case "echo": {
				const texture = cache.echo(item.text, item.color, item.size, item.axis);
				const strip = new pixi.TilingSprite({
					texture,
					width: item.axis === "x" ? item.width : texture.width,
					height: item.axis === "x" ? texture.height : item.height
				});
				strip.anchor.set(.5);
				strip.position.set(item.x, item.y);
				strip.rotation = item.rotation;
				back.addChild(strip);
				parts.push({ update: (time) => {
					const enter = easeOutCubic$2((time - item.at) / .6);
					const exit = leave(time, item.exitAt, item.exitDuration);
					const alpha = item.alpha * enter * (1 - exit);
					strip.visible = alpha > .002;
					if (!strip.visible) return;
					strip.alpha = alpha;
					strip.scale.set(1 + .06 * (1 - enter));
					if (item.axis === "x") strip.tilePosition.x = item.speed * time;
					else strip.tilePosition.y = item.speed * time;
				} });
				return;
			}
			case "patch": {
				const holder = new pixi.Container();
				holder.position.set(item.x, item.y);
				const hw = item.width / 2;
				const hh = item.height / 2;
				const border = Math.max(3, Math.min(item.width, item.height) * .025);
				const shadow = rect(holder, CANDY_INK, item.dark ? .35 : .3);
				setRect(shadow, -hw - border + border * 2.2, -hh - border + border * 2.6, item.width + border * 2, item.height + border * 2);
				const rim = rect(holder, 16777215, item.dark ? .9 : 1);
				setRect(rim, -hw - border, -hh - border, item.width + border * 2, item.height + border * 2);
				const fill = rect(holder, item.color, item.dark ? .86 : 1);
				setRect(fill, -hw, -hh, item.width, item.height);
				if (item.pattern !== "plain") {
					const pattern = new pixi.TilingSprite({
						texture: cache.pattern(item.pattern),
						width: item.width,
						height: item.height
					});
					pattern.position.set(-hw, -hh);
					pattern.alpha = item.dark ? .16 : .45;
					holder.addChild(pattern);
				}
				back.addChild(holder);
				parts.push({ update: (time) => {
					const enter = popIn(time, item.at, .36);
					const exit = leave(time, item.exitAt, item.exitDuration);
					holder.visible = time >= item.at && exit < 1;
					if (!holder.visible) return;
					holder.alpha = clamp01$2((time - item.at) / .12) * (1 - exit);
					holder.scale.set(1.14 - .14 * enter);
					holder.rotation = item.rotation + .12 * (1 - Math.min(1, enter));
					holder.y = item.y + exit * item.height * .15;
				} });
				return;
			}
			case "window": {
				const holder = new pixi.Container();
				holder.position.set(item.x, item.y);
				holder.rotation = item.rotation;
				const hw = item.width / 2;
				const hh = item.height / 2;
				const border = Math.max(2.5, item.bar * .12);
				const offset = item.bar * .32;
				setRect(rect(holder, CANDY[0], .85), -hw + offset, -hh + offset, item.width, item.height);
				setRect(rect(holder, 16777215), -hw - border, -hh - border, item.width + border * 2, item.height + border * 2);
				setRect(rect(holder, 1906744, .62), -hw, -hh + item.bar, item.width, item.height - item.bar);
				const titleColor = CANDY[Math.abs(Math.round(item.x + item.y)) % CANDY.length];
				setRect(rect(holder, titleColor), -hw, -hh, item.width, item.bar);
				[
					16748469,
					16769658,
					9433288
				].forEach((color, k) => {
					const dot = new pixi.Sprite(textures.dot);
					dot.anchor.set(.5);
					dot.tint = color;
					dot.width = dot.height = item.bar * .42;
					dot.position.set(hw - item.bar * (.55 + k * .6), -hh + item.bar / 2);
					holder.addChild(dot);
				});
				const title = new pixi.Sprite(cache.label(item.title, titleColor, item.bar * .48));
				title.anchor.set(0, .5);
				title.scale.set(.92);
				title.position.set(-hw + item.bar * .25, -hh + item.bar / 2);
				holder.addChild(title);
				back.addChild(holder);
				parts.push({ update: (time) => {
					const enter = popIn(time, item.at, .34);
					const exit = leave(time, item.exitAt, item.exitDuration);
					holder.visible = time >= item.at && exit < 1;
					if (!holder.visible) return;
					holder.alpha = clamp01$2((time - item.at) / .1) * (1 - easeInCubic$1(exit));
					holder.scale.set((.86 + .14 * enter) * (1 - .12 * exit));
				} });
				return;
			}
			case "sticker": {
				const sprite = new pixi.Sprite(cache.sticker(item.shape, item.color, item.label));
				sprite.anchor.set(.5);
				sprite.position.set(item.x, item.y);
				(item.layer === "back" ? back : front).addChild(sprite);
				const base = stickerScale(item.size);
				const phase = (item.x * .013 + item.y * .007) % TAU;
				parts.push({ update: (time) => {
					const exit = leave(time, item.exitAt, Math.min(.3, item.exitDuration));
					sprite.visible = time >= item.at && exit < 1;
					if (!sprite.visible) return;
					const enter = popIn(time, item.at);
					const age = time - item.at;
					sprite.scale.set(base * enter * (1 - easeInCubic$1(exit)));
					sprite.rotation = item.rotation + (1 - Math.min(1, enter)) * .8 + Math.sin(age * 2.6 + phase) * .07 + exit * .9;
					sprite.y = item.y + Math.sin(age * 1.9 + phase) * item.size * .05;
				} });
				return;
			}
			case "tape": {
				const sprite = new pixi.Sprite(cache.tape(item.color, item.pattern));
				sprite.anchor.set(.5);
				sprite.position.set(item.x, item.y);
				sprite.rotation = item.rotation;
				front.addChild(sprite);
				const sx = item.length / (sprite.texture.width || 1);
				const sy = item.width / (sprite.texture.height || 1);
				parts.push({ update: (time) => {
					const exit = leave(time, item.exitAt, item.exitDuration);
					sprite.visible = time >= item.at && exit < 1;
					if (!sprite.visible) return;
					const stick = easeOutCubic$2((time - item.at) / .16);
					sprite.scale.set(sx * (1.25 - .25 * stick), sy * (1.25 - .25 * stick));
					sprite.alpha = stick * (1 - exit);
				} });
				return;
			}
			case "label": {
				const sprite = new pixi.Sprite(cache.label(item.text, item.color, item.size));
				sprite.anchor.set(.5);
				sprite.position.set(item.x, item.y);
				sprite.rotation = item.rotation;
				front.addChild(sprite);
				parts.push({ update: (time) => {
					const exit = leave(time, item.exitAt, item.exitDuration);
					sprite.visible = time >= item.at && exit < 1;
					if (!sprite.visible) return;
					sprite.scale.set(popIn(time, item.at, .28) * (1 - easeInCubic$1(exit)));
				} });
				return;
			}
			case "headline": {
				const sprite = new pixi.Sprite(cache.sound(item.text, item.color, item.size));
				sprite.anchor.set(.5);
				sprite.position.set(item.x, item.y);
				back.addChild(sprite);
				parts.push({ update: (time) => {
					const exit = leave(time, item.exitAt, item.exitDuration);
					sprite.visible = time >= item.at && exit < 1;
					if (!sprite.visible) return;
					const age = time - item.at;
					sprite.scale.set(popIn(time, item.at, .4) * (1 - easeInCubic$1(exit)));
					sprite.rotation = item.rotation + Math.sin(age * 1.6) * .015;
					sprite.y = item.y + Math.sin(age * 2.1) * item.size * .04;
				} });
				return;
			}
			case "pop": {
				const sprite = new pixi.Sprite(cache.icon(item.icon, item.color, item.size));
				sprite.anchor.set(.5);
				sprite.position.set(item.x, item.y);
				front.addChild(sprite);
				parts.push({ update: (time) => {
					const age = time - item.at;
					sprite.visible = age >= 0 && age <= item.duration;
					if (!sprite.visible) return;
					const fade = clamp01$2((age - (item.duration - .35)) / .35);
					const pop = easeOutBack$2(age / .24, 3);
					const swing = Math.exp(-age / .18) * Math.sin(age * 38) * .22;
					sprite.scale.set(Math.max(0, pop) * (1 + .06 * fade));
					sprite.rotation = item.rotation + swing;
					sprite.y = item.y - fade * item.size * .6;
					sprite.alpha = 1 - easeInCubic$1(fade);
				} });
				return;
			}
			case "whoosh": {
				const sprite = new pixi.Sprite(cache.icon(item.icon, item.color, item.size));
				sprite.anchor.set(.5);
				front.addChild(sprite);
				parts.push({ update: (time) => {
					const age = time - item.at;
					const life = item.duration + .55;
					sprite.visible = age >= 0 && age <= life;
					if (!sprite.visible) return;
					const p = easeOutCubic$2(age / item.duration);
					sprite.position.set(item.fromX + (item.toX - item.fromX) * p + item.size * .8, item.fromY + (item.toY - item.fromY) * p + item.size * .3);
					sprite.alpha = clamp01$2(age / .08) * (1 - clamp01$2((age - item.duration - .2) / .35));
					sprite.rotation = p * Math.PI * 1.5;
					sprite.scale.set(.7 + .3 * clamp01$2(age / item.duration));
				} });
				return;
			}
			case "floater": {
				const sprite = new pixi.Sprite(cache.sticker(item.shape, item.color, null));
				sprite.anchor.set(.5);
				front.addChild(sprite);
				const base = stickerScale(item.size);
				const phase = item.x * .017 % TAU;
				parts.push({ update: (time) => {
					const age = time - item.at;
					sprite.visible = age >= 0 && age <= item.duration;
					if (!sprite.visible) return;
					const p = age / item.duration;
					sprite.position.set(item.x + Math.sin(age * 2.2 + phase) * item.sway, item.y - item.rise * p);
					sprite.rotation = Math.sin(age * 1.7 + phase) * .25;
					sprite.scale.set(base * Math.min(1, popIn(time, item.at, .3)));
					sprite.alpha = 1 - clamp01$2((p - .82) / .18);
				} });
				return;
			}
		}
	};
	plan.items.forEach(build);
	return {
		back,
		front,
		update: (time) => parts.forEach((part) => part.update(time)),
		destroy: () => {
			back.destroy({ children: true });
			front.destroy({ children: true });
		}
	};
};
//#endregion
//#region src/components/visualizer/hanabi/color.ts
var rgbOfHex = (hex) => [
	(hex >> 16 & 255) / 255,
	(hex >> 8 & 255) / 255,
	(hex & 255) / 255
];
var hexOfRgb = (rgb) => {
	const c = (v) => Math.round(Math.min(1, Math.max(0, v)) * 255);
	return c(rgb[0]) << 16 | c(rgb[1]) << 8 | c(rgb[2]);
};
var rgbOfCss = (color) => {
	const channels = color ? parseColorChannels(color) : null;
	return channels ? [
		channels.r / 255,
		channels.g / 255,
		channels.b / 255
	] : null;
};
/** 0xRRGGBB，解析失败返回 fallback。 */
var hexOfCss = (color, fallback) => {
	const rgb = rgbOfCss(color);
	return rgb ? hexOfRgb(rgb) : fallback;
};
var toHsl = ([r, g, b]) => {
	const max = Math.max(r, g, b);
	const min = Math.min(r, g, b);
	const l = (max + min) / 2;
	if (max === min) return [
		0,
		0,
		l
	];
	const d = max - min;
	const s = l > .5 ? d / (2 - max - min) : d / (max + min);
	return [
		(max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4) / 6,
		s,
		l
	];
};
var toRgb = ([h, s, l]) => {
	if (s === 0) return [
		l,
		l,
		l
	];
	const q = l < .5 ? l * (1 + s) : l + s - l * s;
	const p = 2 * l - q;
	const channel = (t) => {
		const x = t < 0 ? t + 1 : t > 1 ? t - 1 : t;
		if (x < 1 / 6) return p + (q - p) * 6 * x;
		if (x < 1 / 2) return q;
		if (x < 2 / 3) return p + (q - p) * (2 / 3 - x) * 6;
		return p;
	};
	return [
		channel(h + 1 / 3),
		channel(h),
		channel(h - 1 / 3)
	];
};
var clamp01$1 = (value) => Math.min(1, Math.max(0, value));
/** 色相沿最短方向往 target 转 amount。 */
var mixHue = (from, to, amount) => {
	let delta = to - from;
	if (delta > .5) delta -= 1;
	if (delta < -.5) delta += 1;
	return (from + delta * amount + 1) % 1;
};
/** 调成烟花色：饱和度至少 sat、亮度落在 [minL, maxL]。 */
var vivid = (hex, sat, minL, maxL) => {
	const [h, s, l] = toHsl(rgbOfHex(hex));
	return hexOfRgb(toRgb([
		h,
		s < .05 ? s : Math.max(s, sat),
		Math.min(maxL, Math.max(minL, l))
	]));
};
var linear = (v) => v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4;
var relativeLuminance = (hex) => {
	const [r, g, b] = rgbOfHex(hex);
	return .2126 * linear(r) + .7152 * linear(g) + .0722 * linear(b);
};
var contrastRatio = (a, b) => {
	const la = relativeLuminance(a);
	const lb = relativeLuminance(b);
	return (Math.max(la, lb) + .05) / (Math.min(la, lb) + .05);
};
/** 色块上的深色字：深梅紫，比纯黑软，和拼贴件的字同色。 */
var DARK_INK = 2826045;
var LIGHT_INK = 16777215;
/** 把色块的亮度朝远离字色的方向推，直到对比度够（最多推到头）。 */
var separate = (block, ink) => {
	if (contrastRatio(block, ink) >= 3.2) return block;
	const [h, s, l] = toHsl(rgbOfHex(block));
	const darker = relativeLuminance(ink) > .5;
	for (let step = 1; step <= 20; step += 1) {
		const next = hexOfRgb(toRgb([
			h,
			s,
			clamp01$1(darker ? l - step * .04 : l + step * .04)
		]));
		if (contrastRatio(next, ink) >= 3.2) return next;
	}
	return darker ? 0 : 16777215;
};
/**
* 把 color 的亮度往远离 against 的方向推（色相、饱和度不变），直到对比度达到 min；两个方向都试，取先够的那个。
* 推到头也不够时退回黑 / 白里对比度高的那个。
*/
var ensureContrast = (color, against, min) => {
	if (contrastRatio(color, against) >= min) return color;
	const [h, s, l] = toHsl(rgbOfHex(color));
	const directions = relativeLuminance(against) > .18 ? [-1, 1] : [1, -1];
	for (let step = 1; step <= 25; step += 1) for (const direction of directions) {
		const next = hexOfRgb(toRgb([
			h,
			s,
			clamp01$1(l + direction * step * .04)
		]));
		if (contrastRatio(next, against) >= min) return next;
	}
	return contrastRatio(0, against) >= contrastRatio(16777215, against) ? 0 : 16777215;
};
/** 字后面没有色块时的底：paper 是与背景反差的那一头，底就取另一头（深色夜空 / 浅色背景）。 */
var hanabiBackdropOf = (palette) => relativeLuminance(palette.paper) > .5 ? 724260 : 15986665;
/**
* 一个字的几种颜色，都按它身后的色块（under，没有色块时是 hanabiBackdropOf）来挑：平时的字色推到与色块对比度够；
* 被唱到的颜色在强调色、烟花色、辉光色里挑第一个与色块对比度够、又和平时字色分得开的，都不够时把强调色推开。
* 「混合」配色下第一块色块与强调色都取自主题强调色，不这样挑的话唱完的字会变成色块的颜色、看不见。
*/
var resolveHanabiGlyphColors = (palette, base, under) => {
	const ink = ensureContrast(base, under, 3);
	return {
		ink,
		sung: [
			palette.accent,
			...palette.sparks,
			palette.glow
		].find((color) => contrastRatio(color, under) >= 3 && contrastRatio(color, ink) >= 1.3) ?? ensureContrast(palette.accent, under, 3),
		flash: ensureContrast(palette.glow, under, 2),
		back: ensureContrast(palette.sparks[0] ?? palette.accent, under, 2)
	};
};
var ROLES = {
	night: {
		blocks: [
			1911674,
			14036852,
			5979332
		],
		sparks: [
			16765286,
			16740261,
			8118258,
			16777215,
			12033279
		],
		accent: 16765286,
		glow: 16769955
	},
	festival: {
		blocks: [
			15073331,
			1986722,
			14239759
		],
		sparks: [
			16763930,
			16724821,
			3983615,
			7208858,
			16777215
		],
		accent: 16761856,
		glow: 16753226
	},
	pastel: {
		blocks: [
			16752320,
			9427199,
			16773258
		],
		sparks: [
			16762081,
			11069695,
			16774576,
			13942783
		],
		accent: 16744370,
		glow: 16773366
	},
	mono: {
		blocks: [16052714, 13222835],
		sparks: [
			16777215,
			15262416,
			16774102
		],
		accent: 16777215,
		glow: 16775142
	},
	gold: {
		blocks: [
			15904798,
			16767344,
			16773577
		],
		sparks: [
			16765806,
			16756283,
			16773569,
			16747069
		],
		accent: 16763210,
		glow: 16764784
	},
	neon: {
		blocks: [
			16722902,
			58879,
			8006911
		],
		sparks: [
			16722902,
			61695,
			12123935,
			16777215,
			9399295
		],
		accent: 61695,
		glow: 16739312
	},
	sakura: {
		blocks: [
			16736158,
			16774392,
			16758994
		],
		sparks: [
			16758741,
			16777215,
			16740270,
			16769260
		],
		accent: 16732051,
		glow: 16766696
	},
	kawaii: {
		blocks: [
			16744118,
			8378623,
			16769126
		],
		sparks: [
			16757721,
			10547455,
			16774048,
			14268671,
			16777215
		],
		accent: 16736162,
		glow: 16765416
	},
	ocean: {
		blocks: [
			679167,
			49848,
			15398655
		],
		sparks: [
			6087167,
			2883541,
			16777215,
			5080831
		],
		accent: 6087167,
		glow: 11071743
	}
};
Object.keys(ROLES);
/** 主题色 → 同一套结构（色块用主色 / 强调色 / 次色，烟花用它们调亮调饱和的版本）。 */
var themeColors = (theme) => {
	const primary = hexOfCss(theme.primaryColor, 16777215);
	const accent = hexOfCss(theme.accentColor, 16765286);
	const secondary = hexOfCss(theme.secondaryColor, accent);
	const spark = (hex) => vivid(hex, .6, .58, .8);
	return {
		blocks: [
			vivid(accent, .55, .3, .7),
			vivid(primary, .45, .25, .75),
			vivid(secondary, .5, .3, .7)
		],
		sparks: [
			spark(accent),
			spark(primary),
			spark(secondary),
			16777215
		],
		accent: spark(accent),
		glow: vivid(accent, .5, .75, .88)
	};
};
/** 主题强调色低于这个饱和度（灰、黑白主题）时不进色块与火花：灰色块压不住画面，放在浅色底上还会看不见。 */
var MIX_MIN_SATURATION = .2;
/** mixed：鲜艳配色的色相往主题强调色转 40%，第一块色块直接用主题强调色（强调色是灰的就保留预设自己的配色）。 */
var mixColors = (role, theme) => {
	const target = toHsl(rgbOfHex(hexOfCss(theme.accentColor, role.accent)));
	if (target[1] < MIX_MIN_SATURATION) return role;
	const themed = themeColors(theme);
	const lean = (hex) => {
		const [h, s, l] = toHsl(rgbOfHex(hex));
		if (s < .05) return hex;
		return hexOfRgb(toRgb([
			mixHue(h, target[0], .4),
			s,
			l
		]));
	};
	return {
		blocks: [themed.blocks[0], ...role.blocks.slice(1).map(lean)],
		sparks: [themed.sparks[0], ...role.sparks.slice(1).map(lean)],
		accent: themed.accent,
		glow: lean(role.glow)
	};
};
/** 关键字色（主题 wordColors）：整词命中或包含关键字。 */
var keywordColorOf = (theme) => {
	const entries = (theme.wordColors ?? []).map((entry) => ({
		word: entry.word.trim().toLowerCase(),
		color: rgbOfCss(entry.color)
	})).filter((entry) => entry.word.length > 0 && entry.color !== null);
	if (entries.length === 0) return void 0;
	return (text) => {
		const key = text.trim().toLowerCase();
		if (!key) return null;
		const hit = entries.find((entry) => key === entry.word || key.includes(entry.word));
		return hit ? hexOfRgb(hit.color) : null;
	};
};
/**
* 一个镜头的调色板。paper 与背景（主题 backgroundColor）反差：深底上是纸白、浅底上是墨色；
* ink 在深浅两色里挑与所有色块最低对比度最大的一个，再把对比度不够的色块推亮 / 推暗。
*/
var resolveHanabiPalette = (role, theme, colorMode) => {
	const base = ROLES[role] ?? ROLES.night;
	const colors = colorMode === "theme" ? themeColors(theme) : colorMode === "mixed" ? mixColors(base, theme) : base;
	const paper = relativeLuminance(hexOfCss(theme.backgroundColor, 0)) > .4 ? DARK_INK : LIGHT_INK;
	const worst = (ink) => Math.min(...colors.blocks.map((block) => contrastRatio(block, ink)));
	const ink = worst(DARK_INK) >= worst(LIGHT_INK) ? DARK_INK : LIGHT_INK;
	return {
		ink,
		paper,
		blocks: colors.blocks.map((block) => separate(block, ink)),
		sparks: colors.sparks,
		accent: colors.accent,
		glow: colors.glow
	};
};
//#endregion
//#region src/components/visualizer/hanabi/mg/burstPlan.ts
var GOLDEN = .6180339887498949;
var GOLDEN_ANGLE = 2.399963229728653;
var sparkColor = (palette, colors, i) => {
	const sparks = palette.sparks.length > 0 ? palette.sparks : [WHITE$1];
	const n = sparks.length;
	const index = colors.length > 0 ? colors[(i % colors.length + colors.length) % colors.length] : i;
	return sparks[(Math.round(index) % n + n) % n];
};
var planBurst = (event, palette, env) => {
	const { spec } = event;
	const kind = spec.kind;
	const rng = createRng(`${event.seed}:${kind}`);
	const R = Math.max(4, spec.radius * env.unit * (event.scale || 1));
	const D = Math.max(.2, spec.duration);
	const at = event.at;
	const n = Math.max(0, Math.round(spec.count * Math.max(0, env.amount)));
	const trailK = clamp01$2(spec.trail);
	const twinkleK = clamp01$2(spec.twinkle);
	const squash = event.squash ?? 1;
	const rotation = event.rotation ?? 0;
	const cosR = Math.cos(rotation);
	const sinR = Math.sin(rotation);
	const c = (i) => sparkColor(palette, spec.colors, i);
	const stars = [];
	const flashes = [];
	const minSize = Math.max(1.4, env.unit * .0022);
	const add = (input) => {
		const delay = input.start ?? 0;
		const life = Math.min(input.life, D - delay - .02);
		if (life <= .05) return;
		stars.push({
			x0: event.x + (input.x0 ?? 0),
			y0: event.y + (input.y0 ?? 0),
			vx: input.vx,
			vy: input.vy,
			drag: input.drag,
			fall: input.fall ?? 0,
			start: at + delay,
			life,
			size: Math.max(minSize, input.size),
			color: input.color,
			endColor: input.endColor ?? input.color,
			shift: input.shift ?? 1,
			trailColor: input.trailColor ?? mixColor$1(input.color, 16751164, .3),
			trail: input.trail ?? 0,
			segments: input.trail && input.trail > 0 ? Math.max(1, input.segments ?? 3) : 0,
			fadeTail: input.fadeTail ?? .3,
			strobe: input.strobe ?? 0,
			strobeFrom: input.strobeFrom ?? 0,
			twinkle: input.twinkle ?? 0,
			glitter: input.glitter ?? 0,
			spiral: input.spiral ?? 0,
			spin: input.spin ?? 0,
			phase: input.phase ?? rng() * TAU,
			depth: input.depth ?? 1,
			rank: 0,
			tex: input.tex ?? 0
		});
	};
	const flash = (x, y, delay, size, color, life = .32) => {
		if (delay >= D) return;
		flashes.push({
			x: event.x + x,
			y: event.y + y,
			at: at + delay,
			size,
			color: mixColor$1(color, WHITE$1, .7),
			life: Math.min(life, D - delay)
		});
	};
	/** 球面上均匀的方向（斐波那契球 + 随机倾斜 + 抖动），返回投影到画面的 (x, y) 与深度 z。 */
	const tiltA = rng() * TAU;
	const tiltCos = Math.cos(tiltA);
	const tiltSin = Math.sin(tiltA);
	const sphere = (i, count, jitter = .25) => {
		const z = 1 - 2 * (i + .5) / count;
		const r = Math.sqrt(Math.max(0, 1 - z * z));
		const phi = i * GOLDEN_ANGLE + (rng() - .5) * jitter;
		const x = r * Math.cos(phi);
		const y0 = r * Math.sin(phi);
		return [
			x,
			y0 * tiltCos - z * tiltSin,
			y0 * tiltSin + z * tiltCos
		];
	};
	/** 平面方向 → 压扁 + 旋转（輪、型物）。 */
	const planar = (x, y) => {
		const sy = y * squash;
		return [x * cosR - sy * sinR, x * sinR + sy * cosR];
	};
	const depthOf = (z) => .62 + .38 * (z + 1) / 2;
	const life = (low, high) => D * lerp(low, high, rng());
	const c0 = c(0);
	const c1 = c(1);
	const c2 = c(2);
	switch (kind) {
		case "kiku": {
			const core = Math.round(n * .2);
			const main = n - core;
			const k = 3.2;
			for (let i = 0; i < main; i += 1) {
				const [dx, dy, dz] = sphere(i, main);
				const speed = R * k * (.94 + rng() * .12);
				add({
					vx: dx * speed,
					vy: dy * speed,
					drag: k,
					fall: R * .3,
					life: life(.78, .98),
					size: R * .02,
					color: c0,
					endColor: mixColor$1(c0, WHITE$1, .65),
					shift: .7,
					trail: .1 + trailK * .38,
					segments: 3,
					trailColor: mixColor$1(c0, EMBER, .3),
					twinkle: twinkleK,
					depth: depthOf(dz)
				});
			}
			for (let i = 0; i < core; i += 1) {
				const [dx, dy, dz] = sphere(i, core);
				const speed = R * 3.6 * .42 * (.95 + rng() * .1);
				add({
					vx: dx * speed,
					vy: dy * speed,
					drag: 3.6,
					fall: R * .2,
					life: life(.4, .55),
					size: R * .017,
					color: c1,
					trail: .04 + trailK * .08,
					segments: 1,
					fadeTail: .2,
					depth: depthOf(dz)
				});
			}
			flash(0, 0, 0, R * 1.1, c0, .36);
			break;
		}
		case "botan": {
			const core = Math.round(n * .22);
			const main = n - core;
			const k = 3.6;
			for (let i = 0; i < main; i += 1) {
				const [dx, dy, dz] = sphere(i, main, .12);
				const speed = R * k * (.97 + rng() * .06);
				add({
					vx: dx * speed,
					vy: dy * speed,
					drag: k,
					fall: R * .24,
					life: life(.85, .97),
					size: R * .034,
					color: c0,
					endColor: c1,
					shift: .48,
					fadeTail: .12,
					twinkle: twinkleK * .6,
					depth: depthOf(dz)
				});
			}
			for (let i = 0; i < core; i += 1) {
				const [dx, dy, dz] = sphere(i, core, .12);
				const speed = R * k * .5;
				add({
					vx: dx * speed,
					vy: dy * speed,
					drag: k,
					fall: R * .2,
					life: life(.6, .72),
					size: R * .03,
					color: c2,
					endColor: mixColor$1(c2, WHITE$1, .5),
					shift: .55,
					fadeTail: .12,
					depth: depthOf(dz)
				});
			}
			flash(0, 0, 0, R * 1.2, c0, .3);
			break;
		}
		case "yanagi": {
			const k = 2.5;
			const gold = mixColor$1(c0, GOLD, .6);
			for (let i = 0; i < n; i += 1) {
				const [dx, dy, dz] = sphere(i, n, .4);
				const speed = R * k * .72 * (.9 + rng() * .2);
				add({
					vx: dx * speed,
					vy: dy * speed - R * .25,
					drag: k,
					fall: R * .95,
					life: life(.88, .99),
					size: R * .013,
					color: gold,
					endColor: mixColor$1(gold, EMBER, .6),
					shift: .6,
					trail: .35 + trailK * .95,
					segments: 4,
					trailColor: mixColor$1(gold, EMBER, .35),
					fadeTail: .45,
					glitter: .25 + twinkleK * .5,
					depth: depthOf(dz) * .9
				});
			}
			flash(0, 0, 0, R * .8, gold, .3);
			break;
		}
		case "kamuro": {
			const k = 3;
			const gold = mixColor$1(c0, GOLD, .78);
			for (let i = 0; i < n; i += 1) {
				const [dx, dy, dz] = sphere(i, n, .2);
				const speed = R * k * 1.05 * (.95 + rng() * .1);
				add({
					vx: dx * speed,
					vy: dy * speed - R * .12,
					drag: k,
					fall: R * .55,
					life: life(.9, .99),
					size: R * .017,
					color: gold,
					endColor: mixColor$1(gold, EMBER, .5),
					shift: .55,
					trail: .45 + trailK * .8,
					segments: 4,
					trailColor: mixColor$1(gold, EMBER, .25),
					fadeTail: .5,
					glitter: .55 + twinkleK * .45,
					depth: depthOf(dz)
				});
			}
			flash(0, 0, 0, R * 1.3, gold, .42);
			break;
		}
		case "senrin": {
			const flowers = Math.max(4, Math.min(10, Math.round(n / 14)));
			const per = Math.max(6, Math.round(n / flowers));
			const k = 4.4;
			for (let f = 0; f < flowers; f += 1) {
				const angle = f * GOLDEN_ANGLE + rng() * .6;
				const dist = R * .78 * Math.sqrt((f + .5) / flowers);
				const ox = Math.cos(angle) * dist;
				const oy = Math.sin(angle) * dist;
				const delay = .06 + f / flowers * D * .42 + rng() * .05;
				const r = R * (.2 + rng() * .08);
				const color = c(f);
				for (let i = 0; i < per; i += 1) {
					const [dx, dy, dz] = sphere(i, per, .3);
					const speed = r * k * (.92 + rng() * .16);
					add({
						x0: ox,
						y0: oy,
						start: delay,
						vx: dx * speed,
						vy: dy * speed,
						drag: k,
						fall: R * .16,
						life: D * (.32 + rng() * .12),
						size: R * .017,
						color,
						endColor: mixColor$1(color, WHITE$1, .6),
						shift: .65,
						trail: trailK * .08,
						segments: 1,
						fadeTail: .25,
						twinkle: .3 + twinkleK * .7,
						depth: depthOf(dz)
					});
				}
				flash(ox, oy, delay, r * 1.4, color, .22);
			}
			break;
		}
		case "ring": {
			const k = 3.4;
			const outer = Math.round(n * .7);
			const inner = Math.round(n * .2);
			const core = n - outer - inner;
			const ringOf = (count, reach, color, size, lifeLow) => {
				for (let i = 0; i < count; i += 1) {
					const [dx, dy] = planar(Math.cos(TAU * i / count), Math.sin(TAU * i / count));
					const speed = R * k * reach * (.99 + rng() * .02);
					add({
						vx: dx * speed,
						vy: dy * speed,
						drag: k,
						fall: R * .18,
						life: life(lifeLow, lifeLow + .12),
						size,
						color,
						endColor: mixColor$1(color, WHITE$1, .5),
						shift: .75,
						trail: .05 + trailK * .2,
						segments: 2,
						twinkle: twinkleK
					});
				}
			};
			ringOf(outer, 1, c0, R * .022, .85);
			ringOf(inner, .58, c1, R * .018, .7);
			for (let i = 0; i < core; i += 1) {
				const [dx, dy, dz] = sphere(i, Math.max(1, core));
				const speed = R * k * .18;
				add({
					vx: dx * speed,
					vy: dy * speed,
					drag: k,
					fall: R * .15,
					life: life(.45, .6),
					size: R * .02,
					color: c2,
					depth: depthOf(dz)
				});
			}
			flash(0, 0, 0, R * .9, c0, .3);
			break;
		}
		case "heart":
		case "star": {
			const k = 3.4;
			const outline = Math.max(12, Math.round(n * .88));
			for (let i = 0; i < outline; i += 1) {
				const u = i / outline;
				let x;
				let y;
				if (kind === "heart") {
					const t = u * TAU;
					x = 16 * Math.sin(t) ** 3 / 17;
					y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) / 17;
				} else {
					const edge = u * 10;
					const e = Math.floor(edge);
					const f = edge - e;
					const vertex = (index) => {
						const radius = index % 2 === 0 ? 1 : .4;
						const a = -Math.PI / 2 + index * Math.PI / 5;
						return [Math.cos(a) * radius, Math.sin(a) * radius];
					};
					const [ax, ay] = vertex(e);
					const [bx, by] = vertex(e + 1);
					x = lerp(ax, bx, f);
					y = lerp(ay, by, f);
				}
				const [dx, dy] = planar(x, y);
				const speed = R * k * (.99 + rng() * .02);
				add({
					vx: dx * speed,
					vy: dy * speed,
					drag: k,
					fall: R * .1,
					life: life(.8, .92),
					size: R * .024,
					color: c0,
					endColor: mixColor$1(c0, WHITE$1, .55),
					shift: .7,
					trail: .04 + trailK * .1,
					segments: 1,
					fadeTail: .25,
					twinkle: twinkleK
				});
			}
			const core = n - outline;
			for (let i = 0; i < core; i += 1) {
				const [dx, dy, dz] = sphere(i, Math.max(1, core));
				const speed = R * k * .15;
				add({
					vx: dx * speed,
					vy: dy * speed,
					drag: k,
					fall: R * .1,
					life: life(.4, .55),
					size: R * .018,
					color: c1,
					depth: depthOf(dz)
				});
			}
			flash(0, 0, 0, R * .8, c0, .28);
			break;
		}
		case "palm": {
			const branches = Math.max(6, Math.min(14, Math.round(n / 9)));
			const crumbs = Math.max(0, Math.min(6, Math.floor((n - branches) / branches)));
			const k = 2.3;
			const gold = mixColor$1(c0, GOLD, .45);
			for (let b = 0; b < branches; b += 1) {
				const angle = TAU * b / branches + (rng() - .5) * .35;
				const reach = 1 + -Math.sin(angle) * .15 + (rng() - .5) * .1;
				const dx = Math.cos(angle);
				const dy = Math.sin(angle);
				const speed = R * k * reach;
				add({
					vx: dx * speed,
					vy: dy * speed,
					drag: k,
					fall: R * .7,
					life: life(.88, .98),
					size: R * .05,
					color: gold,
					endColor: mixColor$1(gold, EMBER, .55),
					shift: .55,
					trail: .4 + trailK * .55,
					segments: 5,
					trailColor: mixColor$1(gold, EMBER, .3),
					fadeTail: .4,
					glitter: .3 + twinkleK * .4
				});
				for (let j = 0; j < crumbs; j += 1) {
					const f = .9 - j * .1;
					add({
						vx: dx * speed * f + (rng() - .5) * R * .3,
						vy: dy * speed * f + (rng() - .5) * R * .3,
						drag: k,
						fall: R * .75,
						life: life(.55, .85),
						size: R * .014,
						color: mixColor$1(gold, WHITE$1, .3),
						trail: .08,
						segments: 1,
						fadeTail: .5,
						glitter: .8
					});
				}
			}
			flash(0, 0, 0, R * 1, gold, .4);
			break;
		}
		case "crossette": {
			const parents = Math.max(6, Math.min(16, Math.round(n / 5)));
			const k = 2.8;
			const kc = 3.4;
			const fall = R * .32;
			for (let p = 0; p < parents; p += 1) {
				const angle = TAU * p / parents + (rng() - .5) * .4;
				const speed = R * k * .72 * (.9 + rng() * .2);
				const vx = Math.cos(angle) * speed;
				const vy = Math.sin(angle) * speed;
				const split = D * (.28 + rng() * .08);
				add({
					vx,
					vy,
					drag: k,
					fall,
					life: split,
					size: R * .024,
					color: c0,
					trail: .08 + trailK * .2,
					segments: 2,
					fadeTail: .05
				});
				const e = Math.exp(-2.8 * split);
				const f = (1 - e) / k;
				const sx = vx * f;
				const sy = vy * f + fall * (split - f);
				const svx = vx * e;
				const svy = (vy - fall) * e + fall;
				const turn = angle + Math.PI / 4 + (rng() - .5) * .3;
				for (let q = 0; q < 4; q += 1) {
					const a = turn + q * Math.PI / 2;
					const cs = R * kc * .36;
					add({
						x0: sx,
						y0: sy,
						start: split,
						vx: svx * .35 + Math.cos(a) * cs,
						vy: svy * .35 + Math.sin(a) * cs,
						drag: kc,
						fall: R * .38,
						life: D * (.45 + rng() * .12),
						size: R * .018,
						color: c1,
						endColor: mixColor$1(c1, WHITE$1, .5),
						shift: .7,
						trail: .06 + trailK * .18,
						segments: 2,
						twinkle: twinkleK
					});
				}
				flash(sx, sy, split, R * .2, c1, .16);
			}
			flash(0, 0, 0, R * .8, c0, .3);
			break;
		}
		case "strobe": {
			const k = 4;
			const white = mixColor$1(c0, WHITE$1, .55);
			for (let i = 0; i < n; i += 1) {
				const [dx, dy, dz] = sphere(i, n, .6);
				const speed = R * k * .88 * (.8 + rng() * .3);
				add({
					vx: dx * speed,
					vy: dy * speed,
					drag: k,
					fall: R * .12,
					life: life(.85, .99),
					size: R * .028,
					color: white,
					endColor: c(i),
					shift: .25,
					strobe: 7 + rng() * 7,
					strobeFrom: .3 + rng() * .25,
					fadeTail: .15,
					depth: depthOf(dz),
					tex: rng() < .3 ? 1 : 0
				});
			}
			flash(0, 0, 0, R * .9, white, .3);
			break;
		}
		case "hachi": {
			const k = 2.5;
			const silver = mixColor$1(c0, WHITE$1, .7);
			for (let i = 0; i < n; i += 1) {
				const angle = rng() * TAU;
				const speed = R * k * (.3 + rng() * .6);
				add({
					vx: Math.cos(angle) * speed,
					vy: Math.sin(angle) * speed,
					drag: k,
					fall: R * .25,
					life: life(.5, .98),
					size: R * .013,
					color: silver,
					endColor: c(i),
					shift: .6,
					trail: .08 + trailK * .14,
					segments: 2,
					trailColor: mixColor$1(silver, EMBER, .3),
					spiral: R * (.05 + rng() * .11),
					spin: (rng() < .5 ? -1 : 1) * (9 + rng() * 12),
					twinkle: .4 + twinkleK * .6,
					fadeTail: .3
				});
			}
			flash(0, 0, 0, R * .6, silver, .24);
			break;
		}
		case "willow-ring": {
			const inner = Math.round(n * .35);
			const outer = n - inner;
			const gold = mixColor$1(c1, GOLD, .7);
			for (let i = 0; i < inner; i += 1) {
				const [dx, dy] = planar(Math.cos(TAU * i / inner), Math.sin(TAU * i / inner));
				const speed = R * 3.6 * .46;
				add({
					vx: dx * speed,
					vy: dy * speed,
					drag: 3.6,
					fall: R * .15,
					life: life(.45, .55),
					size: R * .03,
					color: c0,
					endColor: mixColor$1(c0, WHITE$1, .5),
					shift: .6,
					fadeTail: .1
				});
			}
			for (let i = 0; i < outer; i += 1) {
				const [dx, dy, dz] = sphere(i, outer, .4);
				const speed = R * 2.6 * (.92 + rng() * .12);
				add({
					vx: dx * speed,
					vy: dy * speed - R * .2,
					drag: 2.6,
					fall: R * .9,
					life: life(.88, .99),
					size: R * .013,
					color: gold,
					endColor: mixColor$1(gold, EMBER, .6),
					shift: .6,
					trail: .35 + trailK * .9,
					segments: 4,
					trailColor: mixColor$1(gold, EMBER, .3),
					fadeTail: .45,
					glitter: .3 + twinkleK * .4,
					depth: depthOf(dz) * .9
				});
			}
			flash(0, 0, 0, R * 1, c0, .34);
			break;
		}
		case "mine": {
			const volleys = Math.max(4, Math.min(8, Math.round(D * 2.6)));
			const per = Math.max(4, Math.round(n / volleys));
			const k = 1.7;
			for (let v = 0; v < volleys; v += 1) {
				const delay = v / volleys * D * .55;
				const lean = (v % 2 === 0 ? -1 : 1) * (.12 + rng() * .2);
				const color = c(v);
				const lifeV = Math.min(.9 + rng() * .5, D * .6);
				for (let i = 0; i < per; i += 1) {
					const angle = -Math.PI / 2 + lean + ((i + .5) / per - .5) * 1.3 + (rng() - .5) * .12;
					const speed = R * k * (1.45 + rng() * .45);
					add({
						start: delay,
						vx: Math.cos(angle) * speed,
						vy: Math.sin(angle) * speed,
						drag: k,
						fall: R * .9,
						life: lifeV * (.8 + rng() * .2),
						size: R * .02,
						color,
						endColor: mixColor$1(color, WHITE$1, .6),
						shift: .7,
						trail: .1 + trailK * .3,
						segments: 3,
						fadeTail: .3,
						twinkle: twinkleK
					});
				}
				flash(0, 0, delay, R * .35, color, .18);
			}
			break;
		}
		default: return kind;
	}
	for (let i = 0; i < stars.length; i += 1) stars[i].rank = (i + 1) * GOLDEN % 1;
	let end = at;
	for (const star of stars) end = Math.max(end, star.start + star.life);
	for (const item of flashes) end = Math.max(end, item.at + item.life);
	return {
		at,
		end,
		stars,
		flashes
	};
};
/** 星点燃后 tau 秒的位置（写进 out，不分配）。 */
var starPosition = (star, tau, out) => {
	const t = tau < 0 ? 0 : tau;
	const f = (1 - Math.exp(-star.drag * t)) / star.drag;
	let x = star.x0 + star.vx * f;
	let y = star.y0 + star.vy * f + star.fall * (t - f);
	if (star.spiral > 0) {
		const r = star.spiral * (1 - Math.exp(-3 * t));
		const a = star.phase + star.spin * t;
		x += r * Math.cos(a);
		y += r * Math.sin(a);
	}
	out.x = x;
	out.y = y;
	return out;
};
/** 不含点滅的亮度（尾迹用）：点燃、背面变暗、末段熄灭。 */
var starBase = (star, tau) => {
	if (tau < 0 || tau > star.life) return 0;
	const u = tau / star.life;
	let b = star.depth * clamp01$2(tau / .035);
	if (u > 1 - star.fadeTail) {
		const k = (1 - u) / star.fadeTail;
		b *= k * k * (3 - 2 * k);
	}
	return b;
};
/** 星在 tau 时的亮度（0..1，超出寿命为 0）。 */
var starBrightness = (star, tau) => {
	let b = starBase(star, tau);
	if (b <= 0) return 0;
	if (star.strobe > 0 && tau > star.strobeFrom) {
		const on = (tau * star.strobe + star.phase) % 1 < .42;
		b *= on ? 1 : .05;
	}
	const u = tau / star.life;
	if (star.twinkle > 0 && u > .5) {
		const n = hash01$1(Math.floor(tau * 24), star.phase * 97);
		b *= 1 - star.twinkle * clamp01$2((u - .5) / .2) * (n < .45 ? .85 : 0);
	}
	return b;
};
/** 星在 tau 时的颜色：变色 + 金粉碎闪时偏白。 */
var starColor = (star, tau) => {
	const u = tau / star.life;
	let color = star.shift < 1 ? mixColor$1(star.color, star.endColor, (u - star.shift) / .1) : star.color;
	if (star.glitter > 0 && hash01$1(Math.floor(tau * 30), star.phase * 53) < star.glitter * .35) color = mixColor$1(color, WHITE$1, .75);
	return color;
};
/** 星在 tau 时的直径：随燃烧变小，金粉闪一下时变大。 */
var starSize = (star, tau) => {
	const u = clamp01$2(tau / star.life);
	let size = star.size * (1 - .45 * u);
	if (star.glitter > 0 && hash01$1(Math.floor(tau * 30), star.phase * 53) < star.glitter * .35) size *= 1.6;
	return size;
};
var burstActive = (plan, time) => time >= plan.at && time <= plan.end;
var scratchA = {
	x: 0,
	y: 0
};
var scratchB = {
	x: 0,
	y: 0
};
/** 一段拖尾：从 a（新）到 b（旧）。 */
var emitSegment = (emit, a, b, thickness, alpha, tint) => {
	const dx = a.x - b.x;
	const dy = a.y - b.y;
	const length = Math.hypot(dx, dy);
	if (length < .6 || alpha < .01) return true;
	const rotation = Math.atan2(dy, dx) + Math.PI / 2;
	return emit("streak", (a.x + b.x) / 2, (a.y + b.y) / 2, thickness, length + thickness * .5, rotation, alpha, tint);
};
/** 某一时刻这批烟花一共要多少个精灵（不抽稀时）。 */
var burstDemand = (plans, time) => {
	let stars = 0;
	let flashes = 0;
	for (const plan of plans) {
		if (!burstActive(plan, time)) continue;
		for (const item of plan.flashes) if (time >= item.at && time < item.at + item.life) flashes += 2;
		for (const star of plan.stars) {
			const tau = time - star.start;
			if (tau >= 0 && tau <= star.life) stars += 1 + star.segments;
		}
	}
	return {
		stars,
		flashes
	};
};
/** 画出 time 时刻的所有星与闪光。超出 budget 时按 rank 等比例抽稀每一朵。返回用掉的精灵数。 */
var drawBursts = (plans, time, budget, emit) => {
	const demand = burstDemand(plans, time);
	if (demand.stars + demand.flashes === 0 || budget <= 0) return 0;
	const keep = demand.stars + demand.flashes <= budget ? 2 : Math.max(0, (budget - demand.flashes) * .97) / Math.max(1, demand.stars);
	let used = 0;
	const put = (texture, x, y, w, h, r, a, tint) => {
		if (used >= budget) return false;
		if (!emit(texture, x, y, w, h, r, a, tint)) return false;
		used += 1;
		return true;
	};
	for (const plan of plans) {
		if (!burstActive(plan, time)) continue;
		for (const item of plan.flashes) {
			const age = time - item.at;
			if (age < 0 || age >= item.life) continue;
			const k = age / item.life;
			const alpha = clamp01$2(age / .02) * (1 - k) ** 2;
			const halo = item.size * (.55 + .6 * Math.sqrt(k));
			if (!put("flash", item.x, item.y, halo, halo, 0, alpha * .55, item.color)) return used;
			const core = item.size * .35 * (1 - k * .6);
			if (!put("flash", item.x, item.y, core, core, 0, alpha, 16777215)) return used;
		}
	}
	for (const plan of plans) {
		if (!burstActive(plan, time)) continue;
		for (const star of plan.stars) {
			const tau = time - star.start;
			if (tau < 0 || tau > star.life || star.rank >= keep) continue;
			const base = starBase(star, tau);
			if (base <= 0) continue;
			const head = starPosition(star, tau, scratchA);
			const hx = head.x;
			const hy = head.y;
			const size = starSize(star, tau);
			if (star.segments > 0) {
				const step = star.trail / star.segments;
				let prevX = hx;
				let prevY = hy;
				for (let j = 1; j <= star.segments; j += 1) {
					const back = Math.max(0, tau - step * j);
					const old = starPosition(star, back, scratchB);
					const fade = (1 - (j - 1) / star.segments) ** 1.3;
					const thickness = Math.max(1.2, size * .75 * (1 - .45 * (j / star.segments)));
					scratchA.x = prevX;
					scratchA.y = prevY;
					if (!emitSegment(put, scratchA, old, thickness, base * fade * .95, star.trailColor)) return used;
					prevX = old.x;
					prevY = old.y;
					if (back <= 0) break;
				}
			}
			const alpha = starBrightness(star, tau);
			if (alpha < .01) continue;
			const tint = starColor(star, tau);
			const drawn = star.tex === 1 ? size * 3.4 : size * 3.4;
			if (!put(star.tex === 1 ? "star4" : "glow", hx, hy, drawn, drawn, star.phase, alpha, tint)) return used;
		}
	}
	return used;
};
/** 尾部掉下的火星寿命（秒）与发射间隔。 */
var LAUNCH_EMBER_LIFE = .6;
var LAUNCH_EMBER_STEP = .032;
var LAUNCH_TRAIL_SEGMENTS = 5;
/** 升空尾迹结束（最后一颗火星熄灭）的时刻。 */
var launchEnd = (launch) => launch.at + launch.duration + LAUNCH_EMBER_LIFE;
/** 弹头在进度 p（0..1）处的位置：减速上升（到顶速度为 0），左右摇曳、越到顶越稳。 */
var launchHead = (launch, p, salt, out) => {
	const k = clamp01$2(p);
	const rise = 1 - (1 - k) ** 2;
	const span = Math.hypot(launch.toX - launch.fromX, launch.toY - launch.fromY);
	const freq = 2.2 + hash01$1(1, salt) * 1.6;
	const phase = hash01$1(2, salt) * TAU;
	const sway = Math.sin(k * freq * TAU + phase) * span * .018 * (1 - k * .7);
	out.x = lerp(launch.fromX, launch.toX, rise) + sway;
	out.y = lerp(launch.fromY, launch.toY, rise);
	return out;
};
/** 画一条升空尾迹：弹头（光点 + 白芯）、往回的拖尾段、一路掉下的火星。unit = 画面短边。 */
var drawLaunch = (launch, time, unit, emit) => {
	const age = time - launch.at;
	if (age < 0 || time > launchEnd(launch)) return true;
	const salt = hashString(launch.seed) % 1e5;
	const duration = Math.max(.05, launch.duration);
	const color = launch.color;
	const ember = mixColor$1(color, GOLD, .55);
	const size = unit * .009;
	const firstJ = Math.max(0, Math.ceil((age - LAUNCH_EMBER_LIFE) / LAUNCH_EMBER_STEP));
	const lastJ = Math.floor(Math.min(age, duration) / LAUNCH_EMBER_STEP);
	for (let j = firstJ; j <= lastJ; j += 1) {
		const born = j * LAUNCH_EMBER_STEP;
		const tau = age - born;
		if (tau < 0 || tau > .6) continue;
		const from = launchHead(launch, born / duration, salt, scratchB);
		const vx = (hash01$1(j * 3 + 1, salt) - .5) * unit * .12;
		const vy = (hash01$1(j * 3 + 2, salt) - .2) * unit * .05;
		const drag = 2.4;
		const fall = unit * .09;
		const f = (1 - Math.exp(-2.4 * tau)) / drag;
		const x = from.x + vx * f;
		const y = from.y + vy * f + fall * (tau - f);
		const k = tau / LAUNCH_EMBER_LIFE;
		const flicker = hash01$1(j * 7 + Math.floor(tau * 20), salt) < .3 ? .4 : 1;
		const alpha = (1 - k) ** 1.5 * flicker * .85;
		const s = size * (.35 + hash01$1(j * 5, salt) * .35) * (1 - k * .5);
		if (!emit("glow", x, y, s * 2.6, s * 2.6, 0, alpha, ember)) return false;
	}
	if (age > duration) return true;
	const p = age / duration;
	const head = launchHead(launch, p, salt, scratchA);
	const hx = head.x;
	const hy = head.y;
	let prevX = hx;
	let prevY = hy;
	for (let j = 1; j <= LAUNCH_TRAIL_SEGMENTS; j += 1) {
		const old = launchHead(launch, Math.max(0, p - .07 * j / duration), salt, scratchB);
		const fade = 1 - (j - 1) / LAUNCH_TRAIL_SEGMENTS;
		scratchA.x = prevX;
		scratchA.y = prevY;
		if (!emitSegment(emit, scratchA, old, Math.max(1, size * .9 * fade), .8 * fade, mixColor$1(color, 16751164, .3))) return false;
		prevX = old.x;
		prevY = old.y;
	}
	const pulse = .85 + .15 * Math.sin(age * 40 + salt);
	const dim = 1 - .35 * clamp01$2((p - .8) / .2);
	if (!emit("glow", hx, hy, size * 4.2 * pulse, size * 4.2 * pulse, 0, .9 * dim, color)) return false;
	return emit("dot", hx, hy, size * .9, size * .9, 0, dim, mixColor$1(color, WHITE$1, .8));
};
/** 某一时刻升空尾迹要多少精灵（上限估计）。 */
var launchDemand = (launch, time) => {
	const age = time - launch.at;
	if (age < 0 || time > launchEnd(launch)) return 0;
	return Math.floor(Math.min(age, LAUNCH_EMBER_LIFE) / LAUNCH_EMBER_STEP) + 1 + (age <= launch.duration ? 7 : 0);
};
//#endregion
//#region src/components/visualizer/hanabi/mg/fireworks.ts
/** 方案缓存上限：超过就只保留此刻还活着的。 */
var PLAN_CACHE_LIMIT = 160;
var createFireworks = (pixi, textures, options) => {
	const view = new pixi.Container({ isRenderGroup: true });
	const unit = Math.min(options.width, options.height);
	const maxParticles = Math.max(0, Math.floor(options.maxParticles));
	const poolOf = (blendMode) => {
		const layer = new pixi.Container();
		layer.blendMode = blendMode;
		view.addChild(layer);
		return {
			layer,
			sprites: [],
			used: 0,
			shown: 0
		};
	};
	const normal = poolOf("normal");
	const additive = poolOf("add");
	let used = 0;
	const plans = /* @__PURE__ */ new Map();
	const active = [];
	const textureOf = {
		glow: textures.glow,
		dot: textures.dot,
		star4: textures.star4,
		streak: textures.streak,
		flash: textures.glow
	};
	const emit = (texture, x, y, width, height, rotation, alpha, tint) => {
		if (used >= maxParticles) return false;
		const pool = texture === "flash" ? additive : normal;
		let sprite = pool.sprites[pool.used];
		if (!sprite) {
			sprite = new pixi.Sprite(textures.glow);
			sprite.anchor.set(.5);
			pool.layer.addChild(sprite);
			pool.sprites.push(sprite);
		}
		pool.used += 1;
		sprite.texture = textureOf[texture];
		sprite.visible = true;
		sprite.position.set(x, y);
		sprite.rotation = rotation;
		sprite.width = width;
		sprite.height = height;
		sprite.alpha = alpha > 1 ? 1 : alpha;
		sprite.tint = tint;
		used += 1;
		return true;
	};
	const planOf = (event) => {
		let plan = plans.get(event);
		if (!plan) {
			plan = planBurst(event, options.palette, {
				unit,
				amount: options.amount
			});
			plans.set(event, plan);
		}
		return plan;
	};
	const hideRest = (pool) => {
		for (let i = pool.used; i < pool.shown; i += 1) pool.sprites[i].visible = false;
		pool.shown = pool.used;
		pool.used = 0;
	};
	const update = (time, bursts, launches) => {
		used = 0;
		active.length = 0;
		for (const event of bursts) {
			if (time < event.at || time > event.at + event.spec.duration) continue;
			const plan = planOf(event);
			if (burstActive(plan, time)) active.push(plan);
		}
		if (plans.size > PLAN_CACHE_LIMIT) {
			const keep = new Set(active);
			for (const [event, plan] of plans) if (!keep.has(plan)) plans.delete(event);
		}
		let launchBudget = 0;
		for (const launch of launches) {
			if (time < launch.at || time > launchEnd(launch)) continue;
			launchBudget += launchDemand(launch, time);
		}
		launchBudget = Math.min(launchBudget, Math.floor(maxParticles * .2));
		for (const launch of launches) {
			if (used >= launchBudget) break;
			if (!drawLaunch(launch, time, unit, emit)) break;
		}
		drawBursts(active, time, maxParticles - used, emit);
		hideRest(normal);
		hideRest(additive);
		view.visible = used > 0;
	};
	return {
		view,
		update,
		destroy: () => {
			plans.clear();
			view.destroy({ children: true });
		}
	};
};
//#endregion
//#region src/components/visualizer/hanabi/mg/glow.ts
var BASE = {
	strength: 1.1,
	threshold: .2,
	knee: .25,
	levels: 5,
	spread: .85,
	tint: [
		1,
		.96,
		.9
	]
};
/** amount = tuning.glow（0..2）；padding 让光晕能晕出烟花层的包围盒（逻辑像素）。 */
var createHanabiGlow = (pixi, amount, quality = {
	resolution: null,
	levelDrop: 0
}, padding = 48) => {
	const filter = createBloomFilter(pixi, {
		...BASE,
		strength: BASE.strength * Math.max(0, amount),
		levels: Math.max(1, BASE.levels - quality.levelDrop),
		padding
	});
	filter.resolution = quality.resolution ?? "inherit";
	return filter;
};
//#endregion
//#region src/components/visualizer/hanabi/text/animations.ts
/** 每种入场一个字的时长（秒）。 */
var ENTER_DURATION = {
	pop: .45,
	drop: .62,
	rise: .6,
	spin: .62,
	wipe: .42,
	type: .12,
	scramble: .75,
	stretch: .55,
	elastic: .85,
	split: .5,
	spiral: .85,
	flip: .55,
	glitch: .6,
	stamp: .5,
	wave: .75,
	zoom: .6,
	burst: .75
};
/** 字「到位」大致在入场的哪个比例（字底色块在这时出现，免得空色块等着字飞来）。 */
var ENTER_ARRIVAL = {
	pop: 0,
	drop: .4,
	rise: .3,
	spin: .2,
	wipe: 0,
	type: 0,
	scramble: 0,
	stretch: .1,
	elastic: .1,
	split: .3,
	spiral: .45,
	flip: .15,
	glitch: 0,
	stamp: .35,
	wave: .3,
	zoom: .25,
	burst: .3
};
/** stamp 砸到位的时刻（占入场时长的比例），整组在这一刻震动。 */
var STAMP_IMPACT = .5;
var clamp01 = (value) => value <= 0 ? 0 : value >= 1 ? 1 : value;
var easeOutCubic$1 = (t) => 1 - (1 - t) ** 3;
var easeInCubic = (t) => t * t * t;
var easeInQuad = (t) => t * t;
var easeOutQuad = (t) => 1 - (1 - t) * (1 - t);
var easeOutExpo$1 = (t) => t >= 1 ? 1 : 1 - 2 ** (-10 * t);
var easeOutBack$1 = (t, s = 1.70158) => 1 + (s + 1) * (t - 1) ** 3 + s * (t - 1) ** 2;
var easeInBack = (t, s = 1.70158) => (s + 1) * t * t * t - s * t * t;
var easeInOutCubic = (t) => t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
/** 衰减余弦 / 正弦：乘 (1 - q) 保证 q = 1 时正好归零。 */
var dampedCos = (q, freq, decay) => Math.exp(-decay * q) * Math.cos(freq * q) * (1 - q);
var dampedSin = (q, freq, decay) => Math.exp(-decay * q) * Math.sin(freq * q) * (1 - q);
/** 整数哈希 → 0..1（乱码、故障逐帧取值用；纯函数）。 */
var hash01 = (a, b = 0) => {
	let h = Math.imul((a | 0) ^ 2654435769, 2246822507) ^ Math.imul((b | 0) + 1663821227, 3266489909);
	h ^= h >>> 15;
	h = Math.imul(h, 739982445);
	h ^= h >>> 12;
	h = Math.imul(h, 695872825);
	h ^= h >>> 15;
	return (h >>> 0) / 4294967296;
};
var restPose = () => ({
	dx: 0,
	dy: 0,
	scaleX: 1,
	scaleY: 1,
	rotation: 0,
	alpha: 1,
	skew: 0,
	scramble: -1,
	rgbSplit: 0,
	blur: 0,
	split: 0,
	backside: false,
	reveal: 1
});
var restSing = () => ({
	dx: 0,
	dy: 0,
	scale: 1,
	scaleX: 1,
	scaleY: 1,
	rotation: 0,
	flash: 0,
	glow: 0,
	color: 0
});
/** 按 motion 缩放动作幅度（位移、旋转、缩放偏离 1 的部分、错切、分色）。 */
var applyMotion = (pose, motion) => {
	if (motion === 1) return pose;
	pose.dx *= motion;
	pose.dy *= motion;
	pose.rotation *= motion;
	pose.skew *= motion;
	pose.rgbSplit *= motion;
	pose.scaleX = 1 + (pose.scaleX - 1) * motion;
	pose.scaleY = 1 + (pose.scaleY - 1) * motion;
	return pose;
};
var scaled = (pose, scale) => {
	pose.scaleX = scale;
	pose.scaleY = scale;
	return pose;
};
/** 入场：p = 这个字的入场进度 0..1；p = 1 时一定回到静止姿态。 */
var enterPose = (fx, p, ctx) => {
	const pose = restPose();
	if (p >= 1) return pose;
	const q = clamp01(p);
	const [r0, r1, r2] = ctx.rand;
	switch (fx) {
		case "pop": {
			const s = easeOutBack$1(q, 2.4);
			scaled(pose, s);
			pose.scaleY = s * (1 + .14 * dampedSin(q, 14, 3));
			pose.scaleX = s * (1 - .1 * dampedSin(q, 14, 3));
			pose.rotation = (r0 - .5) * .7 * (1 - easeOutCubic$1(q));
			pose.dy = .25 * (1 - easeOutCubic$1(q));
			pose.alpha = clamp01(q * 6);
			break;
		}
		case "drop":
			if (q < .48) {
				const f = q / .48;
				pose.dy = -2.4 * (1 - f * f);
				pose.scaleY = 1 + .3 * f;
				pose.scaleX = 1 - .12 * f;
			} else {
				const f = (q - .48) / .52;
				pose.dy = -.32 * Math.abs(Math.sin(f * Math.PI * 2)) * Math.exp(-3 * f) * (1 - f);
				pose.scaleY = 1 - .3 * dampedCos(f, 16, 4);
				pose.scaleX = 1 + .22 * dampedCos(f, 16, 4);
			}
			pose.alpha = clamp01(q * 7);
			break;
		case "rise": {
			const e = easeOutCubic$1(clamp01(q / .58));
			pose.dy = 1.7 * (1 - e);
			if (q < .58) {
				pose.scaleY = 1 + .55 * (1 - e);
				pose.scaleX = 1 - .28 * (1 - e);
			} else {
				const g = (q - .58) / .42;
				pose.scaleY = 1 - .2 * dampedSin(g, 11, 2.5);
				pose.scaleX = 1 + .16 * dampedSin(g, 11, 2.5);
				pose.dy += .08 * dampedSin(g, 11, 2.5);
			}
			pose.alpha = clamp01(q * 4);
			break;
		}
		case "spin": {
			const e = easeOutBack$1(q, 1.9);
			pose.rotation = -2.6 * (1 - e) * (r0 < .5 ? 1 : -1);
			scaled(pose, .15 + .85 * e);
			pose.dx = -.7 * (1 - easeOutCubic$1(q)) * ctx.dirX;
			pose.dy = -.7 * (1 - easeOutCubic$1(q)) * ctx.dirY - .3 * Math.sin(Math.PI * q) * (1 - q);
			pose.alpha = clamp01(q * 4);
			break;
		}
		case "wipe": {
			const e = easeOutCubic$1(q);
			pose.reveal = easeOutCubic$1(clamp01(q / .8));
			pose.dx = -.35 * (1 - e) * ctx.dirX;
			pose.dy = -.35 * (1 - e) * ctx.dirY;
			pose.skew = -.3 * (1 - e);
			pose.alpha = clamp01(q * 8);
			break;
		}
		case "type":
			pose.alpha = q > 0 ? 1 : 0;
			scaled(pose, 1 + .3 * (1 - clamp01(q / .6)) ** 2);
			break;
		case "scramble":
			pose.alpha = clamp01(q * 8);
			if (q < .72) {
				const frame = Math.floor(ctx.time * 22);
				pose.scramble = Math.floor(hash01(frame, Math.floor(r0 * 1e6)) * 1e6);
				pose.dy = (hash01(frame + 7, Math.floor(r1 * 1e6)) - .5) * .12;
				pose.alpha *= .75 + .25 * hash01(frame + 13, 1);
			} else scaled(pose, 1 + .16 * (1 - (q - .72) / .28) ** 2);
			break;
		case "stretch": {
			const k = (1 - q) ** 3;
			pose.scaleX = 1 + 2 * k - .16 * dampedSin(q, 13, 3);
			pose.scaleY = 1 - .72 * k + .12 * dampedSin(q, 13, 3);
			pose.dx = -1.4 * k * ctx.dirX;
			pose.dy = -1.4 * k * ctx.dirY;
			pose.alpha = clamp01(q * 5);
			break;
		}
		case "elastic": {
			const angle = r0 * Math.PI * 2;
			const spring = Math.exp(-4.2 * q) * Math.cos(q * Math.PI * 4.5) * (1 - q);
			pose.dx = Math.cos(angle) * 1.6 * spring;
			pose.dy = Math.sin(angle) * 1.6 * spring;
			pose.rotation = (r1 - .5) * .8 * spring;
			pose.scaleX = 1 + .18 * Math.abs(spring);
			pose.scaleY = 1 - .12 * Math.abs(spring);
			pose.alpha = clamp01(q * 5);
			break;
		}
		case "split":
			pose.split = 1 - easeOutExpo$1(clamp01(q / .8));
			if (q > .8) {
				const g = (q - .8) / .2;
				pose.scaleX = 1 + .1 * dampedSin(g, 10, 2);
				pose.scaleY = 1 - .08 * dampedSin(g, 10, 2);
			}
			pose.alpha = clamp01(q * 5);
			break;
		case "spiral": {
			const e = easeOutCubic$1(q);
			const radius = 3.4 * (1 - e);
			const angle = r0 * Math.PI * 2 + Math.PI * 2.5 * (1 - e);
			pose.dx = Math.cos(angle) * radius;
			pose.dy = Math.sin(angle) * radius * .8;
			pose.rotation = -Math.PI * 2 * (1 - e) * (r1 < .5 ? 1 : -1);
			scaled(pose, .25 + .75 * easeOutBack$1(q, 1.5));
			pose.alpha = clamp01(q * 3);
			break;
		}
		case "flip": {
			const phi = Math.PI * 2.5 * (1 - easeOutCubic$1(q));
			pose.scaleX = Math.cos(phi);
			pose.backside = pose.scaleX < 0;
			pose.scaleY = 1 + .08 * Math.sin(phi);
			pose.dy = -.3 * Math.sin(Math.PI * q) * (1 - q);
			pose.alpha = clamp01(q * 6);
			break;
		}
		case "glitch":
			if (q < .8) {
				const frame = Math.floor(ctx.time * 24);
				const seed = Math.floor(r0 * 1e6);
				const intensity = 1 - q / .8;
				const h1 = hash01(frame, seed), h2 = hash01(frame, seed + 1), h3 = hash01(frame, seed + 2), h4 = hash01(frame, seed + 3);
				pose.dx = h2 > .35 ? (h1 - .5) * .9 * intensity : 0;
				pose.rgbSplit = (.05 + .13 * h3) * intensity;
				pose.skew = h4 > .7 ? (h1 - .5) * .9 * intensity : 0;
				pose.scaleX = h2 > .82 ? 1 + .4 * intensity : 1;
				pose.alpha = clamp01(q * 10) * (hash01(frame, seed + 4) > .18 ? 1 : .25);
			}
			break;
		case "stamp":
			if (q < .5) {
				const f = q / STAMP_IMPACT;
				scaled(pose, 2.6 - 1.6 * easeInQuad(f));
				pose.rotation = (r0 - .5) * .35 * (1 - f);
				pose.alpha = clamp01(f * 2.2);
			} else {
				const f = (q - STAMP_IMPACT) / .5;
				pose.scaleX = 1 + .22 * dampedCos(f, 17, 4);
				pose.scaleY = 1 - .22 * dampedCos(f, 17, 4);
			}
			break;
		case "wave": {
			const k = (1 - q) ** 1.5;
			pose.dy = 1.1 * k * Math.cos(q * Math.PI * 3);
			pose.rotation = .4 * k * Math.sin(q * Math.PI * 3);
			pose.scaleY = 1 + .18 * k * Math.sin(q * Math.PI * 3 + .6);
			pose.alpha = clamp01(q * 4);
			break;
		}
		case "zoom": {
			const k = 1.8 * (1 - easeOutExpo$1(q));
			scaled(pose, 1 + k * 1.5);
			pose.dx = -ctx.toCenterX * k;
			pose.dy = -ctx.toCenterY * k;
			pose.blur = (1 - q) ** 1.4;
			pose.alpha = clamp01(q * 3.5);
			break;
		}
		case "burst": {
			const e = easeOutBack$1(q, 1.8);
			pose.dx = ctx.toCenterX * (1 - e);
			pose.dy = ctx.toCenterY * (1 - e);
			scaled(pose, .2 + .8 * easeOutBack$1(clamp01(q * 1.3), 1.6));
			pose.rotation = (r2 - .5) * 4 * (1 - easeOutCubic$1(q));
			pose.alpha = clamp01(q * 6);
			break;
		}
	}
	return applyMotion(pose, ctx.motion);
};
/** 退场：p = 这个字的退场进度 0..1；p = 0 为静止姿态，p = 1 时 alpha 一定为 0。 */
var exitPose = (fx, p, ctx) => {
	const pose = restPose();
	if (p <= 0) return pose;
	const q = clamp01(p);
	const [r0, r1, r2] = ctx.rand;
	switch (fx) {
		case "ascend": {
			const e = easeInCubic(q);
			pose.dy = (q < .22 ? Math.sin(q / .22 * Math.PI) * .12 : 0) - 2.8 * e;
			pose.dx = (r0 - .5) * .7 * e;
			pose.rotation = (r1 - .5) * .5 * e;
			pose.scaleY = 1 + .45 * e;
			pose.scaleX = 1 - .22 * e;
			pose.alpha = 1 - easeInQuad(q);
			break;
		}
		case "scatter": {
			let ox = -ctx.toCenterX + (r0 - .5) * 2;
			let oy = -ctx.toCenterY + (r1 - .5) * 2;
			const len = Math.hypot(ox, oy) || 1;
			ox /= len;
			oy /= len;
			const e = easeOutCubic$1(q);
			const dist = 2.4 + r2 * 1.8;
			pose.dx = ox * dist * e;
			pose.dy = oy * dist * e;
			pose.rotation = (r1 - .5) * 3.2 * e;
			scaled(pose, 1 - .65 * e);
			pose.alpha = 1 - q ** 1.6;
			break;
		}
		case "shrink": {
			const s = q < .2 ? 1 + .16 * Math.sin(q / .2 * Math.PI / 2) : 1.16 * (1 - easeInBack((q - .2) / .8, 1.4));
			scaled(pose, Math.max(0, s));
			pose.rotation = (r0 - .5) * .9 * q;
			pose.alpha = q > .8 ? (1 - q) / .2 : 1;
			break;
		}
		case "slide": {
			const e = easeInBack(q, 1.6);
			const dist = ctx.slideDistance ?? 7;
			pose.dx = ctx.dirX * dist * e;
			pose.dy = ctx.dirY * dist * e;
			pose.scaleX = 1 + .45 * easeInQuad(q) * Math.abs(ctx.dirX);
			pose.scaleY = 1 + .45 * easeInQuad(q) * Math.abs(ctx.dirY);
			pose.skew = -.45 * easeInQuad(q) * Math.sign(ctx.dirX || 1);
			pose.alpha = 1 - clamp01((q - .45) / .55) ** 1.5;
			break;
		}
		case "dissolve": {
			const flicker = hash01(Math.floor(ctx.time * 20), Math.floor(r0 * 1e6));
			pose.alpha = (1 - q) ** 1.3 * (1 - .45 * q * flicker);
			scaled(pose, 1 + .14 * easeOutQuad(q));
			pose.dy = -.35 * easeOutQuad(q);
			pose.blur = q;
			break;
		}
		case "fall": {
			const e = easeInQuad(q);
			pose.dy = 3 * e;
			pose.dx = .28 * Math.sin(q * Math.PI * 2 + r0 * 6) * q;
			pose.rotation = (r1 - .5) * 1.2 * e;
			pose.scaleY = 1 + .4 * e;
			pose.scaleX = 1 - .25 * e;
			pose.alpha = 1 - q ** 1.6;
			break;
		}
		case "blink": {
			const on = q < .14 || q >= .24 && q < .4 || q >= .5 && q < .6 || q >= .7 && q < .76 || q >= .82 && q < .85;
			pose.alpha = on && q < 1 ? 1 : 0;
			scaled(pose, 1 + (on ? .05 * q : 0));
			break;
		}
	}
	if (q >= 1) pose.alpha = 0;
	return applyMotion(pose, ctx.motion);
};
/** 强调：u = 被唱到后过了多少秒（< 0 为还没唱到），duration = 这个字被唱的时长。 */
var singPose = (fx, u, duration, rand, motion) => {
	const pose = restSing();
	if (u < 0 || fx === "none") return pose;
	const hold = Math.max(duration, .12);
	const envelope = clamp01(u / .08) * (1 - clamp01((u - hold) / .35));
	switch (fx) {
		case "bounce": {
			const T = .3;
			if (u < T) pose.dy = -.26 * Math.sin(u / T * Math.PI);
			else if (u < .45999999999999996) pose.dy = -.06 * Math.sin((u - T) / .16 * Math.PI);
			const land = u - T;
			if (land >= 0 && land < .3) {
				const f = land / .3;
				pose.scaleY = 1 - .14 * dampedCos(f, 14, 3);
				pose.scaleX = 1 + .1 * dampedCos(f, 14, 3);
			} else if (u < T) pose.scaleY = 1 + .08 * Math.sin(u / T * Math.PI);
			break;
		}
		case "flash":
			pose.flash = Math.exp(-u / .16);
			pose.scale = 1 + .2 * Math.exp(-u / .1) * clamp01(u / .03);
			break;
		case "swell":
			pose.scale = 1 + .24 * easeOutBack$1(clamp01(u / .18), 2) * (1 - clamp01((u - hold) / .35));
			break;
		case "shake": {
			const decay = Math.exp(-Math.max(0, u - hold) / .08);
			const k = clamp01(u / .04) * decay * (u < hold + .4 ? 1 : 0);
			pose.dx = .06 * Math.sin(u * 61 + rand * 9) * k;
			pose.dy = .04 * Math.sin(u * 47 + rand * 5) * k;
			pose.rotation = .08 * Math.sin(u * 53 + rand * 7) * k;
			break;
		}
		case "jump": {
			const T = .42;
			if (u < T) {
				const f = u / T;
				pose.dy = -.5 * Math.sin(f * Math.PI);
				pose.rotation = (rand < .5 ? 1 : -1) * .22 * Math.sin(f * Math.PI * 2) * (1 - f);
				pose.scaleY = 1 + .2 * Math.sin(f * Math.PI) * (1 - f);
				pose.scaleX = 1 - .12 * Math.sin(f * Math.PI) * (1 - f);
			} else if (u < .77) {
				const f = (u - T) / .35;
				pose.scaleY = 1 - .2 * dampedCos(f, 13, 3);
				pose.scaleX = 1 + .16 * dampedCos(f, 13, 3);
			}
			break;
		}
		case "glow":
			pose.glow = envelope;
			pose.flash = .35 * envelope;
			pose.scale = 1 + .07 * envelope;
			break;
		case "underline":
			pose.dy = -.05 * envelope;
			break;
		case "color":
			pose.color = clamp01(u / .1);
			pose.scale = 1 + .14 * Math.exp(-u / .12) * clamp01(u / .03);
	}
	if (motion !== 1) {
		pose.dx *= motion;
		pose.dy *= motion;
		pose.rotation *= motion;
		pose.scale = 1 + (pose.scale - 1) * motion;
		pose.scaleX = 1 + (pose.scaleX - 1) * motion;
		pose.scaleY = 1 + (pose.scaleY - 1) * motion;
	}
	return pose;
};
/** 叠加：enter ∘ exit（位移相加、缩放相乘、透明度相乘，特殊字段取非静止的一方）。结果写进 out。 */
var combinePoses = (a, b, out = restPose()) => {
	out.dx = a.dx + b.dx;
	out.dy = a.dy + b.dy;
	out.scaleX = a.scaleX * b.scaleX;
	out.scaleY = a.scaleY * b.scaleY;
	out.rotation = a.rotation + b.rotation;
	out.alpha = a.alpha * b.alpha;
	out.skew = a.skew + b.skew;
	out.scramble = a.scramble >= 0 ? a.scramble : b.scramble;
	out.rgbSplit = a.rgbSplit + b.rgbSplit;
	out.blur = Math.max(a.blur, b.blur);
	out.split = Math.max(a.split, b.split);
	out.backside = a.backside || b.backside;
	out.reveal = Math.min(a.reveal, b.reveal);
	return out;
};
/** 入场的先后次序：阅读顺序；scramble / glitch 打乱；zoom / burst 从中间往两边。 */
var enterOrder = (fx, count, rand) => {
	const order = Array.from({ length: count }, (_, index) => index);
	if (fx === "scramble" || fx === "glitch") {
		for (let i = count - 1; i > 0; i -= 1) {
			const j = Math.floor(rand() * (i + 1));
			[order[i], order[j]] = [order[j], order[i]];
		}
		const rank = new Array(count);
		order.forEach((glyph, k) => {
			rank[glyph] = k;
		});
		return rank;
	}
	if (fx === "zoom" || fx === "burst") {
		const mid = (count - 1) / 2;
		return order.map((index) => Math.round(Math.abs(index - mid) * 2) / 2);
	}
	return order;
};
/** 每种入场的 stagger 倍率：burst 几乎同时炸开，stamp 一个一个砸得慢一点。 */
var STAGGER_FACTOR = {
	burst: .35,
	zoom: .6,
	stamp: 1.35,
	type: 1
};
/**
* 入场时间表。ranks[i] = 第 i 个字的出场名次（空白字为 -1，名次可以并列）。
* 最后一个字入场完成不晚于 deadline（该行第一个被唱的字）：先压缩 stagger，还不够再压缩单字时长（不短于 0.1 秒）。
*/
var scheduleEnter = (fx, ranks, enterAt, stagger, deadline) => {
	const maxRank = ranks.reduce((max, rank) => Math.max(max, rank), 0);
	let step = Math.max(0, stagger) * (STAGGER_FACTOR[fx] ?? 1);
	let duration = ENTER_DURATION[fx];
	const available = deadline - enterAt;
	if (step * maxRank + duration > available) {
		step = maxRank > 0 ? Math.max(0, Math.min(step, (available - duration) / maxRank)) : 0;
		if (step * maxRank + duration > available) {
			const ratio = Math.max(0, available) / (step * maxRank + duration);
			step *= ratio;
			duration = Math.max(.1, duration * ratio);
			if (step * maxRank + duration > available) step = maxRank > 0 ? Math.max(0, (available - duration) / maxRank) : 0;
		}
	}
	const start = ranks.map((rank) => rank < 0 ? NaN : enterAt + rank * step);
	return {
		start,
		duration,
		landed: start.map((value) => value + duration)
	};
};
/** 退场时间表：逐字错开，全部在 exitAt + exitDuration 前走完。 */
var scheduleExit = (ranks, exitAt, exitDuration) => {
	const maxRank = ranks.reduce((max, rank) => Math.max(max, rank), 0);
	const total = Math.max(.001, exitDuration);
	const step = maxRank > 0 ? Math.min(.05, total * .4 / maxRank) : 0;
	const each = total - step * maxRank;
	const start = ranks.map((rank) => rank < 0 ? NaN : exitAt + rank * step);
	return {
		start,
		end: start.map((value) => value + each)
	};
};
/** stamp 落定时整组的震动（像素）。impacts = 各次砸落的时刻；amplitude = 振幅（像素）。 */
var stampShake = (time, impacts, amplitude) => {
	let x = 0;
	let y = 0;
	for (let i = 0; i < impacts.length; i += 1) {
		const tau = time - impacts[i];
		if (tau < 0 || tau > .45) continue;
		const k = amplitude * Math.exp(-tau / .085);
		x += k * Math.sin(tau * 96 + i * 1.7);
		y += k * .8 * Math.sin(tau * 77 + i * 2.3 + 1);
	}
	return {
		x,
		y
	};
};
//#endregion
//#region src/components/visualizer/hanabi/text/blocks.ts
/** 每种色块对排版的要求：逐字色块要字距、逐词色块要词间隔、色带要行距。 */
var blockLayoutParams = (style, hardShadow) => {
	const params = { ...{
		none: {
			tracking: .02,
			wordGap: .12,
			lineHeight: 1.12,
			minAdvance: 0,
			stairStep: 0,
			padding: .1
		},
		tile: {
			tracking: .14,
			wordGap: .12,
			lineHeight: 1.3,
			minAdvance: .86,
			stairStep: 0,
			padding: .1
		},
		band: {
			tracking: .04,
			wordGap: .14,
			lineHeight: 1.42,
			minAdvance: 0,
			stairStep: 0,
			padding: .3
		},
		slant: {
			tracking: .04,
			wordGap: .72,
			lineHeight: 1.42,
			minAdvance: 0,
			stairStep: 0,
			padding: .36
		},
		double: {
			tracking: .04,
			wordGap: .68,
			lineHeight: 1.5,
			minAdvance: 0,
			stairStep: 0,
			padding: .4
		},
		pill: {
			tracking: .04,
			wordGap: .6,
			lineHeight: 1.42,
			minAdvance: 0,
			stairStep: 0,
			padding: .4
		},
		split: {
			tracking: .04,
			wordGap: .58,
			lineHeight: 1.42,
			minAdvance: 0,
			stairStep: 0,
			padding: .3
		},
		ticket: {
			tracking: .05,
			wordGap: .72,
			lineHeight: 1.48,
			minAdvance: 0,
			stairStep: 0,
			padding: .45
		},
		marker: {
			tracking: .03,
			wordGap: .14,
			lineHeight: 1.3,
			minAdvance: 0,
			stairStep: 0,
			padding: .14
		},
		outline: {
			tracking: .04,
			wordGap: .3,
			lineHeight: 1.55,
			minAdvance: 0,
			stairStep: 0,
			padding: .32
		},
		circle: {
			tracking: .24,
			wordGap: .14,
			lineHeight: 1.4,
			minAdvance: .95,
			stairStep: 0,
			padding: .12
		},
		stair: {
			tracking: .06,
			wordGap: .12,
			lineHeight: 1.6,
			minAdvance: .82,
			stairStep: .16,
			padding: .3
		}
	}[style] };
	if (hardShadow) params.padding += .08;
	return params;
};
/** 字色：实心色块上用 ink，没有色块 / 只有框线 / 荧光笔只垫半个字时用 paper。 */
var blockTextRole = (style) => style === "none" || style === "outline" || style === "marker" ? "paper" : "ink";
/** 把颜色压暗（硬阴影、单色调色板时的第二层）。 */
var darken = (color, amount) => {
	const k = 1 - amount;
	const r = Math.round((color >> 16 & 255) * k);
	const g = Math.round((color >> 8 & 255) * k);
	const b = Math.round((color & 255) * k);
	return r << 16 | g << 8 | b;
};
/**
* 一串字的色块框：沿行方向与法向投影所有字框取范围（大小字、阶梯错落都包进去），两端再各加 padL、上下加 padT。
*/
var runFrame = (glyphs, indices, padL, padT) => {
	const members = indices.map((index) => glyphs[index]).filter((glyph) => !glyph.blank);
	if (members.length === 0) return null;
	let sin = 0;
	let cos = 0;
	members.forEach((glyph) => {
		sin += Math.sin(glyph.angle);
		cos += Math.cos(glyph.angle);
	});
	const angle = Math.atan2(sin, cos);
	const tx = Math.cos(angle), ty = Math.sin(angle);
	const nx = -ty, ny = tx;
	const origin = members[0];
	let minT = Infinity, maxT = -Infinity, minN = Infinity, maxN = -Infinity;
	let curved = false;
	members.forEach((glyph) => {
		if (Math.abs(Math.atan2(Math.sin(glyph.angle - angle), Math.cos(glyph.angle - angle))) > .08) curved = true;
		const px = glyph.x - origin.x, py = glyph.y - origin.y;
		const pt = px * tx + py * ty;
		const pn = px * nx + py * ny;
		minT = Math.min(minT, pt - glyph.advance / 2);
		maxT = Math.max(maxT, pt + glyph.advance / 2);
		minN = Math.min(minN, pn - glyph.size * .56);
		maxN = Math.max(maxN, pn + glyph.size * .56);
	});
	const midT = (minT + maxT) / 2;
	const midN = (minN + maxN) / 2;
	const thickness = maxN - minN + padT * 2;
	const frame = {
		cx: origin.x + tx * midT + nx * midN,
		cy: origin.y + ty * midT + ny * midN,
		angle,
		length: maxT - minT + padL * 2,
		thickness,
		curved,
		points: []
	};
	if (curved) {
		const edge = (glyph, side, extra) => ({
			x: glyph.x + Math.cos(glyph.angle) * (glyph.advance / 2 + extra) * side,
			y: glyph.y + Math.sin(glyph.angle) * (glyph.advance / 2 + extra) * side,
			nx: -Math.sin(glyph.angle),
			ny: Math.cos(glyph.angle)
		});
		const raw = [edge(members[0], -1, padL)];
		for (let k = 1; k < members.length; k += 1) {
			const a = edge(members[k - 1], 1, 0), b = edge(members[k], -1, 0);
			raw.push({
				x: (a.x + b.x) / 2,
				y: (a.y + b.y) / 2,
				nx: (a.nx + b.nx) / 2,
				ny: (a.ny + b.ny) / 2
			});
		}
		raw.push(edge(members[members.length - 1], 1, padL));
		let s = 0;
		frame.points = raw.map((point, index) => {
			if (index > 0) s += Math.hypot(point.x - raw[index - 1].x, point.y - raw[index - 1].y);
			const len = Math.hypot(point.nx, point.ny) || 1;
			return {
				x: point.x,
				y: point.y,
				nx: point.nx / len,
				ny: point.ny / len,
				s
			};
		});
	}
	return frame;
};
var SWEEP = /* @__PURE__ */ new Set([
	"band",
	"slant",
	"double",
	"marker",
	"outline"
]);
var easeOutCubic = (t) => 1 - (1 - t) ** 3;
var easeOutQuart = (t) => 1 - (1 - t) ** 4;
var easeOutExpo = (t) => t >= 1 ? 1 : 1 - 2 ** (-10 * t);
var easeOutBack = (t, s = 1.70158) => 1 + (s + 1) * (t - 1) ** 3 + s * (t - 1) ** 2;
var createBlocks = (options) => {
	const { pixi, style, placement, palette } = options;
	const view = new pixi.Container();
	view.label = "hanabi-blocks";
	const back = new pixi.Container();
	const front = new pixi.Container();
	view.addChild(back, front);
	const colors = palette.blocks.length > 0 ? palette.blocks : [palette.accent];
	const colorAt = (index) => colors[(index % colors.length + colors.length) % colors.length];
	const second = (index) => colors.length > 1 ? colorAt(index + 1) : darken(colorAt(index), .35);
	const glyphColor = /* @__PURE__ */ new Map();
	const pieces = [];
	const rng = createRng(`${options.seed}:blocks`);
	const glyphs = placement.glyphs;
	const fontPx = placement.fontPx;
	const makeGraphics = (layer) => {
		const g = new pixi.Graphics();
		layer.addChild(g);
		return g;
	};
	const timesOf = (indices) => {
		let first = Infinity, last = -Infinity, exitStart = Infinity, exitEnd = -Infinity;
		indices.forEach((index) => {
			const start = options.enterStart[index];
			if (!Number.isFinite(start)) return;
			first = Math.min(first, start);
			last = Math.max(last, start);
			exitStart = Math.min(exitStart, options.exitStart[index]);
			exitEnd = Math.max(exitEnd, options.exitEnd[index]);
		});
		return {
			first,
			last,
			exitStart,
			exitEnd
		};
	};
	const newPiece = (partsSpec, anchor, frame, timing) => {
		const piece = {
			parts: partsSpec.map((spec) => ({
				g: makeGraphics(spec.layer),
				lag: spec.lag ?? 0,
				ox: spec.ox ?? 0,
				oy: spec.oy ?? 0,
				slide: spec.slide ?? 0
			})),
			anchor,
			...frame,
			...timing,
			rand: [
				rng(),
				rng(),
				rng(),
				rng()
			],
			toCenterX: (options.centerX - frame.x) / Math.max(1, frame.unit),
			toCenterY: (options.centerY - frame.y) / Math.max(1, frame.unit),
			lastKey: ""
		};
		pieces.push(piece);
		return piece;
	};
	const perGlyph = style === "tile" || style === "circle" || style === "stair" || style === "marker";
	const stairDrop = /* @__PURE__ */ new Map();
	if (style === "stair") {
		const groups = /* @__PURE__ */ new Map();
		glyphs.forEach((glyph, index) => {
			if (glyph.blank) return;
			const key = `${glyph.row}:${glyph.word}`;
			groups.set(key, [...groups.get(key) ?? [], index]);
		});
		groups.forEach((indices) => {
			const first = glyphs[indices[0]];
			const nx = -Math.sin(first.angle), ny = Math.cos(first.angle);
			const bottoms = indices.map((index) => {
				const glyph = glyphs[index];
				return (glyph.x - first.x) * nx + (glyph.y - first.y) * ny + glyph.size * .56;
			});
			const lowest = Math.max(...bottoms);
			indices.forEach((index, k) => stairDrop.set(index, lowest - bottoms[k]));
		});
	}
	if (perGlyph) {
		let ordinal = 0;
		glyphs.forEach((glyph, index) => {
			if (glyph.blank || !Number.isFinite(options.enterStart[index])) return;
			const color = style === "marker" ? colorAt(glyph.word) : colorAt(ordinal);
			ordinal += 1;
			const timing = {
				enterStart: options.enterStart[index] - (style === "marker" ? 0 : .05),
				enterDur: style === "marker" ? .28 : .34,
				exitStart: options.exitStart[index],
				exitEnd: options.exitEnd[index]
			};
			const size = glyph.size;
			if (style === "tile" || style === "circle") {
				const g = newPiece([{ layer: front }], "center", {
					x: glyph.x,
					y: glyph.y,
					angle: glyph.rotation,
					length: glyph.boxW,
					thickness: glyph.boxH,
					unit: size
				}, timing).parts[0].g;
				if (style === "tile") {
					const inset = size * .035;
					g.roundRect(-glyph.boxW / 2 + inset, -glyph.boxH / 2, glyph.boxW - inset * 2, glyph.boxH, size * .06).fill({ color: 16777215 });
				} else g.circle(0, 0, Math.max(size * .64, Math.max(glyph.boxW, glyph.boxH) * .5)).fill({ color: 16777215 });
				g.tint = color;
				glyphColor.set(index, color);
				return;
			}
			const tx = Math.cos(glyph.angle), ty = Math.sin(glyph.angle);
			const nx = -ty, ny = tx;
			if (style === "stair") {
				const h = size * 1.12;
				const depth = size * .3 + (stairDrop.get(index) ?? 0);
				const g = newPiece([{ layer: front }], "bottom", {
					x: glyph.x + nx * (h / 2 + depth),
					y: glyph.y + ny * (h / 2 + depth),
					angle: glyph.angle,
					length: glyph.advance,
					thickness: h + depth,
					unit: size
				}, timing).parts[0].g;
				g.rect(-glyph.advance / 2, -(h + depth), glyph.advance, h + depth).fill({ color: 16777215 });
				g.rect(-glyph.advance / 2, -(h + depth), glyph.advance, size * .07).fill({
					color: 16777215,
					alpha: .45
				});
				g.tint = color;
				glyphColor.set(index, color);
				return;
			}
			const L = glyph.advance + size * .08;
			const g = newPiece([{ layer: front }], "start", {
				x: glyph.x - tx * L / 2,
				y: glyph.y - ty * L / 2,
				angle: glyph.angle,
				length: L,
				thickness: size * .5,
				unit: size
			}, timing).parts[0].g;
			const top = size * .06;
			const bottom = size * .58;
			const wob = size * .06;
			g.poly([
				wob,
				top + wob * .5,
				L,
				top,
				L - wob,
				bottom,
				0,
				bottom - wob * .4
			]).fill({
				color: 16777215,
				alpha: .92
			});
			g.tint = color;
			glyphColor.set(index, color);
		});
	}
	if (style === "slant" || style === "double" || style === "pill" || style === "split" || style === "ticket") {
		const groups = [];
		glyphs.forEach((glyph, index) => {
			if (glyph.blank) return;
			const punct = options.words[glyph.word]?.blank ?? false;
			const last = groups[groups.length - 1];
			const lastGlyph = last ? glyphs[last.indices[last.indices.length - 1]] : null;
			if (last && lastGlyph && lastGlyph.row === glyph.row && (last.word === glyph.word || punct)) {
				last.indices.push(index);
				return;
			}
			groups.push({
				indices: [index],
				word: glyph.word
			});
		});
		groups.forEach((group, ordinal) => {
			const frame = runFrame(glyphs, group.indices, fontPx * (style === "pill" ? .26 : .2), fontPx * .1);
			if (!frame) return;
			const times = timesOf(group.indices);
			if (!Number.isFinite(times.first)) return;
			const color = colorAt(ordinal);
			const color2 = second(ordinal);
			const L = frame.length;
			const T = frame.thickness;
			const tx = Math.cos(frame.angle), ty = Math.sin(frame.angle);
			const sweep = style === "slant" || style === "double";
			const timing = {
				enterStart: times.first - .08,
				enterDur: sweep ? times.last - times.first + .42 : .44,
				exitStart: times.exitStart,
				exitEnd: times.exitEnd
			};
			const base = sweep ? {
				x: frame.cx - tx * L / 2,
				y: frame.cy - ty * L / 2,
				angle: frame.angle,
				length: L,
				thickness: T,
				unit: T / 1.3
			} : {
				x: frame.cx,
				y: frame.cy,
				angle: frame.angle,
				length: L,
				thickness: T,
				unit: T / 1.3
			};
			group.indices.forEach((index) => glyphColor.set(index, color));
			if (style === "slant") {
				const piece = newPiece([{ layer: front }], "start", base, timing);
				const sk = T * .36;
				piece.parts[0].g.poly([
					sk / 2,
					-T / 2,
					L + sk / 2,
					-T / 2,
					L - sk / 2,
					T / 2,
					-sk / 2,
					T / 2
				]).fill({ color: 16777215 });
				piece.parts[0].g.tint = color;
			} else if (style === "double") {
				const off = T * .13;
				newPiece([{
					layer: back,
					lag: .09,
					ox: off,
					oy: off * 1.1
				}, { layer: front }], "start", base, timing).parts.forEach((part, k) => {
					part.g.rect(0, -T / 2, L, T).fill({ color: 16777215 });
					part.g.tint = k === 0 ? color2 : color;
				});
			} else if (style === "pill") {
				const piece = newPiece([{ layer: front }], "center", base, timing);
				piece.parts[0].g.roundRect(-L / 2, -T / 2, L, T, T / 2).fill({ color: 16777215 });
				piece.parts[0].g.tint = color;
			} else if (style === "split") {
				const piece = newPiece([{
					layer: front,
					slide: -1
				}, {
					layer: front,
					slide: 1
				}], "center", base, timing);
				piece.parts[0].g.rect(-L / 2, -T / 2, L, T / 2 + .5).fill({ color: 16777215 });
				piece.parts[0].g.tint = color;
				piece.parts[1].g.rect(-L / 2, 0, L, T / 2).fill({ color: 16777215 });
				piece.parts[1].g.tint = color2;
			} else {
				const g = newPiece([{ layer: front }], "center", base, timing).parts[0].g;
				const r = T * .2;
				g.moveTo(-L / 2, -T / 2).lineTo(L / 2, -T / 2).lineTo(L / 2, -r).arc(L / 2, 0, r, -Math.PI / 2, Math.PI / 2, true).lineTo(L / 2, T / 2).lineTo(-L / 2, T / 2).lineTo(-L / 2, r).arc(-L / 2, 0, r, Math.PI / 2, -Math.PI / 2, true).closePath().fill({ color: 16777215 });
				const stubX = L / 2 - Math.min(T * .62, L * .2);
				for (let y = -T / 2 + T * .14; y < T / 2 - T * .1; y += T * .16) g.circle(stubX, y, Math.max(.8, T * .028)).fill({
					color: 0,
					alpha: .28
				});
				g.tint = color;
			}
		});
	}
	if (style === "band" || style === "outline") placement.rows.forEach((row, rowIndex) => {
		const padL = fontPx * (style === "band" ? .32 : .26);
		const padT = fontPx * (style === "band" ? .12 : .16);
		const frame = runFrame(glyphs, row, padL, padT);
		if (!frame) return;
		const times = timesOf(row);
		if (!Number.isFinite(times.first)) return;
		const color = colorAt(rowIndex);
		row.forEach((index) => {
			if (!glyphs[index].blank) glyphColor.set(index, color);
		});
		const L = frame.length;
		const T = frame.thickness;
		const tx = Math.cos(frame.angle), ty = Math.sin(frame.angle);
		const timing = {
			enterStart: times.first - .1,
			enterDur: times.last - times.first + .45,
			exitStart: times.exitStart,
			exitEnd: times.exitEnd
		};
		if (style === "band" && frame.curved) {
			const piece = newPiece([{ layer: front }], "center", {
				x: 0,
				y: 0,
				angle: 0,
				length: L,
				thickness: T,
				unit: T / 1.3
			}, timing);
			piece.toCenterX = 0;
			piece.toCenterY = 0;
			const points = frame.points;
			const total = points[points.length - 1].s || 1;
			piece.redraw = (g, a, b, thick) => {
				g.clear();
				if (b <= a) return;
				const sa = a * total, sb = b * total;
				const at = (s) => {
					let k = 1;
					while (k < points.length - 1 && points[k].s < s) k += 1;
					const p0 = points[k - 1], p1 = points[k];
					const f = p1.s > p0.s ? clamp01((s - p0.s) / (p1.s - p0.s)) : 0;
					return {
						x: p0.x + (p1.x - p0.x) * f,
						y: p0.y + (p1.y - p0.y) * f,
						nx: p0.nx + (p1.nx - p0.nx) * f,
						ny: p0.ny + (p1.ny - p0.ny) * f
					};
				};
				const spine = [
					at(sa),
					...points.filter((point) => point.s > sa && point.s < sb),
					at(sb)
				];
				const half = T / 2 * thick;
				const top = [];
				spine.forEach((point) => top.push(point.x - point.nx * half, point.y - point.ny * half));
				const back = [];
				for (let k = spine.length - 1; k >= 0; k -= 1) {
					const point = spine[k];
					back.push(point.x + point.nx * half, point.y + point.ny * half);
				}
				g.poly([...top, ...back]).fill({ color: 16777215 });
			};
			piece.parts[0].g.tint = color;
			return;
		}
		if (style === "band") {
			const g = newPiece([{ layer: front }], "start", {
				x: frame.cx - tx * L / 2,
				y: frame.cy - ty * L / 2,
				angle: frame.angle,
				length: L,
				thickness: T,
				unit: T / 1.3
			}, timing).parts[0].g;
			g.rect(0, -T / 2, L, T).fill({ color });
			if (colors.length > 1) g.rect(0, T / 2 - T * .1, L, T * .1).fill({ color: second(rowIndex) });
			return;
		}
		const piece = newPiece([{ layer: front }], "center", {
			x: frame.cx,
			y: frame.cy,
			angle: frame.angle,
			length: L,
			thickness: T,
			unit: T / 1.3
		}, timing);
		const stroke = Math.max(1.5, T * .07);
		const perimeter = 2 * (L + T);
		const corners = [
			[-L / 2, -T / 2],
			[L / 2, -T / 2],
			[L / 2, T / 2],
			[-L / 2, T / 2]
		];
		const trace = (g, startCorner, from, to) => {
			let travelled = 0;
			let started = false;
			for (let k = 0; k < 4 && travelled < to * perimeter; k += 1) {
				const a = corners[(startCorner + k) % 4];
				const b = corners[(startCorner + k + 1) % 4];
				const seg = Math.hypot(b[0] - a[0], b[1] - a[1]);
				const s0 = Math.max(from * perimeter, travelled);
				const s1 = Math.min(to * perimeter, travelled + seg);
				if (s1 > s0) {
					const f0 = (s0 - travelled) / seg, f1 = (s1 - travelled) / seg;
					const x0 = a[0] + (b[0] - a[0]) * f0, y0 = a[1] + (b[1] - a[1]) * f0;
					const x1 = a[0] + (b[0] - a[0]) * f1, y1 = a[1] + (b[1] - a[1]) * f1;
					if (!started) {
						g.moveTo(x0, y0);
						started = true;
					}
					g.lineTo(x1, y1);
				}
				travelled += seg;
			}
			if (started) g.stroke({
				width: stroke,
				color: 16777215,
				join: "miter",
				cap: "square"
			});
		};
		piece.redraw = (g, a, b) => {
			g.clear();
			if (b <= a) return;
			trace(g, 0, a / 2, b / 2);
			trace(g, 2, a / 2, b / 2);
		};
		piece.parts[0].g.tint = color;
	});
	const exitContext = (piece, time) => ({
		index: 0,
		count: 1,
		rand: piece.rand,
		toCenterX: piece.toCenterX,
		toCenterY: piece.toCenterY,
		dirX: Math.cos(piece.angle),
		dirY: Math.sin(piece.angle),
		time,
		motion: options.motion,
		slideDistance: 7
	});
	const update = (time) => {
		pieces.forEach((piece) => {
			piece.parts.forEach((part) => {
				const g = part.g;
				const t = time - part.lag;
				if (t < piece.enterStart || t >= piece.exitEnd) {
					g.visible = false;
					return;
				}
				const q = clamp01((t - piece.enterStart) / Math.max(.001, piece.enterDur));
				const xq = piece.exitEnd > piece.exitStart ? clamp01((t - piece.exitStart) / (piece.exitEnd - piece.exitStart)) : 0;
				const tx = Math.cos(piece.angle), ty = Math.sin(piece.angle);
				let sx = 1, sy = 1, rot = 0, alpha = 1, dx = 0, dy = 0;
				let a = 0, b = 1;
				switch (style) {
					case "tile": {
						const s = easeOutBack(q, 2.2);
						sx = s;
						sy = s;
						rot = (piece.rand[0] - .5) * .6 * (1 - easeOutCubic(q));
						alpha = clamp01(q * 5);
						break;
					}
					case "circle": {
						const s = q >= 1 ? 1 : 1 - Math.cos(q * Math.PI * 3.5) * Math.exp(-5 * q) * (1 - q);
						sx = s;
						sy = s;
						alpha = clamp01(q * 5);
						break;
					}
					case "stair":
						sy = Math.max(0, easeOutBack(q, 1.8));
						alpha = clamp01(q * 6);
						break;
					case "marker":
						b = easeOutCubic(q);
						break;
					case "band":
						b = easeOutQuart(q);
						sy = q < .22 ? .14 : .14 + .86 * easeOutBack((q - .22) / .78, 1.8);
						break;
					case "slant":
					case "double":
						b = easeOutExpo(q);
						break;
					case "outline":
						b = easeInOutCubic(q);
						break;
					case "pill":
						sx = .2 + .8 * easeOutBack(q, 1.4);
						sy = Math.max(0, easeOutBack(clamp01(q * 1.5), 2.2));
						alpha = clamp01(q * 4);
						break;
					case "split": {
						const e = easeOutExpo(q);
						dx = tx * part.slide * (1 - e) * piece.length * .7;
						dy = ty * part.slide * (1 - e) * piece.length * .7;
						alpha = clamp01(q * 4);
						break;
					}
					case "ticket":
						sy = Math.max(0, easeOutBack(q, 2.5));
						sx = .7 + .3 * easeOutCubic(q);
						rot = -.25 * (1 - easeOutCubic(q));
						alpha = clamp01(q * 4);
				}
				if (xq > 0) {
					if (SWEEP.has(style)) {
						a = Math.max(a, easeInOutCubic(xq));
						if (options.exit === "blink" || options.exit === "dissolve") alpha *= exitPose(options.exit, xq, exitContext(piece, t - piece.exitStart)).alpha;
						else alpha *= 1 - clamp01((xq - .85) / .15);
					} else {
						const pose = exitPose(options.exit, xq, exitContext(piece, t - piece.exitStart));
						dx += pose.dx * piece.unit;
						dy += pose.dy * piece.unit;
						rot += pose.rotation * (perGlyph ? 1 : .4);
						sx *= pose.scaleX;
						sy *= pose.scaleY;
						alpha *= pose.alpha;
					}
				}
				if (b <= a || alpha <= .001) {
					g.visible = false;
					return;
				}
				g.visible = true;
				g.alpha = alpha * options.opacity;
				if (piece.redraw) {
					const key = `${a.toFixed(4)}:${b.toFixed(4)}:${sy.toFixed(4)}`;
					if (key !== piece.lastKey) {
						piece.lastKey = key;
						piece.redraw(g, a, b, sy);
					}
					g.position.set(piece.x + dx, piece.y + dy);
					g.rotation = piece.angle + rot;
					g.scale.set(sx, style === "outline" ? sy : 1);
					return;
				}
				let px = piece.x + dx + part.ox;
				let py = piece.y + dy + part.oy;
				if (piece.anchor === "start") {
					px += tx * piece.length * a;
					py += ty * piece.length * a;
					sx *= b - a;
				}
				g.position.set(px, py);
				g.rotation = piece.angle + rot;
				g.scale.set(sx, sy);
			});
		});
	};
	return {
		view,
		update,
		colorOf: (glyph) => glyphColor.get(glyph) ?? null,
		destroy: () => {
			view.destroy({
				children: true,
				context: true
			});
		}
	};
};
//#endregion
//#region src/components/visualizer/hanabi/text/glyphs.ts
var UPRIGHT = /[ᄀ-ᇿ⺀-⿿　-〿぀-ヿ㄀-ㇿ㈀-鿿가-힯豈-﫿︰-﹏＀-￯]|[\u{20000}-\u{3134f}]/u;
/** 竖排时直立（中日韩字、全角符号）；否则侧转 90°（拉丁字母、数字）。 */
var isUprightGlyph = (char) => UPRIGHT.test(char);
/** 是否含中日韩字（乱码字表选片假名还是拉丁字母）。 */
var hasCjk = (text) => UPRIGHT.test(text);
var glyphFont = (weight, px, family) => `${weight} ${px}px ${family}`;
/** 没有 canvas 时的估算：全角 1、空格 0.3、半角 0.6。 */
var estimateAdvance = (char) => {
	if (char.trim().length === 0) return .3;
	if (isUprightGlyph(char)) return 1;
	if (/[ilI.,:;'!|]/.test(char)) return .34;
	if (/[mwMW@]/.test(char)) return .85;
	return .6;
};
var createContext = () => {
	try {
		if (typeof OffscreenCanvas !== "undefined") {
			const context = new OffscreenCanvas(8, 8).getContext("2d");
			if (context) return context;
		}
		if (typeof document !== "undefined") return document.createElement("canvas").getContext("2d");
	} catch {}
	return null;
};
/** 按字体量字宽（带缓存）；环境里没有 canvas 时退回估算。 */
var createGlyphMeasure = (font, weight) => {
	const context = createContext();
	const cache = /* @__PURE__ */ new Map();
	if (context) context.font = glyphFont(weight, 100, font);
	return (char) => {
		let width = cache.get(char);
		if (width === void 0) {
			width = context ? context.measureText(char).width / 100 : estimateAdvance(char);
			if (!Number.isFinite(width) || width <= 0) width = estimateAdvance(char);
			cache.set(char, width);
		}
		return width;
	};
};
/**
* 图集位图边长的基础上限（物理像素，和原来一样）：用户选的分辨率倍数大于 1（超采样）时按倍数放大，字才真的按那个密度画（#929）；
* 屏幕本身的密度不放大它，倍数为 1 时和原来完全一样。
*/
var ATLAS_BASE_LIMIT_PX = 4096;
/** 图集位图边长的硬上限（物理像素）：8192² 的 RGBA 已是 256 MB，再大一张就吃掉太多内存与显存。 */
var ATLAS_HARD_LIMIT_PX = 8192;
/** GPU 单张纹理的边长上限：运行时建好上下文后报上来；报之前（以及单测里）按 WebGL 几乎都满足的 4096 算。 */
var gpuTextureLimitPx = 4096;
/** 运行时建好 WebGL 上下文后报 MAX_TEXTURE_SIZE（各运行时同一块 GPU，报的值一样）。 */
var setHanabiGlyphTextureLimit = (px) => {
	if (Number.isFinite(px) && px >= 2048) gpuTextureLimitPx = Math.floor(px);
};
/**
* 图集位图边长上限（物理像素）：基础上限 × 超采样倍数（渲染倍率 ÷ 花火自己的像素密度，不小于 1），再和 GPU 纹理上限、
* 硬上限取小；给了 maxCanvasPx 就用它。
*/
var resolveGlyphAtlasLimit = (resolution, maxCanvasPx, devicePixelRatio = globalThis.devicePixelRatio ?? 1) => {
	if (maxCanvasPx !== void 0) return maxCanvasPx;
	const superscale = Math.max(1, resolution / resolveHanabiBaseResolution(devicePixelRatio));
	return Math.min(ATLAS_BASE_LIMIT_PX * superscale, Math.max(ATLAS_BASE_LIMIT_PX, gpuTextureLimitPx), ATLAS_HARD_LIMIT_PX);
};
/** 一格的边长（逻辑像素）：字框 1.3 倍 + 描边 / 光晕的外扩。 */
var cellSide = (px, outline, glow) => Math.ceil(px * 1.3 + 2 * Math.max(outline * px, glow ? px * .32 : 0) + 4);
var buildGlyphAtlas = (pixi, options) => {
	const variants = ["fill"];
	if (options.outline > 0) variants.push("fat");
	if (options.glow) variants.push("glow");
	const cells = [];
	const add = (char, px, scramble) => {
		const side = cellSide(px, options.outline, options.glow);
		(scramble ? variants.filter((v) => v !== "glow") : variants).forEach((variant) => cells.push({
			char,
			px,
			variant,
			side,
			x: 0,
			y: 0,
			scramble
		}));
	};
	options.chars.forEach((px, char) => {
		if (char.trim().length > 0) add(char, Math.max(4, px), false);
	});
	options.scramble?.chars.forEach((char) => add(char, Math.max(4, options.scramble.px), true));
	const gap = 2;
	const area = cells.reduce((sum, cell) => sum + (cell.side + gap) ** 2, 0);
	const maxSide = cells.reduce((max, cell) => Math.max(max, cell.side), 1);
	const shelfWidth = Math.max(maxSide + gap, Math.ceil(Math.sqrt(area) * 1.15));
	const order = cells.map((_, index) => index).sort((a, b) => cells[b].side - cells[a].side);
	let x = 0;
	let y = 0;
	let shelf = 0;
	let width = 1;
	order.forEach((index) => {
		const cell = cells[index];
		if (x + cell.side > shelfWidth && x > 0) {
			x = 0;
			y += shelf + gap;
			shelf = 0;
		}
		cell.x = x;
		cell.y = y;
		x += cell.side + gap;
		shelf = Math.max(shelf, cell.side);
		width = Math.max(width, x);
	});
	const height = Math.max(1, y + shelf);
	const limit = resolveGlyphAtlasLimit(options.resolution, options.maxCanvasPx);
	const resolution = Math.max(.1, Math.min(options.resolution, limit / width, limit / height));
	const canvas = document.createElement("canvas");
	canvas.width = Math.max(1, Math.ceil(width * resolution));
	canvas.height = Math.max(1, Math.ceil(height * resolution));
	const source = new pixi.CanvasSource({
		resource: canvas,
		resolution
	});
	let painted = false;
	const paint = () => {
		if (painted) return false;
		painted = true;
		const context = canvas.getContext("2d");
		context.setTransform(resolution, 0, 0, resolution, 0, 0);
		context.textAlign = "center";
		context.textBaseline = "middle";
		context.fillStyle = "#ffffff";
		context.strokeStyle = "#ffffff";
		context.lineJoin = "round";
		cells.forEach((cell) => {
			context.font = glyphFont(options.weight, cell.px, options.font);
			const cx = cell.x + cell.side / 2;
			const cy = cell.y + cell.side / 2;
			if (cell.variant === "fat") {
				context.lineWidth = options.outline * cell.px * 2;
				context.strokeText(cell.char, cx, cy);
				context.fillText(cell.char, cx, cy);
			} else if (cell.variant === "glow") {
				context.save();
				context.shadowColor = "#ffffff";
				context.shadowBlur = cell.px * .22 * resolution;
				context.globalAlpha = .85;
				context.fillText(cell.char, cx, cy);
				context.fillText(cell.char, cx, cy);
				context.restore();
			} else context.fillText(cell.char, cx, cy);
		});
		source.update();
		return true;
	};
	const textures = [];
	const sub = (fx, fy, fw, fh) => {
		const texture = new pixi.Texture({
			source,
			frame: new pixi.Rectangle(fx, fy, fw, fh)
		});
		textures.push(texture);
		return texture;
	};
	const entries = /* @__PURE__ */ new Map();
	const scrambleEntries = /* @__PURE__ */ new Map();
	cells.forEach((cell) => {
		const map = cell.scramble ? scrambleEntries : entries;
		let entry = map.get(cell.char);
		if (!entry) {
			entry = {
				char: cell.char,
				px: cell.px,
				fill: null,
				fat: null,
				glow: null,
				halves: null
			};
			map.set(cell.char, entry);
		}
		const texture = sub(cell.x, cell.y, cell.side, cell.side);
		if (cell.variant === "fill") {
			entry.fill = texture;
			if (options.halves && !cell.scramble) {
				const half = cell.side / 2;
				entry.halves = options.halves === "lr" ? [sub(cell.x, cell.y, half, cell.side), sub(cell.x + half, cell.y, half, cell.side)] : [sub(cell.x, cell.y, cell.side, half), sub(cell.x, cell.y + half, cell.side, half)];
			}
		} else if (cell.variant === "fat") entry.fat = texture;
		else entry.glow = texture;
	});
	const blank = {
		char: " ",
		px: 1,
		fill: pixi.Texture.EMPTY,
		fat: null,
		glow: null,
		halves: null
	};
	return {
		entry: (char) => entries.get(char) ?? blank,
		scramble: options.scramble?.chars.map((char) => scrambleEntries.get(char)).filter(Boolean) ?? [],
		paint,
		destroy: () => {
			textures.forEach((texture) => texture.destroy(false));
			source.destroy();
		}
	};
};
var SCRAMBLE_KANA = Array.from("アイウエオカキクケコサシスセソタチツテトナニヌネハヒフヘホマミムメモヤユヨラリルレロワヲン＃％＆＊？！◆※");
var SCRAMBLE_LATIN = Array.from("ABCDEFGHJKLMNPQRSTUVWXYZ0123456789#%&*?!<>/+=");
/** 乱码字表：中日文的行用片假名与符号，拉丁字母的行用字母数字与符号；按随机数取 count 个。 */
var pickScrambleChars = (text, count, random) => {
	const pool = [...hasCjk(text) ? SCRAMBLE_KANA : SCRAMBLE_LATIN];
	const picked = [];
	while (picked.length < count && pool.length > 0) picked.push(pool.splice(Math.floor(random() * pool.length), 1)[0]);
	return picked;
};
//#endregion
//#region src/components/visualizer/hanabi/text/layout.ts
var FUNCTION_WORDS = new Set(Array.from("的了在把是我你他她它们和与也就都着过吗呢吧啊呀哦被让给从向到这那之而又很のはがをにでともへやねよかな"));
var MINOR_LATIN = /* @__PURE__ */ new Set([
	"a",
	"an",
	"the",
	"of",
	"to",
	"in",
	"on",
	"at",
	"me",
	"my",
	"with",
	"and",
	"or",
	"is",
	"i",
	"you",
	"it",
	"by",
	"for"
]);
/**
* 每个词的字号倍率：重点词（最长的实词，一样长取靠后的）放大到 1 + 0.8 × emphasis，
* 虚词缩小，标点小一号，其余按种子小幅浮动。
*/
var wordScales = (words, emphasis, seed) => {
	const rng = createRng(`${seed}:word-scale`);
	const e = Math.max(0, Math.min(1, emphasis));
	const lengthOf = (text) => Array.from(text).length;
	const minor = (word) => word.blank || lengthOf(word.text) === 1 && FUNCTION_WORDS.has(word.text) || MINOR_LATIN.has(word.text.toLowerCase());
	let key = -1;
	words.forEach((word, index) => {
		if (minor(word)) return;
		if (key < 0 || lengthOf(word.text) >= lengthOf(words[key].text)) key = index;
	});
	const solid = words.filter((word) => !word.blank).length;
	return words.map((word, index) => {
		const jitter = rng();
		if (word.space) return 1;
		if (word.blank) return 1 - .2 * e;
		if (solid <= 1) return 1;
		if (index === key) return 1 + .8 * e;
		if (minor(word)) return Math.max(.6, 1 - .32 * e);
		return 1 + (jitter - .5) * .45 * e;
	});
};
/** 竖排时即便属于中日文区也要侧转的符号（长音、破折号、省略号、波浪线）。 */
var ROTATE_IN_VERTICAL = new Set(Array.from("ー—―─～〜…‥－-_=~"));
var rotate = (x, y, angle) => {
	const c = Math.cos(angle);
	const s = Math.sin(angle);
	return {
		x: x * c - y * s,
		y: x * s + y * c
	};
};
/** 把词切成不可拆分的块：标点粘在前一个词上（行首不放标点）。 */
var buildUnits = (glyphs, words) => {
	const units = [];
	words.forEach((word, index) => {
		if (word.end <= word.start) return;
		const last = units[units.length - 1];
		if (word.blank && !word.space && last && !last.space) {
			last.words.push(index);
			return;
		}
		units.push({
			words: [index],
			space: word.space
		});
	});
	if (units.length > 1 && !units[0].space && units[0].words.every((index) => words[index].blank)) {
		const first = units.shift();
		units[0].words.unshift(...first.words);
		units[0].space = false;
	}
	return units.map((unit) => {
		const indices = [];
		unit.words.forEach((index) => {
			for (let g = words[index].start; g < words[index].end; g += 1) if (g < glyphs.length) indices.push(g);
		});
		return {
			glyphs: indices,
			space: unit.space
		};
	});
};
/**
* 把一串长度按顺序分成 k 段，使最长的一段最短（动态规划，块数很少）。
* gaps[i] = 第 i 块与前一块在同一段里时多出的间隔；空白块在段首段尾不计长度。
*/
var partitionRuns = (units, gaps, k, breakPenalty) => {
	const n = units.length;
	if (n === 0) return [];
	const parts = Math.max(1, Math.min(k, units.filter((unit) => !unit.space).length || 1));
	const spanLength = (from, to) => {
		let a = from;
		let b = to;
		while (a <= b && units[a].space) a += 1;
		while (b >= a && units[b].space) b -= 1;
		let total = 0;
		for (let i = a; i <= b; i += 1) total += units[i].length + (i > a ? gaps[i] : 0);
		return total;
	};
	const INF = Number.POSITIVE_INFINITY;
	const best = Array.from({ length: parts + 1 }, () => new Array(n + 1).fill(INF));
	const cut = Array.from({ length: parts + 1 }, () => new Array(n + 1).fill(0));
	best[0][0] = 0;
	for (let p = 1; p <= parts; p += 1) for (let j = 1; j <= n; j += 1) for (let i = p - 1; i < j; i += 1) {
		if (best[p - 1][i] === INF) continue;
		let solid = false;
		for (let u = i; u < j; u += 1) if (!units[u].space) solid = true;
		if (!solid) continue;
		const value = Math.max(best[p - 1][i], spanLength(i, j - 1) + (i > 0 ? breakPenalty?.[i] ?? 0 : 0));
		if (value < best[p][j] - 1e-9) {
			best[p][j] = value;
			cut[p][j] = i;
		}
	}
	let p = parts;
	while (p > 1 && best[p][n] === INF) p -= 1;
	const runs = [];
	let j = n;
	for (let q = p; q >= 1; q -= 1) {
		const i = cut[q][j];
		runs.unshift(Array.from({ length: j - i }, (_, offset) => i + offset));
		j = i;
	}
	return runs;
};
var layoutText = (glyphInputs, words, params) => {
	const { layout, regionWidth: W, regionHeight: H, fontPx } = params;
	const rng = createRng(`${params.seed}:layout`);
	const vertical = layout === "vertical" || layout === "vertical-split";
	const count = glyphInputs.length;
	const sizes = glyphInputs.map((glyph) => fontPx * (words[glyph.word]?.scale ?? 1));
	const turned = glyphInputs.map((glyph) => vertical && (!glyph.upright || ROTATE_IN_VERTICAL.has(glyph.char)));
	const along = glyphInputs.map((glyph, index) => {
		const size = sizes[index];
		if (glyph.blank) return glyph.advance * size;
		if (vertical && !turned[index]) return size * (1 + params.tracking * .6);
		return (Math.max(glyph.advance, vertical ? 0 : params.minAdvance) + params.tracking) * size;
	});
	const work = glyphInputs.map((_, index) => ({
		x: 0,
		y: 0,
		size: sizes[index],
		advance: along[index],
		angle: 0,
		rotation: 0,
		boxW: 0,
		boxH: 0,
		row: 0
	}));
	const units = buildUnits(glyphInputs, words).map((unit) => ({
		glyphs: unit.glyphs,
		space: unit.space,
		length: unit.glyphs.reduce((sum, index) => sum + along[index], 0),
		thickness: unit.glyphs.reduce((max, index) => glyphInputs[index].blank ? max : Math.max(max, sizes[index]), 0) || fontPx
	}));
	const gaps = units.map((unit, index) => index > 0 && !unit.space && !units[index - 1].space ? params.wordGap * fontPx : 0);
	const penalties = units.map((unit) => {
		const first = glyphInputs[unit.glyphs[0] ?? 0]?.char ?? "";
		return /^[぀-ゟ゠-ヿー、。，．！？]/.test(first) ? fontPx * 1.2 : 0;
	});
	const rows = [];
	/** 在行坐标系里排一段：s = 沿行位置（从 0 起），n = 法向偏移（向「下」为正）。返回长度。 */
	const flow = (unitIndices, rowIndex, place) => {
		let a = 0;
		let b = unitIndices.length - 1;
		while (a <= b && units[unitIndices[a]].space) a += 1;
		while (b >= a && units[unitIndices[b]].space) b -= 1;
		const thick = unitIndices.reduce((max, u) => Math.max(max, units[u].space ? 0 : units[u].thickness), 0) || fontPx;
		let s = 0;
		const members = [];
		for (let k = 0; k < unitIndices.length; k += 1) {
			const unit = units[unitIndices[k]];
			const outside = k < a || k > b;
			if (k > a && k <= b) s += gaps[unitIndices[k]];
			let wordStart = -1;
			let stepIndex = 0;
			unit.glyphs.forEach((glyph) => {
				const size = sizes[glyph];
				const advance = outside ? 0 : along[glyph];
				const word = glyphInputs[glyph].word;
				if (word !== wordStart) {
					wordStart = word;
					stepIndex = 0;
				}
				const settle = vertical ? 0 : (thick - size) * .42;
				const stair = glyphInputs[glyph].blank ? 0 : -params.stairStep * size * (stepIndex % 3);
				if (!glyphInputs[glyph].blank) stepIndex += 1;
				work[glyph].row = rowIndex;
				work[glyph].advance = advance;
				place(glyph, s + advance / 2, settle + stair);
				s += advance;
				members.push(glyph);
			});
		}
		rows[rowIndex] = members;
		return {
			length: s,
			thickness: thick
		};
	};
	const runLength = (unitIndices) => {
		let a = 0;
		let b = unitIndices.length - 1;
		while (a <= b && units[unitIndices[a]].space) a += 1;
		while (b >= a && units[unitIndices[b]].space) b -= 1;
		let total = 0;
		for (let k = a; k <= b; k += 1) total += units[unitIndices[k]].length + (k > a ? gaps[unitIndices[k]] : 0);
		return total;
	};
	const runThickness = (unitIndices) => unitIndices.reduce((max, u) => Math.max(max, units[u].space ? 0 : units[u].thickness), 0) || fontPx;
	/** 选行数：在 [kMin, kMax] 里取能放得最大（缩得最少）的，差不多时取行少的。 */
	const chooseRuns = (kMin, kMax, main, cross, pitch) => {
		let bestRuns = [];
		let bestFit = -1;
		for (let k = kMin; k <= kMax; k += 1) {
			const runs = partitionRuns(units, gaps, k, penalties);
			if (runs.length < Math.min(k, kMin)) continue;
			const longest = Math.max(...runs.map(runLength), 1);
			const across = runs.reduce((sum, run) => sum + runThickness(run) * pitch, 0);
			const fit = Math.min(1, main / longest, cross / across);
			if (fit > bestFit * 1.08 || bestRuns.length === 0) {
				bestFit = fit;
				bestRuns = runs;
			}
			if (fit >= 1) break;
		}
		return bestRuns;
	};
	const solidUnits = units.filter((unit) => !unit.space).length;
	/** 自由摆放（scatter / vertical-split）的块：单个假名粘到前一块上（「咲|い|た」→「咲いた」），块不超过 5 个字。 */
	const chunkUnits = () => {
		const chunks = [];
		units.forEach((unit, index) => {
			if (unit.space) return;
			const last = chunks[chunks.length - 1];
			const text = unit.glyphs.map((glyph) => glyphInputs[glyph].char).join("");
			const kana = unit.glyphs.length === 1 && /^[぀-ゟ゠-ヿー]$/.test(text);
			const lastLength = last ? last.reduce((sum, u) => sum + units[u].glyphs.length, 0) : 0;
			if (last && kana && lastLength < 5) last.push(index);
			else chunks.push([index]);
		});
		return chunks;
	};
	const placeStraight = (glyph, x, y, rowIndex) => {
		const w = work[glyph];
		w.x = x;
		w.y = y;
		w.row = rowIndex;
	};
	switch (layout) {
		case "center":
		case "left":
		case "right":
		case "stagger":
		case "diagonal": {
			let kMin = 1;
			let kMax = layout === "diagonal" ? 2 : 3;
			if (layout === "stagger") {
				kMin = Math.min(solidUnits, solidUnits >= 5 ? 3 : 2);
				kMax = Math.min(solidUnits, 3);
				kMin = Math.max(1, kMin);
				kMax = Math.max(kMin, kMax);
			}
			const slope = layout === "diagonal" ? -Math.min(.42, Math.max(.2, Math.atan2(H * .7, W))) : 0;
			const runs = chooseRuns(kMin, kMax, layout === "diagonal" ? W * .95 : W, H, params.lineHeight);
			const pitchFactor = layout === "stagger" ? params.lineHeight * .94 : params.lineHeight;
			let cursorY = 0;
			const lengths = runs.map(runLength);
			const longest = Math.max(...lengths, 1);
			const staggerAmp = fontPx * (.9 + rng() * .6);
			runs.forEach((run, rowIndex) => {
				const thick = runThickness(run);
				if (rowIndex > 0) cursorY += thick * pitchFactor * .5;
				const L = lengths[rowIndex];
				let x0;
				if (layout === "left") x0 = 0;
				else if (layout === "right") x0 = -L;
				else if (layout === "stagger") {
					const room = Math.max(0, (longest - L) / 2);
					const side = rowIndex % 2 === 0 ? -1 : 1;
					x0 = -L / 2 + side * Math.max(staggerAmp, room * .9) * (runs.length === 1 ? 0 : 1);
				} else x0 = -L / 2;
				const rowY = cursorY;
				flow(run, rowIndex, (glyph, s, n) => {
					if (layout === "diagonal") {
						const x = x0 + s;
						placeStraight(glyph, x, rowY + n + (x - (x0 + L / 2)) * Math.tan(slope), rowIndex);
						const w = work[glyph];
						w.advance /= Math.cos(slope);
						w.angle = slope;
						w.rotation = slope * .3;
					} else placeStraight(glyph, x0 + s, rowY + n, rowIndex);
				});
				cursorY += thick * pitchFactor * .5;
			});
			break;
		}
		case "arc": {
			const runs = chooseRuns(1, 2, W * .95, H, params.lineHeight);
			const lengths = runs.map(runLength);
			const longest = Math.max(...lengths, 1);
			const radius0 = Math.max(longest / 1.3, W * .62);
			let depth = 0;
			runs.forEach((run, rowIndex) => {
				const thick = runThickness(run);
				if (rowIndex > 0) depth += thick * params.lineHeight * .5;
				const R = Math.max(radius0 - depth, longest / 2.6);
				const L = lengths[rowIndex];
				const centerY = radius0;
				flow(run, rowIndex, (glyph, s, n) => {
					const a = (s - L / 2) / R;
					const r = R - n;
					const w = work[glyph];
					w.x = r * Math.sin(a);
					w.y = centerY - r * Math.cos(a);
					w.angle = a;
					w.rotation = a;
				});
				depth += thick * params.lineHeight * .5;
			});
			break;
		}
		case "vertical": {
			const runs = chooseRuns(1, 4, H, W, params.lineHeight);
			let cursorX = 0;
			runs.forEach((run, colIndex) => {
				const thick = runThickness(run);
				if (colIndex > 0) cursorX -= thick * params.lineHeight * .5;
				const colX = cursorX;
				flow(run, colIndex, (glyph, s, n) => {
					const w = work[glyph];
					w.x = colX - n;
					w.y = s;
					w.angle = Math.PI / 2;
					w.rotation = turned[glyph] ? Math.PI / 2 : 0;
				});
				cursorX -= thick * params.lineHeight * .5;
			});
			break;
		}
		case "vertical-split": {
			const chunks = chunkUnits();
			const lengths = chunks.map(runLength);
			const estimate = (groups) => {
				const per = Math.ceil(chunks.length / groups);
				return Math.max(1, ...Array.from({ length: groups }, (_, g) => lengths.slice(g * per, (g + 1) * per).reduce((sum, length) => sum + length * .6, 0)));
			};
			let groups = 1;
			while (groups < 3 && estimate(groups) > H && chunks.length > groups * 2) groups += 1;
			const per = Math.ceil(chunks.length / groups) || 1;
			let cursorX = 0;
			let runIndex = 0;
			for (let g = 0; g < groups; g += 1) {
				const members = chunks.slice(g * per, (g + 1) * per);
				const memberLengths = lengths.slice(g * per, (g + 1) * per);
				if (members.length === 0) continue;
				const pitch = Math.max(...members.map(runThickness)) * params.lineHeight;
				if (g > 0) cursorX -= pitch * 1.1;
				const tops = [];
				const ends = [];
				members.forEach((chunk, k) => {
					const side = k % 2 === 0 ? .5 : -.5;
					let top = 0;
					if (k >= 1) top = Math.max(top, tops[k - 1] + memberLengths[k - 1] * .5);
					if (k >= 2) top = Math.max(top, ends[k - 2] + fontPx * .2);
					tops.push(top);
					ends.push(top + memberLengths[k]);
					const colX = cursorX + side * pitch * (members.length > 1 ? 1 : 0) - pitch * .5;
					flow(chunk, runIndex, (glyph, s, n) => {
						const w = work[glyph];
						w.x = colX - n;
						w.y = top + s;
						w.angle = Math.PI / 2;
						w.rotation = turned[glyph] ? Math.PI / 2 : 0;
					});
					runIndex += 1;
				});
				cursorX -= pitch;
			}
			break;
		}
		case "scatter": {
			const chunks = chunkUnits();
			const pad = params.padding * fontPx;
			const extra = chunks.map(() => .8 + rng() * .5);
			const rotations = chunks.map(() => (rng() - .5) * .16);
			const gapsAfter = chunks.map(() => fontPx * (.35 + rng() * .8));
			const jitterRand = chunks.map(() => rng() * 2 - 1);
			const dims = chunks.map((chunk, k) => {
				const w = runLength(chunk) * extra[k] + pad * 2;
				const h = runThickness(chunk) * extra[k] * (1.12 + params.stairStep * 4) + pad * 2;
				const c = Math.abs(Math.cos(rotations[k]));
				const s = Math.abs(Math.sin(rotations[k]));
				return {
					w,
					h,
					aabbW: w * c + h * s,
					aabbH: w * s + h * c
				};
			});
			const n = chunks.length;
			let bestRows = [];
			let bestScore = -Infinity;
			for (let r = 1; r <= Math.min(4, n); r += 1) {
				const rowsOf = partitionRuns(dims.map((d) => ({
					length: d.aabbW,
					space: false
				})), dims.map((_, k) => k > 0 ? gapsAfter[k - 1] : 0), r);
				const widths = rowsOf.map((row) => row.reduce((sum, k, i) => sum + dims[k].aabbW + (i > 0 ? gapsAfter[k - 1] : 0), 0));
				const heights = rowsOf.map((row) => Math.max(...row.map((k) => dims[k].aabbH)) * 1.5);
				const score = Math.min(1, W / Math.max(...widths), H / heights.reduce((sum, h) => sum + h, 0)) + (n >= 3 && rowsOf.length >= 2 ? .08 : 0) + (rowsOf.length === Math.min(3, n) ? .04 : 0);
				if (score > bestScore) {
					bestScore = score;
					bestRows = rowsOf;
				}
			}
			const rowHeights = bestRows.map((row) => Math.max(...row.map((k) => dims[k].aabbH)));
			const widths = bestRows.map((row) => row.reduce((sum, k, i) => sum + dims[k].aabbW + (i > 0 ? gapsAfter[k - 1] : 0), 0));
			const widest = Math.max(...widths, 1);
			let cursorY = 0;
			bestRows.forEach((row, r) => {
				const rowH = rowHeights[r];
				const jitter = rowH * .22;
				if (r > 0) cursorY += rowHeights[r - 1] / 2 + rowH / 2 + (rowHeights[r - 1] * .22 + jitter) + fontPx * .1;
				const slack = Math.max(0, widest - widths[r]);
				let cursorX = -widths[r] / 2 + (rng() - .5) * (slack + fontPx * 1.2) * (bestRows.length > 1 ? 1 : 0);
				row.forEach((k, i) => {
					if (i > 0) cursorX += gapsAfter[k - 1];
					const d = dims[k];
					const cx = cursorX + d.aabbW / 2;
					const cy = cursorY + jitterRand[k] * (jitter + (rowH - d.aabbH) * .5);
					cursorX += d.aabbW;
					const chunk = chunks[k];
					const L = runLength(chunk) * extra[k];
					const angle = rotations[k];
					flow(chunk, k, (glyph, s, nOffset) => {
						const w = work[glyph];
						const local = rotate(s * extra[k] - L / 2, nOffset * extra[k], angle);
						w.x = cx + local.x;
						w.y = cy + local.y;
						w.angle = angle;
						w.rotation = angle;
						w.size = sizes[glyph] * extra[k];
						w.advance *= extra[k];
					});
				});
			});
			break;
		}
	}
	if (layout === "scatter" || layout === "vertical-split") units.forEach((unit) => {
		if (!unit.space) return;
		unit.glyphs.forEach((glyph) => {
			const prev = work[Math.max(0, glyph - 1)];
			const w = work[glyph];
			w.x = prev.x;
			w.y = prev.y;
			w.angle = prev.angle;
			w.rotation = prev.rotation;
			w.advance = 0;
			w.row = prev.row;
		});
	});
	work.forEach((w, index) => {
		const verticalUpright = vertical && !turned[index];
		w.boxW = verticalUpright ? w.size * 1.12 : Math.max(w.advance, .01);
		w.boxH = verticalUpright ? Math.max(w.advance, .01) : w.size * 1.12;
		if (layout === "diagonal") w.boxW = Math.max(w.advance * Math.cos(w.angle), .01);
	});
	if (params.tilt) work.forEach((w) => {
		const p = rotate(w.x, w.y, params.tilt);
		w.x = p.x;
		w.y = p.y;
		w.angle += params.tilt;
		w.rotation += params.tilt;
	});
	const measure = () => {
		let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
		work.forEach((w, index) => {
			if (glyphInputs[index].blank) return;
			const pad = params.padding * w.size;
			const hw = w.boxW / 2 + pad;
			const hh = w.boxH / 2 + pad;
			const c = Math.abs(Math.cos(w.rotation));
			const s = Math.abs(Math.sin(w.rotation));
			const ex = hw * c + hh * s;
			const ey = hw * s + hh * c;
			minX = Math.min(minX, w.x - ex);
			maxX = Math.max(maxX, w.x + ex);
			minY = Math.min(minY, w.y - ey);
			maxY = Math.max(maxY, w.y + ey);
		});
		if (!Number.isFinite(minX)) return {
			minX: 0,
			minY: 0,
			maxX: 0,
			maxY: 0
		};
		return {
			minX,
			minY,
			maxX,
			maxY
		};
	};
	let box = measure();
	const fit = Math.min(1, W / Math.max(1e-6, box.maxX - box.minX), H / Math.max(1e-6, box.maxY - box.minY));
	if (fit < 1) {
		work.forEach((w) => {
			w.x *= fit;
			w.y *= fit;
			w.size *= fit;
			w.advance *= fit;
			w.boxW *= fit;
			w.boxH *= fit;
		});
		box = measure();
	}
	const shiftX = layout === "left" ? -W / 2 - box.minX : layout === "right" ? W / 2 - box.maxX : -(box.minX + box.maxX) / 2;
	const shiftY = -(box.minY + box.maxY) / 2;
	work.forEach((w) => {
		w.x += shiftX;
		w.y += shiftY;
	});
	return {
		glyphs: work.map((w, index) => ({
			char: glyphInputs[index].char,
			x: w.x,
			y: w.y,
			size: w.size,
			advance: w.advance,
			angle: w.angle,
			rotation: w.rotation,
			boxW: w.boxW,
			boxH: w.boxH,
			row: w.row,
			word: glyphInputs[index].word,
			blank: glyphInputs[index].blank
		})),
		rows: rows.filter(Boolean).map((run) => run.filter((index) => index < count)),
		fontPx: fontPx * fit,
		fit,
		bounds: {
			x: box.minX + shiftX,
			y: box.minY + shiftY,
			width: box.maxX - box.minX,
			height: box.maxY - box.minY
		},
		vertical
	};
};
//#endregion
//#region src/components/visualizer/hanabi/text/lyricText.ts
/** 行 → 词（字区间按 grapheme 计）：手动分词 → icu-folia → Intl.Segmenter；对不上时退回逐字。 */
var lineWords = (line, count) => {
	const words = [];
	let cursor = 0;
	segmentLyricWords(line).forEach((segment) => {
		const length = splitLyricGraphemes(segment.segment).length;
		if (length === 0) return;
		const space = segment.segment.trim().length === 0;
		words.push({
			text: segment.segment,
			start: cursor,
			end: cursor + length,
			blank: space || !segment.isWordLike,
			space,
			scale: 1
		});
		cursor += length;
	});
	if (cursor === count) return words;
	return splitLyricGraphemes(line.fullText).map((char, index) => {
		const space = char.trim().length === 0;
		return {
			text: char,
			start: index,
			end: index + 1,
			blank: space || !/[\p{L}\p{N}]/u.test(char),
			space,
			scale: 1
		};
	});
};
var mixColor = (a, b, t) => {
	if (t <= 0) return a;
	if (t >= 1) return b;
	const r = (a >> 16 & 255) + ((b >> 16 & 255) - (a >> 16 & 255)) * t;
	const g = (a >> 8 & 255) + ((b >> 8 & 255) - (a >> 8 & 255)) * t;
	const bl = (a & 255) + ((b & 255) - (a & 255)) * t;
	return Math.round(r) << 16 | Math.round(g) << 8 | Math.round(bl);
};
/** 描边宽度（字号的倍数，每侧）。 */
var OUTLINE_WIDTH = .085;
/** 硬阴影的错位（字号的倍数）与相对字的滞后（秒）。 */
var SHADOW_OFFSET_X = .07;
var SHADOW_OFFSET_Y = .085;
var SHADOW_LAG = .045;
var REST_POSE = restPose();
var REST_SING = restSing();
var buildHanabiText = (options, deps = {}) => {
	const { pixi, spec, palette, line } = options;
	const motion = Math.max(0, options.motion);
	const font = resolveThemeFontStack(options.theme);
	const weight = resolveThemeFontWeight(options.theme, 800);
	const measure = deps.measure ?? createGlyphMeasure(font, weight);
	const rng = createRng(`${options.seed}:text`);
	const timeline = buildLineGraphemeTimeline(line);
	const chars = timeline.map((item) => item.char);
	const words = lineWords(line, chars.length);
	const scales = wordScales(words, spec.emphasis, options.seed);
	words.forEach((word, index) => {
		word.scale = scales[index];
	});
	const glyphWord = new Array(chars.length).fill(0);
	words.forEach((word, index) => {
		for (let g = word.start; g < word.end; g += 1) glyphWord[g] = index;
	});
	const inputs = chars.map((char, index) => ({
		char,
		advance: measure(char),
		blank: char.trim().length === 0,
		upright: isUprightGlyph(char),
		word: glyphWord[index]
	}));
	const layoutParams = blockLayoutParams(spec.block, spec.hardShadow);
	const placement = layoutText(inputs, words, {
		layout: spec.layout,
		regionWidth: options.regionWidth,
		regionHeight: options.regionHeight,
		fontPx: spec.heroSize * Math.min(options.width, options.height),
		tilt: spec.tilt,
		seed: options.seed,
		...layoutParams
	});
	const glyphs = placement.glyphs;
	const centerX = placement.bounds.x + placement.bounds.width / 2;
	const centerY = placement.bounds.y + placement.bounds.height / 2;
	const visibleIndices = glyphs.map((glyph, index) => glyph.blank ? -1 : index).filter((index) => index >= 0);
	const visibleCount = visibleIndices.length;
	const orderRanks = enterOrder(spec.enter, visibleCount, rng);
	const enterRanks = new Array(chars.length).fill(-1);
	visibleIndices.forEach((index, ordinal) => {
		enterRanks[index] = orderRanks[ordinal];
	});
	const firstSung = visibleIndices.reduce((min, index) => Math.min(min, timeline[index].startTime), Number.POSITIVE_INFINITY);
	const deadline = Number.isFinite(firstSung) ? firstSung : line.startTime;
	const enter = scheduleEnter(spec.enter, enterRanks, options.enterAt, spec.stagger, deadline);
	const exitRanks = new Array(chars.length).fill(-1);
	const exitShuffle = spec.exit === "scatter" || spec.exit === "dissolve" ? enterOrder("scramble", visibleCount, createRng(`${options.seed}:exit-order`)) : visibleIndices.map((_, ordinal) => ordinal);
	visibleIndices.forEach((index, ordinal) => {
		exitRanks[index] = exitShuffle[ordinal];
	});
	const exit = scheduleExit(exitRanks, options.exitAt, options.exitDuration);
	const view = new pixi.Container();
	view.label = "hanabi-text";
	const blocksRoot = new pixi.Container({ isRenderGroup: true });
	blocksRoot.label = "hanabi-text-blocks";
	const glyphsRoot = new pixi.Container({ isRenderGroup: true });
	glyphsRoot.label = "hanabi-text-glyphs";
	view.addChild(blocksRoot, glyphsRoot);
	const blocksInner = new pixi.Container();
	const glyphsInner = new pixi.Container();
	blocksRoot.addChild(blocksInner);
	glyphsRoot.addChild(glyphsInner);
	const masked = new pixi.Container();
	const shadowLayer = new pixi.Container();
	const outlineLayer = new pixi.Container();
	const haloLayer = new pixi.Container();
	const fxLayer = new pixi.Container();
	const mainLayer = new pixi.Container();
	const overlayLayer = new pixi.Container();
	masked.addChild(shadowLayer, outlineLayer, haloLayer, fxLayer, mainLayer);
	glyphsInner.addChild(masked, overlayLayer);
	const blocks = createBlocks({
		pixi,
		style: spec.block,
		placement,
		words,
		palette,
		opacity: clamp01(options.blockOpacity),
		motion,
		exit: spec.exit,
		seed: options.seed,
		enterStart: enter.start.map((start) => start + enter.duration * ENTER_ARRIVAL[spec.enter]),
		exitStart: exit.start,
		exitEnd: exit.end,
		centerX,
		centerY
	});
	blocksInner.addChild(blocks.view);
	const needFx = spec.enter === "glitch" || spec.enter === "zoom" || spec.enter === "split" || spec.exit === "dissolve";
	const halvesKind = spec.enter === "split" ? placement.vertical ? "tb" : "lr" : null;
	const charPx = /* @__PURE__ */ new Map();
	let maxSize = 0;
	visibleIndices.forEach((index) => {
		const glyph = glyphs[index];
		const px = Math.ceil(glyph.size * 1.12);
		charPx.set(glyph.char, Math.max(charPx.get(glyph.char) ?? 0, px));
		maxSize = Math.max(maxSize, px);
	});
	const scrambleChars = spec.enter === "scramble" ? pickScrambleChars(line.fullText, 14, createRng(`${options.seed}:scramble`)) : [];
	const atlas = (deps.buildAtlas ?? buildGlyphAtlas)(pixi, {
		font,
		weight,
		resolution: options.resolution,
		chars: charPx,
		scramble: scrambleChars.length > 0 ? {
			chars: scrambleChars,
			px: maxSize
		} : null,
		outline: spec.outline ? OUTLINE_WIDTH : 0,
		glow: spec.sing === "glow",
		halves: halvesKind
	});
	const baseInk = blockTextRole(spec.block) === "ink" ? palette.ink : palette.paper;
	const firstBlock = palette.blocks[0] ?? palette.accent;
	const backdrop = hanabiBackdropOf(palette);
	const makeSprite = (layer, texture) => {
		const sprite = new pixi.Sprite(texture);
		sprite.anchor.set(.5);
		sprite.visible = false;
		layer.addChild(sprite);
		return sprite;
	};
	const slideDistance = Math.max(options.regionWidth, options.regionHeight) * .8 / Math.max(1, placement.fontPx) + 3;
	const rigs = visibleIndices.map((index, ordinal) => {
		const glyph = glyphs[index];
		const entry = atlas.entry(glyph.char);
		const word = words[glyph.word];
		const keyword = options.keywordColor?.(word?.text ?? glyph.char) ?? options.keywordColor?.(glyph.char) ?? null;
		const under = blocks.colorOf(index);
		const colors = resolveHanabiGlyphColors(palette, keyword ?? baseInk, under ?? backdrop);
		const tint = colors.ink;
		const outlineTint = tint === palette.paper || under === palette.paper ? firstBlock : palette.paper;
		const shadowTint = under !== null ? darken(under, .42) : spec.outline && outlineTint === firstBlock ? palette.blocks[1] ?? darken(firstBlock, .45) : firstBlock;
		const rig = {
			index,
			char: glyph.char,
			x: glyph.x,
			y: glyph.y,
			size: glyph.size,
			rotation: glyph.rotation,
			angle: glyph.angle,
			entry,
			tint,
			sungTint: colors.sung,
			flashTint: colors.flash,
			backTint: colors.back,
			shadowTint,
			outlineTint,
			shadow: spec.hardShadow ? makeSprite(shadowLayer, entry.fat ?? entry.fill) : null,
			outline: spec.outline && entry.fat ? makeSprite(outlineLayer, entry.fat) : null,
			halo: spec.sing === "glow" && entry.glow ? makeSprite(haloLayer, entry.glow) : null,
			fxA: needFx ? makeSprite(fxLayer, entry.fill) : null,
			fxB: needFx ? makeSprite(fxLayer, entry.fill) : null,
			main: makeSprite(mainLayer, entry.fill),
			fxMode: "off",
			texture: entry.fill,
			enterStart: enter.start[index],
			landed: enter.landed[index],
			exitStart: exit.start[index],
			exitEnd: exit.end[index],
			sungAt: timeline[index].startTime,
			sungEnd: timeline[index].endTime,
			ctx: {
				index: ordinal,
				count: visibleCount,
				rand: [
					rng(),
					rng(),
					rng(),
					rng()
				],
				toCenterX: (centerX - glyph.x) / Math.max(1, glyph.size),
				toCenterY: (centerY - glyph.y) / Math.max(1, glyph.size),
				dirX: Math.cos(glyph.angle),
				dirY: Math.sin(glyph.angle),
				time: 0,
				motion,
				slideDistance
			},
			pose: restPose(),
			sing: restSing(),
			visible: false
		};
		if (rig.shadow) rig.shadow.tint = shadowTint;
		if (rig.outline) rig.outline.tint = outlineTint;
		if (rig.halo) {
			rig.halo.tint = palette.glow;
			rig.halo.blendMode = "add";
		}
		rig.main.tint = tint;
		return rig;
	});
	const rigOf = /* @__PURE__ */ new Map();
	rigs.forEach((rig) => rigOf.set(rig.index, rig));
	const impacts = [];
	if (spec.enter === "stamp") {
		const seen = /* @__PURE__ */ new Set();
		rigs.forEach((rig) => {
			const word = glyphs[rig.index].word;
			if (seen.has(word)) return;
			seen.add(word);
			impacts.push(rig.enterStart + enter.duration * STAMP_IMPACT);
		});
	}
	const shakeAmplitude = placement.fontPx * .05 * motion;
	const cursor = spec.enter === "type" ? new pixi.Graphics() : null;
	if (cursor) {
		cursor.rect(-.5, -.5, 1, 1).fill({ color: 16777215 });
		cursor.tint = palette.accent;
		cursor.visible = false;
		overlayLayer.addChild(cursor);
	}
	const underlines = [];
	if (spec.sing === "underline") {
		const groups = /* @__PURE__ */ new Map();
		rigs.forEach((rig) => {
			const glyph = glyphs[rig.index];
			const key = `${glyph.word}`;
			const list = groups.get(key) ?? [];
			if (list.length === 0 || glyphs[list[0]].row === glyph.row) list.push(rig.index);
			groups.set(key, list);
		});
		groups.forEach((indices) => {
			const frame = runFrame(glyphs, indices, 0, 0);
			if (!frame) return;
			const members = indices.map((index) => rigOf.get(index));
			const tx = Math.cos(frame.angle), ty = Math.sin(frame.angle);
			const nx = -ty, ny = tx;
			const avgSize = members.reduce((sum, rig) => sum + rig.size, 0) / members.length;
			const thick = Math.max(3, avgSize * .15);
			const offset = frame.thickness / 2 + thick * .4;
			const g = new pixi.Graphics();
			g.rect(0, -.5, 1, 1).fill({ color: 16777215 });
			g.tint = members[0]?.sungTint ?? palette.accent;
			g.visible = false;
			overlayLayer.addChild(g);
			underlines.push({
				g,
				members,
				x: frame.cx - tx * frame.length / 2 + nx * offset,
				y: frame.cy - ty * frame.length / 2 + ny * offset,
				angle: frame.angle,
				length: frame.length,
				thick,
				from: Math.min(...members.map((rig) => rig.sungAt)),
				to: Math.max(...members.map((rig) => rig.sungEnd))
			});
		});
	}
	const wipeMask = spec.enter === "wipe" ? new pixi.Graphics() : null;
	if (wipeMask) glyphsInner.addChild(wipeMask);
	const firstStart = rigs.reduce((min, rig) => Math.min(min, rig.enterStart), Number.POSITIVE_INFINITY);
	const lastLanded = rigs.reduce((max, rig) => Math.max(max, rig.landed), Number.NEGATIVE_INFINITY);
	const scratchEnter = restPose();
	const scratchShadow = restPose();
	/** 求第 rig 个字在 time 时刻（减去 lag）的姿态，写进 out；返回是否可见。 */
	const evaluate = (rig, time, lag, out, singOut) => {
		const t = time - lag;
		if (!(t >= rig.enterStart) || t >= rig.exitEnd) {
			Object.assign(out, REST_POSE);
			out.alpha = 0;
			if (singOut) Object.assign(singOut, REST_SING);
			return false;
		}
		rig.ctx.time = t - rig.enterStart;
		const a = enterPose(spec.enter, (t - rig.enterStart) / Math.max(.001, enter.duration), rig.ctx);
		Object.assign(scratchEnter, a);
		rig.ctx.time = t - rig.exitStart;
		const span = rig.exitEnd - rig.exitStart;
		const b = exitPose(spec.exit, span > 0 ? (t - rig.exitStart) / span : 0, rig.ctx);
		combinePoses(scratchEnter, b, out);
		if (singOut) {
			const sung = t >= rig.landed ? singPose(spec.sing, t - rig.sungAt, rig.sungEnd - rig.sungAt, rig.ctx.rand[3], motion) : restSing();
			Object.assign(singOut, sung);
		}
		return out.alpha > .002;
	};
	let evaluatedAt = NaN;
	let shake = {
		x: 0,
		y: 0
	};
	const evaluateAll = (time) => {
		if (time === evaluatedAt) return;
		evaluatedAt = time;
		shake = impacts.length > 0 ? stampShake(time, impacts, shakeAmplitude) : {
			x: 0,
			y: 0
		};
		rigs.forEach((rig) => {
			rig.visible = evaluate(rig, time, 0, rig.pose, rig.sing);
		});
	};
	const setTexture = (sprite, texture) => {
		if (sprite.texture !== texture) sprite.texture = texture;
	};
	const place = (sprite, x, y, rotation, sx, sy, skew, alpha) => {
		sprite.visible = alpha > .002;
		if (!sprite.visible) return;
		sprite.position.set(x, y);
		sprite.rotation = rotation;
		sprite.scale.set(sx, sy);
		sprite.skew.x = skew;
		sprite.alpha = alpha;
	};
	const setFxMode = (rig, mode) => {
		if (rig.fxMode === mode || !rig.fxA || !rig.fxB) return;
		rig.fxMode = mode;
		if (mode === "split" && rig.entry.halves) {
			setTexture(rig.fxA, rig.entry.halves[0]);
			setTexture(rig.fxB, rig.entry.halves[1]);
			if (halvesKind === "lr") {
				rig.fxA.anchor.set(1, .5);
				rig.fxB.anchor.set(0, .5);
			} else {
				rig.fxA.anchor.set(.5, 1);
				rig.fxB.anchor.set(.5, 0);
			}
			rig.fxA.blendMode = "normal";
			rig.fxB.blendMode = "normal";
			rig.fxA.tint = rig.tint;
			rig.fxB.tint = rig.tint;
			return;
		}
		rig.fxA.anchor.set(.5);
		rig.fxB.anchor.set(.5);
		if (mode === "rgb") {
			rig.fxA.blendMode = "add";
			rig.fxB.blendMode = "add";
			rig.fxA.tint = 16722e3;
			rig.fxB.tint = 2156799;
		} else {
			rig.fxA.blendMode = "normal";
			rig.fxB.blendMode = "normal";
			rig.fxA.tint = rig.tint;
			rig.fxB.tint = rig.tint;
		}
	};
	const update = (time) => {
		atlas.paint?.();
		evaluateAll(time);
		blocksInner.position.set(shake.x, shake.y);
		glyphsInner.position.set(shake.x, shake.y);
		blocks.update(time);
		rigs.forEach((rig) => {
			const pose = rig.pose;
			const sing = rig.sing;
			if (!rig.visible) {
				rig.main.visible = false;
				if (rig.shadow) rig.shadow.visible = false;
				if (rig.outline) rig.outline.visible = false;
				if (rig.halo) rig.halo.visible = false;
				if (rig.fxA) rig.fxA.visible = false;
				if (rig.fxB) rig.fxB.visible = false;
				return;
			}
			const size = rig.size;
			const base = size / rig.entry.px;
			const x = rig.x + (pose.dx + sing.dx) * size;
			const y = rig.y + (pose.dy + sing.dy) * size;
			const rotation = rig.rotation + pose.rotation + sing.rotation;
			const sx = base * pose.scaleX * sing.scale * sing.scaleX;
			const sy = base * pose.scaleY * sing.scale * sing.scaleY;
			const scrambled = pose.scramble >= 0 && atlas.scramble.length > 0 ? atlas.scramble[pose.scramble % atlas.scramble.length] : null;
			const entry = scrambled ?? rig.entry;
			const scrambleScale = scrambled ? rig.entry.px / scrambled.px : 1;
			let tint = mixColor(rig.tint, rig.sungTint, sing.color);
			tint = mixColor(tint, rig.flashTint, sing.flash);
			if (pose.backside) tint = rig.backTint;
			rig.main.tint = tint;
			setTexture(rig.main, entry.fill);
			const splitting = pose.split > .001 && rig.fxA !== null && rig.entry.halves !== null;
			place(rig.main, x, y, rotation, sx * scrambleScale, sy * scrambleScale, pose.skew, splitting ? 0 : pose.alpha);
			const attach = splitting ? 1 - clamp01(pose.split * 3) : 1;
			if (rig.outline) {
				setTexture(rig.outline, entry.fat ?? entry.fill);
				place(rig.outline, x, y, rotation, sx * scrambleScale, sy * scrambleScale, pose.skew, pose.alpha * attach);
			}
			if (rig.shadow) {
				const lagged = evaluate(rig, time, SHADOW_LAG, scratchShadow, null) ? scratchShadow : pose;
				const lx = rig.x + (lagged.dx + sing.dx) * size + SHADOW_OFFSET_X * size;
				const ly = rig.y + (lagged.dy + sing.dy) * size + SHADOW_OFFSET_Y * size;
				setTexture(rig.shadow, entry.fat ?? entry.fill);
				place(rig.shadow, lx, ly, rig.rotation + lagged.rotation + sing.rotation, base * lagged.scaleX * sing.scale * sing.scaleX * scrambleScale, base * lagged.scaleY * sing.scale * sing.scaleY * scrambleScale, lagged.skew, Math.min(pose.alpha, lagged.alpha) * attach);
			}
			if (rig.halo) {
				const k = 1 + .14 * sing.glow;
				place(rig.halo, x, y, rotation, sx * k, sy * k, 0, pose.alpha * sing.glow * .95);
			}
			if (rig.fxA && rig.fxB) {
				if (splitting) {
					setFxMode(rig, "split");
					const sep = pose.split;
					const c = Math.cos(rotation), s = Math.sin(rotation);
					const [ax, ay] = halvesKind === "lr" ? [-1.3 * sep, -.45 * sep] : [-.45 * sep, -1.3 * sep];
					place(rig.fxA, x + (ax * c - ay * s) * size, y + (ax * s + ay * c) * size, rotation, sx, sy, pose.skew, pose.alpha);
					place(rig.fxB, x - (ax * c - ay * s) * size, y - (ax * s + ay * c) * size, rotation, sx, sy, pose.skew, pose.alpha);
				} else if (pose.rgbSplit > .001) {
					setFxMode(rig, "rgb");
					setTexture(rig.fxA, entry.fill);
					setTexture(rig.fxB, entry.fill);
					const d = pose.rgbSplit * size;
					place(rig.fxA, x - d, y, rotation, sx * scrambleScale, sy * scrambleScale, pose.skew, pose.alpha * .9);
					place(rig.fxB, x + d, y + d * .2, rotation, sx * scrambleScale, sy * scrambleScale, pose.skew, pose.alpha * .9);
				} else if (pose.blur > .01) {
					setFxMode(rig, "ghost");
					setTexture(rig.fxA, entry.fill);
					setTexture(rig.fxB, entry.fill);
					rig.fxA.tint = tint;
					rig.fxB.tint = tint;
					const k1 = 1 + .16 * pose.blur, k2 = 1 + .38 * pose.blur;
					place(rig.fxA, x, y, rotation, sx * k1, sy * k1, pose.skew, pose.alpha * .4 * pose.blur);
					place(rig.fxB, x, y, rotation, sx * k2, sy * k2, pose.skew, pose.alpha * .22 * pose.blur);
				} else {
					rig.fxA.visible = false;
					rig.fxB.visible = false;
				}
			}
		});
		if (wipeMask) {
			if (time >= firstStart && time < lastLanded) {
				wipeMask.clear();
				rigs.forEach((rig) => {
					if (!rig.visible) return;
					const pose = rig.pose;
					const size = rig.size;
					const glyph = glyphs[rig.index];
					const tx = Math.cos(rig.angle), ty = Math.sin(rig.angle);
					const nx = -ty, ny = tx;
					const margin = size * .2;
					const along = glyph.advance + margin * 2;
					const t0 = -along / 2;
					const t1 = t0 + along * pose.reveal;
					if (t1 <= t0) return;
					const n0 = -size * .85, n1 = size * .85;
					const cx = rig.x + pose.dx * size, cy = rig.y + pose.dy * size;
					wipeMask.poly([
						cx + tx * t0 + nx * n0,
						cy + ty * t0 + ny * n0,
						cx + tx * t1 + nx * n0,
						cy + ty * t1 + ny * n0,
						cx + tx * t1 + nx * n1,
						cy + ty * t1 + ny * n1,
						cx + tx * t0 + nx * n1,
						cy + ty * t0 + ny * n1
					]).fill({ color: 16777215 });
				});
				if (masked.mask !== wipeMask) masked.mask = wipeMask;
				wipeMask.visible = true;
			} else if (masked.mask) {
				masked.mask = null;
				wipeMask.clear();
				wipeMask.visible = false;
			}
		}
		if (cursor) {
			let current = null;
			for (const rig of rigs) if (time >= rig.enterStart && (!current || rig.enterStart >= current.enterStart)) current = rig;
			const first = rigs[0];
			const typing = time < lastLanded;
			const visibleFrom = options.enterAt - .25;
			const exitFrom = rigs.reduce((min, rig) => Math.min(min, rig.exitStart), Number.POSITIVE_INFINITY);
			const hideAt = Math.min(lastLanded + 1.2, exitFrom);
			const blinkOn = typing || Math.floor((time - lastLanded) / .28) % 2 === 0;
			const target = current ?? first ?? null;
			if (!target || time < visibleFrom || time >= hideAt || !blinkOn) cursor.visible = false;
			else {
				const glyph = glyphs[target.index];
				const tx = Math.cos(target.angle), ty = Math.sin(target.angle);
				const side = current ? 1 : -1;
				const offset = (glyph.advance / 2 + target.size * .1) * side;
				cursor.visible = true;
				cursor.position.set(target.x + tx * offset, target.y + ty * offset);
				cursor.rotation = target.angle;
				cursor.scale.set(Math.max(2, target.size * .09), target.size * .95);
				cursor.alpha = 1;
			}
		}
		underlines.forEach((line) => {
			const landed = line.members.every((rig) => time >= rig.landed);
			const grow = clamp01((time - line.from) / Math.max(.12, line.to - line.from));
			const retract = clamp01((time - line.to - .12) / .28);
			const head = 1 - (1 - grow) ** 3;
			const tail = retract ** 3;
			const alpha = line.members.reduce((min, rig) => Math.min(min, rig.visible ? rig.pose.alpha : 0), 1);
			if (!landed || time < line.from || head <= tail || alpha <= .002) {
				line.g.visible = false;
				return;
			}
			const tx = Math.cos(line.angle), ty = Math.sin(line.angle);
			line.g.visible = true;
			line.g.position.set(line.x + tx * line.length * tail, line.y + ty * line.length * tail);
			line.g.rotation = line.angle;
			line.g.scale.set(line.length * (head - tail), line.thick * (1 + .5 * (1 - clamp01((time - line.from) / .12))));
			line.g.alpha = alpha;
		});
	};
	let anchorsAt = NaN;
	let anchorsCache = [];
	const anchors = (time) => {
		if (time === anchorsAt) return anchorsCache;
		evaluateAll(time);
		anchorsAt = time;
		anchorsCache = glyphs.map((glyph, index) => {
			const rig = rigOf.get(index);
			const timing = timeline[index];
			if (!rig) return {
				char: glyph.char,
				x: glyph.x + shake.x,
				y: glyph.y + shake.y,
				size: glyph.size,
				sungAt: timing.startTime,
				sungEnd: timing.endTime,
				landedAt: Number.isFinite(enter.landed[index]) ? enter.landed[index] : options.enterAt,
				alpha: 0,
				blank: true
			};
			const pose = rig.pose;
			const sing = rig.sing;
			const scale = (Math.abs(pose.scaleX * sing.scaleX) + Math.abs(pose.scaleY * sing.scaleY)) / 2 * sing.scale;
			return {
				char: glyph.char,
				x: rig.x + (pose.dx + sing.dx) * rig.size + shake.x,
				y: rig.y + (pose.dy + sing.dy) * rig.size + shake.y,
				size: rig.size * scale,
				sungAt: rig.sungAt,
				sungEnd: rig.sungEnd,
				landedAt: rig.landed,
				alpha: rig.visible ? clamp01(pose.alpha) : 0,
				blank: false
			};
		});
		return anchorsCache;
	};
	let destroyed = false;
	return {
		view,
		blocks: blocksRoot,
		glyphs: glyphsRoot,
		update,
		prepare: () => atlas.paint?.() ?? false,
		anchors,
		bounds: { ...placement.bounds },
		destroy: () => {
			if (destroyed) return;
			destroyed = true;
			if (masked.mask) masked.mask = null;
			blocks.destroy();
			blocksRoot.destroy({
				children: true,
				context: true
			});
			glyphsRoot.destroy({
				children: true,
				context: true
			});
			view.destroy({ children: true });
			atlas.destroy();
		}
	};
};
var createHanabiText = (options) => buildHanabiText(options);
//#endregion
//#region src/components/visualizer/hanabi/credits.ts
var smooth$1 = (value) => {
	const t = Math.min(1, Math.max(0, value));
	return t * t * (3 - 2 * t);
};
/** 大烟花开花 / 曲名第一个字被唱到的时刻（片尾卡内的时间）。 */
var BLOOM_AT = 1.1;
var TITLE_START = 1.45;
var TITLE_STEP = .12;
var TITLE_SPAN = 2;
var clean = (value) => value?.trim() ?? "";
var hasHanabiCredits = (metadata) => Boolean(clean(metadata.title) || clean(metadata.artist) || clean(metadata.album));
/** 歌词 1.2 秒内淡出；片尾卡 0.3 秒起 0.8 秒淡入。 */
var resolveHanabiCreditsFrame = (time, finalEndTime) => {
	const elapsed = time - finalEndTime;
	if (elapsed <= 0) return {
		active: false,
		lyricAlpha: 1,
		lyricBlur: 0,
		posterAlpha: 0,
		posterOffsetY: 0,
		posterScale: 1
	};
	const exit = smooth$1(elapsed / 1.2);
	return {
		active: true,
		lyricAlpha: 1 - exit,
		lyricBlur: exit * 6,
		posterAlpha: smooth$1((elapsed - .3) / .8),
		posterOffsetY: 0,
		posterScale: 1
	};
};
/** 曲名做成一行「歌词」：每个字依次被唱到。 */
var titleLine = (title) => {
	const chars = Array.from(title);
	const step = Math.min(TITLE_STEP, TITLE_SPAN / Math.max(chars.length, 1));
	return {
		fullText: title,
		startTime: TITLE_START,
		endTime: TITLE_START + step * chars.length + .4,
		words: chars.map((text, i) => ({
			text,
			startTime: TITLE_START + i * step,
			endTime: TITLE_START + (i + 1) * step
		}))
	};
};
var TITLE_SPEC = {
	layout: "center",
	heroSize: .11,
	emphasis: .2,
	tilt: 0,
	block: "band",
	enter: "pop",
	sing: "color",
	exit: "ascend",
	stagger: .05,
	outline: false,
	hardShadow: true
};
var createHanabiCredits = (pixi, options) => {
	const { width, height, theme, tuning } = options;
	const palette = resolveHanabiPalette("kawaii", theme, tuning.colorMode);
	const title = clean(options.metadata.title);
	const artist = clean(options.metadata.artist);
	const album = clean(options.metadata.album);
	const view = new pixi.Container();
	const sky = new pixi.Container();
	view.addChild(sky);
	const fireworks = createFireworks(pixi, options.textures, {
		width,
		height,
		palette,
		amount: Math.max(0, tuning.sparkAmount),
		maxParticles: 1400
	});
	sky.addChild(fireworks.view);
	const glow = tuning.glow > 0 ? createHanabiGlow(pixi, Math.min(2, tuning.glow), resolveHanabiGlowQuality(width, height, options.resolution, tuning.renderQuality)) : null;
	if (glow) sky.filters = [glow];
	const bursts = [
		{
			x: width * .5,
			y: height * .34,
			at: BLOOM_AT,
			spec: {
				...burstPreset("kamuro", [
					0,
					1,
					3
				]),
				count: 150,
				radius: .46,
				duration: 4.2
			},
			seed: "hanabi:credits:crown",
			scale: 1
		},
		{
			x: width * .2,
			y: height * .3,
			at: 1.6500000000000001,
			spec: burstPreset("senrin", [
				1,
				2,
				3
			]),
			seed: "hanabi:credits:left",
			scale: .8
		},
		{
			x: width * .8,
			y: height * .27,
			at: 1.9000000000000001,
			spec: burstPreset("senrin", [
				2,
				3,
				0
			]),
			seed: "hanabi:credits:right",
			scale: .8
		},
		{
			x: width * .5,
			y: height * .22,
			at: 3.3000000000000003,
			spec: burstPreset("willow-ring", [
				3,
				0,
				1
			]),
			seed: "hanabi:credits:finale",
			scale: .9
		}
	];
	const launches = bursts.map((burst, k) => ({
		fromX: burst.x + (k % 2 === 0 ? -1 : 1) * width * .02,
		fromY: height * 1.03,
		toX: burst.x,
		toY: burst.y,
		at: burst.at - .45,
		duration: .45,
		color: palette.glow,
		seed: `hanabi:credits:launch${k}`
	}));
	const text = title ? createHanabiText({
		pixi,
		width,
		height,
		resolution: options.resolution,
		theme,
		line: titleLine(title),
		regionWidth: width * .72,
		regionHeight: height * .26,
		spec: {
			...TITLE_SPEC,
			heroSize: TITLE_SPEC.heroSize * (options.fontScale ?? 1)
		},
		palette,
		seed: "hanabi:credits:title",
		enterAt: 1,
		exitAt: 1e6,
		exitDuration: 1,
		motion: Math.max(0, tuning.textMotion),
		blockOpacity: Math.min(1, Math.max(0, tuning.blockOpacity))
	}) : null;
	if (text) {
		text.view.position.set(width / 2, height * .5);
		view.addChild(text.view);
	}
	const font = resolveThemeFontStack(theme);
	const detailSize = Math.max(13, height * .03);
	const detailStyle = (size, spacing) => new pixi.TextStyle({
		fontFamily: font,
		fontWeight: String(resolveThemeFontWeight(theme, 600)),
		fontSize: size,
		fill: palette.paper,
		letterSpacing: size * spacing,
		align: "center",
		wordWrap: true,
		wordWrapWidth: width * .7
	});
	const titleDone = TITLE_START + Math.min(TITLE_SPAN, TITLE_STEP * Array.from(title).length);
	const details = [artist ? {
		text: artist.toLocaleUpperCase(),
		y: .66,
		size: detailSize,
		spacing: .3,
		delay: title ? titleDone : 1.2
	} : null, album ? {
		text: album,
		y: .35,
		size: detailSize * .8,
		spacing: .16,
		delay: (title ? titleDone : 1.2) + .3
	} : null].filter((item) => item !== null).map((item) => {
		const label = new pixi.Text({
			text: item.text,
			style: detailStyle(item.size, item.spacing),
			resolution: options.resolution
		});
		label.anchor.set(.5);
		label.position.set(width / 2, item.y * height);
		label.alpha = 0;
		view.addChild(label);
		return {
			label,
			delay: item.delay,
			y: item.y * height
		};
	});
	const collageCache = tuning.collage > 0 && !tuning.textOnly ? createCollageTextureCache(pixi, options.resolution, font) : null;
	let collage = null;
	if (collageCache) {
		const unit = Math.min(width, height);
		const stay = {
			exitAt: 1e6,
			exitDuration: 1
		};
		const band = (style, y, rotation, color, at, from) => ({
			kind: "strip",
			style,
			x: width / 2,
			y,
			length: Math.hypot(width, height) * 1.25,
			thickness: Math.max(18, unit * (style === "film" ? .075 : .06)),
			rotation,
			color,
			speed: from * unit * (style === "film" ? .12 : .05),
			from,
			at,
			...stay
		});
		const items = [
			band("film", height * .85, .06, CANDY[0], 1.85, -1),
			band("lace", height * .13, -.05, CANDY[3], 2.15, 1),
			{
				kind: "pop",
				x: width * .72,
				y: height * .22,
				icon: options.icons?.[0] ?? "Flower",
				color: ICON_INKS[0],
				size: unit * .12,
				rotation: .16,
				at: 1.1400000000000001,
				duration: 1.4
			}
		];
		const shapes = [
			"heart",
			"star",
			"ribbon",
			"sparkle"
		];
		shapes.forEach((shape, k) => {
			items.push({
				kind: "sticker",
				shape,
				label: null,
				layer: "front",
				x: width / 2 + (k === 0 || k === 3 ? -1 : 1) * Math.min(width * .38, unit * .62),
				y: height * .5 + (k < 2 ? -1 : 1) * unit * .1,
				size: unit * .08,
				rotation: (k % 2 === 0 ? -1 : 1) * .25,
				color: CANDY[(k + 3) % CANDY.length],
				at: 1.95 + k * .12,
				...stay
			});
		});
		for (let k = 0; k < 6; k += 1) items.push({
			kind: "floater",
			shape: shapes[k % shapes.length],
			x: width * (.12 + k * .37 % 1 * .76),
			y: height * 1.08,
			rise: height * 1.3,
			size: unit * (.05 + k % 3 * .012),
			color: CANDY[k % CANDY.length],
			at: 2.4 + k * .9,
			duration: 4.2,
			sway: unit * .03
		});
		collage = createShotCollage(pixi, {
			recipe: null,
			items
		}, collageCache, options.textures);
		view.addChildAt(collage.back, view.getChildIndex(sky) + 1);
		view.addChild(collage.front);
	}
	const update = (elapsed) => {
		const time = Math.max(0, elapsed);
		fireworks.update(time, bursts, launches);
		text?.update(time);
		collage?.update(time < 8 ? time : 2.4 + (time - 2.4) % 5.6);
		details.forEach(({ label, delay, y }) => {
			const k = smooth$1((time - delay) / .9);
			label.alpha = k * .92;
			label.position.y = y + (1 - k) * height * .02;
		});
	};
	update(0);
	return {
		view,
		update,
		destroy: () => {
			sky.filters = [];
			glow?.destroy();
			fireworks.destroy();
			text?.destroy();
			collage?.destroy();
			view.destroy({ children: true });
			collageCache?.destroy();
		}
	};
};
//#endregion
//#region src/components/visualizer/hanabi/hanabiCreditsLayer.ts
/** 最后一句唱完前多少秒开始预建。 */
var PREBUILD_SECONDS = 4;
var INACTIVE = {
	active: false,
	lyricAlpha: 1,
	lyricBlur: 0,
	posterAlpha: 0,
	posterOffsetY: 0,
	posterScale: 1
};
var toSongMetadata = (metadata) => ({
	title: metadata.title ?? null,
	artist: metadata.artist ?? null,
	album: metadata.album ?? null
});
var HanabiCreditsLayer = class {
	constructor(pixi) {
		this.pixi = pixi;
		this.credits = null;
		this.lyricEndTime = 0;
		this.holder = new pixi.Container();
		this.holder.visible = false;
	}
	get built() {
		return this.credits !== null;
	}
	hasMetadata(metadata) {
		return hasHanabiCredits(toSongMetadata(metadata));
	}
	/** 片尾时间线帧；没有片尾卡时恒为 inactive（歌词不淡出）。 */
	resolveFrame(time, program, metadata) {
		if (program.lyricEndTime === null || !this.hasMetadata(metadata)) return INACTIVE;
		this.lyricEndTime = program.lyricEndTime;
		return resolveHanabiCreditsFrame(time, program.lyricEndTime);
	}
	needsBuild(time, program, metadata) {
		return !this.credits && program.lyricEndTime !== null && time >= program.lyricEndTime - PREBUILD_SECONDS && this.hasMetadata(metadata);
	}
	build(context) {
		this.invalidate();
		this.credits = createHanabiCredits(this.pixi, {
			width: context.width,
			height: context.height,
			resolution: context.resolution,
			theme: context.theme,
			metadata: toSongMetadata(context.metadata),
			tuning: context.tuning,
			textures: context.textures,
			icons: context.icons
		});
		this.holder.addChild(this.credits.view);
		this.holder.pivot.set(context.width / 2, context.height / 2);
	}
	/** 片尾卡以画面中心缩放、上下偏移；没激活时整层不画。 */
	update(time, frame, width, height) {
		const credits = this.credits;
		this.holder.visible = Boolean(credits) && frame.active && frame.posterAlpha > .002;
		if (!credits || !this.holder.visible) return;
		this.holder.alpha = frame.posterAlpha;
		this.holder.position.set(width / 2, height / 2 + frame.posterOffsetY * height);
		this.holder.scale.set(frame.posterScale);
		credits.update(time - this.lyricEndTime);
	}
	/** 作废当前片尾卡（下次需要时重建）。 */
	invalidate() {
		if (!this.credits) return;
		const credits = this.credits;
		this.credits = null;
		this.holder.removeChild(credits.view);
		credits.destroy();
		this.holder.visible = false;
	}
	destroy() {
		this.invalidate();
		this.holder.destroy({ children: true });
	}
};
//#endregion
//#region src/components/visualizer/hanabi/hanabiBeatFx.ts
/** 一拍的烟花从开花到熄灭最多多久（秒）；场景按它取时间窗。 */
var HANABI_BEAT_SHELL_LIFE = 1.8;
var BEAT_KINDS = [
	"botan",
	"senrin",
	"strobe",
	"star",
	"heart",
	"ring"
];
var DOWNBEAT_KINDS = [
	"kiku",
	"ring",
	"willow-ring",
	"crossette",
	"palm"
];
/**
* 一拍的烟花；没有节奏的小节（accent gain 为 0）返回 null。strength 是效果强度 0..2（1 是调好的样子）：
* 粒子数与半径都跟着它，重音强度只改半径。
*/
var resolveHanabiBeatShell = (event, seed, strength, trackScale) => {
	const gain = resolveBeatFxAccentGain(event, trackScale);
	if (gain <= 0 || strength <= 0) return null;
	const key = `${seed}:beat:${Math.round(event.t * 1e3)}`;
	const random = createRng(key);
	const downbeat = event.kind === "downbeat";
	const kinds = downbeat ? DOWNBEAT_KINDS : BEAT_KINDS;
	const kind = kinds[Math.floor(random() * kinds.length)];
	const colors = [
		0,
		1,
		2
	].map((k) => (k + Math.floor(random() * 5)) % 5);
	const size = (.55 + .45 * gain) * (.7 + .3 * strength);
	const spec = downbeat ? {
		...burstPreset(kind, colors),
		count: Math.round(80 * (.5 + .5 * strength)),
		radius: .2 * size,
		duration: 1.7
	} : {
		...burstPreset(kind, colors),
		count: Math.round(28 * (.5 + .5 * strength)),
		radius: .09 * size,
		duration: 1.1,
		trail: .25
	};
	return {
		t: event.t,
		downbeat,
		sx: downbeat ? .2 + random() * .6 : .06 + random() * .88,
		sy: downbeat ? .12 + random() * .2 : .07 + random() * .36,
		spec,
		launch: downbeat,
		seed: key
	};
};
/** events（按时刻排好）里第一个 t ≥ time 的下标。 */
var firstBeatAtOrAfter = (events, time) => {
	let low = 0;
	let high = events.length;
	while (low < high) {
		const middle = low + high >> 1;
		if (events[middle].t < time) low = middle + 1;
		else high = middle;
	}
	return low;
};
var HANABI_BEAT_PULSE = {
	/** 每拍推近的比例与重拍额外推近的比例（强度 1 时）。 */
	zoom: .035,
	downbeatZoom: .045,
	/** 每拍左右交替摆的角度（度，跟 beatFxLive 的 getBeatFxRotationSign 换边）。 */
	kickDeg: 1.6
};
/**
* 一帧的推镜：k / d 是这个效果自己强度下的拍 / 重拍包络（0..2）。返回整个场景层的缩放与额外旋转（弧度）。
*/
var resolveHanabiBeatPulse = (k, d, rotationSign) => ({
	scale: 1 + HANABI_BEAT_PULSE.zoom * Math.max(0, k) + HANABI_BEAT_PULSE.downbeatZoom * Math.max(0, d),
	rotation: HANABI_BEAT_PULSE.kickDeg * Math.PI / 180 * Math.max(0, k) * rotationSign
});
/**
* 时钟的包络已经乘了「这个画面上第一个读节拍表的效果」的强度（beatFxLive 的 setBeatFxIntensities）；
* 花火有两个读节拍表的效果，推镜按自己的强度换算回来：除掉时钟的强度、乘上自己的。时钟强度为 0 时没有包络可用。
*/
var rescaleBeatEnvelope = (envelope, clockStrength, ownStrength) => clockStrength > .001 ? envelope / clockStrength * ownStrength : 0;
//#endregion
//#region src/components/visualizer/hanabi/collage/unitCollage.ts
/** 网点底纹的小格（白点，靠 tint 上色）。 */
var paintDotTile = (scale) => {
	const tile = 26;
	const canvas = document.createElement("canvas");
	canvas.width = Math.ceil(tile * scale);
	canvas.height = Math.ceil(tile * scale);
	const context = canvas.getContext("2d");
	context.setTransform(scale, 0, 0, scale, 0, 0);
	context.fillStyle = "#ffffff";
	context.beginPath();
	context.arc(tile / 4, tile / 4, 1.6, 0, Math.PI * 2);
	context.arc(78 / 4, 78 / 4, 1.6, 0, Math.PI * 2);
	context.fill();
	return canvas;
};
var createUnitCollage = (pixi, options) => {
	const { width, height, amount } = options;
	const unit = Math.min(width, height);
	const random = createRng(`${options.seed}:unit-collage`);
	const back = new pixi.Container();
	const front = new pixi.Container();
	const scale = Math.max(1, Math.min(2, options.resolution || 1));
	const dotTexture = new pixi.Texture({ source: new pixi.CanvasSource({
		resource: paintDotTile(scale),
		resolution: scale
	}) });
	const dots = new pixi.TilingSprite({
		texture: dotTexture,
		width: width * 1.2,
		height: height * 1.2
	});
	dots.position.set(-width * .1, -height * .1);
	dots.tint = options.paper;
	dots.alpha = .05 + .03 * Math.min(1, amount);
	back.addChild(dots);
	const thickness = Math.max(20, unit * .055);
	const rail = new pixi.TilingSprite({
		texture: options.cache.strip("film", CANDY[Math.floor(random() * CANDY.length)], thickness),
		width: height * 1.3,
		height: thickness
	});
	rail.anchor.set(.5);
	rail.rotation = -Math.PI / 2;
	rail.position.set(Math.max(thickness * .9, width * .022), height / 2);
	rail.alpha = .92;
	front.addChild(rail);
	const tile = rail.texture.width || 1;
	const drift = unit * .03;
	return {
		back,
		front,
		update: (time, rise) => {
			dots.tilePosition.y = rise * .35;
			rail.tilePosition.x = (-(rise + drift * (time - options.startTime)) % tile + tile) % tile;
		},
		destroy: () => {
			back.destroy({ children: true });
			front.destroy({ children: true });
			dotTexture.destroy(true);
		}
	};
};
//#endregion
//#region src/components/visualizer/hanabi/mg/ambient.ts
/** 各层的视差系数：远处 0.2–0.6，前景 1.2–1.5。 */
var AMBIENT_PARALLAX = {
	starsNear: .42,
	starsFar: .2,
	smoke: .3,
	distant: .55,
	embers: 1.25,
	bokeh: 1.45
};
/** 视差层里一个点的屏幕 y：y0 + rise × parallax + drift，在 [−margin, height + margin) 里循环（换位只发生在画面外）。 */
var parallaxY = (y0, rise, parallax, drift, height, margin) => wrap(y0 + rise * parallax + drift + margin, height + margin * 2) - margin;
var DISTANT_KINDS = [
	"kiku",
	"botan",
	"ring",
	"yanagi",
	"senrin",
	"kamuro",
	"strobe",
	"kiku",
	"botan"
];
var DISTANT_DURATION = 2.6;
var distantBurstAt = (seed, k, rate, startTime, width, span) => {
	const salt = hashString(seed) % 9973;
	const h = (i) => hash01$1(k * 17 + i, salt + .37);
	const at = startTime + (k + .1 + h(1) * .8) / rate;
	const kind = DISTANT_KINDS[Math.floor(h(2) * DISTANT_KINDS.length) % DISTANT_KINDS.length];
	const x = width * (.06 + h(3) * .88);
	return {
		at,
		x,
		y0: span * h(4),
		event: {
			x,
			y: 0,
			at,
			seed: `${seed}:distant:${k}`,
			scale: 1,
			squash: .35 + h(6) * .65,
			rotation: (h(7) - .5) * .8,
			spec: {
				kind,
				count: 26 + Math.floor(h(5) * 20),
				radius: .045 + h(8) * .045,
				duration: DISTANT_DURATION * (.75 + h(9) * .25),
				colors: [
					Math.floor(h(10) * 5),
					Math.floor(h(11) * 5),
					Math.floor(h(12) * 5)
				],
				trail: .3 + h(13) * .4,
				twinkle: h(14) * .6
			}
		}
	};
};
/** time 时可能在燃烧的远方小烟花序号范围 [first, last]。 */
var distantRange = (time, rate, startTime, endTime) => {
	if (rate <= 0) return [0, -1];
	const count = Math.max(0, Math.floor((endTime - startTime) * rate));
	return [Math.max(0, Math.floor((time - DISTANT_DURATION - startTime) * rate) - 1), Math.min(count - 1, Math.floor((time - startTime) * rate))];
};
var tintedSpark = (palette, i) => palette.sparks[i % Math.max(1, palette.sparks.length)] ?? 16777215;
/** 薄烟只用 glow 纹理中间这一块（边长比例）。 */
var SMOKE_CROP = .8;
var createAmbient = (options) => {
	const { pixi, textures, width, height, palette } = options;
	const unit = Math.min(width, height);
	const density = Math.max(0, Math.min(2, options.density));
	const rng = createRng(`${options.seed}:ambient`);
	const back = new pixi.Container({ isRenderGroup: true });
	const front = new pixi.Container({ isRenderGroup: true });
	const smokeLayer = new pixi.Container();
	const starLayer = new pixi.Container();
	const distantLayer = new pixi.Container();
	const distantFlashLayer = new pixi.Container();
	distantFlashLayer.blendMode = "add";
	back.addChild(smokeLayer, starLayer, distantLayer, distantFlashLayer);
	const emberLayer = new pixi.Container();
	const bokehLayer = new pixi.Container();
	front.addChild(bokehLayer, emberLayer);
	const margin = unit * .36;
	const span = height + margin * 2;
	const sprite = (texture, parent) => {
		const s = new pixi.Sprite(texture);
		s.anchor.set(.5);
		parent.addChild(s);
		return s;
	};
	const dots = (count, parent, make) => Array.from({ length: count }, (_, i) => {
		const spec = make(i);
		const s = sprite(spec.texture, parent);
		s.tint = spec.tint;
		return {
			...spec,
			sprite: s
		};
	});
	const starTint = mixColor$1(WHITE$1, palette.glow, .25);
	const stars = dots(Math.round(110 * density), starLayer, () => {
		const bright = rng() < .08;
		const depth = rng();
		return {
			texture: bright ? textures.star4 : textures.dot,
			tint: bright ? mixColor$1(WHITE$1, palette.glow, .4) : starTint,
			x: rng() * width,
			y0: rng() * span,
			size: unit * (bright ? .012 + rng() * .01 : .002 + rng() * .004),
			alpha: bright ? .7 : .2 + rng() * .55,
			parallax: AMBIENT_PARALLAX.starsFar + depth * (AMBIENT_PARALLAX.starsNear - AMBIENT_PARALLAX.starsFar),
			speed: 0,
			freq: .15 + rng() * .7,
			phase: rng() * TAU,
			sway: 0
		};
	});
	const glowFrame = textures.glow.frame;
	const smokeTexture = new pixi.Texture({
		source: textures.glow.source,
		frame: new pixi.Rectangle(glowFrame.x + glowFrame.width * .19999999999999996 / 2, glowFrame.y + glowFrame.height * .19999999999999996 / 2, glowFrame.width * SMOKE_CROP, glowFrame.height * SMOKE_CROP)
	});
	const smoke = dots(Math.round(5 * Math.min(1.5, density)), smokeLayer, (i) => ({
		texture: smokeTexture,
		tint: mixColor$1(tintedSpark(palette, i), 10133684, .6),
		x: width * (.1 + rng() * .8),
		y0: rng() * span,
		size: unit * (.6 + rng() * .5) * SMOKE_CROP,
		alpha: .035 + rng() * .035,
		parallax: AMBIENT_PARALLAX.smoke,
		speed: 0,
		freq: .03 + rng() * .04,
		phase: rng() * TAU,
		sway: unit * (.05 + rng() * .08)
	}));
	const embers = dots(Math.round(40 * density), emberLayer, (i) => ({
		texture: textures.glow,
		tint: mixColor$1(GOLD, tintedSpark(palette, i), .3),
		x: rng() * width,
		y0: rng() * span,
		size: unit * (.012 + rng() * .016),
		alpha: .55 + rng() * .45,
		parallax: AMBIENT_PARALLAX.embers + rng() * .1,
		speed: unit * (.05 + rng() * .12),
		freq: .4 + rng() * .9,
		phase: rng() * TAU,
		sway: unit * (.008 + rng() * .02)
	}));
	const bokeh = dots(Math.round(6 * density), bokehLayer, (i) => ({
		texture: textures.glow,
		tint: tintedSpark(palette, i + 2),
		x: rng() * width,
		y0: rng() * span,
		size: unit * (.08 + rng() * .1),
		alpha: .06 + rng() * .08,
		parallax: AMBIENT_PARALLAX.bokeh,
		speed: unit * (.01 + rng() * .02),
		freq: .1 + rng() * .2,
		phase: rng() * TAU,
		sway: unit * .02
	}));
	const distantPools = [distantLayer, distantFlashLayer].map((layer) => ({
		layer,
		sprites: [],
		used: 0,
		shown: 0
	}));
	const distantMax = Math.round(240 * Math.min(1.5, density));
	const distantPlans = /* @__PURE__ */ new Map();
	let distantUsed = 0;
	let offsetY = 0;
	const distantTexture = {
		glow: textures.glow,
		dot: textures.dot,
		star4: textures.star4,
		streak: textures.streak,
		flash: textures.glow
	};
	const emitDistant = (texture, x, y, w, h, rotation, alpha, tint) => {
		if (distantUsed >= distantMax) return false;
		const pool = distantPools[texture === "flash" ? 1 : 0];
		let s = pool.sprites[pool.used];
		if (!s) {
			s = sprite(textures.glow, pool.layer);
			pool.sprites.push(s);
		}
		pool.used += 1;
		s.texture = distantTexture[texture];
		s.visible = true;
		s.position.set(x, y + offsetY);
		s.rotation = rotation;
		s.width = w;
		s.height = h;
		s.alpha = Math.min(1, alpha) * .6;
		s.tint = tint;
		distantUsed += 1;
		return true;
	};
	const activeDistant = [];
	const place = (dot, x, y, size, alpha) => {
		const visible = alpha > .004 && y > -size && y < height + size;
		dot.sprite.visible = visible;
		if (!visible) return;
		dot.sprite.position.set(x, y);
		dot.sprite.width = size;
		dot.sprite.height = size;
		dot.sprite.alpha = alpha;
	};
	const update = (time, rise) => {
		for (const dot of stars) {
			const y = parallaxY(dot.y0, rise, dot.parallax, 0, height, margin);
			const twinkle = .55 + .45 * Math.sin(time * dot.freq * TAU + dot.phase);
			place(dot, dot.x, y, dot.size * (.85 + .3 * twinkle), dot.alpha * twinkle);
		}
		for (const dot of smoke) {
			const y = parallaxY(dot.y0, rise, dot.parallax, -time * unit * .01, height, margin);
			const x = dot.x + Math.sin(time * dot.freq * TAU + dot.phase) * dot.sway;
			place(dot, x, y, dot.size * (1 + .1 * Math.sin(time * .2 + dot.phase)), dot.alpha);
		}
		for (const dot of embers) {
			const y = parallaxY(dot.y0, rise, dot.parallax, -time * dot.speed, height, margin);
			const x = dot.x + Math.sin(time * dot.freq * TAU + dot.phase) * dot.sway;
			const flicker = hash01$1(Math.floor(time * 14 + dot.phase * 10), dot.phase) < .25 ? .35 : 1;
			const fade = .35 + .65 * clamp01$2(y / height);
			place(dot, x, y, dot.size * (.8 + .4 * flicker), dot.alpha * flicker * fade);
		}
		for (const dot of bokeh) {
			const y = parallaxY(dot.y0, rise, dot.parallax, -time * dot.speed, height, margin);
			const x = dot.x + Math.sin(time * dot.freq * TAU + dot.phase) * dot.sway;
			place(dot, x, y, dot.size, dot.alpha * (.8 + .2 * Math.sin(time * .5 + dot.phase)));
		}
		distantUsed = 0;
		if (options.distantBursts > 0 && distantMax > 0) {
			const [first, last] = distantRange(time, options.distantBursts, options.startTime, options.endTime);
			for (const key of distantPlans.keys()) if (key < first || key > last) distantPlans.delete(key);
			for (let k = first; k <= last; k += 1) {
				let entry = distantPlans.get(k);
				if (!entry) {
					const burst = distantBurstAt(options.seed, k, options.distantBursts, options.startTime, width, span);
					entry = {
						burst,
						plan: planBurst(burst.event, palette, {
							unit,
							amount: Math.min(1.5, density)
						})
					};
					distantPlans.set(k, entry);
				}
				if (time < entry.plan.at || time > entry.plan.end) continue;
				offsetY = parallaxY(entry.burst.y0, rise, AMBIENT_PARALLAX.distant, 0, height, margin);
				activeDistant.length = 0;
				activeDistant.push(entry.plan);
				drawBursts(activeDistant, time, distantMax - distantUsed, emitDistant);
			}
		}
		for (const pool of distantPools) {
			for (let i = pool.used; i < pool.shown; i += 1) pool.sprites[i].visible = false;
			pool.shown = pool.used;
			pool.used = 0;
		}
	};
	return {
		back,
		front,
		update,
		destroy: () => {
			distantPlans.clear();
			back.destroy({ children: true });
			front.destroy({ children: true });
			smokeTexture.destroy(false);
		}
	};
};
//#endregion
//#region src/components/visualizer/hanabi/mg/ornamentKit.ts
var createKit = (spec, ctx) => {
	const { pixi } = ctx;
	const view = new pixi.Container({ isRenderGroup: true });
	const rng = createRng(`${ctx.seed}:ornament:${spec.kind}:${spec.placement}`);
	const start = ctx.enterAt + spec.delay;
	const end = ctx.exitAt + Math.max(0, ctx.exitDuration);
	const b = ctx.bounds;
	const cx = b.x + b.width / 2;
	const cy = b.y + b.height / 2;
	const hw = Math.max(1, b.width / 2);
	const hh = Math.max(1, b.height / 2);
	const initial = ctx.anchorsAt(ctx.enterAt);
	const landed = initial.reduce((max, anchor) => Math.max(max, anchor.landedAt), ctx.enterAt);
	const settle = Math.min(ctx.exitAt - .001, landed + .05);
	const settled = settle > ctx.enterAt ? ctx.anchorsAt(settle) : initial;
	const glyphs = [];
	settled.forEach((anchor, index) => {
		if (anchor.blank) return;
		glyphs.push({
			index,
			char: anchor.char,
			x: anchor.x,
			y: anchor.y,
			size: anchor.size,
			sungAt: anchor.sungAt,
			sungEnd: anchor.sungEnd,
			landedAt: anchor.landedAt
		});
	});
	const sizes = glyphs.map((g) => g.size).sort((p, q) => p - q);
	const base = sizes.length > 0 ? sizes[Math.floor(sizes.length / 2)] : Math.max(12, Math.min(hw, hh) * .8, Math.min(ctx.width, ctx.height) * .06);
	const size = base * Math.max(.1, spec.scale);
	let vertical = false;
	if (glyphs.length > 1) {
		const xs = glyphs.map((g) => g.x);
		const ys = glyphs.map((g) => g.y);
		vertical = Math.max(...ys) - Math.min(...ys) > (Math.max(...xs) - Math.min(...xs)) * 1.3;
	}
	const sung = glyphs.map((g) => g.sungAt).sort((p, q) => p - q);
	const factor = Math.max(0, ctx.amount) * (.35 + .9 * clamp01$2(spec.density));
	const count = (baseCount, min = 1) => factor <= 0 ? 0 : Math.max(min, Math.round(baseCount * factor));
	const pick = (list, i, fallback) => list.length > 0 ? list[(i % list.length + list.length) % list.length] : fallback;
	const color = (i) => {
		const p = ctx.palette;
		switch (spec.color) {
			case "spark": return pick(p.sparks, i, p.accent);
			case "block": return pick(p.blocks, i, p.accent);
			case "paper": return p.paper;
			case "glow": return p.glow;
			default: return p.accent;
		}
	};
	const pad = base * .35;
	const sites = (mode, maxGlyphSites) => {
		const make = (x, y, w, h, angle, extra = {}) => ({
			x,
			y,
			w,
			h,
			angle,
			glyph: -1,
			start,
			hollow: false,
			...extra
		});
		switch (spec.placement) {
			case "behind": return [make(cx, cy, hw, hh, -Math.PI / 2)];
			case "around": return [make(cx, cy, hw + pad, hh + pad, -Math.PI / 2, { hollow: mode === "scatter" })];
			case "corners": return [
				[-1, -1],
				[1, -1],
				[1, 1],
				[-1, 1]
			].map(([sx, sy], k) => make(cx + sx * (hw + pad * .6), cy + sy * (hh + pad * .6), base * .6, base * .6, Math.atan2(sy, sx), { start: start + k * .07 }));
			case "line-start": return [vertical ? make(cx, cy - hh - pad, base * .7, base * .7, -Math.PI / 2) : make(cx - hw - pad, cy, base * .7, base * .7, Math.PI)];
			case "line-end": return [vertical ? make(cx, cy + hh + pad, base * .7, base * .7, Math.PI / 2) : make(cx + hw + pad, cy, base * .7, base * .7, 0)];
			case "screen": return [make(0, 0, ctx.width * .55, ctx.height * .55, -Math.PI / 2)];
			default: {
				if (glyphs.length === 0) return [make(cx, cy, hw, hh, -Math.PI / 2)];
				const limit = Math.max(1, Math.min(glyphs.length, maxGlyphSites));
				const chosen = [];
				for (let i = 0; i < limit; i += 1) chosen.push(glyphs[Math.floor((i + .5) * glyphs.length / limit)]);
				return chosen.map((g) => make(g.x, g.y, g.size * .55, g.size * .55, -Math.PI / 2, {
					glyph: g.index,
					start: Math.max(start, g.sungAt)
				}));
			}
		}
	};
	let cachedTime = NaN;
	let cached = settled;
	const anchors = (time) => {
		if (time !== cachedTime) {
			cachedTime = time;
			cached = ctx.anchorsAt(time);
		}
		return cached;
	};
	const pos = (site, list, out) => {
		const anchor = site.glyph >= 0 ? list[site.glyph] : void 0;
		if (anchor) {
			out.x = anchor.x;
			out.y = anchor.y;
			out.alpha = anchor.alpha;
			out.size = anchor.size;
		} else {
			out.x = site.x;
			out.y = site.y;
			out.alpha = 1;
			out.size = Math.max(site.w, site.h);
		}
		return out;
	};
	const exitSpan = Math.max(.05, ctx.exitDuration);
	const exit = (time, stagger = 0) => clamp01$2((time - ctx.exitAt - stagger) / Math.max(.05, exitSpan - stagger));
	const scatter = (site) => {
		if (!site.hollow) return [(rng() * 2 - 1) * site.w, (rng() * 2 - 1) * site.h];
		const ow = site.w + base * 1.3;
		const oh = site.h + base * 1;
		for (let tries = 0; tries < 12; tries += 1) {
			const x = (rng() * 2 - 1) * ow;
			const y = (rng() * 2 - 1) * oh;
			if (Math.abs(x) > site.w || Math.abs(y) > site.h) return [x, y];
		}
		const a = rng() * Math.PI * 2;
		return [Math.cos(a) * ow, Math.sin(a) * oh];
	};
	const lastSung = (time) => {
		let result = Number.NEGATIVE_INFINITY;
		for (const at of sung) {
			if (at > time) break;
			result = at;
		}
		return result;
	};
	const sprite = (texture, parent = view) => {
		const s = new pixi.Sprite(ctx.textures[texture]);
		s.anchor.set(.5);
		parent.addChild(s);
		return s;
	};
	const graphics = (parent = view, context) => {
		const g = context ? new pixi.Graphics(context) : new pixi.Graphics();
		parent.addChild(g);
		return g;
	};
	const contexts = [];
	const context = () => {
		const c = new pixi.GraphicsContext();
		contexts.push(c);
		return c;
	};
	view.on("destroyed", () => contexts.forEach((c) => c.destroy()));
	return {
		spec,
		ctx,
		pixi,
		view,
		rng,
		start,
		end,
		size,
		glyphs,
		vertical,
		cx,
		cy,
		hw,
		hh,
		count,
		color,
		sites,
		anchors,
		pos,
		exit,
		scatter,
		lastSung,
		sprite,
		graphics,
		context
	};
};
//#endregion
//#region src/components/visualizer/hanabi/mg/ornamentLines.ts
var newPos$2 = () => ({
	x: 0,
	y: 0,
	alpha: 1,
	size: 0
});
/** 按 placement 给出线的走向：around / behind / glyphs 从字组两侧往外，line-* 从一端往外，corners 从四角斜出，screen 横贯全屏。 */
var tracksFor = (kit, reach, across) => {
	const pad = kit.size * .35;
	const { cx, cy, hw, hh, vertical, start } = kit;
	const along = (sign) => vertical ? {
		x: cx,
		y: cy + sign * (hh + pad),
		dx: 0,
		dy: sign,
		length: reach,
		glyph: -1,
		start
	} : {
		x: cx + sign * (hw + pad),
		y: cy,
		dx: sign,
		dy: 0,
		length: reach,
		glyph: -1,
		start
	};
	switch (kit.spec.placement) {
		case "line-start": return [along(-1)];
		case "line-end": return [along(1)];
		case "corners": return [
			[-1, -1],
			[1, -1],
			[1, 1],
			[-1, 1]
		].map(([sx, sy], k) => ({
			x: cx + sx * (hw + pad * .5),
			y: cy + sy * (hh + pad * .5),
			dx: sx * Math.SQRT1_2,
			dy: sy * Math.SQRT1_2,
			length: reach * .6,
			glyph: -1,
			start: start + k * .06
		}));
		case "screen": {
			const w = kit.ctx.width * .55;
			const h = kit.ctx.height * .55;
			return vertical ? [{
				x: cx - hw - pad * 2,
				y: -h,
				dx: 0,
				dy: 1,
				length: h * 2,
				glyph: -1,
				start
			}, {
				x: cx + hw + pad * 2,
				y: h,
				dx: 0,
				dy: -1,
				length: h * 2,
				glyph: -1,
				start: start + .1
			}] : [{
				x: -w,
				y: cy - hh - pad * 2,
				dx: 1,
				dy: 0,
				length: w * 2,
				glyph: -1,
				start
			}, {
				x: w,
				y: cy + hh + pad * 2,
				dx: -1,
				dy: 0,
				length: w * 2,
				glyph: -1,
				start: start + .1
			}];
		}
		default:
			if (across) return vertical ? [{
				x: cx + hw + pad,
				y: cy - hh - reach * .5,
				dx: 0,
				dy: 1,
				length: hh * 2 + reach,
				glyph: -1,
				start
			}] : [{
				x: cx - hw - reach * .5,
				y: cy + hh + pad,
				dx: 1,
				dy: 0,
				length: hw * 2 + reach,
				glyph: -1,
				start
			}];
			return [along(-1), along(1)];
	}
};
/** 画出 track 上 [from, to]（0..1）这一段，offset(s) 给出沿法线的偏移。 */
var strokeTrack = (g, track, from, to, steps, offset, ox = 0, oy = 0) => {
	if (to - from <= 1e-4) return false;
	const nx = -track.dy;
	const ny = track.dx;
	for (let i = 0; i <= steps; i += 1) {
		const s = lerp(from, to, i / steps);
		const d = s * track.length;
		const o = offset(s);
		const x = track.x + ox + track.dx * d + nx * o;
		const y = track.y + oy + track.dy * d + ny * o;
		if (i === 0) g.moveTo(x, y);
		else g.lineTo(x, y);
	}
	return true;
};
var zigzagOrnament = (kit) => {
	const tracks = tracksFor(kit, kit.size * (2.6 + kit.rng() * 1.4), false);
	const g = kit.graphics();
	g.tint = kit.color(0);
	const echo = kit.graphics();
	echo.tint = kit.color(1);
	const amp = kit.size * .18;
	const width = Math.max(1.5, kit.size * .06);
	return (time) => {
		g.clear();
		echo.clear();
		const x = kit.exit(time);
		let any = false;
		const flip = Math.floor(time * 6) % 2 === 0 ? 0 : .5;
		const pump = 1 + .3 * (Math.floor(time * 3) % 3 === 0 ? 1 : 0);
		for (const track of tracks) {
			const local = time - track.start;
			if (local < 0 || x >= 1) continue;
			const teeth = Math.max(3, Math.round(track.length / (kit.size * .34)));
			const to = easeOutCubic$2(local / .5);
			const from = easeInCubic$1(x);
			const steps = teeth * 2;
			const zig = (s) => {
				return (Math.round((s * teeth + flip) * 2) % 2 === 0 ? 1 : -1) * amp * pump * Math.min(1, s * 6);
			};
			any = strokeTrack(g, track, from, to, steps, zig) || any;
			strokeTrack(echo, track, from, to * .8, steps, (s) => zig(s) * .6, -track.dy * amp * 1.8, track.dx * amp * 1.8);
		}
		if (any) {
			g.stroke({
				width,
				color: 16777215,
				join: "miter",
				cap: "square"
			});
			echo.stroke({
				width: width * .5,
				color: 16777215,
				join: "miter"
			});
		}
		g.visible = any;
		echo.visible = any;
		g.alpha = 1 - x;
		echo.alpha = .6 * (1 - x);
	};
};
var waveOrnament = (kit) => {
	const tracks = tracksFor(kit, kit.size * 4, true);
	const layers = Math.min(3, Math.max(2, kit.count(2.4, 2)));
	const waves = Array.from({ length: layers }, (_, j) => {
		const g = kit.graphics();
		g.tint = kit.color(j);
		return {
			g,
			phase: j * 1.9,
			amp: kit.size * (.22 - j * .05),
			speed: .6 + j * .25,
			width: Math.max(1.2, kit.size * (.06 - j * .015))
		};
	});
	const wavelength = kit.size * 1.6;
	return (time) => {
		const x = kit.exit(time);
		const bump = 1 + .6 * Math.exp(-(time - kit.lastSung(time)) / .25);
		waves.forEach((w, j) => {
			w.g.clear();
			let any = false;
			for (const track of tracks) {
				const local = time - track.start - j * .08;
				if (local < 0 || x >= 1) continue;
				const to = easeOutCubic$2(local / .7);
				const from = easeInCubic$1(x);
				const steps = Math.min(140, Math.max(16, Math.round(track.length / (kit.size * .12))));
				const cycles = track.length / wavelength;
				any = strokeTrack(w.g, track, from, to, steps, (s) => Math.sin((s * cycles - time * w.speed) * TAU + w.phase) * w.amp * bump * Math.sin(Math.PI * s)) || any;
			}
			if (any) w.g.stroke({
				width: w.width,
				color: 16777215,
				cap: "round",
				join: "round"
			});
			w.g.visible = any;
			w.g.alpha = (1 - x) * (j === 0 ? 1 : .65);
		});
	};
};
var underlineOrnament = (kit) => {
	const placement = kit.spec.placement;
	const thick = (size) => Math.max(2, size * .09 * kit.spec.scale);
	const vertical = kit.vertical;
	/** 一根条：left..right 是沿文字方向的两端（0..1 的比例），画在 (x, y) 起、长 length 的线上。 */
	const bar = (sprite, x, y, length, from, to, height, alpha) => {
		const visible = to - from > .002 && alpha > .01;
		sprite.visible = visible;
		if (!visible) return;
		const mid = (from + to) / 2 * length;
		const len = (to - from) * length;
		if (vertical) {
			sprite.position.set(x, y + mid);
			sprite.width = height;
			sprite.height = len;
		} else {
			sprite.position.set(x + mid, y);
			sprite.width = len;
			sprite.height = height;
		}
		sprite.alpha = alpha;
	};
	if (placement === "glyphs" || placement === "corners" || kit.glyphs.length === 0) {
		const items = kit.glyphs.map((glyph, i) => {
			const main = kit.sprite("square");
			const echo = kit.sprite("square");
			main.tint = kit.color(i);
			echo.tint = kit.color(i + 1);
			return {
				glyph,
				main,
				echo
			};
		});
		return (time) => {
			const anchors = kit.anchors(time);
			const x = kit.exit(time);
			for (const it of items) {
				const anchor = anchors[it.glyph.index];
				const size = anchor?.size ?? it.glyph.size;
				const gx = anchor?.x ?? it.glyph.x;
				const gy = anchor?.y ?? it.glyph.y;
				const alpha = (anchor?.alpha ?? 1) * (1 - x);
				const local = time - it.glyph.sungAt;
				const retract = easeInCubic$1((time - it.glyph.sungEnd - .1) / .25);
				const grow = easeOutExpo$2(local / .18);
				const length = size * 1.04;
				const ox = vertical ? gx + size * .6 : gx - length / 2;
				const oy = vertical ? gy - length / 2 : gy + size * .6;
				bar(it.main, ox, oy, length, retract, local < 0 ? 0 : grow, thick(size), alpha);
				const growEcho = easeOutExpo$2((local - .06) / .2);
				const retractEcho = easeInCubic$1((time - it.glyph.sungEnd - .16) / .25);
				bar(it.echo, ox + (vertical ? thick(size) * 1.6 : 0), oy + (vertical ? 0 : thick(size) * 1.6), length, retractEcho, local < .06 ? 0 : growEcho, thick(size) * .35, alpha * .9);
			}
		};
	}
	const order = [...kit.glyphs].sort((a, b) => a.sungAt - b.sungAt);
	const first = order[0];
	const last = order[order.length - 1];
	const pad = kit.size * .3;
	const lineStart = placement === "line-start";
	const lineEnd = placement === "line-end";
	const main = kit.sprite("square");
	const echo = kit.sprite("square");
	main.tint = kit.color(0);
	echo.tint = kit.color(1);
	const length = vertical ? kit.hh * 2 : kit.hw * 2;
	const short = kit.size * 1.2;
	return (time) => {
		const x = kit.exit(time);
		let progress = 0;
		for (const glyph of order) if (time >= glyph.sungAt) progress += clamp01$2((time - glyph.sungAt) / Math.max(.08, glyph.sungEnd - glyph.sungAt));
		const k = easeOutCubic$2(progress / order.length);
		const retract = easeInCubic$1((time - last.sungEnd - .15) / .35);
		const pulse = 1 + .5 * Math.exp(-(time - kit.lastSung(time)) / .15);
		const height = thick(kit.size / kit.spec.scale) * (lineStart || lineEnd ? pulse : 1.2);
		const alpha = (1 - x) * (time >= first.sungAt ? 1 : 0);
		if (lineStart || lineEnd) {
			const bx = vertical ? kit.cx - short / 2 : lineStart ? kit.cx - kit.hw - pad - short : kit.cx + kit.hw + pad;
			const by = vertical ? lineStart ? kit.cy - kit.hh - pad - short : kit.cy + kit.hh + pad : kit.cy - short / 2;
			const grow = easeOutBack$2((time - first.sungAt) / .3, 2);
			bar(main, vertical ? kit.cx : bx, vertical ? by : kit.cy, short, retract, grow, height, alpha);
			echo.visible = false;
			return;
		}
		const bx = vertical ? kit.cx + kit.hw + pad : kit.cx - kit.hw;
		const by = vertical ? kit.cy - kit.hh : kit.cy + kit.hh + pad;
		bar(main, bx, by, length, retract, k, height, alpha);
		bar(echo, bx + (vertical ? height * 1.6 : 0), by + (vertical ? 0 : height * 1.6), length, retract, Math.max(0, k - .04), height * .35, alpha * .9);
	};
};
var dotsLineOrnament = (kit) => {
	const placement = kit.spec.placement;
	const vertical = kit.vertical;
	const spacing = kit.size * .3;
	const dots = [];
	const litOf = (along) => {
		let best = Number.POSITIVE_INFINITY;
		let at = kit.start + .6;
		for (const glyph of kit.glyphs) {
			const d = Math.abs((vertical ? glyph.y : glyph.x) - along);
			if (d < best) {
				best = d;
				at = glyph.sungAt;
			}
		}
		return at;
	};
	const push = (x, y, order, litAt, size, glyph = null) => {
		const sprite = kit.sprite("dot");
		sprite.tint = kit.color(dots.length);
		dots.push({
			sprite,
			x,
			y,
			glyph,
			order,
			litAt,
			size
		});
	};
	const pad = kit.size * .45;
	const lineAlong = (fromX, fromY, dx, dy, length, fade) => {
		const n = Math.max(3, Math.min(kit.count(48, 8), Math.round(length / spacing)));
		for (let i = 0; i < n; i += 1) {
			const s = n === 1 ? 0 : i / (n - 1);
			const x = fromX + dx * s * length;
			const y = fromY + dy * s * length;
			push(x, y, s, litOf(vertical ? y : x), kit.size * (fade ? .14 * (1 - s * .7) : .12));
		}
	};
	if (placement === "glyphs") kit.glyphs.forEach((glyph, i) => push(vertical ? glyph.size * .62 : 0, vertical ? 0 : glyph.size * .62, i / Math.max(1, kit.glyphs.length - 1), glyph.sungAt, kit.size * .16, glyph));
	else if (placement === "line-start" || placement === "line-end") {
		const sign = placement === "line-start" ? -1 : 1;
		const length = kit.size * 3;
		if (vertical) lineAlong(kit.cx, kit.cy + sign * (kit.hh + pad), 0, sign, length, true);
		else lineAlong(kit.cx + sign * (kit.hw + pad), kit.cy, sign, 0, length, true);
	} else if (placement === "screen") {
		const w = kit.ctx.width * .5;
		if (vertical) lineAlong(kit.cx + kit.hw + pad * 2, -kit.ctx.height * .5, 0, 1, kit.ctx.height, false);
		else lineAlong(-w, kit.cy + kit.hh + pad * 1.8, 1, 0, w * 2, false);
	} else if (placement === "corners") {
		const arm = kit.size * 1.5;
		for (const [sx, sy] of [
			[-1, -1],
			[1, -1],
			[1, 1],
			[-1, 1]
		]) {
			const x0 = kit.cx + sx * (kit.hw + pad);
			const y0 = kit.cy + sy * (kit.hh + pad);
			lineAlong(x0, y0, -sx, 0, arm, true);
			lineAlong(x0, y0, 0, -sy, arm * .7, true);
		}
	} else {
		if (vertical) lineAlong(kit.cx + kit.hw + pad, kit.cy - kit.hh, 0, 1, kit.hh * 2, false);
		else lineAlong(kit.cx - kit.hw, kit.cy + kit.hh + pad, 1, 0, kit.hw * 2, false);
		if (placement === "around") {
			if (vertical) lineAlong(kit.cx - kit.hw - pad, kit.cy + kit.hh, 0, -1, kit.hh * 2, false);
			else lineAlong(kit.cx + kit.hw, kit.cy - kit.hh - pad, -1, 0, kit.hw * 2, false);
		}
	}
	const p = newPos$2();
	return (time) => {
		const anchors = kit.anchors(time);
		const x = kit.exit(time);
		const runner = fract((time - kit.start) / 2.4);
		for (const d of dots) {
			const appear = time - kit.start - d.order * .5;
			const off = x * 1.4 - d.order * .4 >= .5;
			if (appear < 0 || off) {
				d.sprite.visible = false;
				continue;
			}
			let px = d.x;
			let py = d.y;
			let alpha = 1;
			if (d.glyph) {
				const anchor = anchors[d.glyph.index];
				px += anchor?.x ?? d.glyph.x;
				py += anchor?.y ?? d.glyph.y;
				alpha = anchor?.alpha ?? 1;
			}
			const lit = time >= d.litAt;
			const pop = lit ? 1 + .8 * Math.exp(-(time - d.litAt) / .12) : 1;
			const run = Math.max(0, 1 - Math.abs(runner - d.order) * 12);
			const size = d.size * (lit ? 1 : .6) * pop * easeOutBack$2(appear / .2, 2.5) * (1 + run * .6);
			d.sprite.visible = size > .3;
			d.sprite.position.set(px, py);
			d.sprite.width = size;
			d.sprite.height = size;
			d.sprite.alpha = alpha * (lit ? 1 : .35 + run * .5) * p.alpha;
		}
	};
};
//#endregion
//#region src/components/visualizer/hanabi/mg/ornamentParticles.ts
var newPos$1 = () => ({
	x: 0,
	y: 0,
	alpha: 1,
	size: 0
});
/** 字被唱到的触发时刻列表；没有字（间奏）时按入场到退场均匀排。 */
var triggers = (kit, count) => {
	if (kit.glyphs.length > 0) {
		const limit = Math.max(1, Math.min(kit.glyphs.length, count));
		return Array.from({ length: limit }, (_, i) => {
			const g = kit.glyphs[Math.floor((i + .5) * kit.glyphs.length / limit)];
			return {
				at: Math.max(kit.start, g.sungAt),
				glyph: g
			};
		});
	}
	const span = Math.max(.5, kit.ctx.exitAt - kit.start);
	return Array.from({ length: count }, (_, i) => ({
		at: kit.start + span * i / count,
		glyph: null
	}));
};
var sparkleOrnament = (kit) => {
	const onGlyph = kit.spec.placement === "glyphs";
	const sites = kit.sites("scatter", 1);
	const items = triggers(kit, kit.count(14, 3)).map((trigger, i) => {
		const main = kit.sprite("star4");
		const satA = kit.sprite("star4");
		const satB = kit.sprite("dot");
		[
			main,
			satA,
			satB
		].forEach((s, k) => {
			s.tint = kit.color(i + k);
		});
		const side = kit.rng() < .5 ? -1 : 1;
		const site = sites[i % sites.length];
		const [sx, sy] = kit.scatter(site);
		return {
			main,
			satA,
			satB,
			trigger,
			site,
			side,
			ox: onGlyph ? side * .48 : sx,
			oy: onGlyph ? -.45 - kit.rng() * .1 : sy,
			size: kit.size * (.55 + kit.rng() * .35),
			spin: (kit.rng() - .5) * 1.2
		};
	});
	const p = newPos$1();
	return (time) => {
		const anchors = kit.anchors(time);
		items.forEach((it, i) => {
			const local = time - it.trigger.at;
			const x = kit.exit(time, i % 6 * .03);
			if (local < 0 || x >= 1) {
				it.main.visible = false;
				it.satA.visible = false;
				it.satB.visible = false;
				return;
			}
			let cx;
			let cy;
			let alpha = 1;
			if (onGlyph && it.trigger.glyph) {
				const anchor = anchors[it.trigger.glyph.index];
				const size = anchor?.size ?? it.trigger.glyph.size;
				cx = (anchor?.x ?? it.trigger.glyph.x) + it.ox * size;
				cy = (anchor?.y ?? it.trigger.glyph.y) + it.oy * size;
				alpha = anchor?.alpha ?? 1;
			} else {
				kit.pos(it.site, anchors, p);
				cx = p.x + it.ox;
				cy = p.y + it.oy;
			}
			const pop = spring(local, 3.2, 8);
			const settle = clamp01$2((local - .45) / .35);
			const idle = .32 + .1 * Math.sin(time * 5 + i * 1.7);
			const scale = lerp(1.25 * pop, idle, easeOutCubic$2(settle)) * (1 - easeInCubic$1(x));
			const s = it.size * Math.max(0, scale);
			it.main.visible = s > .5;
			it.main.position.set(cx, cy);
			it.main.width = s;
			it.main.height = s;
			it.main.rotation = -Math.PI / 4 * (1 - easeOutCubic$2(local / .3)) + it.spin * local + x * 3;
			it.main.alpha = alpha * (1 - x);
			const sat = (sprite, delay, dx, dy, sizeK) => {
				const l = local - delay;
				const k = clamp01$2(l / .5);
				sprite.visible = l >= 0 && k < 1;
				if (!sprite.visible) return;
				const ss = it.size * sizeK * Math.sin(Math.PI * k);
				sprite.position.set(cx + dx * it.size, cy + dy * it.size);
				sprite.width = ss;
				sprite.height = ss;
				sprite.alpha = alpha;
			};
			sat(it.satA, .08, it.side * .55, .35, .45);
			sat(it.satB, .15, -it.side * .4, -.5, .16);
		});
	};
};
var crossOrnament = (kit) => {
	const shape = kit.context();
	shape.rect(-5, -1.4, 10, 2.8).rect(-1.4, -5, 2.8, 10).fill({ color: 16777215 });
	const oneShot = kit.spec.placement === "glyphs";
	const sites = kit.sites("scatter", 8);
	const n = oneShot ? sites.length * 2 : kit.count(12, 4);
	const items = Array.from({ length: n }, (_, i) => {
		const site = sites[i % sites.length];
		const [ox, oy] = oneShot ? [(kit.rng() - .5) * site.w * 3, -site.h * (.9 + kit.rng() * .6)] : kit.scatter(site);
		const g = kit.graphics(kit.view, shape);
		g.tint = kit.color(i);
		return {
			g,
			site,
			ox,
			oy,
			size: kit.size * (.18 + kit.rng() * .22) / 10,
			delay: oneShot ? i >= sites.length ? .08 : 0 : i * .06,
			offset: kit.rng(),
			rise: kit.size * (.1 + kit.rng() * .2)
		};
	});
	const p = newPos$1();
	return (time) => {
		const anchors = kit.anchors(time);
		items.forEach((it, i) => {
			const local = time - it.site.start - it.delay;
			const x = kit.exit(time, i % 8 * .03);
			if (local < 0 || x >= 1 || oneShot && local > 1.4) {
				it.g.visible = false;
				return;
			}
			kit.pos(it.site, anchors, p);
			let scale = easeOutBack$2(local / .3, 3) * (1 - easeInCubic$1(x));
			let alpha = p.alpha * (1 - x);
			if (oneShot) {
				const k = clamp01$2((local - .6) / .8);
				scale *= 1 - k;
				alpha *= 1 - k;
			}
			it.g.visible = scale > .01;
			it.g.position.set(p.x + it.ox, p.y + it.oy - it.rise * Math.sin(time * .8 + it.offset * TAU));
			it.g.scale.set(Math.max(.001, it.size * scale));
			it.g.rotation = beatSteps(local / 1.2 + it.offset) * (Math.PI / 2) + x * 4;
			it.g.alpha = alpha;
		});
	};
};
var fallerLayout = (kit, site) => {
	return {
		top: -site.h - kit.size * 2,
		bottom: site.h + kit.size * 1.5
	};
};
var confettiOrnament = (kit) => {
	const sites = kit.sites("scatter", 6);
	const n = kit.count(26, 8);
	const pieces = Array.from({ length: n }, (_, i) => {
		const site = sites[i % sites.length];
		const sprite = kit.sprite(i % 3 === 2 ? "triangle" : "square");
		sprite.tint = kit.color(i);
		const angle = -Math.PI / 2 + (kit.rng() - .5) * 2.4;
		const speed = kit.size * (3 + kit.rng() * 4);
		return {
			sprite,
			site,
			x0: (kit.rng() * 2 - 1) * (site.w + kit.size),
			period: 3 + kit.rng() * 2.5,
			offset: kit.rng(),
			sway: kit.size * (.2 + kit.rng() * .35),
			swayFreq: .4 + kit.rng() * .5,
			flip: 3 + kit.rng() * 6,
			spin: (kit.rng() - .5) * 6,
			size: kit.size * (.2 + kit.rng() * .14),
			aspect: i % 3 === 2 ? 1 : .5 + kit.rng() * .3,
			delay: i % 5 * .02,
			vx: Math.cos(angle) * speed,
			vy: Math.sin(angle) * speed
		};
	});
	const p = newPos$1();
	const burstLife = 2.2;
	return (time) => {
		const anchors = kit.anchors(time);
		const x = kit.exit(time);
		for (const it of pieces) {
			const local = time - it.site.start - it.delay;
			if (local < 0 || x >= 1) {
				it.sprite.visible = false;
				continue;
			}
			kit.pos(it.site, anchors, p);
			const { top, bottom } = fallerLayout(kit, it.site);
			let ox;
			let oy;
			let alpha = 1;
			if (local < burstLife) {
				const drag = 2.6;
				const fall = kit.size * 1.6;
				const e = Math.exp(-2.6 * local);
				const f = (1 - e) / drag;
				ox = it.vx * f + Math.sin(local * it.swayFreq * TAU) * it.sway * (1 - e);
				oy = it.vy * f + fall * (local - f);
				alpha = 1 - clamp01$2((local - burstLife + .4) / .4);
			} else {
				const cycle = fract((local - burstLife) / it.period + it.offset);
				ox = it.x0 + Math.sin(local * it.swayFreq * TAU) * it.sway;
				oy = lerp(top, bottom, cycle);
				alpha = clamp01$2(cycle / .1) * clamp01$2((1 - cycle) / .15);
			}
			oy += kit.size * 3 * x * x;
			const flip = Math.cos(local * it.flip);
			it.sprite.visible = alpha > .01;
			it.sprite.position.set(p.x + ox, p.y + oy);
			it.sprite.width = it.size * Math.max(.08, Math.abs(flip));
			it.sprite.height = it.size * it.aspect;
			it.sprite.rotation = local * it.spin;
			it.sprite.alpha = alpha * (1 - x) * p.alpha * (.75 + .25 * Math.abs(flip));
		}
	};
};
var petalsOrnament = (kit) => {
	const sites = kit.sites("scatter", 4);
	const n = kit.count(16, 5);
	const petals = Array.from({ length: n }, (_, i) => {
		const site = sites[i % sites.length];
		const sprite = kit.sprite("petal");
		sprite.tint = kit.color(i);
		return {
			sprite,
			site,
			x0: (kit.rng() * 2 - 1) * (site.w + kit.size * 1.5),
			period: 4.5 + kit.rng() * 3,
			offset: kit.rng(),
			sway: kit.size * (.3 + kit.rng() * .4),
			swayFreq: .25 + kit.rng() * .3,
			flip: 1.5 + kit.rng() * 2.5,
			spin: (kit.rng() - .5) * 2,
			size: kit.size * (.22 + kit.rng() * .16),
			aspect: 1.35,
			delay: i * .05,
			vx: 0,
			vy: 0
		};
	});
	const p = newPos$1();
	return (time) => {
		const anchors = kit.anchors(time);
		const x = kit.exit(time);
		for (const it of petals) {
			const local = time - it.site.start - it.delay;
			if (local < 0 || x >= 1) {
				it.sprite.visible = false;
				continue;
			}
			kit.pos(it.site, anchors, p);
			const { top, bottom } = fallerLayout(kit, it.site);
			const cycle = fract(local / it.period + it.offset);
			const span = it.site.w + kit.size * 2;
			const ox = wrap(it.x0 + span + cycle * kit.size * 2.5 + span, span * 2) - span + Math.sin(local * it.swayFreq * TAU) * it.sway + kit.size * 6 * x * x;
			const oy = lerp(top, bottom, cycle);
			const flip = Math.cos(local * it.flip);
			const alpha = clamp01$2(cycle / .1) * clamp01$2((1 - cycle) / .15) * clamp01$2(local / .3);
			const pop = easeOutBack$2(local / .35, 2);
			it.sprite.visible = alpha > .01;
			it.sprite.position.set(p.x + ox, p.y + oy);
			it.sprite.width = it.size * Math.max(.1, Math.abs(flip)) * pop;
			it.sprite.height = it.size * it.aspect * pop;
			it.sprite.rotation = .6 + Math.sin(local * .9 + it.offset * TAU) * .7 + local * it.spin * .2;
			it.sprite.alpha = alpha * (1 - x) * p.alpha * .9;
		}
	};
};
var shardsOrnament = (kit) => {
	const oneShot = kit.spec.placement === "glyphs";
	const big = kit.spec.placement === "behind" || kit.spec.placement === "around" || kit.spec.placement === "screen";
	const sites = kit.sites("single", 8);
	const per = oneShot ? 4 : Math.max(3, Math.round(kit.count(18, 5) / sites.length));
	const shards = sites.flatMap((site, si) => Array.from({ length: per }, (_, i) => {
		const angle = TAU * (i + kit.rng() * .8) / per + si;
		const cos = Math.cos(angle);
		const sin = Math.sin(angle);
		const edge = big ? 1 / Math.sqrt((cos / (site.w + kit.size * .2)) ** 2 + (sin / (site.h + kit.size * .2)) ** 2) : site.w * .8;
		const sprite = kit.sprite("triangle");
		sprite.tint = kit.color(si + i);
		return {
			sprite,
			site,
			cos,
			sin,
			edge,
			reach: kit.size * (oneShot ? .6 + kit.rng() * .6 : .8 + kit.rng() * 1.6),
			size: kit.size * (oneShot ? .14 + kit.rng() * .1 : .18 + kit.rng() * .22),
			rot: kit.rng() * TAU,
			spin: (kit.rng() - .5) * 10,
			stretch: 1.3 + kit.rng() * .8
		};
	}));
	const p = newPos$1();
	return (time) => {
		const anchors = kit.anchors(time);
		const x = kit.exit(time);
		for (const s of shards) {
			const local = time - s.site.start;
			if (local < 0 || x >= 1 || oneShot && local > 1.1) {
				s.sprite.visible = false;
				continue;
			}
			kit.pos(s.site, anchors, p);
			const out = s.reach * (1 - Math.exp(-5 * local)) + kit.size * .08 * local + kit.size * 4 * easeInCubic$1(x);
			const r = s.edge + out;
			let scale = easeOutBack$2(local / .2, 2) * lerp(1, .7, clamp01$2(local / 3)) * (1 - x);
			let alpha = p.alpha * (1 - x);
			if (oneShot) {
				const k = clamp01$2((local - .4) / .7);
				scale *= 1 - k;
				alpha *= 1 - k;
			}
			s.sprite.visible = scale > .01;
			s.sprite.position.set(p.x + s.cos * r, p.y + s.sin * r);
			s.sprite.width = s.size * scale;
			s.sprite.height = s.size * scale * s.stretch;
			s.sprite.rotation = s.rot + s.spin * (1 - Math.exp(-2 * local)) + .2 * local;
			s.sprite.alpha = alpha;
		}
	};
};
var streaksOrnament = (kit) => {
	const sites = kit.sites("scatter", 6);
	const n = kit.count(kit.spec.placement === "screen" ? 30 : 20, 6);
	const lines = Array.from({ length: n }, (_, i) => {
		const site = sites[i % sites.length];
		const [ox] = kit.scatter(site);
		const sprite = kit.sprite("streak");
		sprite.rotation = Math.PI;
		sprite.tint = kit.color(i);
		return {
			sprite,
			site,
			ox,
			y0: kit.rng(),
			length: kit.size * (1.4 + kit.rng() * 2.6),
			thick: Math.max(1, kit.size * (.025 + kit.rng() * .05)),
			speed: kit.size * (5 + kit.rng() * 7),
			delay: kit.rng() * .3,
			salt: i * 13 + 1
		};
	});
	const p = newPos$1();
	return (time) => {
		const anchors = kit.anchors(time);
		const x = kit.exit(time);
		for (const l of lines) {
			const local = time - l.site.start - l.delay;
			if (local < 0 || x >= 1) {
				l.sprite.visible = false;
				continue;
			}
			kit.pos(l.site, anchors, p);
			const top = -l.site.h - kit.size * 2 - l.length;
			const span = l.site.h * 2 + kit.size * 4 + l.length * 2;
			const travel = l.speed * (local + 2 * x * x);
			const y = top + wrap(l.y0 * span + travel, span);
			const cycle = (y - top) / span;
			const window = clamp01$2(cycle / .15) * clamp01$2((1 - cycle) / .15);
			const flicker = hash01$1(Math.floor(time * 15), l.salt) < .2 ? .3 : 1;
			l.sprite.visible = window > .01;
			l.sprite.position.set(p.x + l.ox, p.y + y);
			l.sprite.width = l.thick;
			l.sprite.height = l.length * (1 + x);
			l.sprite.alpha = window * flicker * clamp01$2(local / .25) * (1 - x) * p.alpha * .85;
		}
	};
};
var chevronsOrnament = (kit) => {
	const shape = kit.context();
	shape.moveTo(-5, 3).lineTo(0, -2).lineTo(5, 3).stroke({
		width: 2.4,
		color: 16777215,
		cap: "square",
		join: "miter"
	});
	const placement = kit.spec.placement;
	let columns;
	const sites = kit.sites("single", 6);
	if (placement === "around") {
		const site = sites[0];
		columns = [-1, 1].map((side) => ({
			site,
			dx: side * (site.w + kit.size * .8),
			scale: 1,
			alpha: 1
		}));
	} else if (placement === "screen") {
		const site = sites[0];
		columns = [
			-.4,
			-.2,
			.2,
			.4
		].map((k) => ({
			site,
			dx: k * kit.ctx.width,
			scale: 1.2,
			alpha: .7
		}));
	} else if (placement === "behind") columns = [{
		site: sites[0],
		dx: 0,
		scale: 2.2,
		alpha: .35
	}];
	else columns = sites.map((site) => ({
		site,
		dx: 0,
		scale: placement === "glyphs" ? .6 : 1,
		alpha: 1
	}));
	const perColumn = Math.max(2, Math.min(6, kit.count(4, 2)));
	const oneShot = placement === "glyphs";
	const spacing = kit.size * .42;
	const items = columns.flatMap((col, ci) => Array.from({ length: perColumn }, (_, j) => {
		const g = kit.graphics(kit.view, shape);
		g.tint = kit.color(ci + j);
		return {
			g,
			col,
			j
		};
	}));
	const p = newPos$1();
	return (time) => {
		const anchors = kit.anchors(time);
		const x = kit.exit(time);
		for (const it of items) {
			const { col, j } = it;
			const local = time - col.site.start - j * .05;
			if (local < 0 || x >= 1 || oneShot && local > 1.6) {
				it.g.visible = false;
				continue;
			}
			kit.pos(col.site, anchors, p);
			const s = spacing * col.scale;
			const total = perColumn * s;
			const travel = beatSteps(local * 3.2, .4) * s * .5 + x * x * s * 6;
			const y = wrap(j * s - travel, total);
			const k = y / total;
			const fade = Math.sin(Math.PI * clamp01$2(k));
			const pop = easeOutBack$2(local / .3, 2.4);
			const baseY = oneShot ? p.y - p.size * .8 - total * .5 : p.y - total / 2;
			it.g.visible = true;
			it.g.position.set(p.x + col.dx, baseY + y);
			it.g.scale.set(Math.max(.001, kit.size * .06 * col.scale * pop));
			let alpha = fade * col.alpha * (1 - x) * p.alpha;
			if (oneShot) alpha *= 1 - clamp01$2((local - 1) / .6);
			it.g.alpha = alpha;
		}
	};
};
/** 方框周长参数化：u ∈ [0, 1) → 边上的点（从左上角顺时针）。 */
var aroundBox = (u, halfW, halfH) => {
	const perimeter = 4 * (halfW + halfH);
	let d = fract(u) * perimeter;
	if (d < 2 * halfW) return [-halfW + d, -halfH];
	d -= 2 * halfW;
	if (d < 2 * halfH) return [halfW, -halfH + d];
	d -= 2 * halfH;
	if (d < 2 * halfW) return [halfW - d, halfH];
	d -= 2 * halfW;
	return [-halfW, halfH - d];
};
var glintsOrnament = (kit) => {
	const onGlyph = kit.spec.placement === "glyphs" || kit.glyphs.length === 0;
	const run = .55;
	if (onGlyph) {
		const items = triggers(kit, kit.count(16, 4)).map((trigger, i) => {
			const head = kit.sprite("glow");
			const tail = kit.sprite("dot");
			const spark = kit.sprite("star4");
			[
				head,
				tail,
				spark
			].forEach((s) => {
				s.tint = kit.color(i);
			});
			return {
				head,
				tail,
				spark,
				trigger,
				corner: Math.floor(kit.rng() * 4) / 4
			};
		});
		const site = kit.sites("single", 1)[0];
		const p = newPos$1();
		return (time) => {
			const anchors = kit.anchors(time);
			const x = kit.exit(time);
			items.forEach((it) => {
				const local = time - it.trigger.at;
				const hide = local < 0 || x >= 1;
				it.head.visible = !hide;
				it.tail.visible = !hide;
				it.spark.visible = !hide;
				if (hide) return;
				let gx;
				let gy;
				let size;
				let alpha = 1;
				if (it.trigger.glyph) {
					const anchor = anchors[it.trigger.glyph.index];
					gx = anchor?.x ?? it.trigger.glyph.x;
					gy = anchor?.y ?? it.trigger.glyph.y;
					size = anchor?.size ?? it.trigger.glyph.size;
					alpha = anchor?.alpha ?? 1;
				} else {
					kit.pos(site, anchors, p);
					gx = p.x;
					gy = p.y;
					size = kit.size;
				}
				const half = size * .56;
				const k = clamp01$2(local / run);
				const running = k < 1;
				const u = easeOutCubic$2(k);
				const [hx, hy] = aroundBox(u, half, half);
				const [tx, ty] = aroundBox(Math.max(0, u - .08), half, half);
				const hs = kit.size * .35;
				it.head.visible = running;
				it.tail.visible = running;
				if (running) {
					it.head.position.set(gx + hx, gy + hy);
					it.head.width = hs;
					it.head.height = hs;
					it.head.alpha = alpha;
					it.tail.position.set(gx + tx, gy + ty);
					it.tail.width = hs * .25;
					it.tail.height = hs * .25;
					it.tail.alpha = alpha * .7;
				}
				const [cx, cy] = aroundBox(it.corner, half, half);
				const after = local - run;
				const twinkle = after < 0 ? 0 : spring(after, 2.5, 6) * (.55 + .45 * Math.sin(time * 7 + it.corner * 20));
				const ss = kit.size * .4 * twinkle * (1 - easeInCubic$1(x));
				it.spark.visible = ss > .5;
				it.spark.position.set(gx + cx, gy + cy);
				it.spark.width = ss;
				it.spark.height = ss;
				it.spark.alpha = alpha * (1 - x);
			});
		};
	}
	const runners = kit.sites("single", 1).flatMap((site, si) => [0, .5].map((phase, r) => {
		const head = kit.sprite("glow");
		const tails = [
			kit.sprite("dot"),
			kit.sprite("dot"),
			kit.sprite("dot")
		];
		[head, ...tails].forEach((s) => {
			s.tint = kit.color(si + r);
		});
		return {
			site,
			phase,
			head,
			tails
		};
	}));
	const p = newPos$1();
	return (time) => {
		const anchors = kit.anchors(time);
		const x = kit.exit(time);
		const boost = Math.exp(-(time - kit.lastSung(time)) / .2);
		for (const r of runners) {
			const local = time - r.site.start;
			const hide = local < 0 || x >= 1;
			r.head.visible = !hide;
			r.tails.forEach((t) => {
				t.visible = !hide;
			});
			if (hide) continue;
			kit.pos(r.site, anchors, p);
			const halfW = r.site.w + kit.size * .15;
			const halfH = r.site.h + kit.size * .15;
			const u = r.phase + local / 2.8 + .1 * beatSteps(local * 1.2, .3) / 1.2;
			const alpha = clamp01$2(local / .2) * (1 - x) * p.alpha;
			const [hx, hy] = aroundBox(u, halfW, halfH);
			const hs = kit.size * (.3 + .25 * boost);
			r.head.position.set(p.x + hx, p.y + hy);
			r.head.width = hs;
			r.head.height = hs;
			r.head.alpha = alpha;
			r.tails.forEach((t, k) => {
				const [tx, ty] = aroundBox(u - .012 * (k + 1), halfW, halfH);
				const ts = hs * .3 * (1 - k * .25);
				t.position.set(p.x + tx, p.y + ty);
				t.width = ts;
				t.height = ts;
				t.alpha = alpha * (.7 - k * .2);
			});
		}
	};
};
//#endregion
//#region src/components/visualizer/hanabi/mg/ornamentShapes.ts
var newPos = () => ({
	x: 0,
	y: 0,
	alpha: 1,
	size: 0
});
/** 落点的「大件」半径：behind / around 围住字组，其余是小件。 */
var siteRadius = (placement, site, fallback) => {
	if (placement === "behind") return Math.hypot(site.w, site.h) * .8;
	if (placement === "around") return Math.hypot(site.w, site.h) * .95;
	if (placement === "screen") return Math.min(site.w, site.h) * .75;
	return Math.max(site.w, fallback) * 1.3;
};
var ringOrnament = (kit) => {
	const oneShot = kit.spec.placement === "glyphs";
	const layers = oneShot ? 1 : Math.min(3, kit.count(2.4, 1));
	const line = Math.max(1.5, kit.size * .055);
	const units = kit.sites("single", 8).map((site, si) => {
		const radius = siteRadius(kit.spec.placement, site, kit.size * .5) * (oneShot ? 1.3 : 1);
		const rings = Array.from({ length: layers }, (_, j) => {
			const g = kit.graphics();
			g.circle(0, 0, radius * (1 + .14 * j)).stroke({
				width: line * (j === 0 ? 1.6 : .8),
				color: 16777215
			});
			g.tint = kit.color(si + j);
			return g;
		});
		let pulse = null;
		if (!oneShot) {
			pulse = kit.graphics();
			pulse.circle(0, 0, radius).stroke({
				width: line * .6,
				color: 16777215
			});
			pulse.tint = kit.color(si + 1);
		}
		return {
			site,
			rings,
			pulse
		};
	});
	const p = newPos();
	return (time) => {
		const anchors = kit.anchors(time);
		for (const u of units) {
			kit.pos(u.site, anchors, p);
			const e = time - u.site.start;
			u.rings.forEach((g, j) => {
				const local = e - j * .09;
				const x = kit.exit(time, j * .05);
				if (local < 0 || x >= 1) {
					g.visible = false;
					return;
				}
				let scale;
				let alpha;
				if (oneShot) {
					const k = clamp01$2(local / .8);
					scale = .3 + 1.1 * easeOutExpo$2(k);
					alpha = (1 - k) ** 1.5;
				} else {
					scale = lerp(.2, 1, easeOutBack$2(local / .55, 2.4)) * (1 + .025 * Math.sin(TAU * (time * .5 + j / 3)));
					alpha = clamp01$2(local / .08);
					scale *= 1 - easeInBack$1(x, 2);
					alpha *= 1 - x;
				}
				g.visible = alpha > .005 && scale > .001;
				g.position.set(p.x, p.y);
				g.scale.set(Math.max(.001, scale));
				g.alpha = alpha * p.alpha;
			});
			if (u.pulse) {
				const q = fract((e - .6) / 1.8);
				const x = kit.exit(time);
				u.pulse.visible = e > .6 && x < 1;
				u.pulse.position.set(p.x, p.y);
				u.pulse.scale.set(1 + .55 * easeOutCubic$2(q));
				u.pulse.alpha = .55 * (1 - q) ** 2 * (1 - x) * p.alpha;
			}
		}
	};
};
var spokesOrnament = (kit) => {
	const oneShot = kit.spec.placement === "glyphs";
	const big = kit.spec.placement === "behind" || kit.spec.placement === "around" || kit.spec.placement === "screen";
	const pad = kit.size * .45;
	const units = kit.sites("single", 6).map((site, si) => {
		const n = oneShot ? 8 : kit.count(big ? 28 : 10, 6);
		return {
			site,
			spokes: Array.from({ length: n }, (_, i) => {
				const angle = TAU * i / n + (kit.rng() - .5) * (TAU / n) * .7;
				const cos = Math.cos(angle);
				const sin = Math.sin(angle);
				const inner = big ? 1 / Math.sqrt((cos / (site.w + pad)) ** 2 + (sin / (site.h + pad)) ** 2) : site.w * 1.1;
				const sprite = kit.sprite("streak");
				sprite.rotation = angle + Math.PI / 2;
				sprite.tint = kit.color(si + i);
				return {
					sprite,
					cos,
					sin,
					inner,
					length: kit.size * (oneShot ? .5 + kit.rng() * .5 : .7 + kit.rng() * 1.7),
					thick: Math.max(1.2, kit.size * (.035 + kit.rng() * .05)),
					delay: i % 6 * .015,
					salt: si * 97 + i
				};
			})
		};
	});
	const p = newPos();
	return (time) => {
		const anchors = kit.anchors(time);
		const beat = Math.floor(time * 12);
		const x = kit.exit(time);
		for (const u of units) {
			kit.pos(u.site, anchors, p);
			const e = time - u.site.start;
			for (const s of u.spokes) {
				const local = e - s.delay;
				if (local < 0 || x >= 1) {
					s.sprite.visible = false;
					continue;
				}
				const grow = easeOutExpo$2(local / .25);
				const jitter = .72 + .45 * hash01$1(beat, s.salt);
				let length = s.length * grow * jitter * (1 - x);
				let push = kit.size * 2.5 * easeInCubic$1(x);
				let alpha = (.55 + .45 * hash01$1(beat + 7, s.salt)) * p.alpha;
				if (oneShot) {
					const k = clamp01$2((local - .3) / .35);
					push += kit.size * .8 * easeOutCubic$2(k);
					length *= 1 - k;
					alpha *= 1 - k;
				}
				const r = s.inner + push + length / 2;
				s.sprite.visible = length > .5 && alpha > .01;
				s.sprite.position.set(p.x + s.cos * r, p.y + s.sin * r);
				s.sprite.width = s.thick * (1 - x * .5);
				s.sprite.height = length;
				s.sprite.alpha = alpha;
			}
		}
	};
};
var orbitOrnament = (kit) => {
	const big = kit.spec.placement === "behind" || kit.spec.placement === "around" || kit.spec.placement === "screen";
	const tilt = -.18;
	const units = kit.sites("single", 4).map((site, si) => {
		const rx = big ? site.w + kit.size * .5 : site.w * 1.5;
		const ry = big ? site.h + kit.size * .6 : site.h * .8;
		const trains = big ? Math.max(2, Math.min(6, kit.count(4, 2))) : 2;
		const cars = big ? 5 : 3;
		const rings = [{
			omega: .55,
			reach: 1,
			trains
		}, {
			omega: -.85,
			reach: 1.2,
			trains: Math.max(1, trains - 1)
		}];
		const paths = rings.map((ring, r) => {
			const g = kit.graphics();
			g.ellipse(0, 0, rx * ring.reach, ry * ring.reach).stroke({
				width: Math.max(1, kit.size * .02),
				color: 16777215
			});
			g.rotation = tilt;
			g.tint = kit.color(si + r);
			return {
				g,
				delay: r * .12
			};
		});
		return {
			site,
			dots: rings.flatMap((ring, r) => Array.from({ length: ring.trains * cars }, (_, index) => {
				const train = Math.floor(index / cars);
				const car = index % cars;
				const leader = car === 0;
				const sprite = kit.sprite(leader ? "star4" : "dot");
				sprite.tint = kit.color(si + r + train);
				return {
					sprite,
					theta: TAU * train / ring.trains + r * .5 - Math.sign(ring.omega) * car * .11,
					omega: ring.omega,
					rx: rx * ring.reach,
					ry: ry * ring.reach,
					size: kit.size * (leader ? .34 : .14 * (1 - car / (cars + 1))),
					delay: train * .06 + car * .03 + r * .12
				};
			})),
			paths
		};
	});
	const p = newPos();
	const cosT = Math.cos(tilt);
	const sinT = Math.sin(tilt);
	return (time) => {
		const anchors = kit.anchors(time);
		for (const u of units) {
			kit.pos(u.site, anchors, p);
			const e = time - u.site.start;
			for (const path of u.paths) {
				const local = e - path.delay;
				const x = kit.exit(time);
				path.g.visible = local >= 0 && x < 1;
				if (!path.g.visible) continue;
				path.g.position.set(p.x, p.y);
				path.g.scale.set(Math.max(.001, easeOutBack$2(local / .5, 1.8) * (1 + 1.2 * easeInCubic$1(x))));
				path.g.alpha = .3 * clamp01$2(local / .1) * (1 - x) * p.alpha;
			}
			u.dots.forEach((d, i) => {
				const local = e - d.delay;
				const x = kit.exit(time, i % 8 * .02);
				if (local < 0 || x >= 1) {
					d.sprite.visible = false;
					return;
				}
				const reach = spring(local, 1.6, 5.5) * (1 + 1.2 * easeInCubic$1(x));
				const theta = d.theta + d.omega * time - Math.sign(d.omega) * 2.2 * (1 - easeOutCubic$2(local / .9));
				const ox = Math.cos(theta) * d.rx * reach;
				const oy = Math.sin(theta) * d.ry * reach;
				const near = .5 + .5 * Math.sin(theta);
				d.sprite.visible = true;
				d.sprite.position.set(p.x + ox * cosT - oy * sinT, p.y + ox * sinT + oy * cosT);
				const s = d.size * (.65 + .35 * near);
				d.sprite.width = s;
				d.sprite.height = s;
				d.sprite.rotation = theta;
				d.sprite.alpha = clamp01$2(local / .05) * (.45 + .55 * near) * (1 - x) * p.alpha;
			});
		}
	};
};
var bracketsOrnament = (kit) => {
	const placement = kit.spec.placement;
	const thick = Math.max(2, kit.size * .08);
	const pad = kit.size * .4;
	const make = (a, b, rotation, color) => {
		const g = kit.graphics();
		g.moveTo(a, 0).lineTo(0, 0).lineTo(0, b).stroke({
			width: thick,
			color: 16777215,
			cap: "square",
			join: "miter"
		});
		g.rotation = rotation;
		g.tint = color;
		return g;
	};
	const CORNERS = [
		[
			-1,
			-1,
			0
		],
		[
			1,
			-1,
			Math.PI / 2
		],
		[
			1,
			1,
			Math.PI
		],
		[
			-1,
			1,
			Math.PI * 1.5
		]
	];
	if (placement === "glyphs" && kit.glyphs.length > 0) {
		const arm = kit.size * .28;
		const corners = CORNERS.map(([sx, sy, rot], k) => ({
			g: make(arm, arm, rot, kit.color(k)),
			sx,
			sy
		}));
		const order = [...kit.glyphs].sort((p, q) => p.sungAt - q.sungAt);
		return (time) => {
			const x = kit.exit(time);
			let current = -1;
			for (let i = 0; i < order.length; i += 1) if (order[i].sungAt <= time) current = i;
			const visible = current >= 0 && time >= kit.start && x < 1;
			for (const c of corners) c.g.visible = visible;
			if (!visible) return;
			const anchors = kit.anchors(time);
			const cur = order[current];
			const prev = order[Math.max(0, current - 1)];
			const a = anchors[cur.index];
			const b = anchors[prev.index];
			const k = current === 0 ? 1 : easeOutBack$2((time - cur.sungAt) / .2, 1.8);
			const px = lerp(b?.x ?? prev.x, a?.x ?? cur.x, k);
			const py = lerp(b?.y ?? prev.y, a?.y ?? cur.y, k);
			const half = lerp(b?.size ?? prev.size, a?.size ?? cur.size, k) * .62;
			const snap = 1 + .35 * Math.exp(-(time - cur.sungAt) / .08);
			for (const c of corners) {
				c.g.position.set(px + c.sx * half * snap * (1 + x), py + c.sy * half * snap * (1 + x));
				c.g.alpha = (1 - x) * (a?.alpha ?? 1);
			}
		};
	}
	let rw = kit.hw + pad;
	let rh = kit.hh + pad * .7;
	let cx = kit.cx;
	let cy = kit.cy;
	if (placement === "screen") {
		rw = kit.ctx.width * .42;
		rh = kit.ctx.height * .38;
		cx = 0;
		cy = 0;
	}
	let chosen = CORNERS;
	let armA = Math.min(rw * .35, kit.size * .9);
	let armB = armA;
	if (placement === "behind" || placement === "around" || placement === "line-start" || placement === "line-end") {
		chosen = placement === "line-start" ? [CORNERS[0]] : placement === "line-end" ? [CORNERS[2]] : [CORNERS[0], CORNERS[2]];
		armA = kit.vertical ? rw * 1.2 : kit.size * .55;
		armB = kit.vertical ? kit.size * .55 : rh * 1.2;
	}
	const pieces = chosen.map(([sx, sy, rot], k) => {
		const swap = k % 2 === 1 && chosen.length === 4;
		return {
			g: make(swap ? armB : armA, swap ? armA : armB, rot, kit.color(k)),
			sx,
			sy,
			delay: k * .06
		};
	});
	return (time) => {
		const beat = Math.exp(-(time - kit.lastSung(time)) / .12);
		pieces.forEach((piece, k) => {
			const local = time - kit.start - piece.delay;
			const x = kit.exit(time, k * .04);
			if (local < 0 || x >= 1) {
				piece.g.visible = false;
				return;
			}
			let off = (1 - easeOutBack$2(local / .45, 2.6)) * kit.size * 1.4;
			off += kit.size * .06 * Math.sin(TAU * time * .7) - kit.size * .15 * beat;
			off += easeInCubic$1(x) * kit.size * 2;
			const flick = local < .12 ? Math.floor(local * 40) % 2 === 0 ? 1 : .25 : 1;
			piece.g.visible = true;
			piece.g.position.set(cx + piece.sx * (rw + off), cy + piece.sy * (rh + off));
			piece.g.alpha = flick * (1 - x);
		});
	};
};
var dashCircleOrnament = (kit) => {
	const oneShot = kit.spec.placement === "glyphs";
	const line = Math.max(1.5, kit.size * .05);
	const units = kit.sites("single", 6).map((site, si) => {
		const r1 = oneShot ? site.w * 1.35 : siteRadius(kit.spec.placement, site, kit.size * .6) * 1.05;
		const r2 = r1 * .84;
		const outer = kit.graphics();
		const dashes = r1 > kit.size * 2 ? 36 : 18;
		for (let k = 0; k < dashes; k += 1) {
			const a0 = k * TAU / dashes;
			const a1 = a0 + TAU / dashes * .55;
			outer.moveTo(Math.cos(a0) * r1, Math.sin(a0) * r1).arc(0, 0, r1, a0, a1);
		}
		outer.stroke({
			width: line,
			color: 16777215,
			cap: "round"
		});
		outer.tint = kit.color(si);
		const inner = kit.graphics();
		const dots = dashes * 2;
		for (let k = 0; k < dots; k += 1) {
			const a = k * TAU / dots;
			inner.circle(Math.cos(a) * r2, Math.sin(a) * r2, line * .7);
		}
		inner.fill({ color: 16777215 });
		inner.tint = kit.color(si + 1);
		return {
			site,
			outer,
			inner
		};
	});
	const p = newPos();
	return (time) => {
		const anchors = kit.anchors(time);
		const x = kit.exit(time);
		for (const u of units) {
			kit.pos(u.site, anchors, p);
			const local = time - u.site.start;
			const fadeOut = oneShot ? clamp01$2((local - 1) / .4) : 0;
			const visible = local >= 0 && x < 1 && fadeOut < 1;
			u.outer.visible = visible;
			u.inner.visible = visible;
			if (!visible) continue;
			const scale = lerp(.55, 1, easeOutBack$2(local / .5, 2)) * (1 + .3 * easeInCubic$1(x));
			const spinIn = (1 - easeOutCubic$2(local / .9)) * Math.PI * 1.2;
			const alpha = clamp01$2(local / .1) * (1 - x) * (1 - fadeOut) * p.alpha;
			u.outer.position.set(p.x, p.y);
			u.outer.scale.set(scale);
			u.outer.rotation = .35 * time + spinIn + x * x * 3;
			u.outer.alpha = alpha;
			u.inner.position.set(p.x, p.y);
			u.inner.scale.set(scale);
			u.inner.rotation = -beatSteps((time - u.site.start) / .5) * (Math.PI / 18) - spinIn;
			u.inner.alpha = alpha * .85;
		}
	};
};
var squaresOrnament = (kit) => {
	const big = kit.spec.placement === "behind" || kit.spec.placement === "around" || kit.spec.placement === "screen";
	const oneShot = kit.spec.placement === "glyphs";
	const layers = Math.min(4, Math.max(2, kit.count(3.2, 2)));
	const line = Math.max(1.5, kit.size * .05);
	const pad = kit.size * .35;
	const units = kit.sites("single", 5).map((site, si) => {
		return {
			site,
			squares: Array.from({ length: layers }, (_, j) => {
				const g = kit.graphics();
				const w = big ? site.w + pad * (j + 1) : site.w * (1.1 + .3 * j);
				const h = big ? site.h + pad * (j + 1) : w;
				g.rect(-w, -h, w * 2, h * 2).stroke({
					width: line * (j === 0 ? 1.5 : 1),
					color: 16777215,
					join: "miter"
				});
				g.tint = kit.color(si + j);
				return {
					g,
					dir: j % 2 === 0 ? 1 : -1,
					delay: j * .07,
					offset: j * .25
				};
			})
		};
	});
	const p = newPos();
	return (time) => {
		const anchors = kit.anchors(time);
		for (const u of units) {
			kit.pos(u.site, anchors, p);
			u.squares.forEach((s, j) => {
				const local = time - u.site.start - s.delay;
				const x = Math.max(kit.exit(time, (layers - 1 - j) * .05), oneShot ? clamp01$2((local - 1.1) / .4) : 0);
				if (local < 0 || x >= 1) {
					s.g.visible = false;
					return;
				}
				const beats = local / 1 + s.offset;
				let rotation;
				if (big) {
					const phase = Math.floor(beats) % 2 === 0 ? 1 : -1;
					rotation = s.dir * .09 * lerp(-phase, phase, easeOutBack$2(fract(beats) / .35, 2));
				} else rotation = s.dir * beatSteps(beats) * (Math.PI / 4);
				const scale = easeOutBack$2(local / .4, 2.2) * (1 - easeInBack$1(x, 2));
				s.g.visible = Math.abs(scale) > .001;
				s.g.position.set(p.x, p.y);
				s.g.rotation = rotation;
				s.g.scale.set(Math.max(.001, scale));
				s.g.alpha = clamp01$2(local / .06) * (1 - x) * p.alpha;
			});
		}
	};
};
var raysOrnament = (kit) => {
	const oneShot = kit.spec.placement === "glyphs";
	const faint = kit.spec.placement === "behind" || kit.spec.placement === "screen";
	const units = kit.sites("single", 3).map((site, si) => {
		const radius = kit.spec.placement === "screen" ? Math.hypot(kit.ctx.width, kit.ctx.height) * .6 : kit.spec.placement === "behind" || kit.spec.placement === "around" ? Math.hypot(site.w, site.h) * 1.7 : site.w * 2.4;
		const wedges = oneShot ? 8 : Math.max(6, kit.count(12, 6));
		const g = kit.graphics();
		for (let k = 0; k < wedges; k += 1) {
			const a0 = k * TAU / wedges;
			const a1 = a0 + TAU / wedges * .5;
			g.moveTo(0, 0).lineTo(Math.cos(a0) * radius, Math.sin(a0) * radius).lineTo(Math.cos(a1) * radius, Math.sin(a1) * radius).closePath();
		}
		g.fill({ color: 16777215 });
		g.tint = kit.color(si);
		return {
			site,
			g,
			dir: si % 2 === 0 ? 1 : -1
		};
	});
	const p = newPos();
	const baseAlpha = faint ? .26 : .45;
	return (time) => {
		const anchors = kit.anchors(time);
		const x = kit.exit(time);
		const tick = Math.exp(-(time - kit.lastSung(time)) / .15);
		for (const u of units) {
			kit.pos(u.site, anchors, p);
			const local = time - u.site.start;
			if (local < 0 || x >= 1 || oneShot && local > 1.2) {
				u.g.visible = false;
				continue;
			}
			let scale = easeOutBack$2(local / .6, 1.6) * (1 + .03 * Math.sin(TAU * time * .8) + .04 * tick) * (1 + .25 * x);
			let alpha = baseAlpha * clamp01$2(local / .1) * (1 - x);
			if (oneShot) {
				const k = clamp01$2((local - .5) / .7);
				alpha *= 1 - k;
				scale *= 1 + .3 * k;
			}
			u.g.visible = true;
			u.g.position.set(p.x, p.y);
			u.g.scale.set(Math.max(.001, scale));
			u.g.rotation = u.dir * (time * .12 - .8 * (1 - easeOutCubic$2(local / .8)) + x * x * 1.5);
			u.g.alpha = alpha * p.alpha;
		}
	};
};
var STAMP_CHARS = [
	"花",
	"火",
	"夏",
	"夜",
	"空",
	"光"
];
var STAMP_FONT = "\"Hiragino Mincho ProN\", \"Yu Mincho\", \"Noto Serif JP\", \"Noto Serif SC\", \"Songti SC\", serif";
var stampOrnament = (kit) => {
	const placement = kit.spec.placement;
	const pad = kit.size * .6;
	let radius = kit.size * .72;
	let x0;
	let y0;
	let faint = false;
	const corner = Math.floor(kit.rng() * 4);
	const sx = corner === 0 || corner === 3 ? -1 : 1;
	const sy = corner < 2 ? -1 : 1;
	switch (placement) {
		case "behind":
			radius = Math.min(kit.hw, kit.hh) * 1.1 + kit.size * .3;
			x0 = kit.cx;
			y0 = kit.cy;
			faint = true;
			break;
		case "screen":
			x0 = sx * kit.ctx.width * .36;
			y0 = sy * kit.ctx.height * .32;
			radius = Math.min(kit.ctx.width, kit.ctx.height) * .08 * kit.spec.scale;
			break;
		case "line-start":
			x0 = kit.vertical ? kit.cx : kit.cx - kit.hw - pad - radius;
			y0 = kit.vertical ? kit.cy - kit.hh - pad - radius : kit.cy;
			break;
		case "line-end":
		case "glyphs":
			x0 = kit.vertical ? kit.cx : kit.cx + kit.hw + pad * .6 + radius;
			y0 = kit.vertical ? kit.cy + kit.hh + pad * .6 + radius : kit.cy + kit.hh * .4;
			break;
		default:
			x0 = kit.cx + sx * (kit.hw + radius * .6);
			y0 = kit.cy + sy * (kit.hh + radius * .5);
	}
	const holder = new kit.pixi.Container();
	kit.view.addChild(holder);
	holder.position.set(x0, y0);
	const frame = kit.graphics(holder);
	frame.circle(0, 0, radius).stroke({
		width: radius * .1,
		color: 16777215
	});
	frame.circle(0, 0, radius * .8).stroke({
		width: radius * .035,
		color: 16777215
	});
	const char = STAMP_CHARS[Math.floor(kit.rng() * STAMP_CHARS.length) % STAMP_CHARS.length];
	const text = new kit.pixi.Text({
		text: char,
		style: {
			fontFamily: STAMP_FONT,
			fontSize: Math.max(8, radius * 1.02),
			fontWeight: "900",
			fill: 16777215,
			align: "center"
		}
	});
	text.anchor.set(.5, .54);
	holder.addChild(text);
	holder.tint = kit.color(0);
	const shock = kit.sprite("ring");
	shock.tint = kit.color(1);
	const tilt = (kit.rng() - .5) * .3;
	const slam = .18;
	return (time) => {
		const local = time - kit.start;
		const x = kit.exit(time);
		if (local < 0 || x >= 1) {
			holder.visible = false;
			shock.visible = false;
			return;
		}
		holder.visible = true;
		let scale;
		let rotation;
		if (local < slam) {
			const k = easeInCubic$1(local / slam);
			scale = lerp(2.4, 1, k);
			rotation = lerp(-.5, tilt, k);
		} else {
			const after = local - slam;
			scale = 1 + .14 * Math.exp(-after * 9) * Math.cos(after * 38);
			rotation = tilt + .02 * Math.sin(time * .6);
		}
		scale *= 1 - easeInBack$1(x, 2.4);
		holder.scale.set(Math.max(.001, scale));
		holder.rotation = rotation;
		holder.alpha = clamp01$2(local / .06) * (faint ? .3 : 1) * (x > .6 ? Math.floor(x * 20) % 2 === 0 ? 1 : .3 : 1);
		const impact = local - slam;
		const k = clamp01$2(impact / .45);
		shock.visible = impact >= 0 && k < 1;
		if (shock.visible) {
			const size = radius * 2 * (1 + .9 * easeOutCubic$2(k));
			shock.position.set(x0, y0);
			shock.width = size;
			shock.height = size;
			shock.alpha = (1 - k) ** 2 * (faint ? .3 : .8);
		}
	};
};
var halftoneOrnament = (kit) => {
	const placement = kit.spec.placement;
	const perSite = placement === "glyphs" ? 25 : placement === "corners" ? 36 : kit.count(170, 40);
	const units = kit.sites("single", 6).map((site, si) => {
		let w = site.w;
		let h = site.h;
		if (placement === "around") {
			w = w * 1.2 + kit.size * .4;
			h = h * 1.35 + kit.size * .6;
		} else if (placement === "behind") {
			w = w * 1.15 + kit.size * .3;
			h = h * 1.6 + kit.size * .4;
		} else if (placement === "glyphs") {
			w *= 1.4;
			h *= 1.4;
		}
		const spacing = Math.max(kit.size * .18, Math.sqrt(4 * w * h / Math.min(260, perSite)));
		const cols = Math.max(2, Math.round(2 * w / spacing));
		const rows = Math.max(2, Math.round(2 * h / spacing));
		const dirA = Math.floor(kit.rng() * 4) * Math.PI / 2 + Math.PI / 4;
		const dx = Math.cos(dirA);
		const dy = Math.sin(dirA);
		const dots = [];
		for (let r = 0; r < rows; r += 1) for (let c = 0; c < cols; c += 1) {
			const ox = (c - (cols - 1) / 2) * spacing + (r % 2 === 0 ? 0 : spacing * .5);
			const oy = (r - (rows - 1) / 2) * spacing;
			const proj = clamp01$2(.5 + (ox * dx + oy * dy) / (2 * Math.hypot(w, h)) * 1.4);
			const sprite = kit.sprite("dot");
			sprite.tint = kit.color(si);
			dots.push({
				sprite,
				ox,
				oy,
				proj
			});
		}
		return {
			site,
			dots,
			spacing
		};
	});
	const p = newPos();
	return (time) => {
		const anchors = kit.anchors(time);
		const x = kit.exit(time);
		for (const u of units) {
			kit.pos(u.site, anchors, p);
			const local = time - u.site.start;
			for (const d of u.dots) {
				const reveal = local - d.proj * .55;
				const leave = x * 1.6 - (1 - d.proj) * .6;
				const pop = easeOutBack$2(reveal / .22, 2.5) * (1 - clamp01$2(leave / .4));
				const wave = .22 * Math.sin(TAU * (d.proj * 1.5 - time * .4));
				const value = clamp01$2(1 - d.proj * .9 + wave);
				const size = u.spacing * .92 * value * pop;
				d.sprite.visible = size > .4 && reveal > 0;
				if (!d.sprite.visible) continue;
				d.sprite.position.set(p.x + d.ox, p.y + d.oy);
				d.sprite.width = size;
				d.sprite.height = size;
				d.sprite.alpha = .75 * p.alpha;
			}
		}
	};
};
//#endregion
//#region src/components/visualizer/hanabi/mg/ornaments.ts
var ORNAMENT_BUILDERS = {
	ring: ringOrnament,
	spokes: spokesOrnament,
	sparkle: sparkleOrnament,
	orbit: orbitOrnament,
	chevrons: chevronsOrnament,
	brackets: bracketsOrnament,
	cross: crossOrnament,
	zigzag: zigzagOrnament,
	wave: waveOrnament,
	halftone: halftoneOrnament,
	confetti: confettiOrnament,
	shards: shardsOrnament,
	"dash-circle": dashCircleOrnament,
	squares: squaresOrnament,
	streaks: streaksOrnament,
	petals: petalsOrnament,
	stamp: stampOrnament,
	rays: raysOrnament,
	underline: underlineOrnament,
	"dots-line": dotsLineOrnament,
	glints: glintsOrnament
};
var createOrnament = (spec, context) => {
	const kit = createKit(spec, context);
	const draw = context.amount <= 0 ? null : ORNAMENT_BUILDERS[spec.kind](kit);
	const firstSung = kit.glyphs.reduce((min, glyph) => Math.min(min, glyph.sungAt), Number.POSITIVE_INFINITY);
	const from = Math.min(kit.start, firstSung) - .05;
	const update = (time) => {
		const visible = draw !== null && time >= from && time <= kit.end;
		kit.view.visible = visible;
		if (visible) draw(time);
	};
	return {
		view: kit.view,
		update,
		destroy: () => kit.view.destroy({
			children: true,
			context: true
		})
	};
};
//#endregion
//#region src/components/visualizer/hanabi/scene.ts
/** 一个镜头烟花精灵池的上限（同时可见的镜头一般不超过两个，整单元约 1500）。 */
var SHOT_PARTICLES = 750;
/** 镜头出场前多少秒开始备（画字形图集、建烟花池与拼贴），备好的在出场前不放。 */
var PREPARE_AHEAD = 1.5;
/** 被唱到的小烟花、碎成火花的退场，一个镜头最多放多少朵。 */
var MAX_SUNG_BURSTS = 28;
var MAX_DISSOLVE_BURSTS = 24;
/** 退场碎成火花时，每个字心放的小火花。 */
var DISSOLVE_SPARK = {
	kind: "botan",
	count: 10,
	radius: .03,
	duration: .65,
	colors: [
		0,
		1,
		2
	],
	trail: .25,
	twinkle: .6
};
/** 间奏的连发里轮换的烟花。 */
var BRIDGE_KINDS = [
	"mine",
	"senrin",
	"kiku",
	"botan",
	"ring",
	"crossette",
	"willow-ring",
	"strobe"
];
var MOTION = {
	calm: .6,
	normal: 1,
	chaotic: 1.4
};
/** 文字视图本地坐标 → 镜头容器坐标（视图自己的位置 / 缩放 / 旋转）。 */
var toShot = (view, x, y) => {
	const px = (x - view.pivot.x) * view.scale.x;
	const py = (y - view.pivot.y) * view.scale.y;
	const cos = Math.cos(view.rotation);
	const sin = Math.sin(view.rotation);
	return {
		x: view.position.x + px * cos - py * sin,
		y: view.position.y + px * sin + py * cos
	};
};
var sungRange = (line) => {
	const words = (line?.words ?? []).filter((word) => word.text.trim().length > 0);
	if (words.length === 0) return {
		first: line?.startTime ?? null,
		last: line?.endTime ?? null
	};
	return {
		first: words[0].startTime,
		last: Math.max(...words.map((word) => word.endTime))
	};
};
/** 从一串里等距取不超过 max 个。 */
var thin = (items, max) => {
	if (items.length <= max) return items;
	const step = items.length / max;
	return Array.from({ length: max }, (_, k) => items[Math.floor(k * step)]);
};
var createHanabiScene = (pixi, options) => {
	const { width, height, tuning, theme, textures } = options;
	const unit = Math.min(width, height);
	const motion = MOTION[theme.animationIntensity] ?? 1;
	const fontScale = options.fontScale ?? 1;
	const graphicsOn = !tuning.textOnly;
	const keywordColor = keywordColorOf(theme);
	const paletteCache = /* @__PURE__ */ new Map();
	const paletteOf = (profile) => {
		let palette = paletteCache.get(profile.palette);
		if (!palette) {
			palette = resolveHanabiPalette(profile.palette, theme, tuning.colorMode);
			paletteCache.set(profile.palette, palette);
		}
		return palette;
	};
	const timelineShots = options.shots.map((shot) => {
		const sung = sungRange(shot.line);
		return {
			startTime: shot.startTime,
			endTime: shot.endTime,
			firstSung: shot.isBridge ? null : sung.first,
			lastSungEnd: shot.isBridge ? null : sung.last,
			isBridge: shot.isBridge,
			camera: shot.profile.camera
		};
	});
	const { angles: spinAngles, drift: spinDrift } = planSpin(options.shots.map((shot) => shot.endTime - shot.startTime), {
		amount: graphicsOn ? Math.max(0, tuning.spin) : 0,
		direction: options.spinDirection ?? 1,
		random: createRng(`${options.seed}:spin`)
	});
	const timeline = buildTimeline(timelineShots, {
		unitStart: options.startTime,
		unitEnd: options.endTime,
		height,
		riseSpeed: graphicsOn ? Math.max(0, tuning.riseSpeed) : 0,
		motion: motion * Math.max(0, tuning.textMotion),
		exitStart: options.exitStart ?? null,
		spinAngles,
		spinDrift
	});
	const view = new pixi.Container();
	const stage = new pixi.Container();
	const world = new pixi.Container();
	const spin = new pixi.Container();
	spin.pivot.set(width / 2, height / 2);
	spin.position.set(width / 2, height / 2);
	spin.addChild(world);
	view.addChild(stage);
	const lead = options.shots[0];
	const distantRate = options.shots.reduce((sum, shot) => sum + {
		quiet: .08,
		neutral: .2,
		loud: .35
	}[shot.profile.mood], 0) / Math.max(options.shots.length, 1);
	const ambient = graphicsOn && tuning.ambient > 0 && lead ? createAmbient({
		pixi,
		textures,
		width,
		height,
		seed: `${options.seed}:ambient`,
		palette: paletteOf(lead.profile),
		startTime: options.startTime,
		endTime: options.endTime,
		density: Math.min(2, tuning.ambient) * (HANABI_QUALITY_PROFILES[tuning.renderQuality] ?? HANABI_QUALITY_PROFILES.full).ambientScale,
		distantBursts: distantRate
	}) : null;
	const collageOn = graphicsOn && tuning.collage > 0;
	const motifs = options.motifs && options.motifs.length > 0 ? options.motifs : ["HANABI", "花火"];
	const collageCache = collageOn ? createCollageTextureCache(pixi, options.resolution, resolveThemeFontStack(theme)) : null;
	const unitCollage = collageCache && lead ? createUnitCollage(pixi, {
		width,
		height,
		resolution: options.resolution,
		seed: options.seed,
		cache: collageCache,
		paper: paletteOf(lead.profile).paper,
		amount: Math.min(2, tuning.collage),
		startTime: options.startTime
	}) : null;
	if (ambient) stage.addChild(ambient.back);
	if (unitCollage) stage.addChild(unitCollage.back);
	stage.addChild(spin);
	if (ambient) stage.addChild(ambient.front);
	if (unitCollage) stage.addChild(unitCollage.front);
	const glow = graphicsOn && tuning.glow > 0 ? createHanabiGlow(pixi, Math.min(2, tuning.glow), resolveHanabiGlowQuality(width, height, options.resolution, tuning.renderQuality)) : null;
	/** 画面坐标 (sx, sy) 在 time 时刻对应的镜头容器坐标（不计镜头内运镜）。 */
	const screenToShot = (built, sx, sy, time) => ({
		x: sx - built.region.cx * width,
		y: sy - (built.region.cy * height + built.timing.worldY + timeline.rise(time))
	});
	let previousRecipe = null;
	const built = options.shots.map((shot, index) => {
		const { profile } = shot;
		const timing = timeline.shots[index];
		const palette = paletteOf(profile);
		const region = profile.region;
		const container = new pixi.Container();
		container.position.set(region.cx * width, region.cy * height + timing.worldY);
		const fireworksHolder = new pixi.Container();
		const ornBack = new pixi.Container();
		const ornFront = new pixi.Container();
		const collageBack = new pixi.Container();
		const collageFront = new pixi.Container();
		const mid = new pixi.Container();
		container.addChild(fireworksHolder, ornBack, collageBack);
		const text = shot.line && !shot.isBridge ? createHanabiText({
			pixi,
			width,
			height,
			resolution: options.resolution,
			theme,
			line: shot.line,
			regionWidth: region.w * width,
			regionHeight: region.h * height,
			spec: {
				...profile.text,
				heroSize: profile.text.heroSize * fontScale
			},
			palette,
			seed: `${options.seed}:${shot.id}:text`,
			enterAt: timing.enterAt,
			exitAt: timing.exitAt,
			exitDuration: timing.exitDuration,
			motion: Math.max(0, tuning.textMotion),
			blockOpacity: Math.min(1, Math.max(0, tuning.blockOpacity)),
			keywordColor
		}) : null;
		if (text) {
			container.addChild(text.view);
			const glyphParent = text.glyphs.parent;
			if (glyphParent) glyphParent.addChildAt(mid, glyphParent.getChildIndex(text.glyphs));
			else container.addChild(mid);
		} else container.addChild(mid);
		container.addChild(ornFront, collageFront);
		const holder = new pixi.Container();
		holder.pivot.set(width / 2, height / 2 + timing.worldY);
		holder.position.set(width / 2, height / 2 + timing.worldY);
		holder.rotation = -timing.spin;
		holder.addChild(container);
		world.addChild(holder);
		const { bursts, launches, mains } = graphicsOn ? planShotEvents({
			shot,
			index,
			timing,
			palette,
			text,
			region,
			seed: options.seed,
			screenToShot,
			width,
			height,
			unit,
			tuning
		}) : {
			bursts: [],
			launches: [],
			mains: []
		};
		const burstEnd = Math.max(...bursts.map((event) => event.at + event.spec.duration), -Infinity);
		const launchEnd = Math.max(...launches.map((event) => event.at + event.duration + .7), -Infinity);
		const regionBounds = {
			x: -region.w * width / 2,
			y: -region.h * height / 2,
			width: region.w * width,
			height: region.h * height
		};
		const collage = collageOn ? planShotCollage({
			seed: `${options.seed}:${shot.id}`,
			family: profile.family,
			mood: profile.mood,
			isBridge: shot.isBridge,
			block: profile.text.block,
			shotNumber: index,
			bounds: text?.bounds ?? regionBounds,
			screen: {
				x: -region.cx * width,
				y: -region.cy * height,
				width,
				height
			},
			screenAt: (time) => ({
				...screenToShot({
					region,
					timing
				}, 0, 0, time),
				width,
				height
			}),
			unit,
			palette,
			enterAt: timing.enterAt,
			exitAt: timing.exitAt,
			exitDuration: timing.exitDuration,
			start: timing.start,
			end: timing.end,
			keyword: pickCollageKeyword(shot.line),
			motifs,
			bursts: mains.map((event) => ({
				x: event.x,
				y: event.y,
				at: event.at,
				kind: event.spec.kind,
				main: true,
				radius: event.spec.radius * unit * event.scale
			})),
			launches,
			amount: Math.min(2, tuning.collage),
			previous: previousRecipe,
			opening: index === 0 ? options.opening ?? null : null,
			icons: options.icons
		}) : {
			recipe: null,
			items: []
		};
		previousRecipe = collage.recipe;
		const collageEnd = Math.max(...collage.items.map((item) => item.kind === "pop" || item.kind === "floater" ? item.at + item.duration : item.kind === "whoosh" ? item.at + item.duration + .55 : item.exitAt + item.exitDuration), -Infinity);
		return {
			shot,
			timing,
			palette,
			container,
			fireworksHolder,
			ornBack,
			ornFront,
			collageBack,
			collageFront,
			collage,
			mid,
			text,
			bursts,
			launches,
			lifeStart: Math.min(timing.launchAt, timing.enterAt) - .25,
			lifeEnd: Math.max(timing.exitAt + timing.exitDuration + .3, burstEnd + .05, launchEnd, collageEnd + .05),
			rig: null
		};
	});
	const buildRig = (item) => {
		if (!graphicsOn) return {
			fireworks: null,
			ornaments: [],
			collage: null
		};
		const fireworks = createFireworks(pixi, textures, {
			width,
			height,
			palette: item.palette,
			amount: Math.max(0, tuning.sparkAmount),
			maxParticles: SHOT_PARTICLES
		});
		item.fireworksHolder.addChild(fireworks.view);
		if (glow) item.fireworksHolder.filters = [glow];
		const region = item.shot.profile.region;
		const bounds = item.text?.bounds ?? {
			x: -region.w * width / 2,
			y: -region.h * height / 2,
			width: region.w * width,
			height: region.h * height
		};
		const text = item.text;
		const anchorsAt = text ? (time) => text.anchors(time) : () => [];
		const ornaments = tuning.ornamentAmount > 0 ? item.shot.profile.ornaments.map((spec, k) => {
			const ornament = createOrnament(spec, {
				pixi,
				textures,
				width,
				height,
				seed: `${options.seed}:${item.shot.id}:ornament${k}`,
				palette: item.palette,
				bounds,
				anchorsAt,
				enterAt: item.timing.enterAt,
				exitAt: item.timing.exitAt,
				exitDuration: item.timing.exitDuration,
				amount: Math.min(2, tuning.ornamentAmount)
			});
			(spec.layer === "front" ? item.ornFront : item.ornBack).addChild(ornament.view);
			return ornament;
		}) : [];
		let collage = null;
		if (collageCache && item.collage.items.length > 0) {
			collage = createShotCollage(pixi, item.collage, collageCache, textures);
			item.collageBack.addChild(collage.back);
			item.collageFront.addChild(collage.front);
		}
		return {
			fireworks,
			ornaments,
			collage
		};
	};
	const releaseRig = (item) => {
		if (!item.rig) return;
		item.fireworksHolder.filters = [];
		item.rig.fireworks?.destroy();
		item.rig.ornaments.forEach((ornament) => ornament.destroy());
		item.rig.collage?.destroy();
		item.rig = null;
	};
	let layers = {
		graphics: true,
		text: true,
		mid: true
	};
	const applyLayers = () => {
		if (ambient) {
			ambient.back.renderable = layers.graphics;
			ambient.front.renderable = layers.graphics;
		}
		if (unitCollage) {
			unitCollage.back.renderable = layers.graphics;
			unitCollage.front.renderable = layers.graphics;
		}
		for (const item of built) {
			item.fireworksHolder.renderable = layers.graphics;
			item.ornBack.renderable = layers.graphics;
			item.ornFront.renderable = layers.graphics;
			item.collageBack.renderable = layers.graphics;
			item.collageFront.renderable = layers.graphics;
			item.mid.renderable = layers.mid;
			if (item.text) {
				const shown = layers.text && !item.shot.textHidden;
				item.text.blocks.renderable = shown;
				item.text.glyphs.renderable = shown;
			}
		}
	};
	applyLayers();
	const rest = {
		x: width / 2,
		y: height / 2,
		pivotX: width / 2,
		pivotY: height / 2,
		scale: 1,
		rotation: 0
	};
	const camera = (time) => {
		const offset = timeline.camera(time);
		return {
			...rest,
			x: rest.x + offset.dx,
			y: rest.y + offset.dy,
			scale: offset.scale,
			rotation: offset.rotation
		};
	};
	const activeBursts = [];
	const activeLaunches = [];
	const beatCache = /* @__PURE__ */ new Map();
	let beatCacheEvents = null;
	let beatCacheStrength = -1;
	let beatCacheScale = -1;
	const beatBursts = built.map(() => []);
	const beatLaunches = built.map(() => []);
	const placeBeat = (event, beats) => {
		const key = Math.round(event.t * 1e3);
		if (beatCache.has(key)) return beatCache.get(key);
		let placed = null;
		const shell = resolveHanabiBeatShell(event, options.seed, beats.strength, beats.trackScale);
		const shot = timeline.shotAt(event.t);
		const item = built[shot];
		if (shell && item && event.t >= options.startTime && event.t <= options.endTime) {
			const located = {
				region: item.shot.profile.region,
				timing: item.timing
			};
			const p = screenToShot(located, shell.sx * width, shell.sy * height, event.t);
			const burst = {
				x: p.x,
				y: p.y,
				at: event.t,
				spec: shell.spec,
				seed: shell.seed,
				scale: 1
			};
			let launch = null;
			if (shell.launch && tuning.launches) {
				const at = event.t - LAUNCH_DURATION;
				const bottom = screenToShot(located, shell.sx * width, height * 1.03, at);
				launch = {
					fromX: p.x,
					fromY: Math.max(bottom.y, p.y + height * .2),
					toX: p.x,
					toY: p.y,
					at,
					duration: LAUNCH_DURATION,
					color: item.palette.glow,
					seed: `${shell.seed}:launch`
				};
			}
			placed = {
				shot,
				burst,
				launch
			};
		}
		beatCache.set(key, placed);
		return placed;
	};
	const collectBeats = (time, beats) => {
		beatBursts.forEach((list) => {
			list.length = 0;
		});
		beatLaunches.forEach((list) => {
			list.length = 0;
		});
		if (!graphicsOn || !beats || beats.strength <= 0 || beats.events.length === 0) return;
		if (beats.events !== beatCacheEvents || beats.strength !== beatCacheStrength || beats.trackScale !== beatCacheScale) {
			beatCache.clear();
			beatCacheEvents = beats.events;
			beatCacheStrength = beats.strength;
			beatCacheScale = beats.trackScale;
		}
		const until = time + LAUNCH_DURATION;
		for (let index = firstBeatAtOrAfter(beats.events, time - HANABI_BEAT_SHELL_LIFE); index < beats.events.length; index += 1) {
			const event = beats.events[index];
			if (event.t > until) break;
			const placed = placeBeat(event, beats);
			if (!placed) continue;
			if (time >= placed.burst.at) beatBursts[placed.shot].push(placed.burst);
			if (placed.launch && time >= placed.launch.at) beatLaunches[placed.shot].push(placed.launch);
		}
	};
	const update = (time, beats) => {
		const transform = camera(time);
		stage.pivot.set(transform.pivotX, transform.pivotY);
		stage.position.set(transform.x, transform.y);
		stage.scale.set(transform.scale);
		stage.rotation = transform.rotation;
		const rise = timeline.rise(time);
		world.y = rise;
		spin.rotation = timeline.spin(time);
		ambient?.update(time, rise);
		unitCollage?.update(time, rise);
		collectBeats(time, beats);
		built.forEach((item, index) => {
			const visible = time >= item.lifeStart && time <= item.lifeEnd;
			item.container.visible = visible;
			if (!visible) {
				if (time < item.lifeStart - PREPARE_AHEAD || time > item.lifeEnd) releaseRig(item);
				return;
			}
			if (!item.rig) item.rig = buildRig(item);
			item.text?.update(time);
			if (item.rig.fireworks) {
				activeBursts.length = 0;
				activeLaunches.length = 0;
				for (const event of item.bursts) {
					if (event.at > time) break;
					if (time <= event.at + event.spec.duration + .1) activeBursts.push(event);
				}
				for (const event of item.launches) if (event.at <= time && time <= event.at + event.duration + .7) activeLaunches.push(event);
				for (const event of beatBursts[index]) activeBursts.push(event);
				for (const event of beatLaunches[index]) if (time <= event.at + event.duration + .7) activeLaunches.push(event);
				item.rig.fireworks.update(time, activeBursts, activeLaunches);
			}
			item.rig.ornaments.forEach((ornament) => ornament.update(time));
			item.rig.collage?.update(time);
		});
	};
	/**
	* 运行时在空闲的帧里调：给 PREPARE_AHEAD 秒内要出场的镜头做一件贵的事——画字形图集，或建烟花池、装饰件与拼贴
	* （拼贴纹理现画）。做了返回 true。没备好的镜头出场那一帧照样会自己补上，只是那一帧更重。
	*/
	const prepare = (time) => {
		for (const item of built) {
			if (time > item.lifeEnd || time < item.lifeStart - PREPARE_AHEAD) continue;
			if (item.text?.prepare()) return true;
			if (!item.rig) {
				item.rig = buildRig(item);
				return true;
			}
		}
		return false;
	};
	const midLayer = (time) => built[timeline.shotAt(time)]?.mid ?? null;
	return {
		view,
		timeline,
		events: built.map((item) => ({
			bursts: item.bursts,
			launches: item.launches
		})),
		midLayer,
		camera,
		rest,
		update,
		prepare,
		setLayerVisibility: (next) => {
			layers = { ...next };
			applyLayers();
		},
		destroy: () => {
			built.forEach((item) => {
				releaseRig(item);
				item.text?.destroy();
			});
			ambient?.destroy();
			unitCollage?.destroy();
			glow?.destroy();
			view.destroy({ children: true });
			collageCache?.destroy();
		}
	};
};
/**
* 一个镜头的烟花：主烟花（文字入场时开，burstAt 决定位置，带升空尾迹）、被唱到的字各放一朵小花、
* 碎成火花的退场；间奏镜头是一串スターマイン / 千輪。位置都在镜头容器坐标里。
*/
var planShotEvents = (input) => {
	const { shot, index, timing, palette, text, region, width, height, unit, tuning } = input;
	const { profile } = shot;
	const random = createRng(`${input.seed}:${shot.id}:${index}:events`);
	const bursts = [];
	const launches = [];
	const locate = (sx, sy, time) => input.screenToShot({
		region,
		timing
	}, sx, sy, time);
	const launchColor = palette.glow;
	const withLaunch = profile.launch && tuning.launches;
	/** 从画面底边升到 (x, y)（镜头坐标），到达时刻 = arrive。 */
	const launchTo = (x, y, arrive, key) => {
		const at = arrive - LAUNCH_DURATION;
		const bottom = locate(0, height * 1.03, at).y;
		launches.push({
			fromX: x + (random() - .5) * width * .08,
			fromY: Math.max(bottom, y + height * .2),
			toX: x,
			toY: y,
			at,
			duration: LAUNCH_DURATION,
			color: launchColor,
			seed: `${input.seed}:${shot.id}:${key}:launch`
		});
	};
	const shape = (spec) => spec.kind === "ring" || spec.kind === "willow-ring" || spec.kind === "heart" || spec.kind === "star" ? {
		squash: spec.kind === "ring" ? .4 + random() * .5 : 1,
		rotation: (random() - .5) * .6
	} : {};
	if (shot.isBridge) {
		const from = timing.start + .15;
		const to = timing.end - .3;
		const duration = Math.max(0, to - from);
		const count = Math.max(1, Math.min(10, Math.round(duration / .75)));
		const kinds = profile.burst ? [profile.burst.kind, ...BRIDGE_KINDS] : BRIDGE_KINDS;
		for (let k = 0; k < count; k += 1) {
			const at = from + (count === 1 ? 0 : k / (count - 1) * duration * .85) + random() * .12;
			const kind = kinds[Math.floor(random() * kinds.length)];
			const spec = burstPreset(kind, [
				k % 5,
				(k + 1) % 5,
				(k + 2) % 5
			]);
			if (kind === "mine") {
				const p = locate(width * (.2 + random() * .6), height * .94, at);
				bursts.push({
					x: p.x,
					y: p.y,
					at,
					spec,
					seed: `${input.seed}:${shot.id}:b${k}`,
					scale: .8 + random() * .3
				});
				continue;
			}
			const p = locate(width * (.15 + random() * .7), height * (.14 + random() * .34), at);
			bursts.push({
				x: p.x,
				y: p.y,
				at,
				spec,
				seed: `${input.seed}:${shot.id}:b${k}`,
				scale: .55 + random() * .4,
				...shape(spec)
			});
			if (tuning.launches) launchTo(p.x, p.y, at, `b${k}`);
		}
		bursts.sort((a, b) => a.at - b.at);
		return {
			bursts,
			launches,
			mains: [...bursts]
		};
	}
	const bounds = text?.bounds ?? {
		x: -region.w * width / 2,
		y: -region.h * height / 2,
		width: region.w * width,
		height: region.h * height
	};
	const centerX = bounds.x + bounds.width / 2;
	const centerY = bounds.y + bounds.height / 2;
	const mains = [];
	const main = profile.burst;
	if (main) {
		const radius = main.radius * unit;
		const at = timing.enterAt;
		const key = `${input.seed}:${shot.id}:main`;
		const minY = height * .12 - region.cy * height;
		const maxX = width * .42;
		const points = [];
		if (main.kind === "mine") (profile.burstAt === "sides" ? [.25, .75] : [.3 + random() * .4]).forEach((x, k) => points.push({
			x: x * width - region.cx * width,
			y: height * .94 - region.cy * height,
			at: at + k * .15
		}));
		else if (profile.burstAt === "behind") points.push({
			x: centerX + (random() - .5) * bounds.width * .15,
			y: centerY - radius * .15,
			at
		});
		else if (profile.burstAt === "above") points.push({
			x: centerX + (random() - .5) * bounds.width * .3,
			y: Math.max(minY, bounds.y - radius * .45),
			at
		});
		else if (profile.burstAt === "sides") {
			const dx = Math.min(maxX, bounds.width / 2 + radius * .35);
			points.push({
				x: centerX - dx,
				y: Math.max(minY, centerY - radius * .3),
				at
			});
			points.push({
				x: centerX + dx,
				y: Math.max(minY, centerY - radius * .3),
				at: at + .15
			});
		} else {
			const settled = timing.enterAt + .6;
			const p = locate(width * (.2 + random() * .6), height * (.12 + random() * .22), settled);
			points.push({
				x: p.x,
				y: p.y,
				at
			});
		}
		points.forEach((point, k) => {
			const x = Math.max(-region.cx * width + width * .06, Math.min(width * (1 - region.cx) - width * .06, point.x));
			const event = {
				x,
				y: point.y,
				at: point.at,
				spec: main,
				seed: `${key}${k}`,
				scale: 1,
				...shape(main)
			};
			bursts.push(event);
			mains.push(event);
			if (withLaunch && main.kind !== "mine") launchTo(x, point.y, point.at, `main${k}`);
		});
	}
	if (text) {
		const glyphs = text.anchors(timing.enterAt).map((anchor, k) => ({
			anchor,
			k
		})).filter(({ anchor }) => !anchor.blank);
		const sung = profile.sungBurst;
		if (sung) thin(glyphs.filter(({ anchor }) => anchor.sungAt >= timing.enterAt && anchor.sungAt < timing.exitAt), MAX_SUNG_BURSTS).forEach(({ anchor, k }, n) => {
			const now = text.anchors(anchor.sungAt)[k] ?? anchor;
			const p = toShot(text.view, now.x, now.y);
			const colors = sung.colors.length > 0 ? sung.colors.map((_, j) => sung.colors[(j + n) % sung.colors.length]) : [n];
			bursts.push({
				x: p.x,
				y: p.y - now.size * .1,
				at: anchor.sungAt,
				spec: {
					...sung,
					colors
				},
				seed: `${input.seed}:${shot.id}:sung${k}`,
				scale: Math.max(.6, Math.min(1.6, now.size / (unit * .1)))
			});
		});
		if (profile.text.exit === "dissolve") {
			const chosen = thin(glyphs, MAX_DISSOLVE_BURSTS);
			const step = Math.min(.05, timing.exitDuration * .6 / Math.max(chosen.length, 1));
			chosen.forEach(({ k }, n) => {
				const at = timing.exitAt + n * step;
				const now = text.anchors(at)[k];
				if (!now) return;
				const p = toShot(text.view, now.x, now.y);
				bursts.push({
					x: p.x,
					y: p.y,
					at,
					spec: DISSOLVE_SPARK,
					seed: `${input.seed}:${shot.id}:dissolve${k}`,
					scale: 1
				});
			});
		}
	}
	bursts.sort((a, b) => a.at - b.at);
	return {
		bursts,
		launches,
		mains
	};
};
//#endregion
//#region src/components/visualizer/hanabi/hanabiSceneEntry.ts
/** 整首歌的旋转方向（按程序种子定）：每段从这个方向起转，段落转场也朝它转。 */
var hanabiSpinDirection = (programSeed) => hashVisualizerSeed(`${programSeed}:spin-direction`) % 2 === 0 ? 1 : -1;
/** 模糊低于这个强度就摘掉 filter：一个挂着不用的 filter 也要多一次整屏离屏渲染。 */
var BLUR_EPSILON = .3;
/** 建一个段落场景（排版这一段的全部歌词；字形图集到镜头快出场时才画，见 scene.prepare）。 */
var buildHanabiSceneEntry = (pixi, context, index) => {
	const { width, height, program } = context;
	const paragraph = program.paragraphs[index];
	const lineMap = new Map(paragraph.lineIndices.map((lineIndex, k) => [lineIndex, paragraph.lines[k]]));
	const shots = paragraph.shots.map((shot) => ({
		id: shot.id,
		profile: resolveShotProfile(shot),
		startTime: shot.startTime,
		endTime: shot.endTime,
		isBridge: shot.isBridge,
		line: shot.isBridge ? null : shotLine(lineMap, shot.slices)
	}));
	if (shots.length === 0) shots.push({
		id: paragraph.id,
		profile: resolveShotProfile({ kind: "" }),
		startTime: paragraph.startTime,
		endTime: paragraph.endTime,
		isBridge: true,
		line: null
	});
	const scene = createHanabiScene(pixi, {
		width,
		height,
		resolution: context.resolution,
		seed: `${program.seed}:${paragraph.id}`,
		theme: context.theme,
		tuning: context.tuning,
		shots,
		startTime: paragraph.startTime,
		endTime: paragraph.endTime,
		textures: context.textures,
		exitStart: paragraph.transitionOut?.startTime ?? null,
		motifs: context.motifs,
		icons: context.icons,
		spinDirection: hanabiSpinDirection(program.seed),
		opening: index === 0 && context.songTitle ? {
			title: context.songTitle,
			artist: context.songArtist
		} : null
	});
	scene.setLayerVisibility({
		graphics: true,
		text: context.showText,
		mid: false
	});
	const holder = new pixi.Container();
	holder.addChild(scene.view);
	holder.pivot.set(width / 2, height / 2);
	holder.position.set(width / 2, height / 2);
	holder.zIndex = index;
	return {
		index,
		scene,
		holder,
		blur: null
	};
};
/** 套转场帧：透明度、以画面中心为原点的缩放与旋转、纵向位移、模糊（按需挂 / 摘）。 */
var applyHanabiLayerFrame = (pixi, entry, frame, size, blurResolution) => {
	entry.holder.alpha = frame.alpha;
	entry.holder.scale.set(frame.scale);
	entry.holder.position.set(size.width / 2, size.height / 2 + frame.y * size.height);
	entry.holder.rotation = frame.rotation;
	if (frame.blur > BLUR_EPSILON) {
		if (!entry.blur) {
			entry.blur = new pixi.BlurFilter({
				strength: frame.blur,
				quality: 3,
				resolution: blurResolution
			});
			entry.blur.antialias = "inherit";
		}
		entry.blur.strength = frame.blur;
		if (!entry.holder.filters?.includes(entry.blur)) {
			entry.holder.filterArea ??= new pixi.Rectangle(-size.width, -size.height, size.width * 3, size.height * 3);
			entry.holder.filters = [entry.blur];
		}
	} else if (entry.holder.filters?.length) entry.holder.filters = [];
};
var destroyHanabiSceneEntry = (entry) => {
	entry.holder.parent?.removeChild(entry.holder);
	entry.holder.filters = [];
	entry.blur?.destroy();
	entry.blur = null;
	entry.holder.removeChild(entry.scene.view);
	entry.scene.destroy();
	entry.holder.destroy();
};
//#endregion
//#region src/components/visualizer/hanabi/hanabiSceneFrames.ts
var IDLE = {
	alpha: 1,
	scale: 1,
	blur: 0,
	y: 0,
	rotation: 0
};
var smooth = (value) => {
	const t = Math.min(1, Math.max(0, value));
	return t * t * (3 - 2 * t);
};
/** beyondBoundary：边界之后还在淡出的旧段落，出场进度接着走过 1（上升转场的旧画面接着滑走，不在边界上停住）。 */
var exitFrameOf = (program, index, time, beyondBoundary = false) => {
	const out = program.paragraphs[index]?.transitionOut;
	if (!out || time < out.startTime) return IDLE;
	const progress = (time - out.startTime) / Math.max(out.endTime - out.startTime, .001);
	return HANABI_TRANSITIONS[out.kind].resolveFrame("exit", beyondBoundary ? progress : Math.min(progress, 1));
};
/** transitionsEnabled 为 false（静态模式）时段落之间硬切。没有段落时 layers 为空。 */
var resolveHanabiSceneFrames = (program, time, transitionsEnabled) => {
	if (program.paragraphs.length === 0) return {
		activeIndex: -1,
		layers: []
	};
	const activeIndex = findHanabiParagraphIndexAtTime(program, time);
	if (!transitionsEnabled) return {
		activeIndex,
		layers: [{
			index: activeIndex,
			...IDLE
		}]
	};
	const paragraph = program.paragraphs[activeIndex];
	const current = exitFrameOf(program, activeIndex, time);
	const layers = [];
	const previousOut = activeIndex > 0 ? program.paragraphs[activeIndex - 1].transitionOut : null;
	if (previousOut) {
		const enterDuration = resolveHanabiEnterDuration(previousOut.kind, previousOut.startTime, previousOut.endTime);
		const progress = (time - paragraph.startTime) / enterDuration;
		if (progress >= 0 && progress < 1) {
			const enter = HANABI_TRANSITIONS[previousOut.kind].resolveFrame("enter", progress);
			const weight = smooth(progress);
			const leaving = exitFrameOf(program, activeIndex - 1, time, true);
			if (leaving.alpha * (1 - weight) > .002) layers.push({
				index: activeIndex - 1,
				...leaving,
				alpha: leaving.alpha * (1 - weight)
			});
			layers.push({
				index: activeIndex,
				alpha: Math.min(enter.alpha, weight) * current.alpha,
				scale: enter.scale * current.scale,
				blur: Math.max(enter.blur, current.blur),
				y: enter.y + current.y,
				rotation: enter.rotation + current.rotation
			});
			return {
				activeIndex,
				layers
			};
		}
	}
	layers.push({
		index: activeIndex,
		...current
	});
	return {
		activeIndex,
		layers
	};
};
//#endregion
//#region src/components/visualizer/hanabi/hanabiSky.ts
var hslOfHex = (hex) => {
	const r = (hex >> 16 & 255) / 255;
	const g = (hex >> 8 & 255) / 255;
	const b = (hex & 255) / 255;
	const max = Math.max(r, g, b);
	const min = Math.min(r, g, b);
	const l = (max + min) / 2;
	if (max === min) return [
		0,
		0,
		l
	];
	const d = max - min;
	const s = l > .5 ? d / (2 - max - min) : d / (max + min);
	return [
		(max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4) / 6,
		s,
		l
	];
};
var cssOfHsl = ([h, s, l]) => `hsl(${(h % 1 + 1) % 1 * 360}deg ${s * 100}% ${l * 100}%)`;
/** 色相沿最短方向往 target 转 amount。 */
var leanHue = (from, to, amount) => {
	let delta = to - from;
	if (delta > .5) delta -= 1;
	if (delta < -.5) delta += 1;
	return from + delta * amount;
};
/** 夜空的四个色标（自上而下）；主题强调色没有色相（灰、黑白主题）时保持原样。 */
var resolveHanabiSkyStops = (theme) => {
	const [hue, saturation] = hslOfHex(hexOfCss(theme.accentColor, 16743050));
	const lean = (base) => saturation < .2 ? base : leanHue(base, hue, .3);
	return [
		{
			at: 0,
			color: cssOfHsl([
				lean(.66),
				.62,
				.06
			])
		},
		{
			at: .45,
			color: cssOfHsl([
				lean(.7),
				.5,
				.11
			])
		},
		{
			at: .82,
			color: cssOfHsl([
				lean(.8),
				.48,
				.19
			])
		},
		{
			at: 1,
			color: cssOfHsl([
				lean(.9),
				.55,
				.27
			])
		}
	];
};
var paintSky = (theme) => {
	const canvas = document.createElement("canvas");
	canvas.width = 4;
	canvas.height = 512;
	const context = canvas.getContext("2d");
	const gradient = context.createLinearGradient(0, 0, 0, canvas.height);
	resolveHanabiSkyStops(theme).forEach((stop) => gradient.addColorStop(stop.at, stop.color));
	context.fillStyle = gradient;
	context.fillRect(0, 0, canvas.width, canvas.height);
	return canvas;
};
var HanabiSkyLayer = class {
	constructor(pixi) {
		this.pixi = pixi;
		this.texture = null;
		this.theme = null;
		this.view = new pixi.Container();
		this.sprite = new pixi.Sprite();
		this.view.addChild(this.sprite);
	}
	/** 每帧调用：主题变了才重画渐变，尺寸与不透明度直接改。 */
	update(theme, alpha, width, height) {
		this.view.visible = alpha > .002;
		if (!this.view.visible) return;
		if (theme !== this.theme) {
			this.theme = theme;
			const previous = this.texture;
			this.texture = this.pixi.Texture.from(paintSky(theme));
			this.sprite.texture = this.texture;
			previous?.destroy(true);
		}
		this.sprite.width = width;
		this.sprite.height = height;
		this.view.alpha = alpha;
	}
	destroy() {
		this.texture?.destroy(true);
		this.texture = null;
		this.view.destroy({ children: true });
	}
};
//#endregion
//#region src/components/visualizer/hanabi/mg/textures.ts
var canvasOf = (width, height) => {
	const canvas = document.createElement("canvas");
	canvas.width = width;
	canvas.height = height;
	return {
		canvas,
		context: canvas.getContext("2d")
	};
};
var WHITE = (alpha) => `rgba(255,255,255,${alpha})`;
/** 实心小圆：边缘留一像素的软边抗锯齿。 */
var drawDot = (size) => {
	const { canvas, context } = canvasOf(size, size);
	const r = size / 2;
	const gradient = context.createRadialGradient(r, r, 0, r, r, r);
	gradient.addColorStop(0, WHITE(1));
	gradient.addColorStop(Math.max(0, 1 - 2 / r), WHITE(1));
	gradient.addColorStop(1, WHITE(0));
	context.fillStyle = gradient;
	context.fillRect(0, 0, size, size);
	return canvas;
};
/** 柔边光点：很亮的小芯 + 迅速衰减的光晕（星头、闪光、烟雾都用它）。 */
var drawGlow = (size) => {
	const { canvas, context } = canvasOf(size, size);
	const r = size / 2;
	const gradient = context.createRadialGradient(r, r, 0, r, r, r);
	gradient.addColorStop(0, WHITE(1));
	gradient.addColorStop(.1, WHITE(.95));
	gradient.addColorStop(.22, WHITE(.55));
	gradient.addColorStop(.42, WHITE(.18));
	gradient.addColorStop(.7, WHITE(.05));
	gradient.addColorStop(1, WHITE(0));
	context.fillStyle = gradient;
	context.fillRect(0, 0, size, size);
	return canvas;
};
/** 四角星：四条内凹的尖芒（MG 的干净几何）+ 小小的柔光芯。 */
var drawStar4 = (size) => {
	const { canvas, context } = canvasOf(size, size);
	const c = size / 2;
	const r = size * .48;
	const halo = context.createRadialGradient(c, c, 0, c, c, r * .5);
	halo.addColorStop(0, WHITE(.9));
	halo.addColorStop(1, WHITE(0));
	context.fillStyle = halo;
	context.fillRect(0, 0, size, size);
	const pinch = r * .1;
	context.fillStyle = WHITE(1);
	context.beginPath();
	context.moveTo(c, c - r);
	context.quadraticCurveTo(c + pinch, c - pinch, c + r, c);
	context.quadraticCurveTo(c + pinch, c + pinch, c, c + r);
	context.quadraticCurveTo(c - pinch, c + pinch, c - r, c);
	context.quadraticCurveTo(c - pinch, c - pinch, c, c - r);
	context.closePath();
	context.fill();
	return canvas;
};
/** 纵向拖尾：上亮下暗（不到零，接成一串时不起珠子），横向软边。 */
var drawStreak = (width, height) => {
	const { canvas, context } = canvasOf(width, height);
	const vertical = context.createLinearGradient(0, 0, 0, height);
	vertical.addColorStop(0, WHITE(1));
	vertical.addColorStop(.6, WHITE(.6));
	vertical.addColorStop(1, WHITE(.28));
	context.fillStyle = vertical;
	context.fillRect(0, 0, width, height);
	context.globalCompositeOperation = "destination-in";
	const horizontal = context.createLinearGradient(0, 0, width, 0);
	horizontal.addColorStop(0, WHITE(0));
	horizontal.addColorStop(.3, WHITE(.85));
	horizontal.addColorStop(.5, WHITE(1));
	horizontal.addColorStop(.7, WHITE(.85));
	horizontal.addColorStop(1, WHITE(0));
	context.fillStyle = horizontal;
	context.fillRect(0, 0, width, height);
	return canvas;
};
/** 细圆环（冲击波、散景的边）。 */
var drawRing = (size) => {
	const { canvas, context } = canvasOf(size, size);
	const c = size / 2;
	const line = Math.max(1.5, size * .05);
	context.strokeStyle = WHITE(1);
	context.lineWidth = line;
	context.beginPath();
	context.arc(c, c, c - line, 0, Math.PI * 2);
	context.stroke();
	return canvas;
};
/** 实心方块：彩纸、网点、线条（拉伸成细长条就是一条硬边线）。 */
var drawSquare = (size) => {
	const { canvas, context } = canvasOf(size, size);
	context.fillStyle = WHITE(1);
	context.fillRect(0, 0, size, size);
	return canvas;
};
/** 三角碎片：等边三角形，重心在纹理中心。 */
var drawTriangle = (size) => {
	const { canvas, context } = canvasOf(size, size);
	const c = size / 2;
	const r = size * .48;
	context.fillStyle = WHITE(1);
	context.beginPath();
	for (let i = 0; i < 3; i += 1) {
		const a = -Math.PI / 2 + i * Math.PI * 2 / 3;
		const x = c + Math.cos(a) * r;
		const y = c + Math.sin(a) * r * 1 + r * .12;
		if (i === 0) context.moveTo(x, y);
		else context.lineTo(x, y);
	}
	context.closePath();
	context.fill();
	return canvas;
};
/** 樱花瓣：上宽下尖，顶端一个小缺口。 */
var drawPetal = (width, height) => {
	const { canvas, context } = canvasOf(width, height);
	const cx = width / 2;
	const top = height * .06;
	const bottom = height * .96;
	const notch = height * .16;
	context.fillStyle = WHITE(1);
	context.beginPath();
	context.moveTo(cx, bottom);
	context.bezierCurveTo(cx - width * .62, height * .62, cx - width * .5, top, cx - width * .14, top);
	context.lineTo(cx, top + notch);
	context.lineTo(cx + width * .14, top);
	context.bezierCurveTo(cx + width * .5, top, cx + width * .62, height * .62, cx, bottom);
	context.closePath();
	context.fill();
	return canvas;
};
var createHanabiTextures = (pixi, resolution) => {
	const scale = Math.max(.5, Math.min(4, resolution || 1));
	const px = (base) => Math.max(4, Math.min(1024, Math.round(base * scale)));
	const make = (canvas) => pixi.Texture.from(canvas);
	const textures = {
		dot: make(drawDot(px(32))),
		glow: make(drawGlow(px(96))),
		star4: make(drawStar4(px(96))),
		streak: make(drawStreak(px(16), px(128))),
		ring: make(drawRing(px(160))),
		square: make(drawSquare(px(8))),
		triangle: make(drawTriangle(px(48))),
		petal: make(drawPetal(px(32), px(44)))
	};
	return {
		...textures,
		destroy: () => Object.values(textures).forEach((texture) => texture.destroy(true))
	};
};
//#endregion
//#region src/components/visualizer/hanabi/overlay.ts
var buildHanabiOverlay = (pixi, width, height, theme, colorMode, resolution = 1) => {
	const container = new pixi.Container();
	const palette = resolveHanabiPalette("kawaii", theme, colorMode);
	const unit = Math.min(width, height);
	const padX = Math.max(width * .07, unit * .06);
	const padY = Math.max(height * .08, unit * .06);
	const line = Math.max(1.2, unit / 640);
	const font = resolveThemeFontStack(theme);
	const weight = String(resolveThemeFontWeight(theme, 700));
	const g = new pixi.Graphics();
	const seal = unit * .024;
	const sealX = padX + seal;
	const sealY = padY + seal;
	g.circle(sealX, sealY, seal).fill({
		color: palette.blocks[0],
		alpha: .85
	});
	g.circle(sealX, sealY, seal * 1.28).stroke({
		color: palette.blocks[0],
		width: line,
		alpha: .5
	});
	const sealText = new pixi.Text({
		text: "花火",
		style: new pixi.TextStyle({
			fontFamily: font,
			fontWeight: weight,
			fontSize: seal * .66,
			fill: palette.ink,
			letterSpacing: -seal * .04
		}),
		resolution
	});
	sealText.anchor.set(.5);
	sealText.position.set(sealX, sealY);
	const letterSize = unit * .017;
	const letters = Array.from("HANABI").map((char, i) => {
		const label = new pixi.Text({
			text: char,
			style: new pixi.TextStyle({
				fontFamily: font,
				fontWeight: weight,
				fontSize: letterSize,
				fill: palette.paper
			}),
			resolution
		});
		label.anchor.set(.5);
		label.alpha = .55;
		label.position.set(width - padX, padY + letterSize * (.6 + i * 1.5));
		return label;
	});
	const stemTop = padY + letterSize * 9.6;
	g.moveTo(width - padX, stemTop).lineTo(width - padX, stemTop + unit * .08).stroke({
		color: palette.paper,
		width: line,
		alpha: .35
	});
	const dotY = height - padY;
	palette.sparks.slice(0, 3).forEach((color, i) => {
		g.circle(padX + i * unit * .018, dotY, unit * .0055).fill({
			color,
			alpha: .85
		});
	});
	g.moveTo(padX + unit * .05, dotY).lineTo(padX + unit * .16, dotY).stroke({
		color: palette.paper,
		width: line,
		alpha: .35
	});
	const arm = unit * .035;
	g.moveTo(width - padX - arm, height - padY).lineTo(width - padX, height - padY).lineTo(width - padX, height - padY - arm).stroke({
		color: palette.accent,
		width: line * 1.4,
		alpha: .6
	});
	container.addChild(g, sealText, ...letters);
	return container;
};
//#endregion
//#region src/components/visualizer/hanabi/createHanabiPixiRuntime.ts
/** 场景要重建时等多久（滑块拖动、窗口拖拽缩放时不每帧重建）。 */
var REBUILD_DEBOUNCE_MS = 220;
var MIN_WIDTH = 320;
var MIN_HEIGHT = 240;
/** 夜空不透明度到这里以上，配色按深色底算（纸白字、亮色描边）。 */
var DARK_SKY = .5;
var NIGHT_BACKGROUND = "#0b0d24";
/** 实际的渲染倍率：花火自己的像素密度（resolveHanabiBaseResolution）乘上用户选的分辨率倍数（>1 时封顶 3，见 utils/lyricRenderQuality.ts）。 */
var resolveRenderResolution = (devicePixelRatio, scale) => resolveLyricPixelRatio(resolveHanabiBaseResolution(devicePixelRatio), scale);
var HanabiPixiRuntime = class HanabiPixiRuntime {
	constructor(pixi, options, app) {
		this.pixi = pixi;
		this.options = options;
		this.app = app;
		this.sceneCache = new PixiSceneCache({
			count: () => this.options.song.program.paragraphs.length,
			build: (index) => {
				const entry = this.buildEntry(this.options.song, index);
				this.sceneLayer.addChild(entry.holder);
				return entry;
			},
			destroy: (entry) => destroyHanabiSceneEntry(entry),
			detach: (entry) => entry.holder.parent?.removeChild(entry.holder)
		});
		this.songSwap = new PixiSongSwap({
			stage: (song) => this.stageSong(song),
			commit: (song, staged) => this.commitSong(song, staged),
			discard: (entry) => destroyHanabiSceneEntry(entry)
		});
		this.activeIndex = -1;
		this.destroyed = false;
		this.resizeObserver = null;
		this.width = 0;
		this.height = 0;
		this.renderResolution = 1;
		this.rebuildTimer = null;
		this.rebuildDue = false;
		this.sceneTheme = null;
		this.textures = null;
		this.texturesResolution = 0;
		this.retiredTextures = [];
		this.texturesReleasable = false;
		this.screenBloom = null;
		this.screenBloomArea = null;
		this.beatSource = {
			events: [],
			strength: 0,
			trackScale: 1
		};
		this.renderFrame = () => {
			if (this.destroyed) return;
			const time = this.options.currentTime.get();
			this.songSwap.advance();
			if (this.rebuildDue) {
				this.rebuildDue = false;
				this.songSwap.dropStaged();
				this.clearScenes();
				this.credits.invalidate();
				this.texturesNow();
				if (this.retiredTextures.length > 0) this.texturesReleasable = true;
			}
			const { program, theme } = this.options.song;
			const { tuning } = this.options;
			this.sky.update(theme, tuning.textOnly ? 0 : tuning.sky, this.width, this.height);
			const frames = resolveHanabiSceneFrames(program, time, !this.options.staticMode);
			let builtThisFrame = false;
			if (frames.activeIndex !== this.activeIndex) {
				this.activeIndex = frames.activeIndex;
				this.sceneCache.prune(frames.activeIndex, new Set(frames.layers.map((layer) => layer.index)));
			}
			frames.layers.forEach((layer) => {
				if (!this.sceneCache.has(layer.index)) {
					this.sceneCache.ensure(layer.index);
					builtThisFrame = true;
				}
			});
			const creditsFrame = this.credits.resolveFrame(time, program, this.options.metadata);
			if (!builtThisFrame && !this.songSwap.active) {
				const next = frames.activeIndex + 1;
				const previous = frames.activeIndex - 1;
				if (this.sceneCache.hasRetired) this.sceneCache.drainRetired();
				else if (this.prepareShots(time)) {} else if (next < program.paragraphs.length && !this.sceneCache.has(next)) this.sceneCache.ensure(next);
				else if (this.credits.needsBuild(time, program, this.options.metadata)) this.credits.build(this.creditBuildContext(theme));
				else if (previous >= 0 && !this.sceneCache.has(previous)) this.sceneCache.ensure(previous);
			}
			if (creditsFrame.active && !this.credits.built && this.credits.hasMetadata(this.options.metadata)) this.credits.build(this.creditBuildContext(theme));
			this.releaseRetiredTextures();
			const beats = this.readBeatSource();
			this.applyBeatPulse();
			this.applyScreenBloom(time);
			const lyricAlpha = creditsFrame.active ? creditsFrame.lyricAlpha : 1;
			const lyricBlur = creditsFrame.active ? creditsFrame.lyricBlur : 0;
			const blurResolution = this.renderResolution * .5;
			const spinTurn = tuning.textOnly ? 0 : tuning.spin * hanabiSpinDirection(program.seed);
			this.sceneCache.forEach((entry, index) => {
				const layer = frames.layers.find((candidate) => candidate.index === index);
				const alpha = (layer?.alpha ?? 0) * lyricAlpha;
				entry.holder.visible = alpha > .002;
				if (!entry.holder.visible || !layer) return;
				entry.scene.update(time, beats);
				applyHanabiLayerFrame(this.pixi, entry, {
					alpha,
					scale: layer.scale,
					blur: Math.max(layer.blur, lyricBlur),
					y: layer.y,
					rotation: layer.rotation * spinTurn
				}, {
					width: this.width,
					height: this.height
				}, blurResolution);
			});
			this.credits.update(time, creditsFrame, this.width, this.height);
		};
	}
	static async create(options) {
		const pixi = await loadPixi();
		const contextOptions = {
			backgroundAlpha: 0,
			antialias: options.antialias,
			powerPreference: "high-performance"
		};
		const context = await makePixiContext(pixi, contextOptions, options.signal);
		const app = new pixi.Application();
		const width = Math.max(options.host.clientWidth, MIN_WIDTH);
		const height = Math.max(options.host.clientHeight, MIN_HEIGHT);
		const resolution = resolveRenderResolution(window.devicePixelRatio, options.renderScale);
		await app.init({
			width,
			height,
			...contextOptions,
			...context,
			autoDensity: true,
			resolution,
			autoStart: false,
			sharedTicker: false,
			preference: "webgl"
		});
		if (app.renderer.type !== pixi.RendererType.WEBGL) {
			app.destroy({ removeView: true });
			throw new Error("Hanabi requires WebGL");
		}
		const gl = app.renderer.gl;
		if (gl) setHanabiGlyphTextureLimit(gl.getParameter(gl.MAX_TEXTURE_SIZE));
		const runtime = new HanabiPixiRuntime(pixi, options, app);
		runtime.renderResolution = resolution;
		runtime.sky = new HanabiSkyLayer(pixi);
		runtime.sceneLayer = new pixi.Container();
		runtime.sceneLayer.sortableChildren = true;
		runtime.overlayLayer = new pixi.Container();
		runtime.credits = new HanabiCreditsLayer(pixi);
		app.stage.addChild(runtime.sky.view, runtime.sceneLayer, runtime.credits.holder, runtime.overlayLayer);
		if (options.signal?.aborted) {
			runtime.destroy();
			throw new DOMException("Hanabi runtime creation was cancelled", "AbortError");
		}
		await runtime.install();
		if (options.signal?.aborted) {
			runtime.destroy();
			throw new DOMException("Hanabi runtime creation was cancelled", "AbortError");
		}
		return runtime;
	}
	/** 第一帧分几步做（同绘光）：建上下文后另起一个任务建第一个场景并链接着色器，之后画布才放上页面。 */
	async install() {
		await new Promise((resolve) => {
			window.setTimeout(resolve);
		});
		if (this.options.signal?.aborted) return;
		this.resizeToHost(true);
		this.renderFrame();
		await linkPixiPrograms(this.pixi, this.app.renderer, this.app.stage, "Hanabi", this.options.signal);
		if (this.options.signal?.aborted) return;
		this.options.host.appendChild(this.app.canvas);
		this.app.canvas.style.cssText = "width:100%;height:100%;display:block";
		this.app.ticker.add(this.renderFrame);
		this.resizeObserver = new ResizeObserver(() => {
			if (this.destroyed || !this.resizeToHost(false)) return;
			if (this.options.paused) this.renderOnce();
		});
		this.resizeObserver.observe(this.options.host);
		this.app.renderer.render(this.app.stage);
		if (!this.options.paused) this.app.start();
	}
	/** 尺寸没变返回 false。渲染器立刻跟上，场景（尺寸烘焙在里面）防抖重建。 */
	resizeToHost(immediate) {
		if (this.destroyed) return false;
		const width = Math.max(this.options.host.clientWidth, MIN_WIDTH);
		const height = Math.max(this.options.host.clientHeight, MIN_HEIGHT);
		const resolution = resolveRenderResolution(window.devicePixelRatio, this.options.renderScale);
		if (width === this.width && height === this.height && resolution === this.renderResolution) return false;
		this.width = width;
		this.height = height;
		this.renderResolution = resolution;
		this.app.renderer.resize(width, height, resolution);
		this.drawOverlay();
		if (immediate) this.rebuildDue = true;
		else this.scheduleRebuild();
		return true;
	}
	scheduleRebuild() {
		if (this.rebuildTimer !== null) clearTimeout(this.rebuildTimer);
		this.rebuildTimer = setTimeout(() => {
			this.rebuildTimer = null;
			if (this.destroyed) return;
			this.rebuildDue = true;
			if (this.options.paused) this.renderOnce();
		}, REBUILD_DEBOUNCE_MS);
	}
	themeFor(theme) {
		const dark = !this.options.tuning.textOnly && this.options.tuning.sky >= DARK_SKY;
		if (this.sceneTheme?.source !== theme || this.sceneTheme.dark !== dark) this.sceneTheme = {
			source: theme,
			dark,
			theme: dark ? {
				...theme,
				backgroundColor: NIGHT_BACKGROUND
			} : theme
		};
		return this.sceneTheme.theme;
	}
	texturesNow() {
		if (!this.textures || this.texturesResolution !== this.renderResolution) {
			if (this.textures) this.retiredTextures.push(this.textures);
			this.textures = createHanabiTextures(this.pixi, this.renderResolution);
			this.texturesResolution = this.renderResolution;
		}
		return this.textures;
	}
	drawOverlay() {
		destroyPixiContainerChildren(this.overlayLayer);
		const { tuning } = this.options;
		if (!tuning.overlayFrame || tuning.textOnly || this.width === 0) return;
		this.overlayLayer.addChild(buildHanabiOverlay(this.pixi, this.width, this.height, this.themeFor(this.options.song.theme), tuning.colorMode, this.renderResolution));
	}
	buildEntry(song, index) {
		return buildHanabiSceneEntry(this.pixi, {
			width: this.width,
			height: this.height,
			resolution: this.renderResolution,
			program: song.program,
			theme: this.themeFor(song.theme),
			tuning: this.options.tuning,
			textures: this.texturesNow(),
			showText: this.options.showText,
			motifs: this.motifs(),
			songTitle: this.options.metadata.title?.trim() || null,
			songArtist: this.options.metadata.artist?.trim() || null,
			icons: this.iconsFor(song.theme)
		}, index);
	}
	/** 拼贴的字样：曲名在前，再是 HANABI / 花火（没有关键词时重复字用它们）。 */
	motifs() {
		const title = this.options.metadata.title?.trim();
		return [
			...title ? [title] : [],
			"HANABI",
			"花火"
		];
	}
	/** 主题图标里已经加载好的那些（外壳在建运行时与换歌前加载）；一个都没有时拼贴用花。 */
	iconsFor(theme) {
		return resolveLucideIconNames(theme.lyricsIcons);
	}
	clearScenes() {
		this.sceneCache.clear();
		this.activeIndex = -1;
	}
	/**
	* 换下来的纹理只在分辨率变化时出现，而分辨率变化总会跟着一次重建：重建清掉缓存场景与片尾卡之后（换歌换下、
	* 还没销毁完的场景也放完），就没有谁再用它们了。重建之前（防抖期间）旧场景还在画，不能放。
	*/
	releaseRetiredTextures() {
		if (!this.texturesReleasable || this.sceneCache.hasRetired || this.songSwap.active) return;
		this.texturesReleasable = false;
		this.retiredTextures.splice(0).forEach((textures) => textures.destroy());
	}
	/** 缓存里的场景（当前段与预建好的下一段）谁有马上要出场的镜头就备一个；做了返回 true。 */
	prepareShots(time) {
		let done = false;
		this.sceneCache.forEach((entry) => {
			if (!done) done = entry.scene.prepare(time);
		});
		return done;
	}
	/** 「随拍开花」这一帧的输入；节拍表没装好、效果关着、静态模式时为 null。 */
	readBeatSource() {
		if (this.options.staticMode || this.options.tuning.textOnly || !isBeatFxReady()) return null;
		const strength = getBeatEffectStrength(BEAT_EFFECT_IDS.hanabiBeatBursts);
		if (strength <= 0) return null;
		this.beatSource.events = getBeatFxEvents();
		this.beatSource.strength = strength;
		this.beatSource.trackScale = getBeatFxTrackScale();
		return this.beatSource;
	}
	/** 全屏辉光：强度为 0 时摘掉 filter，否则挂上并按画面尺寸固定滤镜区域。 */
	applyScreenBloom(time) {
		const { tuning, song } = this.options;
		const strength = resolveHanabiScreenBloomStrength(tuning.bloom, tuning.chorusBloom, resolveHanabiChorusWeight(song.program.chorus, time));
		if (strength <= .01) {
			if (this.sceneLayer.filters?.length) this.sceneLayer.filters = [];
			return;
		}
		if (!this.screenBloom) {
			this.screenBloom = createBloomFilter(this.pixi, {
				strength,
				threshold: .5,
				knee: .3,
				levels: 5,
				spread: .85,
				tint: [
					1,
					.95,
					.98
				],
				padding: 0
			});
			this.screenBloom.resolution = "inherit";
			this.screenBloom.antialias = "inherit";
			this.screenBloomArea = new this.pixi.Rectangle();
		}
		this.screenBloom.options.strength = strength;
		this.screenBloomArea.x = 0;
		this.screenBloomArea.y = 0;
		this.screenBloomArea.width = this.width;
		this.screenBloomArea.height = this.height;
		this.sceneLayer.filterArea = this.screenBloomArea;
		if (!this.sceneLayer.filters?.includes(this.screenBloom)) this.sceneLayer.filters = [this.screenBloom];
	}
	/** 「随拍推镜」：整个场景层以画面中心推近、左右轻摆；没有拍时复原。 */
	applyBeatPulse() {
		const strength = this.options.staticMode || this.options.tuning.textOnly || !isBeatFxReady() ? 0 : getBeatEffectStrength(BEAT_EFFECT_IDS.hanabiBeatPulse);
		this.sceneLayer.pivot.set(this.width / 2, this.height / 2);
		this.sceneLayer.position.set(this.width / 2, this.height / 2);
		if (strength <= 0) {
			this.sceneLayer.scale.set(1);
			this.sceneLayer.rotation = 0;
			return;
		}
		const clock = getBeatFxIntensities();
		const pulse = resolveHanabiBeatPulse(rescaleBeatEnvelope(beatImpact.get(), clock.beat, strength), rescaleBeatEnvelope(downbeatImpact.get(), clock.downbeat, strength), getBeatFxRotationSign());
		this.sceneLayer.scale.set(pulse.scale);
		this.sceneLayer.rotation = pulse.rotation;
	}
	creditBuildContext(theme) {
		return {
			width: this.width,
			height: this.height,
			resolution: this.renderResolution,
			theme: this.themeFor(theme),
			metadata: this.options.metadata,
			tuning: this.options.tuning,
			textures: this.texturesNow(),
			icons: this.iconsFor(theme)
		};
	}
	renderOnce() {
		if (this.destroyed || !this.app.canvas.isConnected) return;
		this.renderFrame();
		if (this.destroyed) return;
		this.app.renderer.render(this.app.stage);
	}
	/**
	* 换歌：新歌当前段落的场景在第一帧建好（旧歌还在画），第二帧切过去；换下的场景之后一帧销毁一个。
	* 不是真正的换歌（同一个 seed：主题改了、歌词晚到）、暂停中、还没有画面时直接替换。
	*/
	swapSong(next, signal) {
		if (this.destroyed) return Promise.resolve();
		if (next.seed === this.options.song.seed || this.songSwap.active || this.width === 0 || this.sceneCache.size === 0 || this.options.paused || signal?.aborted) {
			this.commitSong(next, null);
			if (this.options.paused) this.renderOnce();
			return Promise.resolve();
		}
		return this.songSwap.begin(next, signal);
	}
	/** 交接的第一帧：离屏建好新歌当前段落的场景（不进缓存，旧歌的场景被换下时它不受影响）。 */
	stageSong(song) {
		const index = findHanabiParagraphIndexAtTime(song.program, this.options.currentTime.get());
		if (index < 0 || index >= song.program.paragraphs.length) return null;
		const entry = this.buildEntry(song, index);
		entry.holder.visible = false;
		this.sceneLayer.addChild(entry.holder);
		return entry;
	}
	commitSong(next, staged) {
		const themeChanged = next.theme !== this.options.song.theme;
		this.options.song = next;
		if (staged) {
			this.sceneCache.retireAll();
			this.sceneCache.adopt(staged.index, staged);
			this.activeIndex = staged.index;
		} else this.clearScenes();
		this.credits.invalidate();
		if (themeChanged) this.drawOverlay();
	}
	/** 就地应用 tuning：夜空每帧现读，画框按需重画，烘焙进场景的字段（含夜空深浅换配色）防抖重建。 */
	setTuning(tuning) {
		if (this.destroyed || tuning === this.options.tuning) return;
		const previous = this.options.tuning;
		this.options.tuning = tuning;
		const darkChanged = previous.sky >= DARK_SKY !== tuning.sky >= DARK_SKY;
		if (changedHanabiKeys(previous, tuning, HANABI_OVERLAY_KEYS) || darkChanged) this.drawOverlay();
		if (requiresHanabiSceneRebuild(previous, tuning) || darkChanged) this.scheduleRebuild();
		if (this.options.paused) this.renderOnce();
	}
	/** 就地换分辨率倍数：同窗口缩放，渲染器立刻跟上，场景（字形图集、粒子纹理按分辨率画）防抖重建。 */
	setRenderScale(scale) {
		if (this.destroyed || scale === this.options.renderScale) return;
		this.options.renderScale = scale;
		if (this.width === 0) return;
		if (this.resizeToHost(false) && this.options.paused) this.renderOnce();
	}
	setShowText(showText) {
		if (this.destroyed || showText === this.options.showText) return;
		this.options.showText = showText;
		const apply = (entry) => entry.scene.setLayerVisibility({
			graphics: true,
			text: showText,
			mid: false
		});
		this.sceneCache.forEach(apply);
		if (this.songSwap.staged) apply(this.songSwap.staged);
		if (this.options.paused) this.renderOnce();
	}
	setStaticMode(staticMode) {
		if (this.destroyed || staticMode === this.options.staticMode) return;
		this.options.staticMode = staticMode;
		if (this.options.paused) this.renderOnce();
	}
	setSongMetadata(metadata) {
		if (this.destroyed) return;
		const current = this.options.metadata;
		if (current.title === metadata.title && current.artist === metadata.artist && current.album === metadata.album) return;
		const titleChanged = current.title?.trim() !== metadata.title?.trim() || current.artist?.trim() !== metadata.artist?.trim();
		this.options.metadata = { ...metadata };
		this.credits.invalidate();
		if (titleChanged) this.scheduleRebuild();
		if (this.options.paused) this.renderOnce();
	}
	setPaused(paused) {
		if (this.destroyed) return;
		this.options.paused = paused;
		if (paused) {
			this.app.stop();
			this.renderOnce();
		} else this.app.start();
	}
	destroy() {
		if (this.destroyed) return;
		this.destroyed = true;
		this.songSwap.settle(false);
		if (this.rebuildTimer !== null) clearTimeout(this.rebuildTimer);
		this.rebuildTimer = null;
		this.resizeObserver?.disconnect();
		this.resizeObserver = null;
		this.app.stop();
		this.app.ticker.remove(this.renderFrame);
		this.sceneCache.destroyAll();
		this.credits?.destroy();
		this.sky?.destroy();
		if (this.sceneLayer) this.sceneLayer.filters = [];
		this.screenBloom?.destroy();
		this.screenBloom = null;
		if (this.overlayLayer) destroyPixiContainerChildren(this.overlayLayer);
		this.textures?.destroy();
		this.retiredTextures.splice(0).forEach((textures) => textures.destroy());
		this.app.destroy({ removeView: true }, { children: true });
	}
};
//#endregion
export { HanabiPixiRuntime };
