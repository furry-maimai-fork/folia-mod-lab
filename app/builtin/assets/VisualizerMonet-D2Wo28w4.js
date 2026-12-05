import { r as __toESM } from "./rolldown-runtime-DC62tzP2.js";
import { t as require_react } from "./react-DGJh82ui.js";
import { C as Tooltip, M as SettingsKitThemeContext, Mt as require_jsx_runtime, Nt as useTranslation, U as motion, W as AnimatePresence, jt as useConstant } from "./urlBackground-DWGA5EF_.js";
import { i as motionValue } from "./playerBottomBarLayout-58U7Rkdx.js";
import { t as animate } from "./animate-DJqgadDT.js";
import { t as RotateCcw } from "./rotate-ccw-TjzB993q.js";
import { n as mixColors, o as rememberBounded, t as colorWithAlpha } from "./colorMix-18bH04yK.js";
import { _ as DEFAULT_MONET_TUNING } from "./visualizerModes-4mwLQU-i.js";
import { r as getLineRenderEndTime } from "./renderHints-Pal4_3Wz.js";
import { u as resolveLyricPixelRatio } from "./lyricRenderQuality-DBrYt9RT.js";
import { i as resolveSubtitleContentMode } from "./alternateText-DGBAkOyw.js";
import { n as SECONDARY_TRACK_OPACITY } from "./subtitleTrackStyle-g20IPkUQ.js";
import { $ as resolveLucideIcon, At as resolveMonetChromeVisibility, C as resolveMonetWordStatus, D as resolveTokenColorMap, E as prepareWordColorMatchers, F as resolveThemeFontStack, I as resolveThemeFontWeight, Jr as useMotionValueEvent, Kr as useTransform, L as resolveThemeTranslationFontStack, S as resolveMonetSweepEnd, T as buildWordColorRangesFromMatchers, X as useLucideIcons, Z as getLucideIconStatus, Zn as progressSince, _ as measureMonetLineLayout, b as resolveMonetLyricContext, d as MONET_ROW_BASE_MAX_WIDTH_PX, f as buildMonetDisplayTokens, g as measureMonetGraphemeOffsets, h as clearMonetMeasurementCaches, m as buildMonetVisibleLineEntries, p as buildMonetLayoutCacheKey, qr as useMotionValue, v as resolveClampFontPx, x as resolveMonetSweepEdgeSoftness, y as resolveMonetLargeScreenScale } from "./stage-C42M-yc4.js";
import { a as useVisualizerRuntime } from "./runtime-C_wMBAjk.js";
import { t as VisualizerShell } from "./VisualizerShell-CqJ8Qjs5.js";
import { t as useLyricRenderQuality } from "./useLyricRenderQuality-CpNq8ev9.js";
import { t as resolveLyricTextDirection } from "./textDirection-Bd7csl2R.js";
//#region node_modules/framer-motion/dist/es/gestures/drag/use-drag-controls.mjs
/**
* Can manually trigger a drag gesture on one or more `drag`-enabled `motion` components.
*
* ```jsx
* const dragControls = useDragControls()
*
* function startDrag(event) {
*   dragControls.start(event, { snapToCursor: true })
* }
*
* return (
*   <>
*     <div onPointerDown={startDrag} />
*     <motion.div drag="x" dragControls={dragControls} />
*   </>
* )
* ```
*
* @public
*/
var DragControls = class {
	constructor() {
		this.componentControls = /* @__PURE__ */ new Set();
	}
	/**
	* Subscribe a component's internal `VisualElementDragControls` to the user-facing API.
	*
	* @internal
	*/
	subscribe(controls) {
		this.componentControls.add(controls);
		return () => this.componentControls.delete(controls);
	}
	/**
	* Start a drag gesture on every `motion` component that has this set of drag controls
	* passed into it via the `dragControls` prop.
	*
	* ```jsx
	* dragControls.start(e, {
	*   snapToCursor: true
	* })
	* ```
	*
	* @param event - PointerEvent
	* @param options - Options
	*
	* @public
	*/
	start(event, options) {
		this.componentControls.forEach((controls) => {
			controls.start(event.nativeEvent || event, options);
		});
	}
	/**
	* Cancels a drag gesture.
	*
	* ```jsx
	* dragControls.cancel()
	* ```
	*
	* @public
	*/
	cancel() {
		this.componentControls.forEach((controls) => {
			controls.cancel();
		});
	}
	/**
	* Stops a drag gesture.
	*
	* ```jsx
	* dragControls.stop()
	* ```
	*
	* @public
	*/
	stop() {
		this.componentControls.forEach((controls) => {
			controls.stop();
		});
	}
};
var createDragControls = () => new DragControls();
/**
* Usually, dragging is initiated by pressing down on a `motion` component with a `drag` prop
* and moving it. For some use-cases, for instance clicking at an arbitrary point on a video scrubber, we
* might want to initiate that dragging from a different component than the draggable one.
*
* By creating a `dragControls` using the `useDragControls` hook, we can pass this into
* the draggable component's `dragControls` prop. It exposes a `start` method
* that can start dragging from pointer events on other components.
*
* ```jsx
* const dragControls = useDragControls()
*
* function startDrag(event) {
*   dragControls.start(event, { snapToCursor: true })
* }
*
* return (
*   <>
*     <div onPointerDown={startDrag} />
*     <motion.div drag="x" dragControls={dragControls} />
*   </>
* )
* ```
*
* @public
*/
function useDragControls() {
	return useConstant(createDragControls);
}
//#endregion
//#region src/hooks/useElementWidth.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
/**
* Returns the observed border-box width of `ref`, or 0 before the first measurement.
*
* Reading `window.innerWidth` during render is both unreactive — nothing re-renders on resize — and
* wrong for an embedded renderer, where a small preview on a large display would size itself from
* the display. Observe the container instead and let the caller decide its fallback.
*/
var useElementWidth = (ref) => {
	const [width, setWidth] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
		const node = ref.current;
		if (!node) return;
		const updateWidth = () => {
			const nextWidth = Math.round(node.clientWidth);
			setWidth((current) => current === nextWidth ? current : nextWidth);
		};
		updateWidth();
		if (typeof ResizeObserver === "undefined") return;
		const observer = new ResizeObserver(updateWidth);
		observer.observe(node);
		return () => observer.disconnect();
	}, [ref]);
	return width;
};
//#endregion
//#region src/components/visualizer/monet/AudioOverlay.tsx
var import_jsx_runtime = require_jsx_runtime();
var BAR_COUNT = 72;
var MIN_RAW_SPECTRUM_BIN = 6;
var buildSpectrumAnchors = (bands) => {
	const [bass, lowMid, mid, vocal, treble] = bands;
	return [
		bass * 1.08,
		bass * .96,
		bass * .74 + lowMid * .26,
		lowMid,
		lowMid * .58 + mid * .42,
		mid,
		mid * .42 + vocal * .58,
		vocal,
		vocal * .48 + treble * .52,
		treble,
		treble * .82
	].map((value) => Math.max(0, Math.min(1, value)));
};
var sampleSpectrumProfile = (bands, normalizedIndex) => {
	const clampedIndex = Math.max(0, Math.min(1, normalizedIndex));
	const anchors = buildSpectrumAnchors(bands);
	const scaledIndex = Math.log10(1 + clampedIndex * 9) * (anchors.length - 1);
	const lowerIndex = Math.floor(scaledIndex);
	const upperIndex = Math.min(lowerIndex + 1, anchors.length - 1);
	const interpolation = scaledIndex - lowerIndex;
	const lowerValue = anchors[lowerIndex] ?? 0;
	const interpolated = lowerValue + ((anchors[upperIndex] ?? lowerValue) - lowerValue) * interpolation;
	const contour = .92 + Math.sin(clampedIndex * Math.PI * 3.4 - Math.PI * .3) * .08 + Math.sin(clampedIndex * Math.PI * 9.2 + Math.PI * .2) * .035;
	return Math.max(0, Math.min(1, interpolated * contour));
};
var sampleRawSpectrumProfile = (rawSpectrum, normalizedIndex) => {
	if (rawSpectrum.length <= MIN_RAW_SPECTRUM_BIN) return 0;
	const clampedIndex = Math.max(0, Math.min(1, normalizedIndex));
	const usableBinCount = Math.max(1, rawSpectrum.length - MIN_RAW_SPECTRUM_BIN);
	const centerIndex = MIN_RAW_SPECTRUM_BIN + Math.expm1(clampedIndex * Math.log(usableBinCount + 1));
	const edgeSoftness = 1 - Math.abs(clampedIndex - .5) * 2;
	const windowRadius = Math.max(1, Math.round(5 - edgeSoftness * 3));
	const start = Math.max(MIN_RAW_SPECTRUM_BIN, Math.floor(centerIndex - windowRadius));
	const end = Math.min(rawSpectrum.length - 1, Math.ceil(centerIndex + windowRadius));
	let weightedSum = 0;
	let weightTotal = 0;
	for (let index = start; index <= end; index += 1) {
		const distance = Math.abs(index - centerIndex);
		const weight = Math.max(.1, 1 - distance / (windowRadius + 1));
		weightedSum += rawSpectrum[index] * weight;
		weightTotal += weight;
	}
	const averaged = weightTotal > 0 ? weightedSum / weightTotal : 0;
	const noiseFloor = 16 + (1 - clampedIndex) * 12;
	const normalized = Math.max(0, Math.min(1, (averaged - noiseFloor) / (255 - noiseFloor)));
	const power = 1.8 + (1 - clampedIndex) * .4;
	const processed = Math.pow(normalized, power);
	const lowFrequencyCompensation = .52 + clampedIndex * .62;
	const presenceLift = .92 + Math.sqrt(clampedIndex) * .14;
	return Math.max(0, Math.min(1, processed * lowFrequencyCompensation * presenceLift));
};
var drawStaticBars = (context, width, height, theme, mode) => {
	context.clearRect(0, 0, width, height);
	context.strokeStyle = colorWithAlpha(theme.primaryColor, .96);
	context.fillStyle = colorWithAlpha(theme.primaryColor, .9);
	context.lineWidth = 1.5;
	context.lineCap = "round";
	if (mode === "line") {
		const points = [];
		for (let index = 0; index < BAR_COUNT; index += 1) {
			const x = index / 71 * width;
			const spectrumIndex = index / 71;
			const envelope = Math.sin(spectrumIndex * Math.PI);
			const y = height - height * (.12 + (Math.sin(index * .35) * .5 + .5) * .42) * envelope;
			points.push({
				x,
				y
			});
		}
		const drawCurve = (ctx) => {
			if (points.length === 0) return;
			ctx.moveTo(points[0].x, points[0].y);
			for (let i = 0; i < points.length - 1; i++) {
				const xc = (points[i].x + points[i + 1].x) / 2;
				const yc = (points[i].y + points[i + 1].y) / 2;
				ctx.quadraticCurveTo(points[i].x, points[i].y, xc, yc);
			}
			ctx.lineTo(points[points.length - 1].x, points[points.length - 1].y);
		};
		context.beginPath();
		drawCurve(context);
		context.lineTo(width, height);
		context.lineTo(0, height);
		context.closePath();
		const fillGradient = context.createLinearGradient(0, 0, 0, height);
		fillGradient.addColorStop(0, colorWithAlpha(theme.primaryColor, .24));
		fillGradient.addColorStop(1, colorWithAlpha(theme.primaryColor, 0));
		context.fillStyle = fillGradient;
		context.fill();
		context.beginPath();
		drawCurve(context);
		context.strokeStyle = colorWithAlpha(theme.primaryColor, .96);
		context.lineWidth = 2;
		context.stroke();
		return;
	}
	const gap = width / BAR_COUNT;
	for (let index = 0; index < BAR_COUNT; index += 1) {
		const spectrumIndex = index / 71;
		const envelope = Math.sin(spectrumIndex * Math.PI);
		const barHeight = height * (.02 + (.12 + (Math.sin(index * .35) * .5 + .5) * .42) * .8 * envelope);
		const x = index * gap + gap * .14;
		context.fillRect(x, height - barHeight, Math.max(1.35, gap * .34), barHeight);
	}
};
var AudioOverlay = ({ audioPower, audioBands, theme, mode, staticMode = false, isPreviewMode = false, renderScale = 1 }) => {
	const canvasRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;
		const context = canvas.getContext("2d");
		if (!context) return;
		let frameId = 0;
		let canvasWidth = 0;
		let canvasHeight = 0;
		const resizeCanvas = () => {
			const rect = canvas.getBoundingClientRect();
			const dpr = resolveLyricPixelRatio(window.devicePixelRatio || 1, renderScale);
			const nextWidth = Math.max(1, Math.floor(rect.width * dpr));
			const nextHeight = Math.max(1, Math.floor(rect.height * dpr));
			canvasWidth = rect.width;
			canvasHeight = rect.height;
			if (canvas.width !== nextWidth || canvas.height !== nextHeight) {
				canvas.width = nextWidth;
				canvas.height = nextHeight;
			}
			context.setTransform(dpr, 0, 0, dpr, 0, 0);
		};
		let gradientSize = "";
		let inkGradient = null;
		let areaGradient = null;
		const resolveGradients = (width, height) => {
			const size = `${width}x${height}`;
			if (size !== gradientSize || !inkGradient || !areaGradient) {
				gradientSize = size;
				const primaryInk = colorWithAlpha(theme.primaryColor, .94);
				const softInk = colorWithAlpha(theme.primaryColor, .72);
				inkGradient = context.createLinearGradient(0, 0, width, 0);
				inkGradient.addColorStop(0, softInk);
				inkGradient.addColorStop(.5, primaryInk);
				inkGradient.addColorStop(1, softInk);
				areaGradient = context.createLinearGradient(0, 0, 0, height);
				areaGradient.addColorStop(0, colorWithAlpha(theme.primaryColor, .24));
				areaGradient.addColorStop(1, colorWithAlpha(theme.primaryColor, 0));
			}
			return {
				gradient: inkGradient,
				fillGradient: areaGradient
			};
		};
		const draw = () => {
			const width = canvasWidth;
			const height = canvasHeight;
			if (width <= 0 || height <= 0) return;
			context.clearRect(0, 0, width, height);
			const bands = [
				audioBands.bass.get() / 255,
				audioBands.lowMid.get() / 255,
				audioBands.mid.get() / 255,
				audioBands.vocal.get() / 255,
				audioBands.treble.get() / 255
			];
			const rawSpectrum = audioBands.spectrum?.get() ?? /* @__PURE__ */ new Uint8Array(0);
			const hasRawSpectrum = rawSpectrum.length > MIN_RAW_SPECTRUM_BIN;
			const energy = Math.min(1, Math.max(.08, audioPower.get() / 255));
			const { gradient, fillGradient } = resolveGradients(width, height);
			context.fillStyle = gradient;
			context.strokeStyle = gradient;
			context.lineWidth = 1.5;
			context.lineCap = "round";
			if (mode === "line") {
				const points = [];
				for (let index = 0; index < BAR_COUNT; index += 1) {
					const x = index / 71 * width;
					const spectrumIndex = index / 71;
					const band = hasRawSpectrum ? sampleRawSpectrumProfile(rawSpectrum, spectrumIndex) : sampleSpectrumProfile(bands, spectrumIndex);
					const wave = Math.sin(index * .24 + performance.now() * .004) * .08 + Math.sin(index * .68 + performance.now() * .0028) * .05;
					const envelope = Math.sin(spectrumIndex * Math.PI);
					const amplitude = energy * .04 + band * .8 + wave * .04;
					const y = height - Math.max(0, height * amplitude * envelope);
					points.push({
						x,
						y
					});
				}
				const drawCurve = (ctx) => {
					if (points.length === 0) return;
					ctx.moveTo(points[0].x, points[0].y);
					for (let i = 0; i < points.length - 1; i++) {
						const xc = (points[i].x + points[i + 1].x) / 2;
						const yc = (points[i].y + points[i + 1].y) / 2;
						ctx.quadraticCurveTo(points[i].x, points[i].y, xc, yc);
					}
					ctx.lineTo(points[points.length - 1].x, points[points.length - 1].y);
				};
				context.beginPath();
				drawCurve(context);
				context.lineTo(width, height);
				context.lineTo(0, height);
				context.closePath();
				context.fillStyle = fillGradient;
				context.fill();
				context.beginPath();
				drawCurve(context);
				context.strokeStyle = gradient;
				context.lineWidth = 2;
				context.stroke();
			} else {
				const gap = width / BAR_COUNT;
				for (let index = 0; index < BAR_COUNT; index += 1) {
					const spectrumIndex = index / 71;
					const band = hasRawSpectrum ? sampleRawSpectrumProfile(rawSpectrum, spectrumIndex) : sampleSpectrumProfile(bands, spectrumIndex);
					const pulse = Math.sin(index * .45 + performance.now() * .006) * .5 + .5;
					const envelope = Math.sin(spectrumIndex * Math.PI);
					const barHeight = height * (.02 + (energy * .04 + band * .82 + pulse * .02) * envelope);
					const x = index * gap + gap * .14;
					context.fillRect(x, height - barHeight, Math.max(1.35, gap * .34), barHeight);
				}
			}
		};
		const handleResize = () => {
			resizeCanvas();
			if ((staticMode || isPreviewMode) && canvasWidth > 0 && canvasHeight > 0) drawStaticBars(context, canvasWidth, canvasHeight, theme, mode);
		};
		resizeCanvas();
		window.addEventListener("resize", handleResize);
		if (staticMode || isPreviewMode) {
			if (canvasWidth > 0 && canvasHeight > 0) drawStaticBars(context, canvasWidth, canvasHeight, theme, mode);
			return () => window.removeEventListener("resize", handleResize);
		}
		const loop = () => {
			draw();
			frameId = window.requestAnimationFrame(loop);
		};
		loop();
		return () => {
			window.cancelAnimationFrame(frameId);
			window.removeEventListener("resize", handleResize);
		};
	}, [
		audioBands,
		audioPower,
		isPreviewMode,
		mode,
		renderScale,
		staticMode,
		theme
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
		ref: canvasRef,
		className: "h-full w-full"
	});
};
//#endregion
//#region src/components/visualizer/monet/MonetFloatingDecor.tsx
var PARTICLE_COUNT = 10;
/** Generates a stable set of floating particles seeded by the available icon list; some slots stay empty. */
var buildParticles = (availableIcons) => Array.from({ length: PARTICLE_COUNT }, (_, i) => i).filter((i) => availableIcons.length > 0 && (i * 37 + 11) % 100 > 20).map((i) => ({
	id: i,
	x: (i * 127 + 43) % 80 + 10,
	y: (i * 211 + 17) % 80 + 5,
	size: 46 + i * 53 % 40,
	rotation: i * 97 % 360,
	duration: 20 + i * 71 % 20,
	delay: i * 41 % 80 / 10,
	opacity: .06 + i * 31 % 12 / 100,
	iconName: availableIcons[i % availableIcons.length],
	reverse: i % 2 === 0
}));
var MonetFloatingDecor = ({ theme, staticMode = false }) => {
	const availableIcons = theme.lyricsIcons ?? [];
	useLucideIcons(availableIcons);
	const particles = (0, import_react.useMemo)(() => buildParticles(availableIcons), [availableIcons.join(",")]);
	/** Resolves the visual element for a single particle: nothing while its chunk loads or for an unknown name. */
	const renderParticleContent = (p) => {
		if (getLucideIconStatus(p.iconName) === "loading") return null;
		const Icon = resolveLucideIcon(p.iconName);
		return Icon ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
			size: p.size,
			strokeWidth: 1,
			absoluteStrokeWidth: true,
			color: theme.secondaryColor
		}) : null;
	};
	if (particles.length === 0) return null;
	if (staticMode) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "pointer-events-none absolute inset-0 z-[5] overflow-hidden",
		children: particles.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "absolute",
			style: {
				left: `${p.x}%`,
				top: `${p.y}%`,
				opacity: p.opacity,
				transform: `rotate(${p.rotation}deg)`
			},
			children: renderParticleContent(p)
		}, p.id))
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "pointer-events-none absolute inset-0 z-[5] overflow-hidden",
		children: particles.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
			className: "absolute",
			style: {
				left: `${p.x}%`,
				top: `${p.y}%`
			},
			animate: {
				y: p.reverse ? [
					-40,
					60,
					-20,
					40,
					-40
				] : [
					40,
					-60,
					20,
					-40,
					40
				],
				x: p.reverse ? [
					15,
					-25,
					10,
					-20,
					15
				] : [
					-15,
					25,
					-10,
					20,
					-15
				],
				rotate: [
					p.rotation,
					p.rotation + (p.reverse ? -120 : 120),
					p.rotation + (p.reverse ? -60 : 60),
					p.rotation + (p.reverse ? -180 : 180),
					p.rotation
				],
				opacity: [
					p.opacity * .6,
					p.opacity * 1.2,
					p.opacity,
					p.opacity * 1.3,
					p.opacity * .7
				]
			},
			whileInView: void 0,
			transition: {
				duration: p.duration,
				repeat: Infinity,
				ease: "easeInOut",
				delay: p.delay
			},
			children: renderParticleContent(p)
		}, p.id))
	});
};
//#endregion
//#region src/hooks/useFontsEpoch.ts
/**
* Returns a counter that increments every time the document finishes loading web fonts.
*
* Canvas text measurement (`measureText`, and pretext on top of it) silently falls back to another
* face while a web font is still in flight, and the metrics can be ~16% off — enough to change where
* a lyric line wraps. Measurement caches are keyed by the font *string*, which is identical before
* and after the load, so a stale measurement would otherwise survive for the whole session.
*
* Take this as a dependency wherever measured text drives layout, and clear the matching caches when
* it changes. `loadingdone` is observed as well as `ready`, so fonts pulled in later — a theme switch
* or a user-uploaded lyric font — invalidate the measurements too.
*/
var useFontsEpoch = () => {
	const [epoch, setEpoch] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
		const fonts = typeof document !== "undefined" ? document.fonts : void 0;
		if (!fonts) return;
		let mounted = true;
		let loadingDoneSeen = false;
		const bump = () => {
			if (mounted) setEpoch((value) => value + 1);
		};
		const handleLoadingDone = () => {
			loadingDoneSeen = true;
			bump();
		};
		fonts.addEventListener?.("loadingdone", handleLoadingDone);
		if (fonts.status !== "loaded") fonts.ready?.then(() => {
			if (!loadingDoneSeen) bump();
		}).catch(() => void 0);
		return () => {
			mounted = false;
			fonts.removeEventListener?.("loadingdone", handleLoadingDone);
		};
	}, []);
	return epoch;
};
//#endregion
//#region src/components/visualizer/monet/monetLyricMotion.ts
var MONET_SCROLL_SPRING = {
	stiffness: 142,
	damping: 28,
	mass: .82
};
var MONET_SCALE_SPRING = {
	stiffness: 150,
	damping: 30,
	mass: .78
};
var clampMonetProgress = (value) => Math.min(1, Math.max(0, value));
function resolveMonetGlow(time, start, end, lineEnd) {
	if (time <= start) return 0;
	const rise = Math.max(.001, end - start) * 1.18;
	const peak = start + rise;
	const tail = Math.max(lineEnd, end + 1.05);
	if (time <= peak) {
		const progress = clampMonetProgress((time - start) / rise);
		return progress * progress * (3 - 2 * progress);
	}
	const remaining = 1 - clampMonetProgress((time - peak) / Math.max(.18, tail - peak));
	return remaining * remaining * (3 - 2 * remaining);
}
/** Interpolates measured glyph positions, including a proportional fallback for untimed graphemes. */
function resolveMonetFillWidth(time, start, end, offsets, timings) {
	const width = offsets.at(-1) ?? 0;
	if (time <= start) return 0;
	if (time >= end) return width;
	const count = Math.min(timings.length, offsets.length - 1);
	if (count > 0) {
		for (let i = 0; i < count; i++) {
			const timing = timings[i];
			const timingStart = Math.max(start, timing.startTime);
			const timingEnd = Math.max(timingStart, timing.endTime);
			if (time < timingStart) return offsets[i];
			if (time <= timingEnd) {
				const progress = (time - timingStart) / Math.max(.001, timingEnd - timingStart);
				return offsets[i] + (offsets[i + 1] - offsets[i]) * progress;
			}
		}
		return offsets[count] ?? width;
	}
	const index = clampMonetProgress((time - start) / Math.max(.001, end - start)) * (offsets.length - 1);
	const whole = Math.floor(index);
	return (offsets[whole] ?? width) + ((offsets[whole + 1] ?? width) - (offsets[whole] ?? width)) * (index - whole);
}
//#endregion
//#region src/components/visualizer/monet/monetRailLayout.ts
var MONET_RAIL_WIDTH_FALLBACK_PX = 680;
var MONET_RAIL_HEIGHT_FALLBACK_PX = 340;
var MONET_SUBTITLE_TRACK_STAGGER_S = .04;
var MONET_ACTIVE_GAP_PX = 18;
var MONET_INACTIVE_GAP_PX = 14;
var MONET_ACTIVE_GAP_RATIO = .49;
var MONET_INACTIVE_GAP_RATIO = .38;
var MONET_SCROLL_IDLE_RESET_MS = 1800;
var MONET_SCROLL_BEFORE = 4;
var MONET_SCROLL_AFTER = 4;
var MONET_LAYOUT_CACHE_LIMIT = 240;
var MONET_RAIL_SCROLL_EVENT_OPTIONS = { passive: false };
var MONET_SCROLL_TRANSITION = {
	y: {
		type: "spring",
		...MONET_SCROLL_SPRING
	},
	scale: {
		type: "spring",
		...MONET_SCALE_SPRING
	},
	opacity: {
		duration: .28,
		ease: [
			.32,
			.72,
			0,
			1
		]
	},
	filter: {
		duration: .32,
		ease: [
			.32,
			.72,
			0,
			1
		]
	}
};
var clamp = (value, min, max) => Math.min(max, Math.max(min, value));
var clampScrollSteps = (steps) => Math.max(-1, Math.min(1, steps));
var getScrollDirection = (delta) => delta === 0 ? 0 : delta > 0 ? 1 : -1;
var resolveLineTone = (entry, theme, inactiveScale) => {
	if (entry.status === "active") return {
		opacity: 1,
		scale: 1,
		blurPx: 0,
		baseColor: colorWithAlpha(theme.primaryColor, .34),
		fontWeight: 600,
		zIndex: 4
	};
	const distance = Math.max(Math.abs(entry.offset), 1);
	const isWaiting = entry.status === "waiting";
	const scale = clamp(inactiveScale * Math.pow(.9, distance - 1), .68, .92);
	return {
		opacity: isWaiting ? clamp(.72 - (distance - 1) * .18, .36, .72) : clamp(.52 - (distance - 1) * .12, .28, .52),
		scale,
		blurPx: isWaiting ? distance === 1 ? .7 : 1.8 + (distance - 2) * .8 : 1.1 + (distance - 1) * .7,
		baseColor: colorWithAlpha(theme.primaryColor, isWaiting ? .46 : .36),
		fontWeight: 500,
		zIndex: isWaiting ? 3 - distance : 2 - distance
	};
};
var resolveLineGap = (previous, next, lyricFontPx) => previous.status === "active" || next.status === "active" ? Math.max(MONET_ACTIVE_GAP_PX, lyricFontPx * MONET_ACTIVE_GAP_RATIO) : Math.max(MONET_INACTIVE_GAP_PX, lyricFontPx * MONET_INACTIVE_GAP_RATIO);
var resolveRailLineStatus = (lineIndex, activeLineIndex) => {
	if (lineIndex === activeLineIndex) return "active";
	if (activeLineIndex >= 0 && lineIndex < activeLineIndex) return "passed";
	return "waiting";
};
var buildScrollableRailEntries = (lines, anchorIndex, activeLineIndex) => {
	if (lines.length === 0) return [];
	const safeAnchorIndex = Math.round(clamp(anchorIndex, 0, lines.length - 1));
	const startIndex = Math.max(0, safeAnchorIndex - MONET_SCROLL_BEFORE);
	const endIndex = Math.min(lines.length - 1, safeAnchorIndex + MONET_SCROLL_AFTER);
	const nextEntries = [];
	for (let index = startIndex; index <= endIndex; index += 1) {
		const line = lines[index];
		nextEntries.push({
			key: `${index}-${line.startTime}-${line.fullText}`,
			line,
			index,
			offset: index - safeAnchorIndex,
			status: resolveRailLineStatus(index, activeLineIndex)
		});
	}
	return nextEntries;
};
var getOrMeasureMonetLineLayout = (cache, entry, inputs) => {
	const cacheKey = buildMonetLayoutCacheKey(entry, inputs);
	const cached = cache.get(cacheKey);
	if (cached) return cached;
	const layout = measureMonetLineLayout({
		line: entry.line,
		status: entry.status,
		...inputs
	});
	return rememberBounded(cache, cacheKey, layout, MONET_LAYOUT_CACHE_LIMIT);
};
var buildPositionedEntries = (entries, railSize, theme, lyricFontPx, inactiveFontPx, layoutInputs, glowBufferPx, layoutCache) => {
	const railWidth = railSize.width || MONET_RAIL_WIDTH_FALLBACK_PX;
	const railHeight = railSize.height || MONET_RAIL_HEIGHT_FALLBACK_PX;
	const inactiveScale = clamp(inactiveFontPx / Math.max(lyricFontPx, 1), .72, .92);
	const contentWidthPx = Math.max(railWidth - glowBufferPx * 2, 0);
	const measureInputs = {
		...layoutInputs,
		fontPx: lyricFontPx,
		maxWidthPx: contentWidthPx - 8
	};
	const measuredEntries = entries.map((entry) => {
		const tone = {
			...resolveLineTone(entry, theme, inactiveScale),
			fontWeight: layoutInputs.fontWeight
		};
		const layout = getOrMeasureMonetLineLayout(layoutCache, entry, measureInputs);
		return {
			...entry,
			y: 0,
			tone,
			layout,
			scaledHeight: layout.visualHeightPx * tone.scale
		};
	});
	if (measuredEntries.length === 0) return [];
	const anchorIndex = Math.max(0, measuredEntries.findIndex((entry) => entry.offset === 0));
	const focusCenterY = railHeight * .46;
	measuredEntries[anchorIndex].y = focusCenterY - measuredEntries[anchorIndex].scaledHeight / 2;
	for (let index = anchorIndex + 1; index < measuredEntries.length; index += 1) {
		const previous = measuredEntries[index - 1];
		const current = measuredEntries[index];
		current.y = previous.y + previous.scaledHeight + resolveLineGap(previous, current, lyricFontPx);
	}
	for (let index = anchorIndex - 1; index >= 0; index -= 1) {
		const current = measuredEntries[index];
		const next = measuredEntries[index + 1];
		current.y = next.y - current.scaledHeight - resolveLineGap(current, next, lyricFontPx);
	}
	return measuredEntries;
};
//#endregion
//#region src/components/visualizer/monet/useMonetRailSize.ts
var useMonetRailSize = (ref) => {
	const [size, setSize] = (0, import_react.useState)({
		width: 0,
		height: 0
	});
	(0, import_react.useEffect)(() => {
		const node = ref.current;
		if (!node) return;
		const updateSize = () => {
			const nextWidth = Math.round(node.clientWidth);
			const nextHeight = Math.round(node.clientHeight);
			setSize((current) => current.width === nextWidth && current.height === nextHeight ? current : {
				width: nextWidth,
				height: nextHeight
			});
		};
		updateSize();
		if (typeof ResizeObserver === "undefined") return;
		const observer = new ResizeObserver(updateSize);
		observer.observe(node);
		return () => observer.disconnect();
	}, [ref]);
	return size;
};
//#endregion
//#region src/components/visualizer/monet/monetRailMasks.ts
var getLineMask = (isClipped, fadePx) => isClipped ? `linear-gradient(180deg, black 0%, black calc(100% - ${fadePx}px), transparent 100%)` : void 0;
/**
* Cuts a truncated context line at its last visible text row rather than at the box edge.
* `overflow: hidden` clips at the padding box, and that padding carries `vGlowBufferPx`
* (1.2x the lyric font) of glow headroom — at large font scales that is more than a whole line,
* so the clipped row stays visible and lands on top of the neighbouring lyric.
*/
var getClippedTextMask = (isClipped, contentBottomPx, fadePx) => {
	if (!isClipped) return;
	return `linear-gradient(180deg, black 0px, black ${Math.max(contentBottomPx - fadePx, 0)}px, transparent ${contentBottomPx}px)`;
};
/**
* Softens the line-end edge so a token wider than the column fades out instead of being sliced mid-glyph:
* the right edge, or the left one for an RTL line, which overflows to its left.
*/
var getEdgeFadeMask = (isOverflowing, fadePx, rtl = false) => isOverflowing ? `linear-gradient(${rtl ? 270 : 90}deg, black 0%, black calc(100% - ${fadePx}px), transparent 100%)` : void 0;
/** Intersects the vertical clip fade with the horizontal edge fade, so a line can carry both. */
var composeLineMasks = (...masks) => {
	const layers = masks.filter((mask) => Boolean(mask));
	if (layers.length === 0) return;
	return {
		WebkitMaskImage: layers.join(", "),
		maskImage: layers.join(", "),
		WebkitMaskRepeat: "no-repeat",
		maskRepeat: "no-repeat",
		WebkitMaskSize: "100% 100%",
		maskSize: "100% 100%",
		...layers.length > 1 ? {
			WebkitMaskComposite: "source-in",
			maskComposite: "intersect"
		} : {}
	};
};
//#endregion
//#region src/components/visualizer/monet/MonetRailTokens.tsx
/** A clock that never moves, for words whose look does not depend on the time. */
var STILL_TIME = motionValue(0);
var MonetTimedTokenSpan = ({ entry, currentTime, accentColor, fontPx, fontStack, fontsEpoch, wordColorMatchers, isChorus, chorusAccentColor, audioPower, renderStaticPassed = false, rtl = false }) => {
	const lineRenderEndTime = (0, import_react.useMemo)(() => getLineRenderEndTime(entry.line), [entry.line]);
	const tokens = (0, import_react.useMemo)(() => buildMonetDisplayTokens(entry.line), [entry.line]);
	const wordColorRanges = (0, import_react.useMemo)(() => buildWordColorRangesFromMatchers(entry.line.fullText, wordColorMatchers), [entry.line.fullText, wordColorMatchers]);
	const tokenColors = (0, import_react.useMemo)(() => resolveTokenColorMap(tokens, wordColorRanges), [tokens, wordColorRanges]);
	const fontSpec = (0, import_react.useMemo)(() => `${entry.tone.fontWeight} ${fontPx}px ${fontStack}`, [
		entry.tone.fontWeight,
		fontPx,
		fontStack
	]);
	const resolvedAccentColor = isChorus && chorusAccentColor ? mixColors(accentColor, chorusAccentColor, .48) : accentColor;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "block w-full min-w-0 max-w-full whitespace-pre-wrap break-words",
		children: tokens.map((token) => renderStaticPassed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			style: { color: token.timed ? tokenColors.get(token.key) ?? resolvedAccentColor : entry.tone.baseColor },
			children: token.text
		}, token.key) : token.timed && token.startTime !== null && token.endTime !== null ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MonetWordSweep, {
			text: token.text,
			startTime: token.startTime,
			endTime: token.endTime,
			graphemeTimings: token.graphemeTimings,
			lineRenderEndTime,
			currentTime,
			lineStatus: entry.status,
			wordColor: tokenColors.get(token.key) ?? resolvedAccentColor,
			baseColor: entry.tone.baseColor,
			fontPx,
			fontSpec,
			fontsEpoch,
			isChorus,
			audioPower,
			rtl
		}, token.key) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			style: { color: entry.tone.baseColor },
			children: token.text
		}, token.key))
	});
};
var MonetWordSweep = ({ text, startTime, endTime, graphemeTimings, lineRenderEndTime, currentTime, lineStatus, wordColor, baseColor, fontPx, fontSpec, fontsEpoch, isChorus, audioPower, rtl }) => {
	const isLineActive = lineStatus === "active";
	const sweepAngle = rtl ? "270deg" : "90deg";
	const canRenderGlow = lineStatus === "active" || lineStatus === "passed";
	const graphemeOffsets = (0, import_react.useMemo)(() => measureMonetGraphemeOffsets(text, fontPx, fontSpec), [
		text,
		fontPx,
		fontSpec,
		fontsEpoch
	]);
	const sweepTime = isLineActive ? currentTime : STILL_TIME;
	const glowTime = canRenderGlow ? currentTime : STILL_TIME;
	const wordStatus = useTransform(sweepTime, (latest) => isLineActive ? resolveMonetWordStatus(latest, startTime, endTime) : lineStatus);
	const wordProgress = useTransform(sweepTime, (latest) => {
		if (!isLineActive || latest <= startTime) return 0;
		if (latest >= endTime) return 1;
		return (latest - startTime) / Math.max(.001, endTime - startTime);
	});
	const fillWidth = useTransform(sweepTime, (latest) => isLineActive ? resolveMonetFillWidth(latest, startTime, endTime, graphemeOffsets, graphemeTimings) : 0);
	const maskImage = useTransform(fillWidth, (latest) => {
		const edgeSoftness = resolveMonetSweepEdgeSoftness(fontPx);
		const fullWidth = graphemeOffsets[graphemeOffsets.length - 1] ?? 0;
		const sweepEnd = resolveMonetSweepEnd(latest, fullWidth, edgeSoftness);
		const solidEnd = Math.max(sweepEnd - edgeSoftness, 0);
		const featherStart = Math.max(sweepEnd - edgeSoftness * .55, 0);
		return `linear-gradient(${sweepAngle}, rgba(0, 0, 0, 1) 0px, rgba(0, 0, 0, 1) ${solidEnd}px, rgba(0, 0, 0, 0.92) ${featherStart}px, rgba(0, 0, 0, 0) ${Math.max(sweepEnd, 0)}px, rgba(0, 0, 0, 0) 100%)`;
	});
	const fillGradient = useTransform(wordProgress, (progress) => {
		const color = mixColors(baseColor, wordColor, Math.min(progress, 1));
		return `linear-gradient(${sweepAngle}, ${color} 0%, ${colorWithAlpha(color, .92)} 68%, ${colorWithAlpha(color, .72)} 100%)`;
	});
	const resolvedBaseColor = useTransform(wordStatus, (status) => isLineActive && status === "passed" || lineStatus === "passed" ? wordColor : baseColor);
	const glowOpacity = useTransform(glowTime, (latest) => {
		if (!canRenderGlow || latest <= startTime) return 0;
		return Math.max(0, resolveMonetGlow(latest, startTime, endTime, lineRenderEndTime));
	});
	const glowWillChange = useTransform(glowOpacity, (opacity) => opacity > 0 ? "opacity" : "auto");
	const glowHalo = (0, import_react.useMemo)(() => {
		const radiusOne = Math.round(fontPx * (isChorus ? .45 : .28));
		const radiusTwo = Math.round(fontPx * (isChorus ? .9 : .65));
		const glowColor = mixColors(baseColor, wordColor, 1, isChorus ? 1 : .88);
		return `0 0 ${radiusOne}px ${glowColor}, 0 0 ${radiusTwo}px ${glowColor}`;
	}, [
		baseColor,
		fontPx,
		isChorus,
		wordColor
	]);
	const sweepOverflowPx = Math.round(fontPx * .5);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: "relative inline-block whitespace-pre-wrap break-words",
		children: [
			canRenderGlow ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
				"aria-hidden": true,
				className: "pointer-events-none absolute inset-0 block whitespace-pre-wrap break-words",
				style: {
					color: "transparent",
					textShadow: glowHalo,
					opacity: glowOpacity,
					willChange: glowWillChange
				},
				children: text
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
				className: "relative",
				style: { color: resolvedBaseColor },
				children: text
			}),
			isLineActive ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
				"aria-hidden": true,
				className: "pointer-events-none absolute left-0 right-0 block whitespace-pre-wrap break-words",
				style: {
					top: -sweepOverflowPx,
					bottom: -sweepOverflowPx,
					paddingTop: sweepOverflowPx,
					paddingBottom: sweepOverflowPx,
					boxSizing: "border-box",
					WebkitMaskImage: maskImage,
					maskImage,
					WebkitMaskSize: "100% 100%",
					maskSize: "100% 100%",
					WebkitMaskRepeat: "no-repeat",
					maskRepeat: "no-repeat",
					textShadow: "none"
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
					className: "block whitespace-pre-wrap break-words",
					style: {
						marginTop: -sweepOverflowPx,
						paddingTop: sweepOverflowPx,
						paddingBottom: sweepOverflowPx,
						color: "transparent",
						WebkitTextFillColor: "transparent",
						backgroundImage: fillGradient,
						WebkitBackgroundClip: "text",
						backgroundClip: "text"
					},
					children: text
				})
			}) : null
		]
	});
};
//#endregion
//#region src/components/visualizer/monet/MonetRailLine.tsx
/** The chorus glow's [alpha, at %] stops: falls off smoothly to nothing at the ellipse's edge. */
var CHORUS_GLOW_STOPS = [
	[.14, 0],
	[.12, 15],
	[.085, 35],
	[.05, 55],
	[.022, 72],
	[.007, 87]
];
var MonetRailLine = ({ entry, currentTime, theme, lyricFontPx, fontStack, translationFontStack, glowBufferPx, vGlowBufferPx, fontsEpoch, wordColorMatchers, audioPower, onLineSeek, canSeek = false, disableEntryMotion = false, renderStaticPassed = false, alignEnd = false }) => {
	const initialOffset = entry.offset >= 0 ? 34 : -34;
	const exitOffset = entry.status === "passed" || entry.offset < 0 ? -38 : 38;
	const isActiveLine = entry.status === "active";
	const rtl = (0, import_react.useMemo)(() => resolveLyricTextDirection(entry.line.fullText) === "rtl", [entry.line.fullText]);
	const flushRight = rtl || alignEnd;
	const textMaskStyle = composeLineMasks(isActiveLine ? void 0 : getClippedTextMask(entry.layout.isTextClipped, vGlowBufferPx + entry.layout.textPaddingTopPx + entry.layout.textContentHeightPx, Math.max(lyricFontPx * .55, 12)), getEdgeFadeMask(entry.layout.isTextOverflowingWidth, Math.max(lyricFontPx * .9, 24), rtl));
	const handleSeek = (event) => {
		if (!canSeek) return;
		event.stopPropagation();
		onLineSeek?.(entry.line);
	};
	const handleClickSeek = (event) => {
		handleSeek(event);
		event.currentTarget.blur();
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
		role: canSeek ? "button" : void 0,
		tabIndex: canSeek ? 0 : void 0,
		onClick: canSeek ? handleClickSeek : void 0,
		onKeyDown: canSeek ? (event) => {
			if (event.key === "Enter" || event.key === " ") {
				event.preventDefault();
				handleSeek(event);
			}
		} : void 0,
		className: `absolute top-0 min-w-0 will-change-transform ${canSeek ? "cursor-pointer" : ""}`,
		initial: disableEntryMotion ? false : {
			opacity: 0,
			y: entry.y + initialOffset,
			scale: entry.tone.scale * .98,
			filter: "blur(5px)"
		},
		animate: {
			opacity: entry.tone.opacity,
			y: entry.y,
			scale: entry.tone.scale,
			filter: `blur(${entry.tone.blurPx}px)`
		},
		exit: disableEntryMotion ? void 0 : {
			opacity: 0,
			y: entry.y + exitOffset,
			scale: entry.tone.scale * .98,
			filter: "blur(6px)",
			transition: {
				duration: .2,
				ease: [
					.32,
					.72,
					0,
					1
				]
			}
		},
		transition: MONET_SCROLL_TRANSITION,
		style: {
			left: `${glowBufferPx}px`,
			right: `${glowBufferPx}px`,
			height: entry.layout.visualHeightPx,
			transformOrigin: flushRight ? "right top" : "left top",
			zIndex: entry.tone.zIndex
		},
		children: [
			entry.line.isChorus && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				className: "absolute inset-x-0 -inset-y-14 pointer-events-none -z-10",
				initial: { opacity: 0 },
				animate: {
					opacity: entry.status === "active" ? 1 : 0,
					scale: entry.status === "active" ? 1.02 : .96
				},
				transition: {
					duration: .45,
					ease: "easeOut"
				},
				style: { background: `radial-gradient(closest-side, ${CHORUS_GLOW_STOPS.map(([alpha, at]) => `${colorWithAlpha(theme.accentColor, alpha)} ${at}%`).join(", ")}, transparent 100%)` }
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				dir: rtl ? "rtl" : "ltr",
				className: "min-w-0 overflow-hidden pointer-events-none",
				style: {
					marginLeft: `-${glowBufferPx}px`,
					marginRight: `-${glowBufferPx}px`,
					paddingLeft: `${glowBufferPx}px`,
					paddingRight: `${glowBufferPx}px`,
					marginTop: `-${vGlowBufferPx}px`,
					marginBottom: `-${vGlowBufferPx}px`,
					paddingTop: `${entry.layout.textPaddingTopPx + vGlowBufferPx}px`,
					paddingBottom: `${entry.layout.textPaddingBottomPx + vGlowBufferPx}px`,
					height: isActiveLine ? void 0 : `${entry.layout.textHeightPx + vGlowBufferPx * 2}px`,
					boxSizing: "border-box",
					fontFamily: fontStack,
					fontSize: lyricFontPx,
					fontWeight: entry.tone.fontWeight,
					lineHeight: `${entry.layout.lineHeightPx}px`,
					letterSpacing: 0,
					textAlign: alignEnd && !rtl ? "right" : void 0,
					...textMaskStyle,
					textShadow: entry.status === "active" ? `0 14px 34px ${colorWithAlpha(theme.backgroundColor, .22)}` : "none"
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MonetTimedTokenSpan, {
					entry,
					currentTime,
					accentColor: colorWithAlpha(theme.primaryColor, .98),
					fontPx: lyricFontPx,
					fontStack,
					fontsEpoch,
					wordColorMatchers,
					isChorus: entry.line.isChorus,
					chorusAccentColor: theme.accentColor,
					audioPower,
					renderStaticPassed,
					rtl
				})
			}),
			entry.layout.subtitleTracks.map((track, trackIndex) => {
				const trackMask = getLineMask(track.isClipped, Math.max(track.fontPx * .65, 10));
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
					dir: "auto",
					"data-subtitle-track": track.role,
					className: "min-w-0 overflow-hidden whitespace-pre-wrap break-words",
					initial: {
						opacity: 0,
						y: 8
					},
					animate: {
						opacity: 1,
						y: 0
					},
					transition: {
						duration: .28,
						ease: [
							.32,
							.72,
							0,
							1
						],
						delay: trackIndex * MONET_SUBTITLE_TRACK_STAGGER_S
					},
					style: {
						marginLeft: `-${glowBufferPx}px`,
						marginRight: `-${glowBufferPx}px`,
						paddingLeft: `${glowBufferPx}px`,
						paddingRight: `${glowBufferPx}px`,
						height: track.heightPx,
						paddingTop: track.paddingTopPx,
						paddingBottom: track.paddingBottomPx,
						boxSizing: "border-box",
						color: colorWithAlpha(theme.primaryColor, trackIndex > 0 ? .68 * SECONDARY_TRACK_OPACITY : .68),
						textAlign: flushRight ? "right" : "left",
						fontFamily: translationFontStack,
						fontSize: track.fontPx,
						fontWeight: track.fontWeight,
						lineHeight: `${track.lineHeightPx}px`,
						letterSpacing: 0,
						WebkitMaskImage: trackMask,
						maskImage: trackMask,
						WebkitMaskRepeat: "no-repeat",
						maskRepeat: "no-repeat",
						WebkitMaskSize: "100% 100%",
						maskSize: "100% 100%"
					},
					children: track.text
				}, track.role);
			})
		]
	});
};
//#endregion
//#region src/components/visualizer/monet/MonetLyricsRail.tsx
var MonetLyricsRail = ({ entries, lines, currentLineIndex, currentTime, theme, lyricFontPx, inactiveFontPx, translationFontPx, fontStack, translationFontStack = fontStack, subtitleTheme, keywordColoringEnabled, emptyText, subtitleContentMode = "translation", audioPower, audioBands, onLyricLineSeek, seekDisabled = false, layoutScale = 1, alignEnd = false }) => {
	const railRef = (0, import_react.useRef)(null);
	const layoutCacheRef = (0, import_react.useRef)(/* @__PURE__ */ new Map());
	const manualScrollResetRef = (0, import_react.useRef)(null);
	const wheelAccumulatorRef = (0, import_react.useRef)(0);
	const wheelDirectionRef = (0, import_react.useRef)(0);
	const touchLastYRef = (0, import_react.useRef)(null);
	const touchAccumulatorRef = (0, import_react.useRef)(0);
	const touchDirectionRef = (0, import_react.useRef)(0);
	const [manualScrollAnchorIndex, setManualScrollAnchorIndex] = (0, import_react.useState)(null);
	const railSize = useMonetRailSize(railRef);
	const fontsEpoch = useFontsEpoch();
	const handledFontsEpochRef = (0, import_react.useRef)(0);
	const glowBufferPx = Math.round(lyricFontPx * 1.2);
	const vGlowBufferPx = Math.round(lyricFontPx * 1.2);
	const railMaxWidthPx = Math.round(780 * layoutScale);
	const railMaxHeightPx = Math.round(Math.max(520 * layoutScale, lyricFontPx * 1.18 * 7));
	const canSeek = Boolean(onLyricLineSeek) && !seekDisabled;
	const lyricFontWeight = resolveThemeFontWeight(theme, 600);
	const translationFontWeight = resolveThemeFontWeight(subtitleTheme ?? theme, 500);
	const secondaryTranslationFontWeight = resolveThemeFontWeight(subtitleTheme ?? theme, 400);
	const visibleEntries = (0, import_react.useMemo)(() => manualScrollAnchorIndex === null ? entries : buildScrollableRailEntries(lines, manualScrollAnchorIndex, currentLineIndex), [
		currentLineIndex,
		entries,
		lines,
		manualScrollAnchorIndex
	]);
	const isManualScrolling = manualScrollAnchorIndex !== null;
	const positionedEntries = (0, import_react.useMemo)(() => {
		if (handledFontsEpochRef.current !== fontsEpoch) {
			handledFontsEpochRef.current = fontsEpoch;
			clearMonetMeasurementCaches();
			layoutCacheRef.current.clear();
		}
		return buildPositionedEntries(visibleEntries, railSize, theme, lyricFontPx, inactiveFontPx, {
			translationFontPx,
			fontStack,
			translationFontStack,
			fontWeight: lyricFontWeight,
			translationFontWeight,
			secondaryTranslationFontWeight,
			subtitleContentMode
		}, glowBufferPx, layoutCacheRef.current);
	}, [
		visibleEntries,
		railSize,
		theme,
		lyricFontPx,
		inactiveFontPx,
		translationFontPx,
		fontStack,
		translationFontStack,
		lyricFontWeight,
		translationFontWeight,
		secondaryTranslationFontWeight,
		glowBufferPx,
		subtitleContentMode,
		fontsEpoch
	]);
	const wordColorMatchers = (0, import_react.useMemo)(() => prepareWordColorMatchers(theme.wordColors, keywordColoringEnabled), [keywordColoringEnabled, theme.wordColors]);
	const getFallbackAnchorIndex = (0, import_react.useCallback)(() => {
		if (manualScrollAnchorIndex !== null) return manualScrollAnchorIndex;
		if (currentLineIndex >= 0) return currentLineIndex;
		return entries.find((entry) => entry.offset === 0)?.index ?? 0;
	}, [
		currentLineIndex,
		entries,
		manualScrollAnchorIndex
	]);
	const scheduleManualScrollReset = (0, import_react.useCallback)(() => {
		if (manualScrollResetRef.current !== null) window.clearTimeout(manualScrollResetRef.current);
		manualScrollResetRef.current = window.setTimeout(() => {
			setManualScrollAnchorIndex(null);
			wheelAccumulatorRef.current = 0;
			wheelDirectionRef.current = 0;
			touchAccumulatorRef.current = 0;
			touchDirectionRef.current = 0;
			manualScrollResetRef.current = null;
		}, MONET_SCROLL_IDLE_RESET_MS);
	}, []);
	const moveManualScrollAnchor = (0, import_react.useCallback)((steps) => {
		if (lines.length === 0) return;
		setManualScrollAnchorIndex((current) => {
			const baseIndex = current ?? getFallbackAnchorIndex();
			return Math.round(clamp(baseIndex + steps, 0, lines.length - 1));
		});
		scheduleManualScrollReset();
	}, [
		getFallbackAnchorIndex,
		lines.length,
		scheduleManualScrollReset
	]);
	const handleRailWheel = (0, import_react.useCallback)((event) => {
		if (lines.length === 0) return;
		if (event.cancelable) event.preventDefault();
		event.stopPropagation();
		const direction = getScrollDirection(event.deltaY);
		if (direction !== 0 && wheelDirectionRef.current !== 0 && direction !== wheelDirectionRef.current) wheelAccumulatorRef.current = 0;
		wheelDirectionRef.current = direction || wheelDirectionRef.current;
		wheelAccumulatorRef.current += event.deltaY;
		const steps = clampScrollSteps(Math.trunc(wheelAccumulatorRef.current / 72));
		if (steps !== 0) {
			wheelAccumulatorRef.current = 0;
			moveManualScrollAnchor(steps);
		} else scheduleManualScrollReset();
	}, [
		lines.length,
		moveManualScrollAnchor,
		scheduleManualScrollReset
	]);
	const handleRailTouchStart = (0, import_react.useCallback)((event) => {
		if (lines.length === 0) return;
		event.stopPropagation();
		touchLastYRef.current = event.touches[0]?.clientY ?? null;
		touchAccumulatorRef.current = 0;
		touchDirectionRef.current = 0;
		setManualScrollAnchorIndex(getFallbackAnchorIndex());
		scheduleManualScrollReset();
	}, [
		getFallbackAnchorIndex,
		lines.length,
		scheduleManualScrollReset
	]);
	const handleRailTouchMove = (0, import_react.useCallback)((event) => {
		if (lines.length === 0 || touchLastYRef.current === null) return;
		event.stopPropagation();
		const nextY = event.touches[0]?.clientY;
		if (typeof nextY !== "number") return;
		const deltaY = touchLastYRef.current - nextY;
		touchLastYRef.current = nextY;
		const direction = getScrollDirection(deltaY);
		if (direction !== 0 && touchDirectionRef.current !== 0 && direction !== touchDirectionRef.current) touchAccumulatorRef.current = 0;
		touchDirectionRef.current = direction || touchDirectionRef.current;
		touchAccumulatorRef.current += deltaY;
		const steps = clampScrollSteps(Math.trunc(touchAccumulatorRef.current / 52));
		if (steps !== 0) {
			touchAccumulatorRef.current = 0;
			moveManualScrollAnchor(steps);
		} else scheduleManualScrollReset();
	}, [
		lines.length,
		moveManualScrollAnchor,
		scheduleManualScrollReset
	]);
	const handleRailTouchEnd = (0, import_react.useCallback)(() => {
		touchLastYRef.current = null;
		touchDirectionRef.current = 0;
		touchAccumulatorRef.current = 0;
		scheduleManualScrollReset();
	}, [scheduleManualScrollReset]);
	(0, import_react.useEffect)(() => {
		const rail = railRef.current;
		if (!rail) return;
		rail.addEventListener("wheel", handleRailWheel, MONET_RAIL_SCROLL_EVENT_OPTIONS);
		rail.addEventListener("touchstart", handleRailTouchStart, MONET_RAIL_SCROLL_EVENT_OPTIONS);
		rail.addEventListener("touchmove", handleRailTouchMove, MONET_RAIL_SCROLL_EVENT_OPTIONS);
		rail.addEventListener("touchend", handleRailTouchEnd, MONET_RAIL_SCROLL_EVENT_OPTIONS);
		rail.addEventListener("touchcancel", handleRailTouchEnd, MONET_RAIL_SCROLL_EVENT_OPTIONS);
		return () => {
			rail.removeEventListener("wheel", handleRailWheel, MONET_RAIL_SCROLL_EVENT_OPTIONS);
			rail.removeEventListener("touchstart", handleRailTouchStart, MONET_RAIL_SCROLL_EVENT_OPTIONS);
			rail.removeEventListener("touchmove", handleRailTouchMove, MONET_RAIL_SCROLL_EVENT_OPTIONS);
			rail.removeEventListener("touchend", handleRailTouchEnd, MONET_RAIL_SCROLL_EVENT_OPTIONS);
			rail.removeEventListener("touchcancel", handleRailTouchEnd, MONET_RAIL_SCROLL_EVENT_OPTIONS);
		};
	}, [
		handleRailTouchEnd,
		handleRailTouchMove,
		handleRailTouchStart,
		handleRailWheel
	]);
	const handleLineSeek = (0, import_react.useCallback)((line) => {
		if (!canSeek) return;
		onLyricLineSeek?.(line.startTime);
		setManualScrollAnchorIndex(null);
	}, [canSeek, onLyricLineSeek]);
	(0, import_react.useEffect)(() => {
		return () => {
			if (manualScrollResetRef.current !== null) window.clearTimeout(manualScrollResetRef.current);
		};
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		ref: railRef,
		className: "relative select-none overflow-hidden",
		style: {
			height: `clamp(280px, 52vh, ${railMaxHeightPx}px)`,
			maxWidth: `${railMaxWidthPx}px`,
			marginLeft: alignEnd ? "auto" : `-${glowBufferPx}px`,
			marginRight: `-${glowBufferPx}px`,
			paddingLeft: `${glowBufferPx}px`,
			paddingRight: `${glowBufferPx}px`,
			touchAction: "none",
			userSelect: "none",
			WebkitUserSelect: "none",
			WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, black 11%, black 88%, transparent 100%)",
			maskImage: "linear-gradient(to bottom, transparent 0%, black 11%, black 88%, transparent 100%)"
		},
		children: positionedEntries.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, {
			initial: false,
			children: positionedEntries.map((entry) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MonetRailLine, {
				entry,
				currentTime,
				theme,
				lyricFontPx,
				fontStack,
				translationFontStack,
				glowBufferPx,
				vGlowBufferPx,
				fontsEpoch,
				wordColorMatchers,
				audioPower,
				onLineSeek: handleLineSeek,
				canSeek,
				disableEntryMotion: isManualScrolling,
				renderStaticPassed: isManualScrolling && entry.index !== currentLineIndex,
				alignEnd
			}, entry.key))
		}) : emptyText ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: `absolute ${alignEnd ? "right-0" : "left-0"} top-1/2 -translate-y-1/2`,
			style: {
				color: theme.primaryColor,
				fontSize: "clamp(1.8rem, 4.2vw, 3.2rem)",
				fontWeight: lyricFontWeight,
				letterSpacing: 0,
				opacity: .72
			},
			children: emptyText
		}) : null
	});
};
/** The cover the stack is heading towards - the top layer not on its way back out. */
var monetPortraitTargetSource = (layers) => {
	for (let index = layers.length - 1; index >= 0; index -= 1) if (!layers[index].leaving) return layers[index].src;
	return null;
};
/**
* Stacks a decoded cover on top. A repeat of the cover already on top is dropped: the effect that
* decodes re-runs whenever the URL changes, and a URL that changes to itself is not a new cover.
*
* `handoffAt`, given while a hand-off runs, is where it stands: the cover fades in along it. A
* hand-off fades in one cover. A song's cover often comes again at another address while the
* hand-off runs (the network copy, then the cached one): the newer one takes the place of the cover
* fading along it, from where that one began, so the fade goes on as it was.
*/
var pushMonetPortraitLayer = (layers, src, key, handoffAt) => {
	if (monetPortraitTargetSource(layers) === src) return layers;
	const top = layers[layers.length - 1];
	if (handoffAt !== void 0 && top?.handoffFrom !== void 0) return [...layers.slice(0, -1), {
		key,
		src,
		handoffFrom: top.handoffFrom
	}];
	const next = [...layers, handoffAt === void 0 ? {
		key,
		src
	} : {
		key,
		src,
		handoffFrom: handoffAt
	}];
	return next.length > 4 ? next.slice(next.length - 4) : next;
};
/**
* Drops everything below `key` once that layer has finished fading in.
*
* Keyed rather than "keep the last one" because the timer that calls this is armed against a
* particular layer, and a cover that arrived while it was running has its own timer behind it.
* A key no longer in the stack has already been settled past, so the stack is left alone.
*/
var settleMonetPortraitLayers = (layers, key) => {
	const index = layers.findIndex((layer) => layer.key === key);
	return index <= 0 ? layers : layers.slice(index);
};
/**
* The stack once the hand-off is over: no cover fades along it any more, nor along the next one.
* `src` is the cover asked for now. When it is one beneath the cover that was fading in along the
* hand-off, the blend went back to it (a cancel): that cover fades back out rather than on in, which
* would brighten it only for the cover beneath to be stacked over it again.
*/
var endMonetPortraitHandoff = (layers, src) => {
	const handoffIndex = layers.findIndex((layer) => layer.handoffFrom !== void 0);
	if (handoffIndex < 0) return layers;
	const wentBack = Boolean(src) && layers.slice(0, handoffIndex).some((layer) => layer.src === src && !layer.leaving);
	return layers.map((layer) => {
		if (layer.handoffFrom === void 0) return layer;
		return wentBack ? {
			key: layer.key,
			src: layer.src,
			leaving: true
		} : {
			key: layer.key,
			src: layer.src
		};
	});
};
/** The stack once the covers going back out have faded away. */
var dropLeavingMonetPortraitLayers = (layers) => layers.some((layer) => layer.leaving) ? layers.filter((layer) => !layer.leaving) : layers;
//#endregion
//#region src/components/visualizer/monet/MonetPortraitImage.tsx
/** One cover of the stack, fading to `opacity` over `fadeMs`, or along `progress` while it is given. */
var MonetPortraitLayerImage = ({ src, opacity: target, fadeMs, progress, from }) => {
	const opacity = useMotionValue(progress ? target * progressSince(progress.get(), from) : 0);
	(0, import_react.useEffect)(() => {
		if (progress) {
			const follow = (value) => opacity.set(target * progressSince(value, from));
			follow(progress.get());
			return progress.on("change", follow);
		}
		const fade = animate(opacity, target, {
			duration: fadeMs / 1e3,
			ease: "easeInOut"
		});
		return () => fade.stop();
	}, [
		opacity,
		target,
		fadeMs,
		progress,
		from
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.img, {
		src,
		style: { opacity },
		decoding: "async",
		alt: "",
		className: "absolute inset-0 h-full w-full object-cover",
		draggable: false,
		"data-monet-portrait-image": true
	});
};
/**
* Hands the cover over in place instead of replacing it.
*
* The frame used to swap the image node the moment a new URL arrived, so it stood empty for as
* long as that URL took to reach the screen - the flash at a track change, and a long one whenever
* the cover resolved from the network rather than the cache. Here the URL is decoded off-screen
* first and only then stacked over the cover already showing, which means the frame is never empty
* and a URL that never decodes at all (a revoked blob, the failure this component was originally
* written for) leaves the previous cover up rather than punching a hole.
*/
var MonetPortraitImage = ({ src, fadeMs = 900, progress }) => {
	const [layers, setLayers] = (0, import_react.useState)([]);
	const layerKeyRef = (0, import_react.useRef)(0);
	const progressRef = (0, import_react.useRef)(progress);
	const srcRef = (0, import_react.useRef)(src);
	(0, import_react.useLayoutEffect)(() => {
		srcRef.current = src;
	});
	(0, import_react.useEffect)(() => {
		progressRef.current = progress;
		if (!progress) setLayers((current) => endMonetPortraitHandoff(current, srcRef.current));
	}, [progress]);
	(0, import_react.useEffect)(() => {
		if (!src) return;
		let cancelled = false;
		const stack = () => {
			if (cancelled) return;
			layerKeyRef.current += 1;
			const key = `monet-portrait-${layerKeyRef.current}`;
			const handoffAt = progressRef.current?.get();
			const along = handoffAt !== void 0 && handoffAt < 1 ? Math.max(0, handoffAt) : void 0;
			setLayers((current) => pushMonetPortraitLayer(current, src, key, along));
		};
		const loader = new Image();
		loader.decoding = "async";
		loader.src = src;
		if (typeof loader.decode === "function") loader.decode().then(stack, () => {});
		else loader.onload = stack;
		return () => {
			cancelled = true;
		};
	}, [src]);
	const top = layers.length > 1 ? layers[layers.length - 1] : null;
	const settlingKey = top && top.handoffFrom === void 0 && !top.leaving ? top.key : null;
	(0, import_react.useEffect)(() => {
		if (!settlingKey) return;
		const timer = window.setTimeout(() => setLayers((current) => settleMonetPortraitLayers(current, settlingKey)), fadeMs);
		return () => window.clearTimeout(timer);
	}, [fadeMs, settlingKey]);
	const hasLeaving = layers.some((layer) => layer.leaving);
	(0, import_react.useEffect)(() => {
		if (!hasLeaving) return;
		const timer = window.setTimeout(() => setLayers(dropLeavingMonetPortraitLayers), fadeMs);
		return () => window.clearTimeout(timer);
	}, [fadeMs, hasLeaving]);
	const targetOpacity = src ? 1 : 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "relative h-full w-full",
		children: layers.map((layer) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MonetPortraitLayerImage, {
			src: layer.src,
			opacity: layer.leaving ? 0 : targetOpacity,
			fadeMs,
			progress: layer.handoffFrom !== void 0 ? progress : void 0,
			from: layer.handoffFrom ?? 0
		}, layer.key))
	});
};
//#endregion
//#region src/components/visualizer/monet/monetSongHandoff.ts
/** Where on the hand-off (0..1) the words change song: its halfway mark, the audio crossover (handoffProgress.ts). */
var MONET_HANDOFF_TEXT_SWITCH = .5;
/** Whether the words show the incoming song at this point of the hand-off. */
var monetTextShowsIncoming = (progress) => progress >= MONET_HANDOFF_TEXT_SWITCH;
/** The song the words show: the props' until the hand-off has passed the crossover, the incoming one's after. */
var resolveMonetSongText = (shown, handoff, crossed) => handoff && crossed ? {
	seed: handoff.seed,
	songTitle: handoff.songTitle,
	songArtist: handoff.songArtist,
	songAlbum: handoff.songAlbum,
	lines: handoff.lines,
	currentTime: handoff.currentTime,
	currentLineIndex: handoff.currentLineIndex,
	theme: handoff.theme,
	subtitleTheme: handoff.subtitleTheme
} : shown;
//#endregion
//#region src/components/visualizer/monet/VisualizerMonet.tsx
var VisualizerMonet = (props) => {
	const { subtitleFontScale = 1, audioPower, audioBands, showText = true, showSubtitleTranslation = true, subtitleContentMode, coverUrl, staticMode = false, isPreviewMode = false, monetTuning = DEFAULT_MONET_TUNING, monetPortraitImage = null, onMonetTuningChange, onLyricLineSeek, songHandoff = null } = props;
	const { t } = useTranslation();
	const tooltipTheme = (0, import_react.useMemo)(() => ({ isDaylight: props.isDaylight ?? false }), [props.isDaylight]);
	const renderQuality = useLyricRenderQuality(monetTuning.render);
	const audioRenderScale = isPreviewMode ? 1 : renderQuality.scale;
	const handoffProgress = songHandoff?.progress ?? null;
	const readCrossed = () => handoffProgress ? monetTextShowsIncoming(handoffProgress.get()) : false;
	const [handoffCrossed, setHandoffCrossed] = (0, import_react.useState)(readCrossed);
	const [crossedFor, setCrossedFor] = (0, import_react.useState)(handoffProgress);
	if (crossedFor !== handoffProgress) {
		setCrossedFor(handoffProgress);
		setHandoffCrossed(readCrossed());
	}
	(0, import_react.useEffect)(() => {
		if (!handoffProgress) {
			setHandoffCrossed(false);
			return;
		}
		const check = (value) => setHandoffCrossed(monetTextShowsIncoming(value));
		check(handoffProgress.get());
		return handoffProgress.on("change", check);
	}, [handoffProgress]);
	const { currentTime, currentLineIndex, lines, songTitle, songArtist, songAlbum, seed, theme, subtitleTheme } = resolveMonetSongText(props, songHandoff, handoffCrossed);
	const resolvedSubtitleContentMode = resolveSubtitleContentMode(subtitleContentMode, showSubtitleTranslation);
	const handleSetMonetTuning = onMonetTuningChange;
	const mirrored = monetTuning.mirrorLayout === true;
	const side = mirrored ? -1 : 1;
	const showPortrait = monetTuning.portraitSource !== "none";
	const descriptionVisibility = resolveMonetChromeVisibility(monetTuning.descriptionVisibility, monetTuning.showDescription);
	const hangerVisibility = resolveMonetChromeVisibility(monetTuning.portraitHangerVisibility, monetTuning.showPortraitDragHanger);
	const [isEditingPosition, setIsEditingPosition] = (0, import_react.useState)(false);
	const [isHangerHovered, setIsHangerHovered] = (0, import_react.useState)(false);
	const initialOffsetX = monetTuning.portraitOffsetX ?? 0;
	const initialScreenOffsetX = initialOffsetX * side;
	const offsetX = useMotionValue(initialScreenOffsetX);
	(0, import_react.useEffect)(() => {
		offsetX.set(initialScreenOffsetX);
	}, [initialScreenOffsetX, offsetX]);
	const dragControls = useDragControls();
	const isDraggingRef = (0, import_react.useRef)(false);
	const shellRef = (0, import_react.useRef)(null);
	const [introKey, setIntroKey] = (0, import_react.useState)(0);
	const lastTimeRef = (0, import_react.useRef)(0);
	useMotionValueEvent(currentTime, "change", (latest) => {
		const wasAtEnd = lastTimeRef.current > 2;
		if (latest < .1 && wasAtEnd) setIntroKey((prev) => prev + 1);
		lastTimeRef.current = latest;
	});
	const songIdentifier = seed ?? songTitle ?? "";
	const [introSong, setIntroSong] = (0, import_react.useState)(songIdentifier);
	if (introSong !== songIdentifier) {
		setIntroSong(songIdentifier);
		setIntroKey((prev) => prev + 1);
	}
	const { activeLine, recentCompletedLine, upcomingLine, currentTimeValue } = useVisualizerRuntime({
		currentTime,
		currentLineIndex,
		lines,
		getLineEndTime: getLineRenderEndTime
	});
	const visibleLineEntries = (0, import_react.useMemo)(() => buildMonetVisibleLineEntries({
		lines,
		currentLineIndex,
		activeLine,
		recentCompletedLine,
		upcomingLine,
		currentTime: currentTimeValue,
		before: 2,
		after: 2
	}), [
		activeLine,
		currentLineIndex,
		currentTimeValue,
		lines,
		recentCompletedLine,
		upcomingLine
	]);
	const shellWidth = useElementWidth(shellRef);
	const lyricFontStack = (0, import_react.useMemo)(() => resolveThemeFontStack(theme), [theme]);
	const translationFontStack = (0, import_react.useMemo)(() => resolveThemeTranslationFontStack(subtitleTheme ?? theme), [subtitleTheme, theme]);
	const fontScale = monetTuning.fontScale;
	const largeScreenScale = resolveMonetLargeScreenScale(shellWidth);
	const lyricFontPx = resolveClampFontPx(1.34, 2.75, 2.28) * fontScale * largeScreenScale;
	const inactiveFontPx = resolveClampFontPx(1.08, 2, 1.48) * fontScale * largeScreenScale;
	const translationFontPx = resolveClampFontPx(.94, 1.28, 1.14) * fontScale * subtitleFontScale * largeScreenScale;
	const rowMaxWidthPx = Math.round(MONET_ROW_BASE_MAX_WIDTH_PX * largeScreenScale);
	const portraitMaxPx = Math.round(430 * largeScreenScale);
	const portraitInnerMaxPx = Math.round(380 * largeScreenScale);
	const titleMaxRem = (2.8 * largeScreenScale).toFixed(3);
	const artistMaxRem = (1.8 * largeScreenScale).toFixed(3);
	const headerMaxWidth = `max(12rem, calc(100% - max(0px, calc(${showPortrait && monetTuning.portraitStyle === "square" ? `0.35135 * clamp(210px, 26vw, ${portraitInnerMaxPx}px) - 3rem` : "0px"})) - ${showPortrait ? Math.abs(Math.min(0, initialOffsetX)) : 0}px))`;
	const primaryMetaLabel = songArtist?.trim() || "Monet";
	const secondaryMetaLabel = songAlbum?.trim() || "Monet";
	const capsuleLabel = monetTuning.customDescription?.trim() || theme.description?.trim() || theme.name?.trim() || "Monet";
	const portraitCoverUrl = songHandoff ? songHandoff.coverUrl ?? (handoffCrossed ? null : coverUrl) : coverUrl;
	const portraitUrl = monetTuning.portraitSource === "custom" ? monetPortraitImage?.url ?? portraitCoverUrl : portraitCoverUrl ?? monetPortraitImage?.url;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(VisualizerShell, {
		theme,
		audioPower,
		audioBands,
		sharedProps: props,
		children: [
			showText && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				initial: { opacity: 0 },
				animate: { opacity: 1 },
				transition: {
					duration: 2.2,
					ease: "easeOut"
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MonetFloatingDecor, {
					theme,
					staticMode
				})
			}, `decor-${introKey}`),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				ref: shellRef,
				className: "relative z-10 flex h-full w-full items-center justify-center overflow-hidden",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: `flex h-full w-full items-center ${mirrored ? "flex-row-reverse" : "flex-row"}`,
					style: { maxWidth: `${rowMaxWidthPx}px` },
					children: [showText && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: `flex min-h-0 min-w-0 flex-1 flex-col justify-center px-5 py-5 sm:px-8 sm:py-6 lg:px-14 lg:py-8 2xl:px-20 ${mirrored ? "items-end text-right" : ""}`,
						"data-monet-mirrored": mirrored ? "" : void 0,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: `mb-3 space-y-1.5 ${mirrored ? "flex w-full flex-col items-end" : ""}`,
								style: { maxWidth: headerMaxWidth },
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
									initial: {
										opacity: 0,
										x: -30 * side,
										y: -10
									},
									animate: {
										opacity: 1,
										x: 0,
										y: 0
									},
									transition: {
										duration: 1.2,
										ease: [
											.25,
											1,
											.5,
											1
										],
										delay: .15
									},
									className: `truncate italic ${mirrored ? "max-w-full" : ""}`,
									style: {
										color: colorWithAlpha(theme.primaryColor, .96),
										fontSize: `clamp(1rem, 1.8vw, ${artistMaxRem}rem)`,
										letterSpacing: 0,
										...mirrored ? {
											paddingRight: "0.3em",
											marginRight: "-0.3em"
										} : null
									},
									children: primaryMetaLabel
								}, `artist-${introKey}`), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
									initial: { scaleY: 0 },
									animate: { scaleY: 1 },
									transition: {
										duration: 1.5,
										ease: [
											.25,
											1,
											.5,
											1
										],
										delay: .5
									},
									className: "h-14 w-px rounded-full",
									style: {
										originY: 0,
										background: `linear-gradient(180deg, ${colorWithAlpha(theme.primaryColor, .72)}, transparent)`
									}
								}, `line-${introKey}`)]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
								initial: {
									opacity: 0,
									x: -40 * side
								},
								animate: {
									opacity: 1,
									x: 0
								},
								transition: {
									duration: 1.3,
									ease: [
										.25,
										1,
										.5,
										1
									],
									delay: .3
								},
								style: { maxWidth: headerMaxWidth },
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mb-6 flex flex-col space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										style: { filter: `drop-shadow(0 14px 18px ${colorWithAlpha(theme.backgroundColor, .28)})` },
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "line-clamp-2 font-semibold leading-[1.06]",
											style: {
												color: theme.primaryColor,
												fontSize: `clamp(1.45rem, 3.3vw, ${titleMaxRem}rem)`,
												letterSpacing: 0,
												overflowWrap: "anywhere",
												paddingBlock: "0.25em",
												marginTop: "-0.25em",
												marginBottom: "-0.12em"
											},
											children: songTitle || "Monet"
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "truncate text-sm uppercase",
										style: {
											color: colorWithAlpha(theme.secondaryColor, .84),
											letterSpacing: 0
										},
										children: secondaryMetaLabel
									})]
								})
							}, `title-${introKey}`),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
								initial: {
									opacity: 0,
									y: 20
								},
								animate: {
									opacity: 1,
									y: 0
								},
								transition: {
									duration: 1.2,
									ease: [
										.25,
										1,
										.5,
										1
									],
									delay: .65
								},
								className: mirrored ? "w-full" : void 0,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MonetLyricsRail, {
									entries: visibleLineEntries,
									lines,
									currentLineIndex,
									currentTime,
									theme,
									lyricFontPx,
									inactiveFontPx,
									translationFontPx,
									fontStack: lyricFontStack,
									translationFontStack,
									subtitleTheme,
									keywordColoringEnabled: monetTuning.keywordColoringEnabled,
									emptyText: "",
									subtitleContentMode: resolvedSubtitleContentMode,
									audioPower,
									audioBands,
									onLyricLineSeek,
									seekDisabled: isPreviewMode,
									layoutScale: largeScreenScale,
									alignEnd: mirrored
								})
							}, `rail-${introKey}`),
							descriptionVisibility !== "hidden" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
								initial: {
									opacity: 0,
									scale: .9,
									y: 10
								},
								animate: {
									opacity: 1,
									scale: 1,
									y: 0
								},
								transition: {
									duration: 1,
									ease: [
										.25,
										1,
										.5,
										1
									],
									delay: .95
								},
								className: "group/monet-description relative mt-auto w-fit pt-4 before:absolute before:-inset-x-6 before:top-0 before:-bottom-6 before:content-['']",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: `inline-flex items-center gap-3 rounded-full border px-4 py-2 backdrop-blur-md transition-opacity duration-200 motion-reduce:transition-none ${descriptionVisibility === "always" ? "opacity-100" : "opacity-0 group-hover/monet-description:opacity-100 [@media(hover:none)]:opacity-100"}`,
									style: {
										borderColor: colorWithAlpha(theme.primaryColor, .16),
										backgroundColor: colorWithAlpha(theme.backgroundColor, .18),
										color: colorWithAlpha(theme.primaryColor, .9)
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "h-2.5 w-2.5 rounded-full",
										style: { backgroundColor: theme.accentColor }
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs uppercase",
										style: { letterSpacing: 0 },
										children: capsuleLabel
									})]
								})
							}, `desc-${introKey}`)
						]
					}), showText && showPortrait ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
						initial: {
							opacity: 0,
							x: 50 * side,
							scale: .95,
							rotate: side
						},
						animate: {
							opacity: 1,
							x: 0,
							scale: 1,
							rotate: 0
						},
						transition: {
							duration: 1.6,
							ease: [
								.25,
								1,
								.5,
								1
							],
							delay: .25
						},
						className: `hidden min-w-0 items-center justify-center overflow-visible px-3 md:flex select-none ${mirrored ? "pl-5 sm:pl-8 lg:justify-start lg:pl-10 xl:pl-12" : "pr-5 sm:pr-8 lg:justify-end lg:pr-10 xl:pr-12"}`,
						style: { flex: `0 0 clamp(220px, 28vw, ${portraitMaxPx}px)` },
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative w-full",
							style: { maxWidth: `clamp(210px, 26vw, ${portraitInnerMaxPx}px)` },
							children: [isEditingPosition && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "absolute border-2 border-dashed rounded-[2.5rem] pointer-events-none",
								style: {
									borderColor: colorWithAlpha(theme.primaryColor, .24),
									[mirrored ? "right" : "left"]: monetTuning.portraitStyle === "square" ? "calc(-35.135% - 150px)" : -150,
									[mirrored ? "left" : "right"]: 0,
									top: -12,
									bottom: -12,
									zIndex: 5
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: (e) => {
										e.stopPropagation();
										offsetX.set(0);
									},
									className: `absolute -top-10 ${mirrored ? "left-0" : "right-0"} pointer-events-auto rounded-full p-2 text-xs backdrop-blur-md transition-all active:scale-95 flex items-center justify-center font-medium`,
									style: {
										backgroundColor: colorWithAlpha(theme.backgroundColor, .86),
										color: theme.primaryColor,
										border: `1px solid ${colorWithAlpha(theme.primaryColor, .16)}`,
										boxShadow: `0 4px 12px ${colorWithAlpha("#000000", .12)}`
									},
									title: t("ui.reset"),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { size: 14 })
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
								drag: isEditingPosition ? "x" : false,
								dragControls,
								dragListener: false,
								dragConstraints: mirrored ? {
									left: 0,
									right: 150
								} : {
									left: -150,
									right: 0
								},
								dragElastic: 0,
								dragMomentum: false,
								style: {
									x: offsetX,
									touchAction: isEditingPosition ? "none" : "auto"
								},
								onDragStart: () => {
									isDraggingRef.current = true;
								},
								onDragEnd: () => {
									setTimeout(() => {
										isDraggingRef.current = false;
									}, 50);
								},
								className: "w-full relative",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
									animate: theme.animationIntensity === "chaotic" ? {
										y: [
											0,
											-18,
											0,
											18,
											0
										],
										x: [
											0,
											-9,
											0,
											9,
											0
										],
										rotate: [
											0,
											1.2,
											0,
											-1.2,
											0
										]
									} : {
										y: 0,
										x: 0,
										rotate: 0
									},
									transition: theme.animationIntensity === "chaotic" ? {
										duration: 9,
										repeat: Infinity,
										ease: "easeInOut",
										delay: .2
									} : {
										duration: .8,
										ease: "easeOut"
									},
									className: "group/monet-cover relative",
									style: {
										width: monetTuning.portraitStyle === "square" ? "135.135%" : "100%",
										marginLeft: monetTuning.portraitStyle === "square" && !mirrored ? "-35.135%" : "0%",
										willChange: "transform",
										transform: "translateZ(0)"
									},
									children: [hangerVisibility !== "hidden" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsKitThemeContext.Provider, {
										value: tooltipTheme,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
											text: t(isEditingPosition ? "options.monetPortraitPositionEditing" : "options.monetPortraitPositionHint"),
											className: `group/monet-hanger absolute -top-6 ${mirrored ? "left-5" : "right-5"} z-20 flex h-20 w-9 justify-center pt-3`,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.button, {
												type: "button",
												"aria-label": t(isEditingPosition ? "options.monetPortraitPositionEditing" : "options.monetPortraitPositionHint"),
												"aria-pressed": isEditingPosition,
												onKeyDown: (e) => {
													if (!isEditingPosition || e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
													e.preventDefault();
													const next = offsetX.get() + (e.key === "ArrowLeft" ? -5 : 5);
													offsetX.set(mirrored ? Math.min(150, Math.max(0, next)) : Math.min(0, Math.max(-150, next)));
												},
												onPointerDown: (e) => {
													if (isEditingPosition) {
														e.preventDefault();
														dragControls.start(e);
													}
												},
												onClick: (e) => {
													e.stopPropagation();
													if (isDraggingRef.current) return;
													if (!isEditingPosition) setIsEditingPosition(true);
													else {
														const finalOffset = Math.round(offsetX.get() * side);
														handleSetMonetTuning?.({
															...monetTuning,
															portraitOffsetX: finalOffset
														});
														setIsEditingPosition(false);
													}
												},
												onMouseEnter: () => setIsHangerHovered(true),
												onMouseLeave: () => setIsHangerHovered(false),
												className: `h-14 w-3 cursor-pointer rounded-full shadow-md transition-[opacity,transform] duration-200 hover:scale-y-105 active:scale-y-95 focus-visible:opacity-100 [@media(hover:none)]:opacity-100 ${isEditingPosition || hangerVisibility === "always" ? "opacity-100" : "opacity-0 group-hover/monet-cover:opacity-100"}`,
												animate: isEditingPosition ? {
													borderColor: [
														colorWithAlpha(theme.accentColor, .3),
														colorWithAlpha(theme.accentColor, 1),
														colorWithAlpha(theme.accentColor, .3)
													],
													boxShadow: [
														`0 0 2px ${colorWithAlpha(theme.accentColor, .2)}, 0 8px 18px ${colorWithAlpha("#000000", .24)}`,
														`0 0 10px ${colorWithAlpha(theme.accentColor, .65)}, 0 8px 18px ${colorWithAlpha("#000000", .24)}`,
														`0 0 2px ${colorWithAlpha(theme.accentColor, .2)}, 0 8px 18px ${colorWithAlpha("#000000", .24)}`
													]
												} : {
													borderColor: isHangerHovered ? colorWithAlpha(theme.primaryColor, .36) : colorWithAlpha(theme.primaryColor, 0),
													boxShadow: `0 8px 18px ${colorWithAlpha("#000000", .24)}`
												},
												transition: isEditingPosition ? {
													duration: 1.5,
													repeat: Infinity,
													ease: "easeInOut"
												} : { duration: .2 },
												style: {
													backgroundColor: colorWithAlpha(theme.backgroundColor, .86),
													borderWidth: "1.5px",
													borderStyle: "solid",
													touchAction: isEditingPosition ? "none" : "auto"
												}
											})
										})
									}), monetTuning.portraitStyle === "square" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "relative w-full aspect-square overflow-hidden rounded-[2rem] bg-center transition-[box-shadow,background-color] duration-1000",
										style: {
											boxShadow: `0 36px 80px ${colorWithAlpha(theme.backgroundColor, .45)}, 0 20px 42px ${colorWithAlpha(theme.accentColor, .22)}, 0 0 0 1px ${colorWithAlpha(theme.primaryColor, .06)}`,
											backgroundColor: colorWithAlpha(theme.primaryColor, .08)
										},
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MonetPortraitImage, {
											src: portraitUrl,
											progress: songHandoff?.progress
										})
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "relative w-full aspect-[0.74] p-1.5 rounded-[2.15rem] border backdrop-blur-sm transition-[box-shadow,background-color,border-color] duration-1000",
										style: {
											borderColor: colorWithAlpha(theme.primaryColor, .1),
											backgroundColor: colorWithAlpha(theme.backgroundColor, .15),
											boxShadow: `0 24px 60px ${colorWithAlpha(theme.backgroundColor, .35)}`
										},
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-full h-full overflow-hidden rounded-[1.85rem] bg-center transition-colors duration-1000",
											style: { backgroundColor: colorWithAlpha(theme.primaryColor, .08) },
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MonetPortraitImage, {
												src: portraitUrl,
												progress: songHandoff?.progress
											})
										})
									})]
								})
							})]
						})
					}) : null]
				})
			}),
			showText && monetTuning.showAudioVisualization && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				initial: {
					opacity: 0,
					y: 15
				},
				animate: {
					opacity: 1,
					y: 0
				},
				transition: {
					duration: 1.2,
					ease: [
						.25,
						1,
						.5,
						1
					],
					delay: .8
				},
				className: `absolute bottom-0 ${mirrored ? "right-0" : "left-0"} z-20 h-10 overflow-hidden px-5 sm:px-8 lg:px-14`,
				style: { width: "min(450px, 55vw)" },
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "h-full w-full",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioOverlay, {
						audioPower,
						audioBands,
						theme,
						mode: monetTuning.audioStyle,
						staticMode,
						isPreviewMode,
						renderScale: audioRenderScale
					})
				})
			}, `audio-${introKey}`)
		]
	});
};
//#endregion
export { buildMonetDisplayTokens, VisualizerMonet as default, resolveMonetLyricContext };
