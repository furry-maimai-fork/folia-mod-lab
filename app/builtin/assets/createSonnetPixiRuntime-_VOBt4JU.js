import { r as __toESM, t as __commonJSMin } from "./rolldown-runtime-DC62tzP2.js";
import { t as require_react } from "./react-DGJh82ui.js";
import { t as require_react_dom } from "./react-dom-CXSXGzSp.js";
import { i as resolveGlowColorStrength } from "./colorMix-18bH04yK.js";
import { a as downbeatImpact, r as beatImpact } from "./motionSignals-RTRVfzYW.js";
import { u as resolveLyricPixelRatio } from "./lyricRenderQuality-DBrYt9RT.js";
import { a as visualizerHash01, i as mixVisualizerSeed, r as hashVisualizerSeed } from "./visualizerSeedHash-QUinXl6C.js";
import { i as prepareWithSegments, n as layoutWithLines } from "./layout-XOiwsFxG.js";
import { $ as resolveLucideIcon, F as resolveThemeFontStack, Hn as getBeatFxLastBeat, I as resolveThemeFontWeight, Jn as isBeatFxReady, P as normalizeFontWeight, Q as loadLucideIcons, Un as getBeatFxLastDownbeat, Wn as getBeatFxRotationSign, cn as snapResolutionToTexturePool, et as resolveLucideIconNames, qn as isBeatFxHearing } from "./stage-D88CC_mX.js";
import { et as extensions } from "./Shader-B-ThFsYS.js";
import { _ as DifferenceBlend, a as PinLightBlend, b as ColorBurnBlend, c as LuminosityBlend, d as LinearBurnBlend, f as LightenBlend, g as DivideBlend, h as ExclusionBlend, i as SaturationBlend, l as LinearLightBlend, m as HardLightBlend, n as SubtractBlend, o as OverlayBlend, p as HardMixBlend, r as SoftLightBlend, s as NegationBlend, t as VividLightBlend, u as LinearDodgeBlend, v as DarkenBlend, x as ColorBlend, y as ColorDodgeBlend } from "./VividLightBlend-DcYH0TYl.js";
import { a as loadPixi, i as linkPixiPrograms, n as PixiSceneCache, r as makePixiContext, t as PIXI_FILTER_VERTEX } from "./pixiFilterVertex-CsXWd74V.js";
import { i as unloadPixiDisplayTree, n as destroyPixiDisplayTree, t as destroyPixiContainerChildren } from "./pixiDisplayResources-DebuT7OS.js";
import { n as findSonnetParagraphIndexAtTime, r as SONNET_TRANSITION_KINDS } from "./VisualizerSonnet-CyLGScQC.js";
import { _ as resolveSonnetSegmentNormalOffset, a as clamp01, c as easeSonnetInOut, d as resolveShotProgress, f as resolveSonnetAnimationScale, g as resolveSonnetSegmentDepth, h as resolveSonnetFocusWeights, i as resolveSonnetPostProcessProfile, l as resolveSegmentProgress, m as resolveSonnetCameraBreath, n as createSonnetHaloLayer, o as easeSonnetElasticOut, p as resolveSonnetBreathWeight, s as easeSonnetExpoOut, t as applySonnetScenePostProcess, u as resolveShotMotionFrame, v as resolveSonnetSmoothedCameraFocus, y as resolveTimelineShake } from "./sonnetPostProcess-B5-hHU5b.js";
var resolveSonnetGeoVariant = (seed) => (Math.trunc(seed) % 100 + 100) % 100;
var resolveSonnetGeoCycle = (seed) => Math.floor(Math.trunc(seed) / 100);
var resolveSonnetGeoSubVariant = (seed, count) => {
	return (resolveSonnetGeoCycle(seed) % count + count) % count;
};
var resolveSonnetMoleculeVariant = (seed) => resolveSonnetGeoSubVariant(seed, 3);
var resolveSonnetHudRotationQuarterTurns = (seed) => resolveSonnetGeoSubVariant(seed, 4);
var tracePolygon$1 = (target, points) => {
	target.moveTo(points[0][0], points[0][1]);
	for (let index = 1; index < points.length; index += 1) target.lineTo(points[index][0], points[index][1]);
	return target.lineTo(points[0][0], points[0][1]);
};
var drawFace = (target, points, color, fillAlpha) => {
	tracePolygon$1(target, points).fill({
		color,
		alpha: fillAlpha
	});
};
var drawSonnetSolidCuboid = (target, x, y, width, height, depthX, depthY, color, alpha) => {
	const left = x - width / 2;
	const right = x + width / 2;
	const top = y - height / 2;
	const bottom = y + height / 2;
	const front = [
		[left, top],
		[right, top],
		[right, bottom],
		[left, bottom]
	];
	const topFace = [
		[left, top],
		[left + depthX, top + depthY],
		[right + depthX, top + depthY],
		[right, top]
	];
	const sideFace = [
		[right, top],
		[right + depthX, top + depthY],
		[right + depthX, bottom + depthY],
		[right, bottom]
	];
	drawFace(target, topFace, color, alpha * .42);
	drawFace(target, sideFace, color, alpha * .68);
	drawFace(target, front, color, alpha * .24);
};
var drawSonnetExtrudedPolygon = (target, front, depthX, depthY, color, alpha) => {
	const back = front.map(([x, y]) => [x + depthX, y + depthY]);
	for (let index = 0; index < front.length; index += 1) {
		const next = (index + 1) % front.length;
		drawFace(target, [
			front[index],
			back[index],
			back[next],
			front[next]
		], color, alpha * (.34 + index % 3 * .12));
	}
	drawFace(target, front, color, alpha * .22);
};
var drawSonnetTriangularPrism = (target, x, y, width, height, depthX, depthY, color, alpha) => drawSonnetExtrudedPolygon(target, [
	[x, y - height / 2],
	[x + width / 2, y + height / 2],
	[x - width / 2, y + height / 2]
], depthX, depthY, color, alpha);
var drawSonnetHexagonalPrism = (target, x, y, width, height, depthX, depthY, color, alpha) => drawSonnetExtrudedPolygon(target, [
	[x - width * .25, y - height / 2],
	[x + width * .25, y - height / 2],
	[x + width / 2, y],
	[x + width * .25, y + height / 2],
	[x - width * .25, y + height / 2],
	[x - width / 2, y]
], depthX, depthY, color, alpha);
var drawSonnetTrapezoidPrism = (target, x, y, topWidth, bottomWidth, height, depthX, depthY, color, alpha) => drawSonnetExtrudedPolygon(target, [
	[x - topWidth / 2, y - height / 2],
	[x + topWidth / 2, y - height / 2],
	[x + bottomWidth / 2, y + height / 2],
	[x - bottomWidth / 2, y + height / 2]
], depthX, depthY, color, alpha);
//#endregion
//#region node_modules/react-dom/cjs/react-dom-server-legacy.browser.production.js
/**
* @license React
* react-dom-server-legacy.browser.production.js
*
* Copyright (c) Meta Platforms, Inc. and affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*/
var require_react_dom_server_legacy_browser_production = /* @__PURE__ */ __commonJSMin(((exports) => {
	var React = require_react();
	var ReactDOM = require_react_dom();
	function formatProdErrorMessage(code) {
		var url = "https://react.dev/errors/" + code;
		if (1 < arguments.length) {
			url += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var i = 2; i < arguments.length; i++) url += "&args[]=" + encodeURIComponent(arguments[i]);
		}
		return "Minified React error #" + code + "; visit " + url + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	var REACT_ELEMENT_TYPE = Symbol.for("react.transitional.element");
	var REACT_PORTAL_TYPE = Symbol.for("react.portal");
	var REACT_FRAGMENT_TYPE = Symbol.for("react.fragment");
	var REACT_STRICT_MODE_TYPE = Symbol.for("react.strict_mode");
	var REACT_PROFILER_TYPE = Symbol.for("react.profiler");
	var REACT_CONSUMER_TYPE = Symbol.for("react.consumer");
	var REACT_CONTEXT_TYPE = Symbol.for("react.context");
	var REACT_FORWARD_REF_TYPE = Symbol.for("react.forward_ref");
	var REACT_SUSPENSE_TYPE = Symbol.for("react.suspense");
	var REACT_SUSPENSE_LIST_TYPE = Symbol.for("react.suspense_list");
	var REACT_MEMO_TYPE = Symbol.for("react.memo");
	var REACT_LAZY_TYPE = Symbol.for("react.lazy");
	var REACT_SCOPE_TYPE = Symbol.for("react.scope");
	var REACT_ACTIVITY_TYPE = Symbol.for("react.activity");
	var REACT_LEGACY_HIDDEN_TYPE = Symbol.for("react.legacy_hidden");
	var REACT_MEMO_CACHE_SENTINEL = Symbol.for("react.memo_cache_sentinel");
	var REACT_VIEW_TRANSITION_TYPE = Symbol.for("react.view_transition");
	var REACT_RECOVERABLE_TYPE = Symbol.for("react.recoverable");
	var MAYBE_ITERATOR_SYMBOL = Symbol.iterator;
	function getIteratorFn(maybeIterable) {
		if (null === maybeIterable || "object" !== typeof maybeIterable) return null;
		maybeIterable = MAYBE_ITERATOR_SYMBOL && maybeIterable[MAYBE_ITERATOR_SYMBOL] || maybeIterable["@@iterator"];
		return "function" === typeof maybeIterable ? maybeIterable : null;
	}
	var REACT_OPTIMISTIC_KEY = Symbol.for("react.optimistic_key");
	var isArrayImpl = Array.isArray;
	function murmurhash3_32_gc(key, seed) {
		var remainder = key.length & 3;
		var bytes = key.length - remainder;
		var h1 = seed;
		for (seed = 0; seed < bytes;) {
			var k1 = key.charCodeAt(seed) & 255 | (key.charCodeAt(++seed) & 255) << 8 | (key.charCodeAt(++seed) & 255) << 16 | (key.charCodeAt(++seed) & 255) << 24;
			++seed;
			k1 = 3432918353 * (k1 & 65535) + ((3432918353 * (k1 >>> 16) & 65535) << 16) & 4294967295;
			k1 = k1 << 15 | k1 >>> 17;
			k1 = 461845907 * (k1 & 65535) + ((461845907 * (k1 >>> 16) & 65535) << 16) & 4294967295;
			h1 ^= k1;
			h1 = h1 << 13 | h1 >>> 19;
			h1 = 5 * (h1 & 65535) + ((5 * (h1 >>> 16) & 65535) << 16) & 4294967295;
			h1 = (h1 & 65535) + 27492 + (((h1 >>> 16) + 58964 & 65535) << 16);
		}
		k1 = 0;
		switch (remainder) {
			case 3: k1 ^= (key.charCodeAt(seed + 2) & 255) << 16;
			case 2: k1 ^= (key.charCodeAt(seed + 1) & 255) << 8;
			case 1: k1 ^= key.charCodeAt(seed) & 255, k1 = 3432918353 * (k1 & 65535) + ((3432918353 * (k1 >>> 16) & 65535) << 16) & 4294967295, k1 = k1 << 15 | k1 >>> 17, h1 ^= 461845907 * (k1 & 65535) + ((461845907 * (k1 >>> 16) & 65535) << 16) & 4294967295;
		}
		h1 ^= key.length;
		h1 ^= h1 >>> 16;
		h1 = 2246822507 * (h1 & 65535) + ((2246822507 * (h1 >>> 16) & 65535) << 16) & 4294967295;
		h1 ^= h1 >>> 13;
		h1 = 3266489909 * (h1 & 65535) + ((3266489909 * (h1 >>> 16) & 65535) << 16) & 4294967295;
		return (h1 ^ h1 >>> 16) >>> 0;
	}
	var assign = Object.assign;
	var hasOwnProperty = Object.prototype.hasOwnProperty;
	var VALID_ATTRIBUTE_NAME_REGEX = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$");
	var illegalAttributeNameCache = {};
	var validatedAttributeNameCache = {};
	function isAttributeNameSafe(attributeName) {
		if (hasOwnProperty.call(validatedAttributeNameCache, attributeName)) return !0;
		if (hasOwnProperty.call(illegalAttributeNameCache, attributeName)) return !1;
		if (VALID_ATTRIBUTE_NAME_REGEX.test(attributeName)) return validatedAttributeNameCache[attributeName] = !0;
		illegalAttributeNameCache[attributeName] = !0;
		return !1;
	}
	var unitlessNumbers = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
	var aliases = /* @__PURE__ */ new Map([
		["acceptCharset", "accept-charset"],
		["htmlFor", "for"],
		["httpEquiv", "http-equiv"],
		["crossOrigin", "crossorigin"],
		["accentHeight", "accent-height"],
		["alignmentBaseline", "alignment-baseline"],
		["arabicForm", "arabic-form"],
		["baselineShift", "baseline-shift"],
		["capHeight", "cap-height"],
		["clipPath", "clip-path"],
		["clipRule", "clip-rule"],
		["colorInterpolation", "color-interpolation"],
		["colorInterpolationFilters", "color-interpolation-filters"],
		["colorProfile", "color-profile"],
		["colorRendering", "color-rendering"],
		["dominantBaseline", "dominant-baseline"],
		["enableBackground", "enable-background"],
		["fillOpacity", "fill-opacity"],
		["fillRule", "fill-rule"],
		["floodColor", "flood-color"],
		["floodOpacity", "flood-opacity"],
		["fontFamily", "font-family"],
		["fontSize", "font-size"],
		["fontSizeAdjust", "font-size-adjust"],
		["fontStretch", "font-stretch"],
		["fontStyle", "font-style"],
		["fontVariant", "font-variant"],
		["fontWeight", "font-weight"],
		["glyphName", "glyph-name"],
		["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
		["glyphOrientationVertical", "glyph-orientation-vertical"],
		["horizAdvX", "horiz-adv-x"],
		["horizOriginX", "horiz-origin-x"],
		["imageRendering", "image-rendering"],
		["letterSpacing", "letter-spacing"],
		["lightingColor", "lighting-color"],
		["markerEnd", "marker-end"],
		["markerMid", "marker-mid"],
		["markerStart", "marker-start"],
		["maskType", "mask-type"],
		["overlinePosition", "overline-position"],
		["overlineThickness", "overline-thickness"],
		["paintOrder", "paint-order"],
		["panose-1", "panose-1"],
		["pointerEvents", "pointer-events"],
		["renderingIntent", "rendering-intent"],
		["shapeRendering", "shape-rendering"],
		["stopColor", "stop-color"],
		["stopOpacity", "stop-opacity"],
		["strikethroughPosition", "strikethrough-position"],
		["strikethroughThickness", "strikethrough-thickness"],
		["strokeDasharray", "stroke-dasharray"],
		["strokeDashoffset", "stroke-dashoffset"],
		["strokeLinecap", "stroke-linecap"],
		["strokeLinejoin", "stroke-linejoin"],
		["strokeMiterlimit", "stroke-miterlimit"],
		["strokeOpacity", "stroke-opacity"],
		["strokeWidth", "stroke-width"],
		["textAnchor", "text-anchor"],
		["textDecoration", "text-decoration"],
		["textRendering", "text-rendering"],
		["transformOrigin", "transform-origin"],
		["underlinePosition", "underline-position"],
		["underlineThickness", "underline-thickness"],
		["unicodeBidi", "unicode-bidi"],
		["unicodeRange", "unicode-range"],
		["unitsPerEm", "units-per-em"],
		["vAlphabetic", "v-alphabetic"],
		["vHanging", "v-hanging"],
		["vIdeographic", "v-ideographic"],
		["vMathematical", "v-mathematical"],
		["vectorEffect", "vector-effect"],
		["vertAdvY", "vert-adv-y"],
		["vertOriginX", "vert-origin-x"],
		["vertOriginY", "vert-origin-y"],
		["wordSpacing", "word-spacing"],
		["writingMode", "writing-mode"],
		["xmlnsXlink", "xmlns:xlink"],
		["xHeight", "x-height"]
	]);
	var matchHtmlRegExp = /["'&<>]/;
	function escapeTextForBrowser(text) {
		if ("boolean" === typeof text || "number" === typeof text || "bigint" === typeof text) return "" + text;
		text = "" + text;
		var match = matchHtmlRegExp.exec(text);
		if (match) {
			var html = "", index, lastIndex = 0;
			for (index = match.index; index < text.length; index++) {
				switch (text.charCodeAt(index)) {
					case 34:
						match = "&quot;";
						break;
					case 38:
						match = "&amp;";
						break;
					case 39:
						match = "&#x27;";
						break;
					case 60:
						match = "&lt;";
						break;
					case 62:
						match = "&gt;";
						break;
					default: continue;
				}
				lastIndex !== index && (html += text.slice(lastIndex, index));
				lastIndex = index + 1;
				html += match;
			}
			text = lastIndex !== index ? html + text.slice(lastIndex, index) : html;
		}
		return text;
	}
	var uppercasePattern = /([A-Z])/g;
	var msPattern = /^ms-/;
	var isJavaScriptProtocol = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
	function sanitizeURL(url) {
		return isJavaScriptProtocol.test("" + url) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : url;
	}
	var ReactSharedInternals = React.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
	var ReactDOMSharedInternals = ReactDOM.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
	var sharedNotPendingObject = {
		pending: !1,
		data: null,
		method: null,
		action: null
	};
	var previousDispatcher = ReactDOMSharedInternals.d;
	ReactDOMSharedInternals.d = {
		f: previousDispatcher.f,
		r: previousDispatcher.r,
		D: prefetchDNS,
		C: preconnect,
		L: preload,
		m: preloadModule,
		X: preinitScript,
		S: preinitStyle,
		M: preinitModuleScript
	};
	var PRELOAD_NO_CREDS = [];
	var currentlyFlushingRenderState = null;
	var scriptRegex = /(<\/|<)(s)(cript)/gi;
	function scriptReplacer(match, prefix, s, suffix) {
		return "" + prefix + ("s" === s ? "\\u0073" : "\\u0053") + suffix;
	}
	function createResumableState(identifierPrefix, externalRuntimeConfig, bootstrapScriptContent, bootstrapScripts, bootstrapModules) {
		return {
			idPrefix: void 0 === identifierPrefix ? "" : identifierPrefix,
			nextFormID: 0,
			streamingFormat: 0,
			bootstrapScriptContent,
			bootstrapScripts,
			bootstrapModules,
			instructions: 0,
			hasBody: !1,
			hasHtml: !1,
			unknownResources: {},
			dnsResources: {},
			connectResources: {
				default: {},
				anonymous: {},
				credentials: {}
			},
			imageResources: {},
			styleResources: {},
			scriptResources: {},
			moduleUnknownResources: {},
			moduleScriptResources: {}
		};
	}
	function createFormatContext(insertionMode, selectedValue, tagScope, viewTransition) {
		return {
			insertionMode,
			selectedValue,
			tagScope,
			viewTransition
		};
	}
	function getChildFormatContext(parentContext, type, props) {
		var subtreeScope = parentContext.tagScope & -25;
		switch (type) {
			case "noscript": return createFormatContext(2, null, subtreeScope | 1, null);
			case "select": return createFormatContext(2, null != props.value ? props.value : props.defaultValue, subtreeScope, null);
			case "svg": return createFormatContext(4, null, subtreeScope, null);
			case "picture": return createFormatContext(2, null, subtreeScope | 2, null);
			case "math": return createFormatContext(5, null, subtreeScope, null);
			case "foreignObject": return createFormatContext(2, null, subtreeScope, null);
			case "table": return createFormatContext(6, null, subtreeScope, null);
			case "thead":
			case "tbody":
			case "tfoot": return createFormatContext(7, null, subtreeScope, null);
			case "colgroup": return createFormatContext(9, null, subtreeScope, null);
			case "tr": return createFormatContext(8, null, subtreeScope, null);
			case "head":
				if (2 > parentContext.insertionMode) return createFormatContext(3, null, subtreeScope, null);
				break;
			case "html": if (0 === parentContext.insertionMode) return createFormatContext(1, null, subtreeScope, null);
		}
		return 6 <= parentContext.insertionMode || 2 > parentContext.insertionMode ? createFormatContext(2, null, subtreeScope, null) : null !== parentContext.viewTransition || parentContext.tagScope !== subtreeScope ? createFormatContext(parentContext.insertionMode, parentContext.selectedValue, subtreeScope, null) : parentContext;
	}
	function getSuspenseViewTransition(parentViewTransition) {
		return null === parentViewTransition ? null : {
			update: parentViewTransition.update,
			enter: "none",
			exit: "none",
			share: parentViewTransition.update,
			parentEnter: "none",
			parentExit: "none",
			name: parentViewTransition.autoName,
			autoName: parentViewTransition.autoName,
			nameIdx: 0
		};
	}
	function getSuspenseFallbackFormatContext(resumableState, parentContext) {
		parentContext.tagScope & 32 && (resumableState.instructions |= 128);
		return createFormatContext(parentContext.insertionMode, parentContext.selectedValue, parentContext.tagScope | 12, getSuspenseViewTransition(parentContext.viewTransition));
	}
	function getSuspenseContentFormatContext(resumableState, parentContext) {
		resumableState = getSuspenseViewTransition(parentContext.viewTransition);
		var subtreeScope = parentContext.tagScope | 16;
		null !== resumableState && "none" !== resumableState.share && (subtreeScope |= 64);
		return createFormatContext(parentContext.insertionMode, parentContext.selectedValue, subtreeScope, resumableState);
	}
	function makeId(resumableState, treeId, localId) {
		resumableState = "_" + resumableState.idPrefix + "R_" + treeId;
		0 < localId && (resumableState += "H" + localId.toString(32));
		return resumableState + "_";
	}
	function pushViewTransitionAttributes(target, formatContext) {
		formatContext = formatContext.viewTransition;
		null !== formatContext && ("auto" !== formatContext.name && (pushStringAttribute(target, "vt-name", 0 === formatContext.nameIdx ? formatContext.name : formatContext.name + "_" + formatContext.nameIdx), formatContext.nameIdx++), pushStringAttribute(target, "vt-update", formatContext.update), "none" !== formatContext.enter && pushStringAttribute(target, "vt-enter", formatContext.enter), "none" !== formatContext.exit && pushStringAttribute(target, "vt-exit", formatContext.exit), "none" !== formatContext.share && pushStringAttribute(target, "vt-share", formatContext.share));
	}
	var styleNameCache = /* @__PURE__ */ new Map();
	function pushStyleAttribute(target, style) {
		if ("object" !== typeof style) throw Error(formatProdErrorMessage(62));
		var isFirst = !0, styleName;
		for (styleName in style) if (hasOwnProperty.call(style, styleName)) {
			var styleValue = style[styleName];
			if (null != styleValue && "boolean" !== typeof styleValue && "" !== styleValue) {
				if (0 === styleName.indexOf("--")) {
					var nameChunk = escapeTextForBrowser(styleName);
					styleValue = escapeTextForBrowser(("" + styleValue).trim());
				} else nameChunk = styleNameCache.get(styleName), void 0 === nameChunk && (nameChunk = escapeTextForBrowser(styleName.replace(uppercasePattern, "-$1").toLowerCase().replace(msPattern, "-ms-")), styleNameCache.set(styleName, nameChunk)), styleValue = "number" === typeof styleValue ? 0 === styleValue || unitlessNumbers.has(styleName) ? "" + styleValue : styleValue + "px" : escapeTextForBrowser(("" + styleValue).trim());
				isFirst ? (isFirst = !1, target.push(" style=\"", nameChunk, ":", styleValue)) : target.push(";", nameChunk, ":", styleValue);
			}
		}
		isFirst || target.push("\"");
	}
	function pushBooleanAttribute(target, name, value) {
		value && "function" !== typeof value && "symbol" !== typeof value && target.push(" ", name, "=\"\"");
	}
	function pushStringAttribute(target, name, value) {
		"function" !== typeof value && "symbol" !== typeof value && "boolean" !== typeof value && target.push(" ", name, "=\"", escapeTextForBrowser(value), "\"");
	}
	var actionJavaScriptURL = escapeTextForBrowser("javascript:throw new Error('React form unexpectedly submitted.')");
	function pushAdditionalFormField(value, key) {
		this.push("<input type=\"hidden\"");
		validateAdditionalFormField(value);
		pushStringAttribute(this, "name", key);
		pushStringAttribute(this, "value", value);
		this.push("/>");
	}
	function validateAdditionalFormField(value) {
		if ("string" !== typeof value) throw Error(formatProdErrorMessage(480));
	}
	function getCustomFormFields(resumableState, formAction) {
		if ("function" === typeof formAction.$$FORM_ACTION) {
			var id = resumableState.nextFormID++;
			resumableState = resumableState.idPrefix + id;
			try {
				var customFields = formAction.$$FORM_ACTION(resumableState);
				if (customFields) customFields.data?.forEach(validateAdditionalFormField);
				return customFields;
			} catch (x) {
				if ("object" === typeof x && null !== x && "function" === typeof x.then) throw x;
			}
		}
		return null;
	}
	function pushFormActionAttribute(target, resumableState, renderState, formAction, formEncType, formMethod, formTarget, name) {
		var formData = null;
		if ("function" === typeof formAction) {
			var customFields = getCustomFormFields(resumableState, formAction);
			null !== customFields ? (name = customFields.name, formAction = customFields.action || "", formEncType = customFields.encType, formMethod = customFields.method, formTarget = customFields.target, formData = customFields.data) : (target.push(" ", "formAction", "=\"", actionJavaScriptURL, "\""), formTarget = formMethod = formEncType = formAction = name = null, injectFormReplayingRuntime(resumableState, renderState));
		}
		null != name && pushAttribute(target, "name", name);
		null != formAction && pushAttribute(target, "formAction", formAction);
		null != formEncType && pushAttribute(target, "formEncType", formEncType);
		null != formMethod && pushAttribute(target, "formMethod", formMethod);
		null != formTarget && pushAttribute(target, "formTarget", formTarget);
		return formData;
	}
	function pushAttribute(target, name, value) {
		switch (name) {
			case "className":
				pushStringAttribute(target, "class", value);
				break;
			case "tabIndex":
				pushStringAttribute(target, "tabindex", value);
				break;
			case "dir":
			case "role":
			case "viewBox":
			case "width":
			case "height":
				pushStringAttribute(target, name, value);
				break;
			case "style":
				pushStyleAttribute(target, value);
				break;
			case "src":
			case "href": if ("" === value) break;
			case "action":
			case "formAction":
				if (null == value || "function" === typeof value || "symbol" === typeof value || "boolean" === typeof value) break;
				value = sanitizeURL("" + value);
				target.push(" ", name, "=\"", escapeTextForBrowser(value), "\"");
				break;
			case "defaultValue":
			case "defaultChecked":
			case "innerHTML":
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "ref": break;
			case "autoFocus":
			case "multiple":
			case "muted":
				pushBooleanAttribute(target, name.toLowerCase(), value);
				break;
			case "xlinkHref":
				if ("function" === typeof value || "symbol" === typeof value || "boolean" === typeof value) break;
				value = sanitizeURL("" + value);
				target.push(" ", "xlink:href", "=\"", escapeTextForBrowser(value), "\"");
				break;
			case "contentEditable":
			case "spellCheck":
			case "draggable":
			case "value":
			case "autoReverse":
			case "externalResourcesRequired":
			case "focusable":
			case "preserveAlpha":
				"function" !== typeof value && "symbol" !== typeof value && target.push(" ", name, "=\"", escapeTextForBrowser(value), "\"");
				break;
			case "inert":
			case "allowFullScreen":
			case "async":
			case "autoPlay":
			case "controls":
			case "credentialless":
			case "default":
			case "defer":
			case "disabled":
			case "disablePictureInPicture":
			case "disableRemotePlayback":
			case "formNoValidate":
			case "hidden":
			case "loop":
			case "noModule":
			case "noValidate":
			case "open":
			case "playsInline":
			case "readOnly":
			case "required":
			case "reversed":
			case "scoped":
			case "seamless":
			case "itemScope":
				value && "function" !== typeof value && "symbol" !== typeof value && target.push(" ", name, "=\"\"");
				break;
			case "capture":
			case "download":
				!0 === value ? target.push(" ", name, "=\"\"") : !1 !== value && "function" !== typeof value && "symbol" !== typeof value && target.push(" ", name, "=\"", escapeTextForBrowser(value), "\"");
				break;
			case "cols":
			case "rows":
			case "size":
			case "span":
				"function" !== typeof value && "symbol" !== typeof value && !isNaN(value) && 1 <= value && target.push(" ", name, "=\"", escapeTextForBrowser(value), "\"");
				break;
			case "rowSpan":
			case "start":
				"function" === typeof value || "symbol" === typeof value || isNaN(value) || target.push(" ", name, "=\"", escapeTextForBrowser(value), "\"");
				break;
			case "xlinkActuate":
				pushStringAttribute(target, "xlink:actuate", value);
				break;
			case "xlinkArcrole":
				pushStringAttribute(target, "xlink:arcrole", value);
				break;
			case "xlinkRole":
				pushStringAttribute(target, "xlink:role", value);
				break;
			case "xlinkShow":
				pushStringAttribute(target, "xlink:show", value);
				break;
			case "xlinkTitle":
				pushStringAttribute(target, "xlink:title", value);
				break;
			case "xlinkType":
				pushStringAttribute(target, "xlink:type", value);
				break;
			case "xmlBase":
				pushStringAttribute(target, "xml:base", value);
				break;
			case "xmlLang":
				pushStringAttribute(target, "xml:lang", value);
				break;
			case "xmlSpace":
				pushStringAttribute(target, "xml:space", value);
				break;
			default: if (!(2 < name.length) || "o" !== name[0] && "O" !== name[0] || "n" !== name[1] && "N" !== name[1]) {
				if (name = aliases.get(name) || name, isAttributeNameSafe(name)) {
					switch (typeof value) {
						case "function":
						case "symbol": return;
						case "boolean":
							var prefix$8 = name.toLowerCase().slice(0, 5);
							if ("data-" !== prefix$8 && "aria-" !== prefix$8) return;
					}
					target.push(" ", name, "=\"", escapeTextForBrowser(value), "\"");
				}
			}
		}
	}
	function pushInnerHTML(target, innerHTML, children) {
		if (null != innerHTML) {
			if (null != children) throw Error(formatProdErrorMessage(60));
			if ("object" !== typeof innerHTML || !("__html" in innerHTML)) throw Error(formatProdErrorMessage(61));
			innerHTML = innerHTML.__html;
			null !== innerHTML && void 0 !== innerHTML && target.push("" + innerHTML);
		}
	}
	function flattenOptionChildren(children) {
		var content = "";
		React.Children.forEach(children, function(child) {
			null != child && (content += child);
		});
		return content;
	}
	function injectFormReplayingRuntime(resumableState, renderState) {
		if (0 === (resumableState.instructions & 16)) {
			resumableState.instructions |= 16;
			var preamble = renderState.preamble, bootstrapChunks = renderState.bootstrapChunks;
			(preamble.htmlChunks || preamble.headChunks) && 0 === bootstrapChunks.length ? (bootstrapChunks.push(renderState.startInlineScript), pushCompletedShellIdAttribute(bootstrapChunks, resumableState), bootstrapChunks.push(">", "addEventListener(\"submit\",function(a){if(!a.defaultPrevented){var b=a.target,d=a.submitter,c=b.action,e=d;if(d){var f=d.getAttribute(\"formAction\");null!=f&&(c=f,e=null)}\"javascript:throw new Error('React form unexpectedly submitted.')\"===c&&(a.preventDefault(),a=new FormData(b,e),c=b.ownerDocument||b,(c.$$reactFormReplay=c.$$reactFormReplay||[]).push(b,d,a))}});", "<\/script>")) : bootstrapChunks.unshift(renderState.startInlineScript, ">", "addEventListener(\"submit\",function(a){if(!a.defaultPrevented){var b=a.target,d=a.submitter,c=b.action,e=d;if(d){var f=d.getAttribute(\"formAction\");null!=f&&(c=f,e=null)}\"javascript:throw new Error('React form unexpectedly submitted.')\"===c&&(a.preventDefault(),a=new FormData(b,e),c=b.ownerDocument||b,(c.$$reactFormReplay=c.$$reactFormReplay||[]).push(b,d,a))}});", "<\/script>");
		}
	}
	function pushLinkImpl(target, props) {
		target.push(startChunkForTag("link"));
		for (var propKey in props) if (hasOwnProperty.call(props, propKey)) {
			var propValue = props[propKey];
			if (null != propValue) switch (propKey) {
				case "children":
				case "dangerouslySetInnerHTML": throw Error(formatProdErrorMessage(399, "link"));
				default: pushAttribute(target, propKey, propValue);
			}
		}
		target.push("/>");
		return null;
	}
	var styleRegex = /(<\/|<)(s)(tyle)/gi;
	function styleReplacer(match, prefix, s, suffix) {
		return "" + prefix + ("s" === s ? "\\73 " : "\\53 ") + suffix;
	}
	function pushSelfClosing(target, props, tag, formatContext) {
		target.push(startChunkForTag(tag));
		for (var propKey in props) if (hasOwnProperty.call(props, propKey)) {
			var propValue = props[propKey];
			if (null != propValue) switch (propKey) {
				case "children":
				case "dangerouslySetInnerHTML": throw Error(formatProdErrorMessage(399, tag));
				default: pushAttribute(target, propKey, propValue);
			}
		}
		pushViewTransitionAttributes(target, formatContext);
		target.push("/>");
		return null;
	}
	function pushTitleImpl(target, props) {
		target.push(startChunkForTag("title"));
		var children = null, innerHTML = null, propKey;
		for (propKey in props) if (hasOwnProperty.call(props, propKey)) {
			var propValue = props[propKey];
			if (null != propValue) switch (propKey) {
				case "children":
					children = propValue;
					break;
				case "dangerouslySetInnerHTML":
					innerHTML = propValue;
					break;
				default: pushAttribute(target, propKey, propValue);
			}
		}
		target.push(">");
		props = Array.isArray(children) ? 2 > children.length ? children[0] : null : children;
		"function" !== typeof props && "symbol" !== typeof props && null !== props && void 0 !== props && target.push(escapeTextForBrowser("" + props));
		pushInnerHTML(target, innerHTML, children);
		target.push(endChunkForTag("title"));
		return null;
	}
	function pushScriptImpl(target, props) {
		target.push(startChunkForTag("script"));
		var children = null, innerHTML = null, propKey;
		for (propKey in props) if (hasOwnProperty.call(props, propKey)) {
			var propValue = props[propKey];
			if (null != propValue) switch (propKey) {
				case "children":
					children = propValue;
					break;
				case "dangerouslySetInnerHTML":
					innerHTML = propValue;
					break;
				default: pushAttribute(target, propKey, propValue);
			}
		}
		target.push(">");
		pushInnerHTML(target, innerHTML, children);
		"string" === typeof children && target.push(("" + children).replace(scriptRegex, scriptReplacer));
		target.push(endChunkForTag("script"));
		return null;
	}
	function pushStartSingletonElement(target, props, tag, formatContext) {
		target.push(startChunkForTag(tag));
		var innerHTML = tag = null, propKey;
		for (propKey in props) if (hasOwnProperty.call(props, propKey)) {
			var propValue = props[propKey];
			if (null != propValue) switch (propKey) {
				case "children":
					tag = propValue;
					break;
				case "dangerouslySetInnerHTML":
					innerHTML = propValue;
					break;
				default: pushAttribute(target, propKey, propValue);
			}
		}
		pushViewTransitionAttributes(target, formatContext);
		target.push(">");
		pushInnerHTML(target, innerHTML, tag);
		return tag;
	}
	function pushStartGenericElement(target, props, tag, formatContext) {
		target.push(startChunkForTag(tag));
		var innerHTML = tag = null, propKey;
		for (propKey in props) if (hasOwnProperty.call(props, propKey)) {
			var propValue = props[propKey];
			if (null != propValue) switch (propKey) {
				case "children":
					tag = propValue;
					break;
				case "dangerouslySetInnerHTML":
					innerHTML = propValue;
					break;
				default: pushAttribute(target, propKey, propValue);
			}
		}
		pushViewTransitionAttributes(target, formatContext);
		target.push(">");
		pushInnerHTML(target, innerHTML, tag);
		return "string" === typeof tag ? (target.push(escapeTextForBrowser(tag)), null) : tag;
	}
	var VALID_TAG_REGEX = /^[a-zA-Z][a-zA-Z:_\.\-\d]*$/;
	var validatedTagCache = /* @__PURE__ */ new Map();
	function startChunkForTag(tag) {
		var tagStartChunk = validatedTagCache.get(tag);
		if (void 0 === tagStartChunk) {
			if (!VALID_TAG_REGEX.test(tag)) throw Error(formatProdErrorMessage(65, tag));
			tagStartChunk = "<" + tag;
			validatedTagCache.set(tag, tagStartChunk);
		}
		return tagStartChunk;
	}
	function pushStartInstance(target$jscomp$0, type, props, resumableState, renderState, preambleState, hoistableState, formatContext, textEmbedded) {
		switch (type) {
			case "div":
			case "span":
			case "svg":
			case "path": break;
			case "a":
				target$jscomp$0.push(startChunkForTag("a"));
				var children = null, innerHTML = null, propKey;
				for (propKey in props) if (hasOwnProperty.call(props, propKey)) {
					var propValue = props[propKey];
					if (null != propValue) switch (propKey) {
						case "children":
							children = propValue;
							break;
						case "dangerouslySetInnerHTML":
							innerHTML = propValue;
							break;
						case "href":
							"" === propValue ? pushStringAttribute(target$jscomp$0, "href", "") : pushAttribute(target$jscomp$0, propKey, propValue);
							break;
						default: pushAttribute(target$jscomp$0, propKey, propValue);
					}
				}
				pushViewTransitionAttributes(target$jscomp$0, formatContext);
				target$jscomp$0.push(">");
				pushInnerHTML(target$jscomp$0, innerHTML, children);
				if ("string" === typeof children) {
					target$jscomp$0.push(escapeTextForBrowser(children));
					var JSCompiler_inline_result = null;
				} else JSCompiler_inline_result = children;
				return JSCompiler_inline_result;
			case "g":
			case "p":
			case "li": break;
			case "select":
				target$jscomp$0.push(startChunkForTag("select"));
				var children$jscomp$0 = null, innerHTML$jscomp$0 = null, propKey$jscomp$0;
				for (propKey$jscomp$0 in props) if (hasOwnProperty.call(props, propKey$jscomp$0)) {
					var propValue$jscomp$0 = props[propKey$jscomp$0];
					if (null != propValue$jscomp$0) switch (propKey$jscomp$0) {
						case "children":
							children$jscomp$0 = propValue$jscomp$0;
							break;
						case "dangerouslySetInnerHTML":
							innerHTML$jscomp$0 = propValue$jscomp$0;
							break;
						case "defaultValue":
						case "value": break;
						default: pushAttribute(target$jscomp$0, propKey$jscomp$0, propValue$jscomp$0);
					}
				}
				pushViewTransitionAttributes(target$jscomp$0, formatContext);
				target$jscomp$0.push(">");
				pushInnerHTML(target$jscomp$0, innerHTML$jscomp$0, children$jscomp$0);
				return children$jscomp$0;
			case "option":
				var selectedValue = formatContext.selectedValue;
				target$jscomp$0.push(startChunkForTag("option"));
				var children$jscomp$1 = null, value = null, selected = null, innerHTML$jscomp$1 = null, propKey$jscomp$1;
				for (propKey$jscomp$1 in props) if (hasOwnProperty.call(props, propKey$jscomp$1)) {
					var propValue$jscomp$1 = props[propKey$jscomp$1];
					if (null != propValue$jscomp$1) switch (propKey$jscomp$1) {
						case "children":
							children$jscomp$1 = propValue$jscomp$1;
							break;
						case "selected":
							selected = propValue$jscomp$1;
							break;
						case "dangerouslySetInnerHTML":
							innerHTML$jscomp$1 = propValue$jscomp$1;
							break;
						case "value": value = propValue$jscomp$1;
						default: pushAttribute(target$jscomp$0, propKey$jscomp$1, propValue$jscomp$1);
					}
				}
				if (null != selectedValue) {
					var stringValue = null !== value ? "" + value : flattenOptionChildren(children$jscomp$1);
					if (isArrayImpl(selectedValue)) {
						for (var i = 0; i < selectedValue.length; i++) if ("" + selectedValue[i] === stringValue) {
							target$jscomp$0.push(" selected=\"\"");
							break;
						}
					} else "" + selectedValue === stringValue && target$jscomp$0.push(" selected=\"\"");
				} else selected && target$jscomp$0.push(" selected=\"\"");
				target$jscomp$0.push(">");
				pushInnerHTML(target$jscomp$0, innerHTML$jscomp$1, children$jscomp$1);
				return children$jscomp$1;
			case "textarea":
				target$jscomp$0.push(startChunkForTag("textarea"));
				var value$jscomp$0 = null, defaultValue = null, children$jscomp$2 = null, propKey$jscomp$2;
				for (propKey$jscomp$2 in props) if (hasOwnProperty.call(props, propKey$jscomp$2)) {
					var propValue$jscomp$2 = props[propKey$jscomp$2];
					if (null != propValue$jscomp$2) switch (propKey$jscomp$2) {
						case "children":
							children$jscomp$2 = propValue$jscomp$2;
							break;
						case "value":
							value$jscomp$0 = propValue$jscomp$2;
							break;
						case "defaultValue":
							defaultValue = propValue$jscomp$2;
							break;
						case "dangerouslySetInnerHTML": throw Error(formatProdErrorMessage(91));
						default: pushAttribute(target$jscomp$0, propKey$jscomp$2, propValue$jscomp$2);
					}
				}
				null === value$jscomp$0 && null !== defaultValue && (value$jscomp$0 = defaultValue);
				pushViewTransitionAttributes(target$jscomp$0, formatContext);
				target$jscomp$0.push(">");
				if (null != children$jscomp$2) {
					if (null != value$jscomp$0) throw Error(formatProdErrorMessage(92));
					if (isArrayImpl(children$jscomp$2)) {
						if (1 < children$jscomp$2.length) throw Error(formatProdErrorMessage(93));
						value$jscomp$0 = "" + children$jscomp$2[0];
					}
					value$jscomp$0 = "" + children$jscomp$2;
				}
				"string" === typeof value$jscomp$0 && "\n" === value$jscomp$0[0] && target$jscomp$0.push("\n");
				null !== value$jscomp$0 && target$jscomp$0.push(escapeTextForBrowser("" + value$jscomp$0));
				return null;
			case "input":
				target$jscomp$0.push(startChunkForTag("input"));
				var name = null, formAction = null, formEncType = null, formMethod = null, formTarget = null, value$jscomp$1 = null, defaultValue$jscomp$0 = null, checked = null, defaultChecked = null, propKey$jscomp$3;
				for (propKey$jscomp$3 in props) if (hasOwnProperty.call(props, propKey$jscomp$3)) {
					var propValue$jscomp$3 = props[propKey$jscomp$3];
					if (null != propValue$jscomp$3) switch (propKey$jscomp$3) {
						case "children":
						case "dangerouslySetInnerHTML": throw Error(formatProdErrorMessage(399, "input"));
						case "name":
							name = propValue$jscomp$3;
							break;
						case "formAction":
							formAction = propValue$jscomp$3;
							break;
						case "formEncType":
							formEncType = propValue$jscomp$3;
							break;
						case "formMethod":
							formMethod = propValue$jscomp$3;
							break;
						case "formTarget":
							formTarget = propValue$jscomp$3;
							break;
						case "defaultChecked":
							defaultChecked = propValue$jscomp$3;
							break;
						case "defaultValue":
							defaultValue$jscomp$0 = propValue$jscomp$3;
							break;
						case "checked":
							checked = propValue$jscomp$3;
							break;
						case "value":
							value$jscomp$1 = propValue$jscomp$3;
							break;
						default: pushAttribute(target$jscomp$0, propKey$jscomp$3, propValue$jscomp$3);
					}
				}
				var formData = pushFormActionAttribute(target$jscomp$0, resumableState, renderState, formAction, formEncType, formMethod, formTarget, name);
				null !== checked ? pushBooleanAttribute(target$jscomp$0, "checked", checked) : null !== defaultChecked && pushBooleanAttribute(target$jscomp$0, "checked", defaultChecked);
				null !== value$jscomp$1 ? pushAttribute(target$jscomp$0, "value", value$jscomp$1) : null !== defaultValue$jscomp$0 && pushAttribute(target$jscomp$0, "value", defaultValue$jscomp$0);
				pushViewTransitionAttributes(target$jscomp$0, formatContext);
				target$jscomp$0.push("/>");
				formData?.forEach(pushAdditionalFormField, target$jscomp$0);
				return null;
			case "button":
				target$jscomp$0.push(startChunkForTag("button"));
				var children$jscomp$3 = null, innerHTML$jscomp$2 = null, name$jscomp$0 = null, formAction$jscomp$0 = null, formEncType$jscomp$0 = null, formMethod$jscomp$0 = null, formTarget$jscomp$0 = null, propKey$jscomp$4;
				for (propKey$jscomp$4 in props) if (hasOwnProperty.call(props, propKey$jscomp$4)) {
					var propValue$jscomp$4 = props[propKey$jscomp$4];
					if (null != propValue$jscomp$4) switch (propKey$jscomp$4) {
						case "children":
							children$jscomp$3 = propValue$jscomp$4;
							break;
						case "dangerouslySetInnerHTML":
							innerHTML$jscomp$2 = propValue$jscomp$4;
							break;
						case "name":
							name$jscomp$0 = propValue$jscomp$4;
							break;
						case "formAction":
							formAction$jscomp$0 = propValue$jscomp$4;
							break;
						case "formEncType":
							formEncType$jscomp$0 = propValue$jscomp$4;
							break;
						case "formMethod":
							formMethod$jscomp$0 = propValue$jscomp$4;
							break;
						case "formTarget":
							formTarget$jscomp$0 = propValue$jscomp$4;
							break;
						default: pushAttribute(target$jscomp$0, propKey$jscomp$4, propValue$jscomp$4);
					}
				}
				var formData$jscomp$0 = pushFormActionAttribute(target$jscomp$0, resumableState, renderState, formAction$jscomp$0, formEncType$jscomp$0, formMethod$jscomp$0, formTarget$jscomp$0, name$jscomp$0);
				pushViewTransitionAttributes(target$jscomp$0, formatContext);
				target$jscomp$0.push(">");
				formData$jscomp$0?.forEach(pushAdditionalFormField, target$jscomp$0);
				pushInnerHTML(target$jscomp$0, innerHTML$jscomp$2, children$jscomp$3);
				if ("string" === typeof children$jscomp$3) {
					target$jscomp$0.push(escapeTextForBrowser(children$jscomp$3));
					var JSCompiler_inline_result$jscomp$0 = null;
				} else JSCompiler_inline_result$jscomp$0 = children$jscomp$3;
				return JSCompiler_inline_result$jscomp$0;
			case "form":
				target$jscomp$0.push(startChunkForTag("form"));
				var children$jscomp$4 = null, innerHTML$jscomp$3 = null, formAction$jscomp$1 = null, formEncType$jscomp$1 = null, formMethod$jscomp$1 = null, formTarget$jscomp$1 = null, propKey$jscomp$5;
				for (propKey$jscomp$5 in props) if (hasOwnProperty.call(props, propKey$jscomp$5)) {
					var propValue$jscomp$5 = props[propKey$jscomp$5];
					if (null != propValue$jscomp$5) switch (propKey$jscomp$5) {
						case "children":
							children$jscomp$4 = propValue$jscomp$5;
							break;
						case "dangerouslySetInnerHTML":
							innerHTML$jscomp$3 = propValue$jscomp$5;
							break;
						case "action":
							formAction$jscomp$1 = propValue$jscomp$5;
							break;
						case "encType":
							formEncType$jscomp$1 = propValue$jscomp$5;
							break;
						case "method":
							formMethod$jscomp$1 = propValue$jscomp$5;
							break;
						case "target":
							formTarget$jscomp$1 = propValue$jscomp$5;
							break;
						default: pushAttribute(target$jscomp$0, propKey$jscomp$5, propValue$jscomp$5);
					}
				}
				var formData$jscomp$1 = null, formActionName = null;
				if ("function" === typeof formAction$jscomp$1) {
					var customFields = getCustomFormFields(resumableState, formAction$jscomp$1);
					null !== customFields ? (formAction$jscomp$1 = customFields.action || "", formEncType$jscomp$1 = customFields.encType, formMethod$jscomp$1 = customFields.method, formTarget$jscomp$1 = customFields.target, formData$jscomp$1 = customFields.data, formActionName = customFields.name) : (target$jscomp$0.push(" ", "action", "=\"", actionJavaScriptURL, "\""), formTarget$jscomp$1 = formMethod$jscomp$1 = formEncType$jscomp$1 = formAction$jscomp$1 = null, injectFormReplayingRuntime(resumableState, renderState));
				}
				null != formAction$jscomp$1 && pushAttribute(target$jscomp$0, "action", formAction$jscomp$1);
				null != formEncType$jscomp$1 && pushAttribute(target$jscomp$0, "encType", formEncType$jscomp$1);
				null != formMethod$jscomp$1 && pushAttribute(target$jscomp$0, "method", formMethod$jscomp$1);
				null != formTarget$jscomp$1 && pushAttribute(target$jscomp$0, "target", formTarget$jscomp$1);
				pushViewTransitionAttributes(target$jscomp$0, formatContext);
				target$jscomp$0.push(">");
				null !== formActionName && (target$jscomp$0.push("<input type=\"hidden\""), pushStringAttribute(target$jscomp$0, "name", formActionName), target$jscomp$0.push("/>"), formData$jscomp$1?.forEach(pushAdditionalFormField, target$jscomp$0));
				pushInnerHTML(target$jscomp$0, innerHTML$jscomp$3, children$jscomp$4);
				if ("string" === typeof children$jscomp$4) {
					target$jscomp$0.push(escapeTextForBrowser(children$jscomp$4));
					var JSCompiler_inline_result$jscomp$1 = null;
				} else JSCompiler_inline_result$jscomp$1 = children$jscomp$4;
				return JSCompiler_inline_result$jscomp$1;
			case "menuitem":
				target$jscomp$0.push(startChunkForTag("menuitem"));
				for (var propKey$jscomp$6 in props) if (hasOwnProperty.call(props, propKey$jscomp$6)) {
					var propValue$jscomp$6 = props[propKey$jscomp$6];
					if (null != propValue$jscomp$6) switch (propKey$jscomp$6) {
						case "children":
						case "dangerouslySetInnerHTML": throw Error(formatProdErrorMessage(400));
						default: pushAttribute(target$jscomp$0, propKey$jscomp$6, propValue$jscomp$6);
					}
				}
				pushViewTransitionAttributes(target$jscomp$0, formatContext);
				target$jscomp$0.push(">");
				return null;
			case "object":
				target$jscomp$0.push(startChunkForTag("object"));
				var children$jscomp$5 = null, innerHTML$jscomp$4 = null, propKey$jscomp$7;
				for (propKey$jscomp$7 in props) if (hasOwnProperty.call(props, propKey$jscomp$7)) {
					var propValue$jscomp$7 = props[propKey$jscomp$7];
					if (null != propValue$jscomp$7) switch (propKey$jscomp$7) {
						case "children":
							children$jscomp$5 = propValue$jscomp$7;
							break;
						case "dangerouslySetInnerHTML":
							innerHTML$jscomp$4 = propValue$jscomp$7;
							break;
						case "data":
							var sanitizedValue = sanitizeURL("" + propValue$jscomp$7);
							if ("" === sanitizedValue) break;
							target$jscomp$0.push(" ", "data", "=\"", escapeTextForBrowser(sanitizedValue), "\"");
							break;
						default: pushAttribute(target$jscomp$0, propKey$jscomp$7, propValue$jscomp$7);
					}
				}
				pushViewTransitionAttributes(target$jscomp$0, formatContext);
				target$jscomp$0.push(">");
				pushInnerHTML(target$jscomp$0, innerHTML$jscomp$4, children$jscomp$5);
				if ("string" === typeof children$jscomp$5) {
					target$jscomp$0.push(escapeTextForBrowser(children$jscomp$5));
					var JSCompiler_inline_result$jscomp$2 = null;
				} else JSCompiler_inline_result$jscomp$2 = children$jscomp$5;
				return JSCompiler_inline_result$jscomp$2;
			case "title":
				var noscriptTagInScope = formatContext.tagScope & 1, isFallback = formatContext.tagScope & 4;
				if (4 === formatContext.insertionMode || noscriptTagInScope || null != props.itemProp) var JSCompiler_inline_result$jscomp$3 = pushTitleImpl(target$jscomp$0, props);
				else isFallback ? JSCompiler_inline_result$jscomp$3 = null : (pushTitleImpl(renderState.hoistableChunks, props), JSCompiler_inline_result$jscomp$3 = void 0);
				return JSCompiler_inline_result$jscomp$3;
			case "link":
				var noscriptTagInScope$jscomp$0 = formatContext.tagScope & 1, isFallback$jscomp$0 = formatContext.tagScope & 4, rel = props.rel, href = props.href, precedence = props.precedence;
				if (4 === formatContext.insertionMode || noscriptTagInScope$jscomp$0 || null != props.itemProp || "string" !== typeof rel || "string" !== typeof href || "" === href) {
					pushLinkImpl(target$jscomp$0, props);
					var JSCompiler_inline_result$jscomp$4 = null;
				} else if ("stylesheet" === props.rel) if ("string" !== typeof precedence || null != props.disabled || props.onLoad || props.onError) JSCompiler_inline_result$jscomp$4 = pushLinkImpl(target$jscomp$0, props);
				else {
					var styleQueue = renderState.styles.get(precedence), resourceState = resumableState.styleResources.hasOwnProperty(href) ? resumableState.styleResources[href] : void 0;
					if (null !== resourceState) {
						resumableState.styleResources[href] = null;
						styleQueue || (styleQueue = {
							precedence: escapeTextForBrowser(precedence),
							rules: [],
							hrefs: [],
							sheets: /* @__PURE__ */ new Map()
						}, renderState.styles.set(precedence, styleQueue));
						var resource = {
							state: 0,
							props: assign({}, props, {
								"data-precedence": props.precedence,
								precedence: null
							})
						};
						if (resourceState) {
							2 === resourceState.length && adoptPreloadCredentials(resource.props, resourceState);
							var preloadResource = renderState.preloads.stylesheets.get(href);
							preloadResource && 0 < preloadResource.length ? preloadResource.length = 0 : resource.state = 1;
						}
						styleQueue.sheets.set(href, resource);
						hoistableState && hoistableState.stylesheets.add(resource);
					} else if (styleQueue) {
						var resource$9 = styleQueue.sheets.get(href);
						resource$9 && hoistableState && hoistableState.stylesheets.add(resource$9);
					}
					textEmbedded && target$jscomp$0.push("<!-- -->");
					JSCompiler_inline_result$jscomp$4 = null;
				}
				else props.onLoad || props.onError ? JSCompiler_inline_result$jscomp$4 = pushLinkImpl(target$jscomp$0, props) : (textEmbedded && target$jscomp$0.push("<!-- -->"), JSCompiler_inline_result$jscomp$4 = isFallback$jscomp$0 ? null : pushLinkImpl(renderState.hoistableChunks, props));
				return JSCompiler_inline_result$jscomp$4;
			case "script":
				var noscriptTagInScope$jscomp$1 = formatContext.tagScope & 1, asyncProp = props.async;
				if ("string" !== typeof props.src || !props.src || !asyncProp || "function" === typeof asyncProp || "symbol" === typeof asyncProp || props.onLoad || props.onError || 4 === formatContext.insertionMode || noscriptTagInScope$jscomp$1 || null != props.itemProp) var JSCompiler_inline_result$jscomp$5 = pushScriptImpl(target$jscomp$0, props);
				else {
					var key = props.src;
					if ("module" === props.type) {
						var resources = resumableState.moduleScriptResources;
						var preloads = renderState.preloads.moduleScripts;
					} else resources = resumableState.scriptResources, preloads = renderState.preloads.scripts;
					var resourceState$jscomp$0 = resources.hasOwnProperty(key) ? resources[key] : void 0;
					if (null !== resourceState$jscomp$0) {
						resources[key] = null;
						var scriptProps = props;
						if (resourceState$jscomp$0) {
							2 === resourceState$jscomp$0.length && (scriptProps = assign({}, props), adoptPreloadCredentials(scriptProps, resourceState$jscomp$0));
							var preloadResource$jscomp$0 = preloads.get(key);
							preloadResource$jscomp$0 && (preloadResource$jscomp$0.length = 0);
						}
						var resource$jscomp$0 = [];
						renderState.scripts.add(resource$jscomp$0);
						pushScriptImpl(resource$jscomp$0, scriptProps);
					}
					textEmbedded && target$jscomp$0.push("<!-- -->");
					JSCompiler_inline_result$jscomp$5 = null;
				}
				return JSCompiler_inline_result$jscomp$5;
			case "style":
				var noscriptTagInScope$jscomp$2 = formatContext.tagScope & 1, precedence$jscomp$0 = props.precedence, href$jscomp$0 = props.href, nonce = props.nonce;
				if (4 === formatContext.insertionMode || noscriptTagInScope$jscomp$2 || null != props.itemProp || "string" !== typeof precedence$jscomp$0 || "string" !== typeof href$jscomp$0 || "" === href$jscomp$0) {
					target$jscomp$0.push(startChunkForTag("style"));
					var children$jscomp$6 = null, innerHTML$jscomp$5 = null, propKey$jscomp$8;
					for (propKey$jscomp$8 in props) if (hasOwnProperty.call(props, propKey$jscomp$8)) {
						var propValue$jscomp$8 = props[propKey$jscomp$8];
						if (null != propValue$jscomp$8) switch (propKey$jscomp$8) {
							case "children":
								children$jscomp$6 = propValue$jscomp$8;
								break;
							case "dangerouslySetInnerHTML":
								innerHTML$jscomp$5 = propValue$jscomp$8;
								break;
							default: pushAttribute(target$jscomp$0, propKey$jscomp$8, propValue$jscomp$8);
						}
					}
					target$jscomp$0.push(">");
					var child = Array.isArray(children$jscomp$6) ? 2 > children$jscomp$6.length ? children$jscomp$6[0] : null : children$jscomp$6;
					"function" !== typeof child && "symbol" !== typeof child && null !== child && void 0 !== child && target$jscomp$0.push(("" + child).replace(styleRegex, styleReplacer));
					pushInnerHTML(target$jscomp$0, innerHTML$jscomp$5, children$jscomp$6);
					target$jscomp$0.push(endChunkForTag("style"));
					var JSCompiler_inline_result$jscomp$6 = null;
				} else {
					var styleQueue$jscomp$0 = renderState.styles.get(precedence$jscomp$0);
					if (null !== (resumableState.styleResources.hasOwnProperty(href$jscomp$0) ? resumableState.styleResources[href$jscomp$0] : void 0)) {
						resumableState.styleResources[href$jscomp$0] = null;
						styleQueue$jscomp$0 || (styleQueue$jscomp$0 = {
							precedence: escapeTextForBrowser(precedence$jscomp$0),
							rules: [],
							hrefs: [],
							sheets: /* @__PURE__ */ new Map()
						}, renderState.styles.set(precedence$jscomp$0, styleQueue$jscomp$0));
						var nonceStyle = renderState.nonce.style;
						if (!nonceStyle || nonceStyle === nonce) {
							styleQueue$jscomp$0.hrefs.push(escapeTextForBrowser(href$jscomp$0));
							var target = styleQueue$jscomp$0.rules, children$jscomp$7 = null, innerHTML$jscomp$6 = null, propKey$jscomp$9;
							for (propKey$jscomp$9 in props) if (hasOwnProperty.call(props, propKey$jscomp$9)) {
								var propValue$jscomp$9 = props[propKey$jscomp$9];
								if (null != propValue$jscomp$9) switch (propKey$jscomp$9) {
									case "children":
										children$jscomp$7 = propValue$jscomp$9;
										break;
									case "dangerouslySetInnerHTML": innerHTML$jscomp$6 = propValue$jscomp$9;
								}
							}
							var child$jscomp$0 = Array.isArray(children$jscomp$7) ? 2 > children$jscomp$7.length ? children$jscomp$7[0] : null : children$jscomp$7;
							"function" !== typeof child$jscomp$0 && "symbol" !== typeof child$jscomp$0 && null !== child$jscomp$0 && void 0 !== child$jscomp$0 && target.push(("" + child$jscomp$0).replace(styleRegex, styleReplacer));
							pushInnerHTML(target, innerHTML$jscomp$6, children$jscomp$7);
						}
					}
					styleQueue$jscomp$0 && hoistableState && hoistableState.styles.add(styleQueue$jscomp$0);
					textEmbedded && target$jscomp$0.push("<!-- -->");
					JSCompiler_inline_result$jscomp$6 = void 0;
				}
				return JSCompiler_inline_result$jscomp$6;
			case "meta":
				var noscriptTagInScope$jscomp$3 = formatContext.tagScope & 1, isFallback$jscomp$1 = formatContext.tagScope & 4;
				if (4 === formatContext.insertionMode || noscriptTagInScope$jscomp$3 || null != props.itemProp) var JSCompiler_inline_result$jscomp$7 = pushSelfClosing(target$jscomp$0, props, "meta", formatContext);
				else textEmbedded && target$jscomp$0.push("<!-- -->"), JSCompiler_inline_result$jscomp$7 = isFallback$jscomp$1 ? null : "string" === typeof props.charSet ? pushSelfClosing(renderState.charsetChunks, props, "meta", formatContext) : "viewport" === props.name ? pushSelfClosing(renderState.viewportChunks, props, "meta", formatContext) : pushSelfClosing(renderState.hoistableChunks, props, "meta", formatContext);
				return JSCompiler_inline_result$jscomp$7;
			case "listing":
			case "pre":
				target$jscomp$0.push(startChunkForTag(type));
				var children$jscomp$8 = null, innerHTML$jscomp$7 = null, propKey$jscomp$10;
				for (propKey$jscomp$10 in props) if (hasOwnProperty.call(props, propKey$jscomp$10)) {
					var propValue$jscomp$10 = props[propKey$jscomp$10];
					if (null != propValue$jscomp$10) switch (propKey$jscomp$10) {
						case "children":
							children$jscomp$8 = propValue$jscomp$10;
							break;
						case "dangerouslySetInnerHTML":
							innerHTML$jscomp$7 = propValue$jscomp$10;
							break;
						default: pushAttribute(target$jscomp$0, propKey$jscomp$10, propValue$jscomp$10);
					}
				}
				pushViewTransitionAttributes(target$jscomp$0, formatContext);
				target$jscomp$0.push(">");
				if (null != innerHTML$jscomp$7) {
					if (null != children$jscomp$8) throw Error(formatProdErrorMessage(60));
					if ("object" !== typeof innerHTML$jscomp$7 || !("__html" in innerHTML$jscomp$7)) throw Error(formatProdErrorMessage(61));
					var html = innerHTML$jscomp$7.__html;
					null !== html && void 0 !== html && ("string" === typeof html && 0 < html.length && "\n" === html[0] ? target$jscomp$0.push("\n", html) : target$jscomp$0.push("" + html));
				}
				"string" === typeof children$jscomp$8 && "\n" === children$jscomp$8[0] && target$jscomp$0.push("\n");
				return children$jscomp$8;
			case "img":
				var pictureOrNoScriptTagInScope = formatContext.tagScope & 3, src = props.src, srcSet = props.srcSet;
				if (!("lazy" === props.loading || !src && !srcSet || "string" !== typeof src && null != src || "string" !== typeof srcSet && null != srcSet || "low" === props.fetchPriority || pictureOrNoScriptTagInScope) && ("string" !== typeof src || ":" !== src[4] || "d" !== src[0] && "D" !== src[0] || "a" !== src[1] && "A" !== src[1] || "t" !== src[2] && "T" !== src[2] || "a" !== src[3] && "A" !== src[3]) && ("string" !== typeof srcSet || ":" !== srcSet[4] || "d" !== srcSet[0] && "D" !== srcSet[0] || "a" !== srcSet[1] && "A" !== srcSet[1] || "t" !== srcSet[2] && "T" !== srcSet[2] || "a" !== srcSet[3] && "A" !== srcSet[3])) {
					null !== hoistableState && formatContext.tagScope & 64 && (hoistableState.suspenseyImages = !0);
					var sizes = "string" === typeof props.sizes ? props.sizes : void 0, key$jscomp$0 = srcSet ? srcSet + "\n" + (sizes || "") : src, promotablePreloads = renderState.preloads.images, resource$jscomp$1 = promotablePreloads.get(key$jscomp$0);
					if (resource$jscomp$1) {
						if ("high" === props.fetchPriority || 10 > renderState.highImagePreloads.size) promotablePreloads.delete(key$jscomp$0), renderState.highImagePreloads.add(resource$jscomp$1);
					} else if (!resumableState.imageResources.hasOwnProperty(key$jscomp$0)) {
						resumableState.imageResources[key$jscomp$0] = PRELOAD_NO_CREDS;
						var input = props.crossOrigin;
						var JSCompiler_inline_result$jscomp$8 = "string" === typeof input ? "use-credentials" === input ? input : "" : void 0;
						var headers = renderState.headers, header;
						headers && 0 < headers.remainingCapacity && "string" !== typeof props.srcSet && ("high" === props.fetchPriority || 500 > headers.highImagePreloads.length) && (header = getPreloadAsHeader(src, "image", {
							imageSrcSet: props.srcSet,
							imageSizes: props.sizes,
							crossOrigin: JSCompiler_inline_result$jscomp$8,
							integrity: props.integrity,
							nonce: props.nonce,
							type: props.type,
							fetchPriority: props.fetchPriority,
							referrerPolicy: props.referrerPolicy
						}), 0 <= (headers.remainingCapacity -= header.length + 2)) ? (renderState.resets.image[key$jscomp$0] = PRELOAD_NO_CREDS, headers.highImagePreloads && (headers.highImagePreloads += ", "), headers.highImagePreloads += header) : (resource$jscomp$1 = [], pushLinkImpl(resource$jscomp$1, {
							rel: "preload",
							as: "image",
							href: srcSet ? void 0 : src,
							imageSrcSet: srcSet,
							imageSizes: sizes,
							crossOrigin: JSCompiler_inline_result$jscomp$8,
							integrity: props.integrity,
							type: props.type,
							fetchPriority: props.fetchPriority,
							referrerPolicy: props.referrerPolicy
						}), "high" === props.fetchPriority || 10 > renderState.highImagePreloads.size ? renderState.highImagePreloads.add(resource$jscomp$1) : (renderState.bulkPreloads.add(resource$jscomp$1), promotablePreloads.set(key$jscomp$0, resource$jscomp$1)));
					}
				}
				return pushSelfClosing(target$jscomp$0, props, "img", formatContext);
			case "base":
			case "area":
			case "br":
			case "col":
			case "embed":
			case "hr":
			case "keygen":
			case "param":
			case "source":
			case "track":
			case "wbr": return pushSelfClosing(target$jscomp$0, props, type, formatContext);
			case "annotation-xml":
			case "color-profile":
			case "font-face":
			case "font-face-src":
			case "font-face-uri":
			case "font-face-format":
			case "font-face-name":
			case "missing-glyph": break;
			case "head":
				if (2 > formatContext.insertionMode) {
					var preamble = preambleState || renderState.preamble;
					if (preamble.headChunks) throw Error(formatProdErrorMessage(545, "`<head>`"));
					null !== preambleState && target$jscomp$0.push("<!--head-->");
					preamble.headChunks = [];
					var JSCompiler_inline_result$jscomp$9 = pushStartSingletonElement(preamble.headChunks, props, "head", formatContext);
				} else JSCompiler_inline_result$jscomp$9 = pushStartGenericElement(target$jscomp$0, props, "head", formatContext);
				return JSCompiler_inline_result$jscomp$9;
			case "body":
				if (2 > formatContext.insertionMode) {
					var preamble$jscomp$0 = preambleState || renderState.preamble;
					if (preamble$jscomp$0.bodyChunks) throw Error(formatProdErrorMessage(545, "`<body>`"));
					null !== preambleState && target$jscomp$0.push("<!--body-->");
					preamble$jscomp$0.bodyChunks = [];
					var JSCompiler_inline_result$jscomp$10 = pushStartSingletonElement(preamble$jscomp$0.bodyChunks, props, "body", formatContext);
				} else JSCompiler_inline_result$jscomp$10 = pushStartGenericElement(target$jscomp$0, props, "body", formatContext);
				return JSCompiler_inline_result$jscomp$10;
			case "html":
				if (0 === formatContext.insertionMode) {
					var preamble$jscomp$1 = preambleState || renderState.preamble;
					if (preamble$jscomp$1.htmlChunks) throw Error(formatProdErrorMessage(545, "`<html>`"));
					null !== preambleState && target$jscomp$0.push("<!--html-->");
					preamble$jscomp$1.htmlChunks = [""];
					var JSCompiler_inline_result$jscomp$11 = pushStartSingletonElement(preamble$jscomp$1.htmlChunks, props, "html", formatContext);
				} else JSCompiler_inline_result$jscomp$11 = pushStartGenericElement(target$jscomp$0, props, "html", formatContext);
				return JSCompiler_inline_result$jscomp$11;
			default: if (-1 !== type.indexOf("-")) {
				target$jscomp$0.push(startChunkForTag(type));
				var children$jscomp$9 = null, innerHTML$jscomp$8 = null, propKey$jscomp$11;
				for (propKey$jscomp$11 in props) if (hasOwnProperty.call(props, propKey$jscomp$11)) {
					var propValue$jscomp$11 = props[propKey$jscomp$11];
					if (null != propValue$jscomp$11) {
						var attributeName = propKey$jscomp$11;
						switch (propKey$jscomp$11) {
							case "children":
								children$jscomp$9 = propValue$jscomp$11;
								break;
							case "dangerouslySetInnerHTML":
								innerHTML$jscomp$8 = propValue$jscomp$11;
								break;
							case "style":
								pushStyleAttribute(target$jscomp$0, propValue$jscomp$11);
								break;
							case "suppressContentEditableWarning":
							case "suppressHydrationWarning":
							case "ref": break;
							case "className": attributeName = "class";
							default: if (isAttributeNameSafe(propKey$jscomp$11) && "function" !== typeof propValue$jscomp$11 && "symbol" !== typeof propValue$jscomp$11 && !1 !== propValue$jscomp$11) {
								if (!0 === propValue$jscomp$11) propValue$jscomp$11 = "";
								else if ("object" === typeof propValue$jscomp$11) continue;
								target$jscomp$0.push(" ", attributeName, "=\"", escapeTextForBrowser(propValue$jscomp$11), "\"");
							}
						}
					}
				}
				pushViewTransitionAttributes(target$jscomp$0, formatContext);
				target$jscomp$0.push(">");
				pushInnerHTML(target$jscomp$0, innerHTML$jscomp$8, children$jscomp$9);
				return children$jscomp$9;
			}
		}
		return pushStartGenericElement(target$jscomp$0, props, type, formatContext);
	}
	var endTagCache = /* @__PURE__ */ new Map();
	function endChunkForTag(tag) {
		var chunk = endTagCache.get(tag);
		void 0 === chunk && (chunk = "</" + tag + ">", endTagCache.set(tag, chunk));
		return chunk;
	}
	function hoistPreambleState(renderState, preambleState) {
		renderState = renderState.preamble;
		null === renderState.htmlChunks && preambleState.htmlChunks && (renderState.htmlChunks = preambleState.htmlChunks);
		null === renderState.headChunks && preambleState.headChunks && (renderState.headChunks = preambleState.headChunks);
		null === renderState.bodyChunks && preambleState.bodyChunks && (renderState.bodyChunks = preambleState.bodyChunks);
	}
	function writeBootstrap(destination, renderState) {
		renderState = renderState.bootstrapChunks;
		for (var i = 0; i < renderState.length - 1; i++) destination.push(renderState[i]);
		return i < renderState.length ? (i = renderState[i], renderState.length = 0, destination.push(i)) : !0;
	}
	function writeStartPendingSuspenseBoundary(destination, renderState, id) {
		destination.push("<!--$?--><template id=\"");
		if (null === id) throw Error(formatProdErrorMessage(395));
		destination.push(renderState.boundaryPrefix);
		renderState = id.toString(16);
		destination.push(renderState);
		return destination.push("\"></template>");
	}
	function writeStartSegment(destination, renderState, formatContext, id) {
		switch (formatContext.insertionMode) {
			case 0:
			case 1:
			case 3:
			case 2: return destination.push("<div hidden id=\""), destination.push(renderState.segmentPrefix), renderState = id.toString(16), destination.push(renderState), destination.push("\">");
			case 4: return destination.push("<svg aria-hidden=\"true\" style=\"display:none\" id=\""), destination.push(renderState.segmentPrefix), renderState = id.toString(16), destination.push(renderState), destination.push("\">");
			case 5: return destination.push("<math aria-hidden=\"true\" style=\"display:none\" id=\""), destination.push(renderState.segmentPrefix), renderState = id.toString(16), destination.push(renderState), destination.push("\">");
			case 6: return destination.push("<table hidden id=\""), destination.push(renderState.segmentPrefix), renderState = id.toString(16), destination.push(renderState), destination.push("\">");
			case 7: return destination.push("<table hidden><tbody id=\""), destination.push(renderState.segmentPrefix), renderState = id.toString(16), destination.push(renderState), destination.push("\">");
			case 8: return destination.push("<table hidden><tr id=\""), destination.push(renderState.segmentPrefix), renderState = id.toString(16), destination.push(renderState), destination.push("\">");
			case 9: return destination.push("<table hidden><colgroup id=\""), destination.push(renderState.segmentPrefix), renderState = id.toString(16), destination.push(renderState), destination.push("\">");
			default: throw Error(formatProdErrorMessage(397));
		}
	}
	function writeEndSegment(destination, formatContext) {
		switch (formatContext.insertionMode) {
			case 0:
			case 1:
			case 3:
			case 2: return destination.push("</div>");
			case 4: return destination.push("</svg>");
			case 5: return destination.push("</math>");
			case 6: return destination.push("</table>");
			case 7: return destination.push("</tbody></table>");
			case 8: return destination.push("</tr></table>");
			case 9: return destination.push("</colgroup></table>");
			default: throw Error(formatProdErrorMessage(397));
		}
	}
	var regexForJSStringsInInstructionScripts = /[<\u2028\u2029]/g;
	function escapeJSStringsForInstructionScripts(input) {
		return JSON.stringify(input).replace(regexForJSStringsInInstructionScripts, function(match) {
			switch (match) {
				case "<": return "\\u003c";
				case "\u2028": return "\\u2028";
				case "\u2029": return "\\u2029";
				default: throw Error("escapeJSStringsForInstructionScripts encountered a match it does not know how to replace. this means the match regex and the replacement characters are no longer in sync. This is a bug in React");
			}
		});
	}
	var regexForJSStringsInScripts = /[&><\u2028\u2029]/g;
	function escapeJSObjectForInstructionScripts(input) {
		return JSON.stringify(input).replace(regexForJSStringsInScripts, function(match) {
			switch (match) {
				case "&": return "\\u0026";
				case ">": return "\\u003e";
				case "<": return "\\u003c";
				case "\u2028": return "\\u2028";
				case "\u2029": return "\\u2029";
				default: throw Error("escapeJSObjectForInstructionScripts encountered a match it does not know how to replace. this means the match regex and the replacement characters are no longer in sync. This is a bug in React");
			}
		});
	}
	var currentlyRenderingBoundaryHasStylesToHoist = !1;
	var destinationHasCapacity = !0;
	function flushStyleTagsLateForBoundary(styleQueue) {
		var rules = styleQueue.rules, hrefs = styleQueue.hrefs, i = 0;
		if (hrefs.length) {
			this.push(currentlyFlushingRenderState.startInlineStyle);
			this.push(" media=\"not all\" data-precedence=\"");
			this.push(styleQueue.precedence);
			for (this.push("\" data-href=\""); i < hrefs.length - 1; i++) this.push(hrefs[i]), this.push(" ");
			this.push(hrefs[i]);
			this.push("\">");
			for (i = 0; i < rules.length; i++) this.push(rules[i]);
			destinationHasCapacity = this.push("</style>");
			currentlyRenderingBoundaryHasStylesToHoist = !0;
			rules.length = 0;
			hrefs.length = 0;
		}
	}
	function hasStylesToHoist(stylesheet) {
		return 2 !== stylesheet.state ? currentlyRenderingBoundaryHasStylesToHoist = !0 : !1;
	}
	function writeHoistablesForBoundary(destination, hoistableState, renderState) {
		currentlyRenderingBoundaryHasStylesToHoist = !1;
		destinationHasCapacity = !0;
		currentlyFlushingRenderState = renderState;
		hoistableState.styles.forEach(flushStyleTagsLateForBoundary, destination);
		currentlyFlushingRenderState = null;
		hoistableState.stylesheets.forEach(hasStylesToHoist);
		currentlyRenderingBoundaryHasStylesToHoist && (renderState.stylesToHoist = !0);
		return destinationHasCapacity;
	}
	function flushResource(resource) {
		for (var i = 0; i < resource.length; i++) this.push(resource[i]);
		resource.length = 0;
	}
	var stylesheetFlushingQueue = [];
	function flushStyleInPreamble(stylesheet) {
		pushLinkImpl(stylesheetFlushingQueue, stylesheet.props);
		for (var i = 0; i < stylesheetFlushingQueue.length; i++) this.push(stylesheetFlushingQueue[i]);
		stylesheetFlushingQueue.length = 0;
		stylesheet.state = 2;
	}
	function flushStylesInPreamble(styleQueue) {
		var hasStylesheets = 0 < styleQueue.sheets.size;
		styleQueue.sheets.forEach(flushStyleInPreamble, this);
		styleQueue.sheets.clear();
		var rules = styleQueue.rules, hrefs = styleQueue.hrefs;
		if (!hasStylesheets || hrefs.length) {
			this.push(currentlyFlushingRenderState.startInlineStyle);
			this.push(" data-precedence=\"");
			this.push(styleQueue.precedence);
			styleQueue = 0;
			if (hrefs.length) {
				for (this.push("\" data-href=\""); styleQueue < hrefs.length - 1; styleQueue++) this.push(hrefs[styleQueue]), this.push(" ");
				this.push(hrefs[styleQueue]);
			}
			this.push("\">");
			for (styleQueue = 0; styleQueue < rules.length; styleQueue++) this.push(rules[styleQueue]);
			this.push("</style>");
			rules.length = 0;
			hrefs.length = 0;
		}
	}
	function preloadLateStyle(stylesheet) {
		if (0 === stylesheet.state) {
			stylesheet.state = 1;
			var props = stylesheet.props;
			pushLinkImpl(stylesheetFlushingQueue, {
				rel: "preload",
				as: "style",
				href: stylesheet.props.href,
				crossOrigin: props.crossOrigin,
				fetchPriority: props.fetchPriority,
				integrity: props.integrity,
				media: props.media,
				hrefLang: props.hrefLang,
				referrerPolicy: props.referrerPolicy
			});
			for (stylesheet = 0; stylesheet < stylesheetFlushingQueue.length; stylesheet++) this.push(stylesheetFlushingQueue[stylesheet]);
			stylesheetFlushingQueue.length = 0;
		}
	}
	function preloadLateStyles(styleQueue) {
		styleQueue.sheets.forEach(preloadLateStyle, this);
		styleQueue.sheets.clear();
	}
	function pushCompletedShellIdAttribute(target, resumableState) {
		0 === (resumableState.instructions & 32) && (resumableState.instructions |= 32, target.push(" id=\"", escapeTextForBrowser("_" + resumableState.idPrefix + "R_"), "\""));
	}
	function writeStyleResourceDependenciesInJS(destination, hoistableState) {
		destination.push("[");
		var nextArrayOpenBrackChunk = "[";
		hoistableState.stylesheets.forEach(function(resource) {
			if (2 !== resource.state) if (3 === resource.state) destination.push(nextArrayOpenBrackChunk), resource = escapeJSObjectForInstructionScripts("" + resource.props.href), destination.push(resource), destination.push("]"), nextArrayOpenBrackChunk = ",[";
			else {
				destination.push(nextArrayOpenBrackChunk);
				var precedence = resource.props["data-precedence"], props = resource.props, coercedHref = sanitizeURL("" + resource.props.href);
				coercedHref = escapeJSObjectForInstructionScripts(coercedHref);
				destination.push(coercedHref);
				precedence = "" + precedence;
				destination.push(",");
				precedence = escapeJSObjectForInstructionScripts(precedence);
				destination.push(precedence);
				for (var propKey in props) if (hasOwnProperty.call(props, propKey) && (precedence = props[propKey], null != precedence)) switch (propKey) {
					case "href":
					case "rel":
					case "precedence":
					case "data-precedence": break;
					case "children":
					case "dangerouslySetInnerHTML": throw Error(formatProdErrorMessage(399, "link"));
					default: writeStyleResourceAttributeInJS(destination, propKey, precedence);
				}
				destination.push("]");
				nextArrayOpenBrackChunk = ",[";
				resource.state = 3;
			}
		});
		destination.push("]");
	}
	function writeStyleResourceAttributeInJS(destination, name, value) {
		var attributeName = name.toLowerCase();
		switch (typeof value) {
			case "function":
			case "symbol": return;
		}
		switch (name) {
			case "innerHTML":
			case "dangerouslySetInnerHTML":
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "style":
			case "ref": return;
			case "className":
				attributeName = "class";
				name = "" + value;
				break;
			case "hidden":
				if (!1 === value) return;
				name = "";
				break;
			case "src":
			case "href":
				value = sanitizeURL(value);
				name = "" + value;
				break;
			default:
				if (2 < name.length && ("o" === name[0] || "O" === name[0]) && ("n" === name[1] || "N" === name[1]) || !isAttributeNameSafe(name)) return;
				name = "" + value;
		}
		destination.push(",");
		attributeName = escapeJSObjectForInstructionScripts(attributeName);
		destination.push(attributeName);
		destination.push(",");
		attributeName = escapeJSObjectForInstructionScripts(name);
		destination.push(attributeName);
	}
	function createHoistableState() {
		return {
			styles: /* @__PURE__ */ new Set(),
			stylesheets: /* @__PURE__ */ new Set(),
			suspenseyImages: !1
		};
	}
	function prefetchDNS(href) {
		var request = currentRequest ? currentRequest : null;
		if (request) {
			var resumableState = request.resumableState, renderState = request.renderState;
			if ("string" === typeof href && href) {
				if (!resumableState.dnsResources.hasOwnProperty(href)) {
					resumableState.dnsResources[href] = null;
					resumableState = renderState.headers;
					var header, JSCompiler_temp;
					if (JSCompiler_temp = resumableState && 0 < resumableState.remainingCapacity) JSCompiler_temp = (header = "<" + ("" + href).replace(regexForHrefInLinkHeaderURLContext, escapeHrefForLinkHeaderURLContextReplacer) + ">; rel=dns-prefetch", 0 <= (resumableState.remainingCapacity -= header.length + 2));
					JSCompiler_temp ? (renderState.resets.dns[href] = null, resumableState.preconnects && (resumableState.preconnects += ", "), resumableState.preconnects += header) : (header = [], pushLinkImpl(header, {
						href,
						rel: "dns-prefetch"
					}), renderState.preconnects.add(header));
				}
				enqueueFlush(request);
			}
		} else previousDispatcher.D(href);
	}
	function preconnect(href, crossOrigin) {
		var request = currentRequest ? currentRequest : null;
		if (request) {
			var resumableState = request.resumableState, renderState = request.renderState;
			if ("string" === typeof href && href) {
				var bucket = "use-credentials" === crossOrigin ? "credentials" : "string" === typeof crossOrigin ? "anonymous" : "default";
				if (!resumableState.connectResources[bucket].hasOwnProperty(href)) {
					resumableState.connectResources[bucket][href] = null;
					resumableState = renderState.headers;
					var header, JSCompiler_temp;
					if (JSCompiler_temp = resumableState && 0 < resumableState.remainingCapacity) {
						JSCompiler_temp = "<" + ("" + href).replace(regexForHrefInLinkHeaderURLContext, escapeHrefForLinkHeaderURLContextReplacer) + ">; rel=preconnect";
						if ("string" === typeof crossOrigin) {
							var escapedCrossOrigin = ("" + crossOrigin).replace(regexForLinkHeaderQuotedParamValueContext, escapeStringForLinkHeaderQuotedParamValueContextReplacer);
							JSCompiler_temp += "; crossorigin=\"" + escapedCrossOrigin + "\"";
						}
						JSCompiler_temp = (header = JSCompiler_temp, 0 <= (resumableState.remainingCapacity -= header.length + 2));
					}
					JSCompiler_temp ? (renderState.resets.connect[bucket][href] = null, resumableState.preconnects && (resumableState.preconnects += ", "), resumableState.preconnects += header) : (bucket = [], pushLinkImpl(bucket, {
						rel: "preconnect",
						href,
						crossOrigin
					}), renderState.preconnects.add(bucket));
				}
				enqueueFlush(request);
			}
		} else previousDispatcher.C(href, crossOrigin);
	}
	function preload(href, as, options) {
		var request = currentRequest ? currentRequest : null;
		if (request) {
			var resumableState = request.resumableState, renderState = request.renderState;
			if (as && href) {
				switch (as) {
					case "image":
						if (options) {
							var imageSrcSet = options.imageSrcSet;
							var imageSizes = options.imageSizes;
							var fetchPriority = options.fetchPriority;
						}
						var key = imageSrcSet ? imageSrcSet + "\n" + (imageSizes || "") : href;
						if (resumableState.imageResources.hasOwnProperty(key)) return;
						resumableState.imageResources[key] = PRELOAD_NO_CREDS;
						resumableState = renderState.headers;
						var header;
						resumableState && 0 < resumableState.remainingCapacity && "string" !== typeof imageSrcSet && "high" === fetchPriority && (header = getPreloadAsHeader(href, as, options), 0 <= (resumableState.remainingCapacity -= header.length + 2)) ? (renderState.resets.image[key] = PRELOAD_NO_CREDS, resumableState.highImagePreloads && (resumableState.highImagePreloads += ", "), resumableState.highImagePreloads += header) : (resumableState = [], pushLinkImpl(resumableState, assign({
							rel: "preload",
							href: imageSrcSet ? void 0 : href,
							as
						}, options)), "high" === fetchPriority ? renderState.highImagePreloads.add(resumableState) : (renderState.bulkPreloads.add(resumableState), renderState.preloads.images.set(key, resumableState)));
						break;
					case "style":
						if (resumableState.styleResources.hasOwnProperty(href)) return;
						imageSrcSet = [];
						pushLinkImpl(imageSrcSet, assign({
							rel: "preload",
							href,
							as
						}, options));
						resumableState.styleResources[href] = !options || "string" !== typeof options.crossOrigin && "string" !== typeof options.integrity ? PRELOAD_NO_CREDS : [options.crossOrigin, options.integrity];
						renderState.preloads.stylesheets.set(href, imageSrcSet);
						renderState.bulkPreloads.add(imageSrcSet);
						break;
					case "script":
						if (resumableState.scriptResources.hasOwnProperty(href)) return;
						imageSrcSet = [];
						renderState.preloads.scripts.set(href, imageSrcSet);
						renderState.bulkPreloads.add(imageSrcSet);
						pushLinkImpl(imageSrcSet, assign({
							rel: "preload",
							href,
							as
						}, options));
						resumableState.scriptResources[href] = !options || "string" !== typeof options.crossOrigin && "string" !== typeof options.integrity ? PRELOAD_NO_CREDS : [options.crossOrigin, options.integrity];
						break;
					default:
						if (resumableState.unknownResources.hasOwnProperty(as)) {
							if (imageSrcSet = resumableState.unknownResources[as], imageSrcSet.hasOwnProperty(href)) return;
						} else imageSrcSet = {}, resumableState.unknownResources[as] = imageSrcSet;
						imageSrcSet[href] = PRELOAD_NO_CREDS;
						if ((resumableState = renderState.headers) && 0 < resumableState.remainingCapacity && "font" === as && (key = getPreloadAsHeader(href, as, options), 0 <= (resumableState.remainingCapacity -= key.length + 2))) renderState.resets.font[href] = PRELOAD_NO_CREDS, resumableState.fontPreloads && (resumableState.fontPreloads += ", "), resumableState.fontPreloads += key;
						else switch (resumableState = [], href = assign({
							rel: "preload",
							href,
							as
						}, options), pushLinkImpl(resumableState, href), as) {
							case "font":
								renderState.fontPreloads.add(resumableState);
								break;
							default: renderState.bulkPreloads.add(resumableState);
						}
				}
				enqueueFlush(request);
			}
		} else previousDispatcher.L(href, as, options);
	}
	function preloadModule(href, options) {
		var request = currentRequest ? currentRequest : null;
		if (request) {
			var resumableState = request.resumableState, renderState = request.renderState;
			if (href) {
				var as = options && "string" === typeof options.as ? options.as : "script";
				switch (as) {
					case "script":
						if (resumableState.moduleScriptResources.hasOwnProperty(href)) return;
						as = [];
						resumableState.moduleScriptResources[href] = !options || "string" !== typeof options.crossOrigin && "string" !== typeof options.integrity ? PRELOAD_NO_CREDS : [options.crossOrigin, options.integrity];
						renderState.preloads.moduleScripts.set(href, as);
						break;
					default:
						if (resumableState.moduleUnknownResources.hasOwnProperty(as)) {
							var resources = resumableState.moduleUnknownResources[as];
							if (resources.hasOwnProperty(href)) return;
						} else resources = {}, resumableState.moduleUnknownResources[as] = resources;
						as = [];
						resources[href] = PRELOAD_NO_CREDS;
				}
				pushLinkImpl(as, assign({
					rel: "modulepreload",
					href
				}, options));
				renderState.bulkPreloads.add(as);
				enqueueFlush(request);
			}
		} else previousDispatcher.m(href, options);
	}
	function preinitStyle(href, precedence, options) {
		var request = currentRequest ? currentRequest : null;
		if (request) {
			var resumableState = request.resumableState, renderState = request.renderState;
			if (href) {
				precedence = precedence || "default";
				var styleQueue = renderState.styles.get(precedence), resourceState = resumableState.styleResources.hasOwnProperty(href) ? resumableState.styleResources[href] : void 0;
				null !== resourceState && (resumableState.styleResources[href] = null, styleQueue || (styleQueue = {
					precedence: escapeTextForBrowser(precedence),
					rules: [],
					hrefs: [],
					sheets: /* @__PURE__ */ new Map()
				}, renderState.styles.set(precedence, styleQueue)), precedence = {
					state: 0,
					props: assign({
						rel: "stylesheet",
						href,
						"data-precedence": precedence
					}, options)
				}, resourceState && (2 === resourceState.length && adoptPreloadCredentials(precedence.props, resourceState), (renderState = renderState.preloads.stylesheets.get(href)) && 0 < renderState.length ? renderState.length = 0 : precedence.state = 1), styleQueue.sheets.set(href, precedence), enqueueFlush(request));
			}
		} else previousDispatcher.S(href, precedence, options);
	}
	function preinitScript(src, options) {
		var request = currentRequest ? currentRequest : null;
		if (request) {
			var resumableState = request.resumableState, renderState = request.renderState;
			if (src) {
				var resourceState = resumableState.scriptResources.hasOwnProperty(src) ? resumableState.scriptResources[src] : void 0;
				null !== resourceState && (resumableState.scriptResources[src] = null, options = assign({
					src,
					async: !0
				}, options), resourceState && (2 === resourceState.length && adoptPreloadCredentials(options, resourceState), src = renderState.preloads.scripts.get(src)) && (src.length = 0), src = [], renderState.scripts.add(src), pushScriptImpl(src, options), enqueueFlush(request));
			}
		} else previousDispatcher.X(src, options);
	}
	function preinitModuleScript(src, options) {
		var request = currentRequest ? currentRequest : null;
		if (request) {
			var resumableState = request.resumableState, renderState = request.renderState;
			if (src) {
				var resourceState = resumableState.moduleScriptResources.hasOwnProperty(src) ? resumableState.moduleScriptResources[src] : void 0;
				null !== resourceState && (resumableState.moduleScriptResources[src] = null, options = assign({
					src,
					type: "module",
					async: !0
				}, options), resourceState && (2 === resourceState.length && adoptPreloadCredentials(options, resourceState), src = renderState.preloads.moduleScripts.get(src)) && (src.length = 0), src = [], renderState.scripts.add(src), pushScriptImpl(src, options), enqueueFlush(request));
			}
		} else previousDispatcher.M(src, options);
	}
	function adoptPreloadCredentials(target, preloadState) {
		target.crossOrigin ??= preloadState[0];
		target.integrity ??= preloadState[1];
	}
	function getPreloadAsHeader(href, as, params) {
		href = ("" + href).replace(regexForHrefInLinkHeaderURLContext, escapeHrefForLinkHeaderURLContextReplacer);
		as = ("" + as).replace(regexForLinkHeaderQuotedParamValueContext, escapeStringForLinkHeaderQuotedParamValueContextReplacer);
		as = "<" + href + ">; rel=preload; as=\"" + as + "\"";
		for (var paramName in params) hasOwnProperty.call(params, paramName) && (href = params[paramName], "string" === typeof href && (as += "; " + paramName.toLowerCase() + "=\"" + ("" + href).replace(regexForLinkHeaderQuotedParamValueContext, escapeStringForLinkHeaderQuotedParamValueContextReplacer) + "\""));
		return as;
	}
	var regexForHrefInLinkHeaderURLContext = /[<>\r\n]/g;
	function escapeHrefForLinkHeaderURLContextReplacer(match) {
		switch (match) {
			case "<": return "%3C";
			case ">": return "%3E";
			case "\n": return "%0A";
			case "\r": return "%0D";
			default: throw Error("escapeLinkHrefForHeaderContextReplacer encountered a match it does not know how to replace. this means the match regex and the replacement characters are no longer in sync. This is a bug in React");
		}
	}
	var regexForLinkHeaderQuotedParamValueContext = /["';,\r\n]/g;
	function escapeStringForLinkHeaderQuotedParamValueContextReplacer(match) {
		switch (match) {
			case "\"": return "%22";
			case "'": return "%27";
			case ";": return "%3B";
			case ",": return "%2C";
			case "\n": return "%0A";
			case "\r": return "%0D";
			default: throw Error("escapeStringForLinkHeaderQuotedParamValueContextReplacer encountered a match it does not know how to replace. this means the match regex and the replacement characters are no longer in sync. This is a bug in React");
		}
	}
	function hoistStyleQueueDependency(styleQueue) {
		this.styles.add(styleQueue);
	}
	function hoistStylesheetDependency(stylesheet) {
		this.stylesheets.add(stylesheet);
	}
	function hoistHoistables(parentState, childState) {
		childState.styles.forEach(hoistStyleQueueDependency, parentState);
		childState.stylesheets.forEach(hoistStylesheetDependency, parentState);
		childState.suspenseyImages && (parentState.suspenseyImages = !0);
	}
	function createRenderState(resumableState, generateStaticMarkup) {
		var idPrefix = resumableState.idPrefix, bootstrapChunks = [], bootstrapScriptContent = resumableState.bootstrapScriptContent, bootstrapScripts = resumableState.bootstrapScripts, bootstrapModules = resumableState.bootstrapModules;
		void 0 !== bootstrapScriptContent && (bootstrapChunks.push("<script"), pushCompletedShellIdAttribute(bootstrapChunks, resumableState), bootstrapChunks.push(">", ("" + bootstrapScriptContent).replace(scriptRegex, scriptReplacer), "<\/script>"));
		bootstrapScriptContent = idPrefix + "P:";
		var JSCompiler_object_inline_segmentPrefix_1724 = idPrefix + "S:";
		idPrefix += "B:";
		var JSCompiler_object_inline_preconnects_1738 = /* @__PURE__ */ new Set(), JSCompiler_object_inline_fontPreloads_1739 = /* @__PURE__ */ new Set(), JSCompiler_object_inline_highImagePreloads_1740 = /* @__PURE__ */ new Set(), JSCompiler_object_inline_styles_1741 = /* @__PURE__ */ new Map(), JSCompiler_object_inline_bootstrapScripts_1742 = /* @__PURE__ */ new Set(), JSCompiler_object_inline_scripts_1743 = /* @__PURE__ */ new Set(), JSCompiler_object_inline_bulkPreloads_1744 = /* @__PURE__ */ new Set(), JSCompiler_object_inline_preloads_1745 = {
			images: /* @__PURE__ */ new Map(),
			stylesheets: /* @__PURE__ */ new Map(),
			scripts: /* @__PURE__ */ new Map(),
			moduleScripts: /* @__PURE__ */ new Map()
		};
		if (void 0 !== bootstrapScripts) for (var i = 0; i < bootstrapScripts.length; i++) {
			var scriptConfig = bootstrapScripts[i], src, crossOrigin = void 0, integrity = void 0, props = {
				rel: "preload",
				as: "script",
				fetchPriority: "low",
				nonce: void 0
			};
			"string" === typeof scriptConfig ? props.href = src = scriptConfig : (props.href = src = scriptConfig.src, props.integrity = integrity = "string" === typeof scriptConfig.integrity ? scriptConfig.integrity : void 0, props.crossOrigin = crossOrigin = "string" === typeof scriptConfig || null == scriptConfig.crossOrigin ? void 0 : "use-credentials" === scriptConfig.crossOrigin ? "use-credentials" : "");
			scriptConfig = resumableState;
			var href = src;
			scriptConfig.scriptResources[href] = null;
			scriptConfig.moduleScriptResources[href] = null;
			scriptConfig = [];
			pushLinkImpl(scriptConfig, props);
			JSCompiler_object_inline_bootstrapScripts_1742.add(scriptConfig);
			bootstrapChunks.push("<script src=\"", escapeTextForBrowser(src), "\"");
			"string" === typeof integrity && bootstrapChunks.push(" integrity=\"", escapeTextForBrowser(integrity), "\"");
			"string" === typeof crossOrigin && bootstrapChunks.push(" crossorigin=\"", escapeTextForBrowser(crossOrigin), "\"");
			pushCompletedShellIdAttribute(bootstrapChunks, resumableState);
			bootstrapChunks.push(" async=\"\"><\/script>");
		}
		if (void 0 !== bootstrapModules) for (bootstrapScripts = 0; bootstrapScripts < bootstrapModules.length; bootstrapScripts++) props = bootstrapModules[bootstrapScripts], crossOrigin = src = void 0, integrity = {
			rel: "modulepreload",
			fetchPriority: "low",
			nonce: void 0
		}, "string" === typeof props ? integrity.href = i = props : (integrity.href = i = props.src, integrity.integrity = crossOrigin = "string" === typeof props.integrity ? props.integrity : void 0, integrity.crossOrigin = src = "string" === typeof props || null == props.crossOrigin ? void 0 : "use-credentials" === props.crossOrigin ? "use-credentials" : ""), props = resumableState, scriptConfig = i, props.scriptResources[scriptConfig] = null, props.moduleScriptResources[scriptConfig] = null, props = [], pushLinkImpl(props, integrity), JSCompiler_object_inline_bootstrapScripts_1742.add(props), bootstrapChunks.push("<script type=\"module\" src=\"", escapeTextForBrowser(i), "\""), "string" === typeof crossOrigin && bootstrapChunks.push(" integrity=\"", escapeTextForBrowser(crossOrigin), "\""), "string" === typeof src && bootstrapChunks.push(" crossorigin=\"", escapeTextForBrowser(src), "\""), pushCompletedShellIdAttribute(bootstrapChunks, resumableState), bootstrapChunks.push(" async=\"\"><\/script>");
		return {
			placeholderPrefix: bootstrapScriptContent,
			segmentPrefix: JSCompiler_object_inline_segmentPrefix_1724,
			boundaryPrefix: idPrefix,
			startInlineScript: "<script",
			startInlineStyle: "<style",
			preamble: {
				htmlChunks: null,
				headChunks: null,
				bodyChunks: null
			},
			externalRuntimeScript: null,
			bootstrapChunks,
			importMapChunks: [],
			onHeaders: void 0,
			headers: null,
			resets: {
				font: {},
				dns: {},
				connect: {
					default: {},
					anonymous: {},
					credentials: {}
				},
				image: {},
				style: {}
			},
			charsetChunks: [],
			viewportChunks: [],
			hoistableChunks: [],
			preconnects: JSCompiler_object_inline_preconnects_1738,
			fontPreloads: JSCompiler_object_inline_fontPreloads_1739,
			highImagePreloads: JSCompiler_object_inline_highImagePreloads_1740,
			styles: JSCompiler_object_inline_styles_1741,
			bootstrapScripts: JSCompiler_object_inline_bootstrapScripts_1742,
			scripts: JSCompiler_object_inline_scripts_1743,
			bulkPreloads: JSCompiler_object_inline_bulkPreloads_1744,
			preloads: JSCompiler_object_inline_preloads_1745,
			nonce: {
				script: void 0,
				style: void 0
			},
			stylesToHoist: !1,
			generateStaticMarkup
		};
	}
	function pushTextInstance(target, text, renderState, textEmbedded) {
		if (renderState.generateStaticMarkup) return target.push(escapeTextForBrowser(text)), !1;
		"" === text ? target = textEmbedded : (textEmbedded && target.push("<!-- -->"), target.push(escapeTextForBrowser(text)), target = !0);
		return target;
	}
	function pushSegmentFinale(target, renderState, lastPushedText, textEmbedded) {
		renderState.generateStaticMarkup || lastPushedText && textEmbedded && target.push("<!-- -->");
	}
	var bind = Function.prototype.bind;
	var REACT_CLIENT_REFERENCE = Symbol.for("react.client.reference");
	function getComponentNameFromType(type) {
		if (null == type) return null;
		if ("function" === typeof type) return type.$$typeof === REACT_CLIENT_REFERENCE ? null : type.displayName || type.name || null;
		if ("string" === typeof type) return type;
		switch (type) {
			case REACT_FRAGMENT_TYPE: return "Fragment";
			case REACT_PROFILER_TYPE: return "Profiler";
			case REACT_STRICT_MODE_TYPE: return "StrictMode";
			case REACT_SUSPENSE_TYPE: return "Suspense";
			case REACT_SUSPENSE_LIST_TYPE: return "SuspenseList";
			case REACT_ACTIVITY_TYPE: return "Activity";
			case REACT_VIEW_TRANSITION_TYPE: return "ViewTransition";
		}
		if ("object" === typeof type) switch (type.$$typeof) {
			case REACT_PORTAL_TYPE: return "Portal";
			case REACT_CONTEXT_TYPE: return type.displayName || "Context";
			case REACT_CONSUMER_TYPE: return (type._context.displayName || "Context") + ".Consumer";
			case REACT_FORWARD_REF_TYPE:
				var innerType = type.render;
				type = type.displayName;
				type || (type = innerType.displayName || innerType.name || "", type = "" !== type ? "ForwardRef(" + type + ")" : "ForwardRef");
				return type;
			case REACT_MEMO_TYPE: return innerType = type.displayName || null, null !== innerType ? innerType : getComponentNameFromType(type.type) || "Memo";
			case REACT_LAZY_TYPE:
				innerType = type._payload;
				type = type._init;
				try {
					return getComponentNameFromType(type(innerType));
				} catch (x) {}
		}
		return null;
	}
	var emptyContextObject = {};
	var currentActiveSnapshot = null;
	function popToNearestCommonAncestor(prev, next) {
		if (prev !== next) {
			prev.context._currentValue2 = prev.parentValue;
			prev = prev.parent;
			var parentNext = next.parent;
			if (null === prev) {
				if (null !== parentNext) throw Error(formatProdErrorMessage(401));
			} else {
				if (null === parentNext) throw Error(formatProdErrorMessage(401));
				popToNearestCommonAncestor(prev, parentNext);
			}
			next.context._currentValue2 = next.value;
		}
	}
	function popAllPrevious(prev) {
		prev.context._currentValue2 = prev.parentValue;
		prev = prev.parent;
		null !== prev && popAllPrevious(prev);
	}
	function pushAllNext(next) {
		var parentNext = next.parent;
		null !== parentNext && pushAllNext(parentNext);
		next.context._currentValue2 = next.value;
	}
	function popPreviousToCommonLevel(prev, next) {
		prev.context._currentValue2 = prev.parentValue;
		prev = prev.parent;
		if (null === prev) throw Error(formatProdErrorMessage(402));
		prev.depth === next.depth ? popToNearestCommonAncestor(prev, next) : popPreviousToCommonLevel(prev, next);
	}
	function popNextToCommonLevel(prev, next) {
		var parentNext = next.parent;
		if (null === parentNext) throw Error(formatProdErrorMessage(402));
		prev.depth === parentNext.depth ? popToNearestCommonAncestor(prev, parentNext) : popNextToCommonLevel(prev, parentNext);
		next.context._currentValue2 = next.value;
	}
	function switchContext(newSnapshot) {
		var prev = currentActiveSnapshot;
		prev !== newSnapshot && (null === prev ? pushAllNext(newSnapshot) : null === newSnapshot ? popAllPrevious(prev) : prev.depth === newSnapshot.depth ? popToNearestCommonAncestor(prev, newSnapshot) : prev.depth > newSnapshot.depth ? popPreviousToCommonLevel(prev, newSnapshot) : popNextToCommonLevel(prev, newSnapshot), currentActiveSnapshot = newSnapshot);
	}
	var classComponentUpdater = {
		enqueueSetState: function(inst, payload) {
			inst = inst._reactInternals;
			null !== inst.queue && inst.queue.push(payload);
		},
		enqueueReplaceState: function(inst, payload) {
			inst = inst._reactInternals;
			inst.replace = !0;
			inst.queue = [payload];
		},
		enqueueForceUpdate: function() {}
	};
	var emptyTreeContext = {
		id: 1,
		overflow: ""
	};
	function getTreeId(context) {
		var overflow = context.overflow;
		context = context.id;
		return (context & ~(1 << 32 - clz32(context) - 1)).toString(32) + overflow;
	}
	function pushTreeContext(baseContext, totalChildren, index) {
		var baseIdWithLeadingBit = baseContext.id;
		baseContext = baseContext.overflow;
		var baseLength = 32 - clz32(baseIdWithLeadingBit) - 1;
		baseIdWithLeadingBit &= ~(1 << baseLength);
		index += 1;
		var length = 32 - clz32(totalChildren) + baseLength;
		if (30 < length) {
			var numberOfOverflowBits = baseLength - baseLength % 5;
			length = (baseIdWithLeadingBit & (1 << numberOfOverflowBits) - 1).toString(32);
			baseIdWithLeadingBit >>= numberOfOverflowBits;
			baseLength -= numberOfOverflowBits;
			return {
				id: 1 << 32 - clz32(totalChildren) + baseLength | index << baseLength | baseIdWithLeadingBit,
				overflow: length + baseContext
			};
		}
		return {
			id: 1 << length | index << baseLength | baseIdWithLeadingBit,
			overflow: baseContext
		};
	}
	var clz32 = Math.clz32 ? Math.clz32 : clz32Fallback;
	var log = Math.log;
	var LN2 = Math.LN2;
	function clz32Fallback(x) {
		x >>>= 0;
		return 0 === x ? 32 : 31 - (log(x) / LN2 | 0) | 0;
	}
	function noop() {}
	var SuspenseException = Error(formatProdErrorMessage(460));
	function trackUsedThenable(thenableState, thenable, index) {
		index = thenableState[index];
		void 0 === index ? thenableState.push(thenable) : index !== thenable && (thenable.then(noop, noop), thenable = index);
		switch (thenable.status) {
			case "fulfilled": return thenable.value;
			case "rejected":
				thenableState = thenable.reason;
				if (void 0 === thenableState && !("reason" in thenable)) throw Error(formatProdErrorMessage(600));
				throw thenableState;
			default:
				"string" === typeof thenable.status ? thenable.then(noop, noop) : (thenableState = thenable, thenableState.status = "pending", thenableState.then(function(fulfilledValue) {
					if ("pending" === thenable.status) {
						var fulfilledThenable = thenable;
						fulfilledThenable.status = "fulfilled";
						fulfilledThenable.value = fulfilledValue;
					}
				}, function(error) {
					if ("pending" === thenable.status) {
						var rejectedThenable = thenable;
						rejectedThenable.status = "rejected";
						rejectedThenable.reason = error;
					}
				}));
				switch (thenable.status) {
					case "fulfilled": return thenable.value;
					case "rejected": throw thenable.reason;
				}
				suspendedThenable = thenable;
				throw SuspenseException;
		}
	}
	var suspendedThenable = null;
	function getSuspendedThenable() {
		if (null === suspendedThenable) throw Error(formatProdErrorMessage(459));
		var thenable = suspendedThenable;
		suspendedThenable = null;
		return thenable;
	}
	function is(x, y) {
		return x === y && (0 !== x || 1 / x === 1 / y) || x !== x && y !== y;
	}
	var objectIs = "function" === typeof Object.is ? Object.is : is;
	var currentlyRenderingComponent = null;
	var currentlyRenderingTask = null;
	var currentlyRenderingRequest = null;
	var currentlyRenderingKeyPath = null;
	var firstWorkInProgressHook = null;
	var workInProgressHook = null;
	var isReRender = !1;
	var didScheduleRenderPhaseUpdate = !1;
	var localIdCounter = 0;
	var actionStateCounter = 0;
	var actionStateMatchingIndex = -1;
	var thenableIndexCounter = 0;
	var thenableState = null;
	function createRecoverableError(recoverable) {
		recoverable = recoverable._reason;
		if ("function" === typeof recoverable) try {
			var initializedReason = recoverable();
		} catch ($jscomp$unused$catch) {
			initializedReason = "The reason for browser-only rendering could not be determined because its initializer threw.";
		}
		else initializedReason = recoverable;
		initializedReason = Error(formatProdErrorMessage(603), void 0 === recoverable ? void 0 : { cause: initializedReason });
		Object.defineProperty(initializedReason, REACT_RECOVERABLE_TYPE, { value: !0 });
		return initializedReason;
	}
	function isRecoverableError(error) {
		return "object" !== typeof error || null === error ? !1 : !0 === error[REACT_RECOVERABLE_TYPE];
	}
	function cloneRecoverableErrorAsFatal(recoverableError) {
		var fatalRecoverableError = Error(formatProdErrorMessage(604), hasOwnProperty.call(recoverableError, "cause") ? { cause: recoverableError.cause } : void 0);
		recoverableError = recoverableError.stack;
		if (void 0 !== recoverableError) {
			var frameStart = recoverableError.indexOf("\n");
			fatalRecoverableError.stack = fatalRecoverableError.name + ": " + fatalRecoverableError.message + (-1 === frameStart ? "" : recoverableError.slice(frameStart));
		} else fatalRecoverableError.stack = void 0;
		return fatalRecoverableError;
	}
	var renderPhaseUpdates = null;
	var numberOfReRenders = 0;
	function resolveCurrentlyRenderingComponent() {
		if (null === currentlyRenderingComponent) throw Error(formatProdErrorMessage(321));
		return currentlyRenderingComponent;
	}
	function createHook() {
		if (0 < numberOfReRenders) throw Error(formatProdErrorMessage(312));
		return {
			memoizedState: null,
			queue: null,
			next: null
		};
	}
	function createWorkInProgressHook() {
		null === workInProgressHook ? null === firstWorkInProgressHook ? (isReRender = !1, firstWorkInProgressHook = workInProgressHook = createHook()) : (isReRender = !0, workInProgressHook = firstWorkInProgressHook) : null === workInProgressHook.next ? (isReRender = !1, workInProgressHook = workInProgressHook.next = createHook()) : (isReRender = !0, workInProgressHook = workInProgressHook.next);
		return workInProgressHook;
	}
	function getThenableStateAfterSuspending() {
		var state = thenableState;
		thenableState = null;
		return state;
	}
	function resetHooksState() {
		currentlyRenderingKeyPath = currentlyRenderingRequest = currentlyRenderingTask = currentlyRenderingComponent = null;
		didScheduleRenderPhaseUpdate = !1;
		firstWorkInProgressHook = null;
		numberOfReRenders = 0;
		workInProgressHook = renderPhaseUpdates = null;
	}
	function basicStateReducer(state, action) {
		return "function" === typeof action ? action(state) : action;
	}
	function useReducer(reducer, initialArg, init) {
		currentlyRenderingComponent = resolveCurrentlyRenderingComponent();
		workInProgressHook = createWorkInProgressHook();
		if (isReRender) {
			var queue = workInProgressHook.queue;
			initialArg = queue.dispatch;
			if (null !== renderPhaseUpdates && (init = renderPhaseUpdates.get(queue), void 0 !== init)) {
				renderPhaseUpdates.delete(queue);
				queue = workInProgressHook.memoizedState;
				do
					queue = reducer(queue, init.action), init = init.next;
				while (null !== init);
				workInProgressHook.memoizedState = queue;
				return [queue, initialArg];
			}
			return [workInProgressHook.memoizedState, initialArg];
		}
		reducer = reducer === basicStateReducer ? "function" === typeof initialArg ? initialArg() : initialArg : void 0 !== init ? init(initialArg) : initialArg;
		workInProgressHook.memoizedState = reducer;
		reducer = workInProgressHook.queue = {
			last: null,
			dispatch: null
		};
		reducer = reducer.dispatch = dispatchAction.bind(null, currentlyRenderingComponent, reducer);
		return [workInProgressHook.memoizedState, reducer];
	}
	function useMemo(nextCreate, deps) {
		currentlyRenderingComponent = resolveCurrentlyRenderingComponent();
		workInProgressHook = createWorkInProgressHook();
		deps = void 0 === deps ? null : deps;
		if (null !== workInProgressHook) {
			var prevState = workInProgressHook.memoizedState;
			if (null !== prevState && null !== deps) {
				var prevDeps = prevState[1];
				a: if (null === prevDeps) prevDeps = !1;
				else {
					for (var i = 0; i < prevDeps.length && i < deps.length; i++) if (!objectIs(deps[i], prevDeps[i])) {
						prevDeps = !1;
						break a;
					}
					prevDeps = !0;
				}
				if (prevDeps) return prevState[0];
			}
		}
		nextCreate = nextCreate();
		workInProgressHook.memoizedState = [nextCreate, deps];
		return nextCreate;
	}
	function dispatchAction(componentIdentity, queue, action) {
		if (25 <= numberOfReRenders) throw Error(formatProdErrorMessage(301));
		if (componentIdentity === currentlyRenderingComponent) if (didScheduleRenderPhaseUpdate = !0, componentIdentity = {
			action,
			next: null
		}, null === renderPhaseUpdates && (renderPhaseUpdates = /* @__PURE__ */ new Map()), action = renderPhaseUpdates.get(queue), void 0 === action) renderPhaseUpdates.set(queue, componentIdentity);
		else {
			for (queue = action; null !== queue.next;) queue = queue.next;
			queue.next = componentIdentity;
		}
	}
	function throwOnUseEffectEventCall() {
		throw Error(formatProdErrorMessage(440));
	}
	function unsupportedStartTransition() {
		throw Error(formatProdErrorMessage(394));
	}
	function unsupportedSetOptimisticState() {
		throw Error(formatProdErrorMessage(479));
	}
	function useActionState(action, initialState, permalink) {
		resolveCurrentlyRenderingComponent();
		var actionStateHookIndex = actionStateCounter++, request = currentlyRenderingRequest;
		if ("function" === typeof action.$$FORM_ACTION) {
			var nextPostbackStateKey = null, componentKeyPath = currentlyRenderingKeyPath;
			request = request.formState;
			var isSignatureEqual = action.$$IS_SIGNATURE_EQUAL;
			if (null !== request && "function" === typeof isSignatureEqual) {
				var postbackKey = request[1];
				isSignatureEqual.call(action, request[2], request[3]) && (nextPostbackStateKey = void 0 !== permalink ? "p" + permalink : "k" + murmurhash3_32_gc(JSON.stringify([
					componentKeyPath,
					null,
					actionStateHookIndex
				]), 0), postbackKey === nextPostbackStateKey && (actionStateMatchingIndex = actionStateHookIndex, initialState = request[0]));
			}
			var boundAction = action.bind(null, initialState);
			action = function(payload) {
				boundAction(payload);
			};
			"function" === typeof boundAction.$$FORM_ACTION && (action.$$FORM_ACTION = function(prefix) {
				prefix = boundAction.$$FORM_ACTION(prefix);
				void 0 !== permalink && (permalink += "", prefix.action = permalink);
				var formData = prefix.data;
				formData && (null === nextPostbackStateKey && (nextPostbackStateKey = void 0 !== permalink ? "p" + permalink : "k" + murmurhash3_32_gc(JSON.stringify([
					componentKeyPath,
					null,
					actionStateHookIndex
				]), 0)), formData.append("$ACTION_KEY", nextPostbackStateKey));
				return prefix;
			});
			return [
				initialState,
				action,
				!1
			];
		}
		var boundAction$22 = action.bind(null, initialState);
		return [
			initialState,
			function(payload) {
				boundAction$22(payload);
			},
			!1
		];
	}
	function unwrapThenable(thenable) {
		var index = thenableIndexCounter;
		thenableIndexCounter += 1;
		null === thenableState && (thenableState = []);
		return trackUsedThenable(thenableState, thenable, index);
	}
	function unsupportedRefresh() {
		throw Error(formatProdErrorMessage(393));
	}
	var HooksDispatcher = {
		readContext: function(context) {
			return context._currentValue2;
		},
		use: function(usable) {
			if (null !== usable && "object" === typeof usable) {
				if ("function" === typeof usable.then) return unwrapThenable(usable);
				if (usable.$$typeof === REACT_RECOVERABLE_TYPE) throw createRecoverableError(usable);
				if (usable.$$typeof === REACT_CONTEXT_TYPE) return usable._currentValue2;
			}
			throw Error(formatProdErrorMessage(438, String(usable)));
		},
		useContext: function(context) {
			resolveCurrentlyRenderingComponent();
			return context._currentValue2;
		},
		useMemo,
		useReducer,
		useRef: function(initialValue) {
			currentlyRenderingComponent = resolveCurrentlyRenderingComponent();
			workInProgressHook = createWorkInProgressHook();
			var previousRef = workInProgressHook.memoizedState;
			return null === previousRef ? (initialValue = { current: initialValue }, workInProgressHook.memoizedState = initialValue) : previousRef;
		},
		useState: function(initialState) {
			return useReducer(basicStateReducer, initialState);
		},
		useInsertionEffect: noop,
		useLayoutEffect: noop,
		useCallback: function(callback, deps) {
			return useMemo(function() {
				return callback;
			}, deps);
		},
		useImperativeHandle: noop,
		useEffect: noop,
		useDebugValue: noop,
		useDeferredValue: function(value, initialValue) {
			resolveCurrentlyRenderingComponent();
			return void 0 !== initialValue ? initialValue : value;
		},
		useTransition: function() {
			resolveCurrentlyRenderingComponent();
			return [!1, unsupportedStartTransition];
		},
		useId: function() {
			var treeId = getTreeId(currentlyRenderingTask.treeContext), resumableState = currentResumableState;
			if (null === resumableState) throw Error(formatProdErrorMessage(404));
			return makeId(resumableState, treeId, localIdCounter++);
		},
		useSyncExternalStore: function(subscribe, getSnapshot, getServerSnapshot) {
			if (void 0 === getServerSnapshot) throw Error(formatProdErrorMessage(407));
			return getServerSnapshot();
		},
		useOptimistic: function(passthrough) {
			resolveCurrentlyRenderingComponent();
			return [passthrough, unsupportedSetOptimisticState];
		},
		useActionState,
		useFormState: useActionState,
		useHostTransitionStatus: function() {
			resolveCurrentlyRenderingComponent();
			return sharedNotPendingObject;
		},
		useMemoCache: function(size) {
			for (var data = Array(size), i = 0; i < size; i++) data[i] = REACT_MEMO_CACHE_SENTINEL;
			return data;
		},
		useCacheRefresh: function() {
			return unsupportedRefresh;
		},
		useEffectEvent: function() {
			return throwOnUseEffectEventCall;
		}
	};
	var currentResumableState = null;
	var DefaultAsyncDispatcher = {
		getCacheForType: function() {
			throw Error(formatProdErrorMessage(248));
		},
		cacheSignal: function() {
			throw Error(formatProdErrorMessage(248));
		}
	};
	var prefix;
	var suffix;
	function describeBuiltInComponentFrame(name) {
		if (void 0 === prefix) try {
			throw Error();
		} catch (x) {
			var match = x.stack.trim().match(/\n( *(at )?)/);
			prefix = match && match[1] || "";
			suffix = -1 < x.stack.indexOf("\n    at") ? " (<anonymous>)" : -1 < x.stack.indexOf("@") ? "@unknown:0:0" : "";
		}
		return "\n" + prefix + name + suffix;
	}
	var reentry = !1;
	function describeNativeComponentFrame(fn, construct) {
		if (!fn || reentry) return "";
		reentry = !0;
		var previousPrepareStackTrace = Error.prepareStackTrace;
		Error.prepareStackTrace = void 0;
		try {
			var RunInRootFrame = { DetermineComponentFrameRoot: function() {
				try {
					if (construct) {
						var Fake = function() {
							throw Error();
						};
						Object.defineProperty(Fake.prototype, "props", { set: function() {
							throw Error();
						} });
						if ("object" === typeof Reflect && Reflect.construct) {
							try {
								Reflect.construct(Fake, []);
							} catch (x) {
								var control = x;
							}
							Reflect.construct(fn, [], Fake);
						} else {
							try {
								Fake.call();
							} catch (x$24) {
								control = x$24;
							}
							Fake = !1;
							try {
								var prevProps = Object.getOwnPropertyDescriptor(fn.prototype, "props");
								Object.defineProperty(fn.prototype, "props", {
									configurable: !0,
									set: function() {
										throw Error();
									}
								});
								Fake = !0;
								new fn();
							} finally {
								Fake && (void 0 !== prevProps ? Object.defineProperty(fn.prototype, "props", prevProps) : delete fn.prototype.props);
							}
						}
					} else {
						try {
							throw Error();
						} catch (x$25) {
							control = x$25;
						}
						(Fake = fn()) && "function" === typeof Fake.catch && Fake.catch(function() {});
					}
				} catch (sample) {
					if (sample && control && "string" === typeof sample.stack) return [sample.stack, control.stack];
				}
				return [null, null];
			} };
			RunInRootFrame.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
			var namePropDescriptor = Object.getOwnPropertyDescriptor(RunInRootFrame.DetermineComponentFrameRoot, "name");
			namePropDescriptor && namePropDescriptor.configurable && Object.defineProperty(RunInRootFrame.DetermineComponentFrameRoot, "name", { value: "DetermineComponentFrameRoot" });
			var _RunInRootFrame$Deter = RunInRootFrame.DetermineComponentFrameRoot(), sampleStack = _RunInRootFrame$Deter[0], controlStack = _RunInRootFrame$Deter[1];
			if (sampleStack && controlStack) {
				var sampleLines = sampleStack.split("\n"), controlLines = controlStack.split("\n");
				for (namePropDescriptor = RunInRootFrame = 0; RunInRootFrame < sampleLines.length && !sampleLines[RunInRootFrame].includes("DetermineComponentFrameRoot");) RunInRootFrame++;
				for (; namePropDescriptor < controlLines.length && !controlLines[namePropDescriptor].includes("DetermineComponentFrameRoot");) namePropDescriptor++;
				if (RunInRootFrame === sampleLines.length || namePropDescriptor === controlLines.length) for (RunInRootFrame = sampleLines.length - 1, namePropDescriptor = controlLines.length - 1; 1 <= RunInRootFrame && 0 <= namePropDescriptor && sampleLines[RunInRootFrame] !== controlLines[namePropDescriptor];) namePropDescriptor--;
				for (; 1 <= RunInRootFrame && 0 <= namePropDescriptor; RunInRootFrame--, namePropDescriptor--) if (sampleLines[RunInRootFrame] !== controlLines[namePropDescriptor]) {
					if (1 !== RunInRootFrame || 1 !== namePropDescriptor) do
						if (RunInRootFrame--, namePropDescriptor--, 0 > namePropDescriptor || sampleLines[RunInRootFrame] !== controlLines[namePropDescriptor]) {
							var frame = "\n" + sampleLines[RunInRootFrame].replace(" at new ", " at ");
							fn.displayName && frame.includes("<anonymous>") && (frame = frame.replace("<anonymous>", fn.displayName));
							return frame;
						}
					while (1 <= RunInRootFrame && 0 <= namePropDescriptor);
					break;
				}
			}
		} finally {
			reentry = !1, Error.prepareStackTrace = previousPrepareStackTrace;
		}
		return (previousPrepareStackTrace = fn ? fn.displayName || fn.name : "") ? describeBuiltInComponentFrame(previousPrepareStackTrace) : "";
	}
	function describeComponentStackByType(type) {
		if ("string" === typeof type) return describeBuiltInComponentFrame(type);
		if ("function" === typeof type) return type.prototype && type.prototype.isReactComponent ? describeNativeComponentFrame(type, !0) : describeNativeComponentFrame(type, !1);
		if ("object" === typeof type && null !== type) {
			switch (type.$$typeof) {
				case REACT_FORWARD_REF_TYPE: return describeNativeComponentFrame(type.render, !1);
				case REACT_MEMO_TYPE: return describeNativeComponentFrame(type.type, !1);
				case REACT_LAZY_TYPE:
					var lazyComponent = type, payload = lazyComponent._payload;
					lazyComponent = lazyComponent._init;
					try {
						type = lazyComponent(payload);
					} catch (x) {
						return describeBuiltInComponentFrame("Lazy");
					}
					return describeComponentStackByType(type);
			}
			if ("string" === typeof type.name) {
				a: {
					payload = type.name;
					lazyComponent = type.env;
					var location = type.debugLocation;
					if (null != location && (type = Error.prepareStackTrace, Error.prepareStackTrace = void 0, location = location.stack, Error.prepareStackTrace = type, location.startsWith("Error: react-stack-top-frame\n") && (location = location.slice(29)), type = location.indexOf("\n"), -1 !== type && (location = location.slice(type + 1)), type = location.indexOf("react_stack_bottom_frame"), -1 !== type && (type = location.lastIndexOf("\n", type)), type = -1 !== type ? location = location.slice(0, type) : "", location = type.lastIndexOf("\n"), type = -1 === location ? type : type.slice(location + 1), -1 !== type.indexOf(payload))) {
						payload = "\n" + type;
						break a;
					}
					payload = describeBuiltInComponentFrame(payload + (lazyComponent ? " [" + lazyComponent + "]" : ""));
				}
				return payload;
			}
		}
		switch (type) {
			case REACT_SUSPENSE_LIST_TYPE: return describeBuiltInComponentFrame("SuspenseList");
			case REACT_SUSPENSE_TYPE: return describeBuiltInComponentFrame("Suspense");
			case REACT_VIEW_TRANSITION_TYPE: return describeBuiltInComponentFrame("ViewTransition");
		}
		return "";
	}
	function isEligibleForOutlining(request, boundary) {
		return (500 < boundary.byteSize || boundary.defer) && null === boundary.preamble;
	}
	function defaultErrorHandler(error) {
		if ("object" === typeof error && null !== error && "string" === typeof error.environmentName) {
			var JSCompiler_inline_result = error.environmentName;
			error = [error].slice(0);
			"string" === typeof error[0] ? error.splice(0, 1, "[%s] " + error[0], " " + JSCompiler_inline_result + " ") : error.splice(0, 0, "[%s]", " " + JSCompiler_inline_result + " ");
			error.unshift(console);
			JSCompiler_inline_result = bind.apply(console.error, error);
			JSCompiler_inline_result();
		} else console.error(error);
		return null;
	}
	function RequestInstance(resumableState, renderState, rootFormatContext, progressiveChunkSize, onError, onBrowserBailout, onAllReady, onShellReady, onShellError, onFatalError, formState) {
		var abortSet = /* @__PURE__ */ new Set();
		this.destination = null;
		this.flushScheduled = !1;
		this.resumableState = resumableState;
		this.renderState = renderState;
		this.rootFormatContext = rootFormatContext;
		this.progressiveChunkSize = void 0 === progressiveChunkSize ? 12800 : progressiveChunkSize;
		this.status = 10;
		this.fatalError = null;
		this.aborted = !1;
		this.pendingRootTasks = this.allPendingTasks = this.nextSegmentId = 0;
		this.completedPreambleSegments = this.completedRootSegment = null;
		this.byteSize = 0;
		this.abortableTasks = abortSet;
		this.pingedTasks = [];
		this.currentTask = null;
		this.clientRenderedBoundaries = [];
		this.completedBoundaries = [];
		this.partialBoundaries = [];
		this.postponedState = this.trackedPostpones = null;
		this.onError = void 0 === onError ? defaultErrorHandler : onError;
		this.onBrowserBailout = void 0 === onBrowserBailout ? noop : onBrowserBailout;
		this.onAllReady = void 0 === onAllReady ? noop : onAllReady;
		this.onShellReady = void 0 === onShellReady ? noop : onShellReady;
		this.onShellError = void 0 === onShellError ? noop : onShellError;
		this.onFatalError = void 0 === onFatalError ? noop : onFatalError;
		this.renderLifetimeController = null;
		this.formState = void 0 === formState ? null : formState;
	}
	function createRequest(children, resumableState, renderState, rootFormatContext, progressiveChunkSize, onError, onBrowserBailout, onAllReady, onShellReady, onShellError, onFatalError, formState) {
		resumableState = new RequestInstance(resumableState, renderState, rootFormatContext, progressiveChunkSize, onError, onBrowserBailout, onAllReady, onShellReady, onShellError, onFatalError, formState);
		renderState = createPendingSegment(resumableState, 0, null, rootFormatContext, !1, !1);
		renderState.parentFlushed = !0;
		children = createRenderTask(resumableState, null, children, -1, null, renderState, null, null, resumableState.abortableTasks, null, rootFormatContext, null, emptyTreeContext, null, null);
		pushComponentStack(children);
		resumableState.pingedTasks.push(children);
		return resumableState;
	}
	var currentRequest = null;
	function pingTask(request, task) {
		request.pingedTasks.push(task);
		1 === request.pingedTasks.length && (request.flushScheduled = null !== request.destination, performWork(request));
	}
	function createSuspenseBoundary(request, row, fallbackAbortableTasks, preamble, defer) {
		fallbackAbortableTasks = {
			status: 0,
			rootSegmentID: -1,
			parentFlushed: !1,
			pendingTasks: 0,
			row,
			completedSegments: [],
			byteSize: 0,
			defer,
			fallbackAbortableTasks,
			errorDigest: null,
			contentState: createHoistableState(),
			fallbackState: createHoistableState(),
			preamble,
			tracked: null
		};
		null !== row && (row.pendingTasks++, preamble = row.boundaries, null !== preamble && (request.allPendingTasks++, fallbackAbortableTasks.pendingTasks++, preamble.push(fallbackAbortableTasks)), request = row.inheritedHoistables, null !== request && hoistHoistables(fallbackAbortableTasks.contentState, request));
		return fallbackAbortableTasks;
	}
	function createRenderTask(request, thenableState, node, childIndex, blockedBoundary, blockedSegment, blockedPreamble, hoistableState, abortSet, keyPath, formatContext, context, treeContext, row, componentStack) {
		request.allPendingTasks++;
		null === blockedBoundary ? request.pendingRootTasks++ : blockedBoundary.pendingTasks++;
		null !== row && row.pendingTasks++;
		var task = {
			replay: null,
			node,
			childIndex,
			ping: {
				resolve: function() {
					return pingTask(request, task);
				},
				reject: function(error) {
					request.aborted ? task.abortSet.delete(task) && finishAbortedTask(task, request, error) : pingTask(request, task);
				}
			},
			blockedBoundary,
			blockedSegment,
			blockedPreamble,
			hoistableState,
			abortSet,
			keyPath,
			formatContext,
			context,
			treeContext,
			row,
			componentStack,
			thenableState
		};
		abortSet.add(task);
		return task;
	}
	function createReplayTask(request, thenableState, replay, node, childIndex, blockedBoundary, hoistableState, abortSet, keyPath, formatContext, context, treeContext, row, componentStack) {
		request.allPendingTasks++;
		null === blockedBoundary ? request.pendingRootTasks++ : blockedBoundary.pendingTasks++;
		null !== row && row.pendingTasks++;
		replay.pendingTasks++;
		var task = {
			replay,
			node,
			childIndex,
			ping: {
				resolve: function() {
					return pingTask(request, task);
				},
				reject: function(error) {
					request.aborted ? task.abortSet.delete(task) && finishAbortedTask(task, request, error) : pingTask(request, task);
				}
			},
			blockedBoundary,
			blockedSegment: null,
			blockedPreamble: null,
			hoistableState,
			abortSet,
			keyPath,
			formatContext,
			context,
			treeContext,
			row,
			componentStack,
			thenableState
		};
		abortSet.add(task);
		return task;
	}
	function createPendingSegment(request, index, boundary, parentFormatContext, lastPushedText, textEmbedded) {
		return {
			status: 0,
			parentFlushed: !1,
			id: -1,
			index,
			chunks: [],
			children: [],
			preambleChildren: [],
			parentFormatContext,
			boundary,
			lastPushedText,
			textEmbedded
		};
	}
	function pushComponentStack(task) {
		var node = task.node;
		if ("object" === typeof node && null !== node) switch (node.$$typeof) {
			case REACT_ELEMENT_TYPE: task.componentStack = {
				parent: task.componentStack,
				type: node.type
			};
		}
	}
	function replaceSuspenseComponentStackWithSuspenseFallbackStack(componentStack) {
		return null === componentStack ? null : {
			parent: componentStack.parent,
			type: "Suspense Fallback"
		};
	}
	function getThrownInfo(node$jscomp$0) {
		var errorInfo = {};
		node$jscomp$0 && Object.defineProperty(errorInfo, "componentStack", {
			configurable: !0,
			enumerable: !0,
			get: function() {
				try {
					var info = "", node = node$jscomp$0;
					do
						info += describeComponentStackByType(node.type), node = node.parent;
					while (node);
					var JSCompiler_inline_result = info;
				} catch (x) {
					JSCompiler_inline_result = "\nError generating stack: " + x.message + "\n" + x.stack;
				}
				Object.defineProperty(errorInfo, "componentStack", { value: JSCompiler_inline_result });
				return JSCompiler_inline_result;
			}
		});
		return errorInfo;
	}
	function logRecoverableError(request, error, errorInfo) {
		if (isRecoverableError(error)) return request = request.onBrowserBailout, request(error, errorInfo), "";
		request = request.onError;
		error = request(error, errorInfo);
		if (null == error || "string" === typeof error) return "" === error ? void 0 : error;
	}
	function fatalError(request, error) {
		var onShellError = request.onShellError, onFatalError = request.onFatalError;
		0 !== request.pendingRootTasks && onShellError(error);
		onFatalError(error);
		endRenderLifetime(request);
		null !== request.destination ? (request.status = 13, request.destination.destroy(error)) : (request.status = 12, request.aborted || (request.fatalError = error));
	}
	function finishSuspenseListRow(request, row) {
		unblockSuspenseListRow(request, row.next, row.hoistables);
	}
	function unblockSuspenseListRow(request, unblockedRow, inheritedHoistables) {
		for (; null !== unblockedRow;) {
			null !== inheritedHoistables && (hoistHoistables(unblockedRow.hoistables, inheritedHoistables), unblockedRow.inheritedHoistables = inheritedHoistables);
			var unblockedBoundaries = unblockedRow.boundaries;
			if (null !== unblockedBoundaries) {
				unblockedRow.boundaries = null;
				for (var i = 0; i < unblockedBoundaries.length; i++) {
					var unblockedBoundary = unblockedBoundaries[i];
					null !== inheritedHoistables && hoistHoistables(unblockedBoundary.contentState, inheritedHoistables);
					finishedTask(request, unblockedBoundary, null, null);
				}
			}
			unblockedRow.pendingTasks--;
			if (0 < unblockedRow.pendingTasks) break;
			inheritedHoistables = unblockedRow.hoistables;
			unblockedRow = unblockedRow.next;
		}
	}
	function tryToResolveTogetherRow(request, togetherRow) {
		var boundaries = togetherRow.boundaries;
		if (null !== boundaries && togetherRow.pendingTasks === boundaries.length) {
			for (var allCompleteAndInlinable = !0, i = 0; i < boundaries.length; i++) {
				var rowBoundary = boundaries[i];
				if (1 !== rowBoundary.pendingTasks || rowBoundary.parentFlushed || isEligibleForOutlining(request, rowBoundary)) {
					allCompleteAndInlinable = !1;
					break;
				}
			}
			allCompleteAndInlinable && unblockSuspenseListRow(request, togetherRow, togetherRow.hoistables);
		}
	}
	function createSuspenseListRow(previousRow) {
		var newRow = {
			pendingTasks: 1,
			boundaries: null,
			hoistables: createHoistableState(),
			inheritedHoistables: null,
			together: !1,
			next: null
		};
		null !== previousRow && 0 < previousRow.pendingTasks && (newRow.pendingTasks++, newRow.boundaries = [], previousRow.next = newRow);
		return newRow;
	}
	function renderSuspenseListRows(request, task, keyPath, rows, revealOrder) {
		var prevKeyPath = task.keyPath, prevTreeContext = task.treeContext, prevRow = task.row;
		task.keyPath = keyPath;
		keyPath = rows.length;
		var previousSuspenseListRow = null;
		if (null !== task.replay) {
			var resumeSlots = task.replay.slots;
			if (null !== resumeSlots && "object" === typeof resumeSlots) for (var n = 0; n < keyPath; n++) {
				var i = "backwards" !== revealOrder && "unstable_legacy-backwards" !== revealOrder ? n : keyPath - 1 - n, node = rows[i];
				task.row = previousSuspenseListRow = createSuspenseListRow(previousSuspenseListRow);
				task.treeContext = pushTreeContext(prevTreeContext, keyPath, i);
				var resumeSegmentID = resumeSlots[i];
				"number" === typeof resumeSegmentID ? (resumeNode(request, task, resumeSegmentID, node, i), delete resumeSlots[i]) : renderNode(request, task, node, i);
				0 === --previousSuspenseListRow.pendingTasks && finishSuspenseListRow(request, previousSuspenseListRow);
			}
			else for (resumeSlots = 0; resumeSlots < keyPath; resumeSlots++) n = "backwards" !== revealOrder && "unstable_legacy-backwards" !== revealOrder ? resumeSlots : keyPath - 1 - resumeSlots, i = rows[n], task.row = previousSuspenseListRow = createSuspenseListRow(previousSuspenseListRow), task.treeContext = pushTreeContext(prevTreeContext, keyPath, n), renderNode(request, task, i, n), 0 === --previousSuspenseListRow.pendingTasks && finishSuspenseListRow(request, previousSuspenseListRow);
		} else if ("backwards" !== revealOrder && "unstable_legacy-backwards" !== revealOrder) for (revealOrder = 0; revealOrder < keyPath; revealOrder++) resumeSlots = rows[revealOrder], task.row = previousSuspenseListRow = createSuspenseListRow(previousSuspenseListRow), task.treeContext = pushTreeContext(prevTreeContext, keyPath, revealOrder), renderNode(request, task, resumeSlots, revealOrder), 0 === --previousSuspenseListRow.pendingTasks && finishSuspenseListRow(request, previousSuspenseListRow);
		else {
			resumeSlots = task.blockedSegment;
			n = resumeSlots.children.length;
			i = resumeSlots.chunks.length;
			for (node = 0; node < keyPath; node++) {
				resumeSegmentID = "unstable_legacy-backwards" === revealOrder ? keyPath - 1 - node : node;
				var node$39 = rows[resumeSegmentID];
				task.row = previousSuspenseListRow = createSuspenseListRow(previousSuspenseListRow);
				task.treeContext = pushTreeContext(prevTreeContext, keyPath, resumeSegmentID);
				var newSegment = createPendingSegment(request, i, null, task.formatContext, 0 === resumeSegmentID ? resumeSlots.lastPushedText : !0, !0);
				resumeSlots.children.splice(n, 0, newSegment);
				task.blockedSegment = newSegment;
				try {
					renderNode(request, task, node$39, resumeSegmentID), pushSegmentFinale(newSegment.chunks, request.renderState, newSegment.lastPushedText, newSegment.textEmbedded), newSegment.status = 1, 0 === --previousSuspenseListRow.pendingTasks && finishSuspenseListRow(request, previousSuspenseListRow);
				} catch (thrownValue) {
					throw newSegment.status = request.aborted ? 3 : 4, thrownValue;
				}
			}
			task.blockedSegment = resumeSlots;
			resumeSlots.lastPushedText = !1;
		}
		null !== prevRow && null !== previousSuspenseListRow && 0 < previousSuspenseListRow.pendingTasks && (prevRow.pendingTasks++, previousSuspenseListRow.next = prevRow);
		task.treeContext = prevTreeContext;
		task.row = prevRow;
		task.keyPath = prevKeyPath;
	}
	function renderWithHooks(request, task, keyPath, Component, props, secondArg) {
		var prevThenableState = task.thenableState;
		task.thenableState = null;
		currentlyRenderingComponent = {};
		currentlyRenderingTask = task;
		currentlyRenderingRequest = request;
		currentlyRenderingKeyPath = keyPath;
		actionStateCounter = localIdCounter = 0;
		actionStateMatchingIndex = -1;
		thenableIndexCounter = 0;
		thenableState = prevThenableState;
		for (request = Component(props, secondArg); didScheduleRenderPhaseUpdate;) didScheduleRenderPhaseUpdate = !1, actionStateCounter = localIdCounter = 0, actionStateMatchingIndex = -1, thenableIndexCounter = 0, numberOfReRenders += 1, workInProgressHook = null, request = Component(props, secondArg);
		resetHooksState();
		return request;
	}
	function finishFunctionComponent(request, task, keyPath, children, hasId, actionStateCount, actionStateMatchingIndex) {
		var didEmitActionStateMarkers = !1;
		if (0 !== actionStateCount && null !== request.formState) {
			var segment = task.blockedSegment;
			if (null !== segment) {
				didEmitActionStateMarkers = !0;
				segment = segment.chunks;
				for (var i = 0; i < actionStateCount; i++) i === actionStateMatchingIndex ? segment.push("<!--F!-->") : segment.push("<!--F-->");
			}
		}
		actionStateCount = task.keyPath;
		task.keyPath = keyPath;
		hasId ? (keyPath = task.treeContext, task.treeContext = pushTreeContext(keyPath, 1, 0), renderNode(request, task, children, -1), task.treeContext = keyPath) : didEmitActionStateMarkers ? renderNode(request, task, children, -1) : renderNodeDestructive(request, task, children, -1);
		task.keyPath = actionStateCount;
	}
	function renderElement(request, task, keyPath, type, props, ref) {
		if ("function" === typeof type) if (type.prototype && type.prototype.isReactComponent) {
			var newProps = props;
			if ("ref" in props) {
				newProps = {};
				for (var propName in props) "ref" !== propName && (newProps[propName] = props[propName]);
			}
			var defaultProps = type.defaultProps;
			if (defaultProps) {
				newProps === props && (newProps = assign({}, newProps, props));
				for (var propName$44 in defaultProps) void 0 === newProps[propName$44] && (newProps[propName$44] = defaultProps[propName$44]);
			}
			var JSCompiler_inline_result = newProps;
			var context = emptyContextObject, contextType = type.contextType;
			"object" === typeof contextType && null !== contextType && (context = contextType._currentValue2);
			var JSCompiler_inline_result$jscomp$0 = new type(JSCompiler_inline_result, context);
			var initialState = void 0 !== JSCompiler_inline_result$jscomp$0.state ? JSCompiler_inline_result$jscomp$0.state : null;
			JSCompiler_inline_result$jscomp$0.updater = classComponentUpdater;
			JSCompiler_inline_result$jscomp$0.props = JSCompiler_inline_result;
			JSCompiler_inline_result$jscomp$0.state = initialState;
			var internalInstance = {
				queue: [],
				replace: !1
			};
			JSCompiler_inline_result$jscomp$0._reactInternals = internalInstance;
			var contextType$jscomp$0 = type.contextType;
			JSCompiler_inline_result$jscomp$0.context = "object" === typeof contextType$jscomp$0 && null !== contextType$jscomp$0 ? contextType$jscomp$0._currentValue2 : emptyContextObject;
			var getDerivedStateFromProps = type.getDerivedStateFromProps;
			if ("function" === typeof getDerivedStateFromProps) {
				var partialState = getDerivedStateFromProps(JSCompiler_inline_result, initialState);
				JSCompiler_inline_result$jscomp$0.state = null === partialState || void 0 === partialState ? initialState : assign({}, initialState, partialState);
			}
			if ("function" !== typeof type.getDerivedStateFromProps && "function" !== typeof JSCompiler_inline_result$jscomp$0.getSnapshotBeforeUpdate && ("function" === typeof JSCompiler_inline_result$jscomp$0.UNSAFE_componentWillMount || "function" === typeof JSCompiler_inline_result$jscomp$0.componentWillMount)) {
				var oldState = JSCompiler_inline_result$jscomp$0.state;
				"function" === typeof JSCompiler_inline_result$jscomp$0.componentWillMount && JSCompiler_inline_result$jscomp$0.componentWillMount();
				"function" === typeof JSCompiler_inline_result$jscomp$0.UNSAFE_componentWillMount && JSCompiler_inline_result$jscomp$0.UNSAFE_componentWillMount();
				oldState !== JSCompiler_inline_result$jscomp$0.state && classComponentUpdater.enqueueReplaceState(JSCompiler_inline_result$jscomp$0, JSCompiler_inline_result$jscomp$0.state, null);
				if (null !== internalInstance.queue && 0 < internalInstance.queue.length) {
					var oldQueue = internalInstance.queue, oldReplace = internalInstance.replace;
					internalInstance.queue = null;
					internalInstance.replace = !1;
					if (oldReplace && 1 === oldQueue.length) JSCompiler_inline_result$jscomp$0.state = oldQueue[0];
					else {
						for (var nextState = oldReplace ? oldQueue[0] : JSCompiler_inline_result$jscomp$0.state, dontMutate = !0, i = oldReplace ? 1 : 0; i < oldQueue.length; i++) {
							var partial = oldQueue[i], partialState$jscomp$0 = "function" === typeof partial ? partial.call(JSCompiler_inline_result$jscomp$0, nextState, JSCompiler_inline_result, void 0) : partial;
							null != partialState$jscomp$0 && (dontMutate ? (dontMutate = !1, nextState = assign({}, nextState, partialState$jscomp$0)) : assign(nextState, partialState$jscomp$0));
						}
						JSCompiler_inline_result$jscomp$0.state = nextState;
					}
				} else internalInstance.queue = null;
			}
			var nextChildren = JSCompiler_inline_result$jscomp$0.render();
			if (request.aborted) throw null;
			var prevKeyPath = task.keyPath;
			task.keyPath = keyPath;
			renderNodeDestructive(request, task, nextChildren, -1);
			task.keyPath = prevKeyPath;
		} else {
			var value = renderWithHooks(request, task, keyPath, type, props, void 0);
			if (request.aborted) throw null;
			finishFunctionComponent(request, task, keyPath, value, 0 !== localIdCounter, actionStateCounter, actionStateMatchingIndex);
		}
		else if ("string" === typeof type) {
			var segment = task.blockedSegment;
			if (null === segment) {
				var children = props.children, prevContext = task.formatContext, prevKeyPath$jscomp$0 = task.keyPath;
				task.formatContext = getChildFormatContext(prevContext, type, props);
				task.keyPath = keyPath;
				renderNode(request, task, children, -1);
				task.formatContext = prevContext;
				task.keyPath = prevKeyPath$jscomp$0;
			} else {
				var children$41 = pushStartInstance(segment.chunks, type, props, request.resumableState, request.renderState, task.blockedPreamble, task.hoistableState, task.formatContext, segment.lastPushedText);
				segment.lastPushedText = !1;
				var prevContext$42 = task.formatContext, prevKeyPath$43 = task.keyPath;
				task.keyPath = keyPath;
				if (3 === (task.formatContext = getChildFormatContext(prevContext$42, type, props)).insertionMode) {
					var preambleSegment = createPendingSegment(request, 0, null, task.formatContext, !1, !1);
					segment.preambleChildren.push(preambleSegment);
					task.blockedSegment = preambleSegment;
					try {
						renderNode(request, task, children$41, -1), pushSegmentFinale(preambleSegment.chunks, request.renderState, preambleSegment.lastPushedText, preambleSegment.textEmbedded), preambleSegment.status = 1;
					} finally {
						task.blockedSegment = segment;
					}
				} else renderNode(request, task, children$41, -1);
				task.formatContext = prevContext$42;
				task.keyPath = prevKeyPath$43;
				a: {
					var target = segment.chunks, resumableState = request.resumableState;
					switch (type) {
						case "title":
						case "style":
						case "script":
						case "area":
						case "base":
						case "br":
						case "col":
						case "embed":
						case "hr":
						case "img":
						case "input":
						case "keygen":
						case "link":
						case "meta":
						case "param":
						case "source":
						case "track":
						case "wbr": break a;
						case "body":
							if (1 >= prevContext$42.insertionMode) {
								resumableState.hasBody = !0;
								break a;
							}
							break;
						case "html":
							if (0 === prevContext$42.insertionMode) {
								resumableState.hasHtml = !0;
								break a;
							}
							break;
						case "head": if (1 >= prevContext$42.insertionMode) break a;
					}
					target.push(endChunkForTag(type));
				}
				segment.lastPushedText = !1;
			}
		} else {
			switch (type) {
				case REACT_LEGACY_HIDDEN_TYPE:
				case REACT_STRICT_MODE_TYPE:
				case REACT_PROFILER_TYPE:
				case REACT_FRAGMENT_TYPE:
					var prevKeyPath$jscomp$1 = task.keyPath;
					task.keyPath = keyPath;
					renderNodeDestructive(request, task, props.children, -1);
					task.keyPath = prevKeyPath$jscomp$1;
					return;
				case REACT_ACTIVITY_TYPE:
					var segment$jscomp$0 = task.blockedSegment;
					if (null === segment$jscomp$0) {
						if ("hidden" !== props.mode) {
							var prevKeyPath$jscomp$2 = task.keyPath;
							task.keyPath = keyPath;
							renderNode(request, task, props.children, -1);
							task.keyPath = prevKeyPath$jscomp$2;
						}
					} else if ("hidden" !== props.mode) {
						request.renderState.generateStaticMarkup || segment$jscomp$0.chunks.push("<!--&-->");
						segment$jscomp$0.lastPushedText = !1;
						var prevKeyPath$46 = task.keyPath;
						task.keyPath = keyPath;
						renderNode(request, task, props.children, -1);
						task.keyPath = prevKeyPath$46;
						request.renderState.generateStaticMarkup || segment$jscomp$0.chunks.push("<!--/&-->");
						segment$jscomp$0.lastPushedText = !1;
					}
					return;
				case REACT_SUSPENSE_LIST_TYPE:
					a: {
						var children$jscomp$0 = props.children, revealOrder = props.revealOrder;
						if ("independent" !== revealOrder && "together" !== revealOrder) {
							if (isArrayImpl(children$jscomp$0)) {
								renderSuspenseListRows(request, task, keyPath, children$jscomp$0, revealOrder);
								break a;
							}
							var iteratorFn = getIteratorFn(children$jscomp$0);
							if (iteratorFn) {
								var iterator = iteratorFn.call(children$jscomp$0);
								if (iterator) {
									var step = iterator.next();
									if (!step.done) {
										do
											step = iterator.next();
										while (!step.done);
										renderSuspenseListRows(request, task, keyPath, children$jscomp$0, revealOrder);
									}
									break a;
								}
							}
						}
						if ("together" === revealOrder) {
							var prevKeyPath$40 = task.keyPath, prevRow = task.row, newRow = task.row = createSuspenseListRow(null);
							newRow.boundaries = [];
							newRow.together = !0;
							task.keyPath = keyPath;
							renderNodeDestructive(request, task, children$jscomp$0, -1);
							0 === --newRow.pendingTasks && finishSuspenseListRow(request, newRow);
							task.keyPath = prevKeyPath$40;
							task.row = prevRow;
							null !== prevRow && 0 < newRow.pendingTasks && (prevRow.pendingTasks++, newRow.next = prevRow);
						} else {
							var prevKeyPath$jscomp$3 = task.keyPath;
							task.keyPath = keyPath;
							renderNodeDestructive(request, task, children$jscomp$0, -1);
							task.keyPath = prevKeyPath$jscomp$3;
						}
					}
					return;
				case REACT_VIEW_TRANSITION_TYPE:
					var prevContext$jscomp$0 = task.formatContext, prevKeyPath$jscomp$4 = task.keyPath;
					var resumableState$jscomp$0 = request.resumableState;
					if (null == props.name || "auto" === props.name) makeId(resumableState$jscomp$0, getTreeId(task.treeContext), 0);
					task.formatContext = prevContext$jscomp$0;
					task.keyPath = keyPath;
					if (null != props.name && "auto" !== props.name) renderNodeDestructive(request, task, props.children, -1);
					else {
						var prevTreeContext = task.treeContext;
						task.treeContext = pushTreeContext(prevTreeContext, 1, 0);
						renderNode(request, task, props.children, -1);
						task.treeContext = prevTreeContext;
					}
					task.formatContext = prevContext$jscomp$0;
					task.keyPath = prevKeyPath$jscomp$4;
					return;
				case REACT_SCOPE_TYPE: throw Error(formatProdErrorMessage(343));
				case REACT_SUSPENSE_TYPE:
					a: if (null !== task.replay) {
						var prevKeyPath$26 = task.keyPath, prevContext$27 = task.formatContext, prevRow$28 = task.row;
						task.keyPath = keyPath;
						task.formatContext = getSuspenseContentFormatContext(request.resumableState, prevContext$27);
						task.row = null;
						var content$29 = props.children;
						try {
							renderNode(request, task, content$29, -1);
						} finally {
							task.keyPath = prevKeyPath$26, task.formatContext = prevContext$27, task.row = prevRow$28;
						}
					} else {
						var prevKeyPath$jscomp$5 = task.keyPath, prevContext$jscomp$1 = task.formatContext, prevRow$jscomp$0 = task.row, parentBoundary = task.blockedBoundary, parentPreamble = task.blockedPreamble, parentHoistableState = task.hoistableState, parentSegment = task.blockedSegment, fallback = props.fallback, content = props.children, fallbackAbortSet = /* @__PURE__ */ new Set(), newBoundary = createSuspenseBoundary(request, task.row, fallbackAbortSet, null, !1), boundarySegment = createPendingSegment(request, parentSegment.chunks.length, newBoundary, task.formatContext, !1, !1);
						parentSegment.children.push(boundarySegment);
						parentSegment.lastPushedText = !1;
						var contentRootSegment = createPendingSegment(request, 0, null, task.formatContext, !1, !1);
						contentRootSegment.parentFlushed = !0;
						var trackedPostpones = request.trackedPostpones;
						if (null !== trackedPostpones) {
							var suspenseComponentStack = task.componentStack, fallbackKeyPath = [
								keyPath[0],
								"Suspense Fallback",
								keyPath[2]
							];
							if (null !== trackedPostpones) {
								var fallbackReplayNode = [
									fallbackKeyPath[1],
									fallbackKeyPath[2],
									[],
									null
								];
								trackedPostpones.workingMap.set(fallbackKeyPath, fallbackReplayNode);
								newBoundary.tracked = {
									contentKeyPath: keyPath,
									fallbackNode: fallbackReplayNode
								};
							}
							task.blockedSegment = boundarySegment;
							task.blockedPreamble = null === newBoundary.preamble ? null : newBoundary.preamble.fallback;
							task.keyPath = fallbackKeyPath;
							task.formatContext = getSuspenseFallbackFormatContext(request.resumableState, prevContext$jscomp$1);
							task.componentStack = replaceSuspenseComponentStackWithSuspenseFallbackStack(suspenseComponentStack);
							try {
								renderNode(request, task, fallback, -1), pushSegmentFinale(boundarySegment.chunks, request.renderState, boundarySegment.lastPushedText, boundarySegment.textEmbedded), boundarySegment.status = 1;
							} catch (thrownValue) {
								throw boundarySegment.status = request.aborted ? 3 : 4, thrownValue;
							} finally {
								task.blockedSegment = parentSegment, task.blockedPreamble = parentPreamble, task.keyPath = prevKeyPath$jscomp$5, task.formatContext = prevContext$jscomp$1;
							}
							var suspendedPrimaryTask = createRenderTask(request, null, content, -1, newBoundary, contentRootSegment, null === newBoundary.preamble ? null : newBoundary.preamble.content, newBoundary.contentState, task.abortSet, keyPath, getSuspenseContentFormatContext(request.resumableState, task.formatContext), task.context, task.treeContext, null, suspenseComponentStack);
							pushComponentStack(suspendedPrimaryTask);
							request.pingedTasks.push(suspendedPrimaryTask);
						} else {
							task.blockedBoundary = newBoundary;
							task.blockedPreamble = null === newBoundary.preamble ? null : newBoundary.preamble.content;
							task.hoistableState = newBoundary.contentState;
							task.blockedSegment = contentRootSegment;
							task.keyPath = keyPath;
							task.formatContext = getSuspenseContentFormatContext(request.resumableState, prevContext$jscomp$1);
							task.row = null;
							try {
								if (renderNode(request, task, content, -1), pushSegmentFinale(contentRootSegment.chunks, request.renderState, contentRootSegment.lastPushedText, contentRootSegment.textEmbedded), contentRootSegment.status = 1, queueCompletedSegment(newBoundary, contentRootSegment), 0 === newBoundary.pendingTasks && 0 === newBoundary.status) {
									if (newBoundary.status = 1, !isEligibleForOutlining(request, newBoundary)) {
										null !== prevRow$jscomp$0 && 0 === --prevRow$jscomp$0.pendingTasks && finishSuspenseListRow(request, prevRow$jscomp$0);
										0 === request.pendingRootTasks && task.blockedPreamble && preparePreamble(request);
										break a;
									}
								} else null !== prevRow$jscomp$0 && prevRow$jscomp$0.together && tryToResolveTogetherRow(request, prevRow$jscomp$0);
							} catch (thrownValue$30) {
								newBoundary.status = 4;
								if (request.aborted) {
									contentRootSegment.status = 3;
									var error = request.fatalError;
								} else contentRootSegment.status = 4, error = thrownValue$30;
								var thrownInfo = getThrownInfo(task.componentStack);
								newBoundary.errorDigest = logRecoverableError(request, error, thrownInfo);
								untrackBoundary(request, newBoundary);
							} finally {
								task.blockedBoundary = parentBoundary, task.blockedPreamble = parentPreamble, task.hoistableState = parentHoistableState, task.blockedSegment = parentSegment, task.keyPath = prevKeyPath$jscomp$5, task.formatContext = prevContext$jscomp$1, task.row = prevRow$jscomp$0;
							}
							var suspendedFallbackTask = createRenderTask(request, null, fallback, -1, parentBoundary, boundarySegment, null === newBoundary.preamble ? null : newBoundary.preamble.fallback, newBoundary.fallbackState, fallbackAbortSet, [
								keyPath[0],
								"Suspense Fallback",
								keyPath[2]
							], getSuspenseFallbackFormatContext(request.resumableState, task.formatContext), task.context, task.treeContext, task.row, replaceSuspenseComponentStackWithSuspenseFallbackStack(task.componentStack));
							pushComponentStack(suspendedFallbackTask);
							request.pingedTasks.push(suspendedFallbackTask);
						}
					}
					return;
			}
			if ("object" === typeof type && null !== type) switch (type.$$typeof) {
				case REACT_FORWARD_REF_TYPE:
					if ("ref" in props) {
						var propsWithoutRef = {};
						for (var key in props) "ref" !== key && (propsWithoutRef[key] = props[key]);
					} else propsWithoutRef = props;
					finishFunctionComponent(request, task, keyPath, renderWithHooks(request, task, keyPath, type.render, propsWithoutRef, ref), 0 !== localIdCounter, actionStateCounter, actionStateMatchingIndex);
					return;
				case REACT_MEMO_TYPE:
					renderElement(request, task, keyPath, type.type, props, ref);
					return;
				case REACT_CONTEXT_TYPE:
					var children$jscomp$2 = props.children, prevKeyPath$jscomp$6 = task.keyPath, nextValue = props.value;
					var prevValue = type._currentValue2;
					type._currentValue2 = nextValue;
					var prevNode = currentActiveSnapshot, newNode = {
						parent: prevNode,
						depth: null === prevNode ? 0 : prevNode.depth + 1,
						context: type,
						parentValue: prevValue,
						value: nextValue
					};
					currentActiveSnapshot = newNode;
					task.context = newNode;
					task.keyPath = keyPath;
					renderNodeDestructive(request, task, children$jscomp$2, -1);
					var prevSnapshot = currentActiveSnapshot;
					if (null === prevSnapshot) throw Error(formatProdErrorMessage(403));
					prevSnapshot.context._currentValue2 = prevSnapshot.parentValue;
					task.context = currentActiveSnapshot = prevSnapshot.parent;
					task.keyPath = prevKeyPath$jscomp$6;
					return;
				case REACT_CONSUMER_TYPE:
					var render = props.children, newChildren = render(type._context._currentValue2), prevKeyPath$jscomp$7 = task.keyPath;
					task.keyPath = keyPath;
					renderNodeDestructive(request, task, newChildren, -1);
					task.keyPath = prevKeyPath$jscomp$7;
					return;
				case REACT_LAZY_TYPE:
					var init = type._init;
					var Component = init(type._payload);
					if (request.aborted) throw null;
					renderElement(request, task, keyPath, Component, props, ref);
					return;
			}
			throw Error(formatProdErrorMessage(130, null == type ? type : typeof type, ""));
		}
	}
	function resumeNode(request, task, segmentId, node, childIndex) {
		var prevReplay = task.replay, blockedBoundary = task.blockedBoundary, resumedSegment = createPendingSegment(request, 0, null, task.formatContext, !1, !1);
		resumedSegment.id = segmentId;
		resumedSegment.parentFlushed = !0;
		try {
			task.replay = null, task.blockedSegment = resumedSegment, renderNode(request, task, node, childIndex), resumedSegment.status = 1, null === blockedBoundary ? request.completedRootSegment = resumedSegment : (queueCompletedSegment(blockedBoundary, resumedSegment), blockedBoundary.parentFlushed && request.partialBoundaries.push(blockedBoundary));
		} finally {
			task.replay = prevReplay, task.blockedSegment = null;
		}
	}
	function renderNodeDestructive(request, task, node, childIndex) {
		null !== task.replay && "number" === typeof task.replay.slots ? resumeNode(request, task, task.replay.slots, node, childIndex) : (task.node = node, task.childIndex = childIndex, node = task.componentStack, pushComponentStack(task), retryNode(request, task), task.componentStack = node);
	}
	function retryNode(request, task) {
		var node = task.node, childIndex = task.childIndex;
		if (null !== node) {
			if ("object" === typeof node) {
				switch (node.$$typeof) {
					case REACT_ELEMENT_TYPE:
						var type = node.type, key = node.key, props = node.props;
						node = props.ref;
						var ref = void 0 !== node ? node : null, name = getComponentNameFromType(type), keyOrIndex = null == key || key === REACT_OPTIMISTIC_KEY ? -1 === childIndex ? 0 : childIndex : key;
						key = [
							task.keyPath,
							name,
							keyOrIndex
						];
						if (null !== task.replay) a: {
							var replay = task.replay;
							childIndex = replay.nodes;
							for (node = 0; node < childIndex.length; node++) {
								var node$jscomp$0 = childIndex[node];
								if (keyOrIndex === node$jscomp$0[1]) {
									if (4 === node$jscomp$0.length) {
										if (null !== name && name !== node$jscomp$0[0]) throw Error(formatProdErrorMessage(490, node$jscomp$0[0], name));
										var childNodes = node$jscomp$0[2], childSlots = node$jscomp$0[3], currentNode = task.node;
										task.replay = {
											nodes: childNodes,
											slots: childSlots,
											pendingTasks: 1
										};
										try {
											renderElement(request, task, key, type, props, ref);
											if (1 === task.replay.pendingTasks && 0 < task.replay.nodes.length) throw Error(formatProdErrorMessage(488));
											task.replay.pendingTasks--;
										} catch (x) {
											if ("object" === typeof x && null !== x && (x === SuspenseException || "function" === typeof x.then || "Maximum call stack size exceeded" === x.message)) throw task.node === currentNode ? task.replay = replay : childIndex.splice(node, 1), x;
											task.replay.pendingTasks--;
											key = getThrownInfo(task.componentStack);
											currentNode = request;
											props = task.blockedBoundary;
											request = request.aborted ? request.fatalError : x;
											key = logRecoverableError(currentNode, request, key);
											abortRemainingReplayNodes(currentNode, props, childNodes, childSlots, request, key);
										}
										task.replay = replay;
									} else {
										if (type !== REACT_SUSPENSE_TYPE) throw Error(formatProdErrorMessage(490, "Suspense", getComponentNameFromType(type) || "Unknown"));
										b: {
											replay = node$jscomp$0[5];
											type = node$jscomp$0[2];
											ref = node$jscomp$0[3];
											name = null === node$jscomp$0[4] ? [] : node$jscomp$0[4][2];
											node$jscomp$0 = null === node$jscomp$0[4] ? null : node$jscomp$0[4][3];
											keyOrIndex = task.keyPath;
											var prevContext = task.formatContext, prevRow = task.row, previousReplaySet = task.replay, parentBoundary = task.blockedBoundary, parentHoistableState = task.hoistableState, content = props.children;
											props = props.fallback;
											var fallbackAbortSet = /* @__PURE__ */ new Set(), resumedBoundary = createSuspenseBoundary(request, task.row, fallbackAbortSet, null, !1);
											resumedBoundary.parentFlushed = !0;
											resumedBoundary.rootSegmentID = replay;
											task.blockedBoundary = resumedBoundary;
											task.hoistableState = resumedBoundary.contentState;
											task.keyPath = key;
											task.formatContext = getSuspenseContentFormatContext(request.resumableState, prevContext);
											task.row = null;
											task.replay = {
												nodes: type,
												slots: ref,
												pendingTasks: 1
											};
											try {
												renderNode(request, task, content, -1);
												if (1 === task.replay.pendingTasks && 0 < task.replay.nodes.length) throw Error(formatProdErrorMessage(488));
												task.replay.pendingTasks--;
												if (0 === resumedBoundary.pendingTasks && 0 === resumedBoundary.status) {
													resumedBoundary.status = 1;
													request.completedBoundaries.push(resumedBoundary);
													break b;
												}
											} catch (thrownValue) {
												resumedBoundary.status = 4, childNodes = request.aborted ? request.fatalError : thrownValue, childSlots = getThrownInfo(task.componentStack), currentNode = logRecoverableError(request, childNodes, childSlots), resumedBoundary.errorDigest = currentNode, task.replay.pendingTasks--, request.clientRenderedBoundaries.push(resumedBoundary);
											} finally {
												task.blockedBoundary = parentBoundary, task.hoistableState = parentHoistableState, task.replay = previousReplaySet, task.keyPath = keyOrIndex, task.formatContext = prevContext, task.row = prevRow;
											}
											childNodes = createReplayTask(request, null, {
												nodes: name,
												slots: node$jscomp$0,
												pendingTasks: 0
											}, props, -1, parentBoundary, resumedBoundary.fallbackState, fallbackAbortSet, [
												key[0],
												"Suspense Fallback",
												key[2]
											], getSuspenseFallbackFormatContext(request.resumableState, task.formatContext), task.context, task.treeContext, task.row, replaceSuspenseComponentStackWithSuspenseFallbackStack(task.componentStack));
											pushComponentStack(childNodes);
											request.pingedTasks.push(childNodes);
										}
									}
									childIndex.splice(node, 1);
									break a;
								}
							}
						}
						else renderElement(request, task, key, type, props, ref);
						return;
					case REACT_PORTAL_TYPE: throw Error(formatProdErrorMessage(257));
					case REACT_LAZY_TYPE:
						childNodes = node._init;
						node = childNodes(node._payload);
						if (request.aborted) throw null;
						renderNodeDestructive(request, task, node, childIndex);
						return;
				}
				if (isArrayImpl(node)) {
					renderChildrenArray(request, task, node, childIndex);
					return;
				}
				if (childNodes = getIteratorFn(node)) {
					if (childNodes = childNodes.call(node)) {
						node = childNodes.next();
						if (!node.done) {
							childSlots = [];
							do
								childSlots.push(node.value), node = childNodes.next();
							while (!node.done);
							renderChildrenArray(request, task, childSlots, childIndex);
						}
						return;
					}
				}
				if ("function" === typeof node.then) return task.thenableState = null, renderNodeDestructive(request, task, unwrapThenable(node), childIndex);
				if (node.$$typeof === REACT_CONTEXT_TYPE) return renderNodeDestructive(request, task, node._currentValue2, childIndex);
				childIndex = Object.prototype.toString.call(node);
				throw Error(formatProdErrorMessage(31, "[object Object]" === childIndex ? "object with keys {" + Object.keys(node).join(", ") + "}" : childIndex));
			}
			if ("string" === typeof node) childIndex = task.blockedSegment, null !== childIndex && (childIndex.lastPushedText = pushTextInstance(childIndex.chunks, node, request.renderState, childIndex.lastPushedText));
			else if ("number" === typeof node || "bigint" === typeof node) childIndex = task.blockedSegment, null !== childIndex && (childIndex.lastPushedText = pushTextInstance(childIndex.chunks, "" + node, request.renderState, childIndex.lastPushedText));
		}
	}
	function renderChildrenArray(request, task, children, childIndex) {
		var prevKeyPath = task.keyPath;
		if (-1 !== childIndex && (task.keyPath = [
			task.keyPath,
			"Fragment",
			childIndex
		], null !== task.replay)) {
			for (var replay = task.replay, replayNodes = replay.nodes, j = 0; j < replayNodes.length; j++) {
				var node = replayNodes[j];
				if (node[1] === childIndex) {
					childIndex = node[2];
					node = node[3];
					task.replay = {
						nodes: childIndex,
						slots: node,
						pendingTasks: 1
					};
					try {
						renderChildrenArray(request, task, children, -1);
						if (1 === task.replay.pendingTasks && 0 < task.replay.nodes.length) throw Error(formatProdErrorMessage(488));
						task.replay.pendingTasks--;
					} catch (x) {
						if ("object" === typeof x && null !== x && (x === SuspenseException || "function" === typeof x.then)) throw x;
						task.replay.pendingTasks--;
						var thrownInfo = getThrownInfo(task.componentStack);
						children = request;
						var boundary = task.blockedBoundary;
						request = request.aborted ? request.fatalError : x;
						thrownInfo = logRecoverableError(children, request, thrownInfo);
						abortRemainingReplayNodes(children, boundary, childIndex, node, request, thrownInfo);
					}
					task.replay = replay;
					replayNodes.splice(j, 1);
					break;
				}
			}
			task.keyPath = prevKeyPath;
			return;
		}
		replay = task.treeContext;
		replayNodes = children.length;
		if (null !== task.replay && (j = task.replay.slots, null !== j && "object" === typeof j)) {
			for (childIndex = 0; childIndex < replayNodes; childIndex++) node = children[childIndex], task.treeContext = pushTreeContext(replay, replayNodes, childIndex), boundary = j[childIndex], "number" === typeof boundary ? (resumeNode(request, task, boundary, node, childIndex), delete j[childIndex]) : renderNode(request, task, node, childIndex);
			task.treeContext = replay;
			task.keyPath = prevKeyPath;
			return;
		}
		for (j = 0; j < replayNodes; j++) childIndex = children[j], task.treeContext = pushTreeContext(replay, replayNodes, j), renderNode(request, task, childIndex, j);
		task.treeContext = replay;
		task.keyPath = prevKeyPath;
	}
	function trackPostponedBoundary(request, trackedPostpones, boundary) {
		boundary.status = 5;
		boundary.rootSegmentID = request.nextSegmentId++;
		var tracked = boundary.tracked;
		if (null === tracked) throw Error(formatProdErrorMessage(486));
		request = tracked.contentKeyPath;
		if (null === request) throw Error(formatProdErrorMessage(486));
		tracked = tracked.fallbackNode;
		var children = [], boundaryNode = trackedPostpones.workingMap.get(request);
		if (void 0 === boundaryNode) return boundary = [
			request[1],
			request[2],
			children,
			null,
			tracked,
			boundary.rootSegmentID
		], trackedPostpones.workingMap.set(request, boundary), addToReplayParent(boundary, request[0], trackedPostpones), boundary;
		boundaryNode[4] = tracked;
		boundaryNode[5] = boundary.rootSegmentID;
		return boundaryNode;
	}
	function trackPostpone(request, trackedPostpones, task, segment) {
		segment.status = 5;
		var keyPath = task.keyPath, boundary = task.blockedBoundary;
		if (null === boundary) segment.id = request.nextSegmentId++, trackedPostpones.rootSlots = segment.id, null !== request.completedRootSegment && (request.completedRootSegment.status = 5);
		else {
			if (null !== boundary && 0 === boundary.status) {
				var boundaryNode = trackPostponedBoundary(request, trackedPostpones, boundary);
				if (null !== boundary.tracked && boundary.tracked.contentKeyPath === keyPath && -1 === task.childIndex) {
					-1 === segment.id && (segment.id = segment.parentFlushed ? boundary.rootSegmentID : request.nextSegmentId++);
					boundaryNode[3] = segment.id;
					return;
				}
			}
			-1 === segment.id && (segment.id = segment.parentFlushed && null !== boundary ? boundary.rootSegmentID : request.nextSegmentId++);
			if (-1 === task.childIndex) null === keyPath ? trackedPostpones.rootSlots = segment.id : (task = trackedPostpones.workingMap.get(keyPath), void 0 === task ? (task = [
				keyPath[1],
				keyPath[2],
				[],
				segment.id
			], addToReplayParent(task, keyPath[0], trackedPostpones)) : task[3] = segment.id);
			else {
				if (null === keyPath) {
					if (request = trackedPostpones.rootSlots, null === request) request = trackedPostpones.rootSlots = {};
					else if ("number" === typeof request) throw Error(formatProdErrorMessage(491));
				} else if (boundary = trackedPostpones.workingMap, boundaryNode = boundary.get(keyPath), void 0 === boundaryNode) request = {}, boundaryNode = [
					keyPath[1],
					keyPath[2],
					[],
					request
				], boundary.set(keyPath, boundaryNode), addToReplayParent(boundaryNode, keyPath[0], trackedPostpones);
				else if (request = boundaryNode[3], null === request) request = boundaryNode[3] = {};
				else if ("number" === typeof request) throw Error(formatProdErrorMessage(491));
				request[task.childIndex] = segment.id;
			}
		}
	}
	function untrackBoundary(request, boundary) {
		request = request.trackedPostpones;
		null !== request && (boundary = boundary.tracked, null !== boundary && (boundary = boundary.contentKeyPath, null !== boundary && (request = request.workingMap.get(boundary), void 0 !== request && (request.length = 4, request[2] = [], request[3] = null))));
	}
	function spawnNewSuspendedReplayTask(request, task, thenableState) {
		return createReplayTask(request, thenableState, task.replay, task.node, task.childIndex, task.blockedBoundary, task.hoistableState, task.abortSet, task.keyPath, task.formatContext, task.context, task.treeContext, task.row, task.componentStack);
	}
	function spawnNewSuspendedRenderTask(request, task, thenableState) {
		var segment = task.blockedSegment, newSegment = createPendingSegment(request, segment.chunks.length, null, task.formatContext, segment.lastPushedText, !0);
		segment.children.push(newSegment);
		segment.lastPushedText = !1;
		return createRenderTask(request, thenableState, task.node, task.childIndex, task.blockedBoundary, newSegment, task.blockedPreamble, task.hoistableState, task.abortSet, task.keyPath, task.formatContext, task.context, task.treeContext, task.row, task.componentStack);
	}
	function renderNode(request, task, node, childIndex) {
		var previousFormatContext = task.formatContext, previousContext = task.context, previousKeyPath = task.keyPath, previousTreeContext = task.treeContext, previousComponentStack = task.componentStack, segment = task.blockedSegment;
		if (null === segment) {
			segment = task.replay;
			try {
				return renderNodeDestructive(request, task, node, childIndex);
			} catch (thrownValue) {
				if (resetHooksState(), node = thrownValue === SuspenseException ? getSuspendedThenable() : thrownValue, !request.aborted && "object" === typeof node && null !== node) {
					if ("function" === typeof node.then) {
						childIndex = thrownValue === SuspenseException ? getThenableStateAfterSuspending() : null;
						request = spawnNewSuspendedReplayTask(request, task, childIndex).ping;
						node.then(request.resolve, request.reject);
						task.formatContext = previousFormatContext;
						task.context = previousContext;
						task.keyPath = previousKeyPath;
						task.treeContext = previousTreeContext;
						task.componentStack = previousComponentStack;
						task.replay = segment;
						switchContext(previousContext);
						return;
					}
					if ("Maximum call stack size exceeded" === node.message) {
						node = thrownValue === SuspenseException ? getThenableStateAfterSuspending() : null;
						node = spawnNewSuspendedReplayTask(request, task, node);
						request.pingedTasks.push(node);
						task.formatContext = previousFormatContext;
						task.context = previousContext;
						task.keyPath = previousKeyPath;
						task.treeContext = previousTreeContext;
						task.componentStack = previousComponentStack;
						task.replay = segment;
						switchContext(previousContext);
						return;
					}
				}
			}
		} else {
			var childrenLength = segment.children.length, chunkLength = segment.chunks.length;
			try {
				return renderNodeDestructive(request, task, node, childIndex);
			} catch (thrownValue$63) {
				if (resetHooksState(), segment.children.length = childrenLength, segment.chunks.length = chunkLength, node = thrownValue$63 === SuspenseException ? getSuspendedThenable() : thrownValue$63, !request.aborted && "object" === typeof node && null !== node) {
					if ("function" === typeof node.then) {
						segment = node;
						node = thrownValue$63 === SuspenseException ? getThenableStateAfterSuspending() : null;
						request = spawnNewSuspendedRenderTask(request, task, node).ping;
						segment.then(request.resolve, request.reject);
						task.formatContext = previousFormatContext;
						task.context = previousContext;
						task.keyPath = previousKeyPath;
						task.treeContext = previousTreeContext;
						task.componentStack = previousComponentStack;
						switchContext(previousContext);
						return;
					}
					if ("Maximum call stack size exceeded" === node.message) {
						segment = thrownValue$63 === SuspenseException ? getThenableStateAfterSuspending() : null;
						segment = spawnNewSuspendedRenderTask(request, task, segment);
						request.pingedTasks.push(segment);
						task.formatContext = previousFormatContext;
						task.context = previousContext;
						task.keyPath = previousKeyPath;
						task.treeContext = previousTreeContext;
						task.componentStack = previousComponentStack;
						switchContext(previousContext);
						return;
					}
				}
			}
		}
		task.formatContext = previousFormatContext;
		task.context = previousContext;
		task.keyPath = previousKeyPath;
		task.treeContext = previousTreeContext;
		switchContext(previousContext);
		throw node;
	}
	function abortTaskSoft(task) {
		var boundary = task.blockedBoundary, segment = task.blockedSegment;
		null !== segment && (segment.status = 3, finishedTask(this, boundary, task.row, segment));
	}
	function abortRemainingReplayNodes(request$jscomp$0, boundary, nodes, slots, error, errorDigest$jscomp$0) {
		for (var i = 0; i < nodes.length; i++) {
			var node = nodes[i];
			if (4 === node.length) abortRemainingReplayNodes(request$jscomp$0, boundary, node[2], node[3], error, errorDigest$jscomp$0);
			else {
				node = node[5];
				var request = request$jscomp$0, errorDigest = errorDigest$jscomp$0, resumedBoundary = createSuspenseBoundary(request, null, /* @__PURE__ */ new Set(), null, !1);
				resumedBoundary.parentFlushed = !0;
				resumedBoundary.rootSegmentID = node;
				resumedBoundary.status = 4;
				resumedBoundary.errorDigest = errorDigest;
				resumedBoundary.parentFlushed && request.clientRenderedBoundaries.push(resumedBoundary);
			}
		}
		nodes.length = 0;
		if (null !== slots) {
			if (null === boundary) throw Error(formatProdErrorMessage(487));
			4 !== boundary.status && (boundary.status = 4, boundary.errorDigest = errorDigest$jscomp$0, boundary.parentFlushed && request$jscomp$0.clientRenderedBoundaries.push(boundary));
			if ("object" === typeof slots) for (var index in slots) delete slots[index];
		}
	}
	function abortTask(task, request) {
		if (task !== request.currentTask) {
			var boundary = task.blockedBoundary;
			task = task.blockedSegment;
			null !== task && (task.status = 3);
			null !== boundary && boundary.fallbackAbortableTasks.forEach(function(fallbackTask) {
				return abortTask(fallbackTask, request);
			});
		}
	}
	function finishAbortedTask(task, request, error) {
		if (task !== request.currentTask) {
			var boundary = task.blockedBoundary, segment = task.blockedSegment;
			if (null === segment || 3 === segment.status) {
				var errorInfo = getThrownInfo(task.componentStack), isRecoverableReason = isRecoverableError(error);
				if (null === boundary) {
					boundary = task.replay;
					if (null === boundary) {
						isRecoverableReason || null === request.trackedPostpones || null === segment ? isRecoverableReason ? (task = cloneRecoverableErrorAsFatal(error), logRecoverableError(request, task, errorInfo), 12 !== request.status && 13 !== request.status && fatalError(request, task)) : (logRecoverableError(request, error, errorInfo), 12 !== request.status && 13 !== request.status && fatalError(request, error)) : (boundary = request.trackedPostpones, logRecoverableError(request, error, errorInfo), trackPostpone(request, boundary, task, segment), finishedTask(request, null, task.row, segment));
						return;
					}
					12 !== request.status && 13 !== request.status && (boundary.pendingTasks--, 0 === boundary.pendingTasks && 0 < boundary.nodes.length && (errorInfo = logRecoverableError(request, error, errorInfo), abortRemainingReplayNodes(request, null, boundary.nodes, boundary.slots, error, errorInfo)), request.pendingRootTasks--, 0 === request.pendingRootTasks && completeShell(request));
				} else {
					var trackedPostpones$64 = request.trackedPostpones;
					if (4 !== boundary.status) {
						if (!isRecoverableReason && null !== trackedPostpones$64 && null !== segment) return logRecoverableError(request, error, errorInfo), trackPostpone(request, trackedPostpones$64, task, segment), boundary.fallbackAbortableTasks.forEach(function(fallbackTask) {
							return finishAbortedTask(fallbackTask, request, error);
						}), boundary.fallbackAbortableTasks.clear(), finishedTask(request, boundary, task.row, segment);
						boundary.status = 4;
						errorInfo = logRecoverableError(request, error, errorInfo);
						boundary.errorDigest = errorInfo;
						untrackBoundary(request, boundary);
						boundary.parentFlushed && request.clientRenderedBoundaries.push(boundary);
					}
					boundary.pendingTasks--;
					errorInfo = boundary.row;
					null !== errorInfo && 0 === --errorInfo.pendingTasks && finishSuspenseListRow(request, errorInfo);
					boundary.fallbackAbortableTasks.forEach(function(fallbackTask) {
						return finishAbortedTask(fallbackTask, request, error);
					});
					boundary.fallbackAbortableTasks.clear();
				}
				task = task.row;
				null !== task && 0 === --task.pendingTasks && finishSuspenseListRow(request, task);
				request.allPendingTasks--;
				0 === request.allPendingTasks && completeAll(request);
			}
		}
	}
	function safelyEmitEarlyPreloads(request, shellComplete) {
		try {
			var renderState = request.renderState, onHeaders = renderState.onHeaders;
			if (onHeaders) {
				var headers = renderState.headers;
				if (headers) {
					renderState.headers = null;
					var linkHeader = headers.preconnects;
					headers.fontPreloads && (linkHeader && (linkHeader += ", "), linkHeader += headers.fontPreloads);
					headers.highImagePreloads && (linkHeader && (linkHeader += ", "), linkHeader += headers.highImagePreloads);
					if (!shellComplete) {
						var queueIter = renderState.styles.values(), queueStep = queueIter.next();
						b: for (; 0 < headers.remainingCapacity && !queueStep.done; queueStep = queueIter.next()) for (var sheetIter = queueStep.value.sheets.values(), sheetStep = sheetIter.next(); 0 < headers.remainingCapacity && !sheetStep.done; sheetStep = sheetIter.next()) {
							var sheet = sheetStep.value, props = sheet.props, key = props.href, props$jscomp$0 = sheet.props, header = getPreloadAsHeader(props$jscomp$0.href, "style", {
								crossOrigin: props$jscomp$0.crossOrigin,
								integrity: props$jscomp$0.integrity,
								nonce: props$jscomp$0.nonce,
								type: props$jscomp$0.type,
								fetchPriority: props$jscomp$0.fetchPriority,
								referrerPolicy: props$jscomp$0.referrerPolicy,
								media: props$jscomp$0.media
							});
							if (0 <= (headers.remainingCapacity -= header.length + 2)) renderState.resets.style[key] = PRELOAD_NO_CREDS, linkHeader && (linkHeader += ", "), linkHeader += header, renderState.resets.style[key] = "string" === typeof props.crossOrigin || "string" === typeof props.integrity ? [props.crossOrigin, props.integrity] : PRELOAD_NO_CREDS;
							else break b;
						}
					}
					linkHeader ? onHeaders({ Link: linkHeader }) : onHeaders({});
				}
			}
		} catch (error) {
			logRecoverableError(request, error, {});
		}
	}
	function completeShell(request) {
		null === request.trackedPostpones && safelyEmitEarlyPreloads(request, !0);
		null === request.trackedPostpones && preparePreamble(request);
		request = request.onShellReady;
		request();
	}
	function completeAll(request) {
		safelyEmitEarlyPreloads(request, null === request.trackedPostpones ? !0 : null === request.completedRootSegment || 5 !== request.completedRootSegment.status);
		preparePreamble(request);
		request = request.onAllReady;
		request();
	}
	function queueCompletedSegment(boundary, segment) {
		if (0 === segment.chunks.length && 1 === segment.children.length && null === segment.children[0].boundary && -1 === segment.children[0].id) {
			var childSegment = segment.children[0];
			childSegment.id = segment.id;
			childSegment.parentFlushed = !0;
			1 !== childSegment.status && 3 !== childSegment.status && 4 !== childSegment.status || queueCompletedSegment(boundary, childSegment);
		} else boundary.completedSegments.push(segment);
	}
	function finishedTask(request, boundary, row, segment) {
		null !== row && (0 === --row.pendingTasks ? finishSuspenseListRow(request, row) : row.together && tryToResolveTogetherRow(request, row));
		request.allPendingTasks--;
		if (null === boundary) {
			if (null !== segment && segment.parentFlushed) {
				if (null !== request.completedRootSegment) throw Error(formatProdErrorMessage(389));
				request.completedRootSegment = segment;
			}
			request.pendingRootTasks--;
			0 === request.pendingRootTasks && completeShell(request);
		} else if (boundary.pendingTasks--, 4 !== boundary.status) if (0 === boundary.pendingTasks) {
			if (0 === boundary.status && (boundary.status = 1), null !== segment && segment.parentFlushed && (1 === segment.status || 3 === segment.status) && queueCompletedSegment(boundary, segment), boundary.parentFlushed && request.completedBoundaries.push(boundary), 1 === boundary.status) row = boundary.row, null !== row && hoistHoistables(row.hoistables, boundary.contentState), isEligibleForOutlining(request, boundary) || (request.allPendingTasks++, boundary.fallbackAbortableTasks.forEach(abortTaskSoft, request), boundary.fallbackAbortableTasks.clear(), null !== row && 0 === --row.pendingTasks && finishSuspenseListRow(request, row), request.allPendingTasks--), 0 === request.pendingRootTasks && null === request.trackedPostpones && null !== boundary.preamble && preparePreamble(request);
			else if (5 === boundary.status && (boundary = boundary.row, null !== boundary)) {
				if (null !== request.trackedPostpones) {
					row = request.trackedPostpones;
					var postponedRow = boundary.next;
					if (null !== postponedRow && (segment = postponedRow.boundaries, null !== segment)) for (postponedRow.boundaries = null, postponedRow = 0; postponedRow < segment.length; postponedRow++) {
						var postponedBoundary = segment[postponedRow];
						trackPostponedBoundary(request, row, postponedBoundary);
						finishedTask(request, postponedBoundary, null, null);
					}
				}
				request.allPendingTasks++;
				0 === --boundary.pendingTasks && finishSuspenseListRow(request, boundary);
				request.allPendingTasks--;
			}
		} else null === segment || !segment.parentFlushed || 1 !== segment.status && 3 !== segment.status || (queueCompletedSegment(boundary, segment), 1 === boundary.completedSegments.length && boundary.parentFlushed && request.partialBoundaries.push(boundary)), boundary = boundary.row, null !== boundary && boundary.together && tryToResolveTogetherRow(request, boundary);
		0 === request.allPendingTasks && completeAll(request);
	}
	function performWork(request$jscomp$1) {
		if (!(request$jscomp$1.aborted || 11 < request$jscomp$1.status)) {
			var prevContext = currentActiveSnapshot, prevDispatcher = ReactSharedInternals.H;
			ReactSharedInternals.H = HooksDispatcher;
			var prevAsyncDispatcher = ReactSharedInternals.A;
			ReactSharedInternals.A = DefaultAsyncDispatcher;
			var prevRequest = currentRequest;
			currentRequest = request$jscomp$1;
			var prevResumableState = currentResumableState;
			currentResumableState = request$jscomp$1.resumableState;
			try {
				var pingedTasks = request$jscomp$1.pingedTasks, i = 0;
				for (; i < pingedTasks.length; i++) {
					var task = pingedTasks[i], request = request$jscomp$1, segment = task.blockedSegment;
					if (null === segment) {
						a: if (0 !== task.replay.pendingTasks) {
							var prevTask = request.currentTask;
							request.currentTask = task;
							switchContext(task.context);
							var startNode = task.node;
							try {
								"number" === typeof task.replay.slots ? resumeNode(request, task, task.replay.slots, task.node, task.childIndex) : retryNode(request, task);
								if (1 === task.replay.pendingTasks && 0 < task.replay.nodes.length) throw Error(formatProdErrorMessage(488));
								task.replay.pendingTasks--;
								task.abortSet.delete(task);
								finishedTask(request, task.blockedBoundary, task.row, null);
							} catch (thrownValue) {
								resetHooksState();
								var x = thrownValue === SuspenseException ? getSuspendedThenable() : thrownValue;
								if (request.aborted) {
									thrownValue === SuspenseException && (task.thenableState = getThenableStateAfterSuspending());
									request.currentTask = prevTask;
									var request$jscomp$0 = request;
									abortTask(task, request$jscomp$0);
									task.abortSet.delete(task);
									finishAbortedTask(task, request$jscomp$0, request$jscomp$0.fatalError);
								} else {
									if ("object" === typeof x && null !== x) {
										if ("function" === typeof x.then) {
											var ping = task.ping;
											x.then(ping.resolve, ping.reject);
											task.thenableState = thrownValue === SuspenseException ? getThenableStateAfterSuspending() : null;
											break a;
										}
										if ("Maximum call stack size exceeded" === x.message && task.node !== startNode) {
											task.thenableState = null;
											request.pingedTasks.push(task);
											break a;
										}
									}
									task.replay.pendingTasks--;
									task.abortSet.delete(task);
									var errorInfo = getThrownInfo(task.componentStack);
									request$jscomp$0 = request;
									var boundary = task.blockedBoundary, error$jscomp$0 = request.aborted ? request.fatalError : x, replayNodes = task.replay.nodes, resumeSlots = task.replay.slots, errorDigest = logRecoverableError(request$jscomp$0, error$jscomp$0, errorInfo);
									abortRemainingReplayNodes(request$jscomp$0, boundary, replayNodes, resumeSlots, error$jscomp$0, errorDigest);
									request.pendingRootTasks--;
									0 === request.pendingRootTasks && completeShell(request);
									request.allPendingTasks--;
									0 === request.allPendingTasks && completeAll(request);
								}
							} finally {
								request.currentTask = prevTask;
							}
						}
					} else a: if (request$jscomp$0 = segment, 0 === request$jscomp$0.status) {
						var prevTask$jscomp$0 = request.currentTask;
						request.currentTask = task;
						switchContext(task.context);
						var childrenLength = request$jscomp$0.children.length, chunkLength = request$jscomp$0.chunks.length, startNode$jscomp$0 = task.node;
						try {
							retryNode(request, task), pushSegmentFinale(request$jscomp$0.chunks, request.renderState, request$jscomp$0.lastPushedText, request$jscomp$0.textEmbedded), task.abortSet.delete(task), request$jscomp$0.status = 1, finishedTask(request, task.blockedBoundary, task.row, request$jscomp$0);
						} catch (thrownValue) {
							resetHooksState();
							request$jscomp$0.children.length = childrenLength;
							request$jscomp$0.chunks.length = chunkLength;
							var x$jscomp$0 = thrownValue === SuspenseException ? getSuspendedThenable() : thrownValue;
							if (request.aborted) thrownValue === SuspenseException && (task.thenableState = getThenableStateAfterSuspending()), request.currentTask = prevTask$jscomp$0, request$jscomp$0 = request, abortTask(task, request$jscomp$0), task.abortSet.delete(task), finishAbortedTask(task, request$jscomp$0, request$jscomp$0.fatalError);
							else {
								if ("object" === typeof x$jscomp$0 && null !== x$jscomp$0) {
									if ("function" === typeof x$jscomp$0.then) {
										request$jscomp$0.status = 0;
										task.thenableState = thrownValue === SuspenseException ? getThenableStateAfterSuspending() : null;
										var ping$jscomp$0 = task.ping;
										x$jscomp$0.then(ping$jscomp$0.resolve, ping$jscomp$0.reject);
										break a;
									}
									if ("Maximum call stack size exceeded" === x$jscomp$0.message && task.node !== startNode$jscomp$0) {
										request$jscomp$0.status = 0;
										task.thenableState = null;
										request.pingedTasks.push(task);
										break a;
									}
								}
								var errorInfo$jscomp$0 = getThrownInfo(task.componentStack);
								task.abortSet.delete(task);
								request$jscomp$0.status = 4;
								var boundary$jscomp$0 = task.blockedBoundary, row = task.row;
								null !== row && 0 === --row.pendingTasks && finishSuspenseListRow(request, row);
								request.allPendingTasks--;
								if (null === boundary$jscomp$0) if (isRecoverableError(x$jscomp$0)) {
									var fatalRecoverableError = cloneRecoverableErrorAsFatal(x$jscomp$0);
									logRecoverableError(request, fatalRecoverableError, errorInfo$jscomp$0);
									fatalError(request, fatalRecoverableError);
								} else logRecoverableError(request, x$jscomp$0, errorInfo$jscomp$0), fatalError(request, x$jscomp$0);
								else {
									var errorDigest$jscomp$0 = logRecoverableError(request, x$jscomp$0, errorInfo$jscomp$0);
									boundary$jscomp$0.pendingTasks--;
									if (4 !== boundary$jscomp$0.status) {
										boundary$jscomp$0.status = 4;
										boundary$jscomp$0.errorDigest = errorDigest$jscomp$0;
										untrackBoundary(request, boundary$jscomp$0);
										var boundaryRow = boundary$jscomp$0.row;
										null !== boundaryRow && (request.allPendingTasks++, 0 === --boundaryRow.pendingTasks && finishSuspenseListRow(request, boundaryRow), request.allPendingTasks--);
										boundary$jscomp$0.parentFlushed && request.clientRenderedBoundaries.push(boundary$jscomp$0);
										0 === request.pendingRootTasks && null === request.trackedPostpones && null !== boundary$jscomp$0.preamble && preparePreamble(request);
									}
									0 === request.allPendingTasks && completeAll(request);
								}
							}
						} finally {
							request.currentTask = prevTask$jscomp$0;
						}
					}
				}
				pingedTasks.splice(0, i);
				null !== request$jscomp$1.destination && flushCompletedQueues(request$jscomp$1, request$jscomp$1.destination);
			} catch (error) {
				logRecoverableError(request$jscomp$1, error, {}), fatalError(request$jscomp$1, error);
			} finally {
				currentResumableState = prevResumableState, ReactSharedInternals.H = prevDispatcher, ReactSharedInternals.A = prevAsyncDispatcher, prevDispatcher === HooksDispatcher && switchContext(prevContext), currentRequest = prevRequest;
			}
		}
	}
	function preparePreambleFromSubtree(request, segment, collectedPreambleSegments) {
		segment.preambleChildren.length && collectedPreambleSegments.push(segment.preambleChildren);
		for (var pendingPreambles = !1, i = 0; i < segment.children.length; i++) pendingPreambles = preparePreambleFromSegment(request, segment.children[i], collectedPreambleSegments) || pendingPreambles;
		return pendingPreambles;
	}
	function preparePreambleFromSegment(request, segment, collectedPreambleSegments) {
		var boundary = segment.boundary;
		if (null === boundary) return preparePreambleFromSubtree(request, segment, collectedPreambleSegments);
		var preamble = boundary.preamble;
		if (null === preamble) return !1;
		switch (boundary.status) {
			case 1:
				hoistPreambleState(request.renderState, preamble.content);
				request.byteSize += boundary.byteSize;
				segment = boundary.completedSegments[0];
				if (!segment) throw Error(formatProdErrorMessage(391));
				return preparePreambleFromSubtree(request, segment, collectedPreambleSegments);
			case 5: if (null !== request.trackedPostpones) return !0;
			case 4: if (1 === segment.status) return hoistPreambleState(request.renderState, preamble.fallback), preparePreambleFromSubtree(request, segment, collectedPreambleSegments);
			default: return !0;
		}
	}
	function preparePreamble(request) {
		if (request.completedRootSegment && null === request.completedPreambleSegments) {
			var collectedPreambleSegments = [], originalRequestByteSize = request.byteSize, hasPendingPreambles = preparePreambleFromSegment(request, request.completedRootSegment, collectedPreambleSegments), preamble = request.renderState.preamble;
			!1 === hasPendingPreambles || preamble.headChunks && preamble.bodyChunks ? request.completedPreambleSegments = collectedPreambleSegments : request.byteSize = originalRequestByteSize;
		}
	}
	function flushSubtree(request, destination, segment, hoistableState) {
		segment.parentFlushed = !0;
		switch (segment.status) {
			case 0: segment.id = request.nextSegmentId++;
			case 5: return hoistableState = segment.id, segment.lastPushedText = !1, segment.textEmbedded = !1, request = request.renderState, destination.push("<template id=\""), destination.push(request.placeholderPrefix), request = hoistableState.toString(16), destination.push(request), destination.push("\"></template>");
			case 1:
				segment.status = 2;
				var r = !0, chunks = segment.chunks, chunkIdx = 0;
				segment = segment.children;
				for (var childIdx = 0; childIdx < segment.length; childIdx++) {
					for (r = segment[childIdx]; chunkIdx < r.index; chunkIdx++) destination.push(chunks[chunkIdx]);
					r = flushSegment(request, destination, r, hoistableState);
				}
				for (; chunkIdx < chunks.length - 1; chunkIdx++) destination.push(chunks[chunkIdx]);
				chunkIdx < chunks.length && (r = destination.push(chunks[chunkIdx]));
				return r;
			case 3: return !0;
			default: throw Error(formatProdErrorMessage(390));
		}
	}
	var flushedByteSize = 0;
	function flushSegment(request, destination, segment, hoistableState) {
		var boundary = segment.boundary;
		if (null === boundary) return flushSubtree(request, destination, segment, hoistableState);
		segment.boundary = null;
		boundary.parentFlushed = !0;
		if (4 === boundary.status) {
			var row = boundary.row;
			null !== row && 0 === --row.pendingTasks && finishSuspenseListRow(request, row);
			request.renderState.generateStaticMarkup || (boundary = boundary.errorDigest, destination.push("<!--$!-->"), destination.push("<template"), null != boundary && (destination.push(" data-dgst=\""), boundary = escapeTextForBrowser(boundary), destination.push(boundary), destination.push("\"")), destination.push("></template>"));
			flushSubtree(request, destination, segment, hoistableState);
			request = request.renderState.generateStaticMarkup ? !0 : destination.push("<!--/$-->");
			return request;
		}
		if (1 !== boundary.status) return 0 === boundary.status && (boundary.rootSegmentID = request.nextSegmentId++), 0 < boundary.completedSegments.length && request.partialBoundaries.push(boundary), writeStartPendingSuspenseBoundary(destination, request.renderState, boundary.rootSegmentID), hoistableState && hoistHoistables(hoistableState, boundary.fallbackState), flushSubtree(request, destination, segment, hoistableState), destination.push("<!--/$-->");
		if (!flushingPartialBoundaries && isEligibleForOutlining(request, boundary) && (flushedByteSize + boundary.byteSize > request.progressiveChunkSize || boundary.defer)) return boundary.rootSegmentID = request.nextSegmentId++, request.completedBoundaries.push(boundary), writeStartPendingSuspenseBoundary(destination, request.renderState, boundary.rootSegmentID), flushSubtree(request, destination, segment, hoistableState), destination.push("<!--/$-->");
		flushedByteSize += boundary.byteSize;
		hoistableState && hoistHoistables(hoistableState, boundary.contentState);
		segment = boundary.row;
		null !== segment && isEligibleForOutlining(request, boundary) && 0 === --segment.pendingTasks && finishSuspenseListRow(request, segment);
		request.renderState.generateStaticMarkup || destination.push("<!--$-->");
		segment = boundary.completedSegments;
		if (1 !== segment.length) throw Error(formatProdErrorMessage(391));
		flushSegment(request, destination, segment[0], hoistableState);
		request = request.renderState.generateStaticMarkup ? !0 : destination.push("<!--/$-->");
		return request;
	}
	function flushSegmentContainer(request, destination, segment, hoistableState) {
		writeStartSegment(destination, request.renderState, segment.parentFormatContext, segment.id);
		flushSegment(request, destination, segment, hoistableState);
		return writeEndSegment(destination, segment.parentFormatContext);
	}
	function flushCompletedBoundary(request, destination, boundary) {
		flushedByteSize = boundary.byteSize;
		for (var completedSegments = boundary.completedSegments, i = 0; i < completedSegments.length; i++) flushPartiallyCompletedSegment(request, destination, boundary, completedSegments[i]);
		completedSegments.length = 0;
		completedSegments = boundary.row;
		null !== completedSegments && isEligibleForOutlining(request, boundary) && 0 === --completedSegments.pendingTasks && finishSuspenseListRow(request, completedSegments);
		writeHoistablesForBoundary(destination, boundary.contentState, request.renderState);
		completedSegments = request.resumableState;
		request = request.renderState;
		i = boundary.rootSegmentID;
		boundary = boundary.contentState;
		var requiresStyleInsertion = request.stylesToHoist, requiresViewTransitions = 0 !== (completedSegments.instructions & 128);
		request.stylesToHoist = !1;
		destination.push(request.startInlineScript);
		destination.push(">");
		requiresStyleInsertion ? (0 === (completedSegments.instructions & 4) && (completedSegments.instructions |= 4, destination.push("$RX=function(b,c,d,e,f){var a=document.getElementById(b);a&&(b=a.previousSibling,b.data=\"$!\",a=a.dataset,null!=c&&(a.dgst=c),d&&(a.msg=d),e&&(a.stck=e),f&&(a.cstck=f),b._reactRetry&&b._reactRetry())};")), 0 === (completedSegments.instructions & 2) && (completedSegments.instructions |= 2, destination.push("$RB=[];$RV=function(a){$RT=performance.now();for(var b=0;b<a.length;b+=2){var c=a[b],e=a[b+1];null!==e.parentNode&&e.parentNode.removeChild(e);var f=c.parentNode;if(f){var g=c.previousSibling,h=0;do{if(c&&8===c.nodeType){var d=c.data;if(\"/$\"===d||\"/&\"===d)if(0===h)break;else h--;else\"$\"!==d&&\"$?\"!==d&&\"$~\"!==d&&\"$!\"!==d&&\"&\"!==d||h++}d=c.nextSibling;f.removeChild(c);c=d}while(c);for(;e.firstChild;)f.insertBefore(e.firstChild,c);g.data=\"$\";g._reactRetry&&requestAnimationFrame(g._reactRetry)}}a.length=0};\n$RC=function(a,b){if(b=document.getElementById(b))(a=document.getElementById(a))?(a.previousSibling.data=\"$~\",$RB.push(a,b),2===$RB.length&&(\"number\"!==typeof $RT?requestAnimationFrame($RV.bind(null,$RB)):(a=performance.now(),setTimeout($RV.bind(null,$RB),2300>a&&2E3<a?2300-a:$RT+300-a)))):b.parentNode.removeChild(b)};")), requiresViewTransitions && 0 === (completedSegments.instructions & 256) && (completedSegments.instructions |= 256, destination.push("$RV=function(B,g){function h(a,c){var e=a.getAttribute(c);e&&(c=a.style,l.push(a,c.viewTransitionName,c.viewTransitionClass),\"auto\"!==e&&(c.viewTransitionClass=e),(a=a.getAttribute(\"vt-name\"))||(a=\"_T_\"+N++ +\"_\"),a=CSS.escape(a)!==a?\"r-\"+btoa(a).replace(/=/g,\"\"):a,c.viewTransitionName=a,C=!0)}var C=!1,N=0,l=[];try{var f=document.__reactViewTransition;if(f){f.finished.finally($RV.bind(null,g));return}var m=new Map;for(f=1;f<g.length;f+=2)for(var k=g[f].querySelectorAll(\"[vt-share]\"),d=0;d<k.length;d++){var b=k[d];m.set(b.getAttribute(\"vt-name\"),b)}var u=[];for(k=0;k<g.length;k+=2){var D=g[k],x=D.parentNode;if(x){var v=x.getBoundingClientRect();if(v.left||v.top||v.width||v.height){b=D;for(f=0;b;){if(8===b.nodeType){var t=b.data;if(\"/$\"===t)if(0===f)break;else f--;else\"$\"!==t&&\"$?\"!==t&&\"$~\"!==t&&\"$!\"!==t||f++}else if(1===b.nodeType){d=b;var E=d.getAttribute(\"vt-name\"),y=m.get(E);h(d,y?\"vt-share\":\"vt-exit\");y&&(h(y,\"vt-share\"),m.set(E,null));for(var F=d.querySelectorAll(\"[vt-share]\"),\nz=0;z<F.length;z++){var G=F[z],H=G.getAttribute(\"vt-name\"),I=m.get(H);I&&(h(G,\"vt-share\"),h(I,\"vt-share\"),m.set(H,null))}var J=d.querySelectorAll(\"[vt-parent-exit]\");for(d=0;d<J.length;d++)h(J[d],\"vt-parent-exit\")}b=b.nextSibling}for(var K=g[k+1],n=K.firstElementChild;n;){null!==m.get(n.getAttribute(\"vt-name\"))&&h(n,\"vt-enter\");var L=n.querySelectorAll(\"[vt-parent-enter]\");for(b=0;b<L.length;b++)h(L[b],\"vt-parent-enter\");n=n.nextElementSibling}b=x;do for(var p=b.firstElementChild;p;){var M=p.getAttribute(\"vt-update\");\nM&&\"none\"!==M&&!l.includes(p)&&h(p,\"vt-update\");p=p.nextElementSibling}while((b=b.parentNode)&&1===b.nodeType&&\"none\"!==b.getAttribute(\"vt-update\"));u.push.apply(u,K.querySelectorAll('img[src]:not([loading=\"lazy\"])'))}}}if(C){var A=document.__reactViewTransition=document.startViewTransition({update:function(){B(g);for(var a=[document.documentElement.clientHeight,document.fonts.ready],c={},e=0;e<u.length;c={g:c.g},e++)if(c.g=u[e],!c.g.complete){var q=c.g.getBoundingClientRect();0<q.bottom&&0<q.right&&\nq.top<window.innerHeight&&q.left<window.innerWidth&&(q=new Promise(function(w){return function(r){w.g.addEventListener(\"load\",r);w.g.addEventListener(\"error\",r)}}(c)),a.push(q))}return Promise.race([Promise.all(a),new Promise(function(w){var r=performance.now();setTimeout(w,2300>r&&2E3<r?2300-r:500)})])},types:[]});A.ready.finally(function(){for(var a=l.length-3;0<=a;a-=3){var c=l[a],e=c.style;e.viewTransitionName=l[a+1];e.viewTransitionClass=l[a+1];\"\"===c.getAttribute(\"style\")&&c.removeAttribute(\"style\")}});\nA.finished.finally(function(){document.__reactViewTransition===A&&(document.__reactViewTransition=null)});$RB=[];return}}catch(a){}B(g)}.bind(null,$RV);")), 0 === (completedSegments.instructions & 8) ? (completedSegments.instructions |= 8, destination.push("$RM=new Map;$RR=function(n,w,p){function u(q){this._p=null;q()}for(var r=new Map,t=document,h,b,e=t.querySelectorAll(\"link[data-precedence],style[data-precedence]\"),v=[],k=0;b=e[k++];)\"not all\"===b.getAttribute(\"media\")?v.push(b):(\"LINK\"===b.tagName&&$RM.set(b.getAttribute(\"href\"),b),r.set(b.dataset.precedence,h=b));e=0;b=[];var l,a;for(k=!0;;){if(k){var f=p[e++];if(!f){k=!1;e=0;continue}var c=!1,m=0;var d=f[m++];if(a=$RM.get(d)){var g=a._p;c=!0}else{a=t.createElement(\"link\");a.href=d;a.rel=\n\"stylesheet\";for(a.dataset.precedence=l=f[m++];g=f[m++];)a.setAttribute(g,f[m++]);g=a._p=new Promise(function(q,x){a.onload=u.bind(a,q);a.onerror=u.bind(a,x)});$RM.set(d,a)}d=a.getAttribute(\"media\");!g||d&&!matchMedia(d).matches||b.push(g);if(c)continue}else{a=v[e++];if(!a)break;l=a.getAttribute(\"data-precedence\");a.removeAttribute(\"media\")}c=r.get(l)||h;c===h&&(h=a);r.set(l,a);c?c.parentNode.insertBefore(a,c.nextSibling):(c=t.head,c.insertBefore(a,c.firstChild))}if(p=document.getElementById(n))p.previousSibling.data=\n\"$~\";Promise.all(b).then($RC.bind(null,n,w),$RX.bind(null,n,\"CSS failed to load\"))};$RR(\"")) : destination.push("$RR(\"")) : (0 === (completedSegments.instructions & 2) && (completedSegments.instructions |= 2, destination.push("$RB=[];$RV=function(a){$RT=performance.now();for(var b=0;b<a.length;b+=2){var c=a[b],e=a[b+1];null!==e.parentNode&&e.parentNode.removeChild(e);var f=c.parentNode;if(f){var g=c.previousSibling,h=0;do{if(c&&8===c.nodeType){var d=c.data;if(\"/$\"===d||\"/&\"===d)if(0===h)break;else h--;else\"$\"!==d&&\"$?\"!==d&&\"$~\"!==d&&\"$!\"!==d&&\"&\"!==d||h++}d=c.nextSibling;f.removeChild(c);c=d}while(c);for(;e.firstChild;)f.insertBefore(e.firstChild,c);g.data=\"$\";g._reactRetry&&requestAnimationFrame(g._reactRetry)}}a.length=0};\n$RC=function(a,b){if(b=document.getElementById(b))(a=document.getElementById(a))?(a.previousSibling.data=\"$~\",$RB.push(a,b),2===$RB.length&&(\"number\"!==typeof $RT?requestAnimationFrame($RV.bind(null,$RB)):(a=performance.now(),setTimeout($RV.bind(null,$RB),2300>a&&2E3<a?2300-a:$RT+300-a)))):b.parentNode.removeChild(b)};")), requiresViewTransitions && 0 === (completedSegments.instructions & 256) && (completedSegments.instructions |= 256, destination.push("$RV=function(B,g){function h(a,c){var e=a.getAttribute(c);e&&(c=a.style,l.push(a,c.viewTransitionName,c.viewTransitionClass),\"auto\"!==e&&(c.viewTransitionClass=e),(a=a.getAttribute(\"vt-name\"))||(a=\"_T_\"+N++ +\"_\"),a=CSS.escape(a)!==a?\"r-\"+btoa(a).replace(/=/g,\"\"):a,c.viewTransitionName=a,C=!0)}var C=!1,N=0,l=[];try{var f=document.__reactViewTransition;if(f){f.finished.finally($RV.bind(null,g));return}var m=new Map;for(f=1;f<g.length;f+=2)for(var k=g[f].querySelectorAll(\"[vt-share]\"),d=0;d<k.length;d++){var b=k[d];m.set(b.getAttribute(\"vt-name\"),b)}var u=[];for(k=0;k<g.length;k+=2){var D=g[k],x=D.parentNode;if(x){var v=x.getBoundingClientRect();if(v.left||v.top||v.width||v.height){b=D;for(f=0;b;){if(8===b.nodeType){var t=b.data;if(\"/$\"===t)if(0===f)break;else f--;else\"$\"!==t&&\"$?\"!==t&&\"$~\"!==t&&\"$!\"!==t||f++}else if(1===b.nodeType){d=b;var E=d.getAttribute(\"vt-name\"),y=m.get(E);h(d,y?\"vt-share\":\"vt-exit\");y&&(h(y,\"vt-share\"),m.set(E,null));for(var F=d.querySelectorAll(\"[vt-share]\"),\nz=0;z<F.length;z++){var G=F[z],H=G.getAttribute(\"vt-name\"),I=m.get(H);I&&(h(G,\"vt-share\"),h(I,\"vt-share\"),m.set(H,null))}var J=d.querySelectorAll(\"[vt-parent-exit]\");for(d=0;d<J.length;d++)h(J[d],\"vt-parent-exit\")}b=b.nextSibling}for(var K=g[k+1],n=K.firstElementChild;n;){null!==m.get(n.getAttribute(\"vt-name\"))&&h(n,\"vt-enter\");var L=n.querySelectorAll(\"[vt-parent-enter]\");for(b=0;b<L.length;b++)h(L[b],\"vt-parent-enter\");n=n.nextElementSibling}b=x;do for(var p=b.firstElementChild;p;){var M=p.getAttribute(\"vt-update\");\nM&&\"none\"!==M&&!l.includes(p)&&h(p,\"vt-update\");p=p.nextElementSibling}while((b=b.parentNode)&&1===b.nodeType&&\"none\"!==b.getAttribute(\"vt-update\"));u.push.apply(u,K.querySelectorAll('img[src]:not([loading=\"lazy\"])'))}}}if(C){var A=document.__reactViewTransition=document.startViewTransition({update:function(){B(g);for(var a=[document.documentElement.clientHeight,document.fonts.ready],c={},e=0;e<u.length;c={g:c.g},e++)if(c.g=u[e],!c.g.complete){var q=c.g.getBoundingClientRect();0<q.bottom&&0<q.right&&\nq.top<window.innerHeight&&q.left<window.innerWidth&&(q=new Promise(function(w){return function(r){w.g.addEventListener(\"load\",r);w.g.addEventListener(\"error\",r)}}(c)),a.push(q))}return Promise.race([Promise.all(a),new Promise(function(w){var r=performance.now();setTimeout(w,2300>r&&2E3<r?2300-r:500)})])},types:[]});A.ready.finally(function(){for(var a=l.length-3;0<=a;a-=3){var c=l[a],e=c.style;e.viewTransitionName=l[a+1];e.viewTransitionClass=l[a+1];\"\"===c.getAttribute(\"style\")&&c.removeAttribute(\"style\")}});\nA.finished.finally(function(){document.__reactViewTransition===A&&(document.__reactViewTransition=null)});$RB=[];return}}catch(a){}B(g)}.bind(null,$RV);")), destination.push("$RC(\""));
		completedSegments = i.toString(16);
		destination.push(request.boundaryPrefix);
		destination.push(completedSegments);
		destination.push("\",\"");
		destination.push(request.segmentPrefix);
		destination.push(completedSegments);
		requiresStyleInsertion ? (destination.push("\","), writeStyleResourceDependenciesInJS(destination, boundary)) : destination.push("\"");
		boundary = destination.push(")<\/script>");
		return writeBootstrap(destination, request) && boundary;
	}
	function flushPartiallyCompletedSegment(request, destination, boundary, segment) {
		if (2 === segment.status) return !0;
		var hoistableState = boundary.contentState, segmentID = segment.id;
		if (-1 === segmentID) {
			if (-1 === (segment.id = boundary.rootSegmentID)) throw Error(formatProdErrorMessage(392));
			return flushSegmentContainer(request, destination, segment, hoistableState);
		}
		if (segmentID === boundary.rootSegmentID) return flushSegmentContainer(request, destination, segment, hoistableState);
		flushSegmentContainer(request, destination, segment, hoistableState);
		boundary = request.resumableState;
		request = request.renderState;
		destination.push(request.startInlineScript);
		destination.push(">");
		0 === (boundary.instructions & 1) ? (boundary.instructions |= 1, destination.push("$RS=function(a,b){a=document.getElementById(a);b=document.getElementById(b);for(a.parentNode.removeChild(a);a.firstChild;)b.parentNode.insertBefore(a.firstChild,b);b.parentNode.removeChild(b)};$RS(\"")) : destination.push("$RS(\"");
		destination.push(request.segmentPrefix);
		segmentID = segmentID.toString(16);
		destination.push(segmentID);
		destination.push("\",\"");
		destination.push(request.placeholderPrefix);
		destination.push(segmentID);
		destination = destination.push("\")<\/script>");
		return destination;
	}
	var flushingPartialBoundaries = !1;
	function flushCompletedQueues(request, destination) {
		try {
			if (!(0 < request.pendingRootTasks)) {
				var i, completedRootSegment = request.completedRootSegment;
				if (null !== completedRootSegment) {
					if (5 === completedRootSegment.status) return;
					var completedPreambleSegments = request.completedPreambleSegments;
					if (null === completedPreambleSegments) return;
					flushedByteSize = request.byteSize;
					var resumableState = request.resumableState, renderState = request.renderState, preamble = renderState.preamble, htmlChunks = preamble.htmlChunks, headChunks = preamble.headChunks, i$jscomp$0;
					if (htmlChunks) {
						for (i$jscomp$0 = 0; i$jscomp$0 < htmlChunks.length; i$jscomp$0++) destination.push(htmlChunks[i$jscomp$0]);
						if (headChunks) for (i$jscomp$0 = 0; i$jscomp$0 < headChunks.length; i$jscomp$0++) destination.push(headChunks[i$jscomp$0]);
						else {
							var chunk = startChunkForTag("head");
							destination.push(chunk);
							destination.push(">");
						}
					} else if (headChunks) for (i$jscomp$0 = 0; i$jscomp$0 < headChunks.length; i$jscomp$0++) destination.push(headChunks[i$jscomp$0]);
					var charsetChunks = renderState.charsetChunks;
					for (i$jscomp$0 = 0; i$jscomp$0 < charsetChunks.length; i$jscomp$0++) destination.push(charsetChunks[i$jscomp$0]);
					charsetChunks.length = 0;
					renderState.preconnects.forEach(flushResource, destination);
					renderState.preconnects.clear();
					var viewportChunks = renderState.viewportChunks;
					for (i$jscomp$0 = 0; i$jscomp$0 < viewportChunks.length; i$jscomp$0++) destination.push(viewportChunks[i$jscomp$0]);
					viewportChunks.length = 0;
					renderState.fontPreloads.forEach(flushResource, destination);
					renderState.fontPreloads.clear();
					renderState.highImagePreloads.forEach(flushResource, destination);
					renderState.highImagePreloads.clear();
					currentlyFlushingRenderState = renderState;
					renderState.styles.forEach(flushStylesInPreamble, destination);
					currentlyFlushingRenderState = null;
					var importMapChunks = renderState.importMapChunks;
					for (i$jscomp$0 = 0; i$jscomp$0 < importMapChunks.length; i$jscomp$0++) destination.push(importMapChunks[i$jscomp$0]);
					importMapChunks.length = 0;
					renderState.bootstrapScripts.forEach(flushResource, destination);
					renderState.scripts.forEach(flushResource, destination);
					renderState.scripts.clear();
					renderState.bulkPreloads.forEach(flushResource, destination);
					renderState.bulkPreloads.clear();
					resumableState.instructions |= 32;
					var hoistableChunks = renderState.hoistableChunks;
					for (i$jscomp$0 = 0; i$jscomp$0 < hoistableChunks.length; i$jscomp$0++) destination.push(hoistableChunks[i$jscomp$0]);
					for (resumableState = hoistableChunks.length = 0; resumableState < completedPreambleSegments.length; resumableState++) {
						var segments = completedPreambleSegments[resumableState];
						for (renderState = 0; renderState < segments.length; renderState++) flushSegment(request, destination, segments[renderState], null);
					}
					var preamble$jscomp$0 = request.renderState.preamble, headChunks$jscomp$0 = preamble$jscomp$0.headChunks;
					if (preamble$jscomp$0.htmlChunks || headChunks$jscomp$0) {
						var chunk$jscomp$0 = endChunkForTag("head");
						destination.push(chunk$jscomp$0);
					}
					var bodyChunks = preamble$jscomp$0.bodyChunks;
					if (bodyChunks) for (completedPreambleSegments = 0; completedPreambleSegments < bodyChunks.length; completedPreambleSegments++) destination.push(bodyChunks[completedPreambleSegments]);
					flushSegment(request, destination, completedRootSegment, null);
					request.completedRootSegment = null;
					var renderState$jscomp$0 = request.renderState;
					if (0 !== request.allPendingTasks || 0 !== request.clientRenderedBoundaries.length || 0 !== request.completedBoundaries.length || null !== request.trackedPostpones && (0 !== request.trackedPostpones.rootNodes.length || null !== request.trackedPostpones.rootSlots)) {
						var resumableState$jscomp$0 = request.resumableState;
						if (0 === (resumableState$jscomp$0.instructions & 64)) {
							resumableState$jscomp$0.instructions |= 64;
							destination.push(renderState$jscomp$0.startInlineScript);
							if (0 === (resumableState$jscomp$0.instructions & 32)) {
								resumableState$jscomp$0.instructions |= 32;
								var shellId = "_" + resumableState$jscomp$0.idPrefix + "R_";
								destination.push(" id=\"");
								var chunk$jscomp$1 = escapeTextForBrowser(shellId);
								destination.push(chunk$jscomp$1);
								destination.push("\"");
							}
							destination.push(">");
							destination.push("requestAnimationFrame(function(){$RT=performance.now()});");
							destination.push("<\/script>");
						}
					}
					writeBootstrap(destination, renderState$jscomp$0);
				}
				var renderState$jscomp$1 = request.renderState;
				completedRootSegment = 0;
				var viewportChunks$jscomp$0 = renderState$jscomp$1.viewportChunks;
				for (completedRootSegment = 0; completedRootSegment < viewportChunks$jscomp$0.length; completedRootSegment++) destination.push(viewportChunks$jscomp$0[completedRootSegment]);
				viewportChunks$jscomp$0.length = 0;
				renderState$jscomp$1.preconnects.forEach(flushResource, destination);
				renderState$jscomp$1.preconnects.clear();
				renderState$jscomp$1.fontPreloads.forEach(flushResource, destination);
				renderState$jscomp$1.fontPreloads.clear();
				renderState$jscomp$1.highImagePreloads.forEach(flushResource, destination);
				renderState$jscomp$1.highImagePreloads.clear();
				renderState$jscomp$1.styles.forEach(preloadLateStyles, destination);
				renderState$jscomp$1.scripts.forEach(flushResource, destination);
				renderState$jscomp$1.scripts.clear();
				renderState$jscomp$1.bulkPreloads.forEach(flushResource, destination);
				renderState$jscomp$1.bulkPreloads.clear();
				var hoistableChunks$jscomp$0 = renderState$jscomp$1.hoistableChunks;
				for (completedRootSegment = 0; completedRootSegment < hoistableChunks$jscomp$0.length; completedRootSegment++) destination.push(hoistableChunks$jscomp$0[completedRootSegment]);
				hoistableChunks$jscomp$0.length = 0;
				var clientRenderedBoundaries = request.clientRenderedBoundaries;
				for (i = 0; i < clientRenderedBoundaries.length; i++) {
					var boundary = clientRenderedBoundaries[i];
					renderState$jscomp$1 = destination;
					var resumableState$jscomp$1 = request.resumableState, renderState$jscomp$2 = request.renderState, id = boundary.rootSegmentID, errorDigest = boundary.errorDigest;
					renderState$jscomp$1.push(renderState$jscomp$2.startInlineScript);
					renderState$jscomp$1.push(">");
					0 === (resumableState$jscomp$1.instructions & 4) ? (resumableState$jscomp$1.instructions |= 4, renderState$jscomp$1.push("$RX=function(b,c,d,e,f){var a=document.getElementById(b);a&&(b=a.previousSibling,b.data=\"$!\",a=a.dataset,null!=c&&(a.dgst=c),d&&(a.msg=d),e&&(a.stck=e),f&&(a.cstck=f),b._reactRetry&&b._reactRetry())};;$RX(\"")) : renderState$jscomp$1.push("$RX(\"");
					renderState$jscomp$1.push(renderState$jscomp$2.boundaryPrefix);
					var chunk$jscomp$2 = id.toString(16);
					renderState$jscomp$1.push(chunk$jscomp$2);
					renderState$jscomp$1.push("\"");
					if (null != errorDigest) if (renderState$jscomp$1.push(","), null == errorDigest) renderState$jscomp$1.push("null");
					else {
						var chunk$jscomp$3 = escapeJSStringsForInstructionScripts(errorDigest);
						renderState$jscomp$1.push(chunk$jscomp$3);
					}
					var JSCompiler_inline_result = renderState$jscomp$1.push(")<\/script>");
					if (!JSCompiler_inline_result) {
						request.destination = null;
						i++;
						clientRenderedBoundaries.splice(0, i);
						return;
					}
				}
				clientRenderedBoundaries.splice(0, i);
				var completedBoundaries = request.completedBoundaries;
				for (i = 0; i < completedBoundaries.length; i++) if (!flushCompletedBoundary(request, destination, completedBoundaries[i])) {
					request.destination = null;
					i++;
					completedBoundaries.splice(0, i);
					return;
				}
				completedBoundaries.splice(0, i);
				flushingPartialBoundaries = !0;
				var partialBoundaries = request.partialBoundaries;
				for (i = 0; i < partialBoundaries.length; i++) {
					var boundary$70 = partialBoundaries[i];
					a: {
						clientRenderedBoundaries = request;
						boundary = destination;
						flushedByteSize = boundary$70.byteSize;
						var completedSegments = boundary$70.completedSegments;
						for (JSCompiler_inline_result = 0; JSCompiler_inline_result < completedSegments.length; JSCompiler_inline_result++) if (!flushPartiallyCompletedSegment(clientRenderedBoundaries, boundary, boundary$70, completedSegments[JSCompiler_inline_result])) {
							JSCompiler_inline_result++;
							completedSegments.splice(0, JSCompiler_inline_result);
							var JSCompiler_inline_result$jscomp$0 = !1;
							break a;
						}
						completedSegments.splice(0, JSCompiler_inline_result);
						var row = boundary$70.row;
						null !== row && row.together && 1 === boundary$70.pendingTasks && (1 === row.pendingTasks ? unblockSuspenseListRow(clientRenderedBoundaries, row, row.hoistables) : row.pendingTasks--);
						JSCompiler_inline_result$jscomp$0 = writeHoistablesForBoundary(boundary, boundary$70.contentState, clientRenderedBoundaries.renderState);
					}
					if (!JSCompiler_inline_result$jscomp$0) {
						request.destination = null;
						i++;
						partialBoundaries.splice(0, i);
						return;
					}
				}
				partialBoundaries.splice(0, i);
				flushingPartialBoundaries = !1;
				var largeBoundaries = request.completedBoundaries;
				for (i = 0; i < largeBoundaries.length; i++) if (!flushCompletedBoundary(request, destination, largeBoundaries[i])) {
					request.destination = null;
					i++;
					largeBoundaries.splice(0, i);
					return;
				}
				largeBoundaries.splice(0, i);
			}
		} finally {
			flushingPartialBoundaries = !1, i = request.postponedState, null !== i && (i.nextSegmentId = request.nextSegmentId), 0 === request.allPendingTasks && 0 === request.clientRenderedBoundaries.length && 0 === request.completedBoundaries.length && (request.flushScheduled = !1, i = request.resumableState, i.hasBody && (partialBoundaries = endChunkForTag("body"), destination.push(partialBoundaries)), i.hasHtml && (i = endChunkForTag("html"), destination.push(i)), endRenderLifetime(request), request.status = 13, destination.push(null), request.destination = null);
		}
	}
	function enqueueFlush(request) {
		if (!1 === request.flushScheduled && 0 === request.pingedTasks.length && null !== request.destination) {
			request.flushScheduled = !0;
			var destination = request.destination;
			destination ? flushCompletedQueues(request, destination) : request.flushScheduled = !1;
		}
	}
	function startFlowing(request, destination) {
		if (12 === request.status) request.status = 13, request = request.fatalError, isRecoverableError(request) && (request = cloneRecoverableErrorAsFatal(request)), destination.destroy(request);
		else if (13 !== request.status && null === request.destination) {
			request.destination = destination;
			try {
				flushCompletedQueues(request, destination);
			} catch (error$72) {
				logRecoverableError(request, error$72, {}), fatalError(request, error$72);
			}
		}
	}
	function finishAbort(request, abortableTasks) {
		try {
			if (0 < abortableTasks.size) {
				var error = request.fatalError;
				abortableTasks.forEach(function(task) {
					return finishAbortedTask(task, request, error);
				});
				abortableTasks.clear();
			}
			null !== request.destination && flushCompletedQueues(request, request.destination);
		} catch (error$73) {
			logRecoverableError(request, error$73, {}), fatalError(request, error$73);
		}
	}
	function endRenderLifetime(request) {
		request = request.renderLifetimeController;
		null !== request && request.abort("The render ended.");
	}
	function abort(request, reason) {
		if (!(request.aborted || 11 !== request.status && 10 !== request.status)) {
			endRenderLifetime(request);
			var isRecoverableReason = "object" === typeof reason && null !== reason && reason.$$typeof === REACT_RECOVERABLE_TYPE;
			request.aborted = !0;
			reason = isRecoverableReason ? createRecoverableError(reason) : void 0 === reason ? Error(formatProdErrorMessage(432)) : "object" === typeof reason && null !== reason && "function" === typeof reason.then ? Error(formatProdErrorMessage(530)) : reason;
			request.fatalError = reason;
			reason = request.abortableTasks;
			reason.forEach(function(task) {
				return abortTask(task, request);
			});
			finishAbort(request, reason);
		}
	}
	function addToReplayParent(node, parentKeyPath, trackedPostpones) {
		if (null === parentKeyPath) trackedPostpones.rootNodes.push(node);
		else {
			var workingMap = trackedPostpones.workingMap, parentNode = workingMap.get(parentKeyPath);
			void 0 === parentNode && (parentNode = [
				parentKeyPath[1],
				parentKeyPath[2],
				[],
				null
			], workingMap.set(parentKeyPath, parentNode), addToReplayParent(parentNode, parentKeyPath[0], trackedPostpones));
			parentNode[2].push(node);
		}
	}
	function onError() {}
	function renderToStringImpl(children, options, generateStaticMarkup, abortReason) {
		var didFatal = !1, fatalError = null, result = "", readyToStream = !1;
		options = createResumableState(options ? options.identifierPrefix : void 0);
		children = createRequest(children, options, createRenderState(options, generateStaticMarkup), createFormatContext(0, null, 0, null), Infinity, onError, void 0, void 0, function() {
			readyToStream = !0;
		}, void 0, void 0, void 0);
		children.flushScheduled = null !== children.destination;
		performWork(children);
		10 === children.status && (children.status = 11);
		null === children.trackedPostpones && safelyEmitEarlyPreloads(children, 0 === children.pendingRootTasks);
		abort(children, abortReason);
		startFlowing(children, {
			push: function(chunk) {
				null !== chunk && (result += chunk);
				return !0;
			},
			destroy: function(error) {
				didFatal = !0;
				fatalError = error;
			}
		});
		if (didFatal && fatalError !== abortReason) throw fatalError;
		if (!readyToStream) throw Error(formatProdErrorMessage(426));
		return result;
	}
	exports.renderToStaticMarkup = function(children, options) {
		return renderToStringImpl(children, options, !0, "The server used \"renderToStaticMarkup\" which does not support Suspense. If you intended to have the server wait for the suspended component please switch to \"renderToReadableStream\" which supports Suspense on the server");
	};
	exports.renderToString = function(children, options) {
		return renderToStringImpl(children, options, !1, "The server used \"renderToString\" which does not support Suspense. If you intended for this Suspense boundary to render the fallback content on the server consider throwing an Error somewhere within the Suspense boundary. If you intended to have the server wait for the suspended component please switch to \"renderToReadableStream\" which supports Suspense on the server");
	};
	exports.version = "19.3.0";
}));
//#endregion
//#region node_modules/react-dom/cjs/react-dom-server.browser.production.js
/**
* @license React
* react-dom-server.browser.production.js
*
* Copyright (c) Meta Platforms, Inc. and affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*/
var require_react_dom_server_browser_production = /* @__PURE__ */ __commonJSMin(((exports) => {
	var React = require_react();
	var ReactDOM = require_react_dom();
	function formatProdErrorMessage(code) {
		var url = "https://react.dev/errors/" + code;
		if (1 < arguments.length) {
			url += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var i = 2; i < arguments.length; i++) url += "&args[]=" + encodeURIComponent(arguments[i]);
		}
		return "Minified React error #" + code + "; visit " + url + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	var REACT_ELEMENT_TYPE = Symbol.for("react.transitional.element");
	var REACT_PORTAL_TYPE = Symbol.for("react.portal");
	var REACT_FRAGMENT_TYPE = Symbol.for("react.fragment");
	var REACT_STRICT_MODE_TYPE = Symbol.for("react.strict_mode");
	var REACT_PROFILER_TYPE = Symbol.for("react.profiler");
	var REACT_CONSUMER_TYPE = Symbol.for("react.consumer");
	var REACT_CONTEXT_TYPE = Symbol.for("react.context");
	var REACT_FORWARD_REF_TYPE = Symbol.for("react.forward_ref");
	var REACT_SUSPENSE_TYPE = Symbol.for("react.suspense");
	var REACT_SUSPENSE_LIST_TYPE = Symbol.for("react.suspense_list");
	var REACT_MEMO_TYPE = Symbol.for("react.memo");
	var REACT_LAZY_TYPE = Symbol.for("react.lazy");
	var REACT_SCOPE_TYPE = Symbol.for("react.scope");
	var REACT_ACTIVITY_TYPE = Symbol.for("react.activity");
	var REACT_LEGACY_HIDDEN_TYPE = Symbol.for("react.legacy_hidden");
	var REACT_MEMO_CACHE_SENTINEL = Symbol.for("react.memo_cache_sentinel");
	var REACT_VIEW_TRANSITION_TYPE = Symbol.for("react.view_transition");
	var REACT_RECOVERABLE_TYPE = Symbol.for("react.recoverable");
	var MAYBE_ITERATOR_SYMBOL = Symbol.iterator;
	function getIteratorFn(maybeIterable) {
		if (null === maybeIterable || "object" !== typeof maybeIterable) return null;
		maybeIterable = MAYBE_ITERATOR_SYMBOL && maybeIterable[MAYBE_ITERATOR_SYMBOL] || maybeIterable["@@iterator"];
		return "function" === typeof maybeIterable ? maybeIterable : null;
	}
	var REACT_OPTIMISTIC_KEY = Symbol.for("react.optimistic_key");
	var isArrayImpl = Array.isArray;
	function murmurhash3_32_gc(key, seed) {
		var remainder = key.length & 3;
		var bytes = key.length - remainder;
		var h1 = seed;
		for (seed = 0; seed < bytes;) {
			var k1 = key.charCodeAt(seed) & 255 | (key.charCodeAt(++seed) & 255) << 8 | (key.charCodeAt(++seed) & 255) << 16 | (key.charCodeAt(++seed) & 255) << 24;
			++seed;
			k1 = 3432918353 * (k1 & 65535) + ((3432918353 * (k1 >>> 16) & 65535) << 16) & 4294967295;
			k1 = k1 << 15 | k1 >>> 17;
			k1 = 461845907 * (k1 & 65535) + ((461845907 * (k1 >>> 16) & 65535) << 16) & 4294967295;
			h1 ^= k1;
			h1 = h1 << 13 | h1 >>> 19;
			h1 = 5 * (h1 & 65535) + ((5 * (h1 >>> 16) & 65535) << 16) & 4294967295;
			h1 = (h1 & 65535) + 27492 + (((h1 >>> 16) + 58964 & 65535) << 16);
		}
		k1 = 0;
		switch (remainder) {
			case 3: k1 ^= (key.charCodeAt(seed + 2) & 255) << 16;
			case 2: k1 ^= (key.charCodeAt(seed + 1) & 255) << 8;
			case 1: k1 ^= key.charCodeAt(seed) & 255, k1 = 3432918353 * (k1 & 65535) + ((3432918353 * (k1 >>> 16) & 65535) << 16) & 4294967295, k1 = k1 << 15 | k1 >>> 17, h1 ^= 461845907 * (k1 & 65535) + ((461845907 * (k1 >>> 16) & 65535) << 16) & 4294967295;
		}
		h1 ^= key.length;
		h1 ^= h1 >>> 16;
		h1 = 2246822507 * (h1 & 65535) + ((2246822507 * (h1 >>> 16) & 65535) << 16) & 4294967295;
		h1 ^= h1 >>> 13;
		h1 = 3266489909 * (h1 & 65535) + ((3266489909 * (h1 >>> 16) & 65535) << 16) & 4294967295;
		return (h1 ^ h1 >>> 16) >>> 0;
	}
	var channel = new MessageChannel();
	var taskQueue = [];
	channel.port1.onmessage = function() {
		var task = taskQueue.shift();
		task && task();
	};
	function scheduleWork(callback) {
		taskQueue.push(callback);
		channel.port2.postMessage(null);
	}
	function handleErrorInNextTick(error) {
		setTimeout(function() {
			throw error;
		});
	}
	var LocalPromise = Promise;
	var scheduleMicrotask = "function" === typeof queueMicrotask ? queueMicrotask : function(callback) {
		LocalPromise.resolve(null).then(callback).catch(handleErrorInNextTick);
	};
	var currentView = null;
	var writtenBytes = 0;
	function writeChunk(destination, chunk) {
		if (0 !== chunk.byteLength) if (2048 < chunk.byteLength) 0 < writtenBytes && (destination.enqueue(new Uint8Array(currentView.buffer, 0, writtenBytes)), currentView = /* @__PURE__ */ new Uint8Array(2048), writtenBytes = 0), destination.enqueue(chunk);
		else {
			var allowableBytes = currentView.length - writtenBytes;
			allowableBytes < chunk.byteLength && (0 === allowableBytes ? destination.enqueue(currentView) : (currentView.set(chunk.subarray(0, allowableBytes), writtenBytes), destination.enqueue(currentView), chunk = chunk.subarray(allowableBytes)), currentView = /* @__PURE__ */ new Uint8Array(2048), writtenBytes = 0);
			currentView.set(chunk, writtenBytes);
			writtenBytes += chunk.byteLength;
		}
	}
	function writeChunkAndReturn(destination, chunk) {
		writeChunk(destination, chunk);
		return !0;
	}
	function completeWriting(destination) {
		currentView && 0 < writtenBytes && (destination.enqueue(new Uint8Array(currentView.buffer, 0, writtenBytes)), currentView = null, writtenBytes = 0);
	}
	var textEncoder = new TextEncoder();
	function stringToChunk(content) {
		return textEncoder.encode(content);
	}
	function stringToPrecomputedChunk(content) {
		return textEncoder.encode(content);
	}
	function byteLengthOfChunk(chunk) {
		return chunk.byteLength;
	}
	function closeWithError(destination, error) {
		"function" === typeof destination.error ? destination.error(error) : destination.close();
	}
	var assign = Object.assign;
	var hasOwnProperty = Object.prototype.hasOwnProperty;
	var VALID_ATTRIBUTE_NAME_REGEX = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$");
	var illegalAttributeNameCache = {};
	var validatedAttributeNameCache = {};
	function isAttributeNameSafe(attributeName) {
		if (hasOwnProperty.call(validatedAttributeNameCache, attributeName)) return !0;
		if (hasOwnProperty.call(illegalAttributeNameCache, attributeName)) return !1;
		if (VALID_ATTRIBUTE_NAME_REGEX.test(attributeName)) return validatedAttributeNameCache[attributeName] = !0;
		illegalAttributeNameCache[attributeName] = !0;
		return !1;
	}
	var unitlessNumbers = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
	var aliases = /* @__PURE__ */ new Map([
		["acceptCharset", "accept-charset"],
		["htmlFor", "for"],
		["httpEquiv", "http-equiv"],
		["crossOrigin", "crossorigin"],
		["accentHeight", "accent-height"],
		["alignmentBaseline", "alignment-baseline"],
		["arabicForm", "arabic-form"],
		["baselineShift", "baseline-shift"],
		["capHeight", "cap-height"],
		["clipPath", "clip-path"],
		["clipRule", "clip-rule"],
		["colorInterpolation", "color-interpolation"],
		["colorInterpolationFilters", "color-interpolation-filters"],
		["colorProfile", "color-profile"],
		["colorRendering", "color-rendering"],
		["dominantBaseline", "dominant-baseline"],
		["enableBackground", "enable-background"],
		["fillOpacity", "fill-opacity"],
		["fillRule", "fill-rule"],
		["floodColor", "flood-color"],
		["floodOpacity", "flood-opacity"],
		["fontFamily", "font-family"],
		["fontSize", "font-size"],
		["fontSizeAdjust", "font-size-adjust"],
		["fontStretch", "font-stretch"],
		["fontStyle", "font-style"],
		["fontVariant", "font-variant"],
		["fontWeight", "font-weight"],
		["glyphName", "glyph-name"],
		["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
		["glyphOrientationVertical", "glyph-orientation-vertical"],
		["horizAdvX", "horiz-adv-x"],
		["horizOriginX", "horiz-origin-x"],
		["imageRendering", "image-rendering"],
		["letterSpacing", "letter-spacing"],
		["lightingColor", "lighting-color"],
		["markerEnd", "marker-end"],
		["markerMid", "marker-mid"],
		["markerStart", "marker-start"],
		["maskType", "mask-type"],
		["overlinePosition", "overline-position"],
		["overlineThickness", "overline-thickness"],
		["paintOrder", "paint-order"],
		["panose-1", "panose-1"],
		["pointerEvents", "pointer-events"],
		["renderingIntent", "rendering-intent"],
		["shapeRendering", "shape-rendering"],
		["stopColor", "stop-color"],
		["stopOpacity", "stop-opacity"],
		["strikethroughPosition", "strikethrough-position"],
		["strikethroughThickness", "strikethrough-thickness"],
		["strokeDasharray", "stroke-dasharray"],
		["strokeDashoffset", "stroke-dashoffset"],
		["strokeLinecap", "stroke-linecap"],
		["strokeLinejoin", "stroke-linejoin"],
		["strokeMiterlimit", "stroke-miterlimit"],
		["strokeOpacity", "stroke-opacity"],
		["strokeWidth", "stroke-width"],
		["textAnchor", "text-anchor"],
		["textDecoration", "text-decoration"],
		["textRendering", "text-rendering"],
		["transformOrigin", "transform-origin"],
		["underlinePosition", "underline-position"],
		["underlineThickness", "underline-thickness"],
		["unicodeBidi", "unicode-bidi"],
		["unicodeRange", "unicode-range"],
		["unitsPerEm", "units-per-em"],
		["vAlphabetic", "v-alphabetic"],
		["vHanging", "v-hanging"],
		["vIdeographic", "v-ideographic"],
		["vMathematical", "v-mathematical"],
		["vectorEffect", "vector-effect"],
		["vertAdvY", "vert-adv-y"],
		["vertOriginX", "vert-origin-x"],
		["vertOriginY", "vert-origin-y"],
		["wordSpacing", "word-spacing"],
		["writingMode", "writing-mode"],
		["xmlnsXlink", "xmlns:xlink"],
		["xHeight", "x-height"]
	]);
	var matchHtmlRegExp = /["'&<>]/;
	function escapeTextForBrowser(text) {
		if ("boolean" === typeof text || "number" === typeof text || "bigint" === typeof text) return "" + text;
		text = "" + text;
		var match = matchHtmlRegExp.exec(text);
		if (match) {
			var html = "", index, lastIndex = 0;
			for (index = match.index; index < text.length; index++) {
				switch (text.charCodeAt(index)) {
					case 34:
						match = "&quot;";
						break;
					case 38:
						match = "&amp;";
						break;
					case 39:
						match = "&#x27;";
						break;
					case 60:
						match = "&lt;";
						break;
					case 62:
						match = "&gt;";
						break;
					default: continue;
				}
				lastIndex !== index && (html += text.slice(lastIndex, index));
				lastIndex = index + 1;
				html += match;
			}
			text = lastIndex !== index ? html + text.slice(lastIndex, index) : html;
		}
		return text;
	}
	var uppercasePattern = /([A-Z])/g;
	var msPattern = /^ms-/;
	var isJavaScriptProtocol = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
	function sanitizeURL(url) {
		return isJavaScriptProtocol.test("" + url) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : url;
	}
	var ReactSharedInternals = React.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
	var ReactDOMSharedInternals = ReactDOM.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
	var sharedNotPendingObject = {
		pending: !1,
		data: null,
		method: null,
		action: null
	};
	var previousDispatcher = ReactDOMSharedInternals.d;
	ReactDOMSharedInternals.d = {
		f: previousDispatcher.f,
		r: previousDispatcher.r,
		D: prefetchDNS,
		C: preconnect,
		L: preload,
		m: preloadModule,
		X: preinitScript,
		S: preinitStyle,
		M: preinitModuleScript
	};
	var PRELOAD_NO_CREDS = [];
	var currentlyFlushingRenderState = null;
	stringToPrecomputedChunk("\"></template>");
	var startInlineScript = stringToPrecomputedChunk("<script");
	var endInlineScript = stringToPrecomputedChunk("<\/script>");
	var startScriptSrc = stringToPrecomputedChunk("<script src=\"");
	var startModuleSrc = stringToPrecomputedChunk("<script type=\"module\" src=\"");
	var scriptNonce = stringToPrecomputedChunk(" nonce=\"");
	var scriptIntegirty = stringToPrecomputedChunk(" integrity=\"");
	var scriptCrossOrigin = stringToPrecomputedChunk(" crossorigin=\"");
	var endAsyncScript = stringToPrecomputedChunk(" async=\"\"><\/script>");
	var startInlineStyle = stringToPrecomputedChunk("<style");
	var scriptRegex = /(<\/|<)(s)(cript)/gi;
	function scriptReplacer(match, prefix, s, suffix) {
		return "" + prefix + ("s" === s ? "\\u0073" : "\\u0053") + suffix;
	}
	var importMapScriptStart = stringToPrecomputedChunk("<script type=\"importmap\">");
	var importMapScriptEnd = stringToPrecomputedChunk("<\/script>");
	function createRenderState(resumableState, nonce, externalRuntimeConfig, importMap, onHeaders, maxHeadersLength) {
		externalRuntimeConfig = "string" === typeof nonce ? nonce : nonce && nonce.script;
		var inlineScriptWithNonce = void 0 === externalRuntimeConfig ? startInlineScript : stringToPrecomputedChunk("<script nonce=\"" + escapeTextForBrowser(externalRuntimeConfig) + "\""), nonceStyle = "string" === typeof nonce ? void 0 : nonce && nonce.style, inlineStyleWithNonce = void 0 === nonceStyle ? startInlineStyle : stringToPrecomputedChunk("<style nonce=\"" + escapeTextForBrowser(nonceStyle) + "\""), idPrefix = resumableState.idPrefix, bootstrapChunks = [], bootstrapScriptContent = resumableState.bootstrapScriptContent, bootstrapScripts = resumableState.bootstrapScripts, bootstrapModules = resumableState.bootstrapModules;
		void 0 !== bootstrapScriptContent && (bootstrapChunks.push(inlineScriptWithNonce), pushCompletedShellIdAttribute(bootstrapChunks, resumableState), bootstrapChunks.push(endOfStartTag, stringToChunk(("" + bootstrapScriptContent).replace(scriptRegex, scriptReplacer)), endInlineScript));
		bootstrapScriptContent = [];
		void 0 !== importMap && (bootstrapScriptContent.push(void 0 === externalRuntimeConfig ? importMapScriptStart : stringToPrecomputedChunk("<script type=\"importmap\" nonce=\"" + escapeTextForBrowser(externalRuntimeConfig) + "\">")), bootstrapScriptContent.push(stringToChunk(("" + JSON.stringify(importMap)).replace(scriptRegex, scriptReplacer))), bootstrapScriptContent.push(importMapScriptEnd));
		importMap = onHeaders ? {
			preconnects: "",
			fontPreloads: "",
			highImagePreloads: "",
			remainingCapacity: 2 + ("number" === typeof maxHeadersLength ? maxHeadersLength : 2e3)
		} : null;
		onHeaders = {
			placeholderPrefix: stringToPrecomputedChunk(idPrefix + "P:"),
			segmentPrefix: stringToPrecomputedChunk(idPrefix + "S:"),
			boundaryPrefix: stringToPrecomputedChunk(idPrefix + "B:"),
			startInlineScript: inlineScriptWithNonce,
			startInlineStyle: inlineStyleWithNonce,
			preamble: createPreambleState(),
			externalRuntimeScript: null,
			bootstrapChunks,
			importMapChunks: bootstrapScriptContent,
			onHeaders,
			headers: importMap,
			resets: {
				font: {},
				dns: {},
				connect: {
					default: {},
					anonymous: {},
					credentials: {}
				},
				image: {},
				style: {}
			},
			charsetChunks: [],
			viewportChunks: [],
			hoistableChunks: [],
			preconnects: /* @__PURE__ */ new Set(),
			fontPreloads: /* @__PURE__ */ new Set(),
			highImagePreloads: /* @__PURE__ */ new Set(),
			styles: /* @__PURE__ */ new Map(),
			bootstrapScripts: /* @__PURE__ */ new Set(),
			scripts: /* @__PURE__ */ new Set(),
			bulkPreloads: /* @__PURE__ */ new Set(),
			preloads: {
				images: /* @__PURE__ */ new Map(),
				stylesheets: /* @__PURE__ */ new Map(),
				scripts: /* @__PURE__ */ new Map(),
				moduleScripts: /* @__PURE__ */ new Map()
			},
			nonce: {
				script: externalRuntimeConfig,
				style: nonceStyle
			},
			hoistableState: null,
			stylesToHoist: !1
		};
		if (void 0 !== bootstrapScripts) for (importMap = 0; importMap < bootstrapScripts.length; importMap++) idPrefix = bootstrapScripts[importMap], nonceStyle = inlineScriptWithNonce = void 0, inlineStyleWithNonce = {
			rel: "preload",
			as: "script",
			fetchPriority: "low",
			nonce
		}, "string" === typeof idPrefix ? inlineStyleWithNonce.href = maxHeadersLength = idPrefix : (inlineStyleWithNonce.href = maxHeadersLength = idPrefix.src, inlineStyleWithNonce.integrity = nonceStyle = "string" === typeof idPrefix.integrity ? idPrefix.integrity : void 0, inlineStyleWithNonce.crossOrigin = inlineScriptWithNonce = "string" === typeof idPrefix || null == idPrefix.crossOrigin ? void 0 : "use-credentials" === idPrefix.crossOrigin ? "use-credentials" : ""), idPrefix = resumableState, bootstrapScriptContent = maxHeadersLength, idPrefix.scriptResources[bootstrapScriptContent] = null, idPrefix.moduleScriptResources[bootstrapScriptContent] = null, idPrefix = [], pushLinkImpl(idPrefix, inlineStyleWithNonce), onHeaders.bootstrapScripts.add(idPrefix), bootstrapChunks.push(startScriptSrc, stringToChunk(escapeTextForBrowser(maxHeadersLength)), attributeEnd), externalRuntimeConfig && bootstrapChunks.push(scriptNonce, stringToChunk(escapeTextForBrowser(externalRuntimeConfig)), attributeEnd), "string" === typeof nonceStyle && bootstrapChunks.push(scriptIntegirty, stringToChunk(escapeTextForBrowser(nonceStyle)), attributeEnd), "string" === typeof inlineScriptWithNonce && bootstrapChunks.push(scriptCrossOrigin, stringToChunk(escapeTextForBrowser(inlineScriptWithNonce)), attributeEnd), pushCompletedShellIdAttribute(bootstrapChunks, resumableState), bootstrapChunks.push(endAsyncScript);
		if (void 0 !== bootstrapModules) for (nonce = 0; nonce < bootstrapModules.length; nonce++) nonceStyle = bootstrapModules[nonce], maxHeadersLength = importMap = void 0, inlineScriptWithNonce = {
			rel: "modulepreload",
			fetchPriority: "low",
			nonce: externalRuntimeConfig
		}, "string" === typeof nonceStyle ? inlineScriptWithNonce.href = bootstrapScripts = nonceStyle : (inlineScriptWithNonce.href = bootstrapScripts = nonceStyle.src, inlineScriptWithNonce.integrity = maxHeadersLength = "string" === typeof nonceStyle.integrity ? nonceStyle.integrity : void 0, inlineScriptWithNonce.crossOrigin = importMap = "string" === typeof nonceStyle || null == nonceStyle.crossOrigin ? void 0 : "use-credentials" === nonceStyle.crossOrigin ? "use-credentials" : ""), nonceStyle = resumableState, inlineStyleWithNonce = bootstrapScripts, nonceStyle.scriptResources[inlineStyleWithNonce] = null, nonceStyle.moduleScriptResources[inlineStyleWithNonce] = null, nonceStyle = [], pushLinkImpl(nonceStyle, inlineScriptWithNonce), onHeaders.bootstrapScripts.add(nonceStyle), bootstrapChunks.push(startModuleSrc, stringToChunk(escapeTextForBrowser(bootstrapScripts)), attributeEnd), externalRuntimeConfig && bootstrapChunks.push(scriptNonce, stringToChunk(escapeTextForBrowser(externalRuntimeConfig)), attributeEnd), "string" === typeof maxHeadersLength && bootstrapChunks.push(scriptIntegirty, stringToChunk(escapeTextForBrowser(maxHeadersLength)), attributeEnd), "string" === typeof importMap && bootstrapChunks.push(scriptCrossOrigin, stringToChunk(escapeTextForBrowser(importMap)), attributeEnd), pushCompletedShellIdAttribute(bootstrapChunks, resumableState), bootstrapChunks.push(endAsyncScript);
		return onHeaders;
	}
	function createResumableState(identifierPrefix, externalRuntimeConfig, bootstrapScriptContent, bootstrapScripts, bootstrapModules) {
		return {
			idPrefix: void 0 === identifierPrefix ? "" : identifierPrefix,
			nextFormID: 0,
			streamingFormat: 0,
			bootstrapScriptContent,
			bootstrapScripts,
			bootstrapModules,
			instructions: 0,
			hasBody: !1,
			hasHtml: !1,
			unknownResources: {},
			dnsResources: {},
			connectResources: {
				default: {},
				anonymous: {},
				credentials: {}
			},
			imageResources: {},
			styleResources: {},
			scriptResources: {},
			moduleUnknownResources: {},
			moduleScriptResources: {}
		};
	}
	function createPreambleState() {
		return {
			htmlChunks: null,
			headChunks: null,
			bodyChunks: null
		};
	}
	function createFormatContext(insertionMode, selectedValue, tagScope, viewTransition) {
		return {
			insertionMode,
			selectedValue,
			tagScope,
			viewTransition
		};
	}
	function createRootFormatContext(namespaceURI) {
		return createFormatContext("http://www.w3.org/2000/svg" === namespaceURI ? 4 : "http://www.w3.org/1998/Math/MathML" === namespaceURI ? 5 : 0, null, 0, null);
	}
	function getChildFormatContext(parentContext, type, props) {
		var subtreeScope = parentContext.tagScope & -25;
		switch (type) {
			case "noscript": return createFormatContext(2, null, subtreeScope | 1, null);
			case "select": return createFormatContext(2, null != props.value ? props.value : props.defaultValue, subtreeScope, null);
			case "svg": return createFormatContext(4, null, subtreeScope, null);
			case "picture": return createFormatContext(2, null, subtreeScope | 2, null);
			case "math": return createFormatContext(5, null, subtreeScope, null);
			case "foreignObject": return createFormatContext(2, null, subtreeScope, null);
			case "table": return createFormatContext(6, null, subtreeScope, null);
			case "thead":
			case "tbody":
			case "tfoot": return createFormatContext(7, null, subtreeScope, null);
			case "colgroup": return createFormatContext(9, null, subtreeScope, null);
			case "tr": return createFormatContext(8, null, subtreeScope, null);
			case "head":
				if (2 > parentContext.insertionMode) return createFormatContext(3, null, subtreeScope, null);
				break;
			case "html": if (0 === parentContext.insertionMode) return createFormatContext(1, null, subtreeScope, null);
		}
		return 6 <= parentContext.insertionMode || 2 > parentContext.insertionMode ? createFormatContext(2, null, subtreeScope, null) : null !== parentContext.viewTransition || parentContext.tagScope !== subtreeScope ? createFormatContext(parentContext.insertionMode, parentContext.selectedValue, subtreeScope, null) : parentContext;
	}
	function getSuspenseViewTransition(parentViewTransition) {
		return null === parentViewTransition ? null : {
			update: parentViewTransition.update,
			enter: "none",
			exit: "none",
			share: parentViewTransition.update,
			parentEnter: "none",
			parentExit: "none",
			name: parentViewTransition.autoName,
			autoName: parentViewTransition.autoName,
			nameIdx: 0
		};
	}
	function getSuspenseFallbackFormatContext(resumableState, parentContext) {
		parentContext.tagScope & 32 && (resumableState.instructions |= 128);
		return createFormatContext(parentContext.insertionMode, parentContext.selectedValue, parentContext.tagScope | 12, getSuspenseViewTransition(parentContext.viewTransition));
	}
	function getSuspenseContentFormatContext(resumableState, parentContext) {
		resumableState = getSuspenseViewTransition(parentContext.viewTransition);
		var subtreeScope = parentContext.tagScope | 16;
		null !== resumableState && "none" !== resumableState.share && (subtreeScope |= 64);
		return createFormatContext(parentContext.insertionMode, parentContext.selectedValue, subtreeScope, resumableState);
	}
	function makeId(resumableState, treeId, localId) {
		resumableState = "_" + resumableState.idPrefix + "R_" + treeId;
		0 < localId && (resumableState += "H" + localId.toString(32));
		return resumableState + "_";
	}
	var textSeparator = stringToPrecomputedChunk("<!-- -->");
	function pushTextInstance(target, text, renderState, textEmbedded) {
		if ("" === text) return textEmbedded;
		textEmbedded && target.push(textSeparator);
		target.push(stringToChunk(escapeTextForBrowser(text)));
		return !0;
	}
	function pushViewTransitionAttributes(target, formatContext) {
		formatContext = formatContext.viewTransition;
		null !== formatContext && ("auto" !== formatContext.name && (pushStringAttribute(target, "vt-name", 0 === formatContext.nameIdx ? formatContext.name : formatContext.name + "_" + formatContext.nameIdx), formatContext.nameIdx++), pushStringAttribute(target, "vt-update", formatContext.update), "none" !== formatContext.enter && pushStringAttribute(target, "vt-enter", formatContext.enter), "none" !== formatContext.exit && pushStringAttribute(target, "vt-exit", formatContext.exit), "none" !== formatContext.share && pushStringAttribute(target, "vt-share", formatContext.share));
	}
	var styleNameCache = /* @__PURE__ */ new Map();
	var styleAttributeStart = stringToPrecomputedChunk(" style=\"");
	var styleAssign = stringToPrecomputedChunk(":");
	var styleSeparator = stringToPrecomputedChunk(";");
	function pushStyleAttribute(target, style) {
		if ("object" !== typeof style) throw Error(formatProdErrorMessage(62));
		var isFirst = !0, styleName;
		for (styleName in style) if (hasOwnProperty.call(style, styleName)) {
			var styleValue = style[styleName];
			if (null != styleValue && "boolean" !== typeof styleValue && "" !== styleValue) {
				if (0 === styleName.indexOf("--")) {
					var nameChunk = stringToChunk(escapeTextForBrowser(styleName));
					styleValue = stringToChunk(escapeTextForBrowser(("" + styleValue).trim()));
				} else nameChunk = styleNameCache.get(styleName), void 0 === nameChunk && (nameChunk = stringToPrecomputedChunk(escapeTextForBrowser(styleName.replace(uppercasePattern, "-$1").toLowerCase().replace(msPattern, "-ms-"))), styleNameCache.set(styleName, nameChunk)), styleValue = "number" === typeof styleValue ? 0 === styleValue || unitlessNumbers.has(styleName) ? stringToChunk("" + styleValue) : stringToChunk(styleValue + "px") : stringToChunk(escapeTextForBrowser(("" + styleValue).trim()));
				isFirst ? (isFirst = !1, target.push(styleAttributeStart, nameChunk, styleAssign, styleValue)) : target.push(styleSeparator, nameChunk, styleAssign, styleValue);
			}
		}
		isFirst || target.push(attributeEnd);
	}
	var attributeSeparator = stringToPrecomputedChunk(" ");
	var attributeAssign = stringToPrecomputedChunk("=\"");
	var attributeEnd = stringToPrecomputedChunk("\"");
	var attributeEmptyString = stringToPrecomputedChunk("=\"\"");
	function pushBooleanAttribute(target, name, value) {
		value && "function" !== typeof value && "symbol" !== typeof value && target.push(attributeSeparator, stringToChunk(name), attributeEmptyString);
	}
	function pushStringAttribute(target, name, value) {
		"function" !== typeof value && "symbol" !== typeof value && "boolean" !== typeof value && target.push(attributeSeparator, stringToChunk(name), attributeAssign, stringToChunk(escapeTextForBrowser(value)), attributeEnd);
	}
	var actionJavaScriptURL = stringToPrecomputedChunk(escapeTextForBrowser("javascript:throw new Error('React form unexpectedly submitted.')"));
	var startHiddenInputChunk = stringToPrecomputedChunk("<input type=\"hidden\"");
	function pushAdditionalFormField(value, key) {
		this.push(startHiddenInputChunk);
		validateAdditionalFormField(value);
		pushStringAttribute(this, "name", key);
		pushStringAttribute(this, "value", value);
		this.push(endOfStartTagSelfClosing);
	}
	function validateAdditionalFormField(value) {
		if ("string" !== typeof value) throw Error(formatProdErrorMessage(480));
	}
	function getCustomFormFields(resumableState, formAction) {
		if ("function" === typeof formAction.$$FORM_ACTION) {
			var id = resumableState.nextFormID++;
			resumableState = resumableState.idPrefix + id;
			try {
				var customFields = formAction.$$FORM_ACTION(resumableState);
				if (customFields) customFields.data?.forEach(validateAdditionalFormField);
				return customFields;
			} catch (x) {
				if ("object" === typeof x && null !== x && "function" === typeof x.then) throw x;
			}
		}
		return null;
	}
	function pushFormActionAttribute(target, resumableState, renderState, formAction, formEncType, formMethod, formTarget, name) {
		var formData = null;
		if ("function" === typeof formAction) {
			var customFields = getCustomFormFields(resumableState, formAction);
			null !== customFields ? (name = customFields.name, formAction = customFields.action || "", formEncType = customFields.encType, formMethod = customFields.method, formTarget = customFields.target, formData = customFields.data) : (target.push(attributeSeparator, stringToChunk("formAction"), attributeAssign, actionJavaScriptURL, attributeEnd), formTarget = formMethod = formEncType = formAction = name = null, injectFormReplayingRuntime(resumableState, renderState));
		}
		null != name && pushAttribute(target, "name", name);
		null != formAction && pushAttribute(target, "formAction", formAction);
		null != formEncType && pushAttribute(target, "formEncType", formEncType);
		null != formMethod && pushAttribute(target, "formMethod", formMethod);
		null != formTarget && pushAttribute(target, "formTarget", formTarget);
		return formData;
	}
	function pushAttribute(target, name, value) {
		switch (name) {
			case "className":
				pushStringAttribute(target, "class", value);
				break;
			case "tabIndex":
				pushStringAttribute(target, "tabindex", value);
				break;
			case "dir":
			case "role":
			case "viewBox":
			case "width":
			case "height":
				pushStringAttribute(target, name, value);
				break;
			case "style":
				pushStyleAttribute(target, value);
				break;
			case "src":
			case "href": if ("" === value) break;
			case "action":
			case "formAction":
				if (null == value || "function" === typeof value || "symbol" === typeof value || "boolean" === typeof value) break;
				value = sanitizeURL("" + value);
				target.push(attributeSeparator, stringToChunk(name), attributeAssign, stringToChunk(escapeTextForBrowser(value)), attributeEnd);
				break;
			case "defaultValue":
			case "defaultChecked":
			case "innerHTML":
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "ref": break;
			case "autoFocus":
			case "multiple":
			case "muted":
				pushBooleanAttribute(target, name.toLowerCase(), value);
				break;
			case "xlinkHref":
				if ("function" === typeof value || "symbol" === typeof value || "boolean" === typeof value) break;
				value = sanitizeURL("" + value);
				target.push(attributeSeparator, stringToChunk("xlink:href"), attributeAssign, stringToChunk(escapeTextForBrowser(value)), attributeEnd);
				break;
			case "contentEditable":
			case "spellCheck":
			case "draggable":
			case "value":
			case "autoReverse":
			case "externalResourcesRequired":
			case "focusable":
			case "preserveAlpha":
				"function" !== typeof value && "symbol" !== typeof value && target.push(attributeSeparator, stringToChunk(name), attributeAssign, stringToChunk(escapeTextForBrowser(value)), attributeEnd);
				break;
			case "inert":
			case "allowFullScreen":
			case "async":
			case "autoPlay":
			case "controls":
			case "credentialless":
			case "default":
			case "defer":
			case "disabled":
			case "disablePictureInPicture":
			case "disableRemotePlayback":
			case "formNoValidate":
			case "hidden":
			case "loop":
			case "noModule":
			case "noValidate":
			case "open":
			case "playsInline":
			case "readOnly":
			case "required":
			case "reversed":
			case "scoped":
			case "seamless":
			case "itemScope":
				value && "function" !== typeof value && "symbol" !== typeof value && target.push(attributeSeparator, stringToChunk(name), attributeEmptyString);
				break;
			case "capture":
			case "download":
				!0 === value ? target.push(attributeSeparator, stringToChunk(name), attributeEmptyString) : !1 !== value && "function" !== typeof value && "symbol" !== typeof value && target.push(attributeSeparator, stringToChunk(name), attributeAssign, stringToChunk(escapeTextForBrowser(value)), attributeEnd);
				break;
			case "cols":
			case "rows":
			case "size":
			case "span":
				"function" !== typeof value && "symbol" !== typeof value && !isNaN(value) && 1 <= value && target.push(attributeSeparator, stringToChunk(name), attributeAssign, stringToChunk(escapeTextForBrowser(value)), attributeEnd);
				break;
			case "rowSpan":
			case "start":
				"function" === typeof value || "symbol" === typeof value || isNaN(value) || target.push(attributeSeparator, stringToChunk(name), attributeAssign, stringToChunk(escapeTextForBrowser(value)), attributeEnd);
				break;
			case "xlinkActuate":
				pushStringAttribute(target, "xlink:actuate", value);
				break;
			case "xlinkArcrole":
				pushStringAttribute(target, "xlink:arcrole", value);
				break;
			case "xlinkRole":
				pushStringAttribute(target, "xlink:role", value);
				break;
			case "xlinkShow":
				pushStringAttribute(target, "xlink:show", value);
				break;
			case "xlinkTitle":
				pushStringAttribute(target, "xlink:title", value);
				break;
			case "xlinkType":
				pushStringAttribute(target, "xlink:type", value);
				break;
			case "xmlBase":
				pushStringAttribute(target, "xml:base", value);
				break;
			case "xmlLang":
				pushStringAttribute(target, "xml:lang", value);
				break;
			case "xmlSpace":
				pushStringAttribute(target, "xml:space", value);
				break;
			default: if (!(2 < name.length) || "o" !== name[0] && "O" !== name[0] || "n" !== name[1] && "N" !== name[1]) {
				if (name = aliases.get(name) || name, isAttributeNameSafe(name)) {
					switch (typeof value) {
						case "function":
						case "symbol": return;
						case "boolean":
							var prefix$8 = name.toLowerCase().slice(0, 5);
							if ("data-" !== prefix$8 && "aria-" !== prefix$8) return;
					}
					target.push(attributeSeparator, stringToChunk(name), attributeAssign, stringToChunk(escapeTextForBrowser(value)), attributeEnd);
				}
			}
		}
	}
	var endOfStartTag = stringToPrecomputedChunk(">");
	var endOfStartTagSelfClosing = stringToPrecomputedChunk("/>");
	function pushInnerHTML(target, innerHTML, children) {
		if (null != innerHTML) {
			if (null != children) throw Error(formatProdErrorMessage(60));
			if ("object" !== typeof innerHTML || !("__html" in innerHTML)) throw Error(formatProdErrorMessage(61));
			innerHTML = innerHTML.__html;
			null !== innerHTML && void 0 !== innerHTML && target.push(stringToChunk("" + innerHTML));
		}
	}
	function flattenOptionChildren(children) {
		var content = "";
		React.Children.forEach(children, function(child) {
			null != child && (content += child);
		});
		return content;
	}
	var selectedMarkerAttribute = stringToPrecomputedChunk(" selected=\"\"");
	var formReplayingRuntimeScript = stringToPrecomputedChunk("addEventListener(\"submit\",function(a){if(!a.defaultPrevented){var b=a.target,d=a.submitter,c=b.action,e=d;if(d){var f=d.getAttribute(\"formAction\");null!=f&&(c=f,e=null)}\"javascript:throw new Error('React form unexpectedly submitted.')\"===c&&(a.preventDefault(),a=new FormData(b,e),c=b.ownerDocument||b,(c.$$reactFormReplay=c.$$reactFormReplay||[]).push(b,d,a))}});");
	function injectFormReplayingRuntime(resumableState, renderState) {
		if (0 === (resumableState.instructions & 16)) {
			resumableState.instructions |= 16;
			var preamble = renderState.preamble, bootstrapChunks = renderState.bootstrapChunks;
			(preamble.htmlChunks || preamble.headChunks) && 0 === bootstrapChunks.length ? (bootstrapChunks.push(renderState.startInlineScript), pushCompletedShellIdAttribute(bootstrapChunks, resumableState), bootstrapChunks.push(endOfStartTag, formReplayingRuntimeScript, endInlineScript)) : bootstrapChunks.unshift(renderState.startInlineScript, endOfStartTag, formReplayingRuntimeScript, endInlineScript);
		}
	}
	var formStateMarkerIsMatching = stringToPrecomputedChunk("<!--F!-->");
	var formStateMarkerIsNotMatching = stringToPrecomputedChunk("<!--F-->");
	function pushLinkImpl(target, props) {
		target.push(startChunkForTag("link"));
		for (var propKey in props) if (hasOwnProperty.call(props, propKey)) {
			var propValue = props[propKey];
			if (null != propValue) switch (propKey) {
				case "children":
				case "dangerouslySetInnerHTML": throw Error(formatProdErrorMessage(399, "link"));
				default: pushAttribute(target, propKey, propValue);
			}
		}
		target.push(endOfStartTagSelfClosing);
		return null;
	}
	var styleRegex = /(<\/|<)(s)(tyle)/gi;
	function styleReplacer(match, prefix, s, suffix) {
		return "" + prefix + ("s" === s ? "\\73 " : "\\53 ") + suffix;
	}
	function pushSelfClosing(target, props, tag, formatContext) {
		target.push(startChunkForTag(tag));
		for (var propKey in props) if (hasOwnProperty.call(props, propKey)) {
			var propValue = props[propKey];
			if (null != propValue) switch (propKey) {
				case "children":
				case "dangerouslySetInnerHTML": throw Error(formatProdErrorMessage(399, tag));
				default: pushAttribute(target, propKey, propValue);
			}
		}
		pushViewTransitionAttributes(target, formatContext);
		target.push(endOfStartTagSelfClosing);
		return null;
	}
	function pushTitleImpl(target, props) {
		target.push(startChunkForTag("title"));
		var children = null, innerHTML = null, propKey;
		for (propKey in props) if (hasOwnProperty.call(props, propKey)) {
			var propValue = props[propKey];
			if (null != propValue) switch (propKey) {
				case "children":
					children = propValue;
					break;
				case "dangerouslySetInnerHTML":
					innerHTML = propValue;
					break;
				default: pushAttribute(target, propKey, propValue);
			}
		}
		target.push(endOfStartTag);
		props = Array.isArray(children) ? 2 > children.length ? children[0] : null : children;
		"function" !== typeof props && "symbol" !== typeof props && null !== props && void 0 !== props && target.push(stringToChunk(escapeTextForBrowser("" + props)));
		pushInnerHTML(target, innerHTML, children);
		target.push(endChunkForTag("title"));
		return null;
	}
	var headPreambleContributionChunk = stringToPrecomputedChunk("<!--head-->");
	var bodyPreambleContributionChunk = stringToPrecomputedChunk("<!--body-->");
	var htmlPreambleContributionChunk = stringToPrecomputedChunk("<!--html-->");
	function pushScriptImpl(target, props) {
		target.push(startChunkForTag("script"));
		var children = null, innerHTML = null, propKey;
		for (propKey in props) if (hasOwnProperty.call(props, propKey)) {
			var propValue = props[propKey];
			if (null != propValue) switch (propKey) {
				case "children":
					children = propValue;
					break;
				case "dangerouslySetInnerHTML":
					innerHTML = propValue;
					break;
				default: pushAttribute(target, propKey, propValue);
			}
		}
		target.push(endOfStartTag);
		pushInnerHTML(target, innerHTML, children);
		"string" === typeof children && target.push(stringToChunk(("" + children).replace(scriptRegex, scriptReplacer)));
		target.push(endChunkForTag("script"));
		return null;
	}
	function pushStartSingletonElement(target, props, tag, formatContext) {
		target.push(startChunkForTag(tag));
		var innerHTML = tag = null, propKey;
		for (propKey in props) if (hasOwnProperty.call(props, propKey)) {
			var propValue = props[propKey];
			if (null != propValue) switch (propKey) {
				case "children":
					tag = propValue;
					break;
				case "dangerouslySetInnerHTML":
					innerHTML = propValue;
					break;
				default: pushAttribute(target, propKey, propValue);
			}
		}
		pushViewTransitionAttributes(target, formatContext);
		target.push(endOfStartTag);
		pushInnerHTML(target, innerHTML, tag);
		return tag;
	}
	function pushStartGenericElement(target, props, tag, formatContext) {
		target.push(startChunkForTag(tag));
		var innerHTML = tag = null, propKey;
		for (propKey in props) if (hasOwnProperty.call(props, propKey)) {
			var propValue = props[propKey];
			if (null != propValue) switch (propKey) {
				case "children":
					tag = propValue;
					break;
				case "dangerouslySetInnerHTML":
					innerHTML = propValue;
					break;
				default: pushAttribute(target, propKey, propValue);
			}
		}
		pushViewTransitionAttributes(target, formatContext);
		target.push(endOfStartTag);
		pushInnerHTML(target, innerHTML, tag);
		return "string" === typeof tag ? (target.push(stringToChunk(escapeTextForBrowser(tag))), null) : tag;
	}
	var leadingNewline = stringToPrecomputedChunk("\n");
	var VALID_TAG_REGEX = /^[a-zA-Z][a-zA-Z:_\.\-\d]*$/;
	var validatedTagCache = /* @__PURE__ */ new Map();
	function startChunkForTag(tag) {
		var tagStartChunk = validatedTagCache.get(tag);
		if (void 0 === tagStartChunk) {
			if (!VALID_TAG_REGEX.test(tag)) throw Error(formatProdErrorMessage(65, tag));
			tagStartChunk = stringToPrecomputedChunk("<" + tag);
			validatedTagCache.set(tag, tagStartChunk);
		}
		return tagStartChunk;
	}
	var doctypeChunk = stringToPrecomputedChunk("<!DOCTYPE html>");
	function pushStartInstance(target$jscomp$0, type, props, resumableState, renderState, preambleState, hoistableState, formatContext, textEmbedded) {
		switch (type) {
			case "div":
			case "span":
			case "svg":
			case "path": break;
			case "a":
				target$jscomp$0.push(startChunkForTag("a"));
				var children = null, innerHTML = null, propKey;
				for (propKey in props) if (hasOwnProperty.call(props, propKey)) {
					var propValue = props[propKey];
					if (null != propValue) switch (propKey) {
						case "children":
							children = propValue;
							break;
						case "dangerouslySetInnerHTML":
							innerHTML = propValue;
							break;
						case "href":
							"" === propValue ? pushStringAttribute(target$jscomp$0, "href", "") : pushAttribute(target$jscomp$0, propKey, propValue);
							break;
						default: pushAttribute(target$jscomp$0, propKey, propValue);
					}
				}
				pushViewTransitionAttributes(target$jscomp$0, formatContext);
				target$jscomp$0.push(endOfStartTag);
				pushInnerHTML(target$jscomp$0, innerHTML, children);
				if ("string" === typeof children) {
					target$jscomp$0.push(stringToChunk(escapeTextForBrowser(children)));
					var JSCompiler_inline_result = null;
				} else JSCompiler_inline_result = children;
				return JSCompiler_inline_result;
			case "g":
			case "p":
			case "li": break;
			case "select":
				target$jscomp$0.push(startChunkForTag("select"));
				var children$jscomp$0 = null, innerHTML$jscomp$0 = null, propKey$jscomp$0;
				for (propKey$jscomp$0 in props) if (hasOwnProperty.call(props, propKey$jscomp$0)) {
					var propValue$jscomp$0 = props[propKey$jscomp$0];
					if (null != propValue$jscomp$0) switch (propKey$jscomp$0) {
						case "children":
							children$jscomp$0 = propValue$jscomp$0;
							break;
						case "dangerouslySetInnerHTML":
							innerHTML$jscomp$0 = propValue$jscomp$0;
							break;
						case "defaultValue":
						case "value": break;
						default: pushAttribute(target$jscomp$0, propKey$jscomp$0, propValue$jscomp$0);
					}
				}
				pushViewTransitionAttributes(target$jscomp$0, formatContext);
				target$jscomp$0.push(endOfStartTag);
				pushInnerHTML(target$jscomp$0, innerHTML$jscomp$0, children$jscomp$0);
				return children$jscomp$0;
			case "option":
				var selectedValue = formatContext.selectedValue;
				target$jscomp$0.push(startChunkForTag("option"));
				var children$jscomp$1 = null, value = null, selected = null, innerHTML$jscomp$1 = null, propKey$jscomp$1;
				for (propKey$jscomp$1 in props) if (hasOwnProperty.call(props, propKey$jscomp$1)) {
					var propValue$jscomp$1 = props[propKey$jscomp$1];
					if (null != propValue$jscomp$1) switch (propKey$jscomp$1) {
						case "children":
							children$jscomp$1 = propValue$jscomp$1;
							break;
						case "selected":
							selected = propValue$jscomp$1;
							break;
						case "dangerouslySetInnerHTML":
							innerHTML$jscomp$1 = propValue$jscomp$1;
							break;
						case "value": value = propValue$jscomp$1;
						default: pushAttribute(target$jscomp$0, propKey$jscomp$1, propValue$jscomp$1);
					}
				}
				if (null != selectedValue) {
					var stringValue = null !== value ? "" + value : flattenOptionChildren(children$jscomp$1);
					if (isArrayImpl(selectedValue)) {
						for (var i = 0; i < selectedValue.length; i++) if ("" + selectedValue[i] === stringValue) {
							target$jscomp$0.push(selectedMarkerAttribute);
							break;
						}
					} else "" + selectedValue === stringValue && target$jscomp$0.push(selectedMarkerAttribute);
				} else selected && target$jscomp$0.push(selectedMarkerAttribute);
				target$jscomp$0.push(endOfStartTag);
				pushInnerHTML(target$jscomp$0, innerHTML$jscomp$1, children$jscomp$1);
				return children$jscomp$1;
			case "textarea":
				target$jscomp$0.push(startChunkForTag("textarea"));
				var value$jscomp$0 = null, defaultValue = null, children$jscomp$2 = null, propKey$jscomp$2;
				for (propKey$jscomp$2 in props) if (hasOwnProperty.call(props, propKey$jscomp$2)) {
					var propValue$jscomp$2 = props[propKey$jscomp$2];
					if (null != propValue$jscomp$2) switch (propKey$jscomp$2) {
						case "children":
							children$jscomp$2 = propValue$jscomp$2;
							break;
						case "value":
							value$jscomp$0 = propValue$jscomp$2;
							break;
						case "defaultValue":
							defaultValue = propValue$jscomp$2;
							break;
						case "dangerouslySetInnerHTML": throw Error(formatProdErrorMessage(91));
						default: pushAttribute(target$jscomp$0, propKey$jscomp$2, propValue$jscomp$2);
					}
				}
				null === value$jscomp$0 && null !== defaultValue && (value$jscomp$0 = defaultValue);
				pushViewTransitionAttributes(target$jscomp$0, formatContext);
				target$jscomp$0.push(endOfStartTag);
				if (null != children$jscomp$2) {
					if (null != value$jscomp$0) throw Error(formatProdErrorMessage(92));
					if (isArrayImpl(children$jscomp$2)) {
						if (1 < children$jscomp$2.length) throw Error(formatProdErrorMessage(93));
						value$jscomp$0 = "" + children$jscomp$2[0];
					}
					value$jscomp$0 = "" + children$jscomp$2;
				}
				"string" === typeof value$jscomp$0 && "\n" === value$jscomp$0[0] && target$jscomp$0.push(leadingNewline);
				null !== value$jscomp$0 && target$jscomp$0.push(stringToChunk(escapeTextForBrowser("" + value$jscomp$0)));
				return null;
			case "input":
				target$jscomp$0.push(startChunkForTag("input"));
				var name = null, formAction = null, formEncType = null, formMethod = null, formTarget = null, value$jscomp$1 = null, defaultValue$jscomp$0 = null, checked = null, defaultChecked = null, propKey$jscomp$3;
				for (propKey$jscomp$3 in props) if (hasOwnProperty.call(props, propKey$jscomp$3)) {
					var propValue$jscomp$3 = props[propKey$jscomp$3];
					if (null != propValue$jscomp$3) switch (propKey$jscomp$3) {
						case "children":
						case "dangerouslySetInnerHTML": throw Error(formatProdErrorMessage(399, "input"));
						case "name":
							name = propValue$jscomp$3;
							break;
						case "formAction":
							formAction = propValue$jscomp$3;
							break;
						case "formEncType":
							formEncType = propValue$jscomp$3;
							break;
						case "formMethod":
							formMethod = propValue$jscomp$3;
							break;
						case "formTarget":
							formTarget = propValue$jscomp$3;
							break;
						case "defaultChecked":
							defaultChecked = propValue$jscomp$3;
							break;
						case "defaultValue":
							defaultValue$jscomp$0 = propValue$jscomp$3;
							break;
						case "checked":
							checked = propValue$jscomp$3;
							break;
						case "value":
							value$jscomp$1 = propValue$jscomp$3;
							break;
						default: pushAttribute(target$jscomp$0, propKey$jscomp$3, propValue$jscomp$3);
					}
				}
				var formData = pushFormActionAttribute(target$jscomp$0, resumableState, renderState, formAction, formEncType, formMethod, formTarget, name);
				null !== checked ? pushBooleanAttribute(target$jscomp$0, "checked", checked) : null !== defaultChecked && pushBooleanAttribute(target$jscomp$0, "checked", defaultChecked);
				null !== value$jscomp$1 ? pushAttribute(target$jscomp$0, "value", value$jscomp$1) : null !== defaultValue$jscomp$0 && pushAttribute(target$jscomp$0, "value", defaultValue$jscomp$0);
				pushViewTransitionAttributes(target$jscomp$0, formatContext);
				target$jscomp$0.push(endOfStartTagSelfClosing);
				formData?.forEach(pushAdditionalFormField, target$jscomp$0);
				return null;
			case "button":
				target$jscomp$0.push(startChunkForTag("button"));
				var children$jscomp$3 = null, innerHTML$jscomp$2 = null, name$jscomp$0 = null, formAction$jscomp$0 = null, formEncType$jscomp$0 = null, formMethod$jscomp$0 = null, formTarget$jscomp$0 = null, propKey$jscomp$4;
				for (propKey$jscomp$4 in props) if (hasOwnProperty.call(props, propKey$jscomp$4)) {
					var propValue$jscomp$4 = props[propKey$jscomp$4];
					if (null != propValue$jscomp$4) switch (propKey$jscomp$4) {
						case "children":
							children$jscomp$3 = propValue$jscomp$4;
							break;
						case "dangerouslySetInnerHTML":
							innerHTML$jscomp$2 = propValue$jscomp$4;
							break;
						case "name":
							name$jscomp$0 = propValue$jscomp$4;
							break;
						case "formAction":
							formAction$jscomp$0 = propValue$jscomp$4;
							break;
						case "formEncType":
							formEncType$jscomp$0 = propValue$jscomp$4;
							break;
						case "formMethod":
							formMethod$jscomp$0 = propValue$jscomp$4;
							break;
						case "formTarget":
							formTarget$jscomp$0 = propValue$jscomp$4;
							break;
						default: pushAttribute(target$jscomp$0, propKey$jscomp$4, propValue$jscomp$4);
					}
				}
				var formData$jscomp$0 = pushFormActionAttribute(target$jscomp$0, resumableState, renderState, formAction$jscomp$0, formEncType$jscomp$0, formMethod$jscomp$0, formTarget$jscomp$0, name$jscomp$0);
				pushViewTransitionAttributes(target$jscomp$0, formatContext);
				target$jscomp$0.push(endOfStartTag);
				formData$jscomp$0?.forEach(pushAdditionalFormField, target$jscomp$0);
				pushInnerHTML(target$jscomp$0, innerHTML$jscomp$2, children$jscomp$3);
				if ("string" === typeof children$jscomp$3) {
					target$jscomp$0.push(stringToChunk(escapeTextForBrowser(children$jscomp$3)));
					var JSCompiler_inline_result$jscomp$0 = null;
				} else JSCompiler_inline_result$jscomp$0 = children$jscomp$3;
				return JSCompiler_inline_result$jscomp$0;
			case "form":
				target$jscomp$0.push(startChunkForTag("form"));
				var children$jscomp$4 = null, innerHTML$jscomp$3 = null, formAction$jscomp$1 = null, formEncType$jscomp$1 = null, formMethod$jscomp$1 = null, formTarget$jscomp$1 = null, propKey$jscomp$5;
				for (propKey$jscomp$5 in props) if (hasOwnProperty.call(props, propKey$jscomp$5)) {
					var propValue$jscomp$5 = props[propKey$jscomp$5];
					if (null != propValue$jscomp$5) switch (propKey$jscomp$5) {
						case "children":
							children$jscomp$4 = propValue$jscomp$5;
							break;
						case "dangerouslySetInnerHTML":
							innerHTML$jscomp$3 = propValue$jscomp$5;
							break;
						case "action":
							formAction$jscomp$1 = propValue$jscomp$5;
							break;
						case "encType":
							formEncType$jscomp$1 = propValue$jscomp$5;
							break;
						case "method":
							formMethod$jscomp$1 = propValue$jscomp$5;
							break;
						case "target":
							formTarget$jscomp$1 = propValue$jscomp$5;
							break;
						default: pushAttribute(target$jscomp$0, propKey$jscomp$5, propValue$jscomp$5);
					}
				}
				var formData$jscomp$1 = null, formActionName = null;
				if ("function" === typeof formAction$jscomp$1) {
					var customFields = getCustomFormFields(resumableState, formAction$jscomp$1);
					null !== customFields ? (formAction$jscomp$1 = customFields.action || "", formEncType$jscomp$1 = customFields.encType, formMethod$jscomp$1 = customFields.method, formTarget$jscomp$1 = customFields.target, formData$jscomp$1 = customFields.data, formActionName = customFields.name) : (target$jscomp$0.push(attributeSeparator, stringToChunk("action"), attributeAssign, actionJavaScriptURL, attributeEnd), formTarget$jscomp$1 = formMethod$jscomp$1 = formEncType$jscomp$1 = formAction$jscomp$1 = null, injectFormReplayingRuntime(resumableState, renderState));
				}
				null != formAction$jscomp$1 && pushAttribute(target$jscomp$0, "action", formAction$jscomp$1);
				null != formEncType$jscomp$1 && pushAttribute(target$jscomp$0, "encType", formEncType$jscomp$1);
				null != formMethod$jscomp$1 && pushAttribute(target$jscomp$0, "method", formMethod$jscomp$1);
				null != formTarget$jscomp$1 && pushAttribute(target$jscomp$0, "target", formTarget$jscomp$1);
				pushViewTransitionAttributes(target$jscomp$0, formatContext);
				target$jscomp$0.push(endOfStartTag);
				null !== formActionName && (target$jscomp$0.push(startHiddenInputChunk), pushStringAttribute(target$jscomp$0, "name", formActionName), target$jscomp$0.push(endOfStartTagSelfClosing), formData$jscomp$1?.forEach(pushAdditionalFormField, target$jscomp$0));
				pushInnerHTML(target$jscomp$0, innerHTML$jscomp$3, children$jscomp$4);
				if ("string" === typeof children$jscomp$4) {
					target$jscomp$0.push(stringToChunk(escapeTextForBrowser(children$jscomp$4)));
					var JSCompiler_inline_result$jscomp$1 = null;
				} else JSCompiler_inline_result$jscomp$1 = children$jscomp$4;
				return JSCompiler_inline_result$jscomp$1;
			case "menuitem":
				target$jscomp$0.push(startChunkForTag("menuitem"));
				for (var propKey$jscomp$6 in props) if (hasOwnProperty.call(props, propKey$jscomp$6)) {
					var propValue$jscomp$6 = props[propKey$jscomp$6];
					if (null != propValue$jscomp$6) switch (propKey$jscomp$6) {
						case "children":
						case "dangerouslySetInnerHTML": throw Error(formatProdErrorMessage(400));
						default: pushAttribute(target$jscomp$0, propKey$jscomp$6, propValue$jscomp$6);
					}
				}
				pushViewTransitionAttributes(target$jscomp$0, formatContext);
				target$jscomp$0.push(endOfStartTag);
				return null;
			case "object":
				target$jscomp$0.push(startChunkForTag("object"));
				var children$jscomp$5 = null, innerHTML$jscomp$4 = null, propKey$jscomp$7;
				for (propKey$jscomp$7 in props) if (hasOwnProperty.call(props, propKey$jscomp$7)) {
					var propValue$jscomp$7 = props[propKey$jscomp$7];
					if (null != propValue$jscomp$7) switch (propKey$jscomp$7) {
						case "children":
							children$jscomp$5 = propValue$jscomp$7;
							break;
						case "dangerouslySetInnerHTML":
							innerHTML$jscomp$4 = propValue$jscomp$7;
							break;
						case "data":
							var sanitizedValue = sanitizeURL("" + propValue$jscomp$7);
							if ("" === sanitizedValue) break;
							target$jscomp$0.push(attributeSeparator, stringToChunk("data"), attributeAssign, stringToChunk(escapeTextForBrowser(sanitizedValue)), attributeEnd);
							break;
						default: pushAttribute(target$jscomp$0, propKey$jscomp$7, propValue$jscomp$7);
					}
				}
				pushViewTransitionAttributes(target$jscomp$0, formatContext);
				target$jscomp$0.push(endOfStartTag);
				pushInnerHTML(target$jscomp$0, innerHTML$jscomp$4, children$jscomp$5);
				if ("string" === typeof children$jscomp$5) {
					target$jscomp$0.push(stringToChunk(escapeTextForBrowser(children$jscomp$5)));
					var JSCompiler_inline_result$jscomp$2 = null;
				} else JSCompiler_inline_result$jscomp$2 = children$jscomp$5;
				return JSCompiler_inline_result$jscomp$2;
			case "title":
				var noscriptTagInScope = formatContext.tagScope & 1, isFallback = formatContext.tagScope & 4;
				if (4 === formatContext.insertionMode || noscriptTagInScope || null != props.itemProp) var JSCompiler_inline_result$jscomp$3 = pushTitleImpl(target$jscomp$0, props);
				else isFallback ? JSCompiler_inline_result$jscomp$3 = null : (pushTitleImpl(renderState.hoistableChunks, props), JSCompiler_inline_result$jscomp$3 = void 0);
				return JSCompiler_inline_result$jscomp$3;
			case "link":
				var noscriptTagInScope$jscomp$0 = formatContext.tagScope & 1, isFallback$jscomp$0 = formatContext.tagScope & 4, rel = props.rel, href = props.href, precedence = props.precedence;
				if (4 === formatContext.insertionMode || noscriptTagInScope$jscomp$0 || null != props.itemProp || "string" !== typeof rel || "string" !== typeof href || "" === href) {
					pushLinkImpl(target$jscomp$0, props);
					var JSCompiler_inline_result$jscomp$4 = null;
				} else if ("stylesheet" === props.rel) if ("string" !== typeof precedence || null != props.disabled || props.onLoad || props.onError) JSCompiler_inline_result$jscomp$4 = pushLinkImpl(target$jscomp$0, props);
				else {
					var styleQueue = renderState.styles.get(precedence), resourceState = resumableState.styleResources.hasOwnProperty(href) ? resumableState.styleResources[href] : void 0;
					if (null !== resourceState) {
						resumableState.styleResources[href] = null;
						styleQueue || (styleQueue = {
							precedence: stringToChunk(escapeTextForBrowser(precedence)),
							rules: [],
							hrefs: [],
							sheets: /* @__PURE__ */ new Map()
						}, renderState.styles.set(precedence, styleQueue));
						var resource = {
							state: 0,
							props: assign({}, props, {
								"data-precedence": props.precedence,
								precedence: null
							})
						};
						if (resourceState) {
							2 === resourceState.length && adoptPreloadCredentials(resource.props, resourceState);
							var preloadResource = renderState.preloads.stylesheets.get(href);
							preloadResource && 0 < preloadResource.length ? preloadResource.length = 0 : resource.state = 1;
						}
						styleQueue.sheets.set(href, resource);
						hoistableState && hoistableState.stylesheets.add(resource);
					} else if (styleQueue) {
						var resource$9 = styleQueue.sheets.get(href);
						resource$9 && hoistableState && hoistableState.stylesheets.add(resource$9);
					}
					textEmbedded && target$jscomp$0.push(textSeparator);
					JSCompiler_inline_result$jscomp$4 = null;
				}
				else props.onLoad || props.onError ? JSCompiler_inline_result$jscomp$4 = pushLinkImpl(target$jscomp$0, props) : (textEmbedded && target$jscomp$0.push(textSeparator), JSCompiler_inline_result$jscomp$4 = isFallback$jscomp$0 ? null : pushLinkImpl(renderState.hoistableChunks, props));
				return JSCompiler_inline_result$jscomp$4;
			case "script":
				var noscriptTagInScope$jscomp$1 = formatContext.tagScope & 1, asyncProp = props.async;
				if ("string" !== typeof props.src || !props.src || !asyncProp || "function" === typeof asyncProp || "symbol" === typeof asyncProp || props.onLoad || props.onError || 4 === formatContext.insertionMode || noscriptTagInScope$jscomp$1 || null != props.itemProp) var JSCompiler_inline_result$jscomp$5 = pushScriptImpl(target$jscomp$0, props);
				else {
					var key = props.src;
					if ("module" === props.type) {
						var resources = resumableState.moduleScriptResources;
						var preloads = renderState.preloads.moduleScripts;
					} else resources = resumableState.scriptResources, preloads = renderState.preloads.scripts;
					var resourceState$jscomp$0 = resources.hasOwnProperty(key) ? resources[key] : void 0;
					if (null !== resourceState$jscomp$0) {
						resources[key] = null;
						var scriptProps = props;
						if (resourceState$jscomp$0) {
							2 === resourceState$jscomp$0.length && (scriptProps = assign({}, props), adoptPreloadCredentials(scriptProps, resourceState$jscomp$0));
							var preloadResource$jscomp$0 = preloads.get(key);
							preloadResource$jscomp$0 && (preloadResource$jscomp$0.length = 0);
						}
						var resource$jscomp$0 = [];
						renderState.scripts.add(resource$jscomp$0);
						pushScriptImpl(resource$jscomp$0, scriptProps);
					}
					textEmbedded && target$jscomp$0.push(textSeparator);
					JSCompiler_inline_result$jscomp$5 = null;
				}
				return JSCompiler_inline_result$jscomp$5;
			case "style":
				var noscriptTagInScope$jscomp$2 = formatContext.tagScope & 1, precedence$jscomp$0 = props.precedence, href$jscomp$0 = props.href, nonce = props.nonce;
				if (4 === formatContext.insertionMode || noscriptTagInScope$jscomp$2 || null != props.itemProp || "string" !== typeof precedence$jscomp$0 || "string" !== typeof href$jscomp$0 || "" === href$jscomp$0) {
					target$jscomp$0.push(startChunkForTag("style"));
					var children$jscomp$6 = null, innerHTML$jscomp$5 = null, propKey$jscomp$8;
					for (propKey$jscomp$8 in props) if (hasOwnProperty.call(props, propKey$jscomp$8)) {
						var propValue$jscomp$8 = props[propKey$jscomp$8];
						if (null != propValue$jscomp$8) switch (propKey$jscomp$8) {
							case "children":
								children$jscomp$6 = propValue$jscomp$8;
								break;
							case "dangerouslySetInnerHTML":
								innerHTML$jscomp$5 = propValue$jscomp$8;
								break;
							default: pushAttribute(target$jscomp$0, propKey$jscomp$8, propValue$jscomp$8);
						}
					}
					target$jscomp$0.push(endOfStartTag);
					var child = Array.isArray(children$jscomp$6) ? 2 > children$jscomp$6.length ? children$jscomp$6[0] : null : children$jscomp$6;
					"function" !== typeof child && "symbol" !== typeof child && null !== child && void 0 !== child && target$jscomp$0.push(stringToChunk(("" + child).replace(styleRegex, styleReplacer)));
					pushInnerHTML(target$jscomp$0, innerHTML$jscomp$5, children$jscomp$6);
					target$jscomp$0.push(endChunkForTag("style"));
					var JSCompiler_inline_result$jscomp$6 = null;
				} else {
					var styleQueue$jscomp$0 = renderState.styles.get(precedence$jscomp$0);
					if (null !== (resumableState.styleResources.hasOwnProperty(href$jscomp$0) ? resumableState.styleResources[href$jscomp$0] : void 0)) {
						resumableState.styleResources[href$jscomp$0] = null;
						styleQueue$jscomp$0 || (styleQueue$jscomp$0 = {
							precedence: stringToChunk(escapeTextForBrowser(precedence$jscomp$0)),
							rules: [],
							hrefs: [],
							sheets: /* @__PURE__ */ new Map()
						}, renderState.styles.set(precedence$jscomp$0, styleQueue$jscomp$0));
						var nonceStyle = renderState.nonce.style;
						if (!nonceStyle || nonceStyle === nonce) {
							styleQueue$jscomp$0.hrefs.push(stringToChunk(escapeTextForBrowser(href$jscomp$0)));
							var target = styleQueue$jscomp$0.rules, children$jscomp$7 = null, innerHTML$jscomp$6 = null, propKey$jscomp$9;
							for (propKey$jscomp$9 in props) if (hasOwnProperty.call(props, propKey$jscomp$9)) {
								var propValue$jscomp$9 = props[propKey$jscomp$9];
								if (null != propValue$jscomp$9) switch (propKey$jscomp$9) {
									case "children":
										children$jscomp$7 = propValue$jscomp$9;
										break;
									case "dangerouslySetInnerHTML": innerHTML$jscomp$6 = propValue$jscomp$9;
								}
							}
							var child$jscomp$0 = Array.isArray(children$jscomp$7) ? 2 > children$jscomp$7.length ? children$jscomp$7[0] : null : children$jscomp$7;
							"function" !== typeof child$jscomp$0 && "symbol" !== typeof child$jscomp$0 && null !== child$jscomp$0 && void 0 !== child$jscomp$0 && target.push(stringToChunk(("" + child$jscomp$0).replace(styleRegex, styleReplacer)));
							pushInnerHTML(target, innerHTML$jscomp$6, children$jscomp$7);
						}
					}
					styleQueue$jscomp$0 && hoistableState && hoistableState.styles.add(styleQueue$jscomp$0);
					textEmbedded && target$jscomp$0.push(textSeparator);
					JSCompiler_inline_result$jscomp$6 = void 0;
				}
				return JSCompiler_inline_result$jscomp$6;
			case "meta":
				var noscriptTagInScope$jscomp$3 = formatContext.tagScope & 1, isFallback$jscomp$1 = formatContext.tagScope & 4;
				if (4 === formatContext.insertionMode || noscriptTagInScope$jscomp$3 || null != props.itemProp) var JSCompiler_inline_result$jscomp$7 = pushSelfClosing(target$jscomp$0, props, "meta", formatContext);
				else textEmbedded && target$jscomp$0.push(textSeparator), JSCompiler_inline_result$jscomp$7 = isFallback$jscomp$1 ? null : "string" === typeof props.charSet ? pushSelfClosing(renderState.charsetChunks, props, "meta", formatContext) : "viewport" === props.name ? pushSelfClosing(renderState.viewportChunks, props, "meta", formatContext) : pushSelfClosing(renderState.hoistableChunks, props, "meta", formatContext);
				return JSCompiler_inline_result$jscomp$7;
			case "listing":
			case "pre":
				target$jscomp$0.push(startChunkForTag(type));
				var children$jscomp$8 = null, innerHTML$jscomp$7 = null, propKey$jscomp$10;
				for (propKey$jscomp$10 in props) if (hasOwnProperty.call(props, propKey$jscomp$10)) {
					var propValue$jscomp$10 = props[propKey$jscomp$10];
					if (null != propValue$jscomp$10) switch (propKey$jscomp$10) {
						case "children":
							children$jscomp$8 = propValue$jscomp$10;
							break;
						case "dangerouslySetInnerHTML":
							innerHTML$jscomp$7 = propValue$jscomp$10;
							break;
						default: pushAttribute(target$jscomp$0, propKey$jscomp$10, propValue$jscomp$10);
					}
				}
				pushViewTransitionAttributes(target$jscomp$0, formatContext);
				target$jscomp$0.push(endOfStartTag);
				if (null != innerHTML$jscomp$7) {
					if (null != children$jscomp$8) throw Error(formatProdErrorMessage(60));
					if ("object" !== typeof innerHTML$jscomp$7 || !("__html" in innerHTML$jscomp$7)) throw Error(formatProdErrorMessage(61));
					var html = innerHTML$jscomp$7.__html;
					null !== html && void 0 !== html && ("string" === typeof html && 0 < html.length && "\n" === html[0] ? target$jscomp$0.push(leadingNewline, stringToChunk(html)) : target$jscomp$0.push(stringToChunk("" + html)));
				}
				"string" === typeof children$jscomp$8 && "\n" === children$jscomp$8[0] && target$jscomp$0.push(leadingNewline);
				return children$jscomp$8;
			case "img":
				var pictureOrNoScriptTagInScope = formatContext.tagScope & 3, src = props.src, srcSet = props.srcSet;
				if (!("lazy" === props.loading || !src && !srcSet || "string" !== typeof src && null != src || "string" !== typeof srcSet && null != srcSet || "low" === props.fetchPriority || pictureOrNoScriptTagInScope) && ("string" !== typeof src || ":" !== src[4] || "d" !== src[0] && "D" !== src[0] || "a" !== src[1] && "A" !== src[1] || "t" !== src[2] && "T" !== src[2] || "a" !== src[3] && "A" !== src[3]) && ("string" !== typeof srcSet || ":" !== srcSet[4] || "d" !== srcSet[0] && "D" !== srcSet[0] || "a" !== srcSet[1] && "A" !== srcSet[1] || "t" !== srcSet[2] && "T" !== srcSet[2] || "a" !== srcSet[3] && "A" !== srcSet[3])) {
					null !== hoistableState && formatContext.tagScope & 64 && (hoistableState.suspenseyImages = !0);
					var sizes = "string" === typeof props.sizes ? props.sizes : void 0, key$jscomp$0 = srcSet ? srcSet + "\n" + (sizes || "") : src, promotablePreloads = renderState.preloads.images, resource$jscomp$1 = promotablePreloads.get(key$jscomp$0);
					if (resource$jscomp$1) {
						if ("high" === props.fetchPriority || 10 > renderState.highImagePreloads.size) promotablePreloads.delete(key$jscomp$0), renderState.highImagePreloads.add(resource$jscomp$1);
					} else if (!resumableState.imageResources.hasOwnProperty(key$jscomp$0)) {
						resumableState.imageResources[key$jscomp$0] = PRELOAD_NO_CREDS;
						var input = props.crossOrigin;
						var JSCompiler_inline_result$jscomp$8 = "string" === typeof input ? "use-credentials" === input ? input : "" : void 0;
						var headers = renderState.headers, header;
						headers && 0 < headers.remainingCapacity && "string" !== typeof props.srcSet && ("high" === props.fetchPriority || 500 > headers.highImagePreloads.length) && (header = getPreloadAsHeader(src, "image", {
							imageSrcSet: props.srcSet,
							imageSizes: props.sizes,
							crossOrigin: JSCompiler_inline_result$jscomp$8,
							integrity: props.integrity,
							nonce: props.nonce,
							type: props.type,
							fetchPriority: props.fetchPriority,
							referrerPolicy: props.referrerPolicy
						}), 0 <= (headers.remainingCapacity -= header.length + 2)) ? (renderState.resets.image[key$jscomp$0] = PRELOAD_NO_CREDS, headers.highImagePreloads && (headers.highImagePreloads += ", "), headers.highImagePreloads += header) : (resource$jscomp$1 = [], pushLinkImpl(resource$jscomp$1, {
							rel: "preload",
							as: "image",
							href: srcSet ? void 0 : src,
							imageSrcSet: srcSet,
							imageSizes: sizes,
							crossOrigin: JSCompiler_inline_result$jscomp$8,
							integrity: props.integrity,
							type: props.type,
							fetchPriority: props.fetchPriority,
							referrerPolicy: props.referrerPolicy
						}), "high" === props.fetchPriority || 10 > renderState.highImagePreloads.size ? renderState.highImagePreloads.add(resource$jscomp$1) : (renderState.bulkPreloads.add(resource$jscomp$1), promotablePreloads.set(key$jscomp$0, resource$jscomp$1)));
					}
				}
				return pushSelfClosing(target$jscomp$0, props, "img", formatContext);
			case "base":
			case "area":
			case "br":
			case "col":
			case "embed":
			case "hr":
			case "keygen":
			case "param":
			case "source":
			case "track":
			case "wbr": return pushSelfClosing(target$jscomp$0, props, type, formatContext);
			case "annotation-xml":
			case "color-profile":
			case "font-face":
			case "font-face-src":
			case "font-face-uri":
			case "font-face-format":
			case "font-face-name":
			case "missing-glyph": break;
			case "head":
				if (2 > formatContext.insertionMode) {
					var preamble = preambleState || renderState.preamble;
					if (preamble.headChunks) throw Error(formatProdErrorMessage(545, "`<head>`"));
					null !== preambleState && target$jscomp$0.push(headPreambleContributionChunk);
					preamble.headChunks = [];
					var JSCompiler_inline_result$jscomp$9 = pushStartSingletonElement(preamble.headChunks, props, "head", formatContext);
				} else JSCompiler_inline_result$jscomp$9 = pushStartGenericElement(target$jscomp$0, props, "head", formatContext);
				return JSCompiler_inline_result$jscomp$9;
			case "body":
				if (2 > formatContext.insertionMode) {
					var preamble$jscomp$0 = preambleState || renderState.preamble;
					if (preamble$jscomp$0.bodyChunks) throw Error(formatProdErrorMessage(545, "`<body>`"));
					null !== preambleState && target$jscomp$0.push(bodyPreambleContributionChunk);
					preamble$jscomp$0.bodyChunks = [];
					var JSCompiler_inline_result$jscomp$10 = pushStartSingletonElement(preamble$jscomp$0.bodyChunks, props, "body", formatContext);
				} else JSCompiler_inline_result$jscomp$10 = pushStartGenericElement(target$jscomp$0, props, "body", formatContext);
				return JSCompiler_inline_result$jscomp$10;
			case "html":
				if (0 === formatContext.insertionMode) {
					var preamble$jscomp$1 = preambleState || renderState.preamble;
					if (preamble$jscomp$1.htmlChunks) throw Error(formatProdErrorMessage(545, "`<html>`"));
					null !== preambleState && target$jscomp$0.push(htmlPreambleContributionChunk);
					preamble$jscomp$1.htmlChunks = [doctypeChunk];
					var JSCompiler_inline_result$jscomp$11 = pushStartSingletonElement(preamble$jscomp$1.htmlChunks, props, "html", formatContext);
				} else JSCompiler_inline_result$jscomp$11 = pushStartGenericElement(target$jscomp$0, props, "html", formatContext);
				return JSCompiler_inline_result$jscomp$11;
			default: if (-1 !== type.indexOf("-")) {
				target$jscomp$0.push(startChunkForTag(type));
				var children$jscomp$9 = null, innerHTML$jscomp$8 = null, propKey$jscomp$11;
				for (propKey$jscomp$11 in props) if (hasOwnProperty.call(props, propKey$jscomp$11)) {
					var propValue$jscomp$11 = props[propKey$jscomp$11];
					if (null != propValue$jscomp$11) {
						var attributeName = propKey$jscomp$11;
						switch (propKey$jscomp$11) {
							case "children":
								children$jscomp$9 = propValue$jscomp$11;
								break;
							case "dangerouslySetInnerHTML":
								innerHTML$jscomp$8 = propValue$jscomp$11;
								break;
							case "style":
								pushStyleAttribute(target$jscomp$0, propValue$jscomp$11);
								break;
							case "suppressContentEditableWarning":
							case "suppressHydrationWarning":
							case "ref": break;
							case "className": attributeName = "class";
							default: if (isAttributeNameSafe(propKey$jscomp$11) && "function" !== typeof propValue$jscomp$11 && "symbol" !== typeof propValue$jscomp$11 && !1 !== propValue$jscomp$11) {
								if (!0 === propValue$jscomp$11) propValue$jscomp$11 = "";
								else if ("object" === typeof propValue$jscomp$11) continue;
								target$jscomp$0.push(attributeSeparator, stringToChunk(attributeName), attributeAssign, stringToChunk(escapeTextForBrowser(propValue$jscomp$11)), attributeEnd);
							}
						}
					}
				}
				pushViewTransitionAttributes(target$jscomp$0, formatContext);
				target$jscomp$0.push(endOfStartTag);
				pushInnerHTML(target$jscomp$0, innerHTML$jscomp$8, children$jscomp$9);
				return children$jscomp$9;
			}
		}
		return pushStartGenericElement(target$jscomp$0, props, type, formatContext);
	}
	var endTagCache = /* @__PURE__ */ new Map();
	function endChunkForTag(tag) {
		var chunk = endTagCache.get(tag);
		void 0 === chunk && (chunk = stringToPrecomputedChunk("</" + tag + ">"), endTagCache.set(tag, chunk));
		return chunk;
	}
	function hoistPreambleState(renderState, preambleState) {
		renderState = renderState.preamble;
		null === renderState.htmlChunks && preambleState.htmlChunks && (renderState.htmlChunks = preambleState.htmlChunks);
		null === renderState.headChunks && preambleState.headChunks && (renderState.headChunks = preambleState.headChunks);
		null === renderState.bodyChunks && preambleState.bodyChunks && (renderState.bodyChunks = preambleState.bodyChunks);
	}
	function writeBootstrap(destination, renderState) {
		renderState = renderState.bootstrapChunks;
		for (var i = 0; i < renderState.length - 1; i++) writeChunk(destination, renderState[i]);
		return i < renderState.length ? (i = renderState[i], renderState.length = 0, writeChunkAndReturn(destination, i)) : !0;
	}
	var shellTimeRuntimeScript = stringToPrecomputedChunk("requestAnimationFrame(function(){$RT=performance.now()});");
	var placeholder1 = stringToPrecomputedChunk("<template id=\"");
	var placeholder2 = stringToPrecomputedChunk("\"></template>");
	var startActivityBoundary = stringToPrecomputedChunk("<!--&-->");
	var endActivityBoundary = stringToPrecomputedChunk("<!--/&-->");
	var startCompletedSuspenseBoundary = stringToPrecomputedChunk("<!--$-->");
	var startPendingSuspenseBoundary1 = stringToPrecomputedChunk("<!--$?--><template id=\"");
	var startPendingSuspenseBoundary2 = stringToPrecomputedChunk("\"></template>");
	var startClientRenderedSuspenseBoundary = stringToPrecomputedChunk("<!--$!-->");
	var endSuspenseBoundary = stringToPrecomputedChunk("<!--/$-->");
	var clientRenderedSuspenseBoundaryError1 = stringToPrecomputedChunk("<template");
	var clientRenderedSuspenseBoundaryErrorAttrInterstitial = stringToPrecomputedChunk("\"");
	var clientRenderedSuspenseBoundaryError1A = stringToPrecomputedChunk(" data-dgst=\"");
	stringToPrecomputedChunk(" data-msg=\"");
	stringToPrecomputedChunk(" data-stck=\"");
	stringToPrecomputedChunk(" data-cstck=\"");
	var clientRenderedSuspenseBoundaryError2 = stringToPrecomputedChunk("></template>");
	function writeStartPendingSuspenseBoundary(destination, renderState, id) {
		writeChunk(destination, startPendingSuspenseBoundary1);
		if (null === id) throw Error(formatProdErrorMessage(395));
		writeChunk(destination, renderState.boundaryPrefix);
		writeChunk(destination, stringToChunk(id.toString(16)));
		return writeChunkAndReturn(destination, startPendingSuspenseBoundary2);
	}
	var startSegmentHTML = stringToPrecomputedChunk("<div hidden id=\"");
	var startSegmentHTML2 = stringToPrecomputedChunk("\">");
	var endSegmentHTML = stringToPrecomputedChunk("</div>");
	var startSegmentSVG = stringToPrecomputedChunk("<svg aria-hidden=\"true\" style=\"display:none\" id=\"");
	var startSegmentSVG2 = stringToPrecomputedChunk("\">");
	var endSegmentSVG = stringToPrecomputedChunk("</svg>");
	var startSegmentMathML = stringToPrecomputedChunk("<math aria-hidden=\"true\" style=\"display:none\" id=\"");
	var startSegmentMathML2 = stringToPrecomputedChunk("\">");
	var endSegmentMathML = stringToPrecomputedChunk("</math>");
	var startSegmentTable = stringToPrecomputedChunk("<table hidden id=\"");
	var startSegmentTable2 = stringToPrecomputedChunk("\">");
	var endSegmentTable = stringToPrecomputedChunk("</table>");
	var startSegmentTableBody = stringToPrecomputedChunk("<table hidden><tbody id=\"");
	var startSegmentTableBody2 = stringToPrecomputedChunk("\">");
	var endSegmentTableBody = stringToPrecomputedChunk("</tbody></table>");
	var startSegmentTableRow = stringToPrecomputedChunk("<table hidden><tr id=\"");
	var startSegmentTableRow2 = stringToPrecomputedChunk("\">");
	var endSegmentTableRow = stringToPrecomputedChunk("</tr></table>");
	var startSegmentColGroup = stringToPrecomputedChunk("<table hidden><colgroup id=\"");
	var startSegmentColGroup2 = stringToPrecomputedChunk("\">");
	var endSegmentColGroup = stringToPrecomputedChunk("</colgroup></table>");
	function writeStartSegment(destination, renderState, formatContext, id) {
		switch (formatContext.insertionMode) {
			case 0:
			case 1:
			case 3:
			case 2: return writeChunk(destination, startSegmentHTML), writeChunk(destination, renderState.segmentPrefix), writeChunk(destination, stringToChunk(id.toString(16))), writeChunkAndReturn(destination, startSegmentHTML2);
			case 4: return writeChunk(destination, startSegmentSVG), writeChunk(destination, renderState.segmentPrefix), writeChunk(destination, stringToChunk(id.toString(16))), writeChunkAndReturn(destination, startSegmentSVG2);
			case 5: return writeChunk(destination, startSegmentMathML), writeChunk(destination, renderState.segmentPrefix), writeChunk(destination, stringToChunk(id.toString(16))), writeChunkAndReturn(destination, startSegmentMathML2);
			case 6: return writeChunk(destination, startSegmentTable), writeChunk(destination, renderState.segmentPrefix), writeChunk(destination, stringToChunk(id.toString(16))), writeChunkAndReturn(destination, startSegmentTable2);
			case 7: return writeChunk(destination, startSegmentTableBody), writeChunk(destination, renderState.segmentPrefix), writeChunk(destination, stringToChunk(id.toString(16))), writeChunkAndReturn(destination, startSegmentTableBody2);
			case 8: return writeChunk(destination, startSegmentTableRow), writeChunk(destination, renderState.segmentPrefix), writeChunk(destination, stringToChunk(id.toString(16))), writeChunkAndReturn(destination, startSegmentTableRow2);
			case 9: return writeChunk(destination, startSegmentColGroup), writeChunk(destination, renderState.segmentPrefix), writeChunk(destination, stringToChunk(id.toString(16))), writeChunkAndReturn(destination, startSegmentColGroup2);
			default: throw Error(formatProdErrorMessage(397));
		}
	}
	function writeEndSegment(destination, formatContext) {
		switch (formatContext.insertionMode) {
			case 0:
			case 1:
			case 3:
			case 2: return writeChunkAndReturn(destination, endSegmentHTML);
			case 4: return writeChunkAndReturn(destination, endSegmentSVG);
			case 5: return writeChunkAndReturn(destination, endSegmentMathML);
			case 6: return writeChunkAndReturn(destination, endSegmentTable);
			case 7: return writeChunkAndReturn(destination, endSegmentTableBody);
			case 8: return writeChunkAndReturn(destination, endSegmentTableRow);
			case 9: return writeChunkAndReturn(destination, endSegmentColGroup);
			default: throw Error(formatProdErrorMessage(397));
		}
	}
	var completeSegmentScript1Full = stringToPrecomputedChunk("$RS=function(a,b){a=document.getElementById(a);b=document.getElementById(b);for(a.parentNode.removeChild(a);a.firstChild;)b.parentNode.insertBefore(a.firstChild,b);b.parentNode.removeChild(b)};$RS(\"");
	var completeSegmentScript1Partial = stringToPrecomputedChunk("$RS(\"");
	var completeSegmentScript2 = stringToPrecomputedChunk("\",\"");
	var completeSegmentScriptEnd = stringToPrecomputedChunk("\")<\/script>");
	stringToPrecomputedChunk("<template data-rsi=\"\" data-sid=\"");
	stringToPrecomputedChunk("\" data-pid=\"");
	var completeBoundaryScriptFunctionOnly = stringToPrecomputedChunk("$RB=[];$RV=function(a){$RT=performance.now();for(var b=0;b<a.length;b+=2){var c=a[b],e=a[b+1];null!==e.parentNode&&e.parentNode.removeChild(e);var f=c.parentNode;if(f){var g=c.previousSibling,h=0;do{if(c&&8===c.nodeType){var d=c.data;if(\"/$\"===d||\"/&\"===d)if(0===h)break;else h--;else\"$\"!==d&&\"$?\"!==d&&\"$~\"!==d&&\"$!\"!==d&&\"&\"!==d||h++}d=c.nextSibling;f.removeChild(c);c=d}while(c);for(;e.firstChild;)f.insertBefore(e.firstChild,c);g.data=\"$\";g._reactRetry&&requestAnimationFrame(g._reactRetry)}}a.length=0};\n$RC=function(a,b){if(b=document.getElementById(b))(a=document.getElementById(a))?(a.previousSibling.data=\"$~\",$RB.push(a,b),2===$RB.length&&(\"number\"!==typeof $RT?requestAnimationFrame($RV.bind(null,$RB)):(a=performance.now(),setTimeout($RV.bind(null,$RB),2300>a&&2E3<a?2300-a:$RT+300-a)))):b.parentNode.removeChild(b)};");
	var completeBoundaryUpgradeToViewTransitionsInstruction = stringToChunk("$RV=function(B,g){function h(a,c){var e=a.getAttribute(c);e&&(c=a.style,l.push(a,c.viewTransitionName,c.viewTransitionClass),\"auto\"!==e&&(c.viewTransitionClass=e),(a=a.getAttribute(\"vt-name\"))||(a=\"_T_\"+N++ +\"_\"),a=CSS.escape(a)!==a?\"r-\"+btoa(a).replace(/=/g,\"\"):a,c.viewTransitionName=a,C=!0)}var C=!1,N=0,l=[];try{var f=document.__reactViewTransition;if(f){f.finished.finally($RV.bind(null,g));return}var m=new Map;for(f=1;f<g.length;f+=2)for(var k=g[f].querySelectorAll(\"[vt-share]\"),d=0;d<k.length;d++){var b=k[d];m.set(b.getAttribute(\"vt-name\"),b)}var u=[];for(k=0;k<g.length;k+=2){var D=g[k],x=D.parentNode;if(x){var v=x.getBoundingClientRect();if(v.left||v.top||v.width||v.height){b=D;for(f=0;b;){if(8===b.nodeType){var t=b.data;if(\"/$\"===t)if(0===f)break;else f--;else\"$\"!==t&&\"$?\"!==t&&\"$~\"!==t&&\"$!\"!==t||f++}else if(1===b.nodeType){d=b;var E=d.getAttribute(\"vt-name\"),y=m.get(E);h(d,y?\"vt-share\":\"vt-exit\");y&&(h(y,\"vt-share\"),m.set(E,null));for(var F=d.querySelectorAll(\"[vt-share]\"),\nz=0;z<F.length;z++){var G=F[z],H=G.getAttribute(\"vt-name\"),I=m.get(H);I&&(h(G,\"vt-share\"),h(I,\"vt-share\"),m.set(H,null))}var J=d.querySelectorAll(\"[vt-parent-exit]\");for(d=0;d<J.length;d++)h(J[d],\"vt-parent-exit\")}b=b.nextSibling}for(var K=g[k+1],n=K.firstElementChild;n;){null!==m.get(n.getAttribute(\"vt-name\"))&&h(n,\"vt-enter\");var L=n.querySelectorAll(\"[vt-parent-enter]\");for(b=0;b<L.length;b++)h(L[b],\"vt-parent-enter\");n=n.nextElementSibling}b=x;do for(var p=b.firstElementChild;p;){var M=p.getAttribute(\"vt-update\");\nM&&\"none\"!==M&&!l.includes(p)&&h(p,\"vt-update\");p=p.nextElementSibling}while((b=b.parentNode)&&1===b.nodeType&&\"none\"!==b.getAttribute(\"vt-update\"));u.push.apply(u,K.querySelectorAll('img[src]:not([loading=\"lazy\"])'))}}}if(C){var A=document.__reactViewTransition=document.startViewTransition({update:function(){B(g);for(var a=[document.documentElement.clientHeight,document.fonts.ready],c={},e=0;e<u.length;c={g:c.g},e++)if(c.g=u[e],!c.g.complete){var q=c.g.getBoundingClientRect();0<q.bottom&&0<q.right&&\nq.top<window.innerHeight&&q.left<window.innerWidth&&(q=new Promise(function(w){return function(r){w.g.addEventListener(\"load\",r);w.g.addEventListener(\"error\",r)}}(c)),a.push(q))}return Promise.race([Promise.all(a),new Promise(function(w){var r=performance.now();setTimeout(w,2300>r&&2E3<r?2300-r:500)})])},types:[]});A.ready.finally(function(){for(var a=l.length-3;0<=a;a-=3){var c=l[a],e=c.style;e.viewTransitionName=l[a+1];e.viewTransitionClass=l[a+1];\"\"===c.getAttribute(\"style\")&&c.removeAttribute(\"style\")}});\nA.finished.finally(function(){document.__reactViewTransition===A&&(document.__reactViewTransition=null)});$RB=[];return}}catch(a){}B(g)}.bind(null,$RV);");
	var completeBoundaryScript1Partial = stringToPrecomputedChunk("$RC(\"");
	var completeBoundaryWithStylesScript1FullPartial = stringToPrecomputedChunk("$RM=new Map;$RR=function(n,w,p){function u(q){this._p=null;q()}for(var r=new Map,t=document,h,b,e=t.querySelectorAll(\"link[data-precedence],style[data-precedence]\"),v=[],k=0;b=e[k++];)\"not all\"===b.getAttribute(\"media\")?v.push(b):(\"LINK\"===b.tagName&&$RM.set(b.getAttribute(\"href\"),b),r.set(b.dataset.precedence,h=b));e=0;b=[];var l,a;for(k=!0;;){if(k){var f=p[e++];if(!f){k=!1;e=0;continue}var c=!1,m=0;var d=f[m++];if(a=$RM.get(d)){var g=a._p;c=!0}else{a=t.createElement(\"link\");a.href=d;a.rel=\n\"stylesheet\";for(a.dataset.precedence=l=f[m++];g=f[m++];)a.setAttribute(g,f[m++]);g=a._p=new Promise(function(q,x){a.onload=u.bind(a,q);a.onerror=u.bind(a,x)});$RM.set(d,a)}d=a.getAttribute(\"media\");!g||d&&!matchMedia(d).matches||b.push(g);if(c)continue}else{a=v[e++];if(!a)break;l=a.getAttribute(\"data-precedence\");a.removeAttribute(\"media\")}c=r.get(l)||h;c===h&&(h=a);r.set(l,a);c?c.parentNode.insertBefore(a,c.nextSibling):(c=t.head,c.insertBefore(a,c.firstChild))}if(p=document.getElementById(n))p.previousSibling.data=\n\"$~\";Promise.all(b).then($RC.bind(null,n,w),$RX.bind(null,n,\"CSS failed to load\"))};$RR(\"");
	var completeBoundaryWithStylesScript1Partial = stringToPrecomputedChunk("$RR(\"");
	var completeBoundaryScript2 = stringToPrecomputedChunk("\",\"");
	var completeBoundaryScript3a = stringToPrecomputedChunk("\",");
	var completeBoundaryScript3b = stringToPrecomputedChunk("\"");
	var completeBoundaryScriptEnd = stringToPrecomputedChunk(")<\/script>");
	stringToPrecomputedChunk("<template data-rci=\"\" data-bid=\"");
	stringToPrecomputedChunk("<template data-rri=\"\" data-bid=\"");
	stringToPrecomputedChunk("\" data-sid=\"");
	stringToPrecomputedChunk("\" data-sty=\"");
	var clientRenderScriptFunctionOnly = stringToPrecomputedChunk("$RX=function(b,c,d,e,f){var a=document.getElementById(b);a&&(b=a.previousSibling,b.data=\"$!\",a=a.dataset,null!=c&&(a.dgst=c),d&&(a.msg=d),e&&(a.stck=e),f&&(a.cstck=f),b._reactRetry&&b._reactRetry())};");
	var clientRenderScript1Full = stringToPrecomputedChunk("$RX=function(b,c,d,e,f){var a=document.getElementById(b);a&&(b=a.previousSibling,b.data=\"$!\",a=a.dataset,null!=c&&(a.dgst=c),d&&(a.msg=d),e&&(a.stck=e),f&&(a.cstck=f),b._reactRetry&&b._reactRetry())};;$RX(\"");
	var clientRenderScript1Partial = stringToPrecomputedChunk("$RX(\"");
	var clientRenderScript1A = stringToPrecomputedChunk("\"");
	var clientRenderErrorScriptArgInterstitial = stringToPrecomputedChunk(",");
	var clientRenderErrorScriptNull = stringToPrecomputedChunk("null");
	var clientRenderScriptEnd = stringToPrecomputedChunk(")<\/script>");
	stringToPrecomputedChunk("<template data-rxi=\"\" data-bid=\"");
	stringToPrecomputedChunk("\" data-dgst=\"");
	stringToPrecomputedChunk("\" data-msg=\"");
	stringToPrecomputedChunk("\" data-stck=\"");
	stringToPrecomputedChunk("\" data-cstck=\"");
	var regexForJSStringsInInstructionScripts = /[<\u2028\u2029]/g;
	function escapeJSStringsForInstructionScripts(input) {
		return JSON.stringify(input).replace(regexForJSStringsInInstructionScripts, function(match) {
			switch (match) {
				case "<": return "\\u003c";
				case "\u2028": return "\\u2028";
				case "\u2029": return "\\u2029";
				default: throw Error("escapeJSStringsForInstructionScripts encountered a match it does not know how to replace. this means the match regex and the replacement characters are no longer in sync. This is a bug in React");
			}
		});
	}
	var regexForJSStringsInScripts = /[&><\u2028\u2029]/g;
	function escapeJSObjectForInstructionScripts(input) {
		return JSON.stringify(input).replace(regexForJSStringsInScripts, function(match) {
			switch (match) {
				case "&": return "\\u0026";
				case ">": return "\\u003e";
				case "<": return "\\u003c";
				case "\u2028": return "\\u2028";
				case "\u2029": return "\\u2029";
				default: throw Error("escapeJSObjectForInstructionScripts encountered a match it does not know how to replace. this means the match regex and the replacement characters are no longer in sync. This is a bug in React");
			}
		});
	}
	var lateStyleTagResourceOpen1 = stringToPrecomputedChunk(" media=\"not all\" data-precedence=\"");
	var lateStyleTagResourceOpen2 = stringToPrecomputedChunk("\" data-href=\"");
	var lateStyleTagResourceOpen3 = stringToPrecomputedChunk("\">");
	var lateStyleTagTemplateClose = stringToPrecomputedChunk("</style>");
	var currentlyRenderingBoundaryHasStylesToHoist = !1;
	var destinationHasCapacity = !0;
	function flushStyleTagsLateForBoundary(styleQueue) {
		var rules = styleQueue.rules, hrefs = styleQueue.hrefs, i = 0;
		if (hrefs.length) {
			writeChunk(this, currentlyFlushingRenderState.startInlineStyle);
			writeChunk(this, lateStyleTagResourceOpen1);
			writeChunk(this, styleQueue.precedence);
			for (writeChunk(this, lateStyleTagResourceOpen2); i < hrefs.length - 1; i++) writeChunk(this, hrefs[i]), writeChunk(this, spaceSeparator);
			writeChunk(this, hrefs[i]);
			writeChunk(this, lateStyleTagResourceOpen3);
			for (i = 0; i < rules.length; i++) writeChunk(this, rules[i]);
			destinationHasCapacity = writeChunkAndReturn(this, lateStyleTagTemplateClose);
			currentlyRenderingBoundaryHasStylesToHoist = !0;
			rules.length = 0;
			hrefs.length = 0;
		}
	}
	function hasStylesToHoist(stylesheet) {
		return 2 !== stylesheet.state ? currentlyRenderingBoundaryHasStylesToHoist = !0 : !1;
	}
	function writeHoistablesForBoundary(destination, hoistableState, renderState) {
		currentlyRenderingBoundaryHasStylesToHoist = !1;
		destinationHasCapacity = !0;
		currentlyFlushingRenderState = renderState;
		hoistableState.styles.forEach(flushStyleTagsLateForBoundary, destination);
		currentlyFlushingRenderState = null;
		hoistableState.stylesheets.forEach(hasStylesToHoist);
		currentlyRenderingBoundaryHasStylesToHoist && (renderState.stylesToHoist = !0);
		return destinationHasCapacity;
	}
	function flushResource(resource) {
		for (var i = 0; i < resource.length; i++) writeChunk(this, resource[i]);
		resource.length = 0;
	}
	var stylesheetFlushingQueue = [];
	function flushStyleInPreamble(stylesheet) {
		pushLinkImpl(stylesheetFlushingQueue, stylesheet.props);
		for (var i = 0; i < stylesheetFlushingQueue.length; i++) writeChunk(this, stylesheetFlushingQueue[i]);
		stylesheetFlushingQueue.length = 0;
		stylesheet.state = 2;
	}
	var styleTagResourceOpen1 = stringToPrecomputedChunk(" data-precedence=\"");
	var styleTagResourceOpen2 = stringToPrecomputedChunk("\" data-href=\"");
	var spaceSeparator = stringToPrecomputedChunk(" ");
	var styleTagResourceOpen3 = stringToPrecomputedChunk("\">");
	var styleTagResourceClose = stringToPrecomputedChunk("</style>");
	function flushStylesInPreamble(styleQueue) {
		var hasStylesheets = 0 < styleQueue.sheets.size;
		styleQueue.sheets.forEach(flushStyleInPreamble, this);
		styleQueue.sheets.clear();
		var rules = styleQueue.rules, hrefs = styleQueue.hrefs;
		if (!hasStylesheets || hrefs.length) {
			writeChunk(this, currentlyFlushingRenderState.startInlineStyle);
			writeChunk(this, styleTagResourceOpen1);
			writeChunk(this, styleQueue.precedence);
			styleQueue = 0;
			if (hrefs.length) {
				for (writeChunk(this, styleTagResourceOpen2); styleQueue < hrefs.length - 1; styleQueue++) writeChunk(this, hrefs[styleQueue]), writeChunk(this, spaceSeparator);
				writeChunk(this, hrefs[styleQueue]);
			}
			writeChunk(this, styleTagResourceOpen3);
			for (styleQueue = 0; styleQueue < rules.length; styleQueue++) writeChunk(this, rules[styleQueue]);
			writeChunk(this, styleTagResourceClose);
			rules.length = 0;
			hrefs.length = 0;
		}
	}
	function preloadLateStyle(stylesheet) {
		if (0 === stylesheet.state) {
			stylesheet.state = 1;
			var props = stylesheet.props;
			pushLinkImpl(stylesheetFlushingQueue, {
				rel: "preload",
				as: "style",
				href: stylesheet.props.href,
				crossOrigin: props.crossOrigin,
				fetchPriority: props.fetchPriority,
				integrity: props.integrity,
				media: props.media,
				hrefLang: props.hrefLang,
				referrerPolicy: props.referrerPolicy
			});
			for (stylesheet = 0; stylesheet < stylesheetFlushingQueue.length; stylesheet++) writeChunk(this, stylesheetFlushingQueue[stylesheet]);
			stylesheetFlushingQueue.length = 0;
		}
	}
	function preloadLateStyles(styleQueue) {
		styleQueue.sheets.forEach(preloadLateStyle, this);
		styleQueue.sheets.clear();
	}
	stringToPrecomputedChunk("<link rel=\"expect\" href=\"#");
	stringToPrecomputedChunk("\" blocking=\"render\"/>");
	var completedShellIdAttributeStart = stringToPrecomputedChunk(" id=\"");
	function pushCompletedShellIdAttribute(target, resumableState) {
		0 === (resumableState.instructions & 32) && (resumableState.instructions |= 32, target.push(completedShellIdAttributeStart, stringToChunk(escapeTextForBrowser("_" + resumableState.idPrefix + "R_")), attributeEnd));
	}
	var arrayFirstOpenBracket = stringToPrecomputedChunk("[");
	var arraySubsequentOpenBracket = stringToPrecomputedChunk(",[");
	var arrayInterstitial = stringToPrecomputedChunk(",");
	var arrayCloseBracket = stringToPrecomputedChunk("]");
	function writeStyleResourceDependenciesInJS(destination, hoistableState) {
		writeChunk(destination, arrayFirstOpenBracket);
		var nextArrayOpenBrackChunk = arrayFirstOpenBracket;
		hoistableState.stylesheets.forEach(function(resource) {
			if (2 !== resource.state) if (3 === resource.state) writeChunk(destination, nextArrayOpenBrackChunk), writeChunk(destination, stringToChunk(escapeJSObjectForInstructionScripts("" + resource.props.href))), writeChunk(destination, arrayCloseBracket), nextArrayOpenBrackChunk = arraySubsequentOpenBracket;
			else {
				writeChunk(destination, nextArrayOpenBrackChunk);
				var precedence = resource.props["data-precedence"], props = resource.props;
				writeChunk(destination, stringToChunk(escapeJSObjectForInstructionScripts(sanitizeURL("" + resource.props.href))));
				precedence = "" + precedence;
				writeChunk(destination, arrayInterstitial);
				writeChunk(destination, stringToChunk(escapeJSObjectForInstructionScripts(precedence)));
				for (var propKey in props) if (hasOwnProperty.call(props, propKey) && (precedence = props[propKey], null != precedence)) switch (propKey) {
					case "href":
					case "rel":
					case "precedence":
					case "data-precedence": break;
					case "children":
					case "dangerouslySetInnerHTML": throw Error(formatProdErrorMessage(399, "link"));
					default: writeStyleResourceAttributeInJS(destination, propKey, precedence);
				}
				writeChunk(destination, arrayCloseBracket);
				nextArrayOpenBrackChunk = arraySubsequentOpenBracket;
				resource.state = 3;
			}
		});
		writeChunk(destination, arrayCloseBracket);
	}
	function writeStyleResourceAttributeInJS(destination, name, value) {
		var attributeName = name.toLowerCase();
		switch (typeof value) {
			case "function":
			case "symbol": return;
		}
		switch (name) {
			case "innerHTML":
			case "dangerouslySetInnerHTML":
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "style":
			case "ref": return;
			case "className":
				attributeName = "class";
				name = "" + value;
				break;
			case "hidden":
				if (!1 === value) return;
				name = "";
				break;
			case "src":
			case "href":
				value = sanitizeURL(value);
				name = "" + value;
				break;
			default:
				if (2 < name.length && ("o" === name[0] || "O" === name[0]) && ("n" === name[1] || "N" === name[1]) || !isAttributeNameSafe(name)) return;
				name = "" + value;
		}
		writeChunk(destination, arrayInterstitial);
		writeChunk(destination, stringToChunk(escapeJSObjectForInstructionScripts(attributeName)));
		writeChunk(destination, arrayInterstitial);
		writeChunk(destination, stringToChunk(escapeJSObjectForInstructionScripts(name)));
	}
	function createHoistableState() {
		return {
			styles: /* @__PURE__ */ new Set(),
			stylesheets: /* @__PURE__ */ new Set(),
			suspenseyImages: !1
		};
	}
	function prefetchDNS(href) {
		var request = currentRequest ? currentRequest : null;
		if (request) {
			var resumableState = request.resumableState, renderState = request.renderState;
			if ("string" === typeof href && href) {
				if (!resumableState.dnsResources.hasOwnProperty(href)) {
					resumableState.dnsResources[href] = null;
					resumableState = renderState.headers;
					var header, JSCompiler_temp;
					if (JSCompiler_temp = resumableState && 0 < resumableState.remainingCapacity) JSCompiler_temp = (header = "<" + ("" + href).replace(regexForHrefInLinkHeaderURLContext, escapeHrefForLinkHeaderURLContextReplacer) + ">; rel=dns-prefetch", 0 <= (resumableState.remainingCapacity -= header.length + 2));
					JSCompiler_temp ? (renderState.resets.dns[href] = null, resumableState.preconnects && (resumableState.preconnects += ", "), resumableState.preconnects += header) : (header = [], pushLinkImpl(header, {
						href,
						rel: "dns-prefetch"
					}), renderState.preconnects.add(header));
				}
				enqueueFlush(request);
			}
		} else previousDispatcher.D(href);
	}
	function preconnect(href, crossOrigin) {
		var request = currentRequest ? currentRequest : null;
		if (request) {
			var resumableState = request.resumableState, renderState = request.renderState;
			if ("string" === typeof href && href) {
				var bucket = "use-credentials" === crossOrigin ? "credentials" : "string" === typeof crossOrigin ? "anonymous" : "default";
				if (!resumableState.connectResources[bucket].hasOwnProperty(href)) {
					resumableState.connectResources[bucket][href] = null;
					resumableState = renderState.headers;
					var header, JSCompiler_temp;
					if (JSCompiler_temp = resumableState && 0 < resumableState.remainingCapacity) {
						JSCompiler_temp = "<" + ("" + href).replace(regexForHrefInLinkHeaderURLContext, escapeHrefForLinkHeaderURLContextReplacer) + ">; rel=preconnect";
						if ("string" === typeof crossOrigin) {
							var escapedCrossOrigin = ("" + crossOrigin).replace(regexForLinkHeaderQuotedParamValueContext, escapeStringForLinkHeaderQuotedParamValueContextReplacer);
							JSCompiler_temp += "; crossorigin=\"" + escapedCrossOrigin + "\"";
						}
						JSCompiler_temp = (header = JSCompiler_temp, 0 <= (resumableState.remainingCapacity -= header.length + 2));
					}
					JSCompiler_temp ? (renderState.resets.connect[bucket][href] = null, resumableState.preconnects && (resumableState.preconnects += ", "), resumableState.preconnects += header) : (bucket = [], pushLinkImpl(bucket, {
						rel: "preconnect",
						href,
						crossOrigin
					}), renderState.preconnects.add(bucket));
				}
				enqueueFlush(request);
			}
		} else previousDispatcher.C(href, crossOrigin);
	}
	function preload(href, as, options) {
		var request = currentRequest ? currentRequest : null;
		if (request) {
			var resumableState = request.resumableState, renderState = request.renderState;
			if (as && href) {
				switch (as) {
					case "image":
						if (options) {
							var imageSrcSet = options.imageSrcSet;
							var imageSizes = options.imageSizes;
							var fetchPriority = options.fetchPriority;
						}
						var key = imageSrcSet ? imageSrcSet + "\n" + (imageSizes || "") : href;
						if (resumableState.imageResources.hasOwnProperty(key)) return;
						resumableState.imageResources[key] = PRELOAD_NO_CREDS;
						resumableState = renderState.headers;
						var header;
						resumableState && 0 < resumableState.remainingCapacity && "string" !== typeof imageSrcSet && "high" === fetchPriority && (header = getPreloadAsHeader(href, as, options), 0 <= (resumableState.remainingCapacity -= header.length + 2)) ? (renderState.resets.image[key] = PRELOAD_NO_CREDS, resumableState.highImagePreloads && (resumableState.highImagePreloads += ", "), resumableState.highImagePreloads += header) : (resumableState = [], pushLinkImpl(resumableState, assign({
							rel: "preload",
							href: imageSrcSet ? void 0 : href,
							as
						}, options)), "high" === fetchPriority ? renderState.highImagePreloads.add(resumableState) : (renderState.bulkPreloads.add(resumableState), renderState.preloads.images.set(key, resumableState)));
						break;
					case "style":
						if (resumableState.styleResources.hasOwnProperty(href)) return;
						imageSrcSet = [];
						pushLinkImpl(imageSrcSet, assign({
							rel: "preload",
							href,
							as
						}, options));
						resumableState.styleResources[href] = !options || "string" !== typeof options.crossOrigin && "string" !== typeof options.integrity ? PRELOAD_NO_CREDS : [options.crossOrigin, options.integrity];
						renderState.preloads.stylesheets.set(href, imageSrcSet);
						renderState.bulkPreloads.add(imageSrcSet);
						break;
					case "script":
						if (resumableState.scriptResources.hasOwnProperty(href)) return;
						imageSrcSet = [];
						renderState.preloads.scripts.set(href, imageSrcSet);
						renderState.bulkPreloads.add(imageSrcSet);
						pushLinkImpl(imageSrcSet, assign({
							rel: "preload",
							href,
							as
						}, options));
						resumableState.scriptResources[href] = !options || "string" !== typeof options.crossOrigin && "string" !== typeof options.integrity ? PRELOAD_NO_CREDS : [options.crossOrigin, options.integrity];
						break;
					default:
						if (resumableState.unknownResources.hasOwnProperty(as)) {
							if (imageSrcSet = resumableState.unknownResources[as], imageSrcSet.hasOwnProperty(href)) return;
						} else imageSrcSet = {}, resumableState.unknownResources[as] = imageSrcSet;
						imageSrcSet[href] = PRELOAD_NO_CREDS;
						if ((resumableState = renderState.headers) && 0 < resumableState.remainingCapacity && "font" === as && (key = getPreloadAsHeader(href, as, options), 0 <= (resumableState.remainingCapacity -= key.length + 2))) renderState.resets.font[href] = PRELOAD_NO_CREDS, resumableState.fontPreloads && (resumableState.fontPreloads += ", "), resumableState.fontPreloads += key;
						else switch (resumableState = [], href = assign({
							rel: "preload",
							href,
							as
						}, options), pushLinkImpl(resumableState, href), as) {
							case "font":
								renderState.fontPreloads.add(resumableState);
								break;
							default: renderState.bulkPreloads.add(resumableState);
						}
				}
				enqueueFlush(request);
			}
		} else previousDispatcher.L(href, as, options);
	}
	function preloadModule(href, options) {
		var request = currentRequest ? currentRequest : null;
		if (request) {
			var resumableState = request.resumableState, renderState = request.renderState;
			if (href) {
				var as = options && "string" === typeof options.as ? options.as : "script";
				switch (as) {
					case "script":
						if (resumableState.moduleScriptResources.hasOwnProperty(href)) return;
						as = [];
						resumableState.moduleScriptResources[href] = !options || "string" !== typeof options.crossOrigin && "string" !== typeof options.integrity ? PRELOAD_NO_CREDS : [options.crossOrigin, options.integrity];
						renderState.preloads.moduleScripts.set(href, as);
						break;
					default:
						if (resumableState.moduleUnknownResources.hasOwnProperty(as)) {
							var resources = resumableState.moduleUnknownResources[as];
							if (resources.hasOwnProperty(href)) return;
						} else resources = {}, resumableState.moduleUnknownResources[as] = resources;
						as = [];
						resources[href] = PRELOAD_NO_CREDS;
				}
				pushLinkImpl(as, assign({
					rel: "modulepreload",
					href
				}, options));
				renderState.bulkPreloads.add(as);
				enqueueFlush(request);
			}
		} else previousDispatcher.m(href, options);
	}
	function preinitStyle(href, precedence, options) {
		var request = currentRequest ? currentRequest : null;
		if (request) {
			var resumableState = request.resumableState, renderState = request.renderState;
			if (href) {
				precedence = precedence || "default";
				var styleQueue = renderState.styles.get(precedence), resourceState = resumableState.styleResources.hasOwnProperty(href) ? resumableState.styleResources[href] : void 0;
				null !== resourceState && (resumableState.styleResources[href] = null, styleQueue || (styleQueue = {
					precedence: stringToChunk(escapeTextForBrowser(precedence)),
					rules: [],
					hrefs: [],
					sheets: /* @__PURE__ */ new Map()
				}, renderState.styles.set(precedence, styleQueue)), precedence = {
					state: 0,
					props: assign({
						rel: "stylesheet",
						href,
						"data-precedence": precedence
					}, options)
				}, resourceState && (2 === resourceState.length && adoptPreloadCredentials(precedence.props, resourceState), (renderState = renderState.preloads.stylesheets.get(href)) && 0 < renderState.length ? renderState.length = 0 : precedence.state = 1), styleQueue.sheets.set(href, precedence), enqueueFlush(request));
			}
		} else previousDispatcher.S(href, precedence, options);
	}
	function preinitScript(src, options) {
		var request = currentRequest ? currentRequest : null;
		if (request) {
			var resumableState = request.resumableState, renderState = request.renderState;
			if (src) {
				var resourceState = resumableState.scriptResources.hasOwnProperty(src) ? resumableState.scriptResources[src] : void 0;
				null !== resourceState && (resumableState.scriptResources[src] = null, options = assign({
					src,
					async: !0
				}, options), resourceState && (2 === resourceState.length && adoptPreloadCredentials(options, resourceState), src = renderState.preloads.scripts.get(src)) && (src.length = 0), src = [], renderState.scripts.add(src), pushScriptImpl(src, options), enqueueFlush(request));
			}
		} else previousDispatcher.X(src, options);
	}
	function preinitModuleScript(src, options) {
		var request = currentRequest ? currentRequest : null;
		if (request) {
			var resumableState = request.resumableState, renderState = request.renderState;
			if (src) {
				var resourceState = resumableState.moduleScriptResources.hasOwnProperty(src) ? resumableState.moduleScriptResources[src] : void 0;
				null !== resourceState && (resumableState.moduleScriptResources[src] = null, options = assign({
					src,
					type: "module",
					async: !0
				}, options), resourceState && (2 === resourceState.length && adoptPreloadCredentials(options, resourceState), src = renderState.preloads.moduleScripts.get(src)) && (src.length = 0), src = [], renderState.scripts.add(src), pushScriptImpl(src, options), enqueueFlush(request));
			}
		} else previousDispatcher.M(src, options);
	}
	function adoptPreloadCredentials(target, preloadState) {
		target.crossOrigin ??= preloadState[0];
		target.integrity ??= preloadState[1];
	}
	function getPreloadAsHeader(href, as, params) {
		href = ("" + href).replace(regexForHrefInLinkHeaderURLContext, escapeHrefForLinkHeaderURLContextReplacer);
		as = ("" + as).replace(regexForLinkHeaderQuotedParamValueContext, escapeStringForLinkHeaderQuotedParamValueContextReplacer);
		as = "<" + href + ">; rel=preload; as=\"" + as + "\"";
		for (var paramName in params) hasOwnProperty.call(params, paramName) && (href = params[paramName], "string" === typeof href && (as += "; " + paramName.toLowerCase() + "=\"" + ("" + href).replace(regexForLinkHeaderQuotedParamValueContext, escapeStringForLinkHeaderQuotedParamValueContextReplacer) + "\""));
		return as;
	}
	var regexForHrefInLinkHeaderURLContext = /[<>\r\n]/g;
	function escapeHrefForLinkHeaderURLContextReplacer(match) {
		switch (match) {
			case "<": return "%3C";
			case ">": return "%3E";
			case "\n": return "%0A";
			case "\r": return "%0D";
			default: throw Error("escapeLinkHrefForHeaderContextReplacer encountered a match it does not know how to replace. this means the match regex and the replacement characters are no longer in sync. This is a bug in React");
		}
	}
	var regexForLinkHeaderQuotedParamValueContext = /["';,\r\n]/g;
	function escapeStringForLinkHeaderQuotedParamValueContextReplacer(match) {
		switch (match) {
			case "\"": return "%22";
			case "'": return "%27";
			case ";": return "%3B";
			case ",": return "%2C";
			case "\n": return "%0A";
			case "\r": return "%0D";
			default: throw Error("escapeStringForLinkHeaderQuotedParamValueContextReplacer encountered a match it does not know how to replace. this means the match regex and the replacement characters are no longer in sync. This is a bug in React");
		}
	}
	function hoistStyleQueueDependency(styleQueue) {
		this.styles.add(styleQueue);
	}
	function hoistStylesheetDependency(stylesheet) {
		this.stylesheets.add(stylesheet);
	}
	function hoistHoistables(parentState, childState) {
		childState.styles.forEach(hoistStyleQueueDependency, parentState);
		childState.stylesheets.forEach(hoistStylesheetDependency, parentState);
		childState.suspenseyImages && (parentState.suspenseyImages = !0);
	}
	function hasSuspenseyContent(hoistableState, flushingInShell) {
		return flushingInShell ? hoistableState.suspenseyImages : 0 < hoistableState.stylesheets.size || hoistableState.suspenseyImages;
	}
	var bind = Function.prototype.bind;
	var REACT_CLIENT_REFERENCE = Symbol.for("react.client.reference");
	function getComponentNameFromType(type) {
		if (null == type) return null;
		if ("function" === typeof type) return type.$$typeof === REACT_CLIENT_REFERENCE ? null : type.displayName || type.name || null;
		if ("string" === typeof type) return type;
		switch (type) {
			case REACT_FRAGMENT_TYPE: return "Fragment";
			case REACT_PROFILER_TYPE: return "Profiler";
			case REACT_STRICT_MODE_TYPE: return "StrictMode";
			case REACT_SUSPENSE_TYPE: return "Suspense";
			case REACT_SUSPENSE_LIST_TYPE: return "SuspenseList";
			case REACT_ACTIVITY_TYPE: return "Activity";
			case REACT_VIEW_TRANSITION_TYPE: return "ViewTransition";
		}
		if ("object" === typeof type) switch (type.$$typeof) {
			case REACT_PORTAL_TYPE: return "Portal";
			case REACT_CONTEXT_TYPE: return type.displayName || "Context";
			case REACT_CONSUMER_TYPE: return (type._context.displayName || "Context") + ".Consumer";
			case REACT_FORWARD_REF_TYPE:
				var innerType = type.render;
				type = type.displayName;
				type || (type = innerType.displayName || innerType.name || "", type = "" !== type ? "ForwardRef(" + type + ")" : "ForwardRef");
				return type;
			case REACT_MEMO_TYPE: return innerType = type.displayName || null, null !== innerType ? innerType : getComponentNameFromType(type.type) || "Memo";
			case REACT_LAZY_TYPE:
				innerType = type._payload;
				type = type._init;
				try {
					return getComponentNameFromType(type(innerType));
				} catch (x) {}
		}
		return null;
	}
	var emptyContextObject = {};
	var currentActiveSnapshot = null;
	function popToNearestCommonAncestor(prev, next) {
		if (prev !== next) {
			prev.context._currentValue = prev.parentValue;
			prev = prev.parent;
			var parentNext = next.parent;
			if (null === prev) {
				if (null !== parentNext) throw Error(formatProdErrorMessage(401));
			} else {
				if (null === parentNext) throw Error(formatProdErrorMessage(401));
				popToNearestCommonAncestor(prev, parentNext);
			}
			next.context._currentValue = next.value;
		}
	}
	function popAllPrevious(prev) {
		prev.context._currentValue = prev.parentValue;
		prev = prev.parent;
		null !== prev && popAllPrevious(prev);
	}
	function pushAllNext(next) {
		var parentNext = next.parent;
		null !== parentNext && pushAllNext(parentNext);
		next.context._currentValue = next.value;
	}
	function popPreviousToCommonLevel(prev, next) {
		prev.context._currentValue = prev.parentValue;
		prev = prev.parent;
		if (null === prev) throw Error(formatProdErrorMessage(402));
		prev.depth === next.depth ? popToNearestCommonAncestor(prev, next) : popPreviousToCommonLevel(prev, next);
	}
	function popNextToCommonLevel(prev, next) {
		var parentNext = next.parent;
		if (null === parentNext) throw Error(formatProdErrorMessage(402));
		prev.depth === parentNext.depth ? popToNearestCommonAncestor(prev, parentNext) : popNextToCommonLevel(prev, parentNext);
		next.context._currentValue = next.value;
	}
	function switchContext(newSnapshot) {
		var prev = currentActiveSnapshot;
		prev !== newSnapshot && (null === prev ? pushAllNext(newSnapshot) : null === newSnapshot ? popAllPrevious(prev) : prev.depth === newSnapshot.depth ? popToNearestCommonAncestor(prev, newSnapshot) : prev.depth > newSnapshot.depth ? popPreviousToCommonLevel(prev, newSnapshot) : popNextToCommonLevel(prev, newSnapshot), currentActiveSnapshot = newSnapshot);
	}
	var classComponentUpdater = {
		enqueueSetState: function(inst, payload) {
			inst = inst._reactInternals;
			null !== inst.queue && inst.queue.push(payload);
		},
		enqueueReplaceState: function(inst, payload) {
			inst = inst._reactInternals;
			inst.replace = !0;
			inst.queue = [payload];
		},
		enqueueForceUpdate: function() {}
	};
	var emptyTreeContext = {
		id: 1,
		overflow: ""
	};
	function getTreeId(context) {
		var overflow = context.overflow;
		context = context.id;
		return (context & ~(1 << 32 - clz32(context) - 1)).toString(32) + overflow;
	}
	function pushTreeContext(baseContext, totalChildren, index) {
		var baseIdWithLeadingBit = baseContext.id;
		baseContext = baseContext.overflow;
		var baseLength = 32 - clz32(baseIdWithLeadingBit) - 1;
		baseIdWithLeadingBit &= ~(1 << baseLength);
		index += 1;
		var length = 32 - clz32(totalChildren) + baseLength;
		if (30 < length) {
			var numberOfOverflowBits = baseLength - baseLength % 5;
			length = (baseIdWithLeadingBit & (1 << numberOfOverflowBits) - 1).toString(32);
			baseIdWithLeadingBit >>= numberOfOverflowBits;
			baseLength -= numberOfOverflowBits;
			return {
				id: 1 << 32 - clz32(totalChildren) + baseLength | index << baseLength | baseIdWithLeadingBit,
				overflow: length + baseContext
			};
		}
		return {
			id: 1 << length | index << baseLength | baseIdWithLeadingBit,
			overflow: baseContext
		};
	}
	var clz32 = Math.clz32 ? Math.clz32 : clz32Fallback;
	var log = Math.log;
	var LN2 = Math.LN2;
	function clz32Fallback(x) {
		x >>>= 0;
		return 0 === x ? 32 : 31 - (log(x) / LN2 | 0) | 0;
	}
	function noop() {}
	var SuspenseException = Error(formatProdErrorMessage(460));
	function trackUsedThenable(thenableState, thenable, index) {
		index = thenableState[index];
		void 0 === index ? thenableState.push(thenable) : index !== thenable && (thenable.then(noop, noop), thenable = index);
		switch (thenable.status) {
			case "fulfilled": return thenable.value;
			case "rejected":
				thenableState = thenable.reason;
				if (void 0 === thenableState && !("reason" in thenable)) throw Error(formatProdErrorMessage(600));
				throw thenableState;
			default:
				"string" === typeof thenable.status ? thenable.then(noop, noop) : (thenableState = thenable, thenableState.status = "pending", thenableState.then(function(fulfilledValue) {
					if ("pending" === thenable.status) {
						var fulfilledThenable = thenable;
						fulfilledThenable.status = "fulfilled";
						fulfilledThenable.value = fulfilledValue;
					}
				}, function(error) {
					if ("pending" === thenable.status) {
						var rejectedThenable = thenable;
						rejectedThenable.status = "rejected";
						rejectedThenable.reason = error;
					}
				}));
				switch (thenable.status) {
					case "fulfilled": return thenable.value;
					case "rejected": throw thenable.reason;
				}
				suspendedThenable = thenable;
				throw SuspenseException;
		}
	}
	var suspendedThenable = null;
	function getSuspendedThenable() {
		if (null === suspendedThenable) throw Error(formatProdErrorMessage(459));
		var thenable = suspendedThenable;
		suspendedThenable = null;
		return thenable;
	}
	function is(x, y) {
		return x === y && (0 !== x || 1 / x === 1 / y) || x !== x && y !== y;
	}
	var objectIs = "function" === typeof Object.is ? Object.is : is;
	var currentlyRenderingComponent = null;
	var currentlyRenderingTask = null;
	var currentlyRenderingRequest = null;
	var currentlyRenderingKeyPath = null;
	var firstWorkInProgressHook = null;
	var workInProgressHook = null;
	var isReRender = !1;
	var didScheduleRenderPhaseUpdate = !1;
	var localIdCounter = 0;
	var actionStateCounter = 0;
	var actionStateMatchingIndex = -1;
	var thenableIndexCounter = 0;
	var thenableState = null;
	function createRecoverableError(recoverable) {
		recoverable = recoverable._reason;
		if ("function" === typeof recoverable) try {
			var initializedReason = recoverable();
		} catch ($jscomp$unused$catch) {
			initializedReason = "The reason for browser-only rendering could not be determined because its initializer threw.";
		}
		else initializedReason = recoverable;
		initializedReason = Error(formatProdErrorMessage(603), void 0 === recoverable ? void 0 : { cause: initializedReason });
		Object.defineProperty(initializedReason, REACT_RECOVERABLE_TYPE, { value: !0 });
		return initializedReason;
	}
	function isRecoverableError(error) {
		return "object" !== typeof error || null === error ? !1 : !0 === error[REACT_RECOVERABLE_TYPE];
	}
	function cloneRecoverableErrorAsFatal(recoverableError) {
		var fatalRecoverableError = Error(formatProdErrorMessage(604), hasOwnProperty.call(recoverableError, "cause") ? { cause: recoverableError.cause } : void 0);
		recoverableError = recoverableError.stack;
		if (void 0 !== recoverableError) {
			var frameStart = recoverableError.indexOf("\n");
			fatalRecoverableError.stack = fatalRecoverableError.name + ": " + fatalRecoverableError.message + (-1 === frameStart ? "" : recoverableError.slice(frameStart));
		} else fatalRecoverableError.stack = void 0;
		return fatalRecoverableError;
	}
	var renderPhaseUpdates = null;
	var numberOfReRenders = 0;
	function resolveCurrentlyRenderingComponent() {
		if (null === currentlyRenderingComponent) throw Error(formatProdErrorMessage(321));
		return currentlyRenderingComponent;
	}
	function createHook() {
		if (0 < numberOfReRenders) throw Error(formatProdErrorMessage(312));
		return {
			memoizedState: null,
			queue: null,
			next: null
		};
	}
	function createWorkInProgressHook() {
		null === workInProgressHook ? null === firstWorkInProgressHook ? (isReRender = !1, firstWorkInProgressHook = workInProgressHook = createHook()) : (isReRender = !0, workInProgressHook = firstWorkInProgressHook) : null === workInProgressHook.next ? (isReRender = !1, workInProgressHook = workInProgressHook.next = createHook()) : (isReRender = !0, workInProgressHook = workInProgressHook.next);
		return workInProgressHook;
	}
	function getThenableStateAfterSuspending() {
		var state = thenableState;
		thenableState = null;
		return state;
	}
	function resetHooksState() {
		currentlyRenderingKeyPath = currentlyRenderingRequest = currentlyRenderingTask = currentlyRenderingComponent = null;
		didScheduleRenderPhaseUpdate = !1;
		firstWorkInProgressHook = null;
		numberOfReRenders = 0;
		workInProgressHook = renderPhaseUpdates = null;
	}
	function basicStateReducer(state, action) {
		return "function" === typeof action ? action(state) : action;
	}
	function useReducer(reducer, initialArg, init) {
		currentlyRenderingComponent = resolveCurrentlyRenderingComponent();
		workInProgressHook = createWorkInProgressHook();
		if (isReRender) {
			var queue = workInProgressHook.queue;
			initialArg = queue.dispatch;
			if (null !== renderPhaseUpdates && (init = renderPhaseUpdates.get(queue), void 0 !== init)) {
				renderPhaseUpdates.delete(queue);
				queue = workInProgressHook.memoizedState;
				do
					queue = reducer(queue, init.action), init = init.next;
				while (null !== init);
				workInProgressHook.memoizedState = queue;
				return [queue, initialArg];
			}
			return [workInProgressHook.memoizedState, initialArg];
		}
		reducer = reducer === basicStateReducer ? "function" === typeof initialArg ? initialArg() : initialArg : void 0 !== init ? init(initialArg) : initialArg;
		workInProgressHook.memoizedState = reducer;
		reducer = workInProgressHook.queue = {
			last: null,
			dispatch: null
		};
		reducer = reducer.dispatch = dispatchAction.bind(null, currentlyRenderingComponent, reducer);
		return [workInProgressHook.memoizedState, reducer];
	}
	function useMemo(nextCreate, deps) {
		currentlyRenderingComponent = resolveCurrentlyRenderingComponent();
		workInProgressHook = createWorkInProgressHook();
		deps = void 0 === deps ? null : deps;
		if (null !== workInProgressHook) {
			var prevState = workInProgressHook.memoizedState;
			if (null !== prevState && null !== deps) {
				var prevDeps = prevState[1];
				a: if (null === prevDeps) prevDeps = !1;
				else {
					for (var i = 0; i < prevDeps.length && i < deps.length; i++) if (!objectIs(deps[i], prevDeps[i])) {
						prevDeps = !1;
						break a;
					}
					prevDeps = !0;
				}
				if (prevDeps) return prevState[0];
			}
		}
		nextCreate = nextCreate();
		workInProgressHook.memoizedState = [nextCreate, deps];
		return nextCreate;
	}
	function dispatchAction(componentIdentity, queue, action) {
		if (25 <= numberOfReRenders) throw Error(formatProdErrorMessage(301));
		if (componentIdentity === currentlyRenderingComponent) if (didScheduleRenderPhaseUpdate = !0, componentIdentity = {
			action,
			next: null
		}, null === renderPhaseUpdates && (renderPhaseUpdates = /* @__PURE__ */ new Map()), action = renderPhaseUpdates.get(queue), void 0 === action) renderPhaseUpdates.set(queue, componentIdentity);
		else {
			for (queue = action; null !== queue.next;) queue = queue.next;
			queue.next = componentIdentity;
		}
	}
	function throwOnUseEffectEventCall() {
		throw Error(formatProdErrorMessage(440));
	}
	function unsupportedStartTransition() {
		throw Error(formatProdErrorMessage(394));
	}
	function unsupportedSetOptimisticState() {
		throw Error(formatProdErrorMessage(479));
	}
	function useActionState(action, initialState, permalink) {
		resolveCurrentlyRenderingComponent();
		var actionStateHookIndex = actionStateCounter++, request = currentlyRenderingRequest;
		if ("function" === typeof action.$$FORM_ACTION) {
			var nextPostbackStateKey = null, componentKeyPath = currentlyRenderingKeyPath;
			request = request.formState;
			var isSignatureEqual = action.$$IS_SIGNATURE_EQUAL;
			if (null !== request && "function" === typeof isSignatureEqual) {
				var postbackKey = request[1];
				isSignatureEqual.call(action, request[2], request[3]) && (nextPostbackStateKey = void 0 !== permalink ? "p" + permalink : "k" + murmurhash3_32_gc(JSON.stringify([
					componentKeyPath,
					null,
					actionStateHookIndex
				]), 0), postbackKey === nextPostbackStateKey && (actionStateMatchingIndex = actionStateHookIndex, initialState = request[0]));
			}
			var boundAction = action.bind(null, initialState);
			action = function(payload) {
				boundAction(payload);
			};
			"function" === typeof boundAction.$$FORM_ACTION && (action.$$FORM_ACTION = function(prefix) {
				prefix = boundAction.$$FORM_ACTION(prefix);
				void 0 !== permalink && (permalink += "", prefix.action = permalink);
				var formData = prefix.data;
				formData && (null === nextPostbackStateKey && (nextPostbackStateKey = void 0 !== permalink ? "p" + permalink : "k" + murmurhash3_32_gc(JSON.stringify([
					componentKeyPath,
					null,
					actionStateHookIndex
				]), 0)), formData.append("$ACTION_KEY", nextPostbackStateKey));
				return prefix;
			});
			return [
				initialState,
				action,
				!1
			];
		}
		var boundAction$22 = action.bind(null, initialState);
		return [
			initialState,
			function(payload) {
				boundAction$22(payload);
			},
			!1
		];
	}
	function unwrapThenable(thenable) {
		var index = thenableIndexCounter;
		thenableIndexCounter += 1;
		null === thenableState && (thenableState = []);
		return trackUsedThenable(thenableState, thenable, index);
	}
	function unsupportedRefresh() {
		throw Error(formatProdErrorMessage(393));
	}
	var HooksDispatcher = {
		readContext: function(context) {
			return context._currentValue;
		},
		use: function(usable) {
			if (null !== usable && "object" === typeof usable) {
				if ("function" === typeof usable.then) return unwrapThenable(usable);
				if (usable.$$typeof === REACT_RECOVERABLE_TYPE) throw createRecoverableError(usable);
				if (usable.$$typeof === REACT_CONTEXT_TYPE) return usable._currentValue;
			}
			throw Error(formatProdErrorMessage(438, String(usable)));
		},
		useContext: function(context) {
			resolveCurrentlyRenderingComponent();
			return context._currentValue;
		},
		useMemo,
		useReducer,
		useRef: function(initialValue) {
			currentlyRenderingComponent = resolveCurrentlyRenderingComponent();
			workInProgressHook = createWorkInProgressHook();
			var previousRef = workInProgressHook.memoizedState;
			return null === previousRef ? (initialValue = { current: initialValue }, workInProgressHook.memoizedState = initialValue) : previousRef;
		},
		useState: function(initialState) {
			return useReducer(basicStateReducer, initialState);
		},
		useInsertionEffect: noop,
		useLayoutEffect: noop,
		useCallback: function(callback, deps) {
			return useMemo(function() {
				return callback;
			}, deps);
		},
		useImperativeHandle: noop,
		useEffect: noop,
		useDebugValue: noop,
		useDeferredValue: function(value, initialValue) {
			resolveCurrentlyRenderingComponent();
			return void 0 !== initialValue ? initialValue : value;
		},
		useTransition: function() {
			resolveCurrentlyRenderingComponent();
			return [!1, unsupportedStartTransition];
		},
		useId: function() {
			var treeId = getTreeId(currentlyRenderingTask.treeContext), resumableState = currentResumableState;
			if (null === resumableState) throw Error(formatProdErrorMessage(404));
			return makeId(resumableState, treeId, localIdCounter++);
		},
		useSyncExternalStore: function(subscribe, getSnapshot, getServerSnapshot) {
			if (void 0 === getServerSnapshot) throw Error(formatProdErrorMessage(407));
			return getServerSnapshot();
		},
		useOptimistic: function(passthrough) {
			resolveCurrentlyRenderingComponent();
			return [passthrough, unsupportedSetOptimisticState];
		},
		useActionState,
		useFormState: useActionState,
		useHostTransitionStatus: function() {
			resolveCurrentlyRenderingComponent();
			return sharedNotPendingObject;
		},
		useMemoCache: function(size) {
			for (var data = Array(size), i = 0; i < size; i++) data[i] = REACT_MEMO_CACHE_SENTINEL;
			return data;
		},
		useCacheRefresh: function() {
			return unsupportedRefresh;
		},
		useEffectEvent: function() {
			return throwOnUseEffectEventCall;
		}
	};
	var currentResumableState = null;
	var DefaultAsyncDispatcher = {
		getCacheForType: function() {
			throw Error(formatProdErrorMessage(248));
		},
		cacheSignal: function() {
			throw Error(formatProdErrorMessage(248));
		}
	};
	var prefix;
	var suffix;
	function describeBuiltInComponentFrame(name) {
		if (void 0 === prefix) try {
			throw Error();
		} catch (x) {
			var match = x.stack.trim().match(/\n( *(at )?)/);
			prefix = match && match[1] || "";
			suffix = -1 < x.stack.indexOf("\n    at") ? " (<anonymous>)" : -1 < x.stack.indexOf("@") ? "@unknown:0:0" : "";
		}
		return "\n" + prefix + name + suffix;
	}
	var reentry = !1;
	function describeNativeComponentFrame(fn, construct) {
		if (!fn || reentry) return "";
		reentry = !0;
		var previousPrepareStackTrace = Error.prepareStackTrace;
		Error.prepareStackTrace = void 0;
		try {
			var RunInRootFrame = { DetermineComponentFrameRoot: function() {
				try {
					if (construct) {
						var Fake = function() {
							throw Error();
						};
						Object.defineProperty(Fake.prototype, "props", { set: function() {
							throw Error();
						} });
						if ("object" === typeof Reflect && Reflect.construct) {
							try {
								Reflect.construct(Fake, []);
							} catch (x) {
								var control = x;
							}
							Reflect.construct(fn, [], Fake);
						} else {
							try {
								Fake.call();
							} catch (x$24) {
								control = x$24;
							}
							Fake = !1;
							try {
								var prevProps = Object.getOwnPropertyDescriptor(fn.prototype, "props");
								Object.defineProperty(fn.prototype, "props", {
									configurable: !0,
									set: function() {
										throw Error();
									}
								});
								Fake = !0;
								new fn();
							} finally {
								Fake && (void 0 !== prevProps ? Object.defineProperty(fn.prototype, "props", prevProps) : delete fn.prototype.props);
							}
						}
					} else {
						try {
							throw Error();
						} catch (x$25) {
							control = x$25;
						}
						(Fake = fn()) && "function" === typeof Fake.catch && Fake.catch(function() {});
					}
				} catch (sample) {
					if (sample && control && "string" === typeof sample.stack) return [sample.stack, control.stack];
				}
				return [null, null];
			} };
			RunInRootFrame.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
			var namePropDescriptor = Object.getOwnPropertyDescriptor(RunInRootFrame.DetermineComponentFrameRoot, "name");
			namePropDescriptor && namePropDescriptor.configurable && Object.defineProperty(RunInRootFrame.DetermineComponentFrameRoot, "name", { value: "DetermineComponentFrameRoot" });
			var _RunInRootFrame$Deter = RunInRootFrame.DetermineComponentFrameRoot(), sampleStack = _RunInRootFrame$Deter[0], controlStack = _RunInRootFrame$Deter[1];
			if (sampleStack && controlStack) {
				var sampleLines = sampleStack.split("\n"), controlLines = controlStack.split("\n");
				for (namePropDescriptor = RunInRootFrame = 0; RunInRootFrame < sampleLines.length && !sampleLines[RunInRootFrame].includes("DetermineComponentFrameRoot");) RunInRootFrame++;
				for (; namePropDescriptor < controlLines.length && !controlLines[namePropDescriptor].includes("DetermineComponentFrameRoot");) namePropDescriptor++;
				if (RunInRootFrame === sampleLines.length || namePropDescriptor === controlLines.length) for (RunInRootFrame = sampleLines.length - 1, namePropDescriptor = controlLines.length - 1; 1 <= RunInRootFrame && 0 <= namePropDescriptor && sampleLines[RunInRootFrame] !== controlLines[namePropDescriptor];) namePropDescriptor--;
				for (; 1 <= RunInRootFrame && 0 <= namePropDescriptor; RunInRootFrame--, namePropDescriptor--) if (sampleLines[RunInRootFrame] !== controlLines[namePropDescriptor]) {
					if (1 !== RunInRootFrame || 1 !== namePropDescriptor) do
						if (RunInRootFrame--, namePropDescriptor--, 0 > namePropDescriptor || sampleLines[RunInRootFrame] !== controlLines[namePropDescriptor]) {
							var frame = "\n" + sampleLines[RunInRootFrame].replace(" at new ", " at ");
							fn.displayName && frame.includes("<anonymous>") && (frame = frame.replace("<anonymous>", fn.displayName));
							return frame;
						}
					while (1 <= RunInRootFrame && 0 <= namePropDescriptor);
					break;
				}
			}
		} finally {
			reentry = !1, Error.prepareStackTrace = previousPrepareStackTrace;
		}
		return (previousPrepareStackTrace = fn ? fn.displayName || fn.name : "") ? describeBuiltInComponentFrame(previousPrepareStackTrace) : "";
	}
	function describeComponentStackByType(type) {
		if ("string" === typeof type) return describeBuiltInComponentFrame(type);
		if ("function" === typeof type) return type.prototype && type.prototype.isReactComponent ? describeNativeComponentFrame(type, !0) : describeNativeComponentFrame(type, !1);
		if ("object" === typeof type && null !== type) {
			switch (type.$$typeof) {
				case REACT_FORWARD_REF_TYPE: return describeNativeComponentFrame(type.render, !1);
				case REACT_MEMO_TYPE: return describeNativeComponentFrame(type.type, !1);
				case REACT_LAZY_TYPE:
					var lazyComponent = type, payload = lazyComponent._payload;
					lazyComponent = lazyComponent._init;
					try {
						type = lazyComponent(payload);
					} catch (x) {
						return describeBuiltInComponentFrame("Lazy");
					}
					return describeComponentStackByType(type);
			}
			if ("string" === typeof type.name) {
				a: {
					payload = type.name;
					lazyComponent = type.env;
					var location = type.debugLocation;
					if (null != location && (type = Error.prepareStackTrace, Error.prepareStackTrace = void 0, location = location.stack, Error.prepareStackTrace = type, location.startsWith("Error: react-stack-top-frame\n") && (location = location.slice(29)), type = location.indexOf("\n"), -1 !== type && (location = location.slice(type + 1)), type = location.indexOf("react_stack_bottom_frame"), -1 !== type && (type = location.lastIndexOf("\n", type)), type = -1 !== type ? location = location.slice(0, type) : "", location = type.lastIndexOf("\n"), type = -1 === location ? type : type.slice(location + 1), -1 !== type.indexOf(payload))) {
						payload = "\n" + type;
						break a;
					}
					payload = describeBuiltInComponentFrame(payload + (lazyComponent ? " [" + lazyComponent + "]" : ""));
				}
				return payload;
			}
		}
		switch (type) {
			case REACT_SUSPENSE_LIST_TYPE: return describeBuiltInComponentFrame("SuspenseList");
			case REACT_SUSPENSE_TYPE: return describeBuiltInComponentFrame("Suspense");
			case REACT_VIEW_TRANSITION_TYPE: return describeBuiltInComponentFrame("ViewTransition");
		}
		return "";
	}
	function getViewTransitionClassName(defaultClass, eventClass) {
		defaultClass = null == defaultClass || "string" === typeof defaultClass ? defaultClass : defaultClass.default;
		eventClass = null == eventClass || "string" === typeof eventClass ? eventClass : eventClass.default;
		return null == eventClass ? "auto" === defaultClass ? null : defaultClass : "auto" === eventClass ? null : eventClass;
	}
	function isEligibleForOutlining(request, boundary) {
		return (500 < boundary.byteSize || hasSuspenseyContent(boundary.contentState, !1) || boundary.defer) && null === boundary.preamble;
	}
	function defaultErrorHandler(error) {
		if ("object" === typeof error && null !== error && "string" === typeof error.environmentName) {
			var JSCompiler_inline_result = error.environmentName;
			error = [error].slice(0);
			"string" === typeof error[0] ? error.splice(0, 1, "%c%s%c " + error[0], "background: #e6e6e6;background: light-dark(rgba(0,0,0,0.1), rgba(255,255,255,0.25));color: #000000;color: light-dark(#000000, #ffffff);border-radius: 2px", " " + JSCompiler_inline_result + " ", "") : error.splice(0, 0, "%c%s%c", "background: #e6e6e6;background: light-dark(rgba(0,0,0,0.1), rgba(255,255,255,0.25));color: #000000;color: light-dark(#000000, #ffffff);border-radius: 2px", " " + JSCompiler_inline_result + " ", "");
			error.unshift(console);
			JSCompiler_inline_result = bind.apply(console.error, error);
			JSCompiler_inline_result();
		} else console.error(error);
		return null;
	}
	function RequestInstance(resumableState, renderState, rootFormatContext, progressiveChunkSize, onError, onBrowserBailout, onAllReady, onShellReady, onShellError, onFatalError, formState) {
		var abortSet = /* @__PURE__ */ new Set();
		this.destination = null;
		this.flushScheduled = !1;
		this.resumableState = resumableState;
		this.renderState = renderState;
		this.rootFormatContext = rootFormatContext;
		this.progressiveChunkSize = void 0 === progressiveChunkSize ? 12800 : progressiveChunkSize;
		this.status = 10;
		this.fatalError = null;
		this.aborted = !1;
		this.pendingRootTasks = this.allPendingTasks = this.nextSegmentId = 0;
		this.completedPreambleSegments = this.completedRootSegment = null;
		this.byteSize = 0;
		this.abortableTasks = abortSet;
		this.pingedTasks = [];
		this.currentTask = null;
		this.clientRenderedBoundaries = [];
		this.completedBoundaries = [];
		this.partialBoundaries = [];
		this.postponedState = this.trackedPostpones = null;
		this.onError = void 0 === onError ? defaultErrorHandler : onError;
		this.onBrowserBailout = void 0 === onBrowserBailout ? noop : onBrowserBailout;
		this.onAllReady = void 0 === onAllReady ? noop : onAllReady;
		this.onShellReady = void 0 === onShellReady ? noop : onShellReady;
		this.onShellError = void 0 === onShellError ? noop : onShellError;
		this.onFatalError = void 0 === onFatalError ? noop : onFatalError;
		this.renderLifetimeController = null;
		this.formState = void 0 === formState ? null : formState;
	}
	function createRequest(children, resumableState, renderState, rootFormatContext, progressiveChunkSize, onError, onBrowserBailout, onAllReady, onShellReady, onShellError, onFatalError, formState) {
		resumableState = new RequestInstance(resumableState, renderState, rootFormatContext, progressiveChunkSize, onError, onBrowserBailout, onAllReady, onShellReady, onShellError, onFatalError, formState);
		renderState = createPendingSegment(resumableState, 0, null, rootFormatContext, !1, !1);
		renderState.parentFlushed = !0;
		children = createRenderTask(resumableState, null, children, -1, null, renderState, null, null, resumableState.abortableTasks, null, rootFormatContext, null, emptyTreeContext, null, null);
		pushComponentStack(children);
		resumableState.pingedTasks.push(children);
		return resumableState;
	}
	function createPrerenderRequest(children, resumableState, renderState, rootFormatContext, progressiveChunkSize, onError, onBrowserBailout, onAllReady, onShellReady, onShellError, onFatalError) {
		children = createRequest(children, resumableState, renderState, rootFormatContext, progressiveChunkSize, onError, onBrowserBailout, onAllReady, onShellReady, onShellError, onFatalError, void 0);
		children.trackedPostpones = {
			workingMap: /* @__PURE__ */ new Map(),
			rootNodes: [],
			rootSlots: null
		};
		return children;
	}
	function resumeRequest(children, postponedState, renderState, onError, onBrowserBailout, onAllReady, onShellReady, onShellError, onFatalError) {
		renderState = new RequestInstance(postponedState.resumableState, renderState, postponedState.rootFormatContext, postponedState.progressiveChunkSize, onError, onBrowserBailout, onAllReady, onShellReady, onShellError, onFatalError, null);
		renderState.nextSegmentId = postponedState.nextSegmentId;
		if ("number" === typeof postponedState.replaySlots) return onError = createPendingSegment(renderState, 0, null, postponedState.rootFormatContext, !1, !1), onError.parentFlushed = !0, children = createRenderTask(renderState, null, children, -1, null, onError, null, null, renderState.abortableTasks, null, postponedState.rootFormatContext, null, emptyTreeContext, null, null), pushComponentStack(children), renderState.pingedTasks.push(children), renderState;
		children = createReplayTask(renderState, null, {
			nodes: postponedState.replayNodes,
			slots: postponedState.replaySlots,
			pendingTasks: 0
		}, children, -1, null, null, renderState.abortableTasks, null, postponedState.rootFormatContext, null, emptyTreeContext, null, null);
		pushComponentStack(children);
		renderState.pingedTasks.push(children);
		return renderState;
	}
	function resumeAndPrerenderRequest(children, postponedState, renderState, onError, onBrowserBailout, onAllReady, onShellReady, onShellError, onFatalError) {
		children = resumeRequest(children, postponedState, renderState, onError, onBrowserBailout, onAllReady, onShellReady, onShellError, onFatalError);
		children.trackedPostpones = {
			workingMap: /* @__PURE__ */ new Map(),
			rootNodes: [],
			rootSlots: null
		};
		return children;
	}
	var currentRequest = null;
	function pingTask(request, task) {
		request.pingedTasks.push(task);
		1 === request.pingedTasks.length && (request.flushScheduled = null !== request.destination, null !== request.trackedPostpones || 10 === request.status ? scheduleMicrotask(function() {
			return performWork(request);
		}) : scheduleWork(function() {
			return performWork(request);
		}));
	}
	function createSuspenseBoundary(request, row, fallbackAbortableTasks, preamble, defer) {
		fallbackAbortableTasks = {
			status: 0,
			rootSegmentID: -1,
			parentFlushed: !1,
			pendingTasks: 0,
			row,
			completedSegments: [],
			byteSize: 0,
			defer,
			fallbackAbortableTasks,
			errorDigest: null,
			contentState: createHoistableState(),
			fallbackState: createHoistableState(),
			preamble,
			tracked: null
		};
		null !== row && (row.pendingTasks++, preamble = row.boundaries, null !== preamble && (request.allPendingTasks++, fallbackAbortableTasks.pendingTasks++, preamble.push(fallbackAbortableTasks)), request = row.inheritedHoistables, null !== request && hoistHoistables(fallbackAbortableTasks.contentState, request));
		return fallbackAbortableTasks;
	}
	function createRenderTask(request, thenableState, node, childIndex, blockedBoundary, blockedSegment, blockedPreamble, hoistableState, abortSet, keyPath, formatContext, context, treeContext, row, componentStack) {
		request.allPendingTasks++;
		null === blockedBoundary ? request.pendingRootTasks++ : blockedBoundary.pendingTasks++;
		null !== row && row.pendingTasks++;
		var task = {
			replay: null,
			node,
			childIndex,
			ping: {
				resolve: function() {
					return pingTask(request, task);
				},
				reject: function(error) {
					request.aborted ? task.abortSet.delete(task) && finishAbortedTask(task, request, error) : pingTask(request, task);
				}
			},
			blockedBoundary,
			blockedSegment,
			blockedPreamble,
			hoistableState,
			abortSet,
			keyPath,
			formatContext,
			context,
			treeContext,
			row,
			componentStack,
			thenableState
		};
		abortSet.add(task);
		return task;
	}
	function createReplayTask(request, thenableState, replay, node, childIndex, blockedBoundary, hoistableState, abortSet, keyPath, formatContext, context, treeContext, row, componentStack) {
		request.allPendingTasks++;
		null === blockedBoundary ? request.pendingRootTasks++ : blockedBoundary.pendingTasks++;
		null !== row && row.pendingTasks++;
		replay.pendingTasks++;
		var task = {
			replay,
			node,
			childIndex,
			ping: {
				resolve: function() {
					return pingTask(request, task);
				},
				reject: function(error) {
					request.aborted ? task.abortSet.delete(task) && finishAbortedTask(task, request, error) : pingTask(request, task);
				}
			},
			blockedBoundary,
			blockedSegment: null,
			blockedPreamble: null,
			hoistableState,
			abortSet,
			keyPath,
			formatContext,
			context,
			treeContext,
			row,
			componentStack,
			thenableState
		};
		abortSet.add(task);
		return task;
	}
	function createPendingSegment(request, index, boundary, parentFormatContext, lastPushedText, textEmbedded) {
		return {
			status: 0,
			parentFlushed: !1,
			id: -1,
			index,
			chunks: [],
			children: [],
			preambleChildren: [],
			parentFormatContext,
			boundary,
			lastPushedText,
			textEmbedded
		};
	}
	function pushComponentStack(task) {
		var node = task.node;
		if ("object" === typeof node && null !== node) switch (node.$$typeof) {
			case REACT_ELEMENT_TYPE: task.componentStack = {
				parent: task.componentStack,
				type: node.type
			};
		}
	}
	function replaceSuspenseComponentStackWithSuspenseFallbackStack(componentStack) {
		return null === componentStack ? null : {
			parent: componentStack.parent,
			type: "Suspense Fallback"
		};
	}
	function getThrownInfo(node$jscomp$0) {
		var errorInfo = {};
		node$jscomp$0 && Object.defineProperty(errorInfo, "componentStack", {
			configurable: !0,
			enumerable: !0,
			get: function() {
				try {
					var info = "", node = node$jscomp$0;
					do
						info += describeComponentStackByType(node.type), node = node.parent;
					while (node);
					var JSCompiler_inline_result = info;
				} catch (x) {
					JSCompiler_inline_result = "\nError generating stack: " + x.message + "\n" + x.stack;
				}
				Object.defineProperty(errorInfo, "componentStack", { value: JSCompiler_inline_result });
				return JSCompiler_inline_result;
			}
		});
		return errorInfo;
	}
	function logRecoverableError(request, error, errorInfo) {
		if (isRecoverableError(error)) return request = request.onBrowserBailout, request(error, errorInfo), "";
		request = request.onError;
		error = request(error, errorInfo);
		if (null == error || "string" === typeof error) return "" === error ? void 0 : error;
	}
	function fatalError(request, error) {
		var onShellError = request.onShellError, onFatalError = request.onFatalError;
		0 !== request.pendingRootTasks && onShellError(error);
		onFatalError(error);
		endRenderLifetime(request);
		null !== request.destination ? (request.status = 13, closeWithError(request.destination, error)) : (request.status = 12, request.aborted || (request.fatalError = error));
	}
	function finishSuspenseListRow(request, row) {
		unblockSuspenseListRow(request, row.next, row.hoistables);
	}
	function unblockSuspenseListRow(request, unblockedRow, inheritedHoistables) {
		for (; null !== unblockedRow;) {
			null !== inheritedHoistables && (hoistHoistables(unblockedRow.hoistables, inheritedHoistables), unblockedRow.inheritedHoistables = inheritedHoistables);
			var unblockedBoundaries = unblockedRow.boundaries;
			if (null !== unblockedBoundaries) {
				unblockedRow.boundaries = null;
				for (var i = 0; i < unblockedBoundaries.length; i++) {
					var unblockedBoundary = unblockedBoundaries[i];
					null !== inheritedHoistables && hoistHoistables(unblockedBoundary.contentState, inheritedHoistables);
					finishedTask(request, unblockedBoundary, null, null);
				}
			}
			unblockedRow.pendingTasks--;
			if (0 < unblockedRow.pendingTasks) break;
			inheritedHoistables = unblockedRow.hoistables;
			unblockedRow = unblockedRow.next;
		}
	}
	function tryToResolveTogetherRow(request, togetherRow) {
		var boundaries = togetherRow.boundaries;
		if (null !== boundaries && togetherRow.pendingTasks === boundaries.length) {
			for (var allCompleteAndInlinable = !0, i = 0; i < boundaries.length; i++) {
				var rowBoundary = boundaries[i];
				if (1 !== rowBoundary.pendingTasks || rowBoundary.parentFlushed || isEligibleForOutlining(request, rowBoundary)) {
					allCompleteAndInlinable = !1;
					break;
				}
			}
			allCompleteAndInlinable && unblockSuspenseListRow(request, togetherRow, togetherRow.hoistables);
		}
	}
	function createSuspenseListRow(previousRow) {
		var newRow = {
			pendingTasks: 1,
			boundaries: null,
			hoistables: createHoistableState(),
			inheritedHoistables: null,
			together: !1,
			next: null
		};
		null !== previousRow && 0 < previousRow.pendingTasks && (newRow.pendingTasks++, newRow.boundaries = [], previousRow.next = newRow);
		return newRow;
	}
	function renderSuspenseListRows(request, task, keyPath, rows, revealOrder) {
		var prevKeyPath = task.keyPath, prevTreeContext = task.treeContext, prevRow = task.row;
		task.keyPath = keyPath;
		keyPath = rows.length;
		var previousSuspenseListRow = null;
		if (null !== task.replay) {
			var resumeSlots = task.replay.slots;
			if (null !== resumeSlots && "object" === typeof resumeSlots) for (var n = 0; n < keyPath; n++) {
				var i = "backwards" !== revealOrder && "unstable_legacy-backwards" !== revealOrder ? n : keyPath - 1 - n, node = rows[i];
				task.row = previousSuspenseListRow = createSuspenseListRow(previousSuspenseListRow);
				task.treeContext = pushTreeContext(prevTreeContext, keyPath, i);
				var resumeSegmentID = resumeSlots[i];
				"number" === typeof resumeSegmentID ? (resumeNode(request, task, resumeSegmentID, node, i), delete resumeSlots[i]) : renderNode(request, task, node, i);
				0 === --previousSuspenseListRow.pendingTasks && finishSuspenseListRow(request, previousSuspenseListRow);
			}
			else for (resumeSlots = 0; resumeSlots < keyPath; resumeSlots++) n = "backwards" !== revealOrder && "unstable_legacy-backwards" !== revealOrder ? resumeSlots : keyPath - 1 - resumeSlots, i = rows[n], task.row = previousSuspenseListRow = createSuspenseListRow(previousSuspenseListRow), task.treeContext = pushTreeContext(prevTreeContext, keyPath, n), renderNode(request, task, i, n), 0 === --previousSuspenseListRow.pendingTasks && finishSuspenseListRow(request, previousSuspenseListRow);
		} else if ("backwards" !== revealOrder && "unstable_legacy-backwards" !== revealOrder) for (revealOrder = 0; revealOrder < keyPath; revealOrder++) resumeSlots = rows[revealOrder], task.row = previousSuspenseListRow = createSuspenseListRow(previousSuspenseListRow), task.treeContext = pushTreeContext(prevTreeContext, keyPath, revealOrder), renderNode(request, task, resumeSlots, revealOrder), 0 === --previousSuspenseListRow.pendingTasks && finishSuspenseListRow(request, previousSuspenseListRow);
		else {
			resumeSlots = task.blockedSegment;
			n = resumeSlots.children.length;
			i = resumeSlots.chunks.length;
			for (node = 0; node < keyPath; node++) {
				resumeSegmentID = "unstable_legacy-backwards" === revealOrder ? keyPath - 1 - node : node;
				var node$40 = rows[resumeSegmentID];
				task.row = previousSuspenseListRow = createSuspenseListRow(previousSuspenseListRow);
				task.treeContext = pushTreeContext(prevTreeContext, keyPath, resumeSegmentID);
				var newSegment = createPendingSegment(request, i, null, task.formatContext, 0 === resumeSegmentID ? resumeSlots.lastPushedText : !0, !0);
				resumeSlots.children.splice(n, 0, newSegment);
				task.blockedSegment = newSegment;
				try {
					renderNode(request, task, node$40, resumeSegmentID), newSegment.lastPushedText && newSegment.textEmbedded && newSegment.chunks.push(textSeparator), newSegment.status = 1, finishedSegment(request, task.blockedBoundary, newSegment), 0 === --previousSuspenseListRow.pendingTasks && finishSuspenseListRow(request, previousSuspenseListRow);
				} catch (thrownValue) {
					throw newSegment.status = request.aborted ? 3 : 4, thrownValue;
				}
			}
			task.blockedSegment = resumeSlots;
			resumeSlots.lastPushedText = !1;
		}
		null !== prevRow && null !== previousSuspenseListRow && 0 < previousSuspenseListRow.pendingTasks && (prevRow.pendingTasks++, previousSuspenseListRow.next = prevRow);
		task.treeContext = prevTreeContext;
		task.row = prevRow;
		task.keyPath = prevKeyPath;
	}
	function renderWithHooks(request, task, keyPath, Component, props, secondArg) {
		var prevThenableState = task.thenableState;
		task.thenableState = null;
		currentlyRenderingComponent = {};
		currentlyRenderingTask = task;
		currentlyRenderingRequest = request;
		currentlyRenderingKeyPath = keyPath;
		actionStateCounter = localIdCounter = 0;
		actionStateMatchingIndex = -1;
		thenableIndexCounter = 0;
		thenableState = prevThenableState;
		for (request = Component(props, secondArg); didScheduleRenderPhaseUpdate;) didScheduleRenderPhaseUpdate = !1, actionStateCounter = localIdCounter = 0, actionStateMatchingIndex = -1, thenableIndexCounter = 0, numberOfReRenders += 1, workInProgressHook = null, request = Component(props, secondArg);
		resetHooksState();
		return request;
	}
	function finishFunctionComponent(request, task, keyPath, children, hasId, actionStateCount, actionStateMatchingIndex) {
		var didEmitActionStateMarkers = !1;
		if (0 !== actionStateCount && null !== request.formState) {
			var segment = task.blockedSegment;
			if (null !== segment) {
				didEmitActionStateMarkers = !0;
				segment = segment.chunks;
				for (var i = 0; i < actionStateCount; i++) i === actionStateMatchingIndex ? segment.push(formStateMarkerIsMatching) : segment.push(formStateMarkerIsNotMatching);
			}
		}
		actionStateCount = task.keyPath;
		task.keyPath = keyPath;
		hasId ? (keyPath = task.treeContext, task.treeContext = pushTreeContext(keyPath, 1, 0), renderNode(request, task, children, -1), task.treeContext = keyPath) : didEmitActionStateMarkers ? renderNode(request, task, children, -1) : renderNodeDestructive(request, task, children, -1);
		task.keyPath = actionStateCount;
	}
	function renderElement(request, task, keyPath, type, props, ref) {
		if ("function" === typeof type) if (type.prototype && type.prototype.isReactComponent) {
			var newProps = props;
			if ("ref" in props) {
				newProps = {};
				for (var propName in props) "ref" !== propName && (newProps[propName] = props[propName]);
			}
			var defaultProps = type.defaultProps;
			if (defaultProps) {
				newProps === props && (newProps = assign({}, newProps, props));
				for (var propName$45 in defaultProps) void 0 === newProps[propName$45] && (newProps[propName$45] = defaultProps[propName$45]);
			}
			var JSCompiler_inline_result = newProps;
			var context = emptyContextObject, contextType = type.contextType;
			"object" === typeof contextType && null !== contextType && (context = contextType._currentValue);
			var JSCompiler_inline_result$jscomp$0 = new type(JSCompiler_inline_result, context);
			var initialState = void 0 !== JSCompiler_inline_result$jscomp$0.state ? JSCompiler_inline_result$jscomp$0.state : null;
			JSCompiler_inline_result$jscomp$0.updater = classComponentUpdater;
			JSCompiler_inline_result$jscomp$0.props = JSCompiler_inline_result;
			JSCompiler_inline_result$jscomp$0.state = initialState;
			var internalInstance = {
				queue: [],
				replace: !1
			};
			JSCompiler_inline_result$jscomp$0._reactInternals = internalInstance;
			var contextType$jscomp$0 = type.contextType;
			JSCompiler_inline_result$jscomp$0.context = "object" === typeof contextType$jscomp$0 && null !== contextType$jscomp$0 ? contextType$jscomp$0._currentValue : emptyContextObject;
			var getDerivedStateFromProps = type.getDerivedStateFromProps;
			if ("function" === typeof getDerivedStateFromProps) {
				var partialState = getDerivedStateFromProps(JSCompiler_inline_result, initialState);
				JSCompiler_inline_result$jscomp$0.state = null === partialState || void 0 === partialState ? initialState : assign({}, initialState, partialState);
			}
			if ("function" !== typeof type.getDerivedStateFromProps && "function" !== typeof JSCompiler_inline_result$jscomp$0.getSnapshotBeforeUpdate && ("function" === typeof JSCompiler_inline_result$jscomp$0.UNSAFE_componentWillMount || "function" === typeof JSCompiler_inline_result$jscomp$0.componentWillMount)) {
				var oldState = JSCompiler_inline_result$jscomp$0.state;
				"function" === typeof JSCompiler_inline_result$jscomp$0.componentWillMount && JSCompiler_inline_result$jscomp$0.componentWillMount();
				"function" === typeof JSCompiler_inline_result$jscomp$0.UNSAFE_componentWillMount && JSCompiler_inline_result$jscomp$0.UNSAFE_componentWillMount();
				oldState !== JSCompiler_inline_result$jscomp$0.state && classComponentUpdater.enqueueReplaceState(JSCompiler_inline_result$jscomp$0, JSCompiler_inline_result$jscomp$0.state, null);
				if (null !== internalInstance.queue && 0 < internalInstance.queue.length) {
					var oldQueue = internalInstance.queue, oldReplace = internalInstance.replace;
					internalInstance.queue = null;
					internalInstance.replace = !1;
					if (oldReplace && 1 === oldQueue.length) JSCompiler_inline_result$jscomp$0.state = oldQueue[0];
					else {
						for (var nextState = oldReplace ? oldQueue[0] : JSCompiler_inline_result$jscomp$0.state, dontMutate = !0, i = oldReplace ? 1 : 0; i < oldQueue.length; i++) {
							var partial = oldQueue[i], partialState$jscomp$0 = "function" === typeof partial ? partial.call(JSCompiler_inline_result$jscomp$0, nextState, JSCompiler_inline_result, void 0) : partial;
							null != partialState$jscomp$0 && (dontMutate ? (dontMutate = !1, nextState = assign({}, nextState, partialState$jscomp$0)) : assign(nextState, partialState$jscomp$0));
						}
						JSCompiler_inline_result$jscomp$0.state = nextState;
					}
				} else internalInstance.queue = null;
			}
			var nextChildren = JSCompiler_inline_result$jscomp$0.render();
			if (request.aborted) throw null;
			var prevKeyPath = task.keyPath;
			task.keyPath = keyPath;
			renderNodeDestructive(request, task, nextChildren, -1);
			task.keyPath = prevKeyPath;
		} else {
			var value = renderWithHooks(request, task, keyPath, type, props, void 0);
			if (request.aborted) throw null;
			finishFunctionComponent(request, task, keyPath, value, 0 !== localIdCounter, actionStateCounter, actionStateMatchingIndex);
		}
		else if ("string" === typeof type) {
			var segment = task.blockedSegment;
			if (null === segment) {
				var children = props.children, prevContext = task.formatContext, prevKeyPath$jscomp$0 = task.keyPath;
				task.formatContext = getChildFormatContext(prevContext, type, props);
				task.keyPath = keyPath;
				renderNode(request, task, children, -1);
				task.formatContext = prevContext;
				task.keyPath = prevKeyPath$jscomp$0;
			} else {
				var children$42 = pushStartInstance(segment.chunks, type, props, request.resumableState, request.renderState, task.blockedPreamble, task.hoistableState, task.formatContext, segment.lastPushedText);
				segment.lastPushedText = !1;
				var prevContext$43 = task.formatContext, prevKeyPath$44 = task.keyPath;
				task.keyPath = keyPath;
				if (3 === (task.formatContext = getChildFormatContext(prevContext$43, type, props)).insertionMode) {
					var preambleSegment = createPendingSegment(request, 0, null, task.formatContext, !1, !1);
					segment.preambleChildren.push(preambleSegment);
					task.blockedSegment = preambleSegment;
					try {
						renderNode(request, task, children$42, -1), preambleSegment.lastPushedText && preambleSegment.textEmbedded && preambleSegment.chunks.push(textSeparator), preambleSegment.status = 1, finishedSegment(request, task.blockedBoundary, preambleSegment);
					} finally {
						task.blockedSegment = segment;
					}
				} else renderNode(request, task, children$42, -1);
				task.formatContext = prevContext$43;
				task.keyPath = prevKeyPath$44;
				a: {
					var target = segment.chunks, resumableState = request.resumableState;
					switch (type) {
						case "title":
						case "style":
						case "script":
						case "area":
						case "base":
						case "br":
						case "col":
						case "embed":
						case "hr":
						case "img":
						case "input":
						case "keygen":
						case "link":
						case "meta":
						case "param":
						case "source":
						case "track":
						case "wbr": break a;
						case "body":
							if (1 >= prevContext$43.insertionMode) {
								resumableState.hasBody = !0;
								break a;
							}
							break;
						case "html":
							if (0 === prevContext$43.insertionMode) {
								resumableState.hasHtml = !0;
								break a;
							}
							break;
						case "head": if (1 >= prevContext$43.insertionMode) break a;
					}
					target.push(endChunkForTag(type));
				}
				segment.lastPushedText = !1;
			}
		} else {
			switch (type) {
				case REACT_LEGACY_HIDDEN_TYPE:
				case REACT_STRICT_MODE_TYPE:
				case REACT_PROFILER_TYPE:
				case REACT_FRAGMENT_TYPE:
					var prevKeyPath$jscomp$1 = task.keyPath;
					task.keyPath = keyPath;
					renderNodeDestructive(request, task, props.children, -1);
					task.keyPath = prevKeyPath$jscomp$1;
					return;
				case REACT_ACTIVITY_TYPE:
					var segment$jscomp$0 = task.blockedSegment;
					if (null === segment$jscomp$0) {
						if ("hidden" !== props.mode) {
							var prevKeyPath$jscomp$2 = task.keyPath;
							task.keyPath = keyPath;
							renderNode(request, task, props.children, -1);
							task.keyPath = prevKeyPath$jscomp$2;
						}
					} else if ("hidden" !== props.mode) {
						segment$jscomp$0.chunks.push(startActivityBoundary);
						segment$jscomp$0.lastPushedText = !1;
						var prevKeyPath$47 = task.keyPath;
						task.keyPath = keyPath;
						renderNode(request, task, props.children, -1);
						task.keyPath = prevKeyPath$47;
						segment$jscomp$0.chunks.push(endActivityBoundary);
						segment$jscomp$0.lastPushedText = !1;
					}
					return;
				case REACT_SUSPENSE_LIST_TYPE:
					a: {
						var children$jscomp$0 = props.children, revealOrder = props.revealOrder;
						if ("independent" !== revealOrder && "together" !== revealOrder) {
							if (isArrayImpl(children$jscomp$0)) {
								renderSuspenseListRows(request, task, keyPath, children$jscomp$0, revealOrder);
								break a;
							}
							var iteratorFn = getIteratorFn(children$jscomp$0);
							if (iteratorFn) {
								var iterator = iteratorFn.call(children$jscomp$0);
								if (iterator) {
									var step = iterator.next();
									if (!step.done) {
										do
											step = iterator.next();
										while (!step.done);
										renderSuspenseListRows(request, task, keyPath, children$jscomp$0, revealOrder);
									}
									break a;
								}
							}
						}
						if ("together" === revealOrder) {
							var prevKeyPath$41 = task.keyPath, prevRow = task.row, newRow = task.row = createSuspenseListRow(null);
							newRow.boundaries = [];
							newRow.together = !0;
							task.keyPath = keyPath;
							renderNodeDestructive(request, task, children$jscomp$0, -1);
							0 === --newRow.pendingTasks && finishSuspenseListRow(request, newRow);
							task.keyPath = prevKeyPath$41;
							task.row = prevRow;
							null !== prevRow && 0 < newRow.pendingTasks && (prevRow.pendingTasks++, newRow.next = prevRow);
						} else {
							var prevKeyPath$jscomp$3 = task.keyPath;
							task.keyPath = keyPath;
							renderNodeDestructive(request, task, children$jscomp$0, -1);
							task.keyPath = prevKeyPath$jscomp$3;
						}
					}
					return;
				case REACT_VIEW_TRANSITION_TYPE:
					var prevContext$jscomp$0 = task.formatContext, prevKeyPath$jscomp$4 = task.keyPath;
					var resumableState$jscomp$0 = request.resumableState;
					if (null != props.name && "auto" !== props.name) var JSCompiler_inline_result$jscomp$2 = props.name;
					else JSCompiler_inline_result$jscomp$2 = makeId(resumableState$jscomp$0, getTreeId(task.treeContext), 0);
					var autoName = JSCompiler_inline_result$jscomp$2, resumableState$jscomp$1 = request.resumableState, update = getViewTransitionClassName(props.default, props.update), enter = getViewTransitionClassName(props.default, props.enter), exit = getViewTransitionClassName(props.default, props.exit), share = getViewTransitionClassName(props.default, props.share), name = props.name;
					update ??= "auto";
					enter ??= "auto";
					exit ??= "auto";
					if (null == name) {
						var parentViewTransition = prevContext$jscomp$0.viewTransition;
						null !== parentViewTransition ? (name = parentViewTransition.name, share = parentViewTransition.share) : (name = "auto", share = "none");
					} else share ??= "auto", prevContext$jscomp$0.tagScope & 4 && (resumableState$jscomp$1.instructions |= 128);
					prevContext$jscomp$0.tagScope & 8 ? resumableState$jscomp$1.instructions |= 128 : exit = "none";
					prevContext$jscomp$0.tagScope & 16 ? resumableState$jscomp$1.instructions |= 128 : enter = "none";
					var viewTransition = {
						update,
						enter,
						exit,
						share,
						parentEnter: "none",
						parentExit: "none",
						name,
						autoName,
						nameIdx: 0
					}, subtreeScope = prevContext$jscomp$0.tagScope & -25;
					subtreeScope = "none" !== update ? subtreeScope | 32 : subtreeScope & -33;
					"none" !== enter && (subtreeScope |= 64);
					task.formatContext = createFormatContext(prevContext$jscomp$0.insertionMode, prevContext$jscomp$0.selectedValue, subtreeScope, viewTransition);
					task.keyPath = keyPath;
					if (null != props.name && "auto" !== props.name) renderNodeDestructive(request, task, props.children, -1);
					else {
						var prevTreeContext = task.treeContext;
						task.treeContext = pushTreeContext(prevTreeContext, 1, 0);
						renderNode(request, task, props.children, -1);
						task.treeContext = prevTreeContext;
					}
					task.formatContext = prevContext$jscomp$0;
					task.keyPath = prevKeyPath$jscomp$4;
					return;
				case REACT_SCOPE_TYPE: throw Error(formatProdErrorMessage(343));
				case REACT_SUSPENSE_TYPE:
					a: if (null !== task.replay) {
						var prevKeyPath$27 = task.keyPath, prevContext$28 = task.formatContext, prevRow$29 = task.row;
						task.keyPath = keyPath;
						task.formatContext = getSuspenseContentFormatContext(request.resumableState, prevContext$28);
						task.row = null;
						var content$30 = props.children;
						try {
							renderNode(request, task, content$30, -1);
						} finally {
							task.keyPath = prevKeyPath$27, task.formatContext = prevContext$28, task.row = prevRow$29;
						}
					} else {
						var prevKeyPath$jscomp$5 = task.keyPath, prevContext$jscomp$1 = task.formatContext, prevRow$jscomp$0 = task.row, parentBoundary = task.blockedBoundary, parentPreamble = task.blockedPreamble, parentHoistableState = task.hoistableState, parentSegment = task.blockedSegment, fallback = props.fallback, content = props.children, fallbackAbortSet = /* @__PURE__ */ new Set(), newBoundary = createSuspenseBoundary(request, task.row, fallbackAbortSet, 2 > task.formatContext.insertionMode ? {
							content: createPreambleState(),
							fallback: createPreambleState()
						} : null, !1), boundarySegment = createPendingSegment(request, parentSegment.chunks.length, newBoundary, task.formatContext, !1, !1);
						parentSegment.children.push(boundarySegment);
						parentSegment.lastPushedText = !1;
						var contentRootSegment = createPendingSegment(request, 0, null, task.formatContext, !1, !1);
						contentRootSegment.parentFlushed = !0;
						var trackedPostpones = request.trackedPostpones;
						if (null !== trackedPostpones) {
							var suspenseComponentStack = task.componentStack, fallbackKeyPath = [
								keyPath[0],
								"Suspense Fallback",
								keyPath[2]
							];
							if (null !== trackedPostpones) {
								var fallbackReplayNode = [
									fallbackKeyPath[1],
									fallbackKeyPath[2],
									[],
									null
								];
								trackedPostpones.workingMap.set(fallbackKeyPath, fallbackReplayNode);
								newBoundary.tracked = {
									contentKeyPath: keyPath,
									fallbackNode: fallbackReplayNode
								};
							}
							task.blockedSegment = boundarySegment;
							task.blockedPreamble = null === newBoundary.preamble ? null : newBoundary.preamble.fallback;
							task.keyPath = fallbackKeyPath;
							task.formatContext = getSuspenseFallbackFormatContext(request.resumableState, prevContext$jscomp$1);
							task.componentStack = replaceSuspenseComponentStackWithSuspenseFallbackStack(suspenseComponentStack);
							try {
								renderNode(request, task, fallback, -1), boundarySegment.lastPushedText && boundarySegment.textEmbedded && boundarySegment.chunks.push(textSeparator), boundarySegment.status = 1, finishedSegment(request, parentBoundary, boundarySegment);
							} catch (thrownValue) {
								throw boundarySegment.status = request.aborted ? 3 : 4, thrownValue;
							} finally {
								task.blockedSegment = parentSegment, task.blockedPreamble = parentPreamble, task.keyPath = prevKeyPath$jscomp$5, task.formatContext = prevContext$jscomp$1;
							}
							var suspendedPrimaryTask = createRenderTask(request, null, content, -1, newBoundary, contentRootSegment, null === newBoundary.preamble ? null : newBoundary.preamble.content, newBoundary.contentState, task.abortSet, keyPath, getSuspenseContentFormatContext(request.resumableState, task.formatContext), task.context, task.treeContext, null, suspenseComponentStack);
							pushComponentStack(suspendedPrimaryTask);
							request.pingedTasks.push(suspendedPrimaryTask);
						} else {
							task.blockedBoundary = newBoundary;
							task.blockedPreamble = null === newBoundary.preamble ? null : newBoundary.preamble.content;
							task.hoistableState = newBoundary.contentState;
							task.blockedSegment = contentRootSegment;
							task.keyPath = keyPath;
							task.formatContext = getSuspenseContentFormatContext(request.resumableState, prevContext$jscomp$1);
							task.row = null;
							try {
								if (renderNode(request, task, content, -1), contentRootSegment.lastPushedText && contentRootSegment.textEmbedded && contentRootSegment.chunks.push(textSeparator), contentRootSegment.status = 1, finishedSegment(request, newBoundary, contentRootSegment), queueCompletedSegment(newBoundary, contentRootSegment), 0 === newBoundary.pendingTasks && 0 === newBoundary.status) {
									if (newBoundary.status = 1, !isEligibleForOutlining(request, newBoundary)) {
										null !== prevRow$jscomp$0 && 0 === --prevRow$jscomp$0.pendingTasks && finishSuspenseListRow(request, prevRow$jscomp$0);
										0 === request.pendingRootTasks && task.blockedPreamble && preparePreamble(request);
										break a;
									}
								} else null !== prevRow$jscomp$0 && prevRow$jscomp$0.together && tryToResolveTogetherRow(request, prevRow$jscomp$0);
							} catch (thrownValue$31) {
								newBoundary.status = 4;
								if (request.aborted) {
									contentRootSegment.status = 3;
									var error = request.fatalError;
								} else contentRootSegment.status = 4, error = thrownValue$31;
								var thrownInfo = getThrownInfo(task.componentStack);
								newBoundary.errorDigest = logRecoverableError(request, error, thrownInfo);
								untrackBoundary(request, newBoundary);
							} finally {
								task.blockedBoundary = parentBoundary, task.blockedPreamble = parentPreamble, task.hoistableState = parentHoistableState, task.blockedSegment = parentSegment, task.keyPath = prevKeyPath$jscomp$5, task.formatContext = prevContext$jscomp$1, task.row = prevRow$jscomp$0;
							}
							var suspendedFallbackTask = createRenderTask(request, null, fallback, -1, parentBoundary, boundarySegment, null === newBoundary.preamble ? null : newBoundary.preamble.fallback, newBoundary.fallbackState, fallbackAbortSet, [
								keyPath[0],
								"Suspense Fallback",
								keyPath[2]
							], getSuspenseFallbackFormatContext(request.resumableState, task.formatContext), task.context, task.treeContext, task.row, replaceSuspenseComponentStackWithSuspenseFallbackStack(task.componentStack));
							pushComponentStack(suspendedFallbackTask);
							request.pingedTasks.push(suspendedFallbackTask);
						}
					}
					return;
			}
			if ("object" === typeof type && null !== type) switch (type.$$typeof) {
				case REACT_FORWARD_REF_TYPE:
					if ("ref" in props) {
						var propsWithoutRef = {};
						for (var key in props) "ref" !== key && (propsWithoutRef[key] = props[key]);
					} else propsWithoutRef = props;
					finishFunctionComponent(request, task, keyPath, renderWithHooks(request, task, keyPath, type.render, propsWithoutRef, ref), 0 !== localIdCounter, actionStateCounter, actionStateMatchingIndex);
					return;
				case REACT_MEMO_TYPE:
					renderElement(request, task, keyPath, type.type, props, ref);
					return;
				case REACT_CONTEXT_TYPE:
					var children$jscomp$2 = props.children, prevKeyPath$jscomp$6 = task.keyPath, nextValue = props.value;
					var prevValue = type._currentValue;
					type._currentValue = nextValue;
					var prevNode = currentActiveSnapshot, newNode = {
						parent: prevNode,
						depth: null === prevNode ? 0 : prevNode.depth + 1,
						context: type,
						parentValue: prevValue,
						value: nextValue
					};
					currentActiveSnapshot = newNode;
					task.context = newNode;
					task.keyPath = keyPath;
					renderNodeDestructive(request, task, children$jscomp$2, -1);
					var prevSnapshot = currentActiveSnapshot;
					if (null === prevSnapshot) throw Error(formatProdErrorMessage(403));
					prevSnapshot.context._currentValue = prevSnapshot.parentValue;
					task.context = currentActiveSnapshot = prevSnapshot.parent;
					task.keyPath = prevKeyPath$jscomp$6;
					return;
				case REACT_CONSUMER_TYPE:
					var render = props.children, newChildren = render(type._context._currentValue), prevKeyPath$jscomp$7 = task.keyPath;
					task.keyPath = keyPath;
					renderNodeDestructive(request, task, newChildren, -1);
					task.keyPath = prevKeyPath$jscomp$7;
					return;
				case REACT_LAZY_TYPE:
					var init = type._init;
					var Component = init(type._payload);
					if (request.aborted) throw null;
					renderElement(request, task, keyPath, Component, props, ref);
					return;
			}
			throw Error(formatProdErrorMessage(130, null == type ? type : typeof type, ""));
		}
	}
	function resumeNode(request, task, segmentId, node, childIndex) {
		var prevReplay = task.replay, blockedBoundary = task.blockedBoundary, resumedSegment = createPendingSegment(request, 0, null, task.formatContext, !1, !1);
		resumedSegment.id = segmentId;
		resumedSegment.parentFlushed = !0;
		try {
			task.replay = null, task.blockedSegment = resumedSegment, renderNode(request, task, node, childIndex), resumedSegment.status = 1, finishedSegment(request, blockedBoundary, resumedSegment), null === blockedBoundary ? request.completedRootSegment = resumedSegment : (queueCompletedSegment(blockedBoundary, resumedSegment), blockedBoundary.parentFlushed && request.partialBoundaries.push(blockedBoundary));
		} finally {
			task.replay = prevReplay, task.blockedSegment = null;
		}
	}
	function renderNodeDestructive(request, task, node, childIndex) {
		null !== task.replay && "number" === typeof task.replay.slots ? resumeNode(request, task, task.replay.slots, node, childIndex) : (task.node = node, task.childIndex = childIndex, node = task.componentStack, pushComponentStack(task), retryNode(request, task), task.componentStack = node);
	}
	function retryNode(request, task) {
		var node = task.node, childIndex = task.childIndex;
		if (null !== node) {
			if ("object" === typeof node) {
				switch (node.$$typeof) {
					case REACT_ELEMENT_TYPE:
						var type = node.type, key = node.key, props = node.props;
						node = props.ref;
						var ref = void 0 !== node ? node : null, name = getComponentNameFromType(type), keyOrIndex = null == key || key === REACT_OPTIMISTIC_KEY ? -1 === childIndex ? 0 : childIndex : key;
						key = [
							task.keyPath,
							name,
							keyOrIndex
						];
						if (null !== task.replay) a: {
							var replay = task.replay;
							childIndex = replay.nodes;
							for (node = 0; node < childIndex.length; node++) {
								var node$jscomp$0 = childIndex[node];
								if (keyOrIndex === node$jscomp$0[1]) {
									if (4 === node$jscomp$0.length) {
										if (null !== name && name !== node$jscomp$0[0]) throw Error(formatProdErrorMessage(490, node$jscomp$0[0], name));
										var childNodes = node$jscomp$0[2], childSlots = node$jscomp$0[3], currentNode = task.node;
										task.replay = {
											nodes: childNodes,
											slots: childSlots,
											pendingTasks: 1
										};
										try {
											renderElement(request, task, key, type, props, ref);
											if (1 === task.replay.pendingTasks && 0 < task.replay.nodes.length) throw Error(formatProdErrorMessage(488));
											task.replay.pendingTasks--;
										} catch (x) {
											if ("object" === typeof x && null !== x && (x === SuspenseException || "function" === typeof x.then || "Maximum call stack size exceeded" === x.message)) throw task.node === currentNode ? task.replay = replay : childIndex.splice(node, 1), x;
											task.replay.pendingTasks--;
											key = getThrownInfo(task.componentStack);
											currentNode = request;
											props = task.blockedBoundary;
											request = request.aborted ? request.fatalError : x;
											key = logRecoverableError(currentNode, request, key);
											abortRemainingReplayNodes(currentNode, props, childNodes, childSlots, request, key);
										}
										task.replay = replay;
									} else {
										if (type !== REACT_SUSPENSE_TYPE) throw Error(formatProdErrorMessage(490, "Suspense", getComponentNameFromType(type) || "Unknown"));
										b: {
											replay = node$jscomp$0[5];
											type = node$jscomp$0[2];
											ref = node$jscomp$0[3];
											name = null === node$jscomp$0[4] ? [] : node$jscomp$0[4][2];
											node$jscomp$0 = null === node$jscomp$0[4] ? null : node$jscomp$0[4][3];
											keyOrIndex = task.keyPath;
											var prevContext = task.formatContext, prevRow = task.row, previousReplaySet = task.replay, parentBoundary = task.blockedBoundary, parentHoistableState = task.hoistableState, content = props.children;
											props = props.fallback;
											var fallbackAbortSet = /* @__PURE__ */ new Set(), resumedBoundary = createSuspenseBoundary(request, task.row, fallbackAbortSet, 2 > task.formatContext.insertionMode ? {
												content: createPreambleState(),
												fallback: createPreambleState()
											} : null, !1);
											resumedBoundary.parentFlushed = !0;
											resumedBoundary.rootSegmentID = replay;
											task.blockedBoundary = resumedBoundary;
											task.hoistableState = resumedBoundary.contentState;
											task.keyPath = key;
											task.formatContext = getSuspenseContentFormatContext(request.resumableState, prevContext);
											task.row = null;
											task.replay = {
												nodes: type,
												slots: ref,
												pendingTasks: 1
											};
											try {
												renderNode(request, task, content, -1);
												if (1 === task.replay.pendingTasks && 0 < task.replay.nodes.length) throw Error(formatProdErrorMessage(488));
												task.replay.pendingTasks--;
												if (0 === resumedBoundary.pendingTasks && 0 === resumedBoundary.status) {
													resumedBoundary.status = 1;
													request.completedBoundaries.push(resumedBoundary);
													break b;
												}
											} catch (thrownValue) {
												resumedBoundary.status = 4, childNodes = request.aborted ? request.fatalError : thrownValue, childSlots = getThrownInfo(task.componentStack), currentNode = logRecoverableError(request, childNodes, childSlots), resumedBoundary.errorDigest = currentNode, task.replay.pendingTasks--, request.clientRenderedBoundaries.push(resumedBoundary);
											} finally {
												task.blockedBoundary = parentBoundary, task.hoistableState = parentHoistableState, task.replay = previousReplaySet, task.keyPath = keyOrIndex, task.formatContext = prevContext, task.row = prevRow;
											}
											childNodes = createReplayTask(request, null, {
												nodes: name,
												slots: node$jscomp$0,
												pendingTasks: 0
											}, props, -1, parentBoundary, resumedBoundary.fallbackState, fallbackAbortSet, [
												key[0],
												"Suspense Fallback",
												key[2]
											], getSuspenseFallbackFormatContext(request.resumableState, task.formatContext), task.context, task.treeContext, task.row, replaceSuspenseComponentStackWithSuspenseFallbackStack(task.componentStack));
											pushComponentStack(childNodes);
											request.pingedTasks.push(childNodes);
										}
									}
									childIndex.splice(node, 1);
									break a;
								}
							}
						}
						else renderElement(request, task, key, type, props, ref);
						return;
					case REACT_PORTAL_TYPE: throw Error(formatProdErrorMessage(257));
					case REACT_LAZY_TYPE:
						childNodes = node._init;
						node = childNodes(node._payload);
						if (request.aborted) throw null;
						renderNodeDestructive(request, task, node, childIndex);
						return;
				}
				if (isArrayImpl(node)) {
					renderChildrenArray(request, task, node, childIndex);
					return;
				}
				if (childNodes = getIteratorFn(node)) {
					if (childNodes = childNodes.call(node)) {
						node = childNodes.next();
						if (!node.done) {
							childSlots = [];
							do
								childSlots.push(node.value), node = childNodes.next();
							while (!node.done);
							renderChildrenArray(request, task, childSlots, childIndex);
						}
						return;
					}
				}
				if ("function" === typeof node.then) return task.thenableState = null, renderNodeDestructive(request, task, unwrapThenable(node), childIndex);
				if (node.$$typeof === REACT_CONTEXT_TYPE) return renderNodeDestructive(request, task, node._currentValue, childIndex);
				childIndex = Object.prototype.toString.call(node);
				throw Error(formatProdErrorMessage(31, "[object Object]" === childIndex ? "object with keys {" + Object.keys(node).join(", ") + "}" : childIndex));
			}
			if ("string" === typeof node) childIndex = task.blockedSegment, null !== childIndex && (childIndex.lastPushedText = pushTextInstance(childIndex.chunks, node, request.renderState, childIndex.lastPushedText));
			else if ("number" === typeof node || "bigint" === typeof node) childIndex = task.blockedSegment, null !== childIndex && (childIndex.lastPushedText = pushTextInstance(childIndex.chunks, "" + node, request.renderState, childIndex.lastPushedText));
		}
	}
	function renderChildrenArray(request, task, children, childIndex) {
		var prevKeyPath = task.keyPath;
		if (-1 !== childIndex && (task.keyPath = [
			task.keyPath,
			"Fragment",
			childIndex
		], null !== task.replay)) {
			for (var replay = task.replay, replayNodes = replay.nodes, j = 0; j < replayNodes.length; j++) {
				var node = replayNodes[j];
				if (node[1] === childIndex) {
					childIndex = node[2];
					node = node[3];
					task.replay = {
						nodes: childIndex,
						slots: node,
						pendingTasks: 1
					};
					try {
						renderChildrenArray(request, task, children, -1);
						if (1 === task.replay.pendingTasks && 0 < task.replay.nodes.length) throw Error(formatProdErrorMessage(488));
						task.replay.pendingTasks--;
					} catch (x) {
						if ("object" === typeof x && null !== x && (x === SuspenseException || "function" === typeof x.then)) throw x;
						task.replay.pendingTasks--;
						var thrownInfo = getThrownInfo(task.componentStack);
						children = request;
						var boundary = task.blockedBoundary;
						request = request.aborted ? request.fatalError : x;
						thrownInfo = logRecoverableError(children, request, thrownInfo);
						abortRemainingReplayNodes(children, boundary, childIndex, node, request, thrownInfo);
					}
					task.replay = replay;
					replayNodes.splice(j, 1);
					break;
				}
			}
			task.keyPath = prevKeyPath;
			return;
		}
		replay = task.treeContext;
		replayNodes = children.length;
		if (null !== task.replay && (j = task.replay.slots, null !== j && "object" === typeof j)) {
			for (childIndex = 0; childIndex < replayNodes; childIndex++) node = children[childIndex], task.treeContext = pushTreeContext(replay, replayNodes, childIndex), boundary = j[childIndex], "number" === typeof boundary ? (resumeNode(request, task, boundary, node, childIndex), delete j[childIndex]) : renderNode(request, task, node, childIndex);
			task.treeContext = replay;
			task.keyPath = prevKeyPath;
			return;
		}
		for (j = 0; j < replayNodes; j++) childIndex = children[j], task.treeContext = pushTreeContext(replay, replayNodes, j), renderNode(request, task, childIndex, j);
		task.treeContext = replay;
		task.keyPath = prevKeyPath;
	}
	function trackPostponedBoundary(request, trackedPostpones, boundary) {
		boundary.status = 5;
		boundary.rootSegmentID = request.nextSegmentId++;
		var tracked = boundary.tracked;
		if (null === tracked) throw Error(formatProdErrorMessage(486));
		request = tracked.contentKeyPath;
		if (null === request) throw Error(formatProdErrorMessage(486));
		tracked = tracked.fallbackNode;
		var children = [], boundaryNode = trackedPostpones.workingMap.get(request);
		if (void 0 === boundaryNode) return boundary = [
			request[1],
			request[2],
			children,
			null,
			tracked,
			boundary.rootSegmentID
		], trackedPostpones.workingMap.set(request, boundary), addToReplayParent(boundary, request[0], trackedPostpones), boundary;
		boundaryNode[4] = tracked;
		boundaryNode[5] = boundary.rootSegmentID;
		return boundaryNode;
	}
	function trackPostpone(request, trackedPostpones, task, segment) {
		segment.status = 5;
		var keyPath = task.keyPath, boundary = task.blockedBoundary;
		if (null === boundary) segment.id = request.nextSegmentId++, trackedPostpones.rootSlots = segment.id, null !== request.completedRootSegment && (request.completedRootSegment.status = 5);
		else {
			if (null !== boundary && 0 === boundary.status) {
				var boundaryNode = trackPostponedBoundary(request, trackedPostpones, boundary);
				if (null !== boundary.tracked && boundary.tracked.contentKeyPath === keyPath && -1 === task.childIndex) {
					-1 === segment.id && (segment.id = segment.parentFlushed ? boundary.rootSegmentID : request.nextSegmentId++);
					boundaryNode[3] = segment.id;
					return;
				}
			}
			-1 === segment.id && (segment.id = segment.parentFlushed && null !== boundary ? boundary.rootSegmentID : request.nextSegmentId++);
			if (-1 === task.childIndex) null === keyPath ? trackedPostpones.rootSlots = segment.id : (task = trackedPostpones.workingMap.get(keyPath), void 0 === task ? (task = [
				keyPath[1],
				keyPath[2],
				[],
				segment.id
			], addToReplayParent(task, keyPath[0], trackedPostpones)) : task[3] = segment.id);
			else {
				if (null === keyPath) {
					if (request = trackedPostpones.rootSlots, null === request) request = trackedPostpones.rootSlots = {};
					else if ("number" === typeof request) throw Error(formatProdErrorMessage(491));
				} else if (boundary = trackedPostpones.workingMap, boundaryNode = boundary.get(keyPath), void 0 === boundaryNode) request = {}, boundaryNode = [
					keyPath[1],
					keyPath[2],
					[],
					request
				], boundary.set(keyPath, boundaryNode), addToReplayParent(boundaryNode, keyPath[0], trackedPostpones);
				else if (request = boundaryNode[3], null === request) request = boundaryNode[3] = {};
				else if ("number" === typeof request) throw Error(formatProdErrorMessage(491));
				request[task.childIndex] = segment.id;
			}
		}
	}
	function untrackBoundary(request, boundary) {
		request = request.trackedPostpones;
		null !== request && (boundary = boundary.tracked, null !== boundary && (boundary = boundary.contentKeyPath, null !== boundary && (request = request.workingMap.get(boundary), void 0 !== request && (request.length = 4, request[2] = [], request[3] = null))));
	}
	function spawnNewSuspendedReplayTask(request, task, thenableState) {
		return createReplayTask(request, thenableState, task.replay, task.node, task.childIndex, task.blockedBoundary, task.hoistableState, task.abortSet, task.keyPath, task.formatContext, task.context, task.treeContext, task.row, task.componentStack);
	}
	function spawnNewSuspendedRenderTask(request, task, thenableState) {
		var segment = task.blockedSegment, newSegment = createPendingSegment(request, segment.chunks.length, null, task.formatContext, segment.lastPushedText, !0);
		segment.children.push(newSegment);
		segment.lastPushedText = !1;
		return createRenderTask(request, thenableState, task.node, task.childIndex, task.blockedBoundary, newSegment, task.blockedPreamble, task.hoistableState, task.abortSet, task.keyPath, task.formatContext, task.context, task.treeContext, task.row, task.componentStack);
	}
	function renderNode(request, task, node, childIndex) {
		var previousFormatContext = task.formatContext, previousContext = task.context, previousKeyPath = task.keyPath, previousTreeContext = task.treeContext, previousComponentStack = task.componentStack, segment = task.blockedSegment;
		if (null === segment) {
			segment = task.replay;
			try {
				return renderNodeDestructive(request, task, node, childIndex);
			} catch (thrownValue) {
				if (resetHooksState(), node = thrownValue === SuspenseException ? getSuspendedThenable() : thrownValue, !request.aborted && "object" === typeof node && null !== node) {
					if ("function" === typeof node.then) {
						childIndex = thrownValue === SuspenseException ? getThenableStateAfterSuspending() : null;
						request = spawnNewSuspendedReplayTask(request, task, childIndex).ping;
						node.then(request.resolve, request.reject);
						task.formatContext = previousFormatContext;
						task.context = previousContext;
						task.keyPath = previousKeyPath;
						task.treeContext = previousTreeContext;
						task.componentStack = previousComponentStack;
						task.replay = segment;
						switchContext(previousContext);
						return;
					}
					if ("Maximum call stack size exceeded" === node.message) {
						node = thrownValue === SuspenseException ? getThenableStateAfterSuspending() : null;
						node = spawnNewSuspendedReplayTask(request, task, node);
						request.pingedTasks.push(node);
						task.formatContext = previousFormatContext;
						task.context = previousContext;
						task.keyPath = previousKeyPath;
						task.treeContext = previousTreeContext;
						task.componentStack = previousComponentStack;
						task.replay = segment;
						switchContext(previousContext);
						return;
					}
				}
			}
		} else {
			var childrenLength = segment.children.length, chunkLength = segment.chunks.length;
			try {
				return renderNodeDestructive(request, task, node, childIndex);
			} catch (thrownValue$64) {
				if (resetHooksState(), segment.children.length = childrenLength, segment.chunks.length = chunkLength, node = thrownValue$64 === SuspenseException ? getSuspendedThenable() : thrownValue$64, !request.aborted && "object" === typeof node && null !== node) {
					if ("function" === typeof node.then) {
						segment = node;
						node = thrownValue$64 === SuspenseException ? getThenableStateAfterSuspending() : null;
						request = spawnNewSuspendedRenderTask(request, task, node).ping;
						segment.then(request.resolve, request.reject);
						task.formatContext = previousFormatContext;
						task.context = previousContext;
						task.keyPath = previousKeyPath;
						task.treeContext = previousTreeContext;
						task.componentStack = previousComponentStack;
						switchContext(previousContext);
						return;
					}
					if ("Maximum call stack size exceeded" === node.message) {
						segment = thrownValue$64 === SuspenseException ? getThenableStateAfterSuspending() : null;
						segment = spawnNewSuspendedRenderTask(request, task, segment);
						request.pingedTasks.push(segment);
						task.formatContext = previousFormatContext;
						task.context = previousContext;
						task.keyPath = previousKeyPath;
						task.treeContext = previousTreeContext;
						task.componentStack = previousComponentStack;
						switchContext(previousContext);
						return;
					}
				}
			}
		}
		task.formatContext = previousFormatContext;
		task.context = previousContext;
		task.keyPath = previousKeyPath;
		task.treeContext = previousTreeContext;
		switchContext(previousContext);
		throw node;
	}
	function abortTaskSoft(task) {
		var boundary = task.blockedBoundary, segment = task.blockedSegment;
		null !== segment && (segment.status = 3, finishedTask(this, boundary, task.row, segment));
	}
	function abortRemainingReplayNodes(request$jscomp$0, boundary, nodes, slots, error, errorDigest$jscomp$0) {
		for (var i = 0; i < nodes.length; i++) {
			var node = nodes[i];
			if (4 === node.length) abortRemainingReplayNodes(request$jscomp$0, boundary, node[2], node[3], error, errorDigest$jscomp$0);
			else {
				node = node[5];
				var request = request$jscomp$0, errorDigest = errorDigest$jscomp$0, resumedBoundary = createSuspenseBoundary(request, null, /* @__PURE__ */ new Set(), null, !1);
				resumedBoundary.parentFlushed = !0;
				resumedBoundary.rootSegmentID = node;
				resumedBoundary.status = 4;
				resumedBoundary.errorDigest = errorDigest;
				resumedBoundary.parentFlushed && request.clientRenderedBoundaries.push(resumedBoundary);
			}
		}
		nodes.length = 0;
		if (null !== slots) {
			if (null === boundary) throw Error(formatProdErrorMessage(487));
			4 !== boundary.status && (boundary.status = 4, boundary.errorDigest = errorDigest$jscomp$0, boundary.parentFlushed && request$jscomp$0.clientRenderedBoundaries.push(boundary));
			if ("object" === typeof slots) for (var index in slots) delete slots[index];
		}
	}
	function abortTask(task, request) {
		if (task !== request.currentTask) {
			var boundary = task.blockedBoundary;
			task = task.blockedSegment;
			null !== task && (task.status = 3);
			null !== boundary && boundary.fallbackAbortableTasks.forEach(function(fallbackTask) {
				return abortTask(fallbackTask, request);
			});
		}
	}
	function finishAbortedTask(task, request, error) {
		if (task !== request.currentTask) {
			var boundary = task.blockedBoundary, segment = task.blockedSegment;
			if (null === segment || 3 === segment.status) {
				var errorInfo = getThrownInfo(task.componentStack), isRecoverableReason = isRecoverableError(error);
				if (null === boundary) {
					boundary = task.replay;
					if (null === boundary) {
						isRecoverableReason || null === request.trackedPostpones || null === segment ? isRecoverableReason ? (task = cloneRecoverableErrorAsFatal(error), logRecoverableError(request, task, errorInfo), 12 !== request.status && 13 !== request.status && fatalError(request, task)) : (logRecoverableError(request, error, errorInfo), 12 !== request.status && 13 !== request.status && fatalError(request, error)) : (boundary = request.trackedPostpones, logRecoverableError(request, error, errorInfo), trackPostpone(request, boundary, task, segment), finishedTask(request, null, task.row, segment));
						return;
					}
					12 !== request.status && 13 !== request.status && (boundary.pendingTasks--, 0 === boundary.pendingTasks && 0 < boundary.nodes.length && (errorInfo = logRecoverableError(request, error, errorInfo), abortRemainingReplayNodes(request, null, boundary.nodes, boundary.slots, error, errorInfo)), request.pendingRootTasks--, 0 === request.pendingRootTasks && completeShell(request));
				} else {
					var trackedPostpones$65 = request.trackedPostpones;
					if (4 !== boundary.status) {
						if (!isRecoverableReason && null !== trackedPostpones$65 && null !== segment) return logRecoverableError(request, error, errorInfo), trackPostpone(request, trackedPostpones$65, task, segment), boundary.fallbackAbortableTasks.forEach(function(fallbackTask) {
							return finishAbortedTask(fallbackTask, request, error);
						}), boundary.fallbackAbortableTasks.clear(), finishedTask(request, boundary, task.row, segment);
						boundary.status = 4;
						errorInfo = logRecoverableError(request, error, errorInfo);
						boundary.errorDigest = errorInfo;
						untrackBoundary(request, boundary);
						boundary.parentFlushed && request.clientRenderedBoundaries.push(boundary);
					}
					boundary.pendingTasks--;
					errorInfo = boundary.row;
					null !== errorInfo && 0 === --errorInfo.pendingTasks && finishSuspenseListRow(request, errorInfo);
					boundary.fallbackAbortableTasks.forEach(function(fallbackTask) {
						return finishAbortedTask(fallbackTask, request, error);
					});
					boundary.fallbackAbortableTasks.clear();
				}
				task = task.row;
				null !== task && 0 === --task.pendingTasks && finishSuspenseListRow(request, task);
				request.allPendingTasks--;
				0 === request.allPendingTasks && completeAll(request);
			}
		}
	}
	function safelyEmitEarlyPreloads(request, shellComplete) {
		try {
			var renderState = request.renderState, onHeaders = renderState.onHeaders;
			if (onHeaders) {
				var headers = renderState.headers;
				if (headers) {
					renderState.headers = null;
					var linkHeader = headers.preconnects;
					headers.fontPreloads && (linkHeader && (linkHeader += ", "), linkHeader += headers.fontPreloads);
					headers.highImagePreloads && (linkHeader && (linkHeader += ", "), linkHeader += headers.highImagePreloads);
					if (!shellComplete) {
						var queueIter = renderState.styles.values(), queueStep = queueIter.next();
						b: for (; 0 < headers.remainingCapacity && !queueStep.done; queueStep = queueIter.next()) for (var sheetIter = queueStep.value.sheets.values(), sheetStep = sheetIter.next(); 0 < headers.remainingCapacity && !sheetStep.done; sheetStep = sheetIter.next()) {
							var sheet = sheetStep.value, props = sheet.props, key = props.href, props$jscomp$0 = sheet.props, header = getPreloadAsHeader(props$jscomp$0.href, "style", {
								crossOrigin: props$jscomp$0.crossOrigin,
								integrity: props$jscomp$0.integrity,
								nonce: props$jscomp$0.nonce,
								type: props$jscomp$0.type,
								fetchPriority: props$jscomp$0.fetchPriority,
								referrerPolicy: props$jscomp$0.referrerPolicy,
								media: props$jscomp$0.media
							});
							if (0 <= (headers.remainingCapacity -= header.length + 2)) renderState.resets.style[key] = PRELOAD_NO_CREDS, linkHeader && (linkHeader += ", "), linkHeader += header, renderState.resets.style[key] = "string" === typeof props.crossOrigin || "string" === typeof props.integrity ? [props.crossOrigin, props.integrity] : PRELOAD_NO_CREDS;
							else break b;
						}
					}
					linkHeader ? onHeaders({ Link: linkHeader }) : onHeaders({});
				}
			}
		} catch (error) {
			logRecoverableError(request, error, {});
		}
	}
	function completeShell(request) {
		null === request.trackedPostpones && safelyEmitEarlyPreloads(request, !0);
		null === request.trackedPostpones && preparePreamble(request);
		request = request.onShellReady;
		request();
	}
	function completeAll(request) {
		safelyEmitEarlyPreloads(request, null === request.trackedPostpones ? !0 : null === request.completedRootSegment || 5 !== request.completedRootSegment.status);
		preparePreamble(request);
		request = request.onAllReady;
		request();
	}
	function queueCompletedSegment(boundary, segment) {
		if (0 === segment.chunks.length && 1 === segment.children.length && null === segment.children[0].boundary && -1 === segment.children[0].id) {
			var childSegment = segment.children[0];
			childSegment.id = segment.id;
			childSegment.parentFlushed = !0;
			1 !== childSegment.status && 3 !== childSegment.status && 4 !== childSegment.status || queueCompletedSegment(boundary, childSegment);
		} else boundary.completedSegments.push(segment);
	}
	function finishedSegment(request, boundary, segment) {
		if (null !== byteLengthOfChunk) {
			segment = segment.chunks;
			for (var segmentByteSize = 0, i = 0; i < segment.length; i++) segmentByteSize += segment[i].byteLength;
			null === boundary ? request.byteSize += segmentByteSize : boundary.byteSize += segmentByteSize;
		}
	}
	function finishedTask(request, boundary, row, segment) {
		null !== row && (0 === --row.pendingTasks ? finishSuspenseListRow(request, row) : row.together && tryToResolveTogetherRow(request, row));
		request.allPendingTasks--;
		if (null === boundary) {
			if (null !== segment && segment.parentFlushed) {
				if (null !== request.completedRootSegment) throw Error(formatProdErrorMessage(389));
				request.completedRootSegment = segment;
			}
			request.pendingRootTasks--;
			0 === request.pendingRootTasks && completeShell(request);
		} else if (boundary.pendingTasks--, 4 !== boundary.status) if (0 === boundary.pendingTasks) {
			if (0 === boundary.status && (boundary.status = 1), null !== segment && segment.parentFlushed && (1 === segment.status || 3 === segment.status) && queueCompletedSegment(boundary, segment), boundary.parentFlushed && request.completedBoundaries.push(boundary), 1 === boundary.status) row = boundary.row, null !== row && hoistHoistables(row.hoistables, boundary.contentState), isEligibleForOutlining(request, boundary) || (request.allPendingTasks++, boundary.fallbackAbortableTasks.forEach(abortTaskSoft, request), boundary.fallbackAbortableTasks.clear(), null !== row && 0 === --row.pendingTasks && finishSuspenseListRow(request, row), request.allPendingTasks--), 0 === request.pendingRootTasks && null === request.trackedPostpones && null !== boundary.preamble && preparePreamble(request);
			else if (5 === boundary.status && (boundary = boundary.row, null !== boundary)) {
				if (null !== request.trackedPostpones) {
					row = request.trackedPostpones;
					var postponedRow = boundary.next;
					if (null !== postponedRow && (segment = postponedRow.boundaries, null !== segment)) for (postponedRow.boundaries = null, postponedRow = 0; postponedRow < segment.length; postponedRow++) {
						var postponedBoundary = segment[postponedRow];
						trackPostponedBoundary(request, row, postponedBoundary);
						finishedTask(request, postponedBoundary, null, null);
					}
				}
				request.allPendingTasks++;
				0 === --boundary.pendingTasks && finishSuspenseListRow(request, boundary);
				request.allPendingTasks--;
			}
		} else null === segment || !segment.parentFlushed || 1 !== segment.status && 3 !== segment.status || (queueCompletedSegment(boundary, segment), 1 === boundary.completedSegments.length && boundary.parentFlushed && request.partialBoundaries.push(boundary)), boundary = boundary.row, null !== boundary && boundary.together && tryToResolveTogetherRow(request, boundary);
		0 === request.allPendingTasks && completeAll(request);
	}
	function performWork(request$jscomp$1) {
		if (!(request$jscomp$1.aborted || 11 < request$jscomp$1.status)) {
			var prevContext = currentActiveSnapshot, prevDispatcher = ReactSharedInternals.H;
			ReactSharedInternals.H = HooksDispatcher;
			var prevAsyncDispatcher = ReactSharedInternals.A;
			ReactSharedInternals.A = DefaultAsyncDispatcher;
			var prevRequest = currentRequest;
			currentRequest = request$jscomp$1;
			var prevResumableState = currentResumableState;
			currentResumableState = request$jscomp$1.resumableState;
			try {
				var pingedTasks = request$jscomp$1.pingedTasks, i = 0;
				for (; i < pingedTasks.length; i++) {
					var task = pingedTasks[i], request = request$jscomp$1, segment = task.blockedSegment;
					if (null === segment) {
						a: if (0 !== task.replay.pendingTasks) {
							var prevTask = request.currentTask;
							request.currentTask = task;
							switchContext(task.context);
							var startNode = task.node;
							try {
								"number" === typeof task.replay.slots ? resumeNode(request, task, task.replay.slots, task.node, task.childIndex) : retryNode(request, task);
								if (1 === task.replay.pendingTasks && 0 < task.replay.nodes.length) throw Error(formatProdErrorMessage(488));
								task.replay.pendingTasks--;
								task.abortSet.delete(task);
								finishedTask(request, task.blockedBoundary, task.row, null);
							} catch (thrownValue) {
								resetHooksState();
								var x = thrownValue === SuspenseException ? getSuspendedThenable() : thrownValue;
								if (request.aborted) {
									thrownValue === SuspenseException && (task.thenableState = getThenableStateAfterSuspending());
									request.currentTask = prevTask;
									var request$jscomp$0 = request;
									abortTask(task, request$jscomp$0);
									task.abortSet.delete(task);
									finishAbortedTask(task, request$jscomp$0, request$jscomp$0.fatalError);
								} else {
									if ("object" === typeof x && null !== x) {
										if ("function" === typeof x.then) {
											var ping = task.ping;
											x.then(ping.resolve, ping.reject);
											task.thenableState = thrownValue === SuspenseException ? getThenableStateAfterSuspending() : null;
											break a;
										}
										if ("Maximum call stack size exceeded" === x.message && task.node !== startNode) {
											task.thenableState = null;
											request.pingedTasks.push(task);
											break a;
										}
									}
									task.replay.pendingTasks--;
									task.abortSet.delete(task);
									var errorInfo = getThrownInfo(task.componentStack);
									request$jscomp$0 = request;
									var boundary = task.blockedBoundary, error$jscomp$0 = request.aborted ? request.fatalError : x, replayNodes = task.replay.nodes, resumeSlots = task.replay.slots, errorDigest = logRecoverableError(request$jscomp$0, error$jscomp$0, errorInfo);
									abortRemainingReplayNodes(request$jscomp$0, boundary, replayNodes, resumeSlots, error$jscomp$0, errorDigest);
									request.pendingRootTasks--;
									0 === request.pendingRootTasks && completeShell(request);
									request.allPendingTasks--;
									0 === request.allPendingTasks && completeAll(request);
								}
							} finally {
								request.currentTask = prevTask;
							}
						}
					} else a: if (request$jscomp$0 = segment, 0 === request$jscomp$0.status) {
						var prevTask$jscomp$0 = request.currentTask;
						request.currentTask = task;
						switchContext(task.context);
						var childrenLength = request$jscomp$0.children.length, chunkLength = request$jscomp$0.chunks.length, startNode$jscomp$0 = task.node;
						try {
							retryNode(request, task), request$jscomp$0.lastPushedText && request$jscomp$0.textEmbedded && request$jscomp$0.chunks.push(textSeparator), task.abortSet.delete(task), request$jscomp$0.status = 1, finishedSegment(request, task.blockedBoundary, request$jscomp$0), finishedTask(request, task.blockedBoundary, task.row, request$jscomp$0);
						} catch (thrownValue) {
							resetHooksState();
							request$jscomp$0.children.length = childrenLength;
							request$jscomp$0.chunks.length = chunkLength;
							var x$jscomp$0 = thrownValue === SuspenseException ? getSuspendedThenable() : thrownValue;
							if (request.aborted) thrownValue === SuspenseException && (task.thenableState = getThenableStateAfterSuspending()), request.currentTask = prevTask$jscomp$0, request$jscomp$0 = request, abortTask(task, request$jscomp$0), task.abortSet.delete(task), finishAbortedTask(task, request$jscomp$0, request$jscomp$0.fatalError);
							else {
								if ("object" === typeof x$jscomp$0 && null !== x$jscomp$0) {
									if ("function" === typeof x$jscomp$0.then) {
										request$jscomp$0.status = 0;
										task.thenableState = thrownValue === SuspenseException ? getThenableStateAfterSuspending() : null;
										var ping$jscomp$0 = task.ping;
										x$jscomp$0.then(ping$jscomp$0.resolve, ping$jscomp$0.reject);
										break a;
									}
									if ("Maximum call stack size exceeded" === x$jscomp$0.message && task.node !== startNode$jscomp$0) {
										request$jscomp$0.status = 0;
										task.thenableState = null;
										request.pingedTasks.push(task);
										break a;
									}
								}
								var errorInfo$jscomp$0 = getThrownInfo(task.componentStack);
								task.abortSet.delete(task);
								request$jscomp$0.status = 4;
								var boundary$jscomp$0 = task.blockedBoundary, row = task.row;
								null !== row && 0 === --row.pendingTasks && finishSuspenseListRow(request, row);
								request.allPendingTasks--;
								if (null === boundary$jscomp$0) if (isRecoverableError(x$jscomp$0)) {
									var fatalRecoverableError = cloneRecoverableErrorAsFatal(x$jscomp$0);
									logRecoverableError(request, fatalRecoverableError, errorInfo$jscomp$0);
									fatalError(request, fatalRecoverableError);
								} else logRecoverableError(request, x$jscomp$0, errorInfo$jscomp$0), fatalError(request, x$jscomp$0);
								else {
									var errorDigest$jscomp$0 = logRecoverableError(request, x$jscomp$0, errorInfo$jscomp$0);
									boundary$jscomp$0.pendingTasks--;
									if (4 !== boundary$jscomp$0.status) {
										boundary$jscomp$0.status = 4;
										boundary$jscomp$0.errorDigest = errorDigest$jscomp$0;
										untrackBoundary(request, boundary$jscomp$0);
										var boundaryRow = boundary$jscomp$0.row;
										null !== boundaryRow && (request.allPendingTasks++, 0 === --boundaryRow.pendingTasks && finishSuspenseListRow(request, boundaryRow), request.allPendingTasks--);
										boundary$jscomp$0.parentFlushed && request.clientRenderedBoundaries.push(boundary$jscomp$0);
										0 === request.pendingRootTasks && null === request.trackedPostpones && null !== boundary$jscomp$0.preamble && preparePreamble(request);
									}
									0 === request.allPendingTasks && completeAll(request);
								}
							}
						} finally {
							request.currentTask = prevTask$jscomp$0;
						}
					}
				}
				pingedTasks.splice(0, i);
				null !== request$jscomp$1.destination && flushCompletedQueues(request$jscomp$1, request$jscomp$1.destination);
			} catch (error) {
				logRecoverableError(request$jscomp$1, error, {}), fatalError(request$jscomp$1, error);
			} finally {
				currentResumableState = prevResumableState, ReactSharedInternals.H = prevDispatcher, ReactSharedInternals.A = prevAsyncDispatcher, prevDispatcher === HooksDispatcher && switchContext(prevContext), currentRequest = prevRequest;
			}
		}
	}
	function preparePreambleFromSubtree(request, segment, collectedPreambleSegments) {
		segment.preambleChildren.length && collectedPreambleSegments.push(segment.preambleChildren);
		for (var pendingPreambles = !1, i = 0; i < segment.children.length; i++) pendingPreambles = preparePreambleFromSegment(request, segment.children[i], collectedPreambleSegments) || pendingPreambles;
		return pendingPreambles;
	}
	function preparePreambleFromSegment(request, segment, collectedPreambleSegments) {
		var boundary = segment.boundary;
		if (null === boundary) return preparePreambleFromSubtree(request, segment, collectedPreambleSegments);
		var preamble = boundary.preamble;
		if (null === preamble) return !1;
		switch (boundary.status) {
			case 1:
				hoistPreambleState(request.renderState, preamble.content);
				request.byteSize += boundary.byteSize;
				segment = boundary.completedSegments[0];
				if (!segment) throw Error(formatProdErrorMessage(391));
				return preparePreambleFromSubtree(request, segment, collectedPreambleSegments);
			case 5: if (null !== request.trackedPostpones) return !0;
			case 4: if (1 === segment.status) return hoistPreambleState(request.renderState, preamble.fallback), preparePreambleFromSubtree(request, segment, collectedPreambleSegments);
			default: return !0;
		}
	}
	function preparePreamble(request) {
		if (request.completedRootSegment && null === request.completedPreambleSegments) {
			var collectedPreambleSegments = [], originalRequestByteSize = request.byteSize, hasPendingPreambles = preparePreambleFromSegment(request, request.completedRootSegment, collectedPreambleSegments), preamble = request.renderState.preamble;
			!1 === hasPendingPreambles || preamble.headChunks && preamble.bodyChunks ? request.completedPreambleSegments = collectedPreambleSegments : request.byteSize = originalRequestByteSize;
		}
	}
	function flushSubtree(request, destination, segment, hoistableState) {
		segment.parentFlushed = !0;
		switch (segment.status) {
			case 0: segment.id = request.nextSegmentId++;
			case 5: return hoistableState = segment.id, segment.lastPushedText = !1, segment.textEmbedded = !1, request = request.renderState, writeChunk(destination, placeholder1), writeChunk(destination, request.placeholderPrefix), request = stringToChunk(hoistableState.toString(16)), writeChunk(destination, request), writeChunkAndReturn(destination, placeholder2);
			case 1:
				segment.status = 2;
				var r = !0, chunks = segment.chunks, chunkIdx = 0;
				segment = segment.children;
				for (var childIdx = 0; childIdx < segment.length; childIdx++) {
					for (r = segment[childIdx]; chunkIdx < r.index; chunkIdx++) writeChunk(destination, chunks[chunkIdx]);
					r = flushSegment(request, destination, r, hoistableState);
				}
				for (; chunkIdx < chunks.length - 1; chunkIdx++) writeChunk(destination, chunks[chunkIdx]);
				chunkIdx < chunks.length && (r = writeChunkAndReturn(destination, chunks[chunkIdx]));
				return r;
			case 3: return !0;
			default: throw Error(formatProdErrorMessage(390));
		}
	}
	var flushedByteSize = 0;
	function flushSegment(request, destination, segment, hoistableState) {
		var boundary = segment.boundary;
		if (null === boundary) return flushSubtree(request, destination, segment, hoistableState);
		segment.boundary = null;
		boundary.parentFlushed = !0;
		if (4 === boundary.status) {
			var row = boundary.row;
			null !== row && 0 === --row.pendingTasks && finishSuspenseListRow(request, row);
			boundary = boundary.errorDigest;
			writeChunkAndReturn(destination, startClientRenderedSuspenseBoundary);
			writeChunk(destination, clientRenderedSuspenseBoundaryError1);
			null != boundary && (writeChunk(destination, clientRenderedSuspenseBoundaryError1A), writeChunk(destination, stringToChunk(escapeTextForBrowser(boundary))), writeChunk(destination, clientRenderedSuspenseBoundaryErrorAttrInterstitial));
			writeChunkAndReturn(destination, clientRenderedSuspenseBoundaryError2);
			flushSubtree(request, destination, segment, hoistableState);
		} else if (1 !== boundary.status) 0 === boundary.status && (boundary.rootSegmentID = request.nextSegmentId++), 0 < boundary.completedSegments.length && request.partialBoundaries.push(boundary), writeStartPendingSuspenseBoundary(destination, request.renderState, boundary.rootSegmentID), hoistableState && hoistHoistables(hoistableState, boundary.fallbackState), flushSubtree(request, destination, segment, hoistableState);
		else if (!flushingPartialBoundaries && isEligibleForOutlining(request, boundary) && (flushedByteSize + boundary.byteSize > request.progressiveChunkSize || hasSuspenseyContent(boundary.contentState, flushingShell) || boundary.defer)) boundary.rootSegmentID = request.nextSegmentId++, request.completedBoundaries.push(boundary), writeStartPendingSuspenseBoundary(destination, request.renderState, boundary.rootSegmentID), flushSubtree(request, destination, segment, hoistableState);
		else {
			flushedByteSize += boundary.byteSize;
			hoistableState && hoistHoistables(hoistableState, boundary.contentState);
			segment = boundary.row;
			null !== segment && isEligibleForOutlining(request, boundary) && 0 === --segment.pendingTasks && finishSuspenseListRow(request, segment);
			writeChunkAndReturn(destination, startCompletedSuspenseBoundary);
			segment = boundary.completedSegments;
			if (1 !== segment.length) throw Error(formatProdErrorMessage(391));
			flushSegment(request, destination, segment[0], hoistableState);
		}
		return writeChunkAndReturn(destination, endSuspenseBoundary);
	}
	function flushSegmentContainer(request, destination, segment, hoistableState) {
		writeStartSegment(destination, request.renderState, segment.parentFormatContext, segment.id);
		flushSegment(request, destination, segment, hoistableState);
		return writeEndSegment(destination, segment.parentFormatContext);
	}
	function flushCompletedBoundary(request, destination, boundary) {
		flushedByteSize = boundary.byteSize;
		for (var completedSegments = boundary.completedSegments, i = 0; i < completedSegments.length; i++) flushPartiallyCompletedSegment(request, destination, boundary, completedSegments[i]);
		completedSegments.length = 0;
		completedSegments = boundary.row;
		null !== completedSegments && isEligibleForOutlining(request, boundary) && 0 === --completedSegments.pendingTasks && finishSuspenseListRow(request, completedSegments);
		writeHoistablesForBoundary(destination, boundary.contentState, request.renderState);
		completedSegments = request.resumableState;
		request = request.renderState;
		i = boundary.rootSegmentID;
		boundary = boundary.contentState;
		var requiresStyleInsertion = request.stylesToHoist, requiresViewTransitions = 0 !== (completedSegments.instructions & 128);
		request.stylesToHoist = !1;
		writeChunk(destination, request.startInlineScript);
		writeChunk(destination, endOfStartTag);
		requiresStyleInsertion ? (0 === (completedSegments.instructions & 4) && (completedSegments.instructions |= 4, writeChunk(destination, clientRenderScriptFunctionOnly)), 0 === (completedSegments.instructions & 2) && (completedSegments.instructions |= 2, writeChunk(destination, completeBoundaryScriptFunctionOnly)), requiresViewTransitions && 0 === (completedSegments.instructions & 256) && (completedSegments.instructions |= 256, writeChunk(destination, completeBoundaryUpgradeToViewTransitionsInstruction)), 0 === (completedSegments.instructions & 8) ? (completedSegments.instructions |= 8, writeChunk(destination, completeBoundaryWithStylesScript1FullPartial)) : writeChunk(destination, completeBoundaryWithStylesScript1Partial)) : (0 === (completedSegments.instructions & 2) && (completedSegments.instructions |= 2, writeChunk(destination, completeBoundaryScriptFunctionOnly)), requiresViewTransitions && 0 === (completedSegments.instructions & 256) && (completedSegments.instructions |= 256, writeChunk(destination, completeBoundaryUpgradeToViewTransitionsInstruction)), writeChunk(destination, completeBoundaryScript1Partial));
		completedSegments = stringToChunk(i.toString(16));
		writeChunk(destination, request.boundaryPrefix);
		writeChunk(destination, completedSegments);
		writeChunk(destination, completeBoundaryScript2);
		writeChunk(destination, request.segmentPrefix);
		writeChunk(destination, completedSegments);
		requiresStyleInsertion ? (writeChunk(destination, completeBoundaryScript3a), writeStyleResourceDependenciesInJS(destination, boundary)) : writeChunk(destination, completeBoundaryScript3b);
		boundary = writeChunkAndReturn(destination, completeBoundaryScriptEnd);
		return writeBootstrap(destination, request) && boundary;
	}
	function flushPartiallyCompletedSegment(request, destination, boundary, segment) {
		if (2 === segment.status) return !0;
		var hoistableState = boundary.contentState, segmentID = segment.id;
		if (-1 === segmentID) {
			if (-1 === (segment.id = boundary.rootSegmentID)) throw Error(formatProdErrorMessage(392));
			return flushSegmentContainer(request, destination, segment, hoistableState);
		}
		if (segmentID === boundary.rootSegmentID) return flushSegmentContainer(request, destination, segment, hoistableState);
		flushSegmentContainer(request, destination, segment, hoistableState);
		boundary = request.resumableState;
		request = request.renderState;
		writeChunk(destination, request.startInlineScript);
		writeChunk(destination, endOfStartTag);
		0 === (boundary.instructions & 1) ? (boundary.instructions |= 1, writeChunk(destination, completeSegmentScript1Full)) : writeChunk(destination, completeSegmentScript1Partial);
		writeChunk(destination, request.segmentPrefix);
		segmentID = stringToChunk(segmentID.toString(16));
		writeChunk(destination, segmentID);
		writeChunk(destination, completeSegmentScript2);
		writeChunk(destination, request.placeholderPrefix);
		writeChunk(destination, segmentID);
		destination = writeChunkAndReturn(destination, completeSegmentScriptEnd);
		return destination;
	}
	var flushingPartialBoundaries = !1;
	var flushingShell = !1;
	function flushCompletedQueues(request, destination) {
		currentView = /* @__PURE__ */ new Uint8Array(2048);
		writtenBytes = 0;
		try {
			if (!(0 < request.pendingRootTasks)) {
				var i, completedRootSegment = request.completedRootSegment;
				if (null !== completedRootSegment) {
					if (5 === completedRootSegment.status) return;
					var completedPreambleSegments = request.completedPreambleSegments;
					if (null === completedPreambleSegments) return;
					flushedByteSize = request.byteSize;
					var resumableState = request.resumableState, renderState = request.renderState, preamble = renderState.preamble, htmlChunks = preamble.htmlChunks, headChunks = preamble.headChunks, i$jscomp$0;
					if (htmlChunks) {
						for (i$jscomp$0 = 0; i$jscomp$0 < htmlChunks.length; i$jscomp$0++) writeChunk(destination, htmlChunks[i$jscomp$0]);
						if (headChunks) for (i$jscomp$0 = 0; i$jscomp$0 < headChunks.length; i$jscomp$0++) writeChunk(destination, headChunks[i$jscomp$0]);
						else writeChunk(destination, startChunkForTag("head")), writeChunk(destination, endOfStartTag);
					} else if (headChunks) for (i$jscomp$0 = 0; i$jscomp$0 < headChunks.length; i$jscomp$0++) writeChunk(destination, headChunks[i$jscomp$0]);
					var charsetChunks = renderState.charsetChunks;
					for (i$jscomp$0 = 0; i$jscomp$0 < charsetChunks.length; i$jscomp$0++) writeChunk(destination, charsetChunks[i$jscomp$0]);
					charsetChunks.length = 0;
					renderState.preconnects.forEach(flushResource, destination);
					renderState.preconnects.clear();
					var viewportChunks = renderState.viewportChunks;
					for (i$jscomp$0 = 0; i$jscomp$0 < viewportChunks.length; i$jscomp$0++) writeChunk(destination, viewportChunks[i$jscomp$0]);
					viewportChunks.length = 0;
					renderState.fontPreloads.forEach(flushResource, destination);
					renderState.fontPreloads.clear();
					renderState.highImagePreloads.forEach(flushResource, destination);
					renderState.highImagePreloads.clear();
					currentlyFlushingRenderState = renderState;
					renderState.styles.forEach(flushStylesInPreamble, destination);
					currentlyFlushingRenderState = null;
					var importMapChunks = renderState.importMapChunks;
					for (i$jscomp$0 = 0; i$jscomp$0 < importMapChunks.length; i$jscomp$0++) writeChunk(destination, importMapChunks[i$jscomp$0]);
					importMapChunks.length = 0;
					renderState.bootstrapScripts.forEach(flushResource, destination);
					renderState.scripts.forEach(flushResource, destination);
					renderState.scripts.clear();
					renderState.bulkPreloads.forEach(flushResource, destination);
					renderState.bulkPreloads.clear();
					htmlChunks || headChunks || (resumableState.instructions |= 32);
					var hoistableChunks = renderState.hoistableChunks;
					for (i$jscomp$0 = 0; i$jscomp$0 < hoistableChunks.length; i$jscomp$0++) writeChunk(destination, hoistableChunks[i$jscomp$0]);
					for (resumableState = hoistableChunks.length = 0; resumableState < completedPreambleSegments.length; resumableState++) {
						var segments = completedPreambleSegments[resumableState];
						for (renderState = 0; renderState < segments.length; renderState++) flushSegment(request, destination, segments[renderState], null);
					}
					var preamble$jscomp$0 = request.renderState.preamble, headChunks$jscomp$0 = preamble$jscomp$0.headChunks;
					(preamble$jscomp$0.htmlChunks || headChunks$jscomp$0) && writeChunk(destination, endChunkForTag("head"));
					var bodyChunks = preamble$jscomp$0.bodyChunks;
					if (bodyChunks) for (completedPreambleSegments = 0; completedPreambleSegments < bodyChunks.length; completedPreambleSegments++) writeChunk(destination, bodyChunks[completedPreambleSegments]);
					flushingShell = !0;
					flushSegment(request, destination, completedRootSegment, null);
					flushingShell = !1;
					request.completedRootSegment = null;
					var renderState$jscomp$0 = request.renderState;
					if (0 !== request.allPendingTasks || 0 !== request.clientRenderedBoundaries.length || 0 !== request.completedBoundaries.length || null !== request.trackedPostpones && (0 !== request.trackedPostpones.rootNodes.length || null !== request.trackedPostpones.rootSlots)) {
						var resumableState$jscomp$0 = request.resumableState;
						if (0 === (resumableState$jscomp$0.instructions & 64)) {
							resumableState$jscomp$0.instructions |= 64;
							writeChunk(destination, renderState$jscomp$0.startInlineScript);
							if (0 === (resumableState$jscomp$0.instructions & 32)) {
								resumableState$jscomp$0.instructions |= 32;
								var shellId = "_" + resumableState$jscomp$0.idPrefix + "R_";
								writeChunk(destination, completedShellIdAttributeStart);
								writeChunk(destination, stringToChunk(escapeTextForBrowser(shellId)));
								writeChunk(destination, attributeEnd);
							}
							writeChunk(destination, endOfStartTag);
							writeChunk(destination, shellTimeRuntimeScript);
							writeChunkAndReturn(destination, endInlineScript);
						}
					}
					writeBootstrap(destination, renderState$jscomp$0);
				}
				var renderState$jscomp$1 = request.renderState;
				completedRootSegment = 0;
				var viewportChunks$jscomp$0 = renderState$jscomp$1.viewportChunks;
				for (completedRootSegment = 0; completedRootSegment < viewportChunks$jscomp$0.length; completedRootSegment++) writeChunk(destination, viewportChunks$jscomp$0[completedRootSegment]);
				viewportChunks$jscomp$0.length = 0;
				renderState$jscomp$1.preconnects.forEach(flushResource, destination);
				renderState$jscomp$1.preconnects.clear();
				renderState$jscomp$1.fontPreloads.forEach(flushResource, destination);
				renderState$jscomp$1.fontPreloads.clear();
				renderState$jscomp$1.highImagePreloads.forEach(flushResource, destination);
				renderState$jscomp$1.highImagePreloads.clear();
				renderState$jscomp$1.styles.forEach(preloadLateStyles, destination);
				renderState$jscomp$1.scripts.forEach(flushResource, destination);
				renderState$jscomp$1.scripts.clear();
				renderState$jscomp$1.bulkPreloads.forEach(flushResource, destination);
				renderState$jscomp$1.bulkPreloads.clear();
				var hoistableChunks$jscomp$0 = renderState$jscomp$1.hoistableChunks;
				for (completedRootSegment = 0; completedRootSegment < hoistableChunks$jscomp$0.length; completedRootSegment++) writeChunk(destination, hoistableChunks$jscomp$0[completedRootSegment]);
				hoistableChunks$jscomp$0.length = 0;
				var clientRenderedBoundaries = request.clientRenderedBoundaries;
				for (i = 0; i < clientRenderedBoundaries.length; i++) {
					var boundary = clientRenderedBoundaries[i];
					renderState$jscomp$1 = destination;
					var resumableState$jscomp$1 = request.resumableState, renderState$jscomp$2 = request.renderState, id = boundary.rootSegmentID, errorDigest = boundary.errorDigest;
					writeChunk(renderState$jscomp$1, renderState$jscomp$2.startInlineScript);
					writeChunk(renderState$jscomp$1, endOfStartTag);
					0 === (resumableState$jscomp$1.instructions & 4) ? (resumableState$jscomp$1.instructions |= 4, writeChunk(renderState$jscomp$1, clientRenderScript1Full)) : writeChunk(renderState$jscomp$1, clientRenderScript1Partial);
					writeChunk(renderState$jscomp$1, renderState$jscomp$2.boundaryPrefix);
					writeChunk(renderState$jscomp$1, stringToChunk(id.toString(16)));
					writeChunk(renderState$jscomp$1, clientRenderScript1A);
					null != errorDigest && (writeChunk(renderState$jscomp$1, clientRenderErrorScriptArgInterstitial), null == errorDigest ? writeChunk(renderState$jscomp$1, clientRenderErrorScriptNull) : writeChunk(renderState$jscomp$1, stringToChunk(escapeJSStringsForInstructionScripts(errorDigest))));
					var JSCompiler_inline_result = writeChunkAndReturn(renderState$jscomp$1, clientRenderScriptEnd);
					if (!JSCompiler_inline_result) {
						request.destination = null;
						i++;
						clientRenderedBoundaries.splice(0, i);
						return;
					}
				}
				clientRenderedBoundaries.splice(0, i);
				var completedBoundaries = request.completedBoundaries;
				for (i = 0; i < completedBoundaries.length; i++) if (!flushCompletedBoundary(request, destination, completedBoundaries[i])) {
					request.destination = null;
					i++;
					completedBoundaries.splice(0, i);
					return;
				}
				completedBoundaries.splice(0, i);
				completeWriting(destination);
				currentView = /* @__PURE__ */ new Uint8Array(2048);
				writtenBytes = 0;
				flushingPartialBoundaries = !0;
				var partialBoundaries = request.partialBoundaries;
				for (i = 0; i < partialBoundaries.length; i++) {
					var boundary$71 = partialBoundaries[i];
					a: {
						clientRenderedBoundaries = request;
						boundary = destination;
						flushedByteSize = boundary$71.byteSize;
						var completedSegments = boundary$71.completedSegments;
						for (JSCompiler_inline_result = 0; JSCompiler_inline_result < completedSegments.length; JSCompiler_inline_result++) if (!flushPartiallyCompletedSegment(clientRenderedBoundaries, boundary, boundary$71, completedSegments[JSCompiler_inline_result])) {
							JSCompiler_inline_result++;
							completedSegments.splice(0, JSCompiler_inline_result);
							var JSCompiler_inline_result$jscomp$0 = !1;
							break a;
						}
						completedSegments.splice(0, JSCompiler_inline_result);
						var row = boundary$71.row;
						null !== row && row.together && 1 === boundary$71.pendingTasks && (1 === row.pendingTasks ? unblockSuspenseListRow(clientRenderedBoundaries, row, row.hoistables) : row.pendingTasks--);
						JSCompiler_inline_result$jscomp$0 = writeHoistablesForBoundary(boundary, boundary$71.contentState, clientRenderedBoundaries.renderState);
					}
					if (!JSCompiler_inline_result$jscomp$0) {
						request.destination = null;
						i++;
						partialBoundaries.splice(0, i);
						return;
					}
				}
				partialBoundaries.splice(0, i);
				flushingPartialBoundaries = !1;
				var largeBoundaries = request.completedBoundaries;
				for (i = 0; i < largeBoundaries.length; i++) if (!flushCompletedBoundary(request, destination, largeBoundaries[i])) {
					request.destination = null;
					i++;
					largeBoundaries.splice(0, i);
					return;
				}
				largeBoundaries.splice(0, i);
			}
		} finally {
			flushingPartialBoundaries = !1, i = request.postponedState, null !== i && (i.nextSegmentId = request.nextSegmentId), 0 === request.allPendingTasks && 0 === request.clientRenderedBoundaries.length && 0 === request.completedBoundaries.length ? (request.flushScheduled = !1, i = request.resumableState, i.hasBody && writeChunk(destination, endChunkForTag("body")), i.hasHtml && writeChunk(destination, endChunkForTag("html")), completeWriting(destination), endRenderLifetime(request), request.status = 13, destination.close(), request.destination = null) : completeWriting(destination);
		}
	}
	function startWork(request) {
		request.flushScheduled = null !== request.destination;
		scheduleMicrotask(function() {
			return performWork(request);
		});
		scheduleWork(function() {
			10 === request.status && (request.status = 11);
			null === request.trackedPostpones && safelyEmitEarlyPreloads(request, 0 === request.pendingRootTasks);
		});
	}
	function enqueueFlush(request) {
		!1 === request.flushScheduled && 0 === request.pingedTasks.length && null !== request.destination && (request.flushScheduled = !0, scheduleWork(function() {
			var destination = request.destination;
			destination ? flushCompletedQueues(request, destination) : request.flushScheduled = !1;
		}));
	}
	function startFlowing(request, destination) {
		if (12 === request.status) request.status = 13, request = request.fatalError, isRecoverableError(request) && (request = cloneRecoverableErrorAsFatal(request)), closeWithError(destination, request);
		else if (13 !== request.status && null === request.destination) {
			request.destination = destination;
			try {
				flushCompletedQueues(request, destination);
			} catch (error$73) {
				logRecoverableError(request, error$73, {}), fatalError(request, error$73);
			}
		}
	}
	function finishAbort(request, abortableTasks) {
		try {
			if (0 < abortableTasks.size) {
				var error = request.fatalError;
				abortableTasks.forEach(function(task) {
					return finishAbortedTask(task, request, error);
				});
				abortableTasks.clear();
			}
			null !== request.destination && flushCompletedQueues(request, request.destination);
		} catch (error$74) {
			logRecoverableError(request, error$74, {}), fatalError(request, error$74);
		}
	}
	function endRenderLifetime(request) {
		request = request.renderLifetimeController;
		null !== request && request.abort("The render ended.");
	}
	function attachAbortSignal(request, signal) {
		if (signal.aborted) abort(request, signal.reason);
		else {
			var renderLifetimeController = new AbortController();
			request.renderLifetimeController = renderLifetimeController;
			signal.addEventListener("abort", function() {
				abort(request, signal.reason);
			}, { signal: renderLifetimeController.signal });
		}
	}
	function abort(request, reason) {
		if (!(request.aborted || 11 !== request.status && 10 !== request.status)) {
			endRenderLifetime(request);
			var isRecoverableReason = "object" === typeof reason && null !== reason && reason.$$typeof === REACT_RECOVERABLE_TYPE;
			request.aborted = !0;
			reason = isRecoverableReason ? createRecoverableError(reason) : void 0 === reason ? Error(formatProdErrorMessage(432)) : "object" === typeof reason && null !== reason && "function" === typeof reason.then ? Error(formatProdErrorMessage(530)) : reason;
			request.fatalError = reason;
			var abortableTasks = request.abortableTasks;
			abortableTasks.forEach(function(task) {
				return abortTask(task, request);
			});
			scheduleWork(function() {
				return finishAbort(request, abortableTasks);
			});
		}
	}
	function addToReplayParent(node, parentKeyPath, trackedPostpones) {
		if (null === parentKeyPath) trackedPostpones.rootNodes.push(node);
		else {
			var workingMap = trackedPostpones.workingMap, parentNode = workingMap.get(parentKeyPath);
			void 0 === parentNode && (parentNode = [
				parentKeyPath[1],
				parentKeyPath[2],
				[],
				null
			], workingMap.set(parentKeyPath, parentNode), addToReplayParent(parentNode, parentKeyPath[0], trackedPostpones));
			parentNode[2].push(node);
		}
	}
	function getPostponedState(request) {
		var trackedPostpones = request.trackedPostpones;
		if (null === trackedPostpones || 0 === trackedPostpones.rootNodes.length && null === trackedPostpones.rootSlots) return request.trackedPostpones = null;
		var hasFlushableShell = null === request.completedRootSegment || 5 !== request.completedRootSegment.status && null !== request.completedPreambleSegments;
		if (hasFlushableShell) {
			var nextSegmentId = request.nextSegmentId;
			var replaySlots = trackedPostpones.rootSlots;
			var resumableState = request.resumableState;
			resumableState.bootstrapScriptContent = void 0;
			resumableState.bootstrapScripts = void 0;
			resumableState.bootstrapModules = void 0;
		} else {
			nextSegmentId = 0;
			replaySlots = -1;
			resumableState = request.resumableState;
			var renderState = request.renderState;
			resumableState.nextFormID = 0;
			resumableState.hasBody = !1;
			resumableState.hasHtml = !1;
			resumableState.unknownResources = { font: renderState.resets.font };
			resumableState.dnsResources = renderState.resets.dns;
			resumableState.connectResources = renderState.resets.connect;
			resumableState.imageResources = renderState.resets.image;
			resumableState.styleResources = renderState.resets.style;
			resumableState.scriptResources = {};
			resumableState.moduleUnknownResources = {};
			resumableState.moduleScriptResources = {};
			resumableState.instructions = 0;
		}
		trackedPostpones = {
			nextSegmentId,
			rootFormatContext: request.rootFormatContext,
			progressiveChunkSize: request.progressiveChunkSize,
			resumableState: request.resumableState,
			replayNodes: trackedPostpones.rootNodes,
			replaySlots
		};
		hasFlushableShell && (request.postponedState = trackedPostpones);
		return trackedPostpones;
	}
	function ensureCorrectIsomorphicReactVersion() {
		var isomorphicReactPackageVersion = React.version;
		if ("19.3.0" !== isomorphicReactPackageVersion) throw Error(formatProdErrorMessage(527, isomorphicReactPackageVersion, "19.3.0"));
	}
	ensureCorrectIsomorphicReactVersion();
	ensureCorrectIsomorphicReactVersion();
	exports.prerender = function(children, options) {
		return new Promise(function(resolve, reject) {
			var onHeaders = options ? options.onHeaders : void 0, onHeadersImpl;
			onHeaders && (onHeadersImpl = function(headersDescriptor) {
				onHeaders(new Headers(headersDescriptor));
			});
			var resources = createResumableState(options ? options.identifierPrefix : void 0, options ? options.unstable_externalRuntimeSrc : void 0, options ? options.bootstrapScriptContent : void 0, options ? options.bootstrapScripts : void 0, options ? options.bootstrapModules : void 0), request = createPrerenderRequest(children, resources, createRenderState(resources, void 0, options ? options.unstable_externalRuntimeSrc : void 0, options ? options.importMap : void 0, onHeadersImpl, options ? options.maxHeadersLength : void 0), createRootFormatContext(options ? options.namespaceURI : void 0), options ? options.progressiveChunkSize : void 0, options ? options.onError : void 0, options ? options.onBrowserBailout : void 0, function() {
				var stream = new ReadableStream({
					type: "bytes",
					pull: function(controller) {
						startFlowing(request, controller);
					},
					cancel: function(reason) {
						request.destination = null;
						abort(request, reason);
					}
				}, { highWaterMark: 0 });
				stream = {
					postponed: getPostponedState(request),
					prelude: stream
				};
				resolve(stream);
			}, void 0, void 0, reject);
			options && options.signal && attachAbortSignal(request, options.signal);
			startWork(request);
		});
	};
	exports.renderToReadableStream = function(children, options) {
		return new Promise(function(resolve, reject) {
			var onFatalError, onAllReady, allReady = new Promise(function(res, rej) {
				onAllReady = res;
				onFatalError = rej;
			}), onHeaders = options ? options.onHeaders : void 0, onHeadersImpl;
			onHeaders && (onHeadersImpl = function(headersDescriptor) {
				onHeaders(new Headers(headersDescriptor));
			});
			var resumableState = createResumableState(options ? options.identifierPrefix : void 0, options ? options.unstable_externalRuntimeSrc : void 0, options ? options.bootstrapScriptContent : void 0, options ? options.bootstrapScripts : void 0, options ? options.bootstrapModules : void 0), request = createRequest(children, resumableState, createRenderState(resumableState, options ? options.nonce : void 0, options ? options.unstable_externalRuntimeSrc : void 0, options ? options.importMap : void 0, onHeadersImpl, options ? options.maxHeadersLength : void 0), createRootFormatContext(options ? options.namespaceURI : void 0), options ? options.progressiveChunkSize : void 0, options ? options.onError : void 0, options ? options.onBrowserBailout : void 0, onAllReady, function() {
				var stream = new ReadableStream({
					type: "bytes",
					pull: function(controller) {
						startFlowing(request, controller);
					},
					cancel: function(reason) {
						request.destination = null;
						abort(request, reason);
					}
				}, { highWaterMark: 0 });
				stream.allReady = allReady;
				resolve(stream);
			}, function(error) {
				allReady.catch(function() {});
				reject(error);
			}, onFatalError, options ? options.formState : void 0);
			options && options.signal && attachAbortSignal(request, options.signal);
			startWork(request);
		});
	};
	exports.resume = function(children, postponedState, options) {
		return new Promise(function(resolve, reject) {
			var onFatalError, onAllReady, allReady = new Promise(function(res, rej) {
				onAllReady = res;
				onFatalError = rej;
			}), request = resumeRequest(children, postponedState, createRenderState(postponedState.resumableState, options ? options.nonce : void 0, void 0, void 0, void 0, void 0), options ? options.onError : void 0, options ? options.onBrowserBailout : void 0, onAllReady, function() {
				var stream = new ReadableStream({
					type: "bytes",
					pull: function(controller) {
						startFlowing(request, controller);
					},
					cancel: function(reason) {
						request.destination = null;
						abort(request, reason);
					}
				}, { highWaterMark: 0 });
				stream.allReady = allReady;
				resolve(stream);
			}, function(error) {
				allReady.catch(function() {});
				reject(error);
			}, onFatalError);
			options && options.signal && attachAbortSignal(request, options.signal);
			startWork(request);
		});
	};
	exports.resumeAndPrerender = function(children, postponedState, options) {
		return new Promise(function(resolve, reject) {
			var request = resumeAndPrerenderRequest(children, postponedState, createRenderState(postponedState.resumableState, void 0, void 0, void 0, void 0, void 0), options ? options.onError : void 0, options ? options.onBrowserBailout : void 0, function() {
				var stream = new ReadableStream({
					type: "bytes",
					pull: function(controller) {
						startFlowing(request, controller);
					},
					cancel: function(reason) {
						request.destination = null;
						abort(request, reason);
					}
				}, { highWaterMark: 0 });
				stream = {
					postponed: getPostponedState(request),
					prelude: stream
				};
				resolve(stream);
			}, void 0, void 0, reject);
			options && options.signal && attachAbortSignal(request, options.signal);
			startWork(request);
		});
	};
	exports.version = "19.3.0";
}));
//#endregion
//#region node_modules/react-dom/server.browser.js
var require_server_browser = /* @__PURE__ */ __commonJSMin(((exports) => {
	var l = require_react_dom_server_legacy_browser_production();
	var s = require_react_dom_server_browser_production();
	exports.version = l.version;
	exports.renderToString = l.renderToString;
	exports.renderToStaticMarkup = l.renderToStaticMarkup;
	exports.renderToReadableStream = s.renderToReadableStream;
	exports.resume = s.resume;
}));
//#endregion
//#region src/components/visualizer/sonnet/sonnetIcons.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_server_browser = require_server_browser();
var SONNET_FALLBACK_ICON = "Flower";
/**
* Loads the theme's icons and returns the usable ones, or the Lucide flower when none is - loaded
* too, so buildSonnetIconDataUrl can draw every returned name right away.
*/
var loadSonnetIconNames = async (names) => {
	await loadLucideIcons(names);
	const resolved = resolveLucideIconNames(names);
	if (resolved.length > 0) return resolved;
	await loadLucideIcons([SONNET_FALLBACK_ICON]);
	return [SONNET_FALLBACK_ICON];
};
var buildSonnetIconParticleIndices = (iconCount, particleCount, seed) => {
	const safeIconCount = Math.max(0, Math.floor(iconCount));
	const safeParticleCount = Math.max(0, Math.floor(particleCount));
	if (safeIconCount === 0) return Array.from({ length: safeParticleCount }, () => null);
	const iconParticleCount = Math.min(safeParticleCount, Math.max(Math.ceil(safeParticleCount / 4), safeIconCount));
	let emittedIconCount = 0;
	return Array.from({ length: safeParticleCount }, (_, index) => {
		const previousBand = Math.floor(index * iconParticleCount / safeParticleCount);
		if (Math.floor((index + 1) * iconParticleCount / safeParticleCount) === previousBand) return null;
		const iconIndex = ((seed + emittedIconCount) % safeIconCount + safeIconCount) % safeIconCount;
		emittedIconCount += 1;
		return iconIndex;
	});
};
var resolveSonnetIconEntryPhase = (index, iconCount) => {
	const safeCount = Math.max(0, Math.floor(iconCount));
	if (safeCount <= 1) return .12;
	return .04 + Math.min(safeCount - 1, Math.max(0, Math.floor(index))) / (safeCount - 1) * .82;
};
var resolveSonnetIconEntryDuration = (sceneDuration, preferredDuration) => {
	const safeSceneDuration = Math.max(.01, sceneDuration);
	return Math.min(Math.max(.01, preferredDuration), Math.max(.08, safeSceneDuration * .18), safeSceneDuration);
};
var resolveSonnetIconEntryDelay = (entryPhase, sceneDuration, entryDuration) => Math.min(1, Math.max(0, entryPhase)) * Math.max(0, sceneDuration - entryDuration);
var buildSonnetIconTextureKey = (name, color, strokeWidth, size, resolution) => `${name}|${color}|${strokeWidth}|${size}|${resolution}`;
var buildSonnetIconDataUrl = (name, color, strokeWidth, size) => {
	const Icon = resolveLucideIcon(name);
	if (!Icon) return null;
	const markup = (0, import_server_browser.renderToStaticMarkup)(import_react.createElement(Icon, {
		size,
		color,
		strokeWidth,
		absoluteStrokeWidth: true,
		fill: "none",
		xmlns: "http://www.w3.org/2000/svg"
	}));
	return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(markup)}`;
};
//#endregion
//#region src/components/visualizer/sonnet/sonnetThemedShotMgPrimitives.ts
var tracePolygon = (target, points) => {
	points.forEach(([x, y], index) => {
		if (index === 0) target.moveTo(x, y);
		else target.lineTo(x, y);
	});
	return target.lineTo(points[0][0], points[0][1]);
};
var fillPolygon = (target, points, color, alpha) => tracePolygon(target, points).fill({
	color,
	alpha
});
var strokePolygon = (target, points, color, alpha, width = 1.5) => tracePolygon(target, points).stroke({
	color,
	alpha,
	width
});
var drawLeaf = (target, x, y, length, width, angle, color, fillAlpha) => {
	const dx = Math.cos(angle);
	const dy = Math.sin(angle);
	const nx = -dy;
	const ny = dx;
	const tipX = x + dx * length;
	const tipY = y + dy * length;
	target.moveTo(x, y).quadraticCurveTo(x + dx * length * .45 + nx * width, y + dy * length * .45 + ny * width, tipX, tipY).quadraticCurveTo(x + dx * length * .45 - nx * width, y + dy * length * .45 - ny * width, x, y).fill({
		color,
		alpha: fillAlpha
	});
	target.moveTo(x, y).quadraticCurveTo(x + dx * length * .45 + nx * width, y + dy * length * .45 + ny * width, tipX, tipY).quadraticCurveTo(x + dx * length * .45 - nx * width, y + dy * length * .45 - ny * width, x, y).stroke({
		color,
		alpha: Math.min(.8, fillAlpha * 3.2),
		width: 1.5
	});
	target.moveTo(x, y).lineTo(tipX, tipY).stroke({
		color,
		alpha: .32,
		width: 1
	});
};
var drawPetal = (target, cx, cy, length, width, angle, color, fillAlpha) => drawLeaf(target, cx, cy, length, width, angle, color, fillAlpha);
//#endregion
//#region src/components/visualizer/sonnet/sonnetShotMgViewport.ts
var resolveSonnetShotMgBleed = (width, height, radius) => ({
	x: Math.max(radius * .92, width * .64),
	y: Math.max(radius * .92, height * .64)
});
//#endregion
//#region src/components/visualizer/sonnet/sonnetShotMgArchitecture.ts
var drawSonnetGreenhouseMg = ({ target, radius, width, height, seed, primary, secondary }) => {
	const direction = seed % 2 === 0 ? 1 : -1;
	const bleed = resolveSonnetShotMgBleed(width, height, radius);
	const shell = [
		[-radius * .7, radius * .58],
		[-radius * .7, -radius * .12],
		[0, -radius * .62],
		[radius * .7, -radius * .12],
		[radius * .7, radius * .58]
	];
	fillPolygon(target, shell, primary, .055);
	strokePolygon(target, shell, primary, .68, 3);
	target.moveTo(0, -radius * .62).lineTo(0, radius * .58).stroke({
		color: secondary,
		width: 2,
		alpha: .5
	});
	for (let pane = -3; pane <= 3; pane += 1) {
		const x = pane * radius * .18;
		target.moveTo(x, radius * .58).lineTo(x * .38, -radius * (.58 - Math.abs(pane) * .04)).stroke({
			color: pane % 2 ? secondary : primary,
			width: 1,
			alpha: .32
		});
	}
	const doorX = radius * .2 * direction;
	target.rect(doorX - radius * .13, radius * .08, radius * .26, radius * .5).fill({
		color: secondary,
		alpha: .1
	});
	target.rect(doorX - radius * .13, radius * .08, radius * .26, radius * .5).stroke({
		color: secondary,
		width: 2,
		alpha: .62
	});
	target.moveTo(-bleed.x, radius * .58).lineTo(-radius * .7, radius * .58).stroke({
		color: primary,
		width: 1,
		alpha: .3
	});
	target.moveTo(radius * .7, radius * .58).lineTo(bleed.x, radius * .58).stroke({
		color: primary,
		width: 1,
		alpha: .3
	});
};
var drawSonnetPagodaMg = ({ target, radius, width, height, seed, primary, secondary }) => {
	const lean = seed % 2 === 0 ? 1 : -1;
	const bleed = resolveSonnetShotMgBleed(width, height, radius);
	for (let floor = 0; floor < 4; floor += 1) {
		const y = radius * (.47 - floor * .27);
		const halfWidth = radius * (.5 - floor * .075);
		const roof = [
			[-halfWidth * 1.18, y],
			[-halfWidth, y - radius * .11],
			[0, y - radius * .19],
			[halfWidth, y - radius * .11],
			[halfWidth * 1.18, y]
		];
		fillPolygon(target, roof, floor % 2 ? secondary : primary, .07 + floor * .025);
		strokePolygon(target, roof, floor % 2 ? secondary : primary, .58, 2);
		target.rect(-halfWidth * .68, y, halfWidth * 1.36, radius * .17).fill({
			color: primary,
			alpha: .035 + floor * .018
		});
		target.rect(-halfWidth * .68, y, halfWidth * 1.36, radius * .17).stroke({
			color: primary,
			width: 1,
			alpha: .36
		});
	}
	target.moveTo(0, -radius * .62).lineTo(radius * .035 * lean, -radius * .78).stroke({
		color: secondary,
		width: 3,
		alpha: .65
	});
	target.moveTo(-bleed.x, radius * .64).lineTo(-radius * .52, radius * .64).stroke({
		color: secondary,
		width: 1,
		alpha: .22
	});
	target.moveTo(radius * .52, radius * .64).lineTo(bleed.x, radius * .64).stroke({
		color: secondary,
		width: 1,
		alpha: .22
	});
};
var drawSonnetCityFacadeMg = ({ target, radius, width, height, seed, primary, secondary }) => {
	const bleed = resolveSonnetShotMgBleed(width, height, radius);
	const heights = [
		.52,
		.88,
		.66,
		1.08,
		.74,
		.94,
		.58
	];
	const buildingWidth = radius * .205;
	heights.forEach((heightRatio, index) => {
		const x = radius * (-.73 + index * .24);
		const height = radius * heightRatio;
		const color = index % 3 === 1 ? secondary : primary;
		target.rect(x, radius * .62 - height, buildingWidth, height).fill({
			color,
			alpha: .045 + index % 3 * .035
		});
		target.rect(x, radius * .62 - height, buildingWidth, height).stroke({
			color,
			width: index === 3 ? 3 : 1.5,
			alpha: .5
		});
		for (let row = 0; row < Math.floor(heightRatio * 6); row += 1) for (let column = 0; column < 2; column += 1) if ((row + column + index + seed) % 3 === 0) target.rect(x + radius * (.035 + column * .085), radius * .53 - height + row * radius * .13, radius * .045, radius * .055).fill({
			color: column ? secondary : primary,
			alpha: .2
		});
	});
	target.moveTo(-bleed.x, radius * .63).lineTo(bleed.x, radius * .63).stroke({
		color: primary,
		width: 4,
		alpha: .48
	});
};
//#endregion
//#region src/components/visualizer/sonnet/sonnetShotMgBotanical.ts
var drawSonnetFernMg = ({ target, radius, seed, primary, secondary }) => {
	const tilt = (seed % 2 ? 1 : -1) * .18;
	target.moveTo(-radius * .12, radius * .72).bezierCurveTo(-radius * .04, radius * .2, radius * .12, -radius * .24, radius * .02, -radius * .72).stroke({
		color: primary,
		width: 3,
		alpha: .62
	});
	for (let index = 0; index < 13; index += 1) {
		const ratio = index / 13;
		const x = -radius * .12 + radius * .14 * ratio;
		const y = radius * (.63 - ratio * 1.23);
		const length = radius * (.3 - Math.abs(ratio - .5) * .18);
		drawLeaf(target, x, y, length, length * .22, Math.PI + tilt - ratio * .25, index % 3 ? primary : secondary, .09 + ratio * .05);
		drawLeaf(target, x, y, length, length * .22, -tilt + ratio * .25, index % 3 ? secondary : primary, .07 + ratio * .04);
	}
};
var drawSonnetGinkgoMg = ({ target, radius, seed, primary, secondary }) => {
	const direction = seed % 2 === 0 ? 1 : -1;
	target.moveTo(-radius * .72 * direction, radius * .55).bezierCurveTo(-radius * .25 * direction, radius * .16, radius * .08 * direction, -radius * .12, radius * .65 * direction, -radius * .5).stroke({
		color: primary,
		width: 5,
		alpha: .38
	});
	for (let index = 0; index < 8; index += 1) {
		const ratio = index / 7;
		const x = (-.58 + ratio * 1.12) * radius * direction;
		const y = (.4 - ratio * .78 + Math.sin(index * 1.8) * .08) * radius;
		const angle = -1.1 + index % 3 * .7;
		const size = radius * (.13 + index % 4 * .018);
		target.moveTo(x, y).lineTo(x + Math.cos(angle) * size * .7, y + Math.sin(angle) * size * .7).stroke({
			color: secondary,
			width: 1.5,
			alpha: .42
		});
		const cx = x + Math.cos(angle) * size;
		const cy = y + Math.sin(angle) * size;
		target.moveTo(cx, cy).arc(cx, cy, size, angle + Math.PI * .1, angle + Math.PI * .9).lineTo(cx, cy).fill({
			color: index % 2 ? primary : secondary,
			alpha: .09 + index % 3 * .04
		});
		target.moveTo(cx, cy).arc(cx, cy, size, angle + Math.PI * .1, angle + Math.PI * .9).lineTo(cx, cy).stroke({
			color: primary,
			width: 1.5,
			alpha: .58
		});
	}
};
var drawSonnetClimbingVineMg = ({ target, radius, seed, primary, secondary }) => {
	const mirror = seed % 2 === 0 ? 1 : -1;
	for (let vine = 0; vine < 3; vine += 1) {
		const offset = (vine - 1) * radius * .3;
		target.moveTo(offset, radius * .76).bezierCurveTo(offset + radius * .5 * mirror, radius * .38, offset - radius * .48 * mirror, -radius * .1, offset + radius * .22 * mirror, -radius * .76).stroke({
			color: vine === 1 ? secondary : primary,
			width: vine === 1 ? 3 : 1.5,
			alpha: .46
		});
		for (let leaf = 0; leaf < 5; leaf += 1) {
			const ratio = (leaf + 1) / 6;
			drawLeaf(target, offset + Math.sin(ratio * Math.PI * 4 + vine) * radius * .16, radius * (.7 - ratio * 1.36), radius * .2, radius * .055, leaf % 2 ? -.25 : Math.PI + .25, leaf % 2 ? secondary : primary, .08 + vine * .035);
		}
	}
};
//#endregion
//#region src/components/visualizer/sonnet/sonnetShotMgFlora.ts
var drawSonnetCamelliaMg = ({ target, radius, seed, primary, secondary }) => {
	const turn = seed % 12 * Math.PI / 72;
	for (let ring = 0; ring < 3; ring += 1) {
		const count = 7 + ring * 4;
		for (let index = 0; index < count; index += 1) {
			const angle = turn + index / count * Math.PI * 2 + ring * .12;
			drawPetal(target, 0, 0, radius * (.28 + ring * .15), radius * (.075 + ring * .018), angle, ring === 1 ? secondary : primary, .07 + ring * .045);
		}
	}
	target.circle(0, 0, radius * .1).fill({
		color: secondary,
		alpha: .22
	});
	target.circle(0, 0, radius * .13).stroke({
		color: primary,
		width: 3,
		alpha: .68
	});
};
var drawSonnetTulipFieldMg = ({ target, radius, seed, primary, secondary }) => {
	const direction = seed % 2 === 0 ? 1 : -1;
	for (let index = 0; index < 7; index += 1) {
		const x = (-.66 + index * .22) * radius;
		const top = (-.3 + (seed + index * 5) % 5 * .085) * radius;
		const bottom = radius * .68;
		target.moveTo(x, bottom).bezierCurveTo(x + radius * .04 * direction, radius * .28, x - radius * .05 * direction, top + radius * .12, x, top).stroke({
			color: index % 2 ? secondary : primary,
			width: 2,
			alpha: .5
		});
		drawLeaf(target, x, radius * .24, radius * .26, radius * .055, index % 2 ? -2.7 : -.45, primary, .1);
		const bloomColor = index % 3 === 0 ? secondary : primary;
		target.moveTo(x, top + radius * .14).quadraticCurveTo(x - radius * .18, top - radius * .04, x - radius * .11, top - radius * .2).lineTo(x, top - radius * .1).lineTo(x + radius * .11, top - radius * .2).quadraticCurveTo(x + radius * .18, top - radius * .04, x, top + radius * .14).fill({
			color: bloomColor,
			alpha: .12 + index % 3 * .045
		});
		target.moveTo(x, top + radius * .14).quadraticCurveTo(x - radius * .18, top - radius * .04, x - radius * .11, top - radius * .2).lineTo(x, top - radius * .1).lineTo(x + radius * .11, top - radius * .2).quadraticCurveTo(x + radius * .18, top - radius * .04, x, top + radius * .14).stroke({
			color: bloomColor,
			width: 2,
			alpha: .65
		});
	}
};
var drawSonnetWildflowerMg = ({ target, radius, seed, primary, secondary }) => {
	for (let stem = 0; stem < 9; stem += 1) {
		const x = (-.72 + stem * .18) * radius;
		const lean = ((seed + stem * 7) % 9 - 4) * radius * .018;
		const flowerY = (-.45 + (seed + stem * 3) % 6 * .08) * radius;
		target.moveTo(x, radius * .72).quadraticCurveTo(x - lean, radius * .12, x + lean, flowerY).stroke({
			color: stem % 2 ? secondary : primary,
			width: 1.5,
			alpha: .42
		});
		for (let petal = 0; petal < 5; petal += 1) {
			const angle = petal / 5 * Math.PI * 2 - Math.PI / 2;
			drawPetal(target, x + lean, flowerY, radius * .105, radius * .032, angle, stem % 3 ? primary : secondary, .1);
		}
		target.circle(x + lean, flowerY, radius * .025).fill({
			color: secondary,
			alpha: .48
		});
	}
};
//#endregion
//#region src/components/visualizer/sonnet/sonnetShotMgLandscape.ts
var drawSonnetTerracesMg = ({ target, radius, width, height, seed, primary, secondary }) => {
	const direction = seed % 2 === 0 ? 1 : -1;
	const bleed = resolveSonnetShotMgBleed(width, height, radius);
	for (let band = 0; band < 7; band += 1) {
		const y = radius * (-.5 + band * .16);
		const amplitude = radius * (.09 + band * .012);
		target.moveTo(-bleed.x, y).bezierCurveTo(-radius * .35, y + amplitude * direction, radius * .08, y - amplitude * direction, bleed.x, y + amplitude * .35).lineTo(bleed.x, y + radius * .12).bezierCurveTo(radius * .12, y + radius * .04, -radius * .3, y + radius * .2, -bleed.x, y + radius * .12).fill({
			color: band % 2 ? secondary : primary,
			alpha: .025 + band * .018
		});
		target.moveTo(-bleed.x, y).bezierCurveTo(-radius * .35, y + amplitude * direction, radius * .08, y - amplitude * direction, bleed.x, y + amplitude * .35).stroke({
			color: band % 2 ? secondary : primary,
			width: band % 3 === 0 ? 2.5 : 1,
			alpha: .34 + band * .04
		});
	}
};
var drawSonnetMountainLakeMg = ({ target, radius, width, height, seed, primary, secondary }) => {
	const bleed = resolveSonnetShotMgBleed(width, height, radius);
	const shift = (seed % 7 - 3) / 3 * radius * .04;
	const back = [
		[-bleed.x, radius * .1],
		[-radius * .42, -radius * .46],
		[-radius * .14, -radius * .16],
		[radius * .22, -radius * .62],
		[bleed.x, radius * .1]
	];
	const front = [
		[-bleed.x, radius * .22],
		[-radius * .28 + shift, -radius * .2],
		[radius * .06, radius * .05],
		[radius * .48 + shift, -radius * .28],
		[bleed.x, radius * .22]
	];
	fillPolygon(target, back, secondary, .07);
	strokePolygon(target, back, secondary, .46, 1.5);
	fillPolygon(target, front, primary, .12);
	strokePolygon(target, front, primary, .66, 2.5);
	for (let line = 0; line < 7; line += 1) {
		const y = radius * (.28 + line * .07);
		const inset = radius * (.08 + line % 3 * .08);
		target.moveTo(-bleed.x + inset, y).lineTo(bleed.x - inset, y).stroke({
			color: line % 2 ? secondary : primary,
			width: 1,
			alpha: .2 + line * .035
		});
	}
	target.circle(-radius * .48, -radius * .48, radius * .1).fill({
		color: secondary,
		alpha: .14
	});
	target.circle(-radius * .48, -radius * .48, radius * .13).stroke({
		color: secondary,
		width: 2,
		alpha: .5
	});
};
var drawSonnetCoastalCliffMg = ({ target, radius, width, height, seed, primary, secondary }) => {
	const direction = seed % 2 === 0 ? 1 : -1;
	const bleed = resolveSonnetShotMgBleed(width, height, radius);
	const cliff = [
		[-bleed.x * direction, bleed.y],
		[-radius * .78 * direction, -radius * .1],
		[-radius * .5 * direction, -radius * .34],
		[-radius * .18 * direction, radius * .08],
		[radius * .08 * direction, radius * .58]
	];
	fillPolygon(target, cliff, primary, .11);
	strokePolygon(target, cliff, primary, .62, 2.5);
	const towerX = -radius * .5 * direction;
	target.rect(towerX - radius * .09, -radius * .42, radius * .18, radius * .45).fill({
		color: secondary,
		alpha: .12
	});
	target.rect(towerX - radius * .09, -radius * .42, radius * .18, radius * .45).stroke({
		color: secondary,
		width: 2,
		alpha: .7
	});
	target.moveTo(towerX - radius * .14, -radius * .42).lineTo(towerX, -radius * .56).lineTo(towerX + radius * .14, -radius * .42).fill({
		color: secondary,
		alpha: .2
	});
	target.moveTo(towerX - radius * .14, -radius * .42).lineTo(towerX, -radius * .56).lineTo(towerX + radius * .14, -radius * .42).lineTo(towerX - radius * .14, -radius * .42).stroke({
		color: secondary,
		width: 2,
		alpha: .72
	});
	for (let wave = 0; wave < 6; wave += 1) {
		const y = radius * (.14 + wave * .1);
		target.moveTo(-radius * .05 * direction, y).quadraticCurveTo(radius * .35 * direction, y - radius * .08, bleed.x * direction, y).stroke({
			color: wave % 2 ? secondary : primary,
			width: wave % 3 === 0 ? 2 : 1,
			alpha: .26 + wave * .045
		});
	}
};
var SONNET_THEMED_GEO_VARIANTS = [
	"camellia",
	"tulip-field",
	"wildflower",
	"fern",
	"ginkgo",
	"climbing-vine",
	"greenhouse",
	"pagoda",
	"city-facade",
	"terraces",
	"mountain-lake",
	"coastal-cliff"
];
var THEMED_DRAWERS = [
	drawSonnetCamelliaMg,
	drawSonnetTulipFieldMg,
	drawSonnetWildflowerMg,
	drawSonnetFernMg,
	drawSonnetGinkgoMg,
	drawSonnetClimbingVineMg,
	drawSonnetGreenhouseMg,
	drawSonnetPagodaMg,
	drawSonnetCityFacadeMg,
	drawSonnetTerracesMg,
	drawSonnetMountainLakeMg,
	drawSonnetCoastalCliffMg
];
var drawThemedSonnetShotMg = (options) => {
	const drawer = THEMED_DRAWERS[options.variant - 24];
	if (!drawer) return false;
	drawer(options);
	return true;
};
var SONNET_OPEN_GEO_VARIANTS = [
	"open-arc-brackets",
	"dashed-orbits",
	"open-fragments",
	"horizon-bundles",
	"semi-wreath",
	"side-rulers",
	"diagonal-stream",
	"corner-petal-spray",
	"dotted-windows",
	"open-radar",
	"brush-strokes",
	"stitch-corners"
];
var TAU$5 = Math.PI * 2;
var rotatePoint = (x, y, angle) => [x * Math.cos(angle) - y * Math.sin(angle), x * Math.sin(angle) + y * Math.cos(angle)];
var drawOpenArcBrackets = ({ target, width, height, radius, seed, primary, secondary }) => {
	const bx = width * .34;
	const by = height * .34;
	const arcR = radius * .17;
	[
		{
			x: -bx,
			y: -by,
			start: Math.PI,
			end: Math.PI * 1.5
		},
		{
			x: bx,
			y: -by,
			start: -Math.PI / 2,
			end: 0
		},
		{
			x: bx,
			y: by,
			start: 0,
			end: Math.PI / 2
		},
		{
			x: -bx,
			y: by,
			start: Math.PI / 2,
			end: Math.PI
		}
	].forEach((corner, index) => {
		target.arc(corner.x, corner.y, arcR, corner.start, corner.end).stroke({
			color: index % 2 ? secondary : primary,
			width: 3,
			alpha: .6
		});
		target.arc(corner.x, corner.y, arcR * .72, corner.start, corner.end).stroke({
			color: primary,
			width: 1,
			alpha: .3
		});
		target.moveTo(corner.x - 5, corner.y).lineTo(corner.x + 5, corner.y).stroke({
			color: primary,
			width: 1,
			alpha: .5
		});
		target.moveTo(corner.x, corner.y - 5).lineTo(corner.x, corner.y + 5).stroke({
			color: primary,
			width: 1,
			alpha: .5
		});
	});
	const dotAngle = seed % 8 * TAU$5 / 8;
	target.circle(Math.cos(dotAngle) * radius * .5, Math.sin(dotAngle) * radius * .5, radius * .02).fill({
		color: secondary,
		alpha: .7
	});
};
var drawDashedOrbits = ({ target, radius, seed, primary, secondary }) => {
	for (let ring = 0; ring < 3; ring += 1) {
		const ringRadius = radius * (.32 + ring * .18);
		const dashes = 12 + ring * 4;
		const offset = seed * .13 + ring * .7;
		const span = TAU$5 / dashes * .55;
		for (let dash = 0; dash < dashes; dash += 1) {
			const start = offset + dash / dashes * TAU$5;
			target.arc(0, 0, ringRadius, start, start + span).stroke({
				color: ring === 1 ? secondary : primary,
				width: ring === 1 ? 1 : 2,
				alpha: .28 + ring * .06
			});
		}
	}
	const markerAngle = seed * .31;
	target.circle(Math.cos(markerAngle) * radius * .68, Math.sin(markerAngle) * radius * .68, radius * .022).fill({
		color: primary,
		alpha: .75
	});
	target.circle(Math.cos(markerAngle + Math.PI) * radius * .5, Math.sin(markerAngle + Math.PI) * radius * .5, radius * .016).fill({
		color: secondary,
		alpha: .6
	});
	target.circle(0, 0, radius * .05).stroke({
		color: primary,
		width: 1.5,
		alpha: .5
	});
};
var drawOpenFragments = ({ target, radius, seed, primary, secondary }) => {
	for (let index = 0; index < 5; index += 1) {
		const angle = index / 5 * TAU$5 + seed * .05;
		const distance = radius * (.42 + (seed + index * 7) % 30 / 100);
		const cx = Math.cos(angle) * distance;
		const cy = Math.sin(angle) * distance * .8;
		const size = radius * (.07 + (seed + index * 13) % 20 / 200);
		const rotation = seed * .11 + index * .9;
		const points = [
			rotatePoint(-size, -size, rotation),
			rotatePoint(size, -size, rotation),
			rotatePoint(size, size, rotation),
			rotatePoint(-size, size, rotation)
		];
		target.moveTo(cx + points[0][0], cy + points[0][1]);
		for (let point = 1; point < points.length; point += 1) target.lineTo(cx + points[point][0], cy + points[point][1]);
		target.stroke({
			color: index % 2 ? secondary : primary,
			width: 2,
			alpha: .5
		});
		if (index === seed % 5) target.circle(cx, cy, size * .28).fill({
			color: primary,
			alpha: .35
		});
	}
};
var drawHorizonBundles = ({ target, width, height, seed, primary, secondary }) => {
	[{
		baseY: -height * .28,
		drift: 1
	}, {
		baseY: height * .3,
		drift: -1
	}].forEach((bundle, bundleIndex) => {
		for (let line = 0; line < 3; line += 1) {
			const y = bundle.baseY + line * 10 * bundle.drift;
			const breakAt = width * (((seed + line * 17 + bundleIndex * 31) % 40 + 30) / 100 - .5);
			const gapHalf = width * .045;
			target.moveTo(-width * .4, y).lineTo(breakAt - gapHalf, y).stroke({
				color: line === 1 ? secondary : primary,
				width: line === 1 ? 2 : 1,
				alpha: .42 - line * .08
			});
			target.moveTo(breakAt + gapHalf, y).lineTo(width * .4, y).stroke({
				color: line === 1 ? secondary : primary,
				width: line === 1 ? 2 : 1,
				alpha: .42 - line * .08
			});
		}
		target.moveTo(-width * .42, bundle.baseY).lineTo(-width * .42 + 6, bundle.baseY).stroke({
			color: primary,
			width: 1,
			alpha: .4
		});
	});
	target.rect(width * .36, -height * .28 - 3, width * .04, 6).fill({
		color: secondary,
		alpha: .5
	});
};
var drawSemiWreath = ({ target, radius, seed, primary, secondary }) => {
	const opening = seed % 4 * (Math.PI / 2) + Math.PI / 8;
	const span = TAU$5 * .75;
	const outer = radius * .58;
	const inner = radius * .5;
	target.arc(0, 0, outer, opening, opening + span).stroke({
		color: primary,
		width: 2.5,
		alpha: .55
	});
	target.arc(0, 0, inner, opening, opening + span).stroke({
		color: secondary,
		width: 1,
		alpha: .3
	});
	const ticks = 18;
	for (let index = 0; index < ticks; index += 1) {
		const angle = opening + index / ticks * span;
		target.moveTo(Math.cos(angle) * outer, Math.sin(angle) * outer).lineTo(Math.cos(angle) * (outer + radius * .05), Math.sin(angle) * (outer + radius * .05)).stroke({
			color: primary,
			width: 1,
			alpha: .4
		});
		if (index % 6 === 0) target.circle(Math.cos(angle) * inner, Math.sin(angle) * inner, radius * .016).fill({
			color: secondary,
			alpha: .6
		});
	}
};
var drawSideRulers = ({ target, width, height, seed, primary, secondary }) => {
	for (const side of [-1, 1]) {
		const x = side * width * .36;
		target.moveTo(x, -height * .3).lineTo(x, height * .3).stroke({
			color: primary,
			width: 1,
			alpha: .35
		});
		for (let tick = 0; tick < 12; tick += 1) {
			const y = -height * .3 + tick / 11 * height * .6;
			const length = tick % 4 === 0 ? 18 : 9;
			target.moveTo(x, y).lineTo(x - side * length, y).stroke({
				color: tick % 4 === 0 ? secondary : primary,
				width: 1,
				alpha: .45
			});
		}
		const accentY = -height * .3 + (seed + (side > 0 ? 5 : 0)) % 11 / 11 * height * .6;
		target.rect(side > 0 ? x : x - 4, accentY - 4, 4, 8).fill({
			color: secondary,
			alpha: .6
		});
	}
};
var drawDiagonalStream = ({ target, radius, seed, primary, secondary }) => {
	const angle = Math.PI / 4 + seed % 3 * (Math.PI / 12);
	const dirX = Math.cos(angle);
	const dirY = Math.sin(angle);
	const normalX = -dirY;
	const normalY = dirX;
	for (let line = 0; line < 7; line += 1) {
		const offset = (line - 3) * radius * .16;
		const length = radius * (.55 + (seed + line * 29) % 40 / 100);
		const cx = normalX * offset;
		const cy = normalY * offset;
		target.moveTo(cx - dirX * length, cy - dirY * length).lineTo(cx + dirX * length * .6, cy + dirY * length * .6).stroke({
			color: line === 3 ? secondary : primary,
			width: line === 3 ? 2 : 1,
			alpha: .22 + line * .03
		});
	}
	for (const [index, offset] of [-radius * .16, radius * .16].entries()) {
		const cx = normalX * offset + dirX * radius * .1;
		const cy = normalY * offset + dirY * radius * .1;
		const size = radius * .07;
		const points = [
			rotatePoint(0, -size, angle),
			rotatePoint(size, 0, angle),
			rotatePoint(0, size, angle),
			rotatePoint(-size, 0, angle)
		];
		target.moveTo(cx + points[0][0], cy + points[0][1]);
		for (let point = 1; point < points.length; point += 1) target.lineTo(cx + points[point][0], cy + points[point][1]);
		target.stroke({
			color: primary,
			width: 1.5,
			alpha: .55
		});
		if (index === 0) target.circle(cx, cy, size * .22).fill({
			color: secondary,
			alpha: .55
		});
	}
};
var drawCornerPetalSpray = ({ target, width, height, radius, seed, primary, secondary }) => {
	const sign = seed % 2 === 0 ? 1 : -1;
	[{
		x: -sign * width * .28,
		y: -height * .26,
		base: Math.atan2(1, sign)
	}, {
		x: sign * width * .28,
		y: height * .26,
		base: Math.atan2(-1, -sign)
	}].forEach((corner, cornerIndex) => {
		for (let petal = 0; petal < 5; petal += 1) {
			const spread = (petal - 2) * .3;
			const angle = corner.base + spread;
			const length = radius * (.3 - Math.abs(petal - 2) * .045);
			const endX = corner.x + Math.cos(angle) * length;
			const endY = corner.y + Math.sin(angle) * length;
			const ctrlX = corner.x + Math.cos(angle + .35) * length * .55;
			const ctrlY = corner.y + Math.sin(angle + .35) * length * .55;
			target.moveTo(corner.x, corner.y).quadraticCurveTo(ctrlX, ctrlY, endX, endY).stroke({
				color: petal === 2 ? secondary : primary,
				width: petal === 2 ? 2 : 1,
				alpha: .4
			});
		}
		if (cornerIndex === 0) target.circle(corner.x, corner.y, radius * .02).fill({
			color: primary,
			alpha: .6
		});
	});
};
var drawDottedWindows = ({ target, width, height, radius, seed, primary, secondary }) => {
	const columns = 7;
	const rows = 5;
	for (let row = 0; row < rows; row += 1) for (let column = 0; column < columns; column += 1) {
		if ((row * columns + column + seed) % 5 === 0) continue;
		const x = (column - 3) * width * .11;
		const y = (row - 2) * height * .14;
		target.circle(x, y, 1.5).fill({
			color: primary,
			alpha: .35
		});
	}
	const arm = radius * .1;
	for (let window = 0; window < 3; window += 1) {
		const cellX = ((seed + window * 2) % columns - 3) * width * .11;
		const cellY = ((seed + window * 3 + 1) % rows - 2) * height * .14;
		const flipX = (seed + window) % 2 === 0 ? 1 : -1;
		const flipY = (seed + window * 2) % 2 === 0 ? 1 : -1;
		target.moveTo(cellX + flipX * arm, cellY).lineTo(cellX, cellY).lineTo(cellX, cellY + flipY * arm).stroke({
			color: secondary,
			width: 2,
			alpha: .6
		});
	}
};
var drawOpenRadar = ({ target, radius, seed, primary, secondary }) => {
	const span = TAU$5 * .56;
	for (let ring = 0; ring < 3; ring += 1) {
		const ringRadius = radius * (.3 + ring * .18);
		const start = seed * .1 + ring * .9;
		target.arc(0, 0, ringRadius, start, start + span).stroke({
			color: ring === 1 ? secondary : primary,
			width: ring === 1 ? 2 : 1,
			alpha: .35 + ring * .06
		});
	}
	const sweep = seed * .07;
	target.moveTo(0, 0).lineTo(Math.cos(sweep) * radius * .66, Math.sin(sweep) * radius * .66).stroke({
		color: primary,
		width: 1.5,
		alpha: .5
	});
	const lockAngle = sweep + .8;
	const lockX = Math.cos(lockAngle) * radius * .48;
	const lockY = Math.sin(lockAngle) * radius * .48;
	const tick = radius * .04;
	target.moveTo(lockX - tick * 2, lockY - tick).lineTo(lockX - tick * 2, lockY - tick * 2).lineTo(lockX - tick, lockY - tick * 2).stroke({
		color: secondary,
		width: 1.5,
		alpha: .7
	});
	target.moveTo(lockX + tick * 2, lockY + tick).lineTo(lockX + tick * 2, lockY + tick * 2).lineTo(lockX + tick, lockY + tick * 2).stroke({
		color: secondary,
		width: 1.5,
		alpha: .7
	});
	target.circle(0, 0, radius * .018).fill({
		color: primary,
		alpha: .8
	});
	target.circle(lockX, lockY, radius * .014).fill({
		color: secondary,
		alpha: .7
	});
};
var drawBrushStrokes = ({ target, width, height, radius, seed, primary, secondary }) => {
	for (let stroke = 0; stroke < 4; stroke += 1) {
		const horizontal = stroke % 2 === 0;
		const along = ((seed + stroke * 23) % 50 / 100 - .25) * (horizontal ? width : height);
		const across = ((seed + stroke * 41) % 60 / 100 - .3) * (horizontal ? height : width);
		const length = radius * (.3 + (seed + stroke * 7) % 25 / 100);
		const x1 = horizontal ? along - length : across;
		const y1 = horizontal ? across : along - length;
		const x2 = horizontal ? along + length : across;
		const y2 = horizontal ? across : along + length;
		target.moveTo(x1, y1).lineTo(x2, y2).stroke({
			color: stroke === 1 ? secondary : primary,
			width: radius * .04,
			alpha: .22
		});
		target.moveTo(x1, y1 + (horizontal ? radius * .035 : 0)).lineTo(horizontal ? x2 * .6 : x2, horizontal ? y2 + radius * .035 : y2 * .6).stroke({
			color: primary,
			width: radius * .012,
			alpha: .45
		});
	}
	const size = radius * .05;
	const anchorX = width * .3;
	const anchorY = -height * .3;
	target.moveTo(anchorX - size, anchorY - size).lineTo(anchorX + size, anchorY - size).lineTo(anchorX + size, anchorY + size).stroke({
		color: secondary,
		width: 1.5,
		alpha: .6
	});
	target.rect(-anchorX - size / 2, -anchorY - size / 2, size, size).fill({
		color: primary,
		alpha: .4
	});
};
var drawStitchCorners = ({ target, width, height, radius, seed, primary, secondary }) => {
	const arm = radius * .18;
	const dash = radius * .03;
	const corners = [
		{
			x: -width * .39,
			y: -height * .36,
			sx: 1,
			sy: 1
		},
		{
			x: width * .39,
			y: -height * .36,
			sx: -1,
			sy: 1
		},
		{
			x: width * .39,
			y: height * .36,
			sx: -1,
			sy: -1
		},
		{
			x: -width * .39,
			y: height * .36,
			sx: 1,
			sy: -1
		}
	];
	corners.forEach((corner, index) => {
		for (let offset = 0; offset + dash <= arm; offset += dash * 2) {
			target.moveTo(corner.x + corner.sx * offset, corner.y).lineTo(corner.x + corner.sx * (offset + dash), corner.y).stroke({
				color: index % 2 ? secondary : primary,
				width: 2,
				alpha: .5
			});
			target.moveTo(corner.x, corner.y + corner.sy * offset).lineTo(corner.x, corner.y + corner.sy * (offset + dash)).stroke({
				color: index % 2 ? secondary : primary,
				width: 2,
				alpha: .5
			});
		}
	});
	const crossArm = radius * .09;
	for (let offset = -crossArm; offset + dash * .6 <= crossArm; offset += dash * 1.2) {
		target.moveTo(offset, 0).lineTo(offset + dash * .6, 0).stroke({
			color: primary,
			width: 1,
			alpha: .4
		});
		target.moveTo(0, offset).lineTo(0, offset + dash * .6).stroke({
			color: primary,
			width: 1,
			alpha: .4
		});
	}
	target.circle(0, 0, radius * .012).fill({
		color: secondary,
		alpha: .7
	});
	const accentCorner = corners[seed % corners.length];
	target.circle(accentCorner.x + accentCorner.sx * arm, accentCorner.y, radius * .014).fill({
		color: primary,
		alpha: .6
	});
};
var OPEN_DRAWERS = [
	drawOpenArcBrackets,
	drawDashedOrbits,
	drawOpenFragments,
	drawHorizonBundles,
	drawSemiWreath,
	drawSideRulers,
	drawDiagonalStream,
	drawCornerPetalSpray,
	drawDottedWindows,
	drawOpenRadar,
	drawBrushStrokes,
	drawStitchCorners
];
var drawOpenSonnetShotMg = (options) => {
	const drawer = OPEN_DRAWERS[options.variant - 36];
	if (!drawer) return false;
	drawer(options);
	return true;
};
//#endregion
//#region src/components/visualizer/sonnet/sonnetShotMgCelestial.ts
var SONNET_CELESTIAL_GEO_VARIANTS = [
	"spiral-galaxy",
	"comet-trail",
	"eclipse-corona",
	"meteor-shower",
	"orbit-satellites",
	"aurora-ribbons",
	"crescent-halo",
	"nebula-veil",
	"star-map",
	"lunar-tide"
];
var TAU$4 = Math.PI * 2;
var drawSpiralGalaxy = ({ target, radius, seed, primary, secondary }) => {
	for (let arm = 0; arm < 2; arm += 1) {
		const offset = arm * Math.PI + visualizerHash01(seed, arm, 101) * .5;
		target.moveTo(Math.cos(offset) * radius * .06, Math.sin(offset) * radius * .05);
		const steps = 56;
		for (let i = 1; i <= steps; i += 1) {
			const t = i / steps;
			const angle = offset + t * Math.PI * 3.1;
			const r = radius * (.06 + t * .62);
			target.lineTo(Math.cos(angle) * r, Math.sin(angle) * r * .72);
		}
		target.stroke({
			color: arm === 0 ? primary : secondary,
			width: 2,
			alpha: .5 - arm * .12
		});
	}
	target.circle(0, 0, radius * .07).fill({
		color: primary,
		alpha: .7
	});
	target.circle(0, 0, radius * .12).stroke({
		color: primary,
		width: 1,
		alpha: .3
	});
	for (let i = 0; i < 14; i += 1) {
		const angle = visualizerHash01(seed, i, 103) * TAU$4;
		const r = radius * (.2 + visualizerHash01(seed, i, 107) * .55);
		target.circle(Math.cos(angle) * r, Math.sin(angle) * r * .72, 1.4 + visualizerHash01(seed, i, 109) * 2.2).fill({
			color: i % 3 === 0 ? secondary : primary,
			alpha: .3 + visualizerHash01(seed, i, 113) * .35
		});
	}
};
var drawCometTrail = ({ target, radius, seed, primary, secondary }) => {
	const direction = seed % 2 === 0 ? 1 : -1;
	const hx = radius * .34 * direction;
	const hy = -radius * .18;
	for (let tail = 0; tail < 3; tail += 1) {
		const spread = (tail - 1) * radius * .12;
		target.moveTo(hx - direction * radius * .04, hy + spread * .3).bezierCurveTo(hx - direction * radius * .35, hy + spread, hx - direction * radius * .6, hy + radius * .16 + spread, hx - direction * radius * (.85 + tail * .06), hy + radius * .3 + spread * 1.2).stroke({
			color: tail === 1 ? secondary : primary,
			width: 3 - tail,
			alpha: .55 - tail * .12
		});
	}
	target.circle(hx, hy, radius * .09).fill({
		color: primary,
		alpha: .75
	});
	target.circle(hx, hy, radius * .14).stroke({
		color: primary,
		width: 1,
		alpha: .35
	});
	for (let i = 0; i < 5; i += 1) {
		const x = (visualizerHash01(seed, i, 127) - .5) * radius * 1.4;
		const y = radius * (.1 + visualizerHash01(seed, i, 131) * .5);
		const s = 2.5 + visualizerHash01(seed, i, 137) * 2.5;
		target.moveTo(x - s, y).lineTo(x + s, y).stroke({
			color: secondary,
			width: 1,
			alpha: .45
		});
		target.moveTo(x, y - s).lineTo(x, y + s).stroke({
			color: secondary,
			width: 1,
			alpha: .45
		});
	}
};
var drawEclipseCorona = ({ target, radius, seed, primary, secondary }) => {
	const discR = radius * .24;
	target.circle(0, 0, discR).fill({
		color: primary,
		alpha: .16
	});
	target.circle(0, 0, discR).stroke({
		color: secondary,
		width: 2,
		alpha: .65
	});
	target.circle(0, 0, discR * 1.14).stroke({
		color: primary,
		width: 1,
		alpha: .25
	});
	const rays = 28;
	for (let i = 0; i < rays; i += 1) {
		const angle = i / rays * TAU$4 + visualizerHash01(seed, i, 139) * .08;
		const inner = discR * 1.2;
		const outer = radius * (i % 2 === 0 ? .6 : .42) * (.85 + visualizerHash01(seed, i, 149) * .3);
		target.moveTo(Math.cos(angle) * inner, Math.sin(angle) * inner).lineTo(Math.cos(angle) * outer, Math.sin(angle) * outer).stroke({
			color: i % 4 === 0 ? secondary : primary,
			width: i % 2 === 0 ? 2 : 1,
			alpha: .3 + i % 3 * .1
		});
	}
};
var drawMeteorShower = ({ target, radius, seed, primary, secondary }) => {
	const direction = seed % 2 === 0 ? 1 : -1;
	for (let i = 0; i < 8; i += 1) {
		const x = (visualizerHash01(seed, i, 151) - .5) * radius * 1.5;
		const y = -radius * .55 + visualizerHash01(seed, i, 157) * radius * .9;
		const len = radius * (.2 + visualizerHash01(seed, i, 163) * .3);
		const dx = direction * len;
		const dy = len * .55;
		target.moveTo(x, y).lineTo(x - dx, y - dy).stroke({
			color: primary,
			width: 2,
			alpha: .55
		});
		target.moveTo(x - dx * .15, y - dy * .15 + 3).lineTo(x - dx * .85, y - dy * .85 + 3).stroke({
			color: secondary,
			width: 1,
			alpha: .3
		});
		target.circle(x, y, 2 + visualizerHash01(seed, i, 167) * 2).fill({
			color: i % 2 === 0 ? secondary : primary,
			alpha: .7
		});
	}
};
var drawOrbitSatellites = ({ target, radius, seed, primary, secondary }) => {
	for (let ring = 0; ring < 3; ring += 1) {
		const r = radius * (.28 + ring * .18);
		const gapStart = visualizerHash01(seed, ring, 173) * TAU$4;
		const segs = 3 + ring;
		for (let s = 0; s < segs; s += 1) {
			const start = gapStart + s / segs * TAU$4;
			target.arc(0, 0, r, start, start + TAU$4 / segs * .68).stroke({
				color: ring === 1 ? secondary : primary,
				width: ring === 0 ? 2 : 1,
				alpha: .35 + ring * .08
			});
		}
		const satAngle = visualizerHash01(seed, ring, 179) * TAU$4;
		const sx = Math.cos(satAngle) * r;
		const sy = Math.sin(satAngle) * r;
		const d = 5 + ring * 2;
		target.moveTo(sx, sy - d).lineTo(sx + d, sy).lineTo(sx, sy + d).lineTo(sx - d, sy).lineTo(sx, sy - d).fill({
			color: secondary,
			alpha: .75
		});
	}
	target.circle(0, 0, radius * .06).fill({
		color: primary,
		alpha: .8
	});
};
var drawAuroraRibbons = ({ target, radius, seed, primary, secondary }) => {
	for (let band = 0; band < 4; band += 1) {
		const x0 = -radius * .6 + band * radius * .38 + (visualizerHash01(seed, band, 181) - .5) * radius * .1;
		const sway = (band % 2 === 0 ? 1 : -1) * radius * .2;
		target.moveTo(x0, -radius * .75).bezierCurveTo(x0 + sway, -radius * .35, x0 - sway, radius * .1, x0 + sway * .6, radius * .55).stroke({
			color: band % 2 === 0 ? primary : secondary,
			width: 7 - band,
			alpha: .16 + band * .05
		});
		target.moveTo(x0 + radius * .06, -radius * .7).bezierCurveTo(x0 + sway + radius * .06, -radius * .3, x0 - sway + radius * .06, radius * .12, x0 + sway * .6 + radius * .06, radius * .5).stroke({
			color: primary,
			width: 1,
			alpha: .3
		});
	}
	for (let i = 0; i < 8; i += 1) target.circle((visualizerHash01(seed, i, 191) - .5) * radius * 1.5, -radius * .6 + visualizerHash01(seed, i, 193) * radius * .5, 1.4).fill({
		color: secondary,
		alpha: .5
	});
};
var drawCrescentHalo = ({ target, radius, seed, primary, secondary }) => {
	const moonR = radius * .3;
	const cx = -radius * .12;
	const cy = -radius * .1;
	target.moveTo(cx, cy - moonR);
	target.arc(cx, cy, moonR, -Math.PI / 2, Math.PI / 2, false);
	target.quadraticCurveTo(cx - moonR * .45, cy, cx, cy - moonR);
	target.fill({
		color: primary,
		alpha: .55
	});
	target.circle(cx, cy, moonR * 1.35).stroke({
		color: secondary,
		width: 1,
		alpha: .3
	});
	target.circle(cx, cy, moonR * 1.5).stroke({
		color: primary,
		width: 1,
		alpha: .16
	});
	for (let i = 0; i < 3; i += 1) {
		const px = radius * (.18 + i * .16);
		const topY = -radius * .5 + visualizerHash01(seed, i, 197) * radius * .1;
		const len = radius * (.14 + visualizerHash01(seed, i, 199) * .12);
		target.moveTo(px, topY).lineTo(px, topY + len).stroke({
			color: primary,
			width: 1,
			alpha: .4
		});
		const sr = 4 + i;
		const sy = topY + len + sr;
		target.moveTo(px, sy - sr).lineTo(px + sr * .25, sy - sr * .25).lineTo(px + sr, sy).lineTo(px + sr * .25, sy + sr * .25).lineTo(px, sy + sr).lineTo(px - sr * .25, sy + sr * .25).lineTo(px - sr, sy).lineTo(px - sr * .25, sy - sr * .25).lineTo(px, sy - sr).stroke({
			color: secondary,
			width: 1,
			alpha: .6
		});
	}
};
var drawNebulaVeil = ({ target, radius, seed, primary, secondary }) => {
	for (let blob = 0; blob < 4; blob += 1) {
		const bx = (visualizerHash01(seed, blob, 211) - .5) * radius * .5;
		const by = (visualizerHash01(seed, blob, 223) - .5) * radius * .4;
		const br = radius * (.2 + blob * .1);
		const wobble = visualizerHash01(seed, blob, 227) * .6;
		target.moveTo(bx + br, by);
		target.bezierCurveTo(bx + br, by - br * (.6 + wobble * .3), bx + br * .5, by - br, bx, by - br * (.9 - wobble * .2));
		target.bezierCurveTo(bx - br * .6, by - br * .8, bx - br, by - br * .3, bx - br * (.85 + wobble * .2), by + br * .2);
		target.bezierCurveTo(bx - br * .7, by + br * .7, bx - br * .2, by + br, bx + br * .3, by + br * (.8 + wobble * .2));
		target.bezierCurveTo(bx + br * .8, by + br * .6, bx + br, by + br * .4, bx + br, by);
		target.stroke({
			color: blob % 2 === 0 ? primary : secondary,
			width: 1.5,
			alpha: .35 - blob * .04
		});
		if (blob < 2) target.fill({
			color: primary,
			alpha: .05
		});
	}
	for (let i = 0; i < 10; i += 1) target.circle((visualizerHash01(seed, i, 229) - .5) * radius * 1.2, (visualizerHash01(seed, i, 233) - .5) * radius * 1, 1.2 + visualizerHash01(seed, i, 239) * 1.8).fill({
		color: primary,
		alpha: .25 + visualizerHash01(seed, i, 241) * .3
	});
};
var drawStarMap = ({ target, radius, seed, primary, secondary }) => {
	for (let gx = 0; gx < 5; gx += 1) for (let gy = 0; gy < 4; gy += 1) {
		const x = -radius * .6 + gx * radius * .3;
		const y = -radius * .45 + gy * radius * .3;
		target.moveTo(x - 3, y).lineTo(x + 3, y).stroke({
			color: primary,
			width: 1,
			alpha: .18
		});
		target.moveTo(x, y - 3).lineTo(x, y + 3).stroke({
			color: primary,
			width: 1,
			alpha: .18
		});
	}
	const nodes = 6;
	let px = 0;
	let py = 0;
	for (let i = 0; i < nodes; i += 1) {
		const x = -radius * .5 + visualizerHash01(seed, i, 251) * radius;
		const y = -radius * .4 + visualizerHash01(seed, i, 257) * radius * .8;
		if (i > 0) target.moveTo(px, py).lineTo(x, y).stroke({
			color: secondary,
			width: 1.5,
			alpha: .55
		});
		target.circle(x, y, 3).fill({
			color: primary,
			alpha: .8
		});
		target.circle(x, y, 6.5).stroke({
			color: primary,
			width: 1,
			alpha: .3
		});
		px = x;
		py = y;
	}
};
var drawLunarTide = ({ target, radius, seed, primary, secondary }) => {
	const mx = radius * .28 * (seed % 2 === 0 ? 1 : -1);
	const my = -radius * .34;
	target.circle(mx, my, radius * .16).fill({
		color: primary,
		alpha: .2
	});
	target.circle(mx, my, radius * .16).stroke({
		color: primary,
		width: 2,
		alpha: .6
	});
	target.arc(mx, my, radius * .24, Math.PI * .2, Math.PI * .8).stroke({
		color: secondary,
		width: 1,
		alpha: .35
	});
	for (let row = 0; row < 4; row += 1) {
		const y = radius * (.05 + row * .14);
		const arcs = 6 - row;
		for (let i = 0; i < arcs; i += 1) {
			const x = -radius * .62 + i * radius * .24 + row % 2 * radius * .12;
			target.arc(x, y, radius * .09, Math.PI, TAU$4).stroke({
				color: row % 2 === 0 ? primary : secondary,
				width: row === 0 ? 2 : 1,
				alpha: .45 - row * .07
			});
		}
	}
};
var SONNET_CELESTIAL_DRAWERS = [
	drawSpiralGalaxy,
	drawCometTrail,
	drawEclipseCorona,
	drawMeteorShower,
	drawOrbitSatellites,
	drawAuroraRibbons,
	drawCrescentHalo,
	drawNebulaVeil,
	drawStarMap,
	drawLunarTide
];
//#endregion
//#region src/components/visualizer/sonnet/sonnetShotMgMarine.ts
var SONNET_MARINE_GEO_VARIANTS = [
	"wave-scrolls",
	"nautilus",
	"coral-branch",
	"lighthouse-beam",
	"compass-rose",
	"sail-regatta",
	"bubble-rise",
	"tide-pools",
	"seaweed-sway",
	"deep-current"
];
var TAU$3 = Math.PI * 2;
var drawWaveScrolls = ({ target, radius, width, height, seed, primary, secondary }) => {
	const bleed = resolveSonnetShotMgBleed(width, height, radius);
	for (let row = 0; row < 4; row += 1) {
		const y = -radius * .3 + row * radius * .22;
		const crestR = radius * .1;
		const step = crestR * 2.1;
		const count = Math.ceil(bleed.x * 2 / step);
		for (let i = 0; i < count; i += 1) {
			const x = -bleed.x + i * step + row % 2 * crestR;
			target.arc(x, y, crestR, Math.PI, TAU$3).stroke({
				color: (i + row) % 3 === 0 ? secondary : primary,
				width: row === 1 ? 2 : 1,
				alpha: .42 - row * .06
			});
		}
	}
	for (let i = 0; i < 6; i += 1) target.circle((visualizerHash01(seed, i, 263) - .5) * bleed.x * 1.4, -radius * .55 + visualizerHash01(seed, i, 269) * radius * .25, 1.6).fill({
		color: secondary,
		alpha: .4
	});
};
var drawNautilus = ({ target, radius, seed, primary, secondary }) => {
	const turns = 2.6;
	const steps = 90;
	const startAngle = visualizerHash01(seed, 0, 271) * TAU$3;
	target.moveTo(Math.cos(startAngle) * radius * .04, Math.sin(startAngle) * radius * .04);
	for (let i = 1; i <= steps; i += 1) {
		const t = i / steps;
		const angle = startAngle + t * turns * TAU$3;
		const r = radius * (.04 + t * .5);
		target.lineTo(Math.cos(angle) * r, Math.sin(angle) * r * .94);
	}
	target.stroke({
		color: primary,
		width: 2.5,
		alpha: .65
	});
	for (let i = 1; i <= 8; i += 1) {
		const t = i / 9;
		const angle = startAngle + t * turns * TAU$3;
		const r = radius * (.04 + t * .5);
		target.moveTo(Math.cos(angle) * r * .55, Math.sin(angle) * r * .52).lineTo(Math.cos(angle) * r, Math.sin(angle) * r * .94).stroke({
			color: secondary,
			width: 1,
			alpha: .35
		});
	}
	target.circle(0, 0, radius * .05).stroke({
		color: primary,
		width: 1.5,
		alpha: .5
	});
};
var drawCoralBranch = ({ target, radius, seed, primary, secondary }) => {
	const baseX = (seed % 2 === 0 ? -1 : 1) * radius * .12;
	const fork = (x, y, angle, len, width_, depth, limb) => {
		const ex = x + Math.cos(angle) * len;
		const ey = y + Math.sin(angle) * len;
		target.moveTo(x, y).quadraticCurveTo(x + Math.cos(angle + .3) * len * .5, y + Math.sin(angle + .3) * len * .5, ex, ey).stroke({
			color: depth === 0 ? secondary : primary,
			width: width_,
			alpha: .6 - depth * .12
		});
		target.circle(ex, ey, width_ * .9).fill({
			color: secondary,
			alpha: .5
		});
		if (depth < 2) {
			const spread = .55 + visualizerHash01(seed, limb, 277) * .3;
			fork(ex, ey, angle - spread, len * .62, Math.max(1, width_ - 1), depth + 1, limb * 2 + 1);
			fork(ex, ey, angle + spread * .8, len * .68, Math.max(1, width_ - 1), depth + 1, limb * 2 + 2);
		}
	};
	fork(baseX, radius * .62, -Math.PI / 2, radius * .34, 3, 0, 0);
	for (let i = 0; i < 5; i += 1) target.circle(baseX + (visualizerHash01(seed, i, 281) - .5) * radius * .9, radius * (.3 + visualizerHash01(seed, i, 283) * .3), 1.8).fill({
		color: primary,
		alpha: .35
	});
};
var drawLighthouseBeam = ({ target, radius, seed, primary, secondary }) => {
	const direction = seed % 2 === 0 ? 1 : -1;
	const bx = -radius * .3 * direction;
	const baseY = radius * .42;
	target.moveTo(bx - radius * .09, baseY).lineTo(bx - radius * .05, baseY - radius * .42).lineTo(bx + radius * .05, baseY - radius * .42).lineTo(bx + radius * .09, baseY).stroke({
		color: primary,
		width: 2,
		alpha: .6
	});
	target.rect(bx - radius * .07, baseY - radius * .52, radius * .14, radius * .1).stroke({
		color: primary,
		width: 1.5,
		alpha: .55
	});
	target.circle(bx, baseY - radius * .47, radius * .025).fill({
		color: secondary,
		alpha: .9
	});
	for (let beam = 0; beam < 2; beam += 1) {
		const spread = radius * (.1 + beam * .12);
		target.moveTo(bx, baseY - radius * .47).lineTo(bx + direction * radius * .85, baseY - radius * .47 - spread).stroke({
			color: secondary,
			width: 1.5,
			alpha: .4 - beam * .1
		});
		target.moveTo(bx, baseY - radius * .47).lineTo(bx + direction * radius * .85, baseY - radius * .47 + spread).stroke({
			color: secondary,
			width: 1.5,
			alpha: .4 - beam * .1
		});
	}
	for (let i = 0; i < 5; i += 1) {
		const x = -radius * .6 + i * radius * .3;
		target.arc(x, radius * .56, radius * .1, Math.PI, TAU$3).stroke({
			color: primary,
			width: 1,
			alpha: .35
		});
	}
};
var drawCompassRose = ({ target, radius, seed, primary, secondary }) => {
	const roseR = radius * .42;
	for (let i = 0; i < 8; i += 1) {
		const angle = i / 8 * TAU$3 - Math.PI / 2;
		const long = i % 2 === 0;
		const len = long ? roseR : roseR * .55;
		const halfWidth = long ? .09 : .06;
		const tx = Math.cos(angle) * len;
		const ty = Math.sin(angle) * len;
		const lx = Math.cos(angle + halfWidth) * roseR * .16;
		const ly = Math.sin(angle + halfWidth) * roseR * .16;
		const rx = Math.cos(angle - halfWidth) * roseR * .16;
		const ry = Math.sin(angle - halfWidth) * roseR * .16;
		target.moveTo(lx, ly).lineTo(tx, ty).lineTo(rx, ry).stroke({
			color: long ? primary : secondary,
			width: long ? 2 : 1,
			alpha: long ? .65 : .45
		});
		if (long && i % 4 === 0) target.moveTo(lx, ly).lineTo(tx, ty).lineTo(rx, ry).fill({
			color: primary,
			alpha: .1
		});
	}
	target.circle(0, 0, roseR * .14).stroke({
		color: primary,
		width: 1.5,
		alpha: .6
	});
	target.circle(0, 0, roseR * .05).fill({
		color: secondary,
		alpha: .8
	});
	const arcStart = visualizerHash01(seed, 0, 293) * TAU$3;
	for (let i = 0; i <= 24; i += 1) {
		const angle = arcStart + i / 24 * Math.PI * 1.2;
		const inner = roseR * 1.12;
		const outer = inner + (i % 6 === 0 ? 10 : 5);
		target.moveTo(Math.cos(angle) * inner, Math.sin(angle) * inner).lineTo(Math.cos(angle) * outer, Math.sin(angle) * outer).stroke({
			color: primary,
			width: 1,
			alpha: .4
		});
	}
};
var drawSailRegatta = ({ target, radius, seed, primary, secondary }) => {
	for (let boat = 0; boat < 3; boat += 1) {
		const scale = 1 - boat * .24;
		const bx = (boat - 1) * radius * .44 + (visualizerHash01(seed, boat, 307) - .5) * radius * .08;
		const by = radius * (.28 - boat * .12);
		const mastH = radius * .34 * scale;
		target.moveTo(bx, by).lineTo(bx, by - mastH).stroke({
			color: primary,
			width: 2,
			alpha: .6
		});
		target.moveTo(bx, by - mastH).quadraticCurveTo(bx + radius * .2 * scale, by - mastH * .55, bx, by - mastH * .08).stroke({
			color: boat === 1 ? secondary : primary,
			width: 1.5,
			alpha: .55
		});
		target.moveTo(bx, by - mastH * .92).lineTo(bx - radius * .13 * scale, by - mastH * .1).lineTo(bx, by - mastH * .1).stroke({
			color: primary,
			width: 1,
			alpha: .4
		});
		target.moveTo(bx - radius * .15 * scale, by).quadraticCurveTo(bx, by + radius * .07 * scale, bx + radius * .15 * scale, by).stroke({
			color: primary,
			width: 2,
			alpha: .55
		});
	}
	for (let i = 0; i < 7; i += 1) {
		const x = -radius * .66 + i * radius * .22;
		const y = radius * (.42 + i % 2 * .05);
		target.moveTo(x, y).lineTo(x + radius * .1, y).stroke({
			color: secondary,
			width: 1,
			alpha: .35
		});
	}
};
var drawBubbleRise = ({ target, radius, seed, primary, secondary }) => {
	for (let column = 0; column < 3; column += 1) {
		const x = (column - 1) * radius * .34 + (visualizerHash01(seed, column, 311) - .5) * radius * .12;
		const count = 5 + column;
		for (let i = 0; i < count; i += 1) {
			const t = i / count;
			const y = radius * .55 - t * radius * 1.05;
			const wobble = (visualizerHash01(seed, column * 10 + i, 313) - .5) * radius * .08;
			const r = radius * (.02 + t * .055);
			target.circle(x + wobble, y, r).stroke({
				color: i % 3 === 0 ? secondary : primary,
				width: 1,
				alpha: .35 + t * .35
			});
			if (r > radius * .05) target.arc(x + wobble, y, r * .55, Math.PI * 1.1, Math.PI * 1.6).stroke({
				color: secondary,
				width: 1,
				alpha: .5
			});
		}
	}
};
var drawTidePools = ({ target, radius, seed, primary, secondary }) => {
	for (let pool = 0; pool < 4; pool += 1) {
		const px = (visualizerHash01(seed, pool, 317) - .5) * radius * .7;
		const py = (visualizerHash01(seed, pool, 331) - .2) * radius * .5;
		const pr = radius * (.16 + visualizerHash01(seed, pool, 337) * .12);
		target.moveTo(px + pr, py);
		target.bezierCurveTo(px + pr, py - pr * .7, px + pr * .4, py - pr, px, py - pr * .9);
		target.bezierCurveTo(px - pr * .7, py - pr * .8, px - pr, py - pr * .2, px - pr * .9, py + pr * .3);
		target.bezierCurveTo(px - pr * .6, py + pr * .8, px + pr * .2, py + pr, px + pr * .6, py + pr * .7);
		target.bezierCurveTo(px + pr * .95, py + pr * .5, px + pr, py + pr * .3, px + pr, py);
		target.stroke({
			color: pool % 2 === 0 ? primary : secondary,
			width: 1.5,
			alpha: .45
		});
		for (let pebble = 0; pebble < 3; pebble += 1) target.circle(px + (visualizerHash01(seed, pool * 4 + pebble, 347) - .5) * pr, py + (visualizerHash01(seed, pool * 4 + pebble, 349) - .5) * pr * .7, 1.6 + pebble).fill({
			color: secondary,
			alpha: .45
		});
	}
};
var drawSeaweedSway = ({ target, radius, seed, primary, secondary }) => {
	for (let blade = 0; blade < 6; blade += 1) {
		const x = -radius * .55 + blade * radius * .22 + (visualizerHash01(seed, blade, 353) - .5) * radius * .06;
		const h = radius * (.4 + visualizerHash01(seed, blade, 359) * .3);
		const sway = (blade % 2 === 0 ? 1 : -1) * radius * .12;
		target.moveTo(x, radius * .62).bezierCurveTo(x + sway, radius * .62 - h * .4, x - sway, radius * .62 - h * .7, x + sway * .5, radius * .62 - h).stroke({
			color: blade % 2 === 0 ? primary : secondary,
			width: 2,
			alpha: .5 - blade * .03
		});
		target.circle(x + sway * .5, radius * .62 - h, 2).fill({
			color: secondary,
			alpha: .5
		});
	}
	for (let i = 0; i < 6; i += 1) target.circle((visualizerHash01(seed, i, 367) - .5) * radius * 1.1, -radius * .5 + visualizerHash01(seed, i, 373) * radius * .5, 1.4 + visualizerHash01(seed, i, 379) * 1.6).stroke({
		color: primary,
		width: 1,
		alpha: .35
	});
};
var drawDeepCurrent = ({ target, radius, width, height, seed, primary, secondary }) => {
	const bleed = resolveSonnetShotMgBleed(width, height, radius);
	for (let line = 0; line < 5; line += 1) {
		const y = -radius * .4 + line * radius * .2;
		const lift = (line % 2 === 0 ? 1 : -1) * radius * .06;
		target.moveTo(-bleed.x, y).bezierCurveTo(-radius * .3, y + lift, radius * .3, y - lift, bleed.x, y).stroke({
			color: line === 2 ? secondary : primary,
			width: line === 2 ? 2 : 1,
			alpha: .32 + line % 3 * .07
		});
	}
	for (let i = 0; i < 6; i += 1) {
		const x = (visualizerHash01(seed, i, 383) - .5) * radius * 1.2;
		const y = -radius * .3 + visualizerHash01(seed, i, 389) * radius * .6;
		const s = 5 + visualizerHash01(seed, i, 397) * 4;
		const flip = i % 2 === 0 ? 1 : -1;
		target.moveTo(x - s * flip, y - s * .5).lineTo(x, y).lineTo(x - s * flip, y + s * .5).stroke({
			color: secondary,
			width: 1.5,
			alpha: .55
		});
	}
};
var SONNET_MARINE_DRAWERS = [
	drawWaveScrolls,
	drawNautilus,
	drawCoralBranch,
	drawLighthouseBeam,
	drawCompassRose,
	drawSailRegatta,
	drawBubbleRise,
	drawTidePools,
	drawSeaweedSway,
	drawDeepCurrent
];
//#endregion
//#region src/components/visualizer/sonnet/sonnetShotMgMusic.ts
var SONNET_MUSIC_GEO_VARIANTS = [
	"sound-wave",
	"vinyl-grooves",
	"equalizer-bloom",
	"note-arc",
	"tuning-fork",
	"piano-ribbon",
	"metronome",
	"staff-wave"
];
var TAU$2 = Math.PI * 2;
var drawSoundWave = ({ target, radius, width, height, seed, primary, secondary }) => {
	const bleed = resolveSonnetShotMgBleed(width, height, radius);
	const steps = 72;
	const envelope = (t) => Math.sin(t * Math.PI) * (.4 + .6 * visualizerHash01(seed, Math.round(t * 12), 401));
	for (const mirror of [-1, 1]) {
		target.moveTo(-bleed.x, 0);
		for (let i = 1; i <= steps; i += 1) {
			const t = i / steps;
			const x = -bleed.x + t * bleed.x * 2;
			const y = mirror * Math.sin(t * TAU$2 * 5 + seed * .13) * radius * .22 * envelope(t);
			target.lineTo(x, y);
		}
		target.stroke({
			color: mirror < 0 ? primary : secondary,
			width: mirror < 0 ? 2 : 1,
			alpha: .55
		});
	}
	target.moveTo(-bleed.x, 0).lineTo(bleed.x, 0).stroke({
		color: primary,
		width: 1,
		alpha: .18
	});
};
var drawVinylGrooves = ({ target, radius, seed, primary, secondary }) => {
	for (let groove = 0; groove < 7; groove += 1) {
		const r = radius * (.2 + groove * .08);
		const gapAt = visualizerHash01(seed, groove, 409) * TAU$2;
		target.arc(0, 0, r, gapAt, gapAt + TAU$2 * .86).stroke({
			color: groove % 3 === 0 ? secondary : primary,
			width: groove % 3 === 0 ? 2 : 1,
			alpha: .3 + groove * .05
		});
	}
	target.circle(0, 0, radius * .12).stroke({
		color: primary,
		width: 2,
		alpha: .6
	});
	target.circle(0, 0, radius * .03).fill({
		color: secondary,
		alpha: .8
	});
	const pivotX = radius * .62;
	const pivotY = -radius * .52;
	target.circle(pivotX, pivotY, radius * .035).stroke({
		color: primary,
		width: 2,
		alpha: .6
	});
	target.moveTo(pivotX, pivotY).lineTo(radius * .18, -radius * .1).stroke({
		color: primary,
		width: 3,
		alpha: .5
	});
	target.circle(radius * .18, -radius * .1, 3).fill({
		color: secondary,
		alpha: .8
	});
};
var drawEqualizerBloom = ({ target, radius, seed, primary, secondary }) => {
	const bars = 17;
	for (let i = 0; i < bars; i += 1) {
		const t = i / 16;
		const x = -radius * .66 + t * radius * 1.32;
		const arcY = radius * .5 - Math.sin(t * Math.PI) * radius * .12;
		const h = radius * (.08 + Math.sin(t * Math.PI) * .3 * (.5 + visualizerHash01(seed, i, 419) * .8));
		target.moveTo(x, arcY).lineTo(x, arcY - h).stroke({
			color: i % 4 === 0 ? secondary : primary,
			width: 3,
			alpha: .5 + Math.sin(t * Math.PI) * .25
		});
		target.circle(x, arcY - h - 4, 1.6).fill({
			color: secondary,
			alpha: .55
		});
	}
};
var drawNoteArc = ({ target, radius, seed, primary, secondary }) => {
	const headR = radius * .045;
	const points = [];
	for (let i = 0; i < 5; i += 1) {
		const t = i / 4;
		const x = -radius * .55 + t * radius * 1.1;
		const y = radius * .22 - Math.sin(t * Math.PI * .9) * radius * .34;
		points.push({
			x,
			y
		});
		target.circle(x, y, headR).fill({
			color: i === 2 ? secondary : primary,
			alpha: .8
		});
		target.moveTo(x + headR, y).lineTo(x + headR, y - radius * .16).stroke({
			color: i === 2 ? secondary : primary,
			width: 2,
			alpha: .65
		});
	}
	target.moveTo(points[0].x + headR, points[0].y - radius * .16);
	for (let i = 1; i < points.length; i += 1) target.lineTo(points[i].x + headR, points[i].y - radius * .16);
	target.lineTo(points[4].x + radius * .12, points[4].y - radius * .13);
	target.stroke({
		color: primary,
		width: 3,
		alpha: .5
	});
	target.moveTo(points[0].x + headR, points[0].y - radius * .16).quadraticCurveTo(points[0].x + radius * .1, points[0].y - radius * .1, points[0].x + radius * .06, points[0].y - radius * .02).stroke({
		color: secondary,
		width: 1.5,
		alpha: .5
	});
};
var drawTuningFork = ({ target, radius, seed, primary, secondary }) => {
	const fx = (seed % 2 === 0 ? -1 : 1) * radius * .08;
	const topY = -radius * .4;
	const prongW = radius * .05;
	const prongGap = radius * .1;
	const uY = radius * .02;
	target.moveTo(fx - prongGap / 2 - prongW, topY).lineTo(fx - prongGap / 2 - prongW, uY).stroke({
		color: primary,
		width: 2.5,
		alpha: .65
	});
	target.moveTo(fx + prongGap / 2 + prongW, topY).lineTo(fx + prongGap / 2 + prongW, uY).stroke({
		color: primary,
		width: 2.5,
		alpha: .65
	});
	target.arc(fx, uY, prongGap / 2 + prongW, 0, Math.PI).stroke({
		color: primary,
		width: 2.5,
		alpha: .65
	});
	target.moveTo(fx, uY + prongGap / 2 + prongW).lineTo(fx, radius * .42).stroke({
		color: primary,
		width: 3,
		alpha: .6
	});
	target.circle(fx, radius * .46, radius * .035).stroke({
		color: secondary,
		width: 2,
		alpha: .6
	});
	for (let side = -1; side <= 1; side += 2) for (let ring = 0; ring < 3; ring += 1) {
		const r = radius * (.14 + ring * .1);
		const cx = fx + side * radius * .06;
		const cy = topY + radius * .1;
		target.arc(cx, cy, r, side < 0 ? Math.PI * .6 : -Math.PI * .4, side < 0 ? Math.PI * 1.4 : Math.PI * .4).stroke({
			color: ring === 1 ? secondary : primary,
			width: 1.5,
			alpha: .42 - ring * .1
		});
	}
};
var drawPianoRibbon = ({ target, radius, width, height, seed, primary, secondary }) => {
	const bleed = resolveSonnetShotMgBleed(width, height, radius);
	target.moveTo(-bleed.x, radius * .18).bezierCurveTo(-radius * .3, -radius * .05, radius * .3, radius * .3, bleed.x, radius * .05).stroke({
		color: primary,
		width: 1,
		alpha: .25
	});
	const keys = 12;
	for (let i = 0; i < keys; i += 1) {
		const t = i / 11;
		const x = -radius * .6 + t * radius * 1.2;
		const baseY = radius * .18 + Math.sin(t * Math.PI) * -radius * .1 + t * -radius * .06;
		const black = [
			1,
			3,
			6,
			8,
			10
		].includes(i % 12);
		const len = radius * (black ? .14 : .24);
		target.moveTo(x, baseY).lineTo(x, baseY - len).stroke({
			color: black ? secondary : primary,
			width: black ? 4 : 3,
			alpha: black ? .7 : .45
		});
	}
};
var drawMetronome = ({ target, radius, seed, primary, secondary }) => {
	const cx = 0;
	const baseY = radius * .4;
	const topY = -radius * .36;
	target.moveTo(cx - radius * .2, baseY).lineTo(cx - radius * .06, topY).stroke({
		color: primary,
		width: 2,
		alpha: .6
	});
	target.moveTo(cx + radius * .2, baseY).lineTo(cx + radius * .06, topY).stroke({
		color: primary,
		width: 2,
		alpha: .6
	});
	target.moveTo(cx - radius * .06, topY).lineTo(cx + radius * .06, topY).stroke({
		color: primary,
		width: 2,
		alpha: .6
	});
	const tilt = (visualizerHash01(seed, 0, 431) - .5) * .9;
	const pivotY = radius * .16;
	const tipX = cx + Math.sin(tilt) * radius * .5;
	const tipY = pivotY - Math.cos(tilt) * radius * .5;
	target.circle(cx, pivotY, radius * .03).fill({
		color: secondary,
		alpha: .85
	});
	target.moveTo(cx, pivotY).lineTo(tipX, tipY).stroke({
		color: secondary,
		width: 2,
		alpha: .7
	});
	target.rect(tipX - 4, tipY - 4, 8, 8).fill({
		color: secondary,
		alpha: .7
	});
	for (let i = 0; i < 3; i += 1) {
		const r = radius * (.24 + i * .12);
		target.arc(cx, pivotY, r, -Math.PI / 2 - .5 - i * .1, -Math.PI / 2 + .5 + i * .1).stroke({
			color: primary,
			width: 1,
			alpha: .3 - i * .06
		});
	}
};
var drawStaffWave = ({ target, radius, width, height, seed, primary, secondary }) => {
	const bleed = resolveSonnetShotMgBleed(width, height, radius);
	for (let line = 0; line < 5; line += 1) {
		const y0 = -radius * .16 + line * radius * .08;
		const lift = (line % 2 === 0 ? 1 : -1) * radius * .05;
		target.moveTo(-bleed.x, y0).bezierCurveTo(-radius * .3, y0 + lift, radius * .3, y0 - lift, bleed.x, y0).stroke({
			color: primary,
			width: 1,
			alpha: .3 + (line === 2 ? .15 : 0)
		});
	}
	for (let i = 0; i < 4; i += 1) {
		const x = -radius * .45 + i * radius * .3 + (visualizerHash01(seed, i, 439) - .5) * radius * .08;
		const y = -radius * .16 + Math.floor(visualizerHash01(seed, i, 443) * 5) * radius * .08;
		target.circle(x, y, radius * .032).fill({
			color: i % 2 === 0 ? secondary : primary,
			alpha: .85
		});
		target.moveTo(x + radius * .032, y).lineTo(x + radius * .032, y - radius * .14).stroke({
			color: i % 2 === 0 ? secondary : primary,
			width: 1.5,
			alpha: .6
		});
	}
};
var SONNET_MUSIC_DRAWERS = [
	drawSoundWave,
	drawVinylGrooves,
	drawEqualizerBloom,
	drawNoteArc,
	drawTuningFork,
	drawPianoRibbon,
	drawMetronome,
	drawStaffWave
];
//#endregion
//#region src/components/visualizer/sonnet/sonnetShotMgCraft.ts
var SONNET_CRAFT_GEO_VARIANTS = [
	"origami-crane",
	"paper-plane-trail",
	"weave-band",
	"knot-loop",
	"stitch-sampler",
	"folded-fan",
	"ribbon-curl",
	"patchwork-trio",
	"dreamcatcher",
	"tassel-drop"
];
var TAU$1 = Math.PI * 2;
var drawOrigamiCrane = ({ target, radius, seed, primary, secondary }) => {
	const direction = seed % 2 === 0 ? 1 : -1;
	const s = radius * .34;
	target.moveTo(0, -s * .3).lineTo(direction * s * .5, 0).lineTo(0, s * .35).lineTo(-direction * s * .5, 0).lineTo(0, -s * .3).stroke({
		color: primary,
		width: 2,
		alpha: .6
	});
	target.moveTo(0, -s * .3).lineTo(-direction * s * .15, -s * .95).lineTo(direction * s * .28, -s * .1).stroke({
		color: primary,
		width: 1.5,
		alpha: .5
	});
	target.moveTo(0, -s * .3).lineTo(-direction * s * .15, -s * .95).lineTo(-direction * s * .42, s * .02).fill({
		color: primary,
		alpha: .07
	});
	target.moveTo(direction * s * .5, 0).lineTo(direction * s * .78, -s * .62).lineTo(direction * s * .98, -s * .5).stroke({
		color: secondary,
		width: 1.5,
		alpha: .6
	});
	target.moveTo(-direction * s * .5, 0).lineTo(-direction * s * .85, -s * .5).stroke({
		color: primary,
		width: 1.5,
		alpha: .5
	});
	target.moveTo(0, -s * .3).lineTo(0, s * .35).stroke({
		color: secondary,
		width: 1,
		alpha: .3
	});
	target.moveTo(-direction * s * .5, 0).lineTo(direction * s * .5, 0).stroke({
		color: secondary,
		width: 1,
		alpha: .3
	});
};
var drawPaperPlaneTrail = ({ target, radius, seed, primary, secondary }) => {
	const direction = seed % 2 === 0 ? 1 : -1;
	const px = radius * .4 * direction;
	const py = -radius * .28;
	const s = radius * .16;
	target.moveTo(px + direction * s, py).lineTo(px - direction * s * .8, py - s * .55).lineTo(px - direction * s * .35, py).lineTo(px + direction * s, py).stroke({
		color: primary,
		width: 2,
		alpha: .65
	});
	target.moveTo(px + direction * s, py).lineTo(px - direction * s * .35, py).lineTo(px - direction * s * .8, py + s * .4).stroke({
		color: secondary,
		width: 1.5,
		alpha: .5
	});
	for (let seg = 0; seg < 3; seg += 1) {
		const start = Math.PI * (.1 + seg * .55);
		target.arc(px - direction * radius * .35, py + radius * .3, radius * (.34 + seg * .06), start, start + Math.PI * .4).stroke({
			color: seg === 1 ? secondary : primary,
			width: 1.5,
			alpha: .45 - seg * .08
		});
	}
};
var drawWeaveBand = ({ target, radius, seed, primary, secondary }) => {
	const bandY = [-radius * .12, radius * .12];
	const strips = 7;
	bandY.forEach((y, row) => {
		for (let i = 0; i < strips; i += 1) {
			const x0 = -radius * .63 + i * radius * .18;
			if ((i + row) % 2 === 0) target.moveTo(x0 + radius * .02, y).lineTo(x0 + radius * .16, y).stroke({
				color: row === 0 ? primary : secondary,
				width: 5,
				alpha: .4
			});
			else {
				target.moveTo(x0 - radius * .05, y).lineTo(x0 + radius * .02, y).stroke({
					color: row === 0 ? primary : secondary,
					width: 5,
					alpha: .4
				});
				target.moveTo(x0 + radius * .16, y).lineTo(x0 + radius * .23, y).stroke({
					color: row === 0 ? primary : secondary,
					width: 5,
					alpha: .4
				});
			}
		}
	});
	for (let i = 0; i < strips; i += 1) {
		const x = -radius * .54 + i * radius * .18;
		const overRow = i % 2;
		const y = bandY[overRow];
		target.moveTo(x, y - radius * .05).lineTo(x, y + radius * .05).stroke({
			color: primary,
			width: 6,
			alpha: .6
		});
		target.moveTo(x, bandY[1 - overRow] - radius * .03).lineTo(x, bandY[1 - overRow] + radius * .03).stroke({
			color: secondary,
			width: 2,
			alpha: .3
		});
	}
};
var drawKnotLoop = ({ target, radius, seed, primary, secondary }) => {
	const s = radius * .34;
	target.moveTo(0, 0);
	target.bezierCurveTo(-s * .9, -s * .9, -s * 1.5, -s * .2, -s * .8, s * .28);
	target.stroke({
		color: primary,
		width: 3,
		alpha: .6
	});
	target.moveTo(-s * .62, s * .34);
	target.bezierCurveTo(-s * .3, s * .44, -s * .12, s * .2, 0, 0);
	target.stroke({
		color: primary,
		width: 3,
		alpha: .6
	});
	target.moveTo(s * .12, -s * .08);
	target.bezierCurveTo(s * .6, -s * .6, s * 1.4, -s * .3, s * .9, s * .2);
	target.stroke({
		color: secondary,
		width: 3,
		alpha: .6
	});
	target.moveTo(s * .72, s * .26);
	target.bezierCurveTo(s * .4, s * .4, s * .05, s * .14, -s * .06, s * .04);
	target.stroke({
		color: secondary,
		width: 3,
		alpha: .6
	});
	target.moveTo(0, 0).bezierCurveTo(-s * .2, s * .5, -s * .4, s * .8, -s * .3, s * 1.1).stroke({
		color: primary,
		width: 2,
		alpha: .4
	});
	target.moveTo(s * .06, -s * .02).bezierCurveTo(s * .3, -s * .5, s * .5, -s * .8, s * .42, -s * 1.05).stroke({
		color: secondary,
		width: 2,
		alpha: .4
	});
};
var drawStitchSampler = ({ target, radius, seed, primary, secondary }) => {
	const stitch = (x, y, size, color, alpha) => {
		target.moveTo(x - size, y - size).lineTo(x + size, y + size).stroke({
			color,
			width: 1.5,
			alpha
		});
		target.moveTo(x + size, y - size).lineTo(x - size, y + size).stroke({
			color,
			width: 1.5,
			alpha
		});
	};
	for (let row = 0; row < 4; row += 1) {
		const y = -radius * .36 + row * radius * .24;
		const count = 7 - Math.abs(row - 1.5);
		for (let i = 0; i < count; i += 1) {
			const x = (i - (count - 1) / 2) * radius * .16 + row % 2 * radius * .08;
			const edgeFade = 1 - Math.abs(i - (count - 1) / 2) / (count / 2 + .5);
			stitch(x, y, 4 + row % 2, (i + row) % 3 === 0 ? secondary : primary, .25 + edgeFade * .4);
		}
	}
};
var drawFoldedFan = ({ target, radius, seed, primary, secondary }) => {
	const pivotY = radius * .42;
	const ribs = 11;
	const spread = Math.PI * .9;
	for (let i = 0; i < ribs; i += 1) {
		const angle = -Math.PI / 2 - spread / 2 + i / 10 * spread;
		const len = radius * (.5 + Math.sin(i / 10 * Math.PI) * .12);
		target.moveTo(0, pivotY).lineTo(Math.cos(angle) * len, pivotY + Math.sin(angle) * len).stroke({
			color: i % 2 === 0 ? primary : secondary,
			width: i === 5 ? 2.5 : 1.5,
			alpha: .5
		});
	}
	target.arc(0, pivotY, radius * .5, -Math.PI / 2 - spread / 2, -Math.PI / 2 + spread / 2).stroke({
		color: primary,
		width: 2,
		alpha: .45
	});
	target.arc(0, pivotY, radius * .58, -Math.PI / 2 - spread / 2 + .06, -Math.PI / 2 + spread / 2 - .06).stroke({
		color: secondary,
		width: 1,
		alpha: .3
	});
	target.circle(0, pivotY, radius * .03).fill({
		color: secondary,
		alpha: .8
	});
};
var drawRibbonCurl = ({ target, radius, seed, primary, secondary }) => {
	const cx = radius * .15 * (seed % 2 === 0 ? 1 : -1);
	const start = visualizerHash01(seed, 0, 449) * TAU$1;
	for (const echo of [0, 1]) {
		const offset = echo * radius * .035;
		target.moveTo(cx + Math.cos(start) * radius * .06, -radius * .1 + Math.sin(start) * radius * .06 + offset);
		const steps = 64;
		for (let i = 1; i <= steps; i += 1) {
			const t = i / steps;
			const angle = start + t * TAU$1 * 2.4;
			const r = radius * (.06 + t * .42);
			target.lineTo(cx + Math.cos(angle) * r, -radius * .1 + Math.sin(angle) * r * .8 + offset);
		}
		target.stroke({
			color: echo === 0 ? primary : secondary,
			width: echo === 0 ? 3 : 1,
			alpha: echo === 0 ? .55 : .3
		});
	}
	const endAngle = start + TAU$1 * 2.4;
	const ex = cx + Math.cos(endAngle) * radius * .48;
	const ey = -radius * .1 + Math.sin(endAngle) * radius * .38;
	target.moveTo(ex, ey).quadraticCurveTo(ex + radius * .1, ey - radius * .12, ex + radius * .16, ey - radius * .04).stroke({
		color: primary,
		width: 2,
		alpha: .5
	});
};
var drawPatchworkTrio = ({ target, radius, seed, primary, secondary }) => {
	[
		{
			x: -radius * .22,
			y: -radius * .05,
			s: radius * .3,
			up: true
		},
		{
			x: radius * .18,
			y: -radius * .12,
			s: radius * .24,
			up: false
		},
		{
			x: radius * .05,
			y: radius * .2,
			s: radius * .2,
			up: true
		}
	].forEach(({ x, y, s, up }, index) => {
		const topY = up ? y - s * .6 : y;
		const baseY = up ? y + s * .4 : y + s;
		target.moveTo(x, topY).lineTo(x + s * .55, baseY).lineTo(x - s * .55, baseY).lineTo(x, topY).stroke({
			color: index === 1 ? secondary : primary,
			width: 2,
			alpha: .55
		});
		for (let stripe = 1; stripe <= 3; stripe += 1) {
			const t = stripe / 4;
			const sy = topY + (baseY - topY) * t;
			const half = s * .55 * (up ? t : 1 - t);
			target.moveTo(x - half, sy).lineTo(x + half, sy).stroke({
				color: index === 1 ? primary : secondary,
				width: 1,
				alpha: .35
			});
		}
	});
};
var drawDreamcatcher = ({ target, radius, seed, primary, secondary }) => {
	const ringR = radius * .32;
	const cy = -radius * .12;
	target.circle(0, cy, ringR).stroke({
		color: primary,
		width: 2,
		alpha: .6
	});
	const hubX = radius * .05;
	const hubY = cy - radius * .03;
	for (let i = 0; i < 8; i += 1) {
		const angle = i / 8 * TAU$1 + .2;
		const rimX = Math.cos(angle) * ringR * .92;
		const rimY = cy + Math.sin(angle) * ringR * .92;
		target.moveTo(rimX, rimY).lineTo(hubX, hubY).stroke({
			color: i % 2 === 0 ? primary : secondary,
			width: 1,
			alpha: .4
		});
	}
	target.circle(hubX, hubY, radius * .035).stroke({
		color: secondary,
		width: 1.5,
		alpha: .6
	});
	for (let i = -1; i <= 1; i += 1) {
		const sx = i * ringR * .55;
		const topY = cy + Math.sqrt(Math.max(0, ringR * ringR - sx * sx));
		const len = radius * (.22 + (1 - Math.abs(i)) * .12 + visualizerHash01(seed, i + 1, 457) * .06);
		target.moveTo(sx, topY).lineTo(sx, topY + len).stroke({
			color: primary,
			width: 1,
			alpha: .45
		});
		const featherY = topY + len;
		target.moveTo(sx, featherY).lineTo(sx, featherY + radius * .12).stroke({
			color: secondary,
			width: 1.5,
			alpha: .55
		});
		for (let barb = 1; barb <= 3; barb += 1) {
			const by = featherY + barb * radius * .03;
			const bl = radius * .04 * (1 - barb * .18);
			target.moveTo(sx, by).lineTo(sx - bl, by + radius * .02).stroke({
				color: secondary,
				width: 1,
				alpha: .4
			});
			target.moveTo(sx, by).lineTo(sx + bl, by + radius * .02).stroke({
				color: secondary,
				width: 1,
				alpha: .4
			});
		}
	}
};
var drawTasselDrop = ({ target, radius, seed, primary, secondary }) => {
	const barY = -radius * .4;
	target.moveTo(-radius * .3, barY).lineTo(radius * .3, barY).stroke({
		color: primary,
		width: 2,
		alpha: .4
	});
	const threads = 7;
	for (let i = 0; i < threads; i += 1) {
		const x = -radius * .27 + i * radius * .09;
		const len = radius * (.3 + visualizerHash01(seed, i, 461) * .35);
		const sway = (visualizerHash01(seed, i, 463) - .5) * radius * .08;
		target.moveTo(x, barY).quadraticCurveTo(x + sway, barY + len * .6, x + sway * .6, barY + len).stroke({
			color: i % 2 === 0 ? primary : secondary,
			width: 1.5,
			alpha: .45
		});
		target.circle(x + sway * .6, barY + len + 3, 2.5).fill({
			color: i % 3 === 0 ? secondary : primary,
			alpha: .6
		});
	}
};
var SONNET_CRAFT_DRAWERS = [
	drawOrigamiCrane,
	drawPaperPlaneTrail,
	drawWeaveBand,
	drawKnotLoop,
	drawStitchSampler,
	drawFoldedFan,
	drawRibbonCurl,
	drawPatchworkTrio,
	drawDreamcatcher,
	drawTasselDrop
];
//#endregion
//#region src/components/visualizer/sonnet/sonnetShotMgKinetic.ts
var SONNET_KINETIC_GEO_VARIANTS = [
	"pendulum-wave",
	"domino-arc",
	"gear-cluster",
	"circuit-delta",
	"signal-tower",
	"spiral-stair",
	"waterfall-lines",
	"pinwheel",
	"ripple-drop",
	"suspension-bridge",
	"field-lines",
	"prism-beam",
	"echo-arcs",
	"kite-string"
];
var TAU = Math.PI * 2;
var drawPendulumWave = ({ target, radius, seed, primary, secondary }) => {
	const pivotY = -radius * .42;
	const bobs = 9;
	for (let i = 0; i < bobs; i += 1) {
		const x = -radius * .5 + i / 8 * radius;
		const len = radius * (.4 + i * .035);
		const swing = Math.sin(i * .9 + seed * .07) * .35;
		const bx = x + Math.sin(swing) * len;
		const by = pivotY + Math.cos(swing) * len;
		target.moveTo(x, pivotY).lineTo(bx, by).stroke({
			color: primary,
			width: 1,
			alpha: .4
		});
		target.circle(bx, by, 3.5 + i % 3).fill({
			color: i % 2 === 0 ? secondary : primary,
			alpha: .7
		});
	}
	target.moveTo(-radius * .58, pivotY).lineTo(radius * .58, pivotY).stroke({
		color: primary,
		width: 2,
		alpha: .35
	});
};
var drawDominoArc = ({ target, radius, seed, primary, secondary }) => {
	const count = 10;
	const arcR = radius * .55;
	for (let i = 0; i < count; i += 1) {
		const angle = Math.PI * 1.15 + i / 9 * Math.PI * .7;
		const bx = Math.cos(angle) * arcR;
		const by = Math.sin(angle) * arcR + radius * .5;
		const tilt = i / 9 * 1.1 * (seed % 2 === 0 ? 1 : -1);
		const w = radius * .035;
		const h = radius * .14;
		const cos = Math.cos(tilt);
		const sin = Math.sin(tilt);
		const corner = (cx, cy) => [bx + cx * cos - cy * sin, by + cx * sin + cy * cos];
		const [x1, y1] = corner(-w, 0);
		const [x2, y2] = corner(w, 0);
		const [x3, y3] = corner(w, -h * 2);
		const [x4, y4] = corner(-w, -h * 2);
		target.moveTo(x1, y1).lineTo(x2, y2).lineTo(x3, y3).lineTo(x4, y4).lineTo(x1, y1).stroke({
			color: i % 3 === 0 ? secondary : primary,
			width: 1.5,
			alpha: .55
		});
	}
};
var drawGearCluster = ({ target, radius, seed, primary, secondary }) => {
	[
		{
			x: 0,
			y: 0,
			r: radius * .26,
			teeth: 10
		},
		{
			x: radius * .42,
			y: -radius * .2,
			r: radius * .16,
			teeth: 8
		},
		{
			x: -radius * .4,
			y: radius * .22,
			r: radius * .13,
			teeth: 7
		}
	].forEach((gear, gi) => {
		const color = gi === 1 ? secondary : primary;
		target.circle(gear.x, gear.y, gear.r).stroke({
			color,
			width: 2,
			alpha: .55
		});
		target.circle(gear.x, gear.y, gear.r * .3).stroke({
			color,
			width: 1.5,
			alpha: .45
		});
		const offset = visualizerHash01(seed, gi, 467) * TAU;
		for (let t = 0; t < gear.teeth; t += 1) {
			const angle = offset + t / gear.teeth * TAU;
			target.moveTo(gear.x + Math.cos(angle) * gear.r, gear.y + Math.sin(angle) * gear.r).lineTo(gear.x + Math.cos(angle) * gear.r * 1.18, gear.y + Math.sin(angle) * gear.r * 1.18).stroke({
				color,
				width: 3,
				alpha: .5
			});
		}
	});
};
var drawCircuitDelta = ({ target, radius, width, height, seed, primary, secondary }) => {
	const bleed = resolveSonnetShotMgBleed(width, height, radius);
	const lanes = 4;
	for (let lane = 0; lane < lanes; lane += 1) {
		const y = -radius * .36 + lane * radius * .24;
		const bendX = -radius * .3 + visualizerHash01(seed, lane, 479) * radius * .6;
		const drop = (lane % 2 === 0 ? 1 : -1) * radius * .08;
		target.moveTo(-bleed.x, y).lineTo(bendX - Math.abs(drop), y).lineTo(bendX, y + drop).lineTo(bleed.x, y + drop).stroke({
			color: lane === 1 ? secondary : primary,
			width: 1.5,
			alpha: .45
		});
		target.circle(bendX, y + drop, 3).fill({
			color: secondary,
			alpha: .7
		});
		target.circle(-bleed.x * .55, y, 2.5).stroke({
			color: primary,
			width: 1,
			alpha: .5
		});
	}
};
var drawSignalTower = ({ target, radius, seed, primary, secondary }) => {
	const baseY = radius * .45;
	const topY = -radius * .3;
	target.moveTo(-radius * .12, baseY).lineTo(0, topY).lineTo(radius * .12, baseY).stroke({
		color: primary,
		width: 2,
		alpha: .6
	});
	for (let brace = 1; brace <= 3; brace += 1) {
		const y = baseY - (baseY - topY) * (brace / 4);
		const half = radius * .12 * (1 - brace / 4.5);
		target.moveTo(-half, y).lineTo(half, y - radius * .06).stroke({
			color: primary,
			width: 1,
			alpha: .4
		});
	}
	target.circle(0, topY, radius * .03).fill({
		color: secondary,
		alpha: .9
	});
	for (let side = -1; side <= 1; side += 2) for (let ring = 0; ring < 3; ring += 1) {
		const r = radius * (.12 + ring * .13);
		target.arc(0, topY, r, side < 0 ? Math.PI * .75 : -Math.PI * .25, side < 0 ? Math.PI * 1.25 : Math.PI * .25).stroke({
			color: ring === 1 ? secondary : primary,
			width: 1.5,
			alpha: .45 - ring * .1
		});
	}
};
var drawSpiralStair = ({ target, radius, seed, primary, secondary }) => {
	const steps = 12;
	const startAngle = visualizerHash01(seed, 0, 487) * TAU;
	for (let i = 0; i < steps; i += 1) {
		const angle = startAngle + i * .42;
		const r = radius * (.14 + i * .04);
		const x = Math.cos(angle) * r;
		const y = radius * .4 - i * radius * .055;
		const tread = radius * .09;
		target.moveTo(x, y).lineTo(x + Math.cos(angle) * tread, y + Math.sin(angle) * tread * .4).stroke({
			color: i % 3 === 0 ? secondary : primary,
			width: 2,
			alpha: .55
		});
		target.moveTo(x + Math.cos(angle) * tread, y + Math.sin(angle) * tread * .4).lineTo(x + Math.cos(angle) * tread, y + Math.sin(angle) * tread * .4 - radius * .055).stroke({
			color: primary,
			width: 1,
			alpha: .35
		});
	}
	target.moveTo(0, radius * .45).lineTo(0, -radius * .35).stroke({
		color: primary,
		width: 2,
		alpha: .3
	});
};
var drawWaterfallLines = ({ target, radius, seed, primary, secondary }) => {
	const streams = 9;
	for (let i = 0; i < streams; i += 1) {
		const x = -radius * .5 + i / 8 * radius + (visualizerHash01(seed, i, 491) - .5) * radius * .05;
		const topY = -radius * .6 + visualizerHash01(seed, i, 499) * radius * .15;
		const len = radius * (.55 + visualizerHash01(seed, i, 503) * .35);
		target.moveTo(x, topY).lineTo(x, topY + len).stroke({
			color: i % 3 === 0 ? secondary : primary,
			width: i % 3 === 0 ? 2 : 1,
			alpha: .4 + i % 3 * .08
		});
	}
	for (let i = 0; i < 5; i += 1) {
		const x = -radius * .4 + i * radius * .2;
		target.arc(x, radius * .5, radius * .07, Math.PI, TAU).stroke({
			color: secondary,
			width: 1,
			alpha: .4
		});
	}
};
var drawPinwheel = ({ target, radius, seed, primary, secondary }) => {
	const hubR = radius * .05;
	for (let blade = 0; blade < 4; blade += 1) {
		const angle = blade / 4 * TAU + visualizerHash01(seed, 0, 509) * .5;
		const tipR = radius * .5;
		const tx = Math.cos(angle) * tipR;
		const ty = Math.sin(angle) * tipR;
		const edgeAngle = angle + .7;
		target.moveTo(Math.cos(angle) * hubR, Math.sin(angle) * hubR).quadraticCurveTo(Math.cos(edgeAngle) * tipR * .55, Math.sin(edgeAngle) * tipR * .55, tx, ty).stroke({
			color: blade % 2 === 0 ? primary : secondary,
			width: 2,
			alpha: .55
		});
		target.moveTo(tx, ty).lineTo(Math.cos(angle + .45) * tipR * .62, Math.sin(angle + .45) * tipR * .62).stroke({
			color: blade % 2 === 0 ? primary : secondary,
			width: 1.5,
			alpha: .4
		});
	}
	target.circle(0, 0, hubR).fill({
		color: secondary,
		alpha: .8
	});
	target.circle(0, 0, radius * .56).stroke({
		color: primary,
		width: 1,
		alpha: .15
	});
};
var drawRippleDrop = ({ target, radius, seed, primary, secondary }) => {
	const dx = (visualizerHash01(seed, 0, 521) - .5) * radius * .2;
	target.moveTo(dx, -radius * .52);
	target.bezierCurveTo(dx + radius * .07, -radius * .36, dx + radius * .06, -radius * .3, dx, -radius * .27);
	target.bezierCurveTo(dx - radius * .06, -radius * .3, dx - radius * .07, -radius * .36, dx, -radius * .52);
	target.stroke({
		color: secondary,
		width: 2,
		alpha: .65
	});
	for (let ring = 0; ring < 4; ring += 1) {
		const r = radius * (.14 + ring * .13);
		const y = radius * .25;
		const gapAt = visualizerHash01(seed, ring, 523) * TAU;
		target.arc(dx, y, r, gapAt, gapAt + TAU * .72).stroke({
			color: ring % 2 === 0 ? primary : secondary,
			width: ring === 0 ? 2 : 1,
			alpha: .5 - ring * .09
		});
	}
	target.moveTo(dx - radius * .05, radius * .2).lineTo(dx - radius * .02, radius * .12).stroke({
		color: primary,
		width: 1.5,
		alpha: .5
	});
	target.moveTo(dx + radius * .05, radius * .2).lineTo(dx + radius * .02, radius * .12).stroke({
		color: primary,
		width: 1.5,
		alpha: .5
	});
};
var drawSuspensionBridge = ({ target, radius, width, height, seed, primary, secondary }) => {
	const bleed = resolveSonnetShotMgBleed(width, height, radius);
	const deckY = radius * .3;
	const towerX = radius * .34;
	const towerTop = -radius * .28;
	target.moveTo(-bleed.x, deckY).lineTo(bleed.x, deckY).stroke({
		color: primary,
		width: 2,
		alpha: .5
	});
	for (const side of [-1, 1]) {
		const x = side * towerX;
		target.moveTo(x - radius * .03, deckY).lineTo(x - radius * .03, towerTop).stroke({
			color: primary,
			width: 2,
			alpha: .55
		});
		target.moveTo(x + radius * .03, deckY).lineTo(x + radius * .03, towerTop).stroke({
			color: primary,
			width: 2,
			alpha: .55
		});
		target.moveTo(x - radius * .04, towerTop + radius * .08).lineTo(x + radius * .04, towerTop + radius * .08).stroke({
			color: secondary,
			width: 1.5,
			alpha: .45
		});
	}
	target.moveTo(-bleed.x, deckY - radius * .1).quadraticCurveTo(-towerX, towerTop - radius * .06, -towerX, towerTop).stroke({
		color: secondary,
		width: 1.5,
		alpha: .5
	});
	target.moveTo(-towerX, towerTop).quadraticCurveTo(0, deckY - radius * .04, towerX, towerTop).stroke({
		color: secondary,
		width: 1.5,
		alpha: .5
	});
	target.moveTo(towerX, towerTop).quadraticCurveTo(bleed.x, deckY - radius * .1, bleed.x, deckY - radius * .06).stroke({
		color: secondary,
		width: 1.5,
		alpha: .5
	});
	for (let i = 1; i < 7; i += 1) {
		const t = i / 7;
		const x = -towerX + t * towerX * 2;
		const cableY = (1 - t) * (1 - t) * towerTop + 2 * (1 - t) * t * (deckY - radius * .04) + t * t * towerTop;
		target.moveTo(x, cableY).lineTo(x, deckY).stroke({
			color: primary,
			width: 1,
			alpha: .35
		});
	}
};
var drawFieldLines = ({ target, radius, seed, primary, secondary }) => {
	const poleGap = radius * .2;
	for (let loop = 0; loop < 4; loop += 1) {
		const bulge = radius * (.2 + loop * .16);
		for (const mirror of [-1, 1]) {
			target.moveTo(0, -poleGap);
			target.bezierCurveTo(mirror * bulge, -poleGap - radius * .1, mirror * bulge, poleGap + radius * .1, 0, poleGap);
			target.stroke({
				color: loop % 2 === 0 ? primary : secondary,
				width: loop === 0 ? 2 : 1,
				alpha: .5 - loop * .08
			});
		}
	}
	target.circle(0, -poleGap, radius * .04).fill({
		color: secondary,
		alpha: .85
	});
	target.circle(0, poleGap, radius * .04).fill({
		color: primary,
		alpha: .85
	});
	target.moveTo(-radius * .1, -poleGap).lineTo(radius * .1, -poleGap).stroke({
		color: secondary,
		width: 1.5,
		alpha: .5
	});
	target.moveTo(-radius * .1, poleGap).lineTo(radius * .1, poleGap).stroke({
		color: primary,
		width: 1.5,
		alpha: .5
	});
};
var drawPrismBeam = ({ target, radius, width, height, seed, primary, secondary }) => {
	const bleed = resolveSonnetShotMgBleed(width, height, radius);
	const s = radius * .24;
	const topY = -s * .7;
	const baseY = s * .55;
	target.moveTo(0, topY).lineTo(s * .8, baseY).lineTo(-s * .8, baseY).lineTo(0, topY).stroke({
		color: primary,
		width: 2,
		alpha: .6
	});
	target.moveTo(0, topY).lineTo(s * .8, baseY).lineTo(-s * .8, baseY).lineTo(0, topY).fill({
		color: primary,
		alpha: .06
	});
	const entryX = -s * .35;
	const entryY = s * .05;
	target.moveTo(-bleed.x, entryY + radius * .12).lineTo(entryX, entryY).stroke({
		color: secondary,
		width: 2.5,
		alpha: .6
	});
	for (let ray = 0; ray < 4; ray += 1) {
		const exitY = -radius * .1 + ray * radius * .09;
		target.moveTo(s * .4, entryY - radius * .05).lineTo(bleed.x, exitY).stroke({
			color: ray === 1 ? secondary : primary,
			width: 1.5,
			alpha: .45 - ray * .05
		});
	}
};
var drawEchoArcs = ({ target, radius, seed, primary, secondary }) => {
	for (let hop = 0; hop < 5; hop += 1) {
		const side = hop % 2 === 0 ? -1 : 1;
		const cx = side * radius * .52;
		const cy = -radius * .35 + hop * radius * .18;
		const r = radius * (.14 + hop * .045);
		target.arc(cx, cy, r, side < 0 ? -Math.PI / 2 : Math.PI / 2, side < 0 ? Math.PI / 2 : Math.PI * 1.5).stroke({
			color: hop % 2 === 0 ? primary : secondary,
			width: 2 - hop * .2,
			alpha: .55 - hop * .07
		});
		target.circle(cx + (side < 0 ? r : -r) * .4, cy + r * .6, 1.8).fill({
			color: secondary,
			alpha: .5
		});
	}
};
var drawKiteString = ({ target, radius, seed, primary, secondary }) => {
	const kx = radius * .22 * (seed % 2 === 0 ? 1 : -1);
	const ky = -radius * .3;
	const kw = radius * .16;
	const kh = radius * .22;
	target.moveTo(kx, ky - kh).lineTo(kx + kw, ky).lineTo(kx, ky + kh).lineTo(kx - kw, ky).lineTo(kx, ky - kh).stroke({
		color: primary,
		width: 2,
		alpha: .6
	});
	target.moveTo(kx, ky - kh).lineTo(kx, ky + kh).stroke({
		color: secondary,
		width: 1,
		alpha: .4
	});
	target.moveTo(kx - kw, ky).lineTo(kx + kw, ky).stroke({
		color: secondary,
		width: 1,
		alpha: .4
	});
	target.moveTo(kx, ky - kh).lineTo(kx + kw, ky).lineTo(kx, ky + kh).lineTo(kx - kw, ky).lineTo(kx, ky - kh).fill({
		color: primary,
		alpha: .06
	});
	const bows = [];
	target.moveTo(kx, ky + kh);
	const stringSteps = 24;
	for (let i = 1; i <= stringSteps; i += 1) {
		const t = i / stringSteps;
		const x = kx - t * radius * .5 + Math.sin(t * Math.PI * 2.2) * radius * .08;
		const y = ky + kh + t * radius * .6;
		target.lineTo(x, y);
		if (i === 7 || i === 13 || i === 19) bows.push({
			x,
			y
		});
	}
	target.stroke({
		color: primary,
		width: 1.5,
		alpha: .5
	});
	bows.forEach(({ x, y }) => {
		const bowS = radius * .035;
		target.moveTo(x, y).lineTo(x - bowS, y - bowS).lineTo(x, y - bowS * .3).lineTo(x + bowS, y - bowS).lineTo(x, y).stroke({
			color: secondary,
			width: 1,
			alpha: .55
		});
	});
};
var SONNET_KINETIC_DRAWERS = [
	drawPendulumWave,
	drawDominoArc,
	drawGearCluster,
	drawCircuitDelta,
	drawSignalTower,
	drawSpiralStair,
	drawWaterfallLines,
	drawPinwheel,
	drawRippleDrop,
	drawSuspensionBridge,
	drawFieldLines,
	drawPrismBeam,
	drawEchoArcs,
	drawKiteString
];
var SONNET_EXTENDED_GEO_VARIANTS = [
	...SONNET_CELESTIAL_GEO_VARIANTS,
	...SONNET_MARINE_GEO_VARIANTS,
	...SONNET_MUSIC_GEO_VARIANTS,
	...SONNET_CRAFT_GEO_VARIANTS,
	...SONNET_KINETIC_GEO_VARIANTS
];
var EXTENDED_DRAWERS = [
	...SONNET_CELESTIAL_DRAWERS,
	...SONNET_MARINE_DRAWERS,
	...SONNET_MUSIC_DRAWERS,
	...SONNET_CRAFT_DRAWERS,
	...SONNET_KINETIC_DRAWERS
];
var drawExtendedSonnetShotMg = (options) => {
	const drawer = EXTENDED_DRAWERS[options.variant - 48];
	if (!drawer) return false;
	drawer(options);
	return true;
};
//#endregion
//#region src/components/visualizer/sonnet/sonnetAdditionalShotMg.ts
var drawContourAtlas = ({ target, radius, seed, primary, secondary }) => {
	const steps = 48;
	for (let ring = 0; ring < 8; ring += 1) {
		const baseRadius = radius * (.16 + ring * .075);
		for (let step = 0; step <= steps; step += 1) {
			const angle = step / steps * Math.PI * 2;
			const ripple = Math.sin(angle * 3 + seed * .07 + ring) * radius * .018 + Math.cos(angle * 5 - seed * .03 + ring * .7) * radius * .012;
			const x = Math.cos(angle) * (baseRadius + ripple) + Math.sin(ring * 1.7) * radius * .055;
			const y = Math.sin(angle) * (baseRadius + ripple) * .72 + Math.cos(ring * 1.3) * radius * .035;
			if (step === 0) target.moveTo(x, y);
			else target.lineTo(x, y);
		}
		target.stroke({
			color: ring % 3 === 0 ? secondary : primary,
			width: ring % 3 === 0 ? 2 : 1,
			alpha: .2 + ring * .045
		});
	}
	target.moveTo(-radius * .78, radius * .52).lineTo(-radius * .58, radius * .52).lineTo(-radius * .58, radius * .46).lineTo(-radius * .38, radius * .46).stroke({
		color: primary,
		width: 3,
		alpha: .64
	});
};
var drawRadialWave = ({ target, radius, seed, primary, secondary }) => {
	const bars = 64;
	for (let index = 0; index < bars; index += 1) {
		const angle = index / bars * Math.PI * 2;
		const signal = .5 + .5 * Math.sin(index * 1.83 + seed * .11);
		const inner = radius * (.29 + signal * .035);
		const outer = radius * (.43 + signal * .21);
		target.moveTo(Math.cos(angle) * inner, Math.sin(angle) * inner).lineTo(Math.cos(angle) * outer, Math.sin(angle) * outer).stroke({
			color: index % 8 === 0 ? secondary : primary,
			width: index % 8 === 0 ? 3 : 1,
			alpha: index % 2 === 0 ? .58 : .32
		});
	}
	target.circle(0, 0, radius * .24).stroke({
		color: primary,
		width: 5,
		alpha: .7
	});
	target.circle(0, 0, radius * .68).stroke({
		color: secondary,
		width: 1,
		alpha: .18
	});
	target.circle(0, 0, radius * .72).stroke({
		color: primary,
		width: 2,
		alpha: .12
	});
};
var drawTransitBlueprint = ({ target, radius, width, height, seed, primary, secondary }) => {
	const direction = seed % 2 === 0 ? 1 : -1;
	const bleed = resolveSonnetShotMgBleed(width, height, radius);
	[
		[
			[-.72, -.38],
			[-.38, -.38],
			[-.38, .08],
			[.08, .08],
			[.08, .52],
			[.68, .52]
		],
		[
			[-.62, .58],
			[-.62, .24],
			[-.14, .24],
			[-.14, -.52],
			[.5, -.52],
			[.5, -.2],
			[.74, -.2]
		],
		[
			[-.78, -.06],
			[-.5, -.06],
			[-.5, -.62],
			[.24, -.62],
			[.24, .3],
			[.72, .3]
		]
	].forEach((route, routeIndex) => {
		const first = route[0];
		const last = route[route.length - 1];
		target.moveTo(-bleed.x * direction, first[1] * radius);
		route.forEach(([x, y]) => {
			const px = x * radius * direction;
			const py = y * radius;
			target.lineTo(px, py);
		});
		target.lineTo(bleed.x * direction, last[1] * radius);
		target.stroke({
			color: routeIndex === 1 ? secondary : primary,
			width: routeIndex === 0 ? 5 : 2,
			alpha: .34 + routeIndex * .12
		});
		route.forEach(([x, y], pointIndex) => {
			if (pointIndex === 0 || pointIndex === route.length - 1 || (pointIndex + routeIndex) % 2 === 0) {
				const px = x * radius * direction;
				const py = y * radius;
				target.circle(px, py, pointIndex === 0 ? 10 : 6).fill({
					color: pointIndex % 2 === 0 ? primary : secondary,
					alpha: .72
				});
				target.circle(px, py, pointIndex === 0 ? 16 : 11).stroke({
					color: primary,
					width: 1,
					alpha: .36
				});
			}
		});
	});
};
var drawChronograph = ({ target, radius, seed, primary, secondary }) => {
	[
		.2,
		.38,
		.62
	].forEach((scale, index) => {
		target.circle(0, 0, radius * scale).stroke({
			color: index === 1 ? secondary : primary,
			width: index === 2 ? 4 : 2,
			alpha: .3 + index * .13
		});
	});
	for (let tick = 0; tick < 48; tick += 1) {
		const angle = tick / 48 * Math.PI * 2;
		const outer = radius * .72;
		const inner = outer - radius * (tick % 4 === 0 ? .11 : .045);
		target.moveTo(Math.cos(angle) * inner, Math.sin(angle) * inner).lineTo(Math.cos(angle) * outer, Math.sin(angle) * outer).stroke({
			color: tick % 4 === 0 ? secondary : primary,
			width: tick % 4 === 0 ? 3 : 1,
			alpha: .5
		});
	}
	const handAngle = seed % 60 / 60 * Math.PI * 2 - Math.PI / 2;
	const secondAngle = seed * 7 % 60 / 60 * Math.PI * 2 - Math.PI / 2;
	target.moveTo(-Math.cos(handAngle) * radius * .12, -Math.sin(handAngle) * radius * .12).lineTo(Math.cos(handAngle) * radius * .55, Math.sin(handAngle) * radius * .55).stroke({
		color: primary,
		width: 6,
		alpha: .74
	});
	target.moveTo(0, 0).lineTo(Math.cos(secondAngle) * radius * .65, Math.sin(secondAngle) * radius * .65).stroke({
		color: secondary,
		width: 2,
		alpha: .72
	});
	target.circle(0, 0, radius * .055).fill({
		color: primary,
		alpha: .85
	});
};
var drawFoldedRibbons = ({ target, radius, width, height, seed, primary, secondary }) => {
	const direction = seed % 2 === 0 ? 1 : -1;
	const bleed = resolveSonnetShotMgBleed(width, height, radius);
	for (let band = 0; band < 5; band += 1) {
		const y = (-.5 + band * .25) * radius;
		const offset = (band % 2 === 0 ? 1 : -1) * direction;
		target.moveTo(-bleed.x, y).bezierCurveTo(-radius * .38, y - radius * .28 * offset, radius * .18, y + radius * .28 * offset, bleed.x, y).stroke({
			color: band % 2 === 0 ? primary : secondary,
			width: band === 2 ? 12 : 5,
			alpha: .24 + band * .08
		});
		target.moveTo(-bleed.x, y + radius * .055).bezierCurveTo(-radius * .38, y - radius * .28 * offset + radius * .055, radius * .18, y + radius * .28 * offset + radius * .055, bleed.x, y + radius * .055).stroke({
			color: primary,
			width: 1,
			alpha: .3
		});
	}
	target.moveTo(-radius * .34, -bleed.y).lineTo(-radius * .34, -radius * .18).stroke({
		color: primary,
		width: 2,
		alpha: .18
	});
	target.moveTo(radius * .34, radius * .18).lineTo(radius * .34, bleed.y).stroke({
		color: primary,
		width: 2,
		alpha: .18
	});
};
var drawHalftonePoster = ({ target, radius, width, height, seed, primary, secondary }) => {
	const spacing = radius * .17;
	const bleed = resolveSonnetShotMgBleed(width, height, radius);
	const columns = Math.ceil(bleed.x * 2 / spacing) + 2;
	const rows = Math.ceil(bleed.y * 2 / spacing) + 2;
	for (let row = 0; row < rows; row += 1) for (let column = 0; column < columns; column += 1) {
		const x = (column - (columns - 1) / 2) * spacing;
		const y = (row - (rows - 1) / 2) * spacing;
		const distance = Math.hypot(x, y) / radius;
		const pulse = .5 + .5 * Math.sin(column * .9 + row * 1.4 + seed * .08);
		const dotRadius = radius * (.009 + Math.max(0, .72 - distance) * .034 + pulse * .012);
		target.circle(x, y, dotRadius).fill({
			color: (row + column) % 5 === 0 ? secondary : primary,
			alpha: .24 + pulse * .5
		});
	}
	target.moveTo(-bleed.x, -bleed.y * .72).lineTo(bleed.x, -bleed.y * .72).stroke({
		color: secondary,
		width: 2,
		alpha: .28
	});
	target.moveTo(-bleed.x * .58, -bleed.y).lineTo(-bleed.x * .58, bleed.y).stroke({
		color: primary,
		width: 1,
		alpha: .2
	});
};
var drawAdditionalSonnetShotMg = (options) => {
	switch (options.variant) {
		case 18:
			drawContourAtlas(options);
			return true;
		case 19:
			drawRadialWave(options);
			return true;
		case 20:
			drawTransitBlueprint(options);
			return true;
		case 21:
			drawChronograph(options);
			return true;
		case 22:
			drawFoldedRibbons(options);
			return true;
		case 23:
			drawHalftonePoster(options);
			return true;
		default: return drawThemedSonnetShotMg(options) || drawOpenSonnetShotMg(options) || drawExtendedSonnetShotMg(options);
	}
};
//#endregion
//#region src/components/visualizer/sonnet/sonnetAnimatedGraphics.ts
var opensOwnPath = (cmd) => {
	if (cmd.type === "fill") return true;
	if (cmd.length <= 0) return false;
	return cmd.path.find((p) => p.type !== "rect_hint")?.type === "moveTo";
};
var AnimatedGraphics = class {
	constructor(pixi) {
		this.commands = [];
		this.currentPath = [];
		this.currentLength = 0;
		this.lastX = 0;
		this.lastY = 0;
		this.staggerScheduled = false;
		this.drawnProgress = NaN;
		this.drawnCommandCount = -1;
		this.display = new pixi.Graphics();
	}
	get rotation() {
		return this.display.rotation;
	}
	set rotation(v) {
		this.display.rotation = v;
	}
	get mask() {
		return this.display.mask;
	}
	set mask(v) {
		this.display.mask = v;
	}
	moveTo(x, y) {
		this.currentPath.push({
			type: "moveTo",
			x,
			y
		});
		this.lastX = x;
		this.lastY = y;
		return this;
	}
	lineTo(x, y) {
		const len = Math.hypot(x - this.lastX, y - this.lastY);
		this.currentPath.push({
			type: "lineTo",
			x,
			y,
			len,
			lastX: this.lastX,
			lastY: this.lastY
		});
		this.currentLength += len;
		this.lastX = x;
		this.lastY = y;
		return this;
	}
	quadraticCurveTo(cx, cy, tx, ty) {
		const len = Math.hypot(cx - this.lastX, cy - this.lastY) + Math.hypot(tx - cx, ty - cy);
		this.currentPath.push({
			type: "quadraticCurveTo",
			cx,
			cy,
			tx,
			ty,
			len,
			lastX: this.lastX,
			lastY: this.lastY
		});
		this.currentLength += len;
		this.lastX = tx;
		this.lastY = ty;
		return this;
	}
	bezierCurveTo(c1x, c1y, c2x, c2y, tx, ty) {
		const len = Math.hypot(c1x - this.lastX, c1y - this.lastY) + Math.hypot(c2x - c1x, c2y - c1y) + Math.hypot(tx - c2x, ty - c2y);
		this.currentPath.push({
			type: "bezierCurveTo",
			c1x,
			c1y,
			c2x,
			c2y,
			tx,
			ty,
			len,
			lastX: this.lastX,
			lastY: this.lastY
		});
		this.currentLength += len;
		this.lastX = tx;
		this.lastY = ty;
		return this;
	}
	arc(cx, cy, r, start, end, anticlockwise = false) {
		let diff = end - start;
		if (anticlockwise && diff > 0) diff -= Math.PI * 2;
		else if (!anticlockwise && diff < 0) diff += Math.PI * 2;
		const len = Math.abs(diff) * r;
		this.currentPath.push({
			type: "arc",
			cx,
			cy,
			r,
			start,
			end,
			anticlockwise,
			len,
			diff
		});
		this.currentLength += len;
		this.lastX = cx + Math.cos(end) * r;
		this.lastY = cy + Math.sin(end) * r;
		return this;
	}
	circle(x, y, r) {
		const start = Math.random() * Math.PI * 2;
		const anticlockwise = Math.random() > .5;
		const diff = anticlockwise ? -Math.PI * 2 : Math.PI * 2;
		const len = Math.PI * 2 * r;
		const startX = x + Math.cos(start) * r;
		const startY = y + Math.sin(start) * r;
		this.moveTo(startX, startY);
		this.currentPath.push({
			type: "arc",
			cx: x,
			cy: y,
			r,
			start,
			end: start + diff,
			anticlockwise,
			len,
			diff
		});
		this.currentLength += len;
		this.lastX = x + Math.cos(start + diff) * r;
		this.lastY = y + Math.sin(start + diff) * r;
		return this;
	}
	rect(x, y, w, h) {
		this.currentPath.push({
			type: "rect_hint",
			x,
			y,
			w,
			h
		});
		this.moveTo(x, y).lineTo(x + w, y).lineTo(x + w, y + h).lineTo(x, y + h).lineTo(x, y);
		return this;
	}
	stroke(options) {
		if (this.currentPath.length > 0) {
			this.commands.push({
				type: "stroke",
				path: [...this.currentPath],
				length: this.currentLength,
				options
			});
			this.currentPath = [];
			this.currentLength = 0;
		}
		return this;
	}
	fill(options) {
		if (this.currentPath.length > 0) {
			this.commands.push({
				type: "fill",
				path: [...this.currentPath],
				length: this.currentLength,
				options
			});
			this.currentPath = [];
			this.currentLength = 0;
		}
		return this;
	}
	scheduleStagger() {
		const GOLDEN = .6180339887498949;
		let strokeIndex = 0;
		let fillIndex = 0;
		for (const cmd of this.commands) {
			const isStroke = cmd.type === "stroke";
			const index = isStroke ? strokeIndex++ : fillIndex++;
			const slot = index * GOLDEN % 1;
			const jitter = (index * 2654435761 >>> 0) / 4294967296;
			const delay = slot * (isStroke ? .5 : .45);
			const span = isStroke ? .32 + jitter * .26 : .4 + jitter * .25;
			cmd.staggerDelay = delay;
			cmd.staggerSpan = Math.min(span, 1 - delay);
		}
		this.staggerScheduled = true;
	}
	update(rawProgress) {
		const key = Math.min(1, Math.max(0, rawProgress));
		if (key === this.drawnProgress && this.commands.length === this.drawnCommandCount) return;
		this.drawnProgress = key;
		this.drawnCommandCount = this.commands.length;
		this.display.clear();
		if (!this.staggerScheduled) this.scheduleStagger();
		for (let index = 0; index < this.commands.length; index++) {
			const cmd = this.commands[index];
			if (rawProgress <= cmd.staggerDelay && opensOwnPath(cmd) && (index + 1 >= this.commands.length || opensOwnPath(this.commands[index + 1]))) continue;
			if (cmd.type === "fill") {
				this.display.moveTo(0, 0);
				const localRaw = Math.min(1, Math.max(0, (rawProgress - cmd.staggerDelay) / cmd.staggerSpan));
				const localProgress = 1 - Math.pow(1 - localRaw, 3);
				let isRectWipe = false;
				if (cmd.path.length === 6 && cmd.path[0].type === "rect_hint") {
					isRectWipe = true;
					const r = cmd.path[0];
					this.display.rect(r.x, r.y, r.w * localProgress, r.h);
				}
				if (!isRectWipe) for (const p of cmd.path) {
					if (p.type === "rect_hint") continue;
					if (p.type === "moveTo") this.display.moveTo(p.x, p.y);
					else if (p.type === "lineTo") this.display.lineTo(p.x, p.y);
					else if (p.type === "circle") this.display.circle(p.x, p.y, p.r);
					else if (p.type === "arc") this.display.arc(p.cx, p.cy, p.r, p.start, p.end, p.anticlockwise);
					else if (p.type === "quadraticCurveTo") this.display.quadraticCurveTo(p.cx, p.cy, p.tx, p.ty);
					else if (p.type === "bezierCurveTo") this.display.bezierCurveTo(p.c1x, p.c1y, p.c2x, p.c2y, p.tx, p.ty);
				}
				const alphaProgress = 1 - Math.pow(1 - Math.min(1, localRaw * 2), 3);
				const alpha = (cmd.options.alpha ?? 1) * alphaProgress;
				this.display.fill({
					...cmd.options,
					alpha
				});
			} else if (cmd.type === "stroke") {
				if (cmd.length <= 0) continue;
				const localRaw = Math.min(1, Math.max(0, (rawProgress - cmd.staggerDelay) / cmd.staggerSpan));
				const localProgress = 1 - Math.pow(1 - localRaw, 3);
				const targetLen = cmd.length * localProgress;
				let currentLen = 0;
				for (const p of cmd.path) {
					if (p.type === "rect_hint") continue;
					if (p.type === "moveTo") this.display.moveTo(p.x, p.y);
					else {
						if (currentLen >= targetLen) break;
						if (currentLen + p.len <= targetLen) {
							if (p.type === "lineTo") this.display.lineTo(p.x, p.y);
							else if (p.type === "circle") this.display.circle(p.x, p.y, p.r);
							else if (p.type === "arc") this.display.arc(p.cx, p.cy, p.r, p.start, p.end, p.anticlockwise);
							else if (p.type === "quadraticCurveTo") this.display.quadraticCurveTo(p.cx, p.cy, p.tx, p.ty);
							else if (p.type === "bezierCurveTo") this.display.bezierCurveTo(p.c1x, p.c1y, p.c2x, p.c2y, p.tx, p.ty);
							currentLen += p.len;
						} else {
							const ratio = (targetLen - currentLen) / p.len;
							if (p.type === "lineTo") {
								const x = p.lastX + (p.x - p.lastX) * ratio;
								const y = p.lastY + (p.y - p.lastY) * ratio;
								this.display.lineTo(x, y);
							} else if (p.type === "circle") this.display.arc(p.x, p.y, p.r, 0, Math.PI * 2 * ratio);
							else if (p.type === "arc") this.display.arc(p.cx, p.cy, p.r, p.start, p.start + p.diff * ratio, p.anticlockwise);
							else if (p.type === "quadraticCurveTo") {
								const newCpX = p.lastX + ratio * (p.cx - p.lastX);
								const newCpY = p.lastY + ratio * (p.cy - p.lastY);
								const newTx = (1 - ratio) * (1 - ratio) * p.lastX + 2 * (1 - ratio) * ratio * p.cx + ratio * ratio * p.tx;
								const newTy = (1 - ratio) * (1 - ratio) * p.lastY + 2 * (1 - ratio) * ratio * p.cy + ratio * ratio * p.ty;
								this.display.quadraticCurveTo(newCpX, newCpY, newTx, newTy);
							} else if (p.type === "bezierCurveTo") {
								const q0x = p.lastX + ratio * (p.c1x - p.lastX);
								const q0y = p.lastY + ratio * (p.c1y - p.lastY);
								const q1x = p.c1x + ratio * (p.c2x - p.c1x);
								const q1y = p.c1y + ratio * (p.c2y - p.c1y);
								const q2x = p.c2x + ratio * (p.tx - p.c2x);
								const q2y = p.c2y + ratio * (p.ty - p.c2y);
								const r0x = q0x + ratio * (q1x - q0x);
								const r0y = q0y + ratio * (q1y - q0y);
								const r1x = q1x + ratio * (q2x - q1x);
								const r1y = q1y + ratio * (q2y - q1y);
								const bx = r0x + ratio * (r1x - r0x);
								const by = r0y + ratio * (r1y - r0y);
								this.display.bezierCurveTo(q0x, q0y, r0x, r0y, bx, by);
							}
							currentLen = targetLen;
							break;
						}
					}
				}
				this.display.stroke(cmd.options);
			}
		}
	}
};
var SONNET_BACKGROUND_MG_VARIANTS = [
	"classic-cross",
	"corner-brackets",
	"marquee-strips",
	"diagonal-corners",
	"dotted-columns",
	"double-frame",
	"ruler-frame",
	"arc-gauge"
];
var resolveSonnetBackgroundMgVariant = (seed) => mixVisualizerSeed(seed, 2654435769) % 8;
var withFrame = (options) => ({
	...options,
	hw: options.width / 2,
	hh: options.height / 2,
	marginX: options.width * .05,
	marginY: options.height * .05
});
var drawCross = (target, x, y, size, color, alpha = .5) => {
	target.moveTo(x - size, y - size).lineTo(x + size, y + size).stroke({
		color,
		width: 1,
		alpha
	});
	target.moveTo(x + size, y - size).lineTo(x - size, y + size).stroke({
		color,
		width: 1,
		alpha
	});
};
var drawClassicCross = (context) => {
	const { target, hw, hh, marginX, marginY, primary, secondary } = context;
	const size = 4;
	drawCross(target, -hw + marginX, -hh + marginY, size, primary, .4);
	drawCross(target, hw - marginX, -hh + marginY, size, primary, .4);
	drawCross(target, -hw + marginX, hh - marginY, size, primary, .4);
	drawCross(target, hw - marginX, hh - marginY, size, primary, .4);
	for (let i = 0; i < 8; i += 1) drawCross(target, -hw + marginX, -hh + marginY + i * 20 + 30, 3, primary, .3);
	const barY = hh - marginY - 10;
	target.moveTo(-hw + marginX + 20, barY).lineTo(hw - marginX - 20, barY).stroke({
		color: primary,
		width: 1,
		alpha: .3
	});
	drawCross(target, -hw + marginX + 10, barY, 3, primary, .5);
	drawCross(target, -hw + marginX + 30, barY, 3, primary, .5);
	drawCross(target, hw - marginX - 10, barY, 3, primary, .5);
	target.circle(0, barY, 2).fill({
		color: secondary,
		alpha: .8
	});
};
var drawCornerBrackets = (context) => {
	const { target, hw, hh, marginX, marginY, primary, secondary, seed } = context;
	const arm = Math.min(hw, hh) * .08;
	const inset = 6;
	[
		[
			-hw + marginX,
			-hh + marginY,
			1,
			1
		],
		[
			hw - marginX,
			-hh + marginY,
			-1,
			1
		],
		[
			-hw + marginX,
			hh - marginY,
			1,
			-1
		],
		[
			hw - marginX,
			hh - marginY,
			-1,
			-1
		]
	].forEach(([cx, cy, sx, sy], index) => {
		target.moveTo(cx + sx * arm, cy).lineTo(cx, cy).lineTo(cx, cy + sy * arm).stroke({
			color: primary,
			width: 2,
			alpha: .55
		});
		target.moveTo(cx + sx * (arm + inset), cy + sy * inset).lineTo(cx + sx * inset, cy + sy * inset).lineTo(cx + sx * inset, cy + sy * (arm + inset)).stroke({
			color: primary,
			width: 1,
			alpha: .25
		});
		if (index % 2 === 0) target.rect(cx + sx * arm * .4 - 2, cy + sy * arm * .4 - 2, 4, 4).fill({
			color: secondary,
			alpha: .6
		});
	});
	const rulerY = hh - marginY + inset;
	target.moveTo(-hw + marginX + arm + 12, rulerY).lineTo(hw - marginX - arm - 12, rulerY).stroke({
		color: primary,
		width: 1,
		alpha: .3
	});
	const ticks = 24;
	const span = (hw - marginX - arm - 12) * 2;
	for (let i = 0; i <= ticks; i += 1) {
		const x = -hw + marginX + arm + 12 + span * i / ticks;
		const long = i % 6 === 0;
		target.moveTo(x, rulerY).lineTo(x, rulerY - (long ? 8 : 4)).stroke({
			color: long ? secondary : primary,
			width: 1,
			alpha: long ? .55 : .3
		});
	}
	for (let i = 0; i < 5; i += 1) {
		const y = -hh + marginY + arm + 14 + i * ((hh - marginY - arm - 14) * 2) / 5;
		target.circle(-hw + marginX - 4, y, 1.5).fill({
			color: primary,
			alpha: .35
		});
		target.circle(hw - marginX + 4, y + seed % 7, 1.5).fill({
			color: primary,
			alpha: .35
		});
	}
};
var drawMarqueeStrips = (context) => {
	const { target, hw, hh, marginX, marginY, primary, secondary } = context;
	const left = -hw + marginX;
	const right = hw - marginX;
	[-1, 1].forEach((direction) => {
		const y = direction * (hh - marginY);
		target.moveTo(left, y).lineTo(right, y).stroke({
			color: primary,
			width: 2,
			alpha: .45
		});
		target.moveTo(left, y + direction * 6).lineTo(right, y + direction * 6).stroke({
			color: primary,
			width: 1,
			alpha: .2
		});
		target.rect(left, y - 3, 14, 6).fill({
			color: secondary,
			alpha: .55
		});
		target.rect(right - 14, y - 3, 14, 6).fill({
			color: secondary,
			alpha: .55
		});
		const ticks = 18;
		for (let i = 1; i < ticks; i += 1) {
			const x = left + (right - left) * i / ticks;
			if (i % 3 === 0) target.moveTo(x, y).lineTo(x, y + direction * 6).stroke({
				color: primary,
				width: 1,
				alpha: .35
			});
		}
	});
	drawCross(target, 0, -hh + marginY, 4, primary, .5);
	target.moveTo(-6, hh - marginY - 14).lineTo(0, hh - marginY - 8).lineTo(6, hh - marginY - 14).stroke({
		color: secondary,
		width: 1,
		alpha: .6
	});
};
var drawDiagonalCorners = (context) => {
	const { target, hw, hh, marginX, marginY, primary, secondary } = context;
	const corner = Math.min(hw, hh) * .12;
	[
		[
			-hw + marginX,
			-hh + marginY,
			1,
			1
		],
		[
			hw - marginX,
			-hh + marginY,
			-1,
			1
		],
		[
			-hw + marginX,
			hh - marginY,
			1,
			-1
		],
		[
			hw - marginX,
			hh - marginY,
			-1,
			-1
		]
	].forEach(([cx, cy, sx, sy], index) => {
		target.moveTo(cx + sx * corner, cy).lineTo(cx, cy).lineTo(cx, cy + sy * corner).lineTo(cx + sx * corner, cy).stroke({
			color: primary,
			width: 1.5,
			alpha: .5
		});
		target.moveTo(cx + sx * corner * .55, cy).lineTo(cx, cy + sy * corner * .55).stroke({
			color: index % 2 === 0 ? secondary : primary,
			width: 1,
			alpha: .4
		});
		target.moveTo(cx + sx * corner * .3, cy).lineTo(cx, cy + sy * corner * .3).stroke({
			color: primary,
			width: 1,
			alpha: .25
		});
	});
	const barY = hh - marginY - 12;
	target.moveTo(-hw + marginX + corner + 10, barY).lineTo(hw - marginX - corner - 10, barY).stroke({
		color: primary,
		width: 1,
		alpha: .3
	});
	for (let i = 0; i < 5; i += 1) {
		const x = -hw + marginX + corner + 30 + i * 26;
		const s = i === 2 ? 5 : 3;
		target.moveTo(x, barY - s).lineTo(x + s, barY).lineTo(x, barY + s).lineTo(x - s, barY).lineTo(x, barY - s).stroke({
			color: i === 2 ? secondary : primary,
			width: 1,
			alpha: .55
		});
	}
};
var drawDottedColumns = (context) => {
	const { target, hw, hh, marginX, marginY, primary, secondary } = context;
	const rows = 14;
	for (let i = 0; i < rows; i += 1) {
		const y = -hh + marginY + 10 + i * ((hh - marginY - 10) * 2) / 13;
		const strong = i % 4 === 0;
		target.circle(-hw + marginX, y, strong ? 2.4 : 1.4).fill({
			color: strong ? secondary : primary,
			alpha: strong ? .6 : .3
		});
		target.circle(hw - marginX, y, strong ? 2.4 : 1.4).fill({
			color: strong ? secondary : primary,
			alpha: strong ? .6 : .3
		});
	}
	target.moveTo(-18, 0).lineTo(18, 0).stroke({
		color: primary,
		width: 1,
		alpha: .22
	});
	target.moveTo(0, -18).lineTo(0, 18).stroke({
		color: primary,
		width: 1,
		alpha: .22
	});
	target.circle(0, 0, 6).stroke({
		color: primary,
		width: 1,
		alpha: .3
	});
	const barY = hh - marginY - 8;
	target.moveTo(-hw + marginX + 16, barY).lineTo(hw - marginX - 16, barY).stroke({
		color: primary,
		width: 1,
		alpha: .3
	});
	drawCross(target, -hw + marginX + 8, barY, 3, primary, .5);
	drawCross(target, hw - marginX - 8, barY, 3, primary, .5);
};
var drawDoubleFrame = (context) => {
	const { target, hw, hh, marginX, marginY, primary, secondary } = context;
	const left = -hw + marginX;
	const right = hw - marginX;
	const top = -hh + marginY;
	const bottom = hh - marginY;
	const gapX = (right - left) * .18;
	const gapY = (bottom - top) * .22;
	const cx = (left + right) / 2;
	const cy = (top + bottom) / 2;
	target.moveTo(left, top).lineTo(cx - gapX / 2, top).stroke({
		color: primary,
		width: 2,
		alpha: .45
	});
	target.moveTo(cx + gapX / 2, top).lineTo(right, top).stroke({
		color: primary,
		width: 2,
		alpha: .45
	});
	target.moveTo(left, bottom).lineTo(cx - gapX / 2, bottom).stroke({
		color: primary,
		width: 2,
		alpha: .45
	});
	target.moveTo(cx + gapX / 2, bottom).lineTo(right, bottom).stroke({
		color: primary,
		width: 2,
		alpha: .45
	});
	target.moveTo(left, top).lineTo(left, cy - gapY / 2).stroke({
		color: primary,
		width: 2,
		alpha: .45
	});
	target.moveTo(left, cy + gapY / 2).lineTo(left, bottom).stroke({
		color: primary,
		width: 2,
		alpha: .45
	});
	target.moveTo(right, top).lineTo(right, cy - gapY / 2).stroke({
		color: primary,
		width: 2,
		alpha: .45
	});
	target.moveTo(right, cy + gapY / 2).lineTo(right, bottom).stroke({
		color: primary,
		width: 2,
		alpha: .45
	});
	const inset = 7;
	target.rect(left + inset, top + inset, right - left - 14, bottom - top - 14).stroke({
		color: primary,
		width: 1,
		alpha: .18
	});
	[
		[left, top],
		[right, top],
		[left, bottom],
		[right, bottom]
	].forEach(([x, y], index) => {
		target.rect(x - 3, y - 3, 6, 6).fill({
			color: index % 2 === 0 ? secondary : primary,
			alpha: .6
		});
	});
	target.moveTo(cx - 5, top).lineTo(cx + 5, top).stroke({
		color: secondary,
		width: 3,
		alpha: .5
	});
	target.moveTo(cx - 5, bottom).lineTo(cx + 5, bottom).stroke({
		color: secondary,
		width: 3,
		alpha: .5
	});
};
var drawRulerFrame = (context) => {
	const { target, hw, hh, marginX, marginY, primary, secondary } = context;
	const left = -hw + marginX;
	const right = hw - marginX;
	const top = -hh + marginY;
	const bottom = hh - marginY;
	const xTicks = 32;
	const yTicks = 18;
	for (let i = 0; i <= xTicks; i += 1) {
		const x = left + (right - left) * i / xTicks;
		const major = i % 8 === 0;
		const mid = i % 4 === 0;
		const len = major ? 12 : mid ? 7 : 4;
		const color = major ? secondary : primary;
		target.moveTo(x, top).lineTo(x, top + len).stroke({
			color,
			width: 1,
			alpha: major ? .55 : .32
		});
		target.moveTo(x, bottom).lineTo(x, bottom - len).stroke({
			color,
			width: 1,
			alpha: major ? .55 : .32
		});
	}
	for (let i = 0; i <= yTicks; i += 1) {
		const y = top + (bottom - top) * i / yTicks;
		const major = i % 6 === 0;
		const len = major ? 12 : i % 3 === 0 ? 7 : 4;
		const color = major ? secondary : primary;
		target.moveTo(left, y).lineTo(left + len, y).stroke({
			color,
			width: 1,
			alpha: major ? .55 : .32
		});
		target.moveTo(right, y).lineTo(right - len, y).stroke({
			color,
			width: 1,
			alpha: major ? .55 : .32
		});
	}
	target.circle(0, 0, 10).stroke({
		color: primary,
		width: 1,
		alpha: .25
	});
	target.circle(0, 0, 3).fill({
		color: secondary,
		alpha: .4
	});
};
var drawArcGauge = (context) => {
	const { target, hw, hh, marginX, marginY, primary, secondary, seed } = context;
	const arcR = Math.min(hw, hh) * .11;
	const corners = [
		[
			-hw + marginX,
			-hh + marginY,
			0,
			Math.PI / 2
		],
		[
			hw - marginX,
			-hh + marginY,
			Math.PI / 2,
			Math.PI
		],
		[
			hw - marginX,
			hh - marginY,
			Math.PI,
			Math.PI * 1.5
		],
		[
			-hw + marginX,
			hh - marginY,
			Math.PI * 1.5,
			Math.PI * 2
		]
	];
	const arcFrom = (cx, cy, r, start, end) => target.moveTo(cx + Math.cos(start) * r, cy + Math.sin(start) * r).arc(cx, cy, r, start, end);
	corners.forEach(([cx, cy, start, end], index) => {
		arcFrom(cx, cy, arcR, start, end).stroke({
			color: primary,
			width: 2,
			alpha: .5
		});
		arcFrom(cx, cy, arcR * .72, start, end).stroke({
			color: primary,
			width: 1,
			alpha: .25
		});
		const mid = (start + end) / 2;
		target.circle(cx + Math.cos(mid) * arcR, cy + Math.sin(mid) * arcR, 2).fill({
			color: index % 2 === 0 ? secondary : primary,
			alpha: .6
		});
	});
	target.circle(0, -hh + marginY, 2).fill({
		color: primary,
		alpha: .45
	});
	target.circle(-hw + marginX, 0, 2).fill({
		color: primary,
		alpha: .45
	});
	target.circle(hw - marginX, 0, 2).fill({
		color: primary,
		alpha: .45
	});
	const gaugeY = hh - marginY + arcR * .4;
	const gaugeR = Math.min(hw, hh) * .16;
	arcFrom(0, gaugeY, gaugeR, Math.PI, Math.PI * 2).stroke({
		color: primary,
		width: 1.5,
		alpha: .4
	});
	for (let i = 0; i <= 8; i += 1) {
		const angle = Math.PI + i / 8 * Math.PI;
		target.moveTo(Math.cos(angle) * (gaugeR - 5), gaugeY + Math.sin(angle) * (gaugeR - 5)).lineTo(Math.cos(angle) * gaugeR, gaugeY + Math.sin(angle) * gaugeR).stroke({
			color: i % 4 === 0 ? secondary : primary,
			width: 1,
			alpha: .45
		});
	}
	const needle = Math.PI + seed % 100 / 100 * Math.PI;
	target.moveTo(0, gaugeY).lineTo(Math.cos(needle) * (gaugeR - 8), gaugeY + Math.sin(needle) * (gaugeR - 8)).stroke({
		color: secondary,
		width: 2,
		alpha: .6
	});
	target.circle(0, gaugeY, 2.5).fill({
		color: primary,
		alpha: .7
	});
};
var drawSonnetBackgroundMgHud = (options) => {
	const context = withFrame(options);
	switch (options.variant % 8) {
		case 1:
			drawCornerBrackets(context);
			return;
		case 2:
			drawMarqueeStrips(context);
			return;
		case 3:
			drawDiagonalCorners(context);
			return;
		case 4:
			drawDottedColumns(context);
			return;
		case 5:
			drawDoubleFrame(context);
			return;
		case 6:
			drawRulerFrame(context);
			return;
		case 7:
			drawArcGauge(context);
			return;
		default: drawClassicCross(context);
	}
};
var SONNET_BACKGROUND_DECOR_VARIANTS = [
	"scatter",
	"orbit",
	"edge-band",
	"corner-clusters",
	"constellation",
	"twin-columns"
];
var resolveSonnetBackgroundDecorVariant = (seed) => mixVisualizerSeed(seed, 3266489909) % 6;
var hash01 = visualizerHash01;
var SHAPE_PALETTES = [
	[
		"square",
		"diamond",
		"sparkle"
	],
	[
		"ring",
		"hexagon",
		"dot"
	],
	[
		"bar",
		"plus",
		"square"
	],
	[
		"triangle",
		"diamond",
		"plus"
	],
	[
		"dot",
		"ring",
		"sparkle"
	],
	[
		"chevron",
		"bar",
		"hexagon"
	]
];
var drawShape = (g, shape, pSize, color, alpha) => {
	switch (shape) {
		case "diamond":
			g.moveTo(0, -pSize).lineTo(pSize, 0).lineTo(0, pSize).lineTo(-pSize, 0).fill({
				color,
				alpha: alpha * .85
			});
			return;
		case "sparkle":
			g.moveTo(0, -pSize * 1.5).quadraticCurveTo(0, 0, pSize * 1.5, 0).quadraticCurveTo(0, 0, 0, pSize * 1.5).quadraticCurveTo(0, 0, -pSize * 1.5, 0).quadraticCurveTo(0, 0, 0, -pSize * 1.5).fill({
				color,
				alpha: alpha * 1.2
			});
			return;
		case "plus": {
			const arm = pSize * .34;
			g.rect(-pSize, -arm, pSize * 2, arm * 2).fill({
				color,
				alpha: alpha * .9
			});
			g.rect(-arm, -pSize, arm * 2, pSize * 2).fill({
				color,
				alpha: alpha * .9
			});
			return;
		}
		case "ring":
			g.circle(0, 0, pSize).stroke({
				color,
				width: Math.max(1, pSize * .22),
				alpha: alpha * .9
			});
			return;
		case "triangle":
			g.moveTo(0, -pSize).lineTo(pSize * .9, pSize * .7).lineTo(-pSize * .9, pSize * .7).lineTo(0, -pSize).fill({
				color,
				alpha: alpha * .85
			});
			return;
		case "hexagon":
			for (let j = 0; j <= 6; j += 1) {
				const angle = j * Math.PI / 3;
				const x = Math.sin(angle) * pSize;
				const y = -Math.cos(angle) * pSize;
				if (j === 0) g.moveTo(x, y);
				else g.lineTo(x, y);
			}
			g.stroke({
				color,
				width: Math.max(1, pSize * .16),
				alpha
			});
			return;
		case "bar":
			g.rect(-pSize, -pSize * .18, pSize * 2, pSize * .36).fill({
				color,
				alpha: alpha * .85
			});
			return;
		case "dot":
			g.circle(0, 0, pSize * .34).fill({
				color,
				alpha
			});
			return;
		case "chevron":
			g.moveTo(-pSize * .5, -pSize * .55).lineTo(pSize * .35, 0).lineTo(-pSize * .5, pSize * .55).stroke({
				color,
				width: Math.max(1.5, pSize * .2),
				alpha
			});
			return;
		default: g.rect(-pSize / 2, -pSize / 2, pSize, pSize).fill({
			color,
			alpha
		});
	}
};
var resolvePlacement = (variant, index, count, seed, width, height) => {
	const hw = width / 2;
	const hh = height / 2;
	const radius = Math.min(width, height);
	const jitter = (salt, range) => (hash01(seed, index, salt) - .5) * range;
	const baseRotation = hash01(seed, index, 11) * Math.PI * 2;
	switch (variant) {
		case 1: {
			const ringRadius = radius * (.36 + index % 2 * .26);
			const angle = index / count * Math.PI * 4 + jitter(13, .35);
			return {
				x: Math.cos(angle) * ringRadius,
				y: Math.sin(angle) * ringRadius * .86,
				rotation: angle + Math.PI / 2
			};
		}
		case 2: {
			const side = index % 2 === 0 ? -1 : 1;
			const t = (Math.floor(index / 2) + .5) / Math.max(1, Math.floor(count / 2));
			return {
				x: -hw + width * (.06 + .88 * t) + jitter(17, width * .03),
				y: side * hh * .78 + jitter(19, height * .05),
				rotation: side < 0 ? 0 : Math.PI
			};
		}
		case 3: {
			const corner = index % 4;
			const sx = corner % 2 === 0 ? -1 : 1;
			const sy = corner < 2 ? -1 : 1;
			return {
				x: sx * hw * .68 + jitter(23, width * .12),
				y: sy * hh * .62 + jitter(29, height * .12),
				rotation: baseRotation
			};
		}
		case 4: {
			const cols = 6;
			const rows = 4;
			const col = index % cols;
			const row = Math.floor(index / cols) % rows;
			return {
				x: -hw * .8 + col / 5 * hw * 1.6 + jitter(31, width * .06),
				y: -hh * .72 + row / 3 * hh * 1.44 + jitter(37, height * .06),
				rotation: baseRotation
			};
		}
		case 5: {
			const side = index % 2 === 0 ? -1 : 1;
			const t = (Math.floor(index / 2) + .5) / Math.max(1, Math.ceil(count / 2));
			return {
				x: side * hw * .74 + jitter(41, width * .04),
				y: -hh * .8 + t * hh * 1.6 + jitter(43, height * .05),
				rotation: side < 0 ? Math.PI : 0
			};
		}
		default: return {
			x: -hw + width * hash01(seed, index, 47),
			y: -hh + height * hash01(seed, index, 53),
			rotation: baseRotation
		};
	}
};
var buildSonnetBackgroundDecor = (options) => {
	const { pixi, kind, width, height, seed, primary, secondary, iconTextures } = options;
	const { Container, Graphics, Sprite } = pixi;
	const layer = new Container();
	const variant = resolveSonnetBackgroundDecorVariant(seed);
	const palette = SHAPE_PALETTES[variant];
	const particleCount = kind === "type-impact" ? 24 : 12;
	const iconParticleIndices = buildSonnetIconParticleIndices(iconTextures.length, particleCount, seed);
	const hasIcons = iconTextures.length > 0;
	const iconAnimations = [];
	for (let i = 0; i < particleCount; i += 1) {
		const pSize = 4 + (seed + i) % 12;
		const iconTextureIndex = iconParticleIndices[i];
		let node;
		if (hasIcons && iconTextureIndex !== null) {
			const texture = iconTextures[iconTextureIndex];
			if (texture) {
				const sprite = new Sprite(texture);
				sprite.anchor.set(.5);
				sprite.width = pSize * 7;
				sprite.height = pSize * 7;
				const iconSeed = Math.abs(seed + i * 17);
				sprite.alpha = 0;
				iconAnimations.push({
					node: sprite,
					baseScale: sprite.scale.x,
					baseAlpha: .85,
					entryPhase: 0,
					preferredDuration: .62 + iconSeed % 4 * .08,
					phase: iconSeed % 31 * .2
				});
				node = sprite;
			} else {
				const g = new Graphics();
				g.rect(-pSize / 2, -pSize / 2, pSize, pSize).fill({
					color: primary,
					alpha: .6
				});
				node = g;
			}
		} else {
			const g = new Graphics();
			const shape = palette[(seed + i) % palette.length];
			drawShape(g, shape, pSize, i % 2 === 0 ? primary : secondary, .55 + hash01(seed, i, 59) * .3);
			node = g;
		}
		const placement = resolvePlacement(variant, i, particleCount, seed, width, height);
		node.position.set(placement.x, placement.y);
		node.rotation = placement.rotation;
		layer.addChild(node);
	}
	return {
		layer,
		iconAnimations
	};
};
var SONNET_FIXED_GEO_VARIANTS = [
	"classic-blocks",
	"twin-pillars",
	"disc-ring",
	"diamond-pair",
	"stripe-stack",
	"corner-els",
	"twin-wedges",
	"cross-ring"
];
var resolveSonnetFixedGeoVariant = (seed) => mixVisualizerSeed(seed, 2246822507) % 8;
var drawHatching = (pixi, primary, x, y, w, h, spacing, target) => {
	const hatch = new AnimatedGraphics(pixi);
	for (let i = -w; i < w + h; i += spacing) hatch.moveTo(x + i, y).lineTo(x + i + h, y + h).stroke({
		color: primary,
		width: 1,
		alpha: .15
	});
	const mask = new pixi.Graphics();
	mask.rect(x, y, w, h).fill({ color: 16777215 });
	hatch.mask = mask;
	target.addChild(hatch.display);
	target.addChild(mask);
	return hatch;
};
var addHatch = (context, x, y, w, h, spacing = 6) => {
	context.parts.push(drawHatching(context.pixi, context.primary, x, y, w, h, spacing, context.layer));
};
var drawClassicBlocks = (context) => {
	const { geo, radius: r, primary } = context;
	geo.rect(-r * .4, -r * .2, r * .6, r * .15).fill({
		color: primary,
		alpha: .7
	});
	geo.rect(-r * .1, r * .1, r * .5, r * .3).stroke({
		color: primary,
		width: 2,
		alpha: .6
	});
	addHatch(context, -r * .3, -r * .4, r * .4, r * .25);
};
var drawTwinPillars = (context) => {
	const { geo, radius: r, primary, accent } = context;
	geo.rect(-r * .34, -r * .28, r * .12, r * .56).fill({
		color: accent,
		alpha: .65
	});
	geo.rect(-r * .34 + r * .035, -r * .28 + r * .035, r * .05, r * .49).fill({
		color: primary,
		alpha: .35
	});
	geo.rect(r * .06, -r * .34, r * .28, r * .68).stroke({
		color: primary,
		width: 2,
		alpha: .6
	});
	geo.rect(r * .06 + r * .04, -r * .34 + r * .04, r * .2, r * .6).stroke({
		color: primary,
		width: 1,
		alpha: .3
	});
	addHatch(context, -r * .14, -r * .2, r * .12, r * .4, 5);
};
var drawDiscRing = (context) => {
	const { geo, radius: r, primary, accent } = context;
	geo.circle(-r * .2, r * .12, r * .15).fill({
		color: accent,
		alpha: .7
	});
	geo.circle(-r * .2, r * .12, r * .06).fill({
		color: primary,
		alpha: .5
	});
	geo.circle(r * .14, -r * .06, r * .3).stroke({
		color: primary,
		width: 2,
		alpha: .6
	});
	geo.circle(r * .14, -r * .06, r * .22).stroke({
		color: primary,
		width: 1,
		alpha: .3
	});
	addHatch(context, r * .02, -r * .14, r * .24, r * .16, 5);
};
var drawDiamondPair = (context) => {
	const { geo, radius: r, primary, accent, seed } = context;
	const direction = seed % 2 === 0 ? 1 : -1;
	const dr = r * .3;
	const cx = -r * .08 * direction;
	geo.moveTo(cx, -dr).lineTo(cx + dr, 0).lineTo(cx, dr).lineTo(cx - dr, 0).lineTo(cx, -dr).stroke({
		color: primary,
		width: 2,
		alpha: .6
	});
	geo.moveTo(cx, -dr * .7).lineTo(cx + dr * .7, 0).lineTo(cx, dr * .7).lineTo(cx - dr * .7, 0).lineTo(cx, -dr * .7).stroke({
		color: primary,
		width: 1,
		alpha: .3
	});
	const sr = r * .11;
	const sx = r * .3 * direction;
	const sy = -r * .2;
	geo.moveTo(sx, sy - sr).lineTo(sx + sr, sy).lineTo(sx, sy + sr).lineTo(sx - sr, sy).lineTo(sx, sy - sr).fill({
		color: accent,
		alpha: .7
	});
	addHatch(context, sx - sr * .8, r * .16, sr * 1.6, sr * 1.2, 4);
};
var drawStripeStack = (context) => {
	const { geo, radius: r, primary, accent, seed } = context;
	const direction = seed % 2 === 0 ? 1 : -1;
	geo.rect(-r * .36 * direction - r * .2, -r * .26, r * .56, r * .09).fill({
		color: accent,
		alpha: .7
	});
	geo.rect(-r * .28, -r * .06, r * .56, r * .16).stroke({
		color: primary,
		width: 2,
		alpha: .6
	});
	geo.rect(-r * .2 * direction, r * .2, r * .4, r * .045).fill({
		color: primary,
		alpha: .5
	});
	addHatch(context, r * .26 * direction, -r * .3, r * .12, r * .6, 5);
};
var drawCornerEls = (context) => {
	const { geo, radius: r, primary, accent, seed } = context;
	const direction = seed % 2 === 0 ? 1 : -1;
	const arm = r * .24;
	const thick = r * .07;
	const x1 = -r * .3 * direction;
	const y1 = -r * .24;
	geo.rect(x1 - (direction < 0 ? arm : 0), y1, arm, thick).fill({
		color: accent,
		alpha: .7
	});
	geo.rect(direction < 0 ? x1 - arm : x1, y1, thick, arm).fill({
		color: accent,
		alpha: .7
	});
	const x2 = r * .3 * direction;
	const y2 = r * .24;
	geo.rect(direction < 0 ? x2 : x2 - arm, y2 - thick, arm, thick).fill({
		color: primary,
		alpha: .55
	});
	geo.rect(direction < 0 ? x2 + arm - thick : x2 - thick, y2 - arm, thick, arm).fill({
		color: primary,
		alpha: .55
	});
	geo.rect(-r * .13, -r * .13, r * .26, r * .26).stroke({
		color: primary,
		width: 2,
		alpha: .6
	});
	addHatch(context, -r * .09 * direction, r * .02, r * .16, r * .1, 4);
};
var drawTwinWedges = (context) => {
	const { geo, radius: r, primary, accent, seed } = context;
	const direction = seed % 2 === 0 ? 1 : -1;
	const wx = -r * .14 * direction;
	geo.moveTo(wx, -r * .3).lineTo(wx + r * .24, r * .02).lineTo(wx - r * .24, r * .02).lineTo(wx, -r * .3).fill({
		color: accent,
		alpha: .6
	});
	const hx = r * .16 * direction;
	geo.moveTo(hx, r * .3).lineTo(hx + r * .24, -r * .02).lineTo(hx - r * .24, -r * .02).lineTo(hx, r * .3).stroke({
		color: primary,
		width: 2,
		alpha: .6
	});
	geo.moveTo(hx, r * .2).lineTo(hx + r * .15, 0).lineTo(hx - r * .15, 0).lineTo(hx, r * .2).stroke({
		color: primary,
		width: 1,
		alpha: .3
	});
	addHatch(context, -r * .3 * direction - r * .05, r * .1, r * .2, r * .18, 5);
};
var drawCrossRing = (context) => {
	const { geo, radius: r, primary, accent, seed } = context;
	const cx = (seed % 3 - 1) * r * .08;
	const arm = r * .17;
	const thick = r * .075;
	geo.rect(cx - arm, -thick / 2, arm * 2, thick).fill({
		color: accent,
		alpha: .7
	});
	geo.rect(cx - thick / 2, -arm, thick, arm * 2).fill({
		color: accent,
		alpha: .7
	});
	geo.circle(cx, 0, r * .3).stroke({
		color: primary,
		width: 2,
		alpha: .6
	});
	geo.circle(cx, 0, r * .36).stroke({
		color: primary,
		width: 1,
		alpha: .25
	});
	addHatch(context, cx + r * .18, r * .14, r * .16, r * .16, 4);
};
var buildSonnetFixedGeo = (options) => {
	const geo = new AnimatedGraphics(options.pixi);
	const context = {
		...options,
		geo,
		parts: [geo],
		accent: options.seed % 2 === 0 ? options.secondary : options.primary
	};
	options.layer.addChild(geo.display);
	switch (options.variant % 8) {
		case 1:
			drawTwinPillars(context);
			break;
		case 2:
			drawDiscRing(context);
			break;
		case 3:
			drawDiamondPair(context);
			break;
		case 4:
			drawStripeStack(context);
			break;
		case 5:
			drawCornerEls(context);
			break;
		case 6:
			drawTwinWedges(context);
			break;
		case 7:
			drawCrossRing(context);
			break;
		default: drawClassicBlocks(context);
	}
	return context.parts;
};
//#endregion
//#region src/components/visualizer/sonnet/sonnetBeatFx.ts
var SONNET_BEAT_FX = {
	/** Mockup used 3% at 118 BPM; at ~160 BPM that read as drift, so beats punch harder and shorter. */
	zoomPercent: 6,
	rotationDeg: .6,
	downbeatZoomPercent: 5,
	tear: .6,
	tearRate: 24,
	flare: .7,
	iconPop: .4,
	iconDecayMs: 300,
	/** Line layers sit at this alpha and the treble band lifts them to 1. */
	lineBaseAlpha: .78
};
var SONNET_BEAT_FX_NO_ACCENT = {
	zoom: 1,
	tilt: 1
};
/** The punch shaping for the last fired beat; no shaping when it carries no accent. */
var resolveSonnetBeatFxAccent = (event, out = {
	zoom: 1,
	tilt: 1
}) => {
	if (!event?.tone) {
		out.zoom = 1;
		out.tilt = 1;
		return out;
	}
	out.zoom = .85 + .3 * event.tone.low;
	out.tilt = (.7 + .6 * event.tone.high) * (event.barPos === 3 ? .5 : 1);
	return out;
};
var normalizeLevel = (value) => Math.min(1, Math.max(0, value > 1 ? value / 255 : value));
/**
* Envelope math for one frame, from the two impacts (already scaled by their strengths) and the
* alternating tilt sign. Writes into `out` when given - the per-frame reader reuses one - and
* otherwise answers a new frame.
*/
var resolveSonnetBeatFxFrame = (k, d, rotationSign, wallTimeSec, lineLift, out = {
	zoom: 1,
	rotation: 0,
	tear: 0,
	tearSeed: 0,
	flare: 0,
	lineLift: 0
}, accent = SONNET_BEAT_FX_NO_ACCENT) => {
	out.zoom = 1 + SONNET_BEAT_FX.zoomPercent / 100 * k * accent.zoom + SONNET_BEAT_FX.downbeatZoomPercent / 100 * d;
	out.rotation = SONNET_BEAT_FX.rotationDeg * Math.PI / 180 * k * rotationSign * accent.tilt;
	out.tear = d > .02 ? SONNET_BEAT_FX.tear * d : 0;
	out.tearSeed = Math.floor(wallTimeSec * SONNET_BEAT_FX.tearRate) % 997;
	out.flare = SONNET_BEAT_FX.flare * d;
	out.lineLift = lineLift;
	return out;
};
/** Whether this frame is a beat FX frame: 智能动感模式 on and the track's beats installed. */
var isSonnetBeatFxActive = (smartBeatEnabled) => smartBeatEnabled && isBeatFxReady();
/**
* Creates the per-runtime frame reader. Returns null every frame the FX are not active, so callers
* keep their original code path. Holds the treble smoothing state and the one frame it fills.
*/
var createSonnetBeatFxReader = () => {
	let smoothedTreble = 0;
	const frame = {
		zoom: 1,
		rotation: 0,
		tear: 0,
		tearSeed: 0,
		flare: 0,
		lineLift: 0
	};
	const accent = {
		zoom: 1,
		tilt: 1
	};
	return (audioBands, smartBeatEnabled) => {
		if (!isSonnetBeatFxActive(smartBeatEnabled)) {
			smoothedTreble = 0;
			return null;
		}
		const treble = isBeatFxHearing() ? normalizeLevel(audioBands?.treble?.get() ?? 0) : 0;
		const target = Math.min(1, Math.max(0, (treble - .04) / .35));
		smoothedTreble += (target - smoothedTreble) * (target > smoothedTreble ? .25 : .08);
		const beat = getBeatFxLastBeat();
		const downbeat = getBeatFxLastDownbeat();
		const last = beat && (!downbeat || beat.t > downbeat.t) ? beat : downbeat;
		return resolveSonnetBeatFxFrame(beatImpact.get(), downbeatImpact.get(), getBeatFxRotationSign(), performance.now() / 1e3, smoothedTreble, frame, resolveSonnetBeatFxAccent(last, accent));
	};
};
/** Alpha of the MG line layers for a given treble lift. */
var resolveSonnetLineFlashAlpha = (lineLift) => SONNET_BEAT_FX.lineBaseAlpha + (1 - SONNET_BEAT_FX.lineBaseAlpha) * Math.min(1, Math.max(0, lineLift));
/**
* Icon pop driven by the lyric segment onsets of the shot: a 0..1 envelope that restarts on every
* cue and decays over ~300 ms. Stateless (latest cue at or before `time`), so seeking is safe. A scan
* rather than a search: a shot holds a few dozen cues at most, and nothing promises their order.
*/
var resolveSonnetIconOnsetPop = (time, cues) => {
	let lastAt = Number.NEGATIVE_INFINITY;
	for (let index = 0; index < cues.length; index += 1) {
		const at = cues[index].at;
		if (at <= time && at > lastAt) lastAt = at;
	}
	const elapsedMs = (time - lastAt) * 1e3;
	return elapsedMs >= 0 && Number.isFinite(elapsedMs) ? Math.exp(-elapsedMs / SONNET_BEAT_FX.iconDecayMs * 2.3) : 0;
};
/** Icon scale for an onset pop envelope `k`. */
var resolveSonnetIconPopScale = (k) => 1 + SONNET_BEAT_FX.iconPop * k * (1.15 - .15 * k);
/** Writes one beat FX frame onto a shot: line flash on the MG layers, downbeat flare on the halo. */
var applySonnetBeatFxLayers = (view, frame) => {
	const lineAlpha = resolveSonnetLineFlashAlpha(frame.lineLift);
	if (view.mgGeoLayer) view.mgGeoLayer.alpha = lineAlpha;
	if (view.mgBackgroundLayer) view.mgBackgroundLayer.alpha = lineAlpha;
	if (view.mgFixedGeoLayer) view.mgFixedGeoLayer.alpha = lineAlpha;
	const base = view.haloBaseAlpha;
	view.haloLayer.alpha = Math.min(1, base + (1 - base) * Math.min(1, frame.flare));
};
/**
* Puts back what a beat FX frame changed on a shot, for the frames between "active" and "not": the
* MG line layers are built at full alpha, and the halo at `haloBaseAlpha`.
*/
var restoreSonnetBeatFxLayers = (view) => {
	if (view.mgGeoLayer) view.mgGeoLayer.alpha = 1;
	if (view.mgBackgroundLayer) view.mgBackgroundLayer.alpha = 1;
	if (view.mgFixedGeoLayer) view.mgFixedGeoLayer.alpha = 1;
	view.haloLayer.alpha = view.haloBaseAlpha;
};
//#endregion
//#region src/components/visualizer/sonnet/sonnetShotMg.ts
var colorNumber$2 = (pixi, color) => pixi.Color.shared.setValue(color).toNumber();
var normalizeAudioLevel = (value) => Math.min(1, Math.max(0, value > 1 ? value / 255 : value));
var buildSonnetShotMg = (pixi, kind, theme, width, height, seed, iconTextures, smartBeatEnabled = false) => {
	const { Container } = pixi;
	const container = new Container();
	const primary = colorNumber$2(pixi, theme.primaryColor);
	const secondary = colorNumber$2(pixi, theme.secondaryColor);
	const radius = Math.min(width, height);
	const bg = new AnimatedGraphics(pixi);
	const hw = width / 2;
	const hh = height / 2;
	drawSonnetBackgroundMgHud({
		target: bg,
		variant: resolveSonnetBackgroundMgVariant(seed),
		width,
		height,
		seed,
		primary,
		secondary
	});
	let geo;
	let fixedGeoParts = [];
	let fixedGeoLayer;
	if (kind === "type-impact" || kind === "fragment-collage") {
		geo = new AnimatedGraphics(pixi);
		if (!geo) throw new Error("Unreachable");
		const geoVariant = resolveSonnetGeoVariant(seed);
		if (geoVariant === 0) {
			geo.circle(0, 0, radius * .6).stroke({
				color: primary,
				width: 6,
				alpha: .8
			});
			geo.circle(0, 0, radius * .58).stroke({
				color: primary,
				width: 2,
				alpha: .4
			});
			for (let i = 0; i < 32; i++) {
				const angle = i / 32 * Math.PI * 2;
				const r1 = radius * (.3 + i % 3 * .05);
				const r2 = radius * .55;
				geo.moveTo(Math.cos(angle) * r1, Math.sin(angle) * r1).lineTo(Math.cos(angle) * r2, Math.sin(angle) * r2).stroke({
					color: primary,
					width: 1,
					alpha: .2 + i % 2 * .1
				});
			}
		} else if (geoVariant === 1) {
			const r = radius * .7;
			geo.moveTo(0, -r).lineTo(r, 0).lineTo(0, r).lineTo(-r, 0).lineTo(0, -r).stroke({
				color: primary,
				width: 6,
				alpha: .8
			});
			geo.moveTo(0, -r * .96).lineTo(r * .96, 0).lineTo(0, r * .96).lineTo(-r * .96, 0).lineTo(0, -r * .96).stroke({
				color: primary,
				width: 2,
				alpha: .4
			});
			geo.moveTo(0, -r * .4).lineTo(r * .4, 0).lineTo(0, r * .4).lineTo(-r * .4, 0).lineTo(0, -r * .4).stroke({
				color: primary,
				width: 1,
				alpha: .6
			});
			geo.moveTo(-r, 0).lineTo(r, 0).stroke({
				color: primary,
				width: 1,
				alpha: .3
			});
			geo.moveTo(0, -r).lineTo(0, r).stroke({
				color: primary,
				width: 1,
				alpha: .3
			});
		} else if (geoVariant === 2) {
			const drawHex = (x, y, r, w, a) => {
				geo.moveTo(x + r * Math.sin(0), y - r * Math.cos(0));
				for (let j = 1; j <= 6; j++) geo.lineTo(x + r * Math.sin(j * Math.PI / 3), y - r * Math.cos(j * Math.PI / 3));
				geo.stroke({
					color: primary,
					width: w,
					alpha: a
				});
			};
			drawHex(0, 0, radius * .6, 6, .8);
			drawHex(0, 0, radius * .57, 2, .4);
			drawHex(0, 0, radius * .25, 1, .5);
			for (let j = 0; j < 6; j++) {
				const angle = j * Math.PI / 3 - Math.PI / 6;
				geo.moveTo(Math.cos(angle) * radius * .25, Math.sin(angle) * radius * .25).lineTo(Math.cos(angle) * radius * .57, Math.sin(angle) * radius * .57).stroke({
					color: primary,
					width: 2,
					alpha: .4
				});
			}
		} else if (geoVariant === 3) {
			const molVariant = resolveSonnetMoleculeVariant(seed);
			if (molVariant === 0) {
				const hexR = radius * .22;
				const drawBenzene = (cx, cy, scale, rotationOffset = 0) => {
					const r = hexR * scale;
					geo.moveTo(cx + r * Math.sin(rotationOffset), cy - r * Math.cos(rotationOffset));
					for (let j = 1; j <= 6; j++) geo.lineTo(cx + r * Math.sin(j * Math.PI / 3 + rotationOffset), cy - r * Math.cos(j * Math.PI / 3 + rotationOffset));
					geo.stroke({
						color: primary,
						width: 3,
						alpha: .8
					});
					for (let j = 0; j < 6; j += 2) {
						const innerR = r * .82;
						geo.moveTo(cx + innerR * Math.sin(j * Math.PI / 3 + rotationOffset), cy - innerR * Math.cos(j * Math.PI / 3 + rotationOffset)).lineTo(cx + innerR * Math.sin((j + 1) * Math.PI / 3 + rotationOffset), cy - innerR * Math.cos((j + 1) * Math.PI / 3 + rotationOffset)).stroke({
							color: primary,
							width: 2,
							alpha: .5
						});
					}
				};
				const rMain = hexR * 1.2;
				drawBenzene(0, 0, 1.2);
				drawBenzene(Math.sin(Math.PI / 3) * rMain * 2, 0, 1.2);
				const branchDist = Math.sin(Math.PI / 3) * rMain * 2;
				drawBenzene(-Math.sin(Math.PI / 6) * branchDist, -Math.cos(Math.PI / 6) * branchDist, 1.2);
				geo.moveTo(0, rMain).lineTo(0, rMain + radius * .2).lineTo(radius * .15, rMain + radius * .35).stroke({
					color: primary,
					width: 2,
					alpha: .6
				});
			} else if (molVariant === 1) {
				const hexR = radius * .22;
				geo.moveTo(0, -hexR);
				for (let j = 1; j <= 6; j++) geo.lineTo(hexR * Math.sin(j * Math.PI / 3), -hexR * Math.cos(j * Math.PI / 3));
				geo.stroke({
					color: primary,
					width: 3,
					alpha: .8
				});
				geo.moveTo(hexR * .8 * Math.sin(Math.PI / 3), -hexR * .8 * Math.cos(Math.PI / 3)).lineTo(hexR * .8 * Math.sin(2 * Math.PI / 3), -hexR * .8 * Math.cos(2 * Math.PI / 3)).stroke({
					color: primary,
					width: 2,
					alpha: .5
				});
				geo.moveTo(hexR * .8 * Math.sin(4 * Math.PI / 3), -hexR * .8 * Math.cos(4 * Math.PI / 3)).lineTo(hexR * .8 * Math.sin(5 * Math.PI / 3), -hexR * .8 * Math.cos(5 * Math.PI / 3)).stroke({
					color: primary,
					width: 2,
					alpha: .5
				});
				const px1 = hexR * Math.sqrt(3) / 2;
				const py1 = -hexR / 2;
				const px2 = hexR * Math.sqrt(3) / 2;
				const py2 = hexR / 2;
				const pentTopX = px1 + hexR * .8;
				const pentTopY = py1 - hexR * .1;
				const pentMidX = px1 + hexR * 1.2;
				const pentMidY = 0;
				const pentBotX = px2 + hexR * .8;
				const pentBotY = py2 + hexR * .1;
				geo.moveTo(px1, py1).lineTo(pentTopX, pentTopY).lineTo(pentMidX, pentMidY).lineTo(pentBotX, pentBotY).lineTo(px2, py2).stroke({
					color: primary,
					width: 3,
					alpha: .8
				});
				const drawBranch = (sx, sy, angle, len, node) => {
					const ex = sx + Math.cos(angle) * len;
					const ey = sy + Math.sin(angle) * len;
					geo.moveTo(sx, sy).lineTo(ex, ey).stroke({
						color: primary,
						width: 2,
						alpha: .6
					});
					if (node) geo.circle(ex, ey, 6).stroke({
						color: primary,
						width: 2,
						alpha: .8
					});
				};
				drawBranch(0, -hexR, -Math.PI / 2, radius * .15, true);
				drawBranch(-hexR * Math.sqrt(3) / 2, hexR / 2, Math.PI * .8, radius * .2, true);
				drawBranch(-hexR * Math.sqrt(3) / 2, -hexR / 2, -Math.PI * .8, radius * .15, false);
				drawBranch(pentMidX, pentMidY, 0, radius * .18, false);
				drawBranch(pentMidX + radius * .18, pentMidY, Math.PI / 4, radius * .1, true);
			} else {
				const segLen = radius * .18;
				const steps = 7;
				const startX = -segLen * (steps / 2) * Math.cos(Math.PI / 6);
				const pts = [];
				let cx = startX;
				let cy = 0;
				pts.push({
					x: cx,
					y: cy
				});
				for (let i = 0; i < steps; i++) {
					cx += segLen * Math.cos(Math.PI / 6);
					cy = (i % 2 === 0 ? 1 : -1) * segLen * Math.sin(Math.PI / 6);
					pts.push({
						x: cx,
						y: cy
					});
				}
				geo.moveTo(pts[0].x, pts[0].y);
				for (let i = 1; i <= steps; i++) geo.lineTo(pts[i].x, pts[i].y);
				geo.stroke({
					color: primary,
					width: 3,
					alpha: .8
				});
				const nx = -Math.sin(Math.PI / 6) * 6;
				const ny = Math.cos(Math.PI / 6) * 6;
				geo.moveTo(pts[1].x + nx, pts[1].y + ny).lineTo(pts[2].x + nx, pts[2].y + ny).stroke({
					color: primary,
					width: 2,
					alpha: .5
				});
				for (let i = 1; i < steps; i++) {
					const angle = i % 2 === 0 ? Math.PI / 2 : -Math.PI / 2;
					const bx = pts[i].x;
					const by = pts[i].y + Math.sin(angle) * segLen * .6;
					geo.moveTo(pts[i].x, pts[i].y).lineTo(bx, by).stroke({
						color: primary,
						width: 2,
						alpha: .5
					});
					if (i % 2 !== 0) geo.circle(bx, by, 5).stroke({
						color: primary,
						width: 2,
						alpha: .8
					});
					else geo.moveTo(bx, by).lineTo(bx + segLen * .5, by - segLen * .3).stroke({
						color: primary,
						width: 2,
						alpha: .5
					});
				}
			}
		} else if (geoVariant === 4) {
			const ellR = radius * .7;
			for (let i = 0; i < 3; i++) {
				const angle = i * Math.PI / 3;
				const steps = 60;
				for (let j = 0; j <= steps; j++) {
					const t = j * Math.PI * 2 / steps;
					const ex = Math.cos(t) * ellR;
					const ey = Math.sin(t) * ellR * .18;
					const rx = ex * Math.cos(angle) - ey * Math.sin(angle);
					const ry = ex * Math.sin(angle) + ey * Math.cos(angle);
					if (j === 0) geo.moveTo(rx, ry);
					else geo.lineTo(rx, ry);
				}
				geo.stroke({
					color: primary,
					width: 1,
					alpha: .3
				});
			}
			geo.circle(0, 0, radius * .05).fill({
				color: primary,
				alpha: .8
			});
		} else if (geoVariant === 5) {
			const planetR = radius * .25;
			geo.circle(0, 0, planetR).fill({
				color: primary,
				alpha: .15
			}).stroke({
				color: primary,
				width: 2,
				alpha: .8
			});
			geo.moveTo(-planetR * .7, -planetR * .5).quadraticCurveTo(0, -planetR * .2, planetR * .7, -planetR * .5).stroke({
				color: primary,
				width: 1,
				alpha: .4
			});
			geo.moveTo(-planetR * .9, 0).quadraticCurveTo(0, planetR * .3, planetR * .9, 0).stroke({
				color: primary,
				width: 1,
				alpha: .4
			});
			const ringRx = radius * .6;
			const ringRy = radius * .15;
			const angle = Math.PI / 6;
			const drawTiltedEllipse = (rx, ry, w, a, segments = 60) => {
				for (let j = 0; j <= segments; j++) {
					const t = j * Math.PI * 2 / segments;
					const ex = Math.cos(t) * rx;
					const ey = Math.sin(t) * ry;
					const rotX = ex * Math.cos(angle) - ey * Math.sin(angle);
					const rotY = ex * Math.sin(angle) + ey * Math.cos(angle);
					if (j === 0) geo.moveTo(rotX, rotY);
					else geo.lineTo(rotX, rotY);
				}
				geo.stroke({
					color: primary,
					width: w,
					alpha: a
				});
			};
			drawTiltedEllipse(ringRx, ringRy, 4, .5);
			drawTiltedEllipse(ringRx * 1.1, ringRy * 1.15, 1, .3);
			drawTiltedEllipse(ringRx * 1.25, ringRy * 1.3, 2, .2);
			geo.circle(0, 0, radius * .7).stroke({
				color: primary,
				width: 1,
				alpha: .2
			});
			geo.circle(Math.cos(Math.PI / 4) * radius * .7, Math.sin(Math.PI / 4) * radius * .7, 8).fill({
				color: primary,
				alpha: .6
			});
		} else if (geoVariant === 6) {
			const bleed = resolveSonnetShotMgBleed(width, height, radius);
			const w = bleed.x * 1.08;
			const h = radius * .8;
			const baseY = radius * .2;
			geo.circle(0, baseY - h * .6, radius * .3).stroke({
				color: primary,
				width: 2,
				alpha: .4
			});
			for (let i = 0; i < 5; i++) geo.moveTo(-bleed.x, baseY - h * .6 + i * 15).lineTo(bleed.x, baseY - h * .6 + i * 15).stroke({
				color: primary,
				width: 1,
				alpha: .3
			});
			const peaks = 7;
			for (let layer = 0; layer < 3; layer++) {
				const layerW = w * (1 + layer * .2);
				const layerH = h * (.5 + layer * .25);
				geo.moveTo(-layerW / 2, baseY);
				for (let i = 1; i < peaks; i++) {
					const px = -layerW / 2 + layerW / peaks * i;
					const py = baseY - layerH * (.3 + .7 * Math.abs(Math.sin(seed + layer * 11 + i * 7)));
					geo.lineTo(px, py);
				}
				geo.lineTo(layerW / 2, baseY);
				geo.stroke({
					color: primary,
					width: 3 - layer,
					alpha: .6 - layer * .15
				});
			}
			geo.moveTo(-w, baseY).lineTo(w, baseY).stroke({
				color: primary,
				width: 4,
				alpha: .8
			});
			for (let i = 0; i < 5; i++) {
				const gridY = baseY + Math.pow(i, 1.5) * 12;
				geo.moveTo(-w, gridY).lineTo(w, gridY).stroke({
					color: primary,
					width: 1,
					alpha: .4 - i * .08
				});
			}
			for (let i = -4; i <= 4; i++) geo.moveTo(i * radius * .2, baseY).lineTo(i * bleed.x * .32, bleed.y).stroke({
				color: primary,
				width: 1,
				alpha: .3
			});
		} else if (geoVariant === 7) {
			for (let i = 1; i <= 6; i++) {
				const r = radius * .15 * i;
				geo.circle(0, 0, r).stroke({
					color: primary,
					width: i % 2 === 0 ? 2 : 1,
					alpha: .2 + i % 3 * .1
				});
			}
			geo.moveTo(-radius * .9, 0).lineTo(radius * .9, 0).stroke({
				color: primary,
				width: 1,
				alpha: .4
			});
			geo.moveTo(0, -radius * .9).lineTo(0, radius * .9).stroke({
				color: primary,
				width: 1,
				alpha: .4
			});
			geo.moveTo(0, 0);
			geo.arc(0, 0, radius * .75, 0, Math.PI / 4);
			geo.lineTo(0, 0);
			geo.fill({
				color: primary,
				alpha: .1
			});
			geo.stroke({
				color: primary,
				width: 2,
				alpha: .5
			});
			const rOuter = radius * .8;
			for (let i = 0; i < 72; i++) {
				const angle = i / 72 * Math.PI * 2;
				const len = i % 18 === 0 ? 20 : i % 6 === 0 ? 10 : 5;
				geo.moveTo(Math.cos(angle) * rOuter, Math.sin(angle) * rOuter).lineTo(Math.cos(angle) * (rOuter + len), Math.sin(angle) * (rOuter + len)).stroke({
					color: primary,
					width: 1,
					alpha: .4
				});
			}
			const lockAngle = seed % 360 * Math.PI / 180;
			const lockR = radius * .45;
			const lx = Math.cos(lockAngle) * lockR;
			const ly = Math.sin(lockAngle) * lockR;
			geo.rect(lx - 15, ly - 15, 30, 30).stroke({
				color: primary,
				width: 2,
				alpha: .8
			});
			geo.moveTo(lx, ly - 20).lineTo(lx, ly + 20).stroke({
				color: primary,
				width: 1,
				alpha: .6
			});
			geo.moveTo(lx - 20, ly).lineTo(lx + 20, ly).stroke({
				color: primary,
				width: 1,
				alpha: .6
			});
		} else if (geoVariant === 8) {
			const fw = radius * .85;
			const fh = radius * .65;
			const bracketSize = radius * .15;
			const drawBracket = (cx, cy, sx, sy) => {
				geo.moveTo(cx - sx * bracketSize, cy).lineTo(cx, cy).lineTo(cx, cy - sy * bracketSize).stroke({
					color: primary,
					width: 3,
					alpha: .7
				});
				geo.moveTo(cx - sx * bracketSize * .8, cy - sy * 8).lineTo(cx - sx * 8, cy - sy * 8).lineTo(cx - sx * 8, cy - sy * bracketSize * .8).stroke({
					color: primary,
					width: 1,
					alpha: .4
				});
			};
			drawBracket(-fw, -fh, -1, -1);
			drawBracket(fw, -fh, 1, -1);
			drawBracket(-fw, fh, -1, 1);
			drawBracket(fw, fh, 1, 1);
			for (let i = -fw + 20; i < fw - 20; i += 20) {
				geo.moveTo(i, -fh).lineTo(i, -fh - (i % 60 === 0 ? 12 : 6)).stroke({
					color: primary,
					width: 1,
					alpha: .5
				});
				geo.moveTo(i, fh).lineTo(i, fh + (i % 60 === 0 ? 12 : 6)).stroke({
					color: primary,
					width: 1,
					alpha: .5
				});
			}
			geo.circle(0, 0, radius * .1).stroke({
				color: primary,
				width: 2,
				alpha: .4
			});
			geo.moveTo(-radius * .15, 0).lineTo(radius * .15, 0).stroke({
				color: primary,
				width: 1,
				alpha: .4
			});
			geo.moveTo(0, -radius * .15).lineTo(0, radius * .15).stroke({
				color: primary,
				width: 1,
				alpha: .4
			});
			geo.rect(-fw, -fh + 20, 10, 40).fill({
				color: primary,
				alpha: .5
			});
			geo.rect(-fw, -fh + 65, 10, 15).fill({
				color: primary,
				alpha: .3
			});
			geo.rect(fw - 10, fh - 60, 10, 40).fill({
				color: primary,
				alpha: .5
			});
		} else if (geoVariant === 9) {
			const drawCube = (cx, cy, size, alpha) => {
				const dy = size * .5;
				const dx = size * .866;
				geo.moveTo(cx, cy - size).lineTo(cx + dx, cy - dy).lineTo(cx, cy).lineTo(cx - dx, cy - dy).lineTo(cx, cy - size).fill({
					color: primary,
					alpha: alpha * .15
				}).stroke({
					color: primary,
					width: 2,
					alpha: alpha * .8
				});
				geo.moveTo(cx, cy).lineTo(cx + dx, cy - dy).lineTo(cx + dx, cy + size - dy).lineTo(cx, cy + size).lineTo(cx, cy).fill({
					color: primary,
					alpha: alpha * .3
				}).stroke({
					color: primary,
					width: 2,
					alpha: alpha * .8
				});
				geo.moveTo(cx, cy).lineTo(cx - dx, cy - dy).lineTo(cx - dx, cy + size - dy).lineTo(cx, cy + size).lineTo(cx, cy).fill({
					color: primary,
					alpha: alpha * .05
				}).stroke({
					color: primary,
					width: 2,
					alpha: alpha * .8
				});
			};
			drawCube(0, 0, radius * .35, .8);
			drawCube(radius * .4, -radius * .15, radius * .2, .5);
			drawCube(-radius * .45, radius * .25, radius * .25, .6);
			drawCube(0, radius * .45, radius * .15, .4);
			geo.moveTo(0, 0).lineTo(radius * .4, -radius * .15).stroke({
				color: primary,
				width: 1,
				alpha: .3
			});
			geo.moveTo(0, 0).lineTo(-radius * .45, radius * .25).stroke({
				color: primary,
				width: 1,
				alpha: .3
			});
		} else if (geoVariant === 10) {
			geo.circle(0, 0, radius * .75).stroke({
				color: primary,
				width: 1,
				alpha: .2
			});
			geo.circle(0, 0, radius * .73).stroke({
				color: primary,
				width: 2,
				alpha: .1
			});
			const nodes = [];
			for (let i = 0; i < 18; i++) {
				const r = radius * (.1 + (seed * 17 + i * 23) % 65 / 100);
				const angle = (seed * 11 + i * 37) % 360 * Math.PI / 180;
				nodes.push({
					x: Math.cos(angle) * r,
					y: Math.sin(angle) * r
				});
			}
			for (let i = 0; i < nodes.length; i++) {
				geo.circle(nodes[i].x, nodes[i].y, 3).fill({
					color: primary,
					alpha: .7
				});
				geo.circle(nodes[i].x, nodes[i].y, 6).stroke({
					color: primary,
					width: 1,
					alpha: .3
				});
				for (let j = i + 1; j < nodes.length; j++) {
					const dist = Math.hypot(nodes[i].x - nodes[j].x, nodes[i].y - nodes[j].y);
					if (dist < radius * .45) geo.moveTo(nodes[i].x, nodes[i].y).lineTo(nodes[j].x, nodes[j].y).stroke({
						color: primary,
						width: 1,
						alpha: .4 * (1 - dist / (radius * .45))
					});
				}
			}
		} else if (geoVariant === 11) {
			const moonR = radius * .4;
			geo.moveTo(0, -moonR);
			geo.arc(0, 0, moonR, -Math.PI / 2, Math.PI / 2, false);
			geo.quadraticCurveTo(-moonR * .4, 0, 0, -moonR);
			geo.fill({
				color: primary,
				alpha: .8
			});
			geo.circle(0, 0, moonR).stroke({
				color: primary,
				width: 1,
				alpha: .3
			});
			const orbitR = radius * .65;
			geo.circle(0, 0, orbitR).stroke({
				color: primary,
				width: 1,
				alpha: .2
			});
			for (let i = 0; i < 8; i++) {
				const angle = i / 8 * Math.PI * 2 - Math.PI / 2;
				const mx = Math.cos(angle) * orbitR;
				const my = Math.sin(angle) * orbitR;
				geo.circle(mx, my, 8).stroke({
					color: primary,
					width: 1,
					alpha: .5
				});
				if (i === 0) {} else if (i === 4) geo.circle(mx, my, 6).fill({
					color: primary,
					alpha: .8
				});
				else geo.moveTo(mx, my - 6).arc(mx, my, 6, -Math.PI / 2, Math.PI / 2, i > 4).lineTo(mx, my - 6).fill({
					color: primary,
					alpha: .5
				});
			}
			const drawStar = (sx, sy, sr) => {
				geo.moveTo(sx, sy - sr).lineTo(sx + sr * .2, sy - sr * .2).lineTo(sx + sr, sy).lineTo(sx + sr * .2, sy + sr * .2).lineTo(sx, sy + sr).lineTo(sx - sr * .2, sy + sr * .2).lineTo(sx - sr, sy).lineTo(sx - sr * .2, sy - sr * .2).fill({
					color: primary,
					alpha: .7
				});
			};
			drawStar(-radius * .4, -radius * .5, 12);
			drawStar(radius * .5, -radius * .3, 8);
			drawStar(-radius * .2, radius * .5, 15);
		} else if (geoVariant === 12) {
			const petalLen = radius * .5;
			const drawPetal = (angle, length, width, alpha) => {
				const cx = 0, cy = 0;
				const endX = cx + Math.cos(angle) * length;
				const endY = cy + Math.sin(angle) * length;
				const ctrlDist = length * .5;
				const lca = angle - width;
				const c1x = cx + Math.cos(lca) * ctrlDist;
				const c1y = cy + Math.sin(lca) * ctrlDist;
				const rca = angle + width;
				const c2x = cx + Math.cos(rca) * ctrlDist;
				const c2y = cy + Math.sin(rca) * ctrlDist;
				geo.moveTo(cx, cy);
				geo.quadraticCurveTo(c1x, c1y, endX, endY);
				geo.quadraticCurveTo(c2x, c2y, cx, cy);
				geo.stroke({
					color: primary,
					width: 1,
					alpha
				});
				if (alpha > .5) geo.fill({
					color: primary,
					alpha: alpha * .2
				});
			};
			for (let layer = 0; layer < 4; layer++) {
				const petals = 8 + layer * 4;
				const currentLen = petalLen * (1 - layer * .2);
				const currentWidth = .3 - layer * .05;
				const offset = layer * (Math.PI / petals);
				for (let i = 0; i < petals; i++) drawPetal(i / petals * Math.PI * 2 + offset, currentLen, currentWidth, .8 - layer * .15);
			}
			geo.circle(0, 0, radius * .08).stroke({
				color: primary,
				width: 2,
				alpha: .8
			});
			geo.circle(0, 0, radius * .03).fill({
				color: primary,
				alpha: .9
			});
			const stemR = radius * .65;
			for (let i = 0; i < 3; i++) {
				const startAngle = i / 3 * Math.PI * 2;
				geo.moveTo(Math.cos(startAngle) * stemR, Math.sin(startAngle) * stemR);
				geo.bezierCurveTo(Math.cos(startAngle + 1) * stemR * 1.2, Math.sin(startAngle + 1) * stemR * 1.2, Math.cos(startAngle + 2) * stemR * .8, Math.sin(startAngle + 2) * stemR * .8, Math.cos(startAngle + 3) * stemR, Math.sin(startAngle + 3) * stemR).stroke({
					color: primary,
					width: 1,
					alpha: .4
				});
				const lx = Math.cos(startAngle + 1.5) * stemR * 1.05;
				const ly = Math.sin(startAngle + 1.5) * stemR * 1.05;
				geo.circle(lx, ly, 4).fill({
					color: primary,
					alpha: .6
				});
			}
		} else if (geoVariant === 13) {
			const soflR = radius * .25;
			const drawIntersectingCircle = (cx, cy, alpha) => {
				geo.circle(cx, cy, soflR).stroke({
					color: primary,
					width: 1.5,
					alpha
				});
			};
			drawIntersectingCircle(0, 0, .35);
			for (let i = 0; i < 6; i++) {
				const angle = i / 6 * Math.PI * 2;
				drawIntersectingCircle(Math.cos(angle) * soflR, Math.sin(angle) * soflR, .2);
			}
			for (let i = 0; i < 12; i++) {
				const angle = i / 12 * Math.PI * 2;
				const dist = i % 2 === 0 ? soflR * 2 : soflR * Math.sqrt(3);
				const cx = Math.cos(angle) * dist;
				const cy = Math.sin(angle) * dist;
				geo.circle(cx, cy, soflR).stroke({
					color: secondary,
					width: 1,
					alpha: .1
				});
			}
			geo.circle(0, 0, soflR * 3).stroke({
				color: primary,
				width: 1.5,
				alpha: .2
			});
			geo.circle(0, 0, soflR * 3.1).stroke({
				color: secondary,
				width: 1,
				alpha: .08
			});
			for (let i = 0; i < 12; i++) {
				const angle = i / 12 * Math.PI * 2;
				geo.moveTo(Math.cos(angle) * soflR * .5, Math.sin(angle) * soflR * .5).lineTo(Math.cos(angle) * soflR * 3, Math.sin(angle) * soflR * 3).stroke({
					color: secondary,
					width: 1,
					alpha: .05
				});
			}
		} else if (geoVariant === 14) {
			const direction = seed % 2 === 0 ? 1 : -1;
			drawSonnetSolidCuboid(geo, radius * .18 * direction, radius * .03, radius * .62, radius * .7, radius * .22 * direction, -radius * .16, primary, .34);
			drawSonnetSolidCuboid(geo, -radius * .48 * direction, radius * .24, radius * .28, radius * .38, radius * .12 * direction, -radius * .09, primary, .24);
			drawSonnetSolidCuboid(geo, radius * .55 * direction, -radius * .3, radius * .2, radius * .26, radius * .09 * direction, -radius * .07, primary, .2);
		} else if (geoVariant === 15) {
			const direction = seed % 2 === 0 ? 1 : -1;
			drawSonnetTriangularPrism(geo, -radius * .12 * direction, radius * .02, radius * .72, radius * .68, radius * .18 * direction, -radius * .13, primary, .34);
			drawSonnetTriangularPrism(geo, radius * .48 * direction, radius * .26, radius * .28, radius * .25, -radius * .08 * direction, -radius * .06, primary, .22);
			drawSonnetTriangularPrism(geo, -radius * .5 * direction, -radius * .3, radius * .2, radius * .18, radius * .06 * direction, -radius * .05, primary, .18);
		} else if (geoVariant === 16) {
			const direction = seed % 2 === 0 ? 1 : -1;
			drawSonnetHexagonalPrism(geo, radius * .12 * direction, 0, radius * .68, radius * .72, radius * .2 * direction, -radius * .14, primary, .32);
			drawSonnetHexagonalPrism(geo, -radius * .48 * direction, radius * .27, radius * .25, radius * .28, radius * .07 * direction, -radius * .05, primary, .2);
			drawSonnetHexagonalPrism(geo, radius * .52 * direction, -radius * .3, radius * .18, radius * .2, -radius * .06 * direction, -radius * .045, primary, .17);
		} else if (geoVariant === 17) {
			const direction = seed % 2 === 0 ? 1 : -1;
			drawSonnetTrapezoidPrism(geo, radius * .12 * direction, radius * .04, radius * .3, radius * .68, radius * .62, radius * .18 * direction, -radius * .13, primary, .34);
			drawSonnetTrapezoidPrism(geo, -radius * .42 * direction, radius * .28, radius * .2, radius * .38, radius * .22, radius * .08 * direction, -radius * .06, primary, .21);
			drawSonnetTrapezoidPrism(geo, radius * .5 * direction, -radius * .3, radius * .2, radius * .12, radius * .22, -radius * .06 * direction, -radius * .05, primary, .18);
		} else drawAdditionalSonnetShotMg({
			target: geo,
			variant: geoVariant,
			radius,
			width,
			height,
			seed,
			primary,
			secondary
		});
		if (!([
			6,
			8,
			9,
			14,
			15,
			16,
			17,
			20,
			22,
			23
		].includes(geoVariant) || geoVariant >= 24)) geo.rotation = seed * 13 % 360 * (Math.PI / 180);
		else if (geoVariant === 8) geo.rotation = resolveSonnetHudRotationQuarterTurns(seed) * (Math.PI / 2);
		container.addChild(geo.display);
		fixedGeoLayer = new Container();
		fixedGeoParts = buildSonnetFixedGeo({
			pixi,
			layer: fixedGeoLayer,
			variant: resolveSonnetFixedGeoVariant(seed),
			radius,
			seed,
			primary,
			secondary
		});
		container.addChild(fixedGeoLayer);
	} else if (kind === "editorial-column") {
		for (let i = 1; i <= 6; i++) {
			const x = -hw + width * (i / 7);
			bg.moveTo(x, -hh).lineTo(x, hh).stroke({
				color: primary,
				width: 1,
				alpha: .15
			});
		}
		for (let i = 1; i <= 4; i++) {
			const y = -hh + height * (i / 5);
			bg.moveTo(-hw, y).lineTo(hw, y).stroke({
				color: primary,
				width: 1,
				alpha: .15
			});
		}
		bg.rect(-hw + width * .2, -hh + height * .2, width * .6, height * .6).stroke({
			color: primary,
			width: 4,
			alpha: .5
		});
	} else for (let i = 0; i < 5; i++) {
		const size = 10 + seed % (i + 1) * 5;
		bg.rect(-hw + width * (.2 + (seed * 11 + i) % 60 / 100), -hh + height * (.2 + (seed * 17 + i) % 60 / 100), size, size).fill({
			color: primary,
			alpha: .4
		});
	}
	container.bg = bg;
	container.bgLayer = bg.display;
	if (geo) {
		container.geo = geo;
		container.geoLayer = geo.display;
	}
	container.fixedGeoParts = fixedGeoParts;
	container.fixedGeoLayer = fixedGeoLayer;
	container.addChild(bg.display);
	const decor = buildSonnetBackgroundDecor({
		pixi,
		kind,
		width,
		height,
		seed,
		primary,
		secondary,
		iconTextures: Array.from(iconTextures.values())
	});
	const particleLayer = decor.layer;
	const iconAnimations = decor.iconAnimations;
	let smoothedIconAudio = 0;
	iconAnimations.forEach((icon, index) => {
		icon.entryPhase = resolveSonnetIconEntryPhase(index, iconAnimations.length);
	});
	container.addChild(particleLayer);
	container.particleLayer = particleLayer;
	container.decorVariant = resolveSonnetBackgroundDecorVariant(seed);
	container.updateTime = (time, cues, startTime, endTime, audioBass = 0, audioPower = 0, audioVocal = 0) => {
		let targetFinishTime = endTime;
		if (cues.length > 0) {
			const lastWordStart = cues[cues.length - 1].at;
			targetFinishTime = Math.max(lastWordStart, startTime + (endTime - startTime) * .95);
		} else targetFinishTime = startTime + (endTime - startTime) * .95;
		targetFinishTime = Math.min(endTime, targetFinishTime);
		const drawDuration = Math.max(1, targetFinishTime - startTime);
		const rawProgress = Math.min(1, Math.max(0, (time - startTime) / drawDuration));
		const c = container;
		if (c.geo) c.geo.update(rawProgress);
		if (c.bg) c.bg.update(rawProgress);
		if (c.fixedGeoParts) for (const part of c.fixedGeoParts) part.update(rawProgress);
		const onsetPop = smartBeatEnabled && isBeatFxReady();
		const onsetK = onsetPop ? resolveSonnetIconOnsetPop(time, cues) : 0;
		const onsetScale = onsetPop ? resolveSonnetIconPopScale(onsetK) : 1;
		if (!onsetPop) {
			const audioEnergy = normalizeAudioLevel(audioBass) * .34 + normalizeAudioLevel(audioVocal) * .52 + normalizeAudioLevel(audioPower) * .14;
			const gatedEnergy = Math.max(0, (audioEnergy - .08) / .92);
			const targetIconAudio = Math.min(1, Math.pow(gatedEnergy, .68) * 1.35);
			const smoothing = targetIconAudio > smoothedIconAudio ? .34 : .16;
			smoothedIconAudio += (targetIconAudio - smoothedIconAudio) * smoothing;
		}
		const sceneDuration = Math.max(.01, endTime - startTime);
		iconAnimations.forEach((icon) => {
			const entryDuration = resolveSonnetIconEntryDuration(sceneDuration, icon.preferredDuration);
			const entryDelay = resolveSonnetIconEntryDelay(icon.entryPhase, sceneDuration, entryDuration);
			const entryProgress = Math.min(1, Math.max(0, (time - startTime - entryDelay) / entryDuration));
			const entryEased = 1 - Math.pow(1 - entryProgress, 3);
			const loopPulse = (Math.sin((time - startTime) * Math.PI * .7 + icon.phase) + 1) * .5;
			const audioScale = onsetPop ? onsetScale : 1 + smoothedIconAudio * .42;
			const loopScale = 1 + loopPulse * .025;
			const alphaLift = onsetPop ? .86 + onsetK * .24 : .72 + smoothedIconAudio * .38;
			icon.node.alpha = Math.min(1, icon.baseAlpha * entryEased * (alphaLift + loopPulse * .03));
			icon.node.scale.set(icon.baseScale * (.72 + entryEased * .28) * audioScale * loopScale);
		});
	};
	return container;
};
//#endregion
//#region src/components/visualizer/sonnet/sonnetTypographyRoles.ts
var isSonnetEmphasisRole = (role) => role === "hero" || role === "semi-hero";
/** Uses Sonnet's designed role weights in auto mode, or the user's global manual override. */
var resolveSonnetRoleFontWeight = (configuredFontWeight, role) => {
	const manualWeight = normalizeFontWeight(configuredFontWeight);
	if (manualWeight !== null) return manualWeight;
	if (isSonnetEmphasisRole(role)) return 900;
	return role === "decoration" ? 300 : 700;
};
var getSonnetVisibleSegmentLength = (segment) => segment.graphemes.filter((item) => item.char.trim().length > 0).length;
var scoreSonnetHeroSegment = (segment) => {
	return Math.min(getSonnetVisibleSegmentLength(segment), 8) * 14 + Math.min(2.5, Math.max(0, segment.endTime - segment.startTime)) * 18;
};
var findSonnetHeroSegmentIndex = (segments) => {
	let bestIndex = segments.findIndex((segment) => segment.isWordLike);
	let bestScore = -Infinity;
	segments.forEach((segment, index) => {
		if (!segment.isWordLike || getSonnetVisibleSegmentLength(segment) === 0) return;
		const score = scoreSonnetHeroSegment(segment);
		if (score > bestScore) {
			bestScore = score;
			bestIndex = index;
		}
	});
	return Math.max(0, bestIndex);
};
var SEMI_HERO_MIN_GAP = 2;
var SEMI_HERO_MIN_VISIBLE_LENGTH = 2;
var SEMI_HERO_MIN_LINE_WORDS = 4;
var SEMI_HERO_SCORE_RATIO = .35;
var SEMI_HERO_MULTI_WORD_COUNT = 9;
var findSonnetSemiHeroSegmentIndices = (segments, heroIndex) => {
	const hero = segments[heroIndex];
	if (!hero) return [];
	const wordLikeCount = segments.filter((segment) => segment.isWordLike && getSonnetVisibleSegmentLength(segment) > 0).length;
	if (wordLikeCount < SEMI_HERO_MIN_LINE_WORDS) return [];
	const threshold = scoreSonnetHeroSegment(hero) * SEMI_HERO_SCORE_RATIO;
	const candidates = segments.map((segment, index) => ({
		segment,
		index
	})).filter(({ segment, index }) => index !== heroIndex && segment.isWordLike && getSonnetVisibleSegmentLength(segment) >= SEMI_HERO_MIN_VISIBLE_LENGTH && Math.abs(index - heroIndex) >= SEMI_HERO_MIN_GAP && scoreSonnetHeroSegment(segment) >= threshold);
	if (candidates.length === 0) return [];
	const bestOf = (list) => list.reduce((best, item) => !best || scoreSonnetHeroSegment(item.segment) > scoreSonnetHeroSegment(best.segment) ? item : best, null);
	const heroLeansEarly = heroIndex <= (segments.length - 1) / 2;
	const primarySide = candidates.filter(({ index }) => heroLeansEarly ? index > heroIndex : index < heroIndex);
	const secondarySide = candidates.filter(({ index }) => heroLeansEarly ? index < heroIndex : index > heroIndex);
	const picks = [];
	const primary = bestOf(primarySide) ?? bestOf(secondarySide);
	if (primary) picks.push(primary.index);
	if (wordLikeCount >= SEMI_HERO_MULTI_WORD_COUNT && primary) {
		const secondary = bestOf(secondarySide.filter(({ index }) => Math.abs(index - primary.index) >= SEMI_HERO_MIN_GAP));
		if (secondary) picks.push(secondary.index);
	}
	return picks.sort((first, second) => first - second);
};
//#endregion
//#region src/components/visualizer/sonnet/sonnetPosterBlocksLayout.ts
var clamp$2 = (value, min, max) => Math.min(max, Math.max(min, value));
var partitionFlowItems = (boxes) => {
	const items = [];
	let group = [];
	boxes.forEach((box) => {
		if (box.isHero || box.isSemiHero) {
			if (group.length > 0) items.push({
				kind: "group",
				group
			});
			group = [];
			items.push({
				kind: "zone",
				zone: box
			});
		} else group.push(box);
	});
	if (group.length > 0) items.push({
		kind: "group",
		group
	});
	return items;
};
var flowToScreen = (space, rect, canvas) => {
	if (space.orientation === "horizontal") return {
		x: canvas.x + rect.u,
		y: canvas.y + rect.v,
		width: rect.uSize,
		height: rect.vSize
	};
	return {
		x: canvas.x + canvas.width - rect.v - rect.vSize,
		y: canvas.y + rect.u,
		width: rect.vSize,
		height: rect.uSize
	};
};
var attemptFlowLayout = (boxes, space, globalScale, chipGap, lineGap, seed) => {
	const items = partitionFlowItems(boxes);
	const placements = [];
	const floats = [];
	let vCursor = 0;
	let ownBandOnEndSide = (seed >> 1 & 1) === 1;
	const measure = (box) => {
		const useVertical = space.orientation === "vertical" && typeof box.verticalMeasuredWidth === "number" && typeof box.verticalMeasuredHeight === "number" && typeof box.verticalFontScale === "number";
		return {
			useVertical,
			baseScale: useVertical ? box.verticalFontScale : box.fontScale,
			width: (useVertical ? box.verticalMeasuredWidth : box.measuredWidth) * globalScale,
			height: (useVertical ? box.verticalMeasuredHeight : box.measuredHeight) * globalScale
		};
	};
	const toFlowSize = (width, height) => space.orientation === "horizontal" ? {
		uSize: width,
		vSize: height
	} : {
		uSize: height,
		vSize: width
	};
	const pruneFloats = () => {
		for (let index = floats.length - 1; index >= 0; index--) if (floats[index].vBottom <= vCursor) floats.splice(index, 1);
	};
	items.forEach((item, itemIndex) => {
		pruneFloats();
		if (item.kind === "group") {
			const reservedU = floats.reduce((sum, entry) => sum + entry.extent, 0);
			const capacity = Math.max(chipGap * 2, space.u - reservedU);
			const uStart = reservedU;
			const chips = item.group.map((box) => {
				const dims = measure(box);
				const flow = toFlowSize(dims.width, dims.height);
				return {
					box,
					dims,
					uSize: flow.uSize,
					vSize: flow.vSize,
					shrink: 1
				};
			});
			let line = [];
			let lineUsedU = 0;
			const flushLine = () => {
				if (line.length === 0) return;
				const lineV = Math.max(...line.map((chip) => chip.vSize * chip.shrink));
				const leftover = capacity - lineUsedU;
				const spread = line.length > 1 && leftover > 0 ? Math.min(leftover / (line.length - 1), chipGap * 2.5) : 0;
				let uCursor = uStart;
				line.forEach((chip) => {
					const finalScale = chip.dims.baseScale * globalScale * chip.shrink;
					placements.push({
						box: chip.box,
						rect: {
							u: uCursor,
							v: vCursor,
							uSize: chip.uSize * chip.shrink,
							vSize: chip.vSize * chip.shrink
						},
						scale: finalScale,
						vertical: chip.dims.useVertical
					});
					uCursor += chip.uSize * chip.shrink + chipGap + spread;
				});
				vCursor += lineV + lineGap;
				pruneFloats();
				line = [];
				lineUsedU = 0;
			};
			chips.forEach((chip) => {
				if (lineUsedU + (line.length > 0 ? chipGap : 0) + chip.uSize > capacity && line.length > 0) flushLine();
				if (chip.uSize > capacity) {
					chip.shrink = Math.max(.5, capacity / chip.uSize);
					lineUsedU = 0;
					line.push(chip);
					flushLine();
					return;
				}
				lineUsedU += (line.length > 0 ? chipGap : 0) + chip.uSize;
				line.push(chip);
			});
			flushLine();
			return;
		}
		const zone = item.zone;
		vCursor = Math.max(vCursor, ...floats.map((entry) => entry.vBottom), 0);
		floats.length = 0;
		const dims = measure(zone);
		const flow = toFlowSize(dims.width, dims.height);
		const followedByGroup = items[itemIndex + 1]?.kind === "group";
		const zoneShrink = Math.min(1, space.u * (followedByGroup ? .62 : .9) / flow.uSize, space.v * .66 / flow.vSize);
		const uSize = flow.uSize * zoneShrink;
		const vSize = flow.vSize * zoneShrink;
		const u = items.length === 1 ? (space.u - uSize) / 2 : followedByGroup ? 0 : ownBandOnEndSide ? space.u - uSize : 0;
		placements.push({
			box: zone,
			rect: {
				u,
				v: vCursor,
				uSize,
				vSize
			},
			scale: dims.baseScale * globalScale * zoneShrink,
			vertical: dims.useVertical
		});
		if (followedByGroup) floats.push({
			extent: uSize + chipGap,
			vBottom: vCursor + vSize + lineGap
		});
		else {
			vCursor += vSize + lineGap;
			ownBandOnEndSide = !ownBandOnEndSide;
		}
	});
	return {
		placements,
		vTotal: placements.reduce((max, placement) => Math.max(max, placement.rect.v + placement.rect.vSize), 0)
	};
};
var layoutSonnetPosterBlocks = (boxes, width, height, baseFontSize, seed = 0) => {
	if (boxes.length === 0) return {
		placements: [],
		width: 0,
		height: 0,
		gap: 0
	};
	const gap = clamp$2(baseFontSize * .35, 16, 40);
	const chipGap = gap;
	const lineGap = gap * 1.15;
	const canvas = {
		x: -width * .42,
		y: -height * .4,
		width: width * .84,
		height: height * .8
	};
	const orientation = seed % 2 === 0 ? "horizontal" : "vertical";
	const space = orientation === "horizontal" ? {
		orientation,
		u: canvas.width,
		v: canvas.height
	} : {
		orientation,
		u: canvas.height,
		v: canvas.width
	};
	let attempt = attemptFlowLayout(boxes, space, 1, chipGap, lineGap, seed);
	for (const globalScale of [
		.92,
		.84,
		.76,
		.68,
		.6,
		.52
	]) {
		if (attempt.vTotal <= space.v + .5) break;
		attempt = attemptFlowLayout(boxes, space, globalScale, chipGap, lineGap, seed);
	}
	if (attempt.vTotal > space.v) {
		const fitScale = space.v / attempt.vTotal;
		attempt.placements.forEach((placement) => {
			placement.rect.u *= fitScale;
			placement.rect.v *= fitScale;
			placement.rect.uSize *= fitScale;
			placement.rect.vSize *= fitScale;
			placement.scale *= fitScale;
		});
		attempt.vTotal = space.v;
	}
	const vShift = Math.max(0, (space.v - attempt.vTotal) / 2);
	attempt.placements.forEach((placement) => {
		const { box } = placement;
		const rect = {
			...placement.rect,
			v: placement.rect.v + vShift
		};
		const screen = flowToScreen(space, rect, canvas);
		box.fontScale = placement.scale;
		box.measuredWidth = screen.width;
		box.measuredHeight = screen.height;
		box.x = screen.x + screen.width / 2;
		box.y = screen.y + screen.height / 2;
		box.rotation = 0;
		box.vertical = placement.vertical;
		if (placement.vertical && box.verticalDisplayText) box.displayText = box.verticalDisplayText;
		box.layoutDirection = orientation === "vertical" ? "vertical" : "horizontal";
		if (orientation === "horizontal") {
			box.enterX = (screen.x + screen.width / 2 < 0 ? -1 : 1) * Math.min(28, baseFontSize * .45);
			box.enterY = Math.min(18, baseFontSize * .25);
		} else {
			box.enterX = Math.min(18, baseFontSize * .25);
			box.enterY = (screen.y + screen.height / 2 < 0 ? -1 : 1) * Math.min(28, baseFontSize * .45);
		}
	});
	return {
		placements: boxes,
		width: canvas.width,
		height: canvas.height,
		gap
	};
};
//#endregion
//#region src/components/visualizer/sonnet/sonnetShotFlowLayouts.ts
var clamp$1 = (value, min, max) => Math.min(max, Math.max(min, value));
var resolveSonnetFlowGaps = (baseFontSize) => {
	const flowGap = clamp$1(baseFontSize * .35, 16, 40);
	return {
		flowGap,
		stackGap: Math.max(24, flowGap * 1.35)
	};
};
var placeWithGlobalFit = (ctx, place) => {
	const snapshot = ctx.boxes.map((box) => ({
		fontScale: box.fontScale,
		measuredWidth: box.measuredWidth,
		measuredHeight: box.measuredHeight
	}));
	const safeHalfW = ctx.width * .48;
	const safeHalfH = ctx.height * .46;
	for (const globalScale of [
		1,
		.92,
		.84,
		.76,
		.68,
		.6,
		.52
	]) {
		ctx.boxes.forEach((box, index) => {
			box.fontScale = snapshot[index].fontScale * globalScale;
			box.measuredWidth = snapshot[index].measuredWidth * globalScale;
			box.measuredHeight = snapshot[index].measuredHeight * globalScale;
		});
		place(globalScale);
		if (ctx.boxes.every((box) => Math.abs(box.x) + box.measuredWidth / 2 <= safeHalfW + .5 && Math.abs(box.y) + box.measuredHeight / 2 <= safeHalfH + .5)) return;
	}
};
var layoutQuietTableau = (ctx, variant) => {
	const { boxes, heroIndex, height, stackGap } = ctx;
	const heroBox = boxes[heroIndex];
	const horizontalCard = variant === 2 || variant === 3;
	boxes.forEach((box) => {
		box.layoutDirection = horizontalCard ? "horizontal" : "vertical";
	});
	const safeHalfH = height * .46;
	placeWithGlobalFit(ctx, () => {
		heroBox.x = 0;
		heroBox.y = horizontalCard ? 0 : -height * .1;
		const stagger = variant === 3 ? 70 : 0;
		const columnStep = Math.max(...boxes.map((box) => box.measuredWidth)) + stackGap + stagger;
		const xFor = (box, index) => {
			if (variant === 1) return heroBox.x - heroBox.measuredWidth / 2 + box.measuredWidth / 2;
			if (variant === 3) return heroBox.x + (index % 2 === 0 ? 1 : -1) * 35;
			return heroBox.x;
		};
		let column = 0;
		let currentY = heroBox.y - heroBox.measuredHeight / 2 - stackGap;
		for (let i = heroIndex - 1; i >= 0; i--) {
			const box = boxes[i];
			if (currentY - box.measuredHeight < -safeHalfH) {
				column += 1;
				currentY = safeHalfH;
			}
			box.x = xFor(box, i) + column * columnStep;
			box.y = currentY - box.measuredHeight / 2;
			currentY -= box.measuredHeight + stackGap;
			if (variant === 1) {
				box.enterX = 20;
				box.enterY = 0;
			} else if (variant === 3) {
				box.enterX = box.x > heroBox.x ? 30 : -30;
				box.enterY = 0;
			} else {
				box.enterX = 0;
				box.enterY = 20;
			}
		}
		column = 0;
		currentY = heroBox.y + heroBox.measuredHeight / 2 + stackGap;
		for (let i = heroIndex + 1; i < boxes.length; i++) {
			const box = boxes[i];
			if (currentY + box.measuredHeight > safeHalfH) {
				column += 1;
				currentY = -safeHalfH;
			}
			box.x = xFor(box, i) - column * columnStep;
			box.y = currentY + box.measuredHeight / 2;
			currentY += box.measuredHeight + stackGap;
			if (variant === 1) {
				box.enterX = -20;
				box.enterY = 0;
			} else if (variant === 3) {
				box.enterX = box.x > heroBox.x ? 30 : -30;
				box.enterY = 0;
			} else {
				box.enterX = 0;
				box.enterY = -20;
			}
		}
	});
};
var layoutTrackingRibbon = (ctx, variant) => {
	const { boxes, heroIndex, flowGap } = ctx;
	const heroBox = boxes[heroIndex];
	boxes.forEach((box) => {
		box.layoutDirection = "horizontal";
	});
	placeWithGlobalFit(ctx, () => {
		heroBox.x = 0;
		heroBox.y = 0;
		const alignY = (box, index) => variant === 1 ? heroBox.y + heroBox.measuredHeight / 2 - box.measuredHeight / 2 : variant === 2 ? heroBox.y - heroBox.measuredHeight / 2 + box.measuredHeight / 2 : heroBox.y + (index % 2 === 0 ? 10 : -10);
		const enter = variant === 2 ? 20 : 30;
		let currentX = heroBox.x - heroBox.measuredWidth / 2 - flowGap;
		for (let i = heroIndex - 1; i >= 0; i--) {
			const box = boxes[i];
			box.x = currentX - box.measuredWidth / 2;
			box.y = alignY(box, i);
			currentX -= box.measuredWidth + flowGap;
			box.enterX = enter;
			box.enterY = 0;
		}
		currentX = heroBox.x + heroBox.measuredWidth / 2 + flowGap;
		for (let i = heroIndex + 1; i < boxes.length; i++) {
			const box = boxes[i];
			box.x = currentX + box.measuredWidth / 2;
			box.y = alignY(box, i);
			currentX += box.measuredWidth + flowGap;
			box.enterX = -enter;
			box.enterY = 0;
		}
	});
};
var layoutEditorialColumn = (ctx, variant, secondaryHeroIndex) => {
	const { boxes, heroIndex, width, height, flowGap, stackGap } = ctx;
	const heroBox = boxes[heroIndex];
	if (variant === 0) {
		boxes.forEach((box) => {
			box.layoutDirection = "vertical";
		});
		placeWithGlobalFit(ctx, () => {
			heroBox.x = -width * .15;
			heroBox.y = 0;
			let currentY = heroBox.y - heroBox.measuredHeight / 2 + stackGap * .5;
			for (let i = 0; i < heroIndex; i++) {
				const box = boxes[i];
				box.x = heroBox.x + heroBox.measuredWidth / 2 + flowGap + box.measuredWidth / 2;
				box.y = currentY + box.measuredHeight / 2;
				currentY += box.measuredHeight + stackGap;
				box.enterX = -20;
				box.enterY = 0;
			}
			currentY = heroBox.y - heroBox.measuredHeight / 2 + stackGap * .5;
			for (let i = heroIndex + 1; i < boxes.length; i++) {
				const box = boxes[i];
				box.x = heroBox.x - heroBox.measuredWidth / 2 - flowGap - box.measuredWidth / 2;
				box.y = currentY + box.measuredHeight / 2;
				currentY += box.measuredHeight + stackGap;
				box.enterX = 20;
				box.enterY = 0;
			}
		});
	} else if (variant === 1) {
		boxes.forEach((box) => {
			box.layoutDirection = "vertical";
		});
		placeWithGlobalFit(ctx, () => {
			const rightEdge = width * .28;
			const safeHalfH = height * .46;
			const railStep = Math.max(...boxes.map((box) => box.measuredWidth)) + stackGap;
			const totalHeight = boxes.reduce((sum, box) => sum + box.measuredHeight, 0) + stackGap * (boxes.length - 1);
			if (boxes.reduce((sum, box) => sum + box.measuredHeight, 0) * .52 + stackGap * (boxes.length - 1) <= safeHalfH * 2) {
				let currentY = -totalHeight / 2;
				boxes.forEach((box) => {
					box.x = rightEdge - box.measuredWidth / 2;
					box.y = currentY + box.measuredHeight / 2;
					currentY += box.measuredHeight + stackGap;
					box.enterX = 20;
					box.enterY = 0;
				});
				return;
			}
			let rail = 0;
			let currentY = -safeHalfH;
			boxes.forEach((box) => {
				if (currentY + box.measuredHeight > safeHalfH) {
					rail += 1;
					currentY = -safeHalfH;
				}
				box.x = rightEdge - rail * railStep - box.measuredWidth / 2;
				box.y = currentY + box.measuredHeight / 2;
				currentY += box.measuredHeight + stackGap;
				box.enterX = 20;
				box.enterY = 0;
			});
		});
	} else if (variant === 2) {
		boxes.forEach((box) => {
			box.layoutDirection = "horizontal";
		});
		placeWithGlobalFit(ctx, () => {
			heroBox.x = 0;
			heroBox.y = -height * .25;
			const before = boxes.slice(0, heroIndex);
			const after = boxes.slice(heroIndex + 1);
			if (before.length > 0) {
				const kickerHeight = Math.max(...before.map((box) => box.measuredHeight));
				const kickerWidth = before.reduce((sum, box) => sum + box.measuredWidth, 0) + flowGap * (before.length - 1);
				const kickerY = heroBox.y - heroBox.measuredHeight / 2 - stackGap - kickerHeight / 2;
				let currentX = heroBox.x - kickerWidth / 2;
				before.forEach((box) => {
					box.x = currentX + box.measuredWidth / 2;
					box.y = kickerY;
					currentX += box.measuredWidth + flowGap;
					box.enterX = 0;
					box.enterY = -20;
				});
			}
			const leftAnchor = heroBox.x - heroBox.measuredWidth * .25 - flowGap;
			const rightAnchor = heroBox.x + heroBox.measuredWidth * .25 + flowGap;
			let currentY = heroBox.y + heroBox.measuredHeight / 2 + stackGap;
			for (let pair = 0; pair < after.length; pair += 2) {
				const left = after[pair];
				const right = after[pair + 1];
				const rowHeight = Math.max(left.measuredHeight, right?.measuredHeight ?? 0);
				left.x = leftAnchor - left.measuredWidth / 2;
				left.y = currentY + left.measuredHeight / 2;
				left.enterX = -20;
				left.enterY = 0;
				if (right) {
					right.x = rightAnchor + right.measuredWidth / 2;
					right.y = currentY + right.measuredHeight / 2;
					right.enterX = 20;
					right.enterY = 0;
				}
				currentY += rowHeight + stackGap;
			}
		});
	} else if (variant === 3) {
		boxes.forEach((box) => {
			box.layoutDirection = "horizontal";
		});
		placeWithGlobalFit(ctx, () => {
			heroBox.x = 0;
			heroBox.y = 0;
			const firstHero = Math.min(heroIndex, secondaryHeroIndex);
			const line1 = boxes.slice(0, firstHero + 1);
			const line2 = boxes.slice(firstHero + 1);
			const line1Height = Math.max(...line1.map((box) => box.measuredHeight));
			const line2Height = Math.max(...line2.map((box) => box.measuredHeight));
			const totalHeight = line1Height + stackGap + line2Height;
			const line1Y = heroBox.y - totalHeight / 2 + line1Height / 2;
			const line2Y = line1Y + line1Height / 2 + stackGap + line2Height / 2;
			const layLine = (line, lineY, enterX) => {
				const lineWidth = line.reduce((sum, box) => sum + box.measuredWidth, 0) + flowGap * (line.length - 1);
				let currentX = -lineWidth / 2;
				line.forEach((box) => {
					box.x = currentX + box.measuredWidth / 2;
					box.y = lineY;
					currentX += box.measuredWidth + flowGap;
					box.enterX = enterX;
					box.enterY = 0;
				});
				return lineWidth;
			};
			const line1Width = layLine(line1, line1Y, 30);
			const line2Width = layLine(line2, line2Y, -30);
			const offsetAmount = Math.max(line1Width, line2Width) * .12;
			line1.forEach((box) => {
				box.x -= offsetAmount;
			});
			line2.forEach((box) => {
				box.x += offsetAmount;
			});
		});
	} else if (variant === 4) {
		boxes.forEach((box, index) => {
			box.layoutDirection = index === heroIndex ? "vertical" : "horizontal";
		});
		placeWithGlobalFit(ctx, () => {
			const heroOnRight = heroIndex === boxes.length - 1;
			const blockLeft = -width * .4;
			const blockRight = width * .4;
			let currentY = -height * .34;
			const flowWords = (indices, regionFor) => {
				let [left, right] = regionFor(currentY);
				let currentX = left;
				let rowHeight = 0;
				indices.forEach((index) => {
					const box = boxes[index];
					if (currentX > left && currentX + box.measuredWidth > right) {
						currentY += rowHeight + stackGap;
						[left, right] = regionFor(currentY);
						currentX = left;
						rowHeight = 0;
					}
					box.x = currentX + box.measuredWidth / 2;
					box.y = currentY + box.measuredHeight / 2;
					box.enterX = heroOnRight ? -25 : 25;
					box.enterY = 0;
					currentX += box.measuredWidth + flowGap;
					rowHeight = Math.max(rowHeight, box.measuredHeight);
				});
				if (indices.length > 0) currentY += rowHeight;
			};
			const beforeIndices = boxes.slice(0, heroIndex).map((box) => box.index);
			const afterIndices = boxes.slice(heroIndex + 1).map((box) => box.index);
			flowWords(beforeIndices, () => [blockLeft, blockRight]);
			currentY += stackGap;
			const pillarLeft = heroOnRight ? blockRight - heroBox.measuredWidth : blockLeft;
			heroBox.x = pillarLeft + heroBox.measuredWidth / 2;
			heroBox.y = currentY + heroBox.measuredHeight / 2;
			const pillarBottom = currentY + heroBox.measuredHeight + stackGap;
			const besideLeft = heroOnRight ? blockLeft : pillarLeft + heroBox.measuredWidth + flowGap;
			const besideRight = heroOnRight ? pillarLeft - flowGap : blockRight;
			flowWords(afterIndices, (rowTop) => rowTop < pillarBottom - .5 ? [besideLeft, besideRight] : [blockLeft, blockRight]);
		});
	}
};
var layoutFragmentCollage = (ctx, variant) => {
	const { boxes, heroIndex, flowGap, stackGap } = ctx;
	const heroBox = boxes[heroIndex];
	const rectSeparation = (a, b) => Math.max(Math.max(a.left - b.right, b.left - a.right), Math.max(a.top - b.bottom, b.top - a.bottom));
	boxes.forEach((box, index) => {
		if (index === heroIndex) return;
		if (Math.abs(Math.round(box.rotation / (Math.PI / 2)) % 2) === 1) {
			const rotatedWidth = box.measuredHeight;
			box.measuredHeight = box.measuredWidth;
			box.measuredWidth = rotatedWidth;
		}
		box.rotation = 0;
	});
	placeWithGlobalFit(ctx, (globalScale) => {
		heroBox.x = 0;
		heroBox.y = 0;
		const baseRadius = Math.hypot(heroBox.measuredWidth, heroBox.measuredHeight) / 2 + stackGap;
		const count = Math.max(1, boxes.length - 1);
		const squash = .65;
		const placed = [{
			left: heroBox.x - heroBox.measuredWidth / 2,
			right: heroBox.x + heroBox.measuredWidth / 2,
			top: heroBox.y - heroBox.measuredHeight / 2,
			bottom: heroBox.y + heroBox.measuredHeight / 2
		}];
		let angle = Math.PI / 4;
		let supportIndex = 0;
		for (let i = 0; i < boxes.length; i++) {
			if (i === heroIndex) continue;
			const box = boxes[i];
			let radius = baseRadius;
			if (variant === 1) radius += (35 + supportIndex / count * 150) * globalScale;
			else if (variant === 2) radius += (supportIndex % 2 === 1 ? 140 : 50) * globalScale;
			else radius += (45 + supportIndex * 23 % 90) * globalScale;
			supportIndex += 1;
			let candidate = angle;
			let rect = {
				left: 0,
				right: 0,
				top: 0,
				bottom: 0
			};
			let resolvedRadius = radius;
			let placedClear = false;
			for (let ring = 0; ring < 14 && !placedClear; ring += 1) {
				for (let attempt = 0; attempt < 400; attempt++) {
					rect = {
						left: Math.cos(candidate) * resolvedRadius - box.measuredWidth / 2,
						right: Math.cos(candidate) * resolvedRadius + box.measuredWidth / 2,
						top: Math.sin(candidate) * resolvedRadius * squash - box.measuredHeight / 2,
						bottom: Math.sin(candidate) * resolvedRadius * squash + box.measuredHeight / 2
					};
					if (placed.every((entry) => rectSeparation(entry, rect) >= flowGap)) {
						placedClear = true;
						break;
					}
					candidate += .07;
				}
				if (!placedClear) resolvedRadius += (36 + ring * 12) * globalScale;
			}
			angle = candidate + .02;
			placed.push(rect);
			box.x = heroBox.x + Math.cos(candidate) * resolvedRadius;
			box.y = heroBox.y + Math.sin(candidate) * resolvedRadius * squash;
			box.layoutDirection = Math.abs(Math.cos(candidate)) >= Math.abs(Math.sin(candidate)) ? "vertical" : "horizontal";
			box.enterX = Math.cos(candidate) * -60;
			box.enterY = Math.sin(candidate) * -60;
		}
	});
};
var layoutCrossStack = (ctx) => {
	const { boxes, heroIndex, height, flowGap, stackGap } = ctx;
	const heroBox = boxes[heroIndex];
	const topCount = Math.floor(heroIndex / 2);
	const afterCount = boxes.length - 1 - heroIndex;
	const rightCount = Math.ceil(afterCount / 2);
	const fillColumn = (column) => {
		if (column.length === 0) return 0;
		const available = Math.max(0, height * .46 - heroBox.measuredHeight / 2 - stackGap);
		if (available <= 0) return 0;
		const gaps = stackGap * (column.length - 1);
		const contentHeight = column.reduce((sum, box) => sum + box.measuredHeight, 0);
		const target = available * .72;
		if (contentHeight + gaps < target) {
			const boost = Math.min(2.2, (target - gaps) / Math.max(1, contentHeight));
			column.forEach((box) => {
				const capped = Math.min(boost, heroBox.fontScale * .6 / box.fontScale);
				if (capped > 1.05) {
					box.fontScale *= capped;
					box.measuredWidth *= capped;
					box.measuredHeight *= capped;
				}
			});
		}
		if (column.length < 2) return 0;
		const grown = column.reduce((sum, box) => sum + box.measuredHeight, 0);
		const pitch = (available * .95 - grown) / (column.length - 1);
		return Math.max(0, Math.min(stackGap * 2, pitch - stackGap));
	};
	placeWithGlobalFit(ctx, () => {
		heroBox.x = 0;
		heroBox.y = 0;
		const topStretch = fillColumn(boxes.slice(0, topCount));
		const bottomStretch = fillColumn(boxes.slice(heroIndex + rightCount + 1));
		let currentX = heroBox.x - heroBox.measuredWidth / 2 - stackGap;
		for (let i = heroIndex - 1; i >= topCount; i--) {
			const box = boxes[i];
			box.layoutDirection = "horizontal";
			box.x = currentX - box.measuredWidth / 2;
			box.y = heroBox.y + (i % 2 === 0 ? 10 : -10);
			currentX -= box.measuredWidth + flowGap;
			box.enterX = -30;
			box.enterY = 0;
		}
		let currentY = heroBox.y - heroBox.measuredHeight / 2 - stackGap;
		for (let i = topCount - 1; i >= 0; i--) {
			const box = boxes[i];
			box.layoutDirection = "vertical";
			box.x = heroBox.x + (i % 2 === 0 ? 15 : -15);
			box.y = currentY - box.measuredHeight / 2;
			currentY -= box.measuredHeight + stackGap + topStretch;
			box.enterX = 0;
			box.enterY = -30;
		}
		currentX = heroBox.x + heroBox.measuredWidth / 2 + stackGap;
		for (let i = heroIndex + 1; i <= heroIndex + rightCount; i++) {
			const box = boxes[i];
			box.layoutDirection = "horizontal";
			box.x = currentX + box.measuredWidth / 2;
			box.y = heroBox.y + (i % 2 === 0 ? 10 : -10);
			currentX += box.measuredWidth + flowGap;
			box.enterX = 30;
			box.enterY = 0;
		}
		currentY = heroBox.y + heroBox.measuredHeight / 2 + stackGap;
		for (let i = heroIndex + rightCount + 1; i < boxes.length; i++) {
			const box = boxes[i];
			box.layoutDirection = "vertical";
			box.x = heroBox.x + (i % 2 === 0 ? 15 : -15);
			box.y = currentY + box.measuredHeight / 2;
			currentY += box.measuredHeight + stackGap + bottomStretch;
			box.enterX = 0;
			box.enterY = 30;
		}
	});
};
//#endregion
//#region src/components/visualizer/sonnet/sonnetTypographyLayout.ts
var isSonnetLayoutSegment = (segment) => segment.text.trim().length > 0;
var CJK_TEXT = /[\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/u;
var shouldRotateNonCjkSegment = (segment, vertical) => vertical && segment.graphemes.filter((item) => item.char.trim().length > 0).length > 1 && !CJK_TEXT.test(segment.text);
var verticalText = (segment) => (segment.graphemes.length ? segment.graphemes.map((item) => item.char) : Array.from(segment.text)).join("\n");
/**
* Measurement is memoised across every caller. `fontSpec` names the weight, size and family, so
* a key is fully self-describing and two entries with the same key can never disagree. Without
* it every scene re-measured the same graphemes from scratch through pretext - per character,
* per shot, per paragraph - which is the bulk of what a scene build costs.
*/
var MEASURE_CACHE_LIMIT = 2e4;
var measureCache = /* @__PURE__ */ new Map();
var measureText$1 = (text, fontSpec, fontSize) => {
	const key = `${fontSpec}|${fontSize}|${text}`;
	const cached = measureCache.get(key);
	if (cached !== void 0) return cached;
	let width;
	try {
		width = layoutWithLines(prepareWithSegments(text || " ", fontSpec), 99999, fontSize * 1.2).lines[0]?.width ?? text.length * fontSize * .6;
	} catch {
		width = text.length * fontSize * .6;
	}
	if (measureCache.size >= MEASURE_CACHE_LIMIT) {
		const oldest = measureCache.keys().next();
		if (!oldest.done) measureCache.delete(oldest.value);
	}
	measureCache.set(key, width);
	return width;
};
var resolveSonnetTypographyLayout = ({ lines, shotKind, paragraphKind, width, height, baseFontSize, fontFamily, fontWeight }) => {
	const segments = lines.flat();
	let offset = 0;
	const heroIndices = [];
	const semiHeroIndices = [];
	lines.forEach((lineSegs) => {
		const localHero = findSonnetHeroSegmentIndex(lineSegs);
		const globalHero = offset + localHero;
		const localSemiHeroes = findSonnetSemiHeroSegmentIndices(lineSegs, localHero);
		heroIndices.push(globalHero);
		localSemiHeroes.forEach((localSemiHero) => semiHeroIndices.push(offset + localSemiHero));
		offset += lineSegs.length;
	});
	const heroIndex = findSonnetHeroSegmentIndex(segments);
	const midpoints = segments.map((segment) => (segment.startTime + segment.endTime) / 2);
	const timelineStart = Math.min(...midpoints);
	const timelineDuration = Math.max(...midpoints) - timelineStart;
	const phases = midpoints.map((midpoint, index) => timelineDuration > .001 ? (midpoint - timelineStart) / timelineDuration : index / Math.max(1, segments.length - 1));
	const heroPhase = phases[heroIndex] ?? .5;
	const layoutVariantSeed = segments.reduce((acc, seg) => acc + (seg.text.trim().length || 1), 0) + segments.length;
	const posterLayoutSeed = hashVisualizerSeed(segments.map((segment) => segment.text).join("␟"));
	let editorialVariant = layoutVariantSeed % 5;
	const ribbonVariant = layoutVariantSeed % 3;
	const tableauVariant = layoutVariantSeed % 4;
	const collageVariant = layoutVariantSeed % 3;
	let secondaryHeroIndex = -1;
	if (editorialVariant === 3 && segments.length > 2) {
		let bestScore = -Infinity;
		segments.forEach((segment, index) => {
			if (index === heroIndex || !segment.isWordLike || getSonnetVisibleSegmentLength(segment) === 0) return;
			const distanceBonus = Math.abs(index - heroIndex) > 1 ? 50 : 0;
			const score = scoreSonnetHeroSegment(segment) + distanceBonus;
			if (score > bestScore) {
				bestScore = score;
				secondaryHeroIndex = index;
			}
		});
		if (secondaryHeroIndex === -1) editorialVariant = 0;
	} else if (editorialVariant === 3) editorialVariant = 0;
	else if (editorialVariant === 4 && segments.length < 2) editorialVariant = 2;
	const boxes = segments.map((segment, index) => {
		const isHero = heroIndices.includes(index) || index === secondaryHeroIndex && shotKind === "editorial-column" && editorialVariant === 3;
		const isSemiHero = semiHeroIndices.includes(index) && !isHero;
		const isEmphasized = isHero || isSemiHero;
		let heroFontScale = 1;
		let supportFontScale = 1;
		let vertical = false;
		let rotation = 0;
		switch (shotKind) {
			case "editorial-column":
				if (editorialVariant === 3) {
					heroFontScale = 3.8;
					supportFontScale = 1.3;
					vertical = false;
				} else if (editorialVariant === 4) {
					heroFontScale = 4.2;
					supportFontScale = 1.25;
					vertical = isEmphasized;
				} else {
					heroFontScale = editorialVariant === 2 ? 3.2 : 4;
					supportFontScale = 1.2;
					vertical = isEmphasized && editorialVariant !== 2;
				}
				break;
			case "type-impact":
				heroFontScale = 5.5;
				supportFontScale = 1.5;
				break;
			case "fragment-collage":
				heroFontScale = 3.2;
				supportFontScale = 1.35;
				vertical = isSemiHero || index % 4 === 0;
				break;
			case "tracking-ribbon":
				heroFontScale = 3.5;
				supportFontScale = 1.5;
				break;
			case "mask-reveal":
				heroFontScale = 4.5;
				supportFontScale = 1.6;
				vertical = isEmphasized;
				break;
			case "poster-blocks":
				heroFontScale = 4.4;
				supportFontScale = 1.15;
				break;
			default:
				heroFontScale = 3;
				supportFontScale = 1.15;
				vertical = isEmphasized && (tableauVariant === 0 || tableauVariant === 1);
		}
		let fontScale = isHero ? heroFontScale : isSemiHero ? Math.max(supportFontScale * 1.35, heroFontScale * .72) : supportFontScale;
		const rotatesNonCjkSegment = shouldRotateNonCjkSegment(segment, vertical);
		if (rotatesNonCjkSegment) {
			vertical = false;
			rotation += Math.PI / 2;
		}
		const displayText = vertical ? verticalText(segment) : segment.text;
		const renderWeight = resolveSonnetRoleFontWeight(fontWeight, isHero ? "hero" : isSemiHero ? "semi-hero" : "support");
		let targetFontSize = baseFontSize * fontScale;
		const fontSpec = `${renderWeight} ${targetFontSize}px ${fontFamily}`;
		const horizontalAdvance = rotatesNonCjkSegment ? segment.graphemes.reduce((sum, item) => item.char.trim().length > 0 ? sum + Math.max(targetFontSize * .2, measureText$1(item.char, fontSpec, targetFontSize)) : sum, 0) : measureText$1(displayText, fontSpec, targetFontSize);
		let measuredWidth = rotatesNonCjkSegment ? targetFontSize * 1.2 : horizontalAdvance;
		let measuredHeight = rotatesNonCjkSegment ? horizontalAdvance : targetFontSize * 1.2;
		if (vertical) {
			const columnChars = segment.graphemes.length ? segment.graphemes.map((item) => item.char) : Array.from(segment.text);
			const glyphAdvances = columnChars.filter((char) => char.trim().length > 0).map((char) => Math.max(targetFontSize * .2, measureText$1(char, fontSpec, targetFontSize)));
			measuredWidth = glyphAdvances.length ? Math.max(...glyphAdvances) : targetFontSize;
			measuredHeight = Math.max(1, columnChars.length) * targetFontSize * .9;
		}
		const maxW = width * .82;
		const maxH = height * .82;
		let fitScale = 1;
		if (measuredWidth > maxW) fitScale = Math.min(fitScale, maxW / measuredWidth);
		if (measuredHeight > maxH) fitScale = Math.min(fitScale, maxH / measuredHeight);
		if (fitScale < 1) {
			targetFontSize *= fitScale;
			fontScale *= fitScale;
			measuredWidth *= fitScale;
			measuredHeight *= fitScale;
		}
		let posterVerticalDisplayText;
		let posterVerticalMeasuredWidth;
		let posterVerticalMeasuredHeight;
		let posterVerticalFontScale;
		if (shotKind === "poster-blocks" && CJK_TEXT.test(segment.text)) {
			const columnChars = segment.graphemes.length ? segment.graphemes.map((item) => item.char) : Array.from(segment.text);
			const glyphAdvances = columnChars.filter((char) => char.trim().length > 0).map((char) => Math.max(targetFontSize * .2, measureText$1(char, fontSpec, targetFontSize)));
			let columnWidth = glyphAdvances.length ? Math.max(...glyphAdvances) : targetFontSize;
			let columnHeight = Math.max(1, columnChars.length) * targetFontSize * .9;
			const verticalFit = Math.min(1, maxW / columnWidth, maxH / columnHeight);
			columnWidth *= verticalFit;
			columnHeight *= verticalFit;
			posterVerticalDisplayText = verticalText(segment);
			posterVerticalMeasuredWidth = columnWidth;
			posterVerticalMeasuredHeight = columnHeight;
			posterVerticalFontScale = fontScale * verticalFit;
		}
		return {
			index,
			isHero,
			isSemiHero,
			displayText,
			verticalDisplayText: posterVerticalDisplayText,
			verticalMeasuredWidth: posterVerticalMeasuredWidth,
			verticalMeasuredHeight: posterVerticalMeasuredHeight,
			verticalFontScale: posterVerticalFontScale,
			fontScale,
			vertical,
			layoutDirection: "horizontal",
			rotation,
			measuredWidth,
			measuredHeight,
			timingPhase: phases[index],
			relativePhase: phases[index] - heroPhase,
			role: void 0,
			x: 0,
			y: 0,
			enterX: 0,
			enterY: 0
		};
	});
	const heroBox = boxes[heroIndex];
	if (heroBox) {
		if (shotKind === "poster-blocks") layoutSonnetPosterBlocks(boxes, width, height, baseFontSize, posterLayoutSeed);
		else {
			const { flowGap, stackGap } = resolveSonnetFlowGaps(baseFontSize);
			const flowCtx = {
				boxes,
				heroIndex,
				width,
				height,
				flowGap,
				stackGap
			};
			if (shotKind === "quiet-tableau") layoutQuietTableau(flowCtx, tableauVariant);
			else if (shotKind === "tracking-ribbon") layoutTrackingRibbon(flowCtx, ribbonVariant);
			else if (shotKind === "editorial-column") layoutEditorialColumn(flowCtx, editorialVariant, secondaryHeroIndex);
			else if (shotKind === "fragment-collage") layoutFragmentCollage(flowCtx, collageVariant);
			else layoutCrossStack(flowCtx);
		}
		heroBox.enterX = 0;
		heroBox.enterY = height * .15;
		const decorations = [];
		if (shotKind !== "quiet-tableau" && shotKind !== "poster-blocks") {
			const allHeroes = boxes.filter((b) => b.isHero);
			allHeroes.forEach((hBox, idx) => {
				decorations.push({
					...hBox,
					isHero: false,
					role: "decoration",
					fontScale: Math.max(2.8, Math.min(hBox.fontScale * 3.5, 5.5)),
					vertical: false,
					x: hBox.x - width * (.1 - idx * .03),
					y: hBox.y - height * (.05 - idx * .02),
					rotation: -.15 + (idx % 2 === 0 ? 0 : .05),
					enterX: -width * .05,
					enterY: -height * .05
				});
			});
			if (boxes.length > 1 && allHeroes.length > 0) {
				const dec2 = boxes[boxes.length - 1].isHero ? boxes[0] : boxes[boxes.length - 1];
				decorations.push({
					...dec2,
					isHero: false,
					role: "decoration",
					fontScale: Math.max(1.8, Math.min(allHeroes[0].fontScale * 2.2, 3.5)),
					vertical: false,
					x: allHeroes[0].x + width * .25,
					y: allHeroes[0].y + height * .15,
					rotation: .08,
					enterX: width * .05,
					enterY: height * .05
				});
			}
		}
		boxes.unshift(...decorations);
	}
	return boxes.map((box) => ({
		segmentIndex: box.index,
		displayText: box.displayText,
		role: box.role || (box.isHero ? "hero" : box.isSemiHero ? "semi-hero" : "support"),
		fontScale: box.fontScale,
		measuredWidth: box.measuredWidth,
		measuredHeight: box.measuredHeight,
		x: box.x,
		y: box.y,
		rotation: box.rotation,
		enterX: box.enterX,
		enterY: box.enterY,
		vertical: box.vertical,
		layoutDirection: box.layoutDirection,
		timingPhase: box.timingPhase
	}));
};
//#endregion
//#region node_modules/pixi.js/lib/advanced-blend-modes/init.mjs
extensions.add(ColorBlend, ColorBurnBlend, ColorDodgeBlend, DarkenBlend, DifferenceBlend, DivideBlend, ExclusionBlend, HardLightBlend, HardMixBlend, LightenBlend, LinearBurnBlend, LinearLightBlend, LinearDodgeBlend, LuminosityBlend, NegationBlend, OverlayBlend, PinLightBlend, SaturationBlend, SoftLightBlend, SubtractBlend, VividLightBlend);
//#endregion
//#region src/components/visualizer/sonnet/sonnetGlyphLayout.ts
var resolveSonnetGlyphMotionDuration = (window) => {
	const shotDuration = Math.max(.001, window.endTime - window.startTime);
	const preferred = Math.min(1.8, Math.max(.65, shotDuration * .42));
	return Math.min(preferred, shotDuration * .72);
};
var buildSonnetGlyphLayout = (segment, placement, fontSize, measureGlyph, motionWindow) => {
	const fallbackChars = Array.from(segment.text);
	const graphemes = segment.graphemes.length ? segment.graphemes : fallbackChars.map((char, index) => ({
		char,
		startTime: segment.startTime + (segment.endTime - segment.startTime) * index / Math.max(1, fallbackChars.length),
		endTime: segment.startTime + (segment.endTime - segment.startTime) * (index + 1) / Math.max(1, fallbackChars.length)
	}));
	const advances = graphemes.map((item) => placement.vertical ? fontSize * .9 : Math.max(fontSize * .2, measureGlyph(item.char)));
	const totalAdvance = advances.reduce((sum, advance) => sum + advance, 0);
	const motionDuration = resolveSonnetGlyphMotionDuration(motionWindow);
	let cursor = -totalAdvance / 2;
	return graphemes.map((grapheme, index) => {
		const advance = advances[index];
		const localX = placement.vertical ? 0 : cursor + advance / 2;
		const localY = placement.vertical ? cursor + advance / 2 : 0;
		cursor += advance;
		const cosine = Math.cos(placement.rotation);
		const sine = Math.sin(placement.rotation);
		const stagger = index % 2 === 0 ? -1 : 1;
		const startTime = grapheme.startTime;
		const settleTime = startTime + motionDuration;
		return {
			char: grapheme.char,
			baseX: placement.x + localX * cosine - localY * sine,
			baseY: placement.y + localX * sine + localY * cosine,
			enterX: placement.enterX + (placement.vertical ? stagger * fontSize * .28 : 0),
			enterY: placement.enterY + (placement.vertical ? 0 : stagger * fontSize * .24),
			entryRotation: stagger * (isSonnetEmphasisRole(placement.role) ? .055 : .035),
			startTime,
			settleTime: Math.max(startTime, settleTime)
		};
	});
};
//#endregion
//#region src/components/visualizer/sonnet/sonnetStaffNotation.ts
var LA_FOLIA_STAFF_NOTES = [
	{
		pitch: "D5",
		staffStep: 6,
		beats: 1
	},
	{
		pitch: "D5",
		staffStep: 6,
		beats: 1.5
	},
	{
		pitch: "E5",
		staffStep: 7,
		beats: .5
	},
	{
		pitch: "C#5",
		staffStep: 5,
		beats: 1,
		accidental: "sharp"
	},
	{
		pitch: "C#5",
		staffStep: 5,
		beats: 1,
		accidental: "sharp"
	},
	{
		pitch: "C#5",
		staffStep: 5,
		beats: 1,
		accidental: "sharp"
	},
	{
		pitch: "D5",
		staffStep: 6,
		beats: 1
	},
	{
		pitch: "D5",
		staffStep: 6,
		beats: 1.5
	},
	{
		pitch: "D5",
		staffStep: 6,
		beats: .5
	},
	{
		pitch: "E5",
		staffStep: 7,
		beats: 1
	},
	{
		pitch: "E5",
		staffStep: 7,
		beats: 1
	},
	{
		pitch: "E5",
		staffStep: 7,
		beats: 1
	},
	{
		pitch: "F5",
		staffStep: 8,
		beats: 1
	},
	{
		pitch: "F5",
		staffStep: 8,
		beats: 1.5
	},
	{
		pitch: "F5",
		staffStep: 8,
		beats: .5
	},
	{
		pitch: "E5",
		staffStep: 7,
		beats: 1
	},
	{
		pitch: "E5",
		staffStep: 7,
		beats: 1
	},
	{
		pitch: "E5",
		staffStep: 7,
		beats: 1
	},
	{
		pitch: "D5",
		staffStep: 6,
		beats: 1
	},
	{
		pitch: "D5",
		staffStep: 6,
		beats: 1.5
	},
	{
		pitch: "C#5",
		staffStep: 5,
		beats: .5,
		accidental: "sharp"
	},
	{
		pitch: "D5",
		staffStep: 6,
		beats: 3
	}
];
var LA_FOLIA_TOTAL_BEATS = LA_FOLIA_STAFF_NOTES.reduce((total, note) => total + note.beats, 0);
//#endregion
//#region src/components/visualizer/sonnet/sonnetStaffView.ts
var positiveModulo = (value, divisor) => (value % divisor + divisor) % divisor;
var buildSonnetStaffView = (pixi, placement, theme, baseFontSize, shotStartTime, width, containerLayer) => {
	const wrapper = new pixi.Container();
	wrapper.rotation = placement.rotation;
	wrapper.position.set(placement.x, placement.y);
	wrapper.alpha = 0;
	const staffWidth = Math.max(300, width * .6);
	const lineSpacing = baseFontSize * .25;
	const totalHeight = lineSpacing * 4;
	const halfWidth = staffWidth / 2;
	const halfHeight = totalHeight / 2;
	const playableWidth = staffWidth * .92;
	const beatWidth = playableWidth / LA_FOLIA_TOTAL_BEATS;
	const timedNotes = [];
	let beatCursor = 0;
	for (const note of LA_FOLIA_STAFF_NOTES) {
		timedNotes.push({
			...note,
			startBeat: beatCursor
		});
		beatCursor += note.beats;
	}
	const primaryColor = pixi.Color.shared.setValue(theme.primaryColor).toNumber();
	const accentColor = pixi.Color.shared.setValue(theme.accentColor).toNumber();
	const staffGraphics = new pixi.Graphics();
	for (let i = 0; i < 5; i++) {
		const y = -halfHeight + i * lineSpacing;
		staffGraphics.moveTo(-halfWidth, y);
		staffGraphics.lineTo(halfWidth, y);
	}
	staffGraphics.stroke({
		color: primaryColor,
		width: 2,
		alpha: .3
	});
	for (let bar = 1; bar < 8; bar += 1) {
		const x = -playableWidth / 2 + beatWidth * bar * 3;
		staffGraphics.moveTo(x, -halfHeight);
		staffGraphics.lineTo(x, halfHeight);
	}
	staffGraphics.stroke({
		color: primaryColor,
		width: 1,
		alpha: .16
	});
	staffGraphics.moveTo(-halfWidth + 10, -halfHeight);
	staffGraphics.lineTo(-halfWidth + 10, halfHeight);
	staffGraphics.stroke({
		color: primaryColor,
		width: 4,
		alpha: .5
	});
	staffGraphics.moveTo(halfWidth - 10, -halfHeight);
	staffGraphics.lineTo(halfWidth - 10, halfHeight);
	staffGraphics.stroke({
		color: primaryColor,
		width: 2,
		alpha: .5
	});
	staffGraphics.moveTo(halfWidth - 4, -halfHeight);
	staffGraphics.lineTo(halfWidth - 4, halfHeight);
	staffGraphics.stroke({
		color: primaryColor,
		width: 6,
		alpha: .5
	});
	const noteGraphics = new pixi.Graphics();
	wrapper.addChild(staffGraphics, noteGraphics);
	containerLayer.addChild(wrapper);
	/** Draws the fixed La Folia phrase and advances its playback cursor on a normal time loop. */
	const updateAnimation = (time) => {
		const cycleElapsed = positiveModulo(time - shotStartTime, 8);
		const beatPosition = cycleElapsed / 8 * LA_FOLIA_TOTAL_BEATS;
		const cursorX = -playableWidth / 2 + beatWidth * beatPosition;
		noteGraphics.clear();
		noteGraphics.moveTo(cursorX, -halfHeight - lineSpacing * .8);
		noteGraphics.lineTo(cursorX, halfHeight + lineSpacing * .8);
		noteGraphics.stroke({
			color: accentColor,
			width: 1.5,
			alpha: .34
		});
		timedNotes.forEach((note, index) => {
			const isActive = beatPosition >= note.startBeat && beatPosition < note.startBeat + note.beats;
			const pulse = isActive ? (Math.sin(cycleElapsed * Math.PI * 5 + index * .4) + 1) * .5 : 0;
			const noteScale = isActive ? 1 + pulse * .12 : 1;
			const noteRadiusX = lineSpacing * .42 * noteScale;
			const noteRadiusY = lineSpacing * .29 * noteScale;
			const x = -playableWidth / 2 + beatWidth * (note.startBeat + note.beats * .5);
			const y = halfHeight - note.staffStep * lineSpacing * .5;
			const alpha = isActive ? .78 + pulse * .16 : .28 + index % 3 * .03;
			const stemDown = note.staffStep >= 6;
			const stemX = x + (stemDown ? -noteRadiusX : noteRadiusX);
			const stemEndY = y + (stemDown ? lineSpacing * 3.1 : -lineSpacing * 3.1);
			noteGraphics.ellipse(x, y, noteRadiusX, noteRadiusY).fill({
				color: accentColor,
				alpha
			});
			noteGraphics.moveTo(stemX, y);
			noteGraphics.lineTo(stemX, stemEndY);
			noteGraphics.stroke({
				color: primaryColor,
				width: 1.6,
				alpha: Math.min(.9, alpha + .08)
			});
			if (note.beats <= .5) {
				const flagY = stemEndY;
				const flagDirection = stemDown ? -1 : 1;
				noteGraphics.moveTo(stemX, flagY).quadraticCurveTo(stemX + lineSpacing * 1.1, flagY + lineSpacing * .55 * flagDirection, stemX + lineSpacing * .1, flagY + lineSpacing * flagDirection).stroke({
					color: primaryColor,
					width: 1.6,
					alpha: Math.min(.9, alpha + .08)
				});
			}
			if (note.accidental === "sharp") {
				const sharpX = x - noteRadiusX * 2.3;
				const sharpHeight = lineSpacing * 1.15;
				noteGraphics.moveTo(sharpX - lineSpacing * .16, y - sharpHeight * .5).lineTo(sharpX - lineSpacing * .16, y + sharpHeight * .5).moveTo(sharpX + lineSpacing * .16, y - sharpHeight * .5).lineTo(sharpX + lineSpacing * .16, y + sharpHeight * .5).moveTo(sharpX - lineSpacing * .34, y - lineSpacing * .12).lineTo(sharpX + lineSpacing * .34, y - lineSpacing * .28).moveTo(sharpX - lineSpacing * .34, y + lineSpacing * .28).lineTo(sharpX + lineSpacing * .34, y + lineSpacing * .12).stroke({
					color: primaryColor,
					width: 1.2,
					alpha: Math.min(.86, alpha + .08)
				});
			}
		});
	};
	return {
		display: wrapper,
		halo: null,
		baseX: placement.x,
		baseY: placement.y,
		enterX: placement.enterX,
		enterY: placement.enterY,
		entryRotation: 0,
		finalRotation: placement.rotation,
		startTime: shotStartTime,
		settleTime: shotStartTime + .5,
		zDepth: 0,
		isTextGlyph: false,
		updateAnimation
	};
};
//#endregion
//#region src/components/visualizer/sonnet/sonnetTextFixedGeo.ts
var HOLLOW_VARIANTS = [
	"straight-frame",
	"rotated-frame",
	"orbit-crosshair",
	"split-arches"
];
var resolveHollowVariant = (seed, divisor, offset) => {
	return HOLLOW_VARIANTS[((Math.floor(seed / divisor) + offset) % HOLLOW_VARIANTS.length + HOLLOW_VARIANTS.length) % HOLLOW_VARIANTS.length];
};
var resolveSonnetTextFixedGeoPlan = (seed, isChorusEffect) => {
	if (isChorusEffect) {
		const chorusSeed = (seed % 10 + 10) % 10;
		if (chorusSeed < 9) return {
			category: "hollow",
			variant: resolveHollowVariant(seed, 10, chorusSeed)
		};
		const solidVariants = [
			"orb-hatch",
			"music-steps",
			"bent-lines"
		];
		return {
			category: "solid",
			variant: solidVariants[Math.floor(seed / 10) % solidVariants.length]
		};
	}
	const legacyType = (seed % 4 + 4) % 4;
	if (legacyType === 1 || legacyType === 2) return {
		category: "hollow",
		variant: resolveHollowVariant(seed, 4, legacyType)
	};
	const solidVariants = [
		"orb-hatch",
		"music-steps",
		"bent-lines"
	];
	return {
		category: "solid",
		variant: solidVariants[Math.floor(seed / 4) % solidVariants.length]
	};
};
var drawMusicSteps = (graphic, width, height, alpha, theme) => {
	const heights = [
		.24,
		.35,
		.2,
		.82,
		.3,
		.1,
		.23,
		.16
	];
	const spacing = width / (heights.length + 1);
	heights.forEach((heightRatio, index) => {
		const x = -width / 2 + spacing * (index + 1);
		const baseline = height * (.12 - index * .035);
		const color = index % 2 === 0 ? theme.accentColor : theme.secondaryColor;
		graphic.moveTo(x - spacing * .12, baseline - height * heightRatio * .5).lineTo(x + spacing * .12, baseline + height * heightRatio * .5).stroke({
			color,
			width: Math.max(2, height * .025),
			alpha: alpha * .52
		});
	});
};
var drawBentLines = (graphic, width, height, alpha, theme) => {
	const lineCount = 5;
	for (let index = 0; index < lineCount; index += 1) {
		const x = -width * .34 + index * width * .17;
		const topY = -height * (.42 - index * .035);
		const elbowY = -height * (.08 - index * .025);
		const bottomY = height * (.35 + index * .035);
		const color = index % 2 === 0 ? theme.accentColor : theme.secondaryColor;
		graphic.moveTo(x - width * .16, topY).lineTo(x, elbowY).lineTo(x - width * .015, bottomY).stroke({
			color,
			width: Math.max(2, height * .022),
			alpha: alpha * .52
		});
	}
};
var drawOrbitCrosshair = (graphic, width, height, alpha, color, secondaryColor) => {
	const radius = Math.min(width, height) * .46;
	graphic.circle(0, 0, radius).stroke({
		color,
		width: 1.5,
		alpha
	});
	graphic.circle(-width * .17, 0, radius * .72).stroke({
		color: secondaryColor,
		width: 1,
		alpha: alpha * .72
	});
	graphic.circle(width * .17, 0, radius * .72).stroke({
		color: secondaryColor,
		width: 1,
		alpha: alpha * .72
	});
	graphic.moveTo(-width * .62, 0).lineTo(width * .62, 0).stroke({
		color,
		width: 1,
		alpha: alpha * .64
	});
	graphic.moveTo(0, -height * .62).lineTo(0, height * .62).stroke({
		color,
		width: 1,
		alpha: alpha * .64
	});
};
var drawSplitArches = (graphic, width, height, alpha, color, secondaryColor) => {
	const halfWidth = width * .46;
	const archRadius = Math.min(width * .34, height * .52);
	[-1, 1].forEach((direction, index) => {
		const x = direction * halfWidth * .42;
		graphic.moveTo(x - archRadius * .72, height * .42).lineTo(x - archRadius * .72, 0).arc(x, 0, archRadius * .72, Math.PI, 0).lineTo(x + archRadius * .72, height * .42).stroke({
			color: index === 0 ? color : secondaryColor,
			width: 1.5,
			alpha
		});
		graphic.moveTo(x - archRadius * .48, height * .42).lineTo(x - archRadius * .48, 0).arc(x, 0, archRadius * .48, Math.PI, 0).lineTo(x + archRadius * .48, height * .42).stroke({
			color: index === 0 ? secondaryColor : color,
			width: 1,
			alpha: alpha * .58
		});
	});
	graphic.moveTo(-halfWidth, height * .42).lineTo(halfWidth, height * .42).stroke({
		color,
		width: 2,
		alpha: alpha * .72
	});
};
var buildSonnetTextFixedGeo = (pixi, options) => {
	const { seed, isChorusEffect, fontSize, layoutWidth, theme } = options;
	const plan = resolveSonnetTextFixedGeoPlan(seed, isChorusEffect);
	const graphic = new pixi.Graphics();
	const color = seed % 2 === 0 ? theme.primaryColor : theme.secondaryColor;
	const alpha = (isChorusEffect ? .4 : .25) + seed % 10 * .03;
	const scaleMultiplier = isChorusEffect ? 1.5 + seed % 5 * .3 : 1;
	const width = Math.max(fontSize * 2.5 * scaleMultiplier, layoutWidth * .12 * scaleMultiplier);
	const height = Math.max(fontSize * 1.8 * scaleMultiplier, layoutWidth * .08 * scaleMultiplier);
	if (plan.category === "hollow") {
		if (plan.variant === "orbit-crosshair") {
			drawOrbitCrosshair(graphic, width, height, alpha, color, theme.secondaryColor);
			return graphic;
		}
		if (plan.variant === "split-arches") {
			drawSplitArches(graphic, width, height, alpha, color, theme.secondaryColor);
			return graphic;
		}
		const frameWidth = plan.variant === "rotated-frame" ? width * .8 : width;
		const frameHeight = plan.variant === "rotated-frame" ? height * .8 : height;
		graphic.rect(-frameWidth / 2, -frameHeight / 2, frameWidth, frameHeight).stroke({
			color,
			width: Math.max(1.5, fontSize * .02),
			alpha
		});
		if (isChorusEffect && seed % 2 === 0) graphic.rect(-frameWidth * .6, -frameHeight * .6, frameWidth * 1.2, frameHeight * 1.2).stroke({
			color,
			width: 1,
			alpha: alpha * .5
		});
		if (plan.variant === "rotated-frame") graphic.rotation = Math.PI / 4;
		return graphic;
	}
	if (plan.variant === "music-steps") {
		drawMusicSteps(graphic, width, height, alpha, theme);
		return graphic;
	}
	if (plan.variant === "bent-lines") {
		drawBentLines(graphic, width, height, alpha, theme);
		return graphic;
	}
	const radius = width * .5;
	graphic.circle(0, 0, radius).fill({
		color,
		alpha: alpha * .15
	});
	const hatch = new pixi.Graphics();
	const hatchSpacing = Math.max(4, width * .05);
	for (let offset = -radius; offset < radius; offset += hatchSpacing) {
		const lineHeight = Math.sqrt(Math.max(0, radius * radius - offset * offset));
		hatch.moveTo(offset + radius * .4, -lineHeight + radius * .4);
		hatch.lineTo(offset + radius * .4, lineHeight + radius * .4);
	}
	hatch.stroke({
		color,
		width: 1.5,
		alpha: alpha * .6
	});
	graphic.addChild(hatch);
	return graphic;
};
//#endregion
//#region src/components/visualizer/sonnet/sonnetCameraTracking.ts
var resolveSonnetCameraTrackingGlyphs = (glyphs) => glyphs.filter((glyph) => glyph.isBackgroundShape !== true);
var resolveSonnetSegmentCameraFocus = (glyphs, time, trackingFactor = .5) => {
	if (glyphs.length === 0) return {
		x: 0,
		y: 0
	};
	const first = glyphs[0];
	const last = glyphs[glyphs.length - 1];
	const segCenterX = (first.baseX + last.baseX) / 2;
	const segCenterY = (first.baseY + last.baseY) / 2;
	const applyFactor = (exactX, exactY) => ({
		x: segCenterX + (exactX - segCenterX) * trackingFactor,
		y: segCenterY + (exactY - segCenterY) * trackingFactor
	});
	if (time <= first.startTime) return applyFactor(first.baseX, first.baseY);
	if (time >= last.startTime) return applyFactor(last.baseX, last.baseY);
	for (let index = 0; index < glyphs.length - 1; index += 1) {
		const current = glyphs[index];
		const next = glyphs[index + 1];
		if (time < current.startTime || time > next.startTime) continue;
		const progress = (time - current.startTime) / Math.max(.001, next.startTime - current.startTime);
		return applyFactor(current.baseX + (next.baseX - current.baseX) * progress, current.baseY + (next.baseY - current.baseY) * progress);
	}
	return applyFactor(first.baseX, first.baseY);
};
//#endregion
//#region src/components/visualizer/sonnet/sonnetGuides.ts
var colorNumber$1 = (pixi, color) => pixi.Color.shared.setValue(color).toNumber();
var resolveSonnetGuideCue = (segment, textStartTime = segment.startTime) => {
	return {
		startTime: textStartTime - Math.min(.38, Math.max(.2, .18 + (segment.endTime - segment.startTime) * .1)),
		endTime: textStartTime + .65
	};
};
var createSonnetGuide = (pixi, segment, placement, theme, fontSize, textStartTime = segment.startTime) => {
	const container = new pixi.Container();
	const graphics = new pixi.Graphics();
	const shapesContainer = new pixi.Container();
	const isHero = isSonnetEmphasisRole(placement.role);
	const fallbackDirection = placement.timingPhase < .5 ? -1 : 1;
	const startX = placement.enterX || fallbackDirection * fontSize * 1.8;
	const startY = placement.enterY || -fontSize * .9;
	const color = colorNumber$1(pixi, isHero ? theme.accentColor : theme.secondaryColor);
	const strokeProps = {
		color,
		width: isHero ? 1.8 : 1,
		alpha: isHero ? .82 : .55
	};
	const p0 = {
		x: startX,
		y: startY
	};
	const p1 = {
		x: startX * .6,
		y: startY * .4
	};
	const p2 = {
		x: startX * .2,
		y: startY * .1
	};
	const p3 = {
		x: 0,
		y: 0
	};
	const getBezier = (p_0, p_1, p_2, p_3, t) => {
		const mt = 1 - t;
		return {
			x: mt * mt * mt * p_0.x + 3 * mt * mt * t * p_1.x + 3 * mt * t * t * p_2.x + t * t * t * p_3.x,
			y: mt * mt * mt * p_0.y + 3 * mt * mt * t * p_1.y + 3 * mt * t * t * p_2.y + t * t * t * p_3.y
		};
	};
	const numShapes = isHero ? 6 : 3;
	const shapeData = [];
	for (let i = 0; i < numShapes; i++) {
		const shape = new pixi.Graphics();
		const type = Math.floor(Math.random() * 4);
		const size = (isHero ? 3 : 1.5) + Math.random() * 3.5;
		const sAlpha = isHero ? .8 : .6;
		if (type === 0) shape.circle(0, 0, size).fill({
			color,
			alpha: sAlpha
		});
		else if (type === 1) shape.rect(-size, -size, size * 2, size * 2).fill({
			color,
			alpha: sAlpha
		});
		else if (type === 2) shape.moveTo(-size, 0).lineTo(size, 0).moveTo(0, -size).lineTo(0, size).stroke({
			color,
			width: 2,
			alpha: sAlpha
		});
		else shape.moveTo(0, -size).lineTo(size, 0).lineTo(0, size).lineTo(-size, 0).fill({
			color,
			alpha: sAlpha
		});
		shapesContainer.addChild(shape);
		shapeData.push({
			obj: shape,
			angle: Math.random() * Math.PI * 2,
			speed: (15 + Math.random() * 45) * (isHero ? 1 : .7),
			rotSpeed: (Math.random() - .5) * 8
		});
	}
	const trackingTrails = [];
	if (isHero || Math.random() > .4) {
		const d = Math.random() > .5 ? 1 : -1;
		const yOffset = (Math.random() - .5) * fontSize * .8;
		trackingTrails.push({
			p0: {
				x: -d * fontSize * 2.5,
				y: yOffset + fontSize * 1.5
			},
			p1: {
				x: -d * fontSize * .8,
				y: yOffset - fontSize * 2
			},
			p2: {
				x: d * fontSize * .8,
				y: yOffset + fontSize * 2
			},
			p3: {
				x: d * fontSize * 2.5,
				y: yOffset - fontSize * 1.5
			},
			delay: Math.random() * .15
		});
	}
	if (isHero || Math.random() > .6) {
		const d = Math.random() > .5 ? 1 : -1;
		trackingTrails.push({
			p0: {
				x: -fontSize * 2,
				y: -d * fontSize * 1.8
			},
			p1: {
				x: fontSize * 2,
				y: d * fontSize * 1.8
			},
			p2: {
				x: -fontSize * 2,
				y: d * fontSize * 1.8
			},
			p3: {
				x: fontSize * 2,
				y: -d * fontSize * 1.8
			},
			delay: Math.random() * .1
		});
	}
	let rectSpline = null;
	if (Math.random() > .4) {
		const length = fontSize * (1.2 + Math.random() * 1.5);
		const thickness = (isHero ? 6 : 3) + Math.random() * 8;
		const angle = (Math.random() - .5) * Math.PI;
		const rx = (Math.random() - .5) * fontSize * 1.2;
		const ry = (Math.random() - .5) * fontSize * 1.2;
		rectSpline = {
			p0: {
				x: rx,
				y: ry
			},
			p1: {
				x: rx + Math.cos(angle) * length,
				y: ry + Math.sin(angle) * length
			},
			thickness,
			delay: Math.random() * .15,
			duration: .25 + Math.random() * .2
		};
	}
	container.addChild(graphics, shapesContainer);
	container.position.set(placement.x, placement.y);
	container.alpha = 0;
	const cue = resolveSonnetGuideCue(segment, textStartTime);
	const update = (progress) => {
		const drawProgress = Math.min(1, Math.max(0, progress / .35));
		const fadeOut = 1 - Math.min(1, Math.max(0, (progress - .4) / .3));
		if (graphics.context.instructions.length > 0) graphics.clear();
		if (drawProgress > 0 && fadeOut > 0) {
			const steps = 20;
			let prevP = p0;
			for (let i = 1; i <= steps; i++) {
				const t = i / steps * drawProgress;
				const p = getBezier(p0, p1, p2, p3, t);
				const intensity = Math.pow(i / steps, 2);
				const segmentAlpha = Math.min(1, intensity * strokeProps.alpha * fadeOut * 1.6);
				const segmentWidth = (isHero ? 2.5 : 1.5) + intensity * (isHero ? 5 : 3);
				graphics.moveTo(prevP.x, prevP.y);
				graphics.lineTo(p.x, p.y);
				graphics.stroke({
					color,
					width: segmentWidth,
					alpha: segmentAlpha
				});
				prevP = p;
			}
			const head = getBezier(p0, p1, p2, p3, drawProgress);
			graphics.circle(head.x, head.y, isHero ? 14 : 9).fill({
				color,
				alpha: .5 * fadeOut
			});
			graphics.circle(head.x, head.y, isHero ? 4.5 : 3).fill({
				color: 16777215,
				alpha: 1 * fadeOut
			});
		}
		trackingTrails.forEach((trail) => {
			const localProg = (progress - trail.delay) / .55;
			if (localProg > -.15 && fadeOut > 0) {
				if (localProg > 0 && localProg < 1.3) {
					const headT = Math.min(1, localProg);
					const tailT = Math.max(0, localProg - .35);
					if (headT > tailT) {
						const steps = 25;
						let prevP = getBezier(trail.p0, trail.p1, trail.p2, trail.p3, tailT);
						for (let i = 1; i <= steps; i++) {
							const stepT = tailT + i / steps * (headT - tailT);
							const pos = getBezier(trail.p0, trail.p1, trail.p2, trail.p3, stepT);
							const intensity = Math.pow(i / steps, 2);
							const alpha = intensity * strokeProps.alpha * fadeOut * .9;
							const width = (isHero ? 2 : 1) + intensity * (isHero ? 5 : 2.5);
							graphics.moveTo(prevP.x, prevP.y);
							graphics.lineTo(pos.x, pos.y);
							graphics.stroke({
								color,
								width,
								alpha
							});
							prevP = pos;
						}
					}
					if (headT > 0 && headT < 1) {
						const headPos = getBezier(trail.p0, trail.p1, trail.p2, trail.p3, headT);
						graphics.circle(headPos.x, headPos.y, isHero ? 7 : 4).fill({
							color,
							alpha: .9 * fadeOut
						});
						graphics.circle(headPos.x, headPos.y, isHero ? 2.5 : 1.5).fill({
							color: 16777215,
							alpha: 1 * fadeOut
						});
						graphics.circle(headPos.x, headPos.y, isHero ? 20 : 12).stroke({
							color,
							width: isHero ? 2 : 1,
							alpha: .4 * fadeOut
						});
					}
				}
			}
		});
		if (rectSpline) {
			const localProg = (progress - rectSpline.delay) / rectSpline.duration;
			if (localProg > 0 && localProg < 1.3 && fadeOut > 0) {
				const headT = Math.min(1, Math.max(0, localProg * 1.5));
				const tailT = Math.min(1, Math.max(0, (localProg - .3) * 1.5));
				if (headT > tailT) {
					const hx = rectSpline.p0.x + (rectSpline.p1.x - rectSpline.p0.x) * headT;
					const hy = rectSpline.p0.y + (rectSpline.p1.y - rectSpline.p0.y) * headT;
					const tx = rectSpline.p0.x + (rectSpline.p1.x - rectSpline.p0.x) * tailT;
					const ty = rectSpline.p0.y + (rectSpline.p1.y - rectSpline.p0.y) * tailT;
					graphics.moveTo(tx, ty);
					graphics.lineTo(hx, hy);
					graphics.stroke({
						color,
						width: rectSpline.thickness,
						alpha: strokeProps.alpha * fadeOut * .7
					});
					graphics.moveTo(tx, ty);
					graphics.lineTo(hx, hy);
					graphics.stroke({
						color: 16777215,
						width: rectSpline.thickness * .3,
						alpha: strokeProps.alpha * fadeOut * .9
					});
				}
			}
		}
		const burstProgress = Math.min(1, Math.max(0, (progress - .3) / .7));
		shapeData.forEach((s) => {
			const ease = 1 - Math.pow(1 - burstProgress, 3);
			s.obj.x = p3.x + Math.cos(s.angle) * s.speed * ease;
			s.obj.y = p3.y + Math.sin(s.angle) * s.speed * ease;
			s.obj.rotation = s.rotSpeed * burstProgress;
			s.obj.alpha = (1 - burstProgress) * (isHero ? 1 : .8);
			s.obj.scale.set(1 - burstProgress * .4);
		});
	};
	return {
		container,
		...cue,
		maxAlpha: isHero ? .95 : .7,
		update
	};
};
//#endregion
//#region src/components/visualizer/sonnet/sonnetFrameDecor.ts
var SONNET_FRAME_DECOR_PROBABILITY = .4;
var resolveSonnetFrameDecorSpec = (segment) => {
	const hash = hashVisualizerSeed([
		segment.text,
		segment.startOffset,
		segment.endOffset,
		"frame-decor"
	].join(":"));
	return {
		applied: (hash & 1023) / 1024 < SONNET_FRAME_DECOR_PROBABILITY,
		variant: (hash >>> 10) % 4
	};
};
var clamp = (value, min, max) => Math.min(max, Math.max(min, value));
var dimmedColor = (pixi, color, multiplier) => {
	const base = pixi.Color.shared.setValue(color).toNumber();
	const r = Math.round((base >> 16 & 255) * multiplier);
	const g = Math.round((base >> 8 & 255) * multiplier);
	const b = Math.round((base & 255) * multiplier);
	return r << 16 | g << 8 | b;
};
var resolveCorners = ({ halfW, halfH }) => [
	{
		x: -halfW,
		y: -halfH,
		sx: -1,
		sy: -1
	},
	{
		x: halfW,
		y: -halfH,
		sx: 1,
		sy: -1
	},
	{
		x: halfW,
		y: halfH,
		sx: 1,
		sy: 1
	},
	{
		x: -halfW,
		y: halfH,
		sx: -1,
		sy: 1
	}
];
var resolveSideEnds = (geometry, corners, side) => {
	const from = corners[side];
	const to = corners[(side + 1) % 4];
	const insetX = to.x === from.x ? 0 : geometry.cornerGap * (to.x > from.x ? 1 : -1);
	const insetY = to.y === from.y ? 0 : geometry.cornerGap * (to.y > from.y ? 1 : -1);
	return {
		startX: from.x + insetX,
		startY: from.y + insetY,
		endX: to.x - insetX,
		endY: to.y - insetY
	};
};
var resolveSonnetFrameLocalDimensions = (placement) => {
	const quarterTurns = Math.round(placement.rotation / (Math.PI / 2));
	const snappedRotation = quarterTurns * (Math.PI / 2);
	return Math.abs(placement.rotation - snappedRotation) < 1e-6 && Math.abs(quarterTurns % 2) === 1 ? {
		width: placement.measuredHeight,
		height: placement.measuredWidth
	} : {
		width: placement.measuredWidth,
		height: placement.measuredHeight
	};
};
var buildSonnetFrameDecor = (pixi, options) => {
	if (options.placement.role === "decoration") return null;
	const spec = resolveSonnetFrameDecorSpec(options.segment);
	if (!spec.applied) return null;
	const { placement, fontSize } = options;
	const pad = clamp(fontSize * .22, 8, 20);
	const frameDimensions = resolveSonnetFrameLocalDimensions(placement);
	const geometry = {
		halfW: frameDimensions.width / 2 + pad,
		halfH: frameDimensions.height / 2 + pad,
		cornerGap: 0,
		pad
	};
	geometry.cornerGap = clamp(Math.min(geometry.halfW, geometry.halfH) * (spec.variant === 1 ? .42 : .3), 6, 30);
	const color = dimmedColor(pixi, options.theme.primaryColor, .55);
	const corners = resolveCorners(geometry);
	const container = new pixi.Container();
	container.position.set(placement.x, placement.y);
	container.rotation = placement.rotation;
	const graphics = new pixi.Graphics();
	container.addChild(graphics);
	container.alpha = 0;
	const strokeWidth = clamp(fontSize * .03, 1.2, 2.2);
	const traceSides = (eased, dashed) => {
		for (let side = 0; side < 4; side++) {
			const sideProgress = clamp01((eased - side * .2) / .4);
			if (sideProgress <= 0) continue;
			const { startX, startY, endX, endY } = resolveSideEnds(geometry, corners, side);
			const tipX = startX + (endX - startX) * sideProgress;
			const tipY = startY + (endY - startY) * sideProgress;
			if (!dashed) {
				graphics.moveTo(startX, startY).lineTo(tipX, tipY).stroke({
					color,
					width: strokeWidth,
					alpha: .85
				});
				continue;
			}
			const sideLength = Math.hypot(endX - startX, endY - startY);
			if (sideLength < 1) continue;
			const ux = (endX - startX) / sideLength;
			const uy = (endY - startY) / sideLength;
			const dash = clamp(fontSize * .14, 5, 8);
			const gap = dash * .7;
			const traced = sideLength * sideProgress;
			for (let offset = 0; offset + dash <= traced + .001; offset += dash + gap) graphics.moveTo(startX + ux * offset, startY + uy * offset).lineTo(startX + ux * (offset + dash), startY + uy * (offset + dash)).stroke({
				color,
				width: strokeWidth,
				alpha: .85
			});
		}
	};
	const ornamentProgress = (eased, corner) => easeSonnetElasticOut(clamp01((eased - .35 - corner * .14) / .3));
	const drawCornerTicks = (eased) => {
		const arm = clamp(pad * .8, 5, 12);
		const offset = 3;
		corners.forEach((corner, index) => {
			const op = ornamentProgress(eased, index);
			if (op <= .02) return;
			const innerX = corner.x + corner.sx * offset;
			const innerY = corner.y + corner.sy * offset;
			graphics.moveTo(innerX + corner.sx * arm * op, innerY).lineTo(innerX, innerY).lineTo(innerX, innerY + corner.sy * arm * op).stroke({
				color,
				width: strokeWidth,
				alpha: .9 * Math.min(1, op)
			});
		});
	};
	const drawCornerFlowers = (eased) => {
		const radius = clamp(pad * .55, 4, 9);
		corners.forEach((corner, index) => {
			const op = ornamentProgress(eased, index);
			if (op <= .02) return;
			const petal = radius * .44 * op;
			graphics.circle(corner.x - radius, corner.y, petal).fill({
				color,
				alpha: .8
			});
			graphics.circle(corner.x + radius, corner.y, petal).fill({
				color,
				alpha: .8
			});
			graphics.circle(corner.x, corner.y - radius, petal).fill({
				color,
				alpha: .8
			});
			graphics.circle(corner.x, corner.y + radius, petal).fill({
				color,
				alpha: .8
			});
			graphics.circle(corner.x, corner.y, radius * .3 * op).fill({
				color: 16777215,
				alpha: .5
			});
		});
	};
	const drawBrackets = (eased) => {
		const arm = clamp(pad, 6, 14);
		const offset = 2.5;
		corners.forEach((corner, index) => {
			const op = ornamentProgress(eased, index);
			if (op <= .02) return;
			const innerX = corner.x + corner.sx * offset;
			const innerY = corner.y + corner.sy * offset;
			graphics.moveTo(innerX + corner.sx * arm * op, innerY).lineTo(innerX, innerY).lineTo(innerX, innerY + corner.sy * arm * op).stroke({
				color,
				width: strokeWidth * 1.4,
				alpha: .9
			});
			graphics.moveTo(innerX + corner.sx * (arm * op + 4), innerY + corner.sy * 4).lineTo(innerX + corner.sx * 4, innerY + corner.sy * 4).lineTo(innerX + corner.sx * 4, innerY + corner.sy * (arm * op + 4)).stroke({
				color,
				width: strokeWidth * .8,
				alpha: .5
			});
		});
		const diamond = clamp(pad * .45, 3.5, 7);
		for (let side = 0; side < 4; side++) {
			const op = ornamentProgress(eased, side);
			if (op <= .02) continue;
			const { startX, startY, endX, endY } = resolveSideEnds(geometry, corners, side);
			const midX = (startX + endX) / 2;
			const midY = (startY + endY) / 2;
			const size = diamond * op;
			graphics.poly([
				midX,
				midY - size,
				midX + size,
				midY,
				midX,
				midY + size,
				midX - size,
				midY
			]).fill({
				color,
				alpha: .85
			});
		}
	};
	const drawCornerTriangles = (eased) => {
		const size = clamp(pad * .6, 4, 9);
		const offset = 2;
		corners.forEach((corner, index) => {
			const op = ornamentProgress(eased, index);
			if (op <= .02) return;
			const diagX = corner.sx / Math.SQRT2;
			const diagY = corner.sy / Math.SQRT2;
			const perpX = corner.sy / Math.SQRT2;
			const perpY = -corner.sx / Math.SQRT2;
			const tipX = corner.x + diagX * (offset + size * op);
			const tipY = corner.y + diagY * (offset + size * op);
			const baseX = corner.x + diagX * offset;
			const baseY = corner.y + diagY * offset;
			const half = size * .7 * op;
			graphics.poly([
				tipX,
				tipY,
				baseX + perpX * half,
				baseY + perpY * half,
				baseX - perpX * half,
				baseY - perpY * half
			]).fill({
				color,
				alpha: .85
			});
			graphics.circle(corner.x, corner.y, strokeWidth).fill({
				color,
				alpha: .9
			});
		});
	};
	let drawnProgress = NaN;
	const update = (progress) => {
		const clamped = clamp01(progress);
		if (clamped === drawnProgress) return;
		drawnProgress = clamped;
		const eased = easeSonnetExpoOut(clamped);
		graphics.clear();
		container.alpha = eased <= 0 ? 0 : 1;
		if (eased <= 0) return;
		traceSides(eased, spec.variant === 3);
		if (spec.variant === 0) drawCornerTicks(eased);
		else if (spec.variant === 1) drawCornerFlowers(eased);
		else if (spec.variant === 2) drawBrackets(eased);
		else drawCornerTriangles(eased);
	};
	const growDuration = resolveSonnetGlyphMotionDuration({
		startTime: options.shotStartTime,
		endTime: options.shotEndTime
	}) * 1.25;
	const startTime = options.firstGlyphStartTime;
	return {
		container,
		startTime,
		endTime: startTime + growDuration,
		update
	};
};
//#endregion
//#region src/components/visualizer/sonnet/sonnetTextViewBuilder.ts
var measureText = (text, fontSpec, fontSize) => {
	try {
		return layoutWithLines(prepareWithSegments(text || " ", fontSpec), 99999, fontSize * 1.2).lines[0]?.width ?? text.length * fontSize * .6;
	} catch {
		return text.length * fontSize * .6;
	}
};
var buildSonnetTextView = (pixi, options) => {
	const { Text, TextStyle } = pixi;
	const { segment, placement: originalPlacement } = options;
	const placement = { ...originalPlacement };
	const fontSize = options.baseFontSize * placement.fontScale;
	const normalOffsetSeed = hashVisualizerSeed([
		segment.text,
		segment.startOffset,
		segment.endOffset,
		options.segmentIndex,
		"normal-offset"
	].join(":"));
	const normalOffset = resolveSonnetSegmentNormalOffset(placement.role, placement.layoutDirection, placement.rotation, fontSize, normalOffsetSeed / 4294967295);
	placement.x += normalOffset.x;
	placement.y += normalOffset.y;
	const isKeyword = options.theme.wordColors?.find((w) => w.word.toLowerCase() === segment.text.toLowerCase());
	const bodyColor = options.theme.primaryColor;
	const glowColor = isKeyword ? isKeyword.color : isSonnetEmphasisRole(placement.role) ? options.theme.primaryColor : options.theme.accentColor;
	const isDecoration = placement.role === "decoration";
	const renderWeight = resolveSonnetRoleFontWeight(options.fontWeight, placement.role);
	const fontSpec = `${renderWeight} ${fontSize}px ${options.fontFamily}`;
	const zDepth = resolveSonnetSegmentDepth(placement.role);
	Math.abs(zDepth) * fontSize * .12;
	const hasGlow = options.glowEnabled && !isDecoration;
	const glowBlur = Math.max(12, fontSize * .18);
	let glowStrength = 0;
	if (hasGlow) {
		const glowRgb = pixi.Color.shared.setValue(glowColor);
		glowStrength = resolveGlowColorStrength(glowRgb.red * 255, glowRgb.green * 255, glowRgb.blue * 255);
	}
	const baseDropShadow = glowStrength > 0 ? {
		color: glowColor,
		alpha: .8 * glowStrength,
		blur: glowBlur,
		distance: 0
	} : void 0;
	const style = new TextStyle({
		fontFamily: options.fontFamily,
		fontWeight: String(renderWeight),
		fontSize,
		fill: isDecoration ? "transparent" : bodyColor,
		stroke: isDecoration ? {
			color: glowColor,
			width: Math.max(1, Math.min(8, fontSize * .006))
		} : void 0,
		align: "center",
		dropShadow: baseDropShadow,
		padding: hasGlow ? Math.max(20, glowBlur * 2.5) : 0
	});
	const ghostStyle = placement.role === "semi-hero" ? new TextStyle({
		fontFamily: options.fontFamily,
		fontWeight: String(renderWeight),
		fontSize,
		fill: "transparent",
		stroke: {
			color: glowColor,
			width: Math.max(1, Math.min(8, fontSize * .006))
		},
		align: "center"
	}) : void 0;
	const ghostNormal = (() => {
		const screen = placement.layoutDirection === "vertical" ? {
			x: 1,
			y: 0
		} : {
			x: 0,
			y: 1
		};
		const cosine = Math.cos(-placement.rotation);
		const sine = Math.sin(-placement.rotation);
		return {
			x: screen.x * cosine - screen.y * sine,
			y: screen.x * sine + screen.y * cosine
		};
	})();
	const ghostSpread = fontSize * .85;
	const ghostDuration = Math.min(.7, Math.max(.4, (options.shotEndTime - options.shotStartTime) * .12 + .1));
	if (segment.text === "♪") {
		const staffView = buildSonnetStaffView(pixi, placement, options.theme, options.baseFontSize, options.shotStartTime, options.width, options.textLayer);
		const guide = createSonnetGuide(pixi, segment, placement, options.theme, fontSize, staffView.startTime);
		if (!isDecoration) options.guideLayer.addChild(guide.container);
		return {
			segmentIndex: options.segmentIndex,
			displayText: segment.text,
			role: placement.role,
			fontScale: placement.fontScale,
			x: placement.x,
			y: placement.y,
			rotation: placement.rotation,
			enterX: placement.enterX,
			enterY: placement.enterY,
			vertical: placement.vertical,
			timingPhase: placement.timingPhase,
			guide,
			glyphs: [staffView],
			trackingGlyphs: [staffView]
		};
	}
	const glyphs = buildSonnetGlyphLayout(segment, placement, fontSize, (char) => measureText(char, fontSpec, fontSize), {
		startTime: options.shotStartTime,
		endTime: options.shotEndTime
	}).map((glyph) => {
		const display = new Text({
			text: glyph.char,
			style
		});
		display.anchor.set(.5);
		if (isDecoration) display.alpha = .2;
		const wrapper = new pixi.Container();
		wrapper.rotation = placement.rotation;
		wrapper.position.set(glyph.baseX, glyph.baseY);
		wrapper.alpha = 0;
		let caWrapperNode;
		let caCyanNode;
		let caRedNode;
		let caOffsetValue;
		if (!isDecoration) {
			const isHero = isSonnetEmphasisRole(placement.role);
			caOffsetValue = fontSize * (isHero ? .025 : .01);
			const caCyan = new Text({
				text: glyph.char,
				style
			});
			caCyan.tint = 65535;
			caCyan.blendMode = "screen";
			caCyan.anchor.set(.5);
			caCyan.alpha = isHero ? .8 : .5;
			const caRed = new Text({
				text: glyph.char,
				style
			});
			caRed.tint = 16711748;
			caRed.blendMode = "screen";
			caRed.anchor.set(.5);
			caRed.alpha = isHero ? .8 : .5;
			const caWrapper = new pixi.Container();
			caWrapper.rotation = wrapper.rotation;
			caWrapper.position.copyFrom(wrapper.position);
			caWrapper.alpha = 0;
			caWrapper.addChild(caCyan, caRed);
			options.caLayer.addChild(caWrapper);
			caWrapperNode = caWrapper;
			caCyanNode = caCyan;
			caRedNode = caRed;
		}
		wrapper.addChild(display);
		let ghosts;
		if (ghostStyle) {
			ghosts = [];
			const side = normalOffsetSeed % 2 === 0 ? 1 : -1;
			for (let layer = 1; layer <= 2; layer++) {
				const ghost = new Text({
					text: glyph.char,
					style: ghostStyle
				});
				ghost.anchor.set(.5);
				ghost.alpha = 0;
				ghost.visible = false;
				wrapper.addChildAt(ghost, 0);
				const factor = layer === 1 ? 1 : 1.7;
				ghosts.push({
					node: ghost,
					dirX: ghostNormal.x * side * factor * ghostSpread,
					dirY: ghostNormal.y * side * factor * ghostSpread,
					alphaBase: layer === 1 ? .3 : .16
				});
			}
		}
		options.textLayer.addChild(wrapper);
		return {
			display: wrapper,
			halo: null,
			caWrapper: caWrapperNode,
			caCyan: caCyanNode,
			caRed: caRedNode,
			caOffset: caOffsetValue,
			ghosts,
			ghostDuration: ghosts ? ghostDuration : void 0,
			baseX: glyph.baseX,
			baseY: glyph.baseY,
			enterX: glyph.enterX,
			enterY: glyph.enterY,
			entryRotation: glyph.entryRotation,
			finalRotation: placement.rotation,
			startTime: glyph.startTime,
			settleTime: glyph.settleTime,
			zDepth,
			isTextGlyph: true
		};
	});
	const isChorusParagraph = options.paragraphKind === "chorus";
	const textSeed = segment.text.split("").reduce((a, b) => a + b.charCodeAt(0), 0) + options.segmentIndex * 13;
	const isChorusEffect = isChorusParagraph || textSeed % 100 < 35;
	const shapeThreshold = isChorusEffect ? 26 : 15;
	const hasFrameDecor = resolveSonnetFrameDecorSpec(segment).applied;
	if (options.showFixedGeo && textSeed % 100 < shapeThreshold && !isDecoration && segment.isWordLike && !hasFrameDecor && glyphs.length > 0) {
		const bgWrapper = new pixi.Container();
		bgWrapper.position.set(placement.x, placement.y);
		bgWrapper.rotation = placement.rotation;
		bgWrapper.alpha = 0;
		const bgShape = buildSonnetTextFixedGeo(pixi, {
			seed: textSeed,
			isChorusEffect,
			fontSize,
			layoutWidth: options.width,
			theme: options.theme
		});
		bgWrapper.addChild(bgShape);
		options.textLayer.addChildAt(bgWrapper, 0);
		const firstGlyph = glyphs[0];
		const bgGlyph = {
			display: bgWrapper,
			halo: null,
			baseX: placement.x,
			baseY: placement.y,
			enterX: placement.enterX,
			enterY: placement.enterY,
			entryRotation: 0,
			finalRotation: placement.rotation,
			startTime: firstGlyph.startTime,
			settleTime: firstGlyph.settleTime,
			zDepth: -.5 - textSeed % 5 * .1,
			isBackgroundShape: true,
			isTextGlyph: false
		};
		glyphs.unshift(bgGlyph);
	}
	const guide = createSonnetGuide(pixi, segment, placement, options.theme, fontSize, glyphs[0]?.startTime ?? options.shotStartTime);
	if (!isDecoration) options.guideLayer.addChild(guide.container);
	const frameDecor = buildSonnetFrameDecor(pixi, {
		segment,
		placement,
		theme: options.theme,
		fontSize,
		shotStartTime: options.shotStartTime,
		shotEndTime: options.shotEndTime,
		firstGlyphStartTime: glyphs.find((glyph) => glyph.isTextGlyph !== false)?.startTime ?? segment.startTime
	});
	if (frameDecor) options.textLayer.addChildAt(frameDecor.container, 0);
	return {
		segmentIndex: options.segmentIndex,
		displayText: segment.text,
		role: placement.role,
		fontScale: placement.fontScale,
		x: placement.x,
		y: placement.y,
		rotation: placement.rotation,
		enterX: placement.enterX,
		enterY: placement.enterY,
		vertical: placement.vertical,
		timingPhase: placement.timingPhase,
		guide,
		frameDecor,
		glyphs,
		trackingGlyphs: resolveSonnetCameraTrackingGlyphs(glyphs)
	};
};
//#endregion
//#region src/components/visualizer/sonnet/sonnetGlitchFilter.ts
var fragment = `
in vec2 vTextureCoord;
out vec4 finalColor;

uniform sampler2D uTexture;
uniform highp vec4 uInputSize;
uniform highp vec4 uOutputFrame;
uniform vec4 uInputClamp;
uniform float uAmount;
uniform float uSeed;

float hash(vec2 value) {
    return fract(sin(dot(value, vec2(12.9898, 78.233))) * 43758.5453);
}

void main(void) {
    // Bands and shifts are laid out on the viewport (the filter area), not on the pooled texture:
    // its power-of-two size changes with the pass resolution, and the tear changed with it. The
    // counts and widths are what a 1920x1080 window showed at resolution 1.
    vec2 frameSize = max(uOutputFrame.zw, vec2(1.0));
    float screenY = vTextureCoord.y * uInputSize.y / frameSize.y;
    float shiftToUv = frameSize.x * uInputSize.z;
    float coarseBand = floor(screenY * 14.0);
    float fineBand = floor(screenY * 58.0);
    float coarseNoise = hash(vec2(coarseBand, uSeed));
    float fineNoise = hash(vec2(fineBand + 41.0, uSeed * 1.37));
    float coarseGate = step(0.58, coarseNoise);
    float fineGate = step(0.88, fineNoise);
    float coarseShift = (hash(vec2(coarseBand + 17.0, uSeed)) * 2.0 - 1.0)
        * coarseGate * uAmount * 0.1 * shiftToUv;
    float fineShift = (hash(vec2(fineBand + 73.0, uSeed)) * 2.0 - 1.0)
        * fineGate * uAmount * 0.037 * shiftToUv;
    vec2 sampleUv = vec2(vTextureCoord.x + coarseShift + fineShift, vTextureCoord.y);
    vec4 color = texture(uTexture, clamp(sampleUv, uInputClamp.xy, uInputClamp.zw));

    // Brightness tears affect every color channel equally: glitch structure without RGB dispersion.
    float tear = (coarseGate * (coarseNoise - 0.58) + fineGate * 0.12) * uAmount;
    color.rgb *= 1.0 + tear * 0.42;
    finalColor = color;
}
`;
var createSonnetGlitchEffect = (pixi) => {
	const uniforms = new pixi.UniformGroup({
		uAmount: {
			value: 0,
			type: "f32"
		},
		uSeed: {
			value: 0,
			type: "f32"
		}
	});
	const filter = new pixi.Filter({
		glProgram: pixi.GlProgram.from({
			vertex: PIXI_FILTER_VERTEX,
			fragment,
			name: "sonnet-mono-glitch"
		}),
		resources: { glitchUniforms: uniforms },
		padding: 0,
		resolution: "inherit",
		antialias: "inherit"
	});
	filter.enabled = false;
	return {
		filter,
		update: (amount, seed) => {
			uniforms.uniforms.uAmount = amount;
			uniforms.uniforms.uSeed = seed;
		}
	};
};
var buildSonnetMeasuredBoundsDebug = (pixi, placements) => {
	const layer = new pixi.Container();
	layer.visible = false;
	return layer;
};
var sonnetDebugState = {
	activeShot: null,
	paragraphIndex: -1
};
var resolveSonnetGeoVariantLabel = (variant) => {
	if (variant >= 48) {
		const name = SONNET_EXTENDED_GEO_VARIANTS[variant - 48];
		return name ? `extended #${variant} ${name}` : `extended #${variant}`;
	}
	if (variant >= 36) {
		const name = SONNET_OPEN_GEO_VARIANTS[variant - 36];
		return name ? `open #${variant} ${name}` : `open #${variant}`;
	}
	if (variant >= 24) {
		const name = SONNET_THEMED_GEO_VARIANTS[variant - 24];
		return name ? `themed #${variant} ${name}` : `themed #${variant}`;
	}
	if (variant >= 18) return `additional #${variant}`;
	return `core #${variant}`;
};
var labelFor = (prefix, names, variant) => {
	const name = names[variant];
	return name ? `${prefix} #${variant} ${name}` : `${prefix} #${variant}`;
};
var createSonnetShotDebugInfo = (options) => ({
	programSeed: options.programSeed,
	paragraphId: options.paragraphId,
	paragraphKind: options.paragraphKind,
	shotId: options.shot.id,
	shotKind: options.shot.kind,
	shotIndex: options.shotIndex,
	shotCount: options.shotCount,
	lineIndices: [...options.shot.lineIndices],
	startTime: options.shot.startTime,
	endTime: options.shot.endTime,
	camera: { ...options.shot.camera },
	baseFontSize: options.baseFontSize,
	wordCount: options.wordCount,
	geoVariant: options.geoVariant,
	geoVariantLabel: options.geoVariant === null ? null : resolveSonnetGeoVariantLabel(options.geoVariant),
	backgroundMgLabel: labelFor("bgMG", SONNET_BACKGROUND_MG_VARIANTS, options.backgroundMgVariant),
	fixedGeoLabel: options.fixedGeoVariant === null ? null : labelFor("fixedGeo", SONNET_FIXED_GEO_VARIANTS, options.fixedGeoVariant),
	backgroundDecorLabel: labelFor("decor", SONNET_BACKGROUND_DECOR_VARIANTS, options.backgroundDecorVariant),
	segments: options.placements.map((placement) => ({
		text: options.segmentTexts[placement.segmentIndex] ?? placement.displayText,
		role: placement.role,
		x: placement.x,
		y: placement.y,
		width: placement.measuredWidth,
		height: placement.measuredHeight,
		fontScale: placement.fontScale,
		vertical: placement.vertical
	}))
});
//#endregion
//#region src/components/visualizer/sonnet/sonnetSceneBuilder.ts
/** The transition blur runs at this share of the canvas resolution: it is blurring anyway. */
var SONNET_TRANSITION_BLUR_RESOLUTION_SHARE = .5;
/**
* The antialiasing the filters on a scene container ask for. Pixi runs one container's enabled
* filters as a single pass, multisampled only when none of them refuses, so they have to agree.
*
* - 'off': nothing is multisampled, the post-process chain included (it asks for 'on' by itself).
* - With a post-process chain: 'on', like the chain. The canvas is not multisampled by default
*   while post-processing is on, the pass is.
* - 'on' without a chain: the canvas is multisampled, and the transition and outro passes follow it.
* - 'auto' without a chain: the transition and outro passes are not multisampled. They last a few
*   frames and tear or blur the picture anyway, while a 4-sample target at the canvas resolution
*   would stay in the texture pool for good: at 1920x1080 and the default 1.5x that is about
*   130 MB against 32 MB.
*/
var resolveSonnetSceneFilterAntialias = (mode, hasPostProcessChain) => {
	if (mode === "off") return "off";
	if (hasPostProcessChain) return "on";
	return mode === "on" ? "inherit" : "off";
};
var colorNumber = (pixi, color) => pixi.Color.shared.setValue(color).toNumber();
var shouldDrawSonnetSceneBackdrop = (showBackgroundMg, transparentBackground) => showBackgroundMg && !transparentBackground;
var buildSonnetScene = (pixi, options, iconTextures, paragraph) => {
	const { Container, Graphics, Sprite } = pixi;
	const width = Math.max(options.host.clientWidth, 320);
	const height = Math.max(options.host.clientHeight, 240);
	const container = new Container();
	const sceneBackgroundLayer = new Container();
	const showOnlyText = options.tuning.showOnlyText;
	const showBackgroundMg = !showOnlyText && options.tuning.showBackgroundMg;
	const showFixedGeo = !showOnlyText && options.tuning.showFixedGeo;
	const showBackgroundDecor = !showOnlyText && options.tuning.showBackgroundDecor;
	const showGuide = !showOnlyText && options.tuning.showGuide;
	const showOuterMetadata = !showOnlyText && options.tuning.outerFrameMode === "full";
	const sceneSeed = hashVisualizerSeed(`${options.programSeed}:${paragraph.id}`);
	const postProcessProfile = resolveSonnetPostProcessProfile(options.theme, options.tuning, options.staticMode);
	const fontFamily = resolveThemeFontStack(options.theme);
	const manualFontWeight = normalizeFontWeight(options.theme.fontWeight);
	const postProcessFilters = [];
	if (showBackgroundMg) {
		const density = Math.round(4 + options.tuning.mgDensity * 5);
		if (shouldDrawSonnetSceneBackdrop(showBackgroundMg, options.transparentBackground)) sceneBackgroundLayer.addChild(new Graphics().rect(0, 0, width, height).fill({
			color: colorNumber(pixi, options.theme.backgroundColor),
			alpha: .1
		}));
		for (let index = 0; index < density; index += 1) {
			const x = (sceneSeed + index * 97) % 997 / 997 * width;
			const y = (sceneSeed + index * 193) % 991 / 991 * height;
			const length = 32 + (sceneSeed + index * 43) % 180;
			sceneBackgroundLayer.addChild(new Graphics().moveTo(x, y).lineTo(Math.min(width, x + length), y).stroke({
				color: colorNumber(pixi, index % 2 ? options.theme.secondaryColor : options.theme.accentColor),
				width: index % 3 === 0 ? 2 : 1,
				alpha: .12 + index % 4 * .04
			}));
		}
	}
	const { Text, TextStyle } = pixi;
	if (options.theme.name) {
		const nameText = new Text({
			text: `[ THEME ] ${options.theme.name.toUpperCase()}`,
			style: new TextStyle({
				fontFamily,
				fontWeight: manualFontWeight === null ? "bold" : String(manualFontWeight),
				fontSize: 14,
				fill: options.theme.primaryColor,
				letterSpacing: 4
			})
		});
		nameText.alpha = .2;
		nameText.rotation = -Math.PI / 2;
		nameText.position.set(20, height - 20);
		nameText.anchor.set(0, 1);
		if (showOuterMetadata) sceneBackgroundLayer.addChild(nameText);
	}
	if (options.theme.description) {
		const descText = new Text({
			text: options.theme.description,
			style: new TextStyle({
				fontFamily,
				fontWeight: manualFontWeight === null ? void 0 : String(manualFontWeight),
				fontSize: 12,
				fill: options.theme.secondaryColor,
				wordWrap: true,
				wordWrapWidth: width * .3
			})
		});
		descText.alpha = .3;
		descText.position.set(width - 20, 20);
		descText.anchor.set(1, 0);
		if (showOuterMetadata) sceneBackgroundLayer.addChild(descText);
	}
	container.addChild(sceneBackgroundLayer);
	const shots = paragraph.shots.map((shot, shotIndex) => {
		const shotContainer = new Container();
		const linesSegments = shot.lineIndices.map((lineIndex) => paragraph.lines.find((item) => item.sourceIndex === lineIndex)).filter(Boolean).map((line) => line.segments.filter(isSonnetLayoutSegment)).filter((segs) => segs.length > 0);
		const segments = linesSegments.flat();
		const wordCount = Math.max(1, segments.filter((segment) => segment.isWordLike).length);
		const heroScale = shot.kind === "type-impact" ? 1.55 : shot.kind === "quiet-tableau" ? .82 : 1;
		const fontSize = Math.max(24, Math.min(112, width / Math.max(7, wordCount * 2.15) * heroScale * options.lyricsFontScale));
		const views = [];
		const placements = resolveSonnetTypographyLayout({
			lines: linesSegments,
			shotKind: shot.kind,
			paragraphKind: paragraph.kind,
			width,
			height,
			baseFontSize: fontSize,
			fontFamily,
			fontWeight: manualFontWeight
		});
		const shotSeed = sceneSeed + shotIndex * 97;
		const mgLayer = buildSonnetShotMg(pixi, shot.kind, options.theme, width, height, shotSeed, iconTextures, options.smartBeatEnabled);
		shotContainer.addChild(mgLayer);
		const mgBackgroundLayer = mgLayer.bgLayer;
		const mgGeoLayer = mgLayer.geoLayer;
		const mgParticleLayer = mgLayer.particleLayer;
		const mgFixedGeoLayer = mgLayer.fixedGeoLayer;
		mgLayer.visible = showBackgroundMg || showFixedGeo || showBackgroundDecor;
		if (mgBackgroundLayer) mgBackgroundLayer.visible = showBackgroundMg;
		if (mgGeoLayer) mgGeoLayer.visible = showBackgroundMg;
		if (mgParticleLayer) mgParticleLayer.visible = showBackgroundDecor;
		if (mgFixedGeoLayer) mgFixedGeoLayer.visible = showFixedGeo;
		const { layer: haloLayer, filters: haloFilters } = createSonnetHaloLayer(pixi, postProcessProfile);
		const guideLayer = new Container();
		const textLayer = new Container();
		const caLayer = new Container();
		textLayer.addChild(caLayer);
		guideLayer.visible = showGuide;
		haloLayer.visible = !showOnlyText;
		shotContainer.addChild(guideLayer, haloLayer, textLayer);
		postProcessFilters.push(...haloFilters);
		let staffViewAdded = false;
		placements.forEach((placement, placementIndex) => {
			const segment = segments[placement.segmentIndex];
			if (segment.text === "♪") {
				if (staffViewAdded) return;
				staffViewAdded = true;
			}
			views.push(buildSonnetTextView(pixi, {
				segment,
				placement,
				segmentIndex: placement.segmentIndex,
				baseFontSize: fontSize,
				shotStartTime: shot.startTime,
				shotEndTime: shot.endTime,
				paragraphKind: paragraph.kind,
				width,
				fontFamily,
				fontWeight: manualFontWeight,
				theme: options.theme,
				glowEnabled: postProcessProfile.glowStrength > 0,
				showFixedGeo,
				guideLayer,
				haloLayer,
				textLayer,
				caLayer
			}));
		});
		const bounds = shotContainer.getLocalBounds();
		shotContainer.addChild(buildSonnetMeasuredBoundsDebug(pixi, placements));
		const usesGeoMg = shot.kind === "type-impact" || shot.kind === "fragment-collage";
		const debugInfo = createSonnetShotDebugInfo({
			programSeed: options.programSeed,
			paragraphId: paragraph.id,
			paragraphKind: paragraph.kind,
			shot,
			shotIndex,
			shotCount: paragraph.shots.length,
			baseFontSize: fontSize,
			wordCount,
			geoVariant: usesGeoMg ? resolveSonnetGeoVariant(shotSeed) : null,
			backgroundMgVariant: resolveSonnetBackgroundMgVariant(shotSeed),
			fixedGeoVariant: usesGeoMg ? resolveSonnetFixedGeoVariant(shotSeed) : null,
			backgroundDecorVariant: resolveSonnetBackgroundDecorVariant(shotSeed),
			placements,
			segmentTexts: segments.map((segment) => segment.text)
		});
		const heroPlacement = placements.find((p) => p.role === "hero");
		const focusX = shot.kind === "poster-blocks" ? 0 : heroPlacement ? heroPlacement.x : bounds.x + bounds.width / 2;
		const focusY = shot.kind === "poster-blocks" ? 0 : heroPlacement ? heroPlacement.y : bounds.y + bounds.height / 2;
		shotContainer.pivot.set(focusX, focusY);
		shotContainer.position.set(width * (shot.kind === "poster-blocks" ? .5 : .5 + shot.camera.x), height * (shot.kind === "poster-blocks" ? .5 : .48 + shot.camera.y + (shotIndex % 2 ? .025 : -.025)));
		container.addChild(shotContainer);
		return {
			shot,
			container: shotContainer,
			segments: views,
			debugInfo,
			baseX: shotContainer.x,
			baseY: shotContainer.y,
			basePivotX: focusX,
			basePivotY: focusY,
			haloLayer,
			haloBaseAlpha: haloLayer.alpha,
			mgLayer,
			mgBackgroundLayer,
			mgGeoLayer,
			mgParticleLayer,
			mgFixedGeoLayer
		};
	});
	if (!showOnlyText) {
		const sceneFilters = applySonnetScenePostProcess(pixi, container, postProcessProfile, sceneSeed);
		if (sceneFilters.length > 0) {
			container.filterArea = new pixi.Rectangle(0, 0, width, height);
			sceneFilters.forEach((filter) => {
				filter.resolution = "inherit";
				if (options.antialiasMode === "off") filter.antialias = "off";
			});
			postProcessFilters.push(...sceneFilters);
		}
	}
	const filterAntialias = resolveSonnetSceneFilterAntialias(options.antialiasMode, postProcessFilters.length > 0);
	const transitionBlurFilter = options.tuning.enableTransitions && !options.staticMode ? new pixi.BlurFilter({
		strength: 0,
		quality: 1,
		kernelSize: 5,
		resolution: options.renderResolution * SONNET_TRANSITION_BLUR_RESOLUTION_SHARE
	}) : null;
	if (transitionBlurFilter) {
		transitionBlurFilter.antialias = filterAntialias;
		transitionBlurFilter.repeatEdgePixels = true;
		transitionBlurFilter.enabled = false;
		container.filters = [...container.filters ?? [], transitionBlurFilter];
		postProcessFilters.push(transitionBlurFilter);
	}
	const transitionGlitchEffect = (options.tuning.enableTransitions || options.smartBeatEnabled) && !options.staticMode ? createSonnetGlitchEffect(pixi) : null;
	if (transitionGlitchEffect) {
		transitionGlitchEffect.filter.antialias = filterAntialias;
		container.filters = [...container.filters ?? [], transitionGlitchEffect.filter];
		postProcessFilters.push(transitionGlitchEffect.filter);
	}
	if (transitionBlurFilter || transitionGlitchEffect) container.filterArea = new pixi.Rectangle(0, 0, width, height);
	container.visible = false;
	return {
		paragraph,
		container,
		shots,
		shotTimeline: shots.map((shot) => shot.shot),
		postProcessFilters,
		filterAntialias,
		transitionBlurFilter,
		transitionGlitchEffect,
		activeShotIndex: -1
	};
};
//#endregion
//#region src/components/visualizer/sonnet/sonnetCredits.ts
var normalizeMetadata = (value) => value?.trim() ?? "";
var resolveSonnetCreditsFrame = (time, finalLyricEndTime) => {
	const elapsed = time - finalLyricEndTime;
	if (elapsed <= 0) return {
		active: false,
		lyricAlpha: 1,
		lyricBlur: 0,
		posterAlpha: 0,
		posterOffsetY: .04,
		posterScale: .965
	};
	const lyricExit = easeSonnetInOut(clamp01(elapsed / 1.25));
	const posterEnter = easeSonnetInOut(clamp01((elapsed - .38) / 1.55));
	return {
		active: true,
		lyricAlpha: 1 - lyricExit,
		lyricBlur: lyricExit * 18,
		posterAlpha: posterEnter,
		posterOffsetY: (1 - posterEnter) * .04,
		posterScale: .965 + posterEnter * .035
	};
};
var hasSonnetCreditsMetadata = (metadata) => Boolean(normalizeMetadata(metadata.title) || normalizeMetadata(metadata.artist) || normalizeMetadata(metadata.album));
var buildSonnetCreditsPoster = (pixi, theme, metadata, width, height, lyricsFontScale) => {
	const container = new pixi.Container();
	const title = normalizeMetadata(metadata.title);
	const artist = normalizeMetadata(metadata.artist);
	const album = normalizeMetadata(metadata.album);
	const fontFamily = resolveThemeFontStack(theme);
	const titleWeight = resolveThemeFontWeight(theme, 700);
	const detailWeight = resolveThemeFontWeight(theme, 500);
	const left = Math.max(38, width * .105);
	const right = Math.max(38, width * .09);
	const contentWidth = Math.max(220, width - left - right);
	const titleSize = Math.max(42, Math.min(118, width * .088 * lyricsFontScale));
	const detailSize = Math.max(13, Math.min(25, width * .018 * lyricsFontScale));
	const accent = pixi.Color.shared.setValue(theme.accentColor).toNumber();
	const primary = pixi.Color.shared.setValue(theme.primaryColor).toNumber();
	const secondary = pixi.Color.shared.setValue(theme.secondaryColor).toNumber();
	const geometry = new pixi.Graphics();
	geometry.rect(left, height * .155, Math.max(42, width * .075), 5).fill({
		color: accent,
		alpha: .95
	}).rect(left, height * .155, 2, height * .57).fill({
		color: primary,
		alpha: .22
	}).rect(width - right - 8, height * .225, 8, height * .34).fill({
		color: secondary,
		alpha: .32
	}).moveTo(left, height * .79).lineTo(width - right, height * .79).stroke({
		color: primary,
		width: 1,
		alpha: .36
	});
	container.addChild(geometry);
	if (artist) {
		const artistText = new pixi.Text({
			text: artist.toLocaleUpperCase(),
			style: new pixi.TextStyle({
				fontFamily,
				fontWeight: String(detailWeight),
				fontSize: detailSize,
				fill: theme.accentColor,
				letterSpacing: Math.max(2, detailSize * .18),
				wordWrap: true,
				wordWrapWidth: contentWidth * .72
			})
		});
		artistText.position.set(left + 20, height * .205);
		container.addChild(artistText);
	}
	if (title) {
		const titleText = new pixi.Text({
			text: title,
			style: new pixi.TextStyle({
				fontFamily,
				fontWeight: String(titleWeight),
				fontSize: titleSize,
				fill: theme.primaryColor,
				leading: -Math.max(2, titleSize * .08),
				letterSpacing: -Math.max(.5, titleSize * .018),
				wordWrap: true,
				wordWrapWidth: contentWidth * .88,
				breakWords: true
			})
		});
		titleText.position.set(left + 16, height * .285);
		container.addChild(titleText);
	}
	if (album) {
		const albumText = new pixi.Text({
			text: `— ${album}`,
			style: new pixi.TextStyle({
				fontFamily,
				fontWeight: String(detailWeight),
				fontSize: detailSize * .92,
				fill: theme.secondaryColor,
				letterSpacing: Math.max(1, detailSize * .1),
				wordWrap: true,
				wordWrapWidth: contentWidth * .72
			})
		});
		albumText.position.set(left + 18, height * .825);
		container.addChild(albumText);
	}
	container.pivot.set(width / 2, height / 2);
	container.position.set(width / 2, height / 2);
	return container;
};
//#endregion
//#region src/components/visualizer/sonnet/sonnetShotFrame.ts
/** Reads a mod modulation key, falling back to 1 so the frame is unchanged when absent. */
var readSonnetModulation = (modulation, key) => {
	const value = modulation?.[key];
	return typeof value === "number" && Number.isFinite(value) ? value : 1;
};
var shotTrackingCache = /* @__PURE__ */ new WeakMap();
var resolveShotTracking = (view) => {
	const cached = shotTrackingCache.get(view);
	if (cached) return cached;
	let trackSegments = view.segments.filter((s) => s.role !== "decoration" && s.trackingGlyphs.length > 0);
	if (trackSegments.length === 0) trackSegments = view.segments.filter((s) => s.trackingGlyphs.length > 0);
	const revealDoneTime = trackSegments.length > 0 ? Math.max(...trackSegments.map((segment) => segment.trackingGlyphs.at(-1)?.startTime ?? view.shot.endTime)) : view.shot.endTime;
	const focusRanges = trackSegments.map((segment) => ({
		startTime: segment.trackingGlyphs[0]?.startTime ?? view.shot.startTime,
		endTime: segment.trackingGlyphs.at(-1)?.startTime ?? view.shot.endTime
	}));
	const tracking = {
		trackSegments,
		revealDoneTime,
		focusRanges
	};
	shotTrackingCache.set(view, tracking);
	return tracking;
};
var updateSonnetShot = (view, time, width, height, shakeIntensity, { tuning, smartBeatEnabled, theme, audioBands, audioPower: audioPowerValue, mod, beatFx }) => {
	const progress = resolveShotProgress(view.shot, time);
	const motion = tuning.typographyMotion * resolveSonnetAnimationScale(theme) * mod("motionScale");
	const camera = tuning.cameraIntensity * resolveSonnetAnimationScale(theme) * mod("cameraScale");
	const cameraFrame = resolveShotMotionFrame(view.shot.kind, progress);
	const gapTime = Math.max(0, time - view.shot.endTime);
	if (gapTime > 0) {
		const tailStart = resolveShotMotionFrame(view.shot.kind, .8);
		const dx = cameraFrame.x - tailStart.x;
		const dy = cameraFrame.y - tailStart.y;
		const dScale = cameraFrame.scale - tailStart.scale;
		const dRot = cameraFrame.rotation - tailStart.rotation;
		const driftSpeed = (1 - Math.exp(-gapTime * .4)) * 2 * mod("driftScale");
		cameraFrame.x += dx * driftSpeed;
		cameraFrame.y += dy * driftSpeed;
		cameraFrame.scale += dScale * driftSpeed;
		cameraFrame.rotation += dRot * driftSpeed;
	}
	const shake = resolveTimelineShake(time, shakeIntensity);
	const { trackSegments, revealDoneTime, focusRanges } = resolveShotTracking(view);
	const breathWeight = resolveSonnetBreathWeight(time, revealDoneTime);
	if (breathWeight > 0) {
		const breathPhase = hashVisualizerSeed(view.shot.id) % 1024 / 1024 * Math.PI * 2;
		const breath = resolveSonnetCameraBreath(time, breathPhase);
		const breathScale = mod("breathScale");
		cameraFrame.x += breath.x * breathWeight * breathScale;
		cameraFrame.y += breath.y * breathWeight * breathScale;
		cameraFrame.scale += breath.scale * breathWeight * breathScale;
		cameraFrame.rotation += breath.rotation * breathWeight * breathScale;
	}
	let currentFocusX = view.basePivotX;
	let currentFocusY = view.basePivotY;
	if (trackSegments.length > 0) {
		const resolveFocusAtTime = (focusTime) => {
			let focusX = 0;
			let focusY = 0;
			const focusWeights = resolveSonnetFocusWeights(focusRanges, focusTime);
			for (let i = 0; i < trackSegments.length; i++) {
				const seg = trackSegments[i];
				if (seg.trackingGlyphs.length === 0) continue;
				const weight = focusWeights[i] ?? 0;
				const pos = resolveSonnetSegmentCameraFocus(seg.trackingGlyphs, focusTime);
				focusX += pos.x * weight;
				focusY += pos.y * weight;
			}
			return {
				x: focusX,
				y: focusY
			};
		};
		const focusTime = Math.max(view.shot.startTime, Math.min(time, view.shot.endTime));
		const smoothedFocus = resolveSonnetSmoothedCameraFocus(focusTime, view.shot.startTime, view.shot.endTime, resolveFocusAtTime);
		currentFocusX = smoothedFocus.x;
		currentFocusY = smoothedFocus.y;
	}
	view.container.pivot.set(view.basePivotX + (currentFocusX - view.basePivotX) * camera, view.basePivotY + (currentFocusY - view.basePivotY) * camera);
	view.container.scale.set(view.shot.camera.zoom * (1 + (cameraFrame.scale - 1) * camera));
	view.container.rotation = (view.shot.camera.rotation + cameraFrame.rotation + shake.rotation) * camera;
	view.container.x = view.baseX + (cameraFrame.x * width + shake.x * width) * camera;
	view.container.y = view.baseY + (cameraFrame.y * height + shake.y * height) * camera;
	if (beatFx) {
		view.container.scale.set(view.container.scale.x * beatFx.zoom);
		view.container.rotation += beatFx.rotation;
		applySonnetBeatFxLayers(view, beatFx);
	} else if (smartBeatEnabled) restoreSonnetBeatFxLayers(view);
	if (view.mgParticleLayer) {
		const particleParallaxX = (cameraFrame.x * width + shake.x * width) * camera * .4 * mod("parallaxScale");
		const particleParallaxY = (cameraFrame.y * height + shake.y * height) * camera * .4 * mod("parallaxScale");
		view.mgParticleLayer.position.set(particleParallaxX, particleParallaxY);
		view.mgParticleLayer.rotation = (time - view.shot.startTime) * .05 * mod("mgSwimScale");
		view.mgParticleLayer.scale.set(1 + (cameraFrame.scale - 1) * .3);
	}
	if (view.mgFixedGeoLayer) view.mgFixedGeoLayer.rotation = -view.container.rotation;
	const audioBass = audioBands?.bass?.get() ?? 0;
	const audioPower = audioPowerValue?.get() ?? 0;
	const audioVocal = audioBands?.vocal?.get() ?? 0;
	if (view.mgLayer.updateTime) view.mgLayer.updateTime(time, view.shot.cues, view.shot.startTime, view.shot.endTime, audioBass, audioPower, audioVocal);
	view.segments.forEach((segmentView) => {
		const guide = segmentView.guide;
		const guideActive = time >= guide.startTime && time <= guide.endTime;
		guide.container.visible = guideActive && tuning.showGuide && !tuning.showOnlyText;
		if (guideActive) {
			const guideProgress = clamp01((time - guide.startTime) / Math.max(.001, guide.endTime - guide.startTime));
			if (guide.update) {
				guide.container.alpha = guide.maxAlpha;
				guide.update(guideProgress);
			} else {
				const eased = easeSonnetInOut(guideProgress);
				guide.container.alpha = Math.sin(eased * Math.PI) * guide.maxAlpha;
				guide.container.scale.set(.76 + eased * .24);
			}
		}
		const frameDecor = segmentView.frameDecor;
		if (frameDecor) {
			const frameVisible = tuning.showFixedGeo && !tuning.showOnlyText;
			frameDecor.container.visible = frameVisible;
			if (frameVisible) frameDecor.update(clamp01((time - frameDecor.startTime) / Math.max(.001, frameDecor.endTime - frameDecor.startTime)));
		}
		segmentView.glyphs.forEach((glyph) => {
			const glyphProgress = resolveSegmentProgress(glyph.startTime, glyph.settleTime, time);
			const waiting = time < glyph.startTime;
			const offset = (1 - glyphProgress) * motion;
			const coreAlpha = waiting ? 0 : .16 + glyphProgress * .84;
			const haloAlpha = waiting ? 0 : 1 - glyphProgress * .28;
			const scale = isSonnetEmphasisRole(segmentView.role) && view.shot.kind === "type-impact" ? .52 + glyphProgress * .48 : .86 + glyphProgress * .14;
			const x = glyph.baseX + glyph.enterX * offset;
			const y = glyph.baseY + glyph.enterY * offset;
			const rotation = glyph.finalRotation + glyph.entryRotation * offset;
			const isGiantDecorativeText = segmentView.role === "decoration";
			const showTextGlyph = glyph.isTextGlyph !== false;
			const glyphVisible = tuning.showOnlyText ? showTextGlyph && (!isGiantDecorativeText || tuning.showGiantDecorativeText) : (!glyph.isBackgroundShape || tuning.showBackgroundDecor) && (!isGiantDecorativeText || tuning.showGiantDecorativeText);
			const depth = glyph.zDepth || 0;
			const parallaxScale = mod("parallaxScale");
			const parallaxX = (cameraFrame.x * width + shake.x * width) * camera * depth * 2.5 * parallaxScale;
			const parallaxY = (cameraFrame.y * height + shake.y * height) * camera * depth * 2.5 * parallaxScale;
			const depthScale = 1 + depth * .45 * parallaxScale;
			glyph.display.alpha = coreAlpha;
			glyph.display.visible = glyphVisible;
			glyph.display.scale.set(scale * depthScale);
			glyph.display.position.set(x + parallaxX, y + parallaxY);
			glyph.display.rotation = rotation;
			if (glyph.halo) {
				glyph.halo.alpha = haloAlpha;
				glyph.halo.scale.set(scale * (1.08 - glyphProgress * .08));
				glyph.halo.position.set(x, y);
				glyph.halo.rotation = rotation;
			}
			if (glyph.caWrapper && glyph.caCyan && glyph.caRed && glyph.caOffset) {
				const ca = glyph.caWrapper;
				ca.visible = glyphVisible && !tuning.showOnlyText;
				ca.alpha = coreAlpha;
				ca.scale.copyFrom(glyph.display.scale);
				ca.position.copyFrom(glyph.display.position);
				ca.rotation = rotation;
				const mergeEased = easeSonnetInOut(glyphProgress);
				const currentOffset = glyph.caOffset * (1 - mergeEased * .8) * mod("caScale");
				glyph.caCyan.position.set(-currentOffset, currentOffset * .5);
				glyph.caRed.position.set(currentOffset, -currentOffset * .5);
			}
			if (glyph.ghosts && glyph.ghostDuration) {
				const ghostProgress = clamp01((time - glyph.startTime) / glyph.ghostDuration);
				const ghostActive = glyphVisible && ghostProgress > 0 && ghostProgress < 1;
				const envelope = ghostProgress <= .2 ? ghostProgress / .2 : Math.pow(1 - (ghostProgress - .2) / .8, 2);
				const spread = (1 - Math.pow(1 - ghostProgress, 3)) * mod("ghostScale");
				for (const ghost of glyph.ghosts) {
					ghost.node.visible = ghostActive;
					if (!ghostActive) continue;
					ghost.node.position.set(ghost.dirX * spread, ghost.dirY * spread);
					ghost.node.alpha = envelope * ghost.alphaBase;
				}
			}
			glyph.updateAnimation?.(time);
		});
	});
};
//#endregion
//#region src/components/visualizer/sonnet/sonnetTransitions.ts
var IDLE_SONNET_TRANSITION_FRAME = {
	x: 0,
	y: 0,
	scale: 1,
	rotation: 0,
	alpha: 1,
	blur: 0,
	glitch: 0,
	glitchSeed: 0
};
var resolveBoundaryKind = (seed, boundaryIndex) => {
	const mixed = (seed ^ Math.imul(boundaryIndex + 1, 2654435761)) >>> 0;
	return SONNET_TRANSITION_KINDS[mixed % SONNET_TRANSITION_KINDS.length];
};
var resolveSonnetTransitionEffectFrame = (kind, phase, progress, seed) => {
	const linear = clamp01(progress);
	const eased = easeSonnetInOut(linear);
	const amount = phase === "exit" ? eased : 1 - eased;
	if (kind === "fast-blur") return {
		x: 0,
		y: 0,
		scale: 1,
		rotation: 0,
		alpha: phase === "exit" ? 1 - amount : 1 - amount * .82,
		blur: amount * 14,
		glitch: 0,
		glitchSeed: 0
	};
	if (kind === "mono-glitch") {
		const step = Math.floor(linear * 14);
		return {
			x: 0,
			y: 0,
			scale: 1,
			rotation: 0,
			alpha: phase === "exit" && linear > .86 ? 1 - (linear - .86) / .14 : 1,
			blur: 0,
			glitch: amount,
			glitchSeed: seed * 1e-4 + step * .173
		};
	}
	return {
		x: 0,
		y: 0,
		scale: 1,
		rotation: 0,
		alpha: phase === "exit" ? 1 - amount : 1 - amount * .72,
		blur: 0,
		glitch: 0,
		glitchSeed: 0
	};
};
var resolveSonnetExitTransitionFrame = (paragraph, time, enabled, seed) => {
	const transition = paragraph.transitionOut;
	if (!enabled || !transition || time < transition.startTime) return IDLE_SONNET_TRANSITION_FRAME;
	const progress = (time - transition.startTime) / Math.max(transition.endTime - transition.startTime, .001);
	return resolveSonnetTransitionEffectFrame(transition.kind, "exit", progress, seed);
};
var resolveSonnetEnterTransitionFrame = (kind, timeSinceStart, duration, enabled, seed) => {
	if (!enabled || !kind || timeSinceStart < 0 || timeSinceStart > duration) return IDLE_SONNET_TRANSITION_FRAME;
	return resolveSonnetTransitionEffectFrame(kind, "enter", timeSinceStart / Math.max(duration, .001), seed);
};
var resolveSonnetShotTransitionFrame = (shots, activeShotIndex, time, enabled, seed) => {
	if (!enabled || shots.length < 2) return IDLE_SONNET_TRANSITION_FRAME;
	const current = shots[activeShotIndex];
	if (!current) return IDLE_SONNET_TRANSITION_FRAME;
	if (activeShotIndex > 0) {
		const previous = shots[activeShotIndex - 1];
		const duration = Math.min(.24, Math.max(.14, (current.startTime - previous.startTime) * .18));
		if (time <= current.startTime + duration) return resolveSonnetEnterTransitionFrame(resolveBoundaryKind(seed, activeShotIndex - 1), time - current.startTime, duration, true, seed + activeShotIndex * 97);
	}
	const next = shots[activeShotIndex + 1];
	if (!next) return IDLE_SONNET_TRANSITION_FRAME;
	const duration = Math.min(.24, Math.max(.14, (next.startTime - current.startTime) * .18));
	const transitionStart = next.startTime - duration;
	if (time < transitionStart) return IDLE_SONNET_TRANSITION_FRAME;
	return resolveSonnetTransitionEffectFrame(resolveBoundaryKind(seed, activeShotIndex), "exit", (time - transitionStart) / duration, seed + (activeShotIndex + 1) * 97);
};
//#endregion
//#region src/components/visualizer/sonnet/sonnetSceneFrame.ts
/** Strictly determine the single active shot within this scene to avoid intra-scene residues. */
var findSonnetActiveShotIndex = (scene, time) => {
	let activeShotIndex = 0;
	for (let i = scene.shots.length - 1; i >= 0; i--) if (time >= scene.shots[i].shot.startTime) {
		activeShotIndex = i;
		break;
	}
	return activeShotIndex;
};
/**
* The transition frame the active paragraph scene is posed with: a shot-boundary transition
* when one is running, otherwise the paragraph's own enter or exit transition.
*/
var resolveSonnetSceneTransitionFrame = (program, scene, index, visibleShotIndex, time, transitionsEnabled) => {
	const transitionSeed = hashVisualizerSeed(`${program.seed}:${scene.paragraph.id}:transition-frame`);
	const previousTransition = index > 0 ? program.paragraphs[index - 1]?.transitionOut : null;
	const enterDuration = previousTransition ? Math.max(.16, Math.min(.3, previousTransition.endTime - previousTransition.startTime)) : 0;
	const paragraphTransitionFrame = transitionsEnabled && previousTransition !== null && time >= scene.paragraph.startTime && time <= scene.paragraph.startTime + enterDuration ? resolveSonnetEnterTransitionFrame(previousTransition.kind, time - scene.paragraph.startTime, enterDuration, true, transitionSeed) : resolveSonnetExitTransitionFrame(scene.paragraph, time, transitionsEnabled, transitionSeed);
	const shotTransitionFrame = resolveSonnetShotTransitionFrame(scene.shotTimeline, visibleShotIndex, time, transitionsEnabled, transitionSeed);
	return shotTransitionFrame !== IDLE_SONNET_TRANSITION_FRAME ? shotTransitionFrame : paragraphTransitionFrame;
};
//#endregion
//#region src/components/visualizer/sonnet/sonnetFrameOverlay.ts
/** Redraws the overlay container's frame marks for the given viewport, freeing the previous ones. */
var drawSonnetFrameOverlay = (pixi, container, width, height, tuning, theme) => {
	destroyPixiContainerChildren(container);
	if (tuning.showOnlyText || tuning.outerFrameMode === "none") return;
	const g = new pixi.Graphics();
	const paddingX = Math.max(30, width * .05);
	const paddingY = Math.max(30, height * .05);
	const primary = pixi.Color.shared.setValue(theme.primaryColor).toNumber();
	const alpha = .5;
	g.rect(paddingX, paddingY, 30, 4).fill({
		color: primary,
		alpha: .8
	});
	g.moveTo(paddingX, paddingY + 16).lineTo(paddingX, paddingY + 120).stroke({
		color: primary,
		width: 1,
		alpha
	});
	g.rect(width - paddingX - 4, height - paddingY - 16, 4, 16).fill({
		color: primary,
		alpha: .8
	});
	g.moveTo(width - paddingX - 160, height - paddingY).lineTo(width - paddingX - 20, height - paddingY).stroke({
		color: primary,
		width: 1,
		alpha
	});
	g.moveTo(width - paddingX, height - paddingY - 180).lineTo(width - paddingX, height - paddingY - 30).stroke({
		color: primary,
		width: 1,
		alpha
	});
	const drawCross = (cx, cy, size) => {
		g.moveTo(cx - size, cy).lineTo(cx + size, cy).stroke({
			color: primary,
			width: 1,
			alpha: .8
		});
		g.moveTo(cx, cy - size).lineTo(cx, cy + size).stroke({
			color: primary,
			width: 1,
			alpha: .8
		});
	};
	drawCross(width - paddingX, paddingY + 20, 6);
	g.moveTo(paddingX, height - paddingY - 4).lineTo(paddingX + 4, height - paddingY).lineTo(paddingX, height - paddingY + 4).lineTo(paddingX - 4, height - paddingY).fill({
		color: primary,
		alpha: .7
	});
	const starStyle = new pixi.TextStyle({
		fontFamily: "sans-serif",
		fontSize: 12,
		fill: primary
	});
	const starText = new pixi.Text({
		text: "✦",
		style: starStyle
	});
	starText.alpha = .6;
	starText.position.set(width - paddingX - 10, height - paddingY);
	starText.anchor.set(1, .5);
	container.addChild(g, starText);
};
//#endregion
//#region src/components/visualizer/sonnet/sonnetOutroBlur.ts
/** The outro blur runs at this share of the canvas resolution. */
var OUTRO_BLUR_RESOLUTION_SHARE = .75;
var SonnetOutroBlur = class {
	constructor(pixi) {
		this.pixi = pixi;
		this.filter = null;
		this.scene = null;
	}
	/** Whether the blur is currently attached to `scene`. */
	isOn(scene) {
		return this.scene === scene;
	}
	clear() {
		if (this.filter && this.scene) {
			this.scene.container.filters = (this.scene.container.filters ?? []).filter((filter) => filter !== this.filter);
			this.filter.destroy();
		}
		this.filter = null;
		this.scene = null;
	}
	/** `renderResolution` is what the canvas runs at; the scenes are rebuilt (and this cleared) when it changes. */
	update(scene, strength, renderResolution) {
		if (strength <= 0) {
			this.clear();
			return;
		}
		if (this.scene !== scene) this.clear();
		if (!this.filter) {
			this.filter = new this.pixi.BlurFilter({
				strength: 0,
				quality: 2,
				kernelSize: 5,
				resolution: renderResolution * OUTRO_BLUR_RESOLUTION_SHARE
			});
			this.filter.antialias = scene.filterAntialias;
			this.filter.repeatEdgePixels = true;
			scene.container.filters = [...scene.container.filters ?? [], this.filter];
			this.scene = scene;
		}
		this.filter.strength = strength;
	}
};
//#endregion
//#region src/components/visualizer/sonnet/sonnetTexturePool.ts
var SonnetTexturePool = class {
	constructor(load, unload, unloadDelayMs = 750) {
		this.load = load;
		this.unload = unload;
		this.unloadDelayMs = unloadDelayMs;
		this.entries = /* @__PURE__ */ new Map();
	}
	async acquire(url) {
		let entry = this.entries.get(url);
		if (!entry) {
			entry = {
				refs: 0,
				promise: this.load(url),
				unloadTimer: null
			};
			this.entries.set(url, entry);
		}
		entry.refs += 1;
		if (entry.unloadTimer) {
			clearTimeout(entry.unloadTimer);
			entry.unloadTimer = null;
		}
		try {
			return await entry.promise;
		} catch (error) {
			if (this.entries.get(url) === entry) this.entries.delete(url);
			throw error;
		}
	}
	release(url) {
		const entry = this.entries.get(url);
		if (!entry) return;
		entry.refs = Math.max(0, entry.refs - 1);
		if (entry.refs > 0 || entry.unloadTimer) return;
		entry.unloadTimer = setTimeout(() => {
			if (entry.refs > 0 || this.entries.get(url) !== entry) return;
			this.entries.delete(url);
			this.unload(url).catch(() => void 0);
		}, this.unloadDelayMs);
	}
};
var pixiPools = /* @__PURE__ */ new WeakMap();
var getSonnetTexturePool = (pixi) => {
	const assets = pixi.Assets;
	const cached = pixiPools.get(assets);
	if (cached) return cached;
	const pool = new SonnetTexturePool((url) => pixi.Assets.load(url), (url) => pixi.Assets.unload(url));
	pixiPools.set(assets, pool);
	return pool;
};
//#endregion
//#region src/components/visualizer/sonnet/sonnetIconTextures.ts
/**
* Acquires the decor icon textures a theme asks for. Kept separate from the live maps so a
* song handover can warm the incoming theme's icons while the outgoing one is still on
* screen, and only adopt them once the cover hides the swap.
*/
var loadSonnetIconTextures = async (pixi, theme, tuning) => {
	const loaded = {
		textures: /* @__PURE__ */ new Map(),
		urls: /* @__PURE__ */ new Set()
	};
	if (tuning.showOnlyText || !tuning.showBackgroundDecor) return loaded;
	const names = await loadSonnetIconNames(theme.lyricsIcons);
	const resolution = tuning.textureResolution;
	const texturePool = getSonnetTexturePool(pixi);
	await Promise.all(names.map(async (name, index) => {
		const size = 192 + index % 4 * 32;
		const colors = [
			theme.accentColor,
			theme.secondaryColor,
			theme.primaryColor
		];
		const color = colors[index % colors.length];
		const key = buildSonnetIconTextureKey(name, color, 3.5, size, resolution);
		const url = buildSonnetIconDataUrl(name, color, 3.5, size);
		if (!url) return;
		try {
			loaded.textures.set(key, await texturePool.acquire(url));
			loaded.urls.add(url);
		} catch {}
	}));
	return loaded;
};
/** Hands the pool back the urls this runtime is holding. Refcounted, so order does not matter. */
var releaseSonnetIconUrls = (pixi, urls) => {
	const texturePool = getSonnetTexturePool(pixi);
	urls.forEach((url) => {
		texturePool.release(url);
	});
	urls.clear();
};
/**
* How far into the dissolve the incoming scene is built. Late enough that the cover is already
* most of the way opaque, early enough to leave headroom before the swap at the halfway point.
*/
var SONNET_SWAP_STAGE_PROGRESS = .35;
/**
* 渲染器实际用的 resolution：`textureResolution` 是样式原来的像素密度（base），乘上分辨率倍数（#929）
* 后再吸附到纹理池档位。吸附随视口变，所以 resize 和倍数变化时都要重算。
*/
var resolveSonnetRenderResolution = (width, height, tuning, renderScale) => snapResolutionToTexturePool(width, height, resolveLyricPixelRatio(tuning.textureResolution, renderScale));
/** 两份 tuning 除了 render 一项之外全都一样（其余字段都是原始值）。 */
var onlyRenderChanged = (previous, next) => Object.keys(next).every((key) => key === "render" || previous[key] === next[key]);
var SonnetPixiRuntime = class SonnetPixiRuntime {
	constructor(pixi, options, app) {
		this.pixi = pixi;
		this.options = options;
		this.app = app;
		this.sceneCache = new PixiSceneCache({
			count: () => this.options.program.paragraphs.length,
			build: (index) => {
				const scene = this.buildScene(this.liveSong, this.iconTextures, index);
				this.sceneContainer.addChild(scene.container);
				return scene;
			},
			destroy: (scene) => this.destroyScene(scene)
		});
		this.iconTextures = /* @__PURE__ */ new Map();
		this.iconUrls = /* @__PURE__ */ new Set();
		this.activeParagraphIndex = -1;
		this.destroyed = false;
		this.readBeatFx = createSonnetBeatFxReader();
		this.songSwap = null;
		this.swapCover = null;
		this.resizeObserver = null;
		this.lastWidth = 0;
		this.lastHeight = 0;
		this.renderFrame = () => {
			if (this.destroyed) return;
			this.advanceSongSwap();
			if (this.options.program.paragraphs.length === 0) {
				sonnetDebugState.activeShot = null;
				sonnetDebugState.paragraphIndex = -1;
				return;
			}
			const time = this.options.currentTime.get();
			const paragraphIndex = findSonnetParagraphIndexAtTime(this.options.program, time);
			if (paragraphIndex !== this.activeParagraphIndex) {
				this.activeParagraphIndex = paragraphIndex;
				this.sceneCache.ensure(paragraphIndex);
				this.sceneCache.prune(paragraphIndex);
			} else if (!this.songSwap) {
				const next = paragraphIndex + 1;
				const previous = paragraphIndex - 1;
				if (next < this.options.program.paragraphs.length && !this.sceneCache.has(next)) this.sceneCache.ensure(next);
				else if (previous >= 0 && !this.sceneCache.has(previous)) this.sceneCache.ensure(previous);
			}
			const width = this.lastWidth;
			const height = this.lastHeight;
			const creditsFrame = resolveSonnetCreditsFrame(time, this.options.program.paragraphs.at(-1)?.endTime ?? Number.POSITIVE_INFINITY);
			const hasCredits = this.creditsContainer.children.length > 0;
			const beatFx = this.options.staticMode ? null : this.readBeatFx(this.options.audioBands, this.options.smartBeatEnabled);
			const shotFrameContext = {
				tuning: this.options.tuning,
				smartBeatEnabled: this.options.smartBeatEnabled,
				theme: this.options.theme,
				audioBands: this.options.audioBands,
				audioPower: this.options.audioPower,
				mod: this.mod,
				beatFx
			};
			this.sceneCache.forEach((scene, index) => {
				const isActive = index === paragraphIndex;
				scene.container.visible = isActive;
				if (!isActive) {
					const previousShot = scene.shots[scene.activeShotIndex];
					if (previousShot) unloadPixiDisplayTree(previousShot.container);
					scene.activeShotIndex = -1;
					return;
				}
				const transitionsEnabled = this.options.tuning.enableTransitions && !this.options.staticMode;
				const visibleShotIndex = findSonnetActiveShotIndex(scene, time);
				const transitionFrame = resolveSonnetSceneTransitionFrame(this.options.program, scene, index, visibleShotIndex, time, transitionsEnabled);
				scene.shots.forEach((shot, shotIndex) => {
					const isShotActive = shotIndex === visibleShotIndex;
					shot.container.visible = isShotActive;
					if (!isShotActive) return;
					updateSonnetShot(shot, time, width, height, 0, shotFrameContext);
				});
				if (scene.activeShotIndex !== visibleShotIndex) {
					const previousShot = scene.shots[scene.activeShotIndex];
					if (previousShot) unloadPixiDisplayTree(previousShot.container);
					scene.activeShotIndex = visibleShotIndex;
				}
				sonnetDebugState.activeShot = scene.shots[visibleShotIndex]?.debugInfo ?? null;
				sonnetDebugState.paragraphIndex = index;
				const isFinalScene = index === this.options.program.paragraphs.length - 1;
				const lyricAlpha = isFinalScene && hasCredits ? creditsFrame.lyricAlpha : 1;
				const transitionMotionScale = this.mod("transitionMotionScale");
				const transitionBlurScale = this.mod("transitionBlurScale");
				const transitionGlitchScale = this.mod("transitionGlitchScale");
				scene.container.alpha = transitionFrame.alpha * lyricAlpha;
				scene.container.pivot.set(width / 2, height / 2);
				scene.container.position.set(width / 2 + transitionFrame.x * width * transitionMotionScale, height / 2 + transitionFrame.y * height * transitionMotionScale);
				scene.container.scale.set(1 + (transitionFrame.scale - 1) * transitionMotionScale);
				scene.container.rotation = transitionFrame.rotation * transitionMotionScale;
				if (scene.transitionBlurFilter) {
					scene.transitionBlurFilter.strength = transitionFrame.blur * transitionBlurScale;
					scene.transitionBlurFilter.enabled = transitionFrame.blur > .01;
				}
				if (scene.transitionGlitchEffect) {
					const transitionGlitch = transitionFrame.glitch * transitionGlitchScale;
					const beatTearWins = !!beatFx && beatFx.tear > transitionGlitch;
					const glitchAmount = beatTearWins ? beatFx.tear : transitionGlitch;
					scene.transitionGlitchEffect.update(glitchAmount, beatTearWins ? beatFx.tearSeed : transitionFrame.glitchSeed);
					scene.transitionGlitchEffect.filter.enabled = beatTearWins ? glitchAmount > .01 : transitionFrame.glitch > .01;
				}
				if (isFinalScene && hasCredits) this.outroBlur.update(scene, creditsFrame.lyricBlur, this.app.renderer.resolution);
			});
			if (!creditsFrame.active || !hasCredits) this.outroBlur.clear();
			this.creditsContainer.visible = creditsFrame.active && hasCredits && !this.options.tuning.showOnlyText;
			this.creditsContainer.alpha = creditsFrame.posterAlpha;
			this.creditsContainer.position.set(width / 2, height / 2 + creditsFrame.posterOffsetY * height);
			this.creditsContainer.scale.set(creditsFrame.posterScale);
		};
		this.mod = (key) => readSonnetModulation(this.options.modulation, key);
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
		const width = Math.max(options.host.clientWidth, 320);
		const height = Math.max(options.host.clientHeight, 240);
		await app.init({
			width,
			height,
			...contextOptions,
			...context,
			autoDensity: true,
			resolution: resolveSonnetRenderResolution(width, height, options.tuning, options.renderScale),
			autoStart: false,
			sharedTicker: false,
			preference: "webgl"
		});
		const runtime = new SonnetPixiRuntime(pixi, options, app);
		runtime.sceneContainer = new pixi.Container();
		runtime.creditsContainer = new pixi.Container();
		runtime.overlayContainer = new pixi.Container();
		runtime.outroBlur = new SonnetOutroBlur(pixi);
		app.stage.addChild(runtime.sceneContainer, runtime.creditsContainer, runtime.overlayContainer);
		if (options.signal?.aborted) {
			runtime.destroy();
			throw new DOMException("Sonnet runtime creation was cancelled", "AbortError");
		}
		await runtime.preloadIcons();
		if (options.signal?.aborted) {
			runtime.destroy();
			throw new DOMException("Sonnet runtime creation was cancelled", "AbortError");
		}
		await runtime.install();
		if (options.signal?.aborted) {
			runtime.destroy();
			throw new DOMException("Sonnet runtime creation was cancelled", "AbortError");
		}
		return runtime;
	}
	/**
	* The first frame, in steps the page runs between: the first scene is built in a task of its own,
	* its shader programs are linked while the page goes on (linkPixiPrograms), and only then does the
	* canvas go on the page, drawn. Returns early when the creation is cancelled meanwhile.
	*/
	async install() {
		await new Promise((resolve) => {
			window.setTimeout(resolve);
		});
		if (this.options.signal?.aborted) return;
		this.resizeToHost();
		this.renderFrame();
		await linkPixiPrograms(this.pixi, this.app.renderer, this.app.stage, "Sonnet", this.options.signal);
		if (this.options.signal?.aborted) return;
		this.options.host.appendChild(this.app.canvas);
		this.app.canvas.style.cssText = "width:100%;height:100%;display:block";
		this.app.ticker.add(this.renderFrame);
		this.resizeObserver = new ResizeObserver(() => {
			if (this.destroyed || !this.resizeToHost()) return;
			if (this.options.paused) this.renderOnce();
		});
		this.resizeObserver.observe(this.options.host);
		this.app.renderer.render(this.app.stage);
		if (!this.options.paused) this.app.start();
	}
	resizeToHost() {
		if (this.destroyed) return false;
		const width = Math.max(this.options.host.clientWidth, 320);
		const height = Math.max(this.options.host.clientHeight, 240);
		if (width === this.lastWidth && height === this.lastHeight) return false;
		this.lastWidth = width;
		this.lastHeight = height;
		this.app.renderer.resize(width, height, resolveSonnetRenderResolution(width, height, this.options.tuning, this.options.renderScale));
		if (this.songSwap?.staged) {
			this.destroyScene(this.songSwap.staged.scene);
			this.songSwap.staged = null;
		}
		this.clearScenes();
		this.drawCredits(width, height);
		this.drawOverlay(width, height);
		return true;
	}
	drawCredits(width, height) {
		destroyPixiContainerChildren(this.creditsContainer);
		if (this.options.tuning.showOnlyText) return;
		const metadata = {
			title: this.options.songTitle,
			artist: this.options.songArtist,
			album: this.options.songAlbum
		};
		if (!hasSonnetCreditsMetadata(metadata)) return;
		this.creditsContainer.addChild(buildSonnetCreditsPoster(this.pixi, this.options.theme, metadata, width, height, this.options.lyricsFontScale));
		this.creditsContainer.pivot.set(width / 2, height / 2);
		this.creditsContainer.position.set(width / 2, height / 2);
		this.creditsContainer.visible = false;
	}
	setSongMetadata(metadata) {
		if (this.destroyed) return;
		if (!(this.options.songTitle !== metadata.title || this.options.songArtist !== metadata.artist || this.options.songAlbum !== metadata.album)) return;
		this.options.songTitle = metadata.title;
		this.options.songArtist = metadata.artist;
		this.options.songAlbum = metadata.album;
		if (this.lastWidth > 0 && this.lastHeight > 0) {
			this.drawCredits(this.lastWidth, this.lastHeight);
			if (this.options.paused) this.renderOnce();
		}
	}
	drawOverlay(width, height) {
		drawSonnetFrameOverlay(this.pixi, this.overlayContainer, width, height, this.options.tuning, this.options.theme);
	}
	async loadIconTextures(theme) {
		return loadSonnetIconTextures(this.pixi, theme, this.options.tuning);
	}
	releaseIconUrls(urls) {
		releaseSonnetIconUrls(this.pixi, urls);
	}
	async preloadIcons() {
		const loaded = await this.loadIconTextures(this.options.theme);
		loaded.textures.forEach((texture, key) => this.iconTextures.set(key, texture));
		loaded.urls.forEach((url) => this.iconUrls.add(url));
	}
	clearScenes() {
		this.outroBlur.clear();
		this.sceneCache.clear();
		this.activeParagraphIndex = -1;
	}
	destroyScene(scene) {
		if (this.outroBlur.isOn(scene)) this.outroBlur.clear();
		this.sceneContainer.removeChild(scene.container);
		unloadPixiDisplayTree(scene.container);
		scene.container.filters = null;
		scene.shots.forEach((shot) => {
			shot.haloLayer.filters = null;
		});
		scene.postProcessFilters.forEach((filter) => filter.destroy());
		destroyPixiDisplayTree(scene.container);
	}
	/**
	* Builds one paragraph scene. This is the expensive call in the whole runtime: it runs the
	* typography layout over every grapheme and then creates a `pixi.Text` per glyph. Nothing
	* here should ever run more than once per frame.
	*/
	buildScene(song, iconTextures, index) {
		return buildSonnetScene(this.pixi, {
			programSeed: song.program.seed,
			host: this.options.host,
			theme: song.theme,
			tuning: this.options.tuning,
			smartBeatEnabled: this.options.smartBeatEnabled,
			lyricsFontScale: this.options.lyricsFontScale,
			staticMode: this.options.staticMode,
			transparentBackground: this.options.transparentBackground,
			renderResolution: this.app.renderer.resolution,
			antialiasMode: this.options.antialiasMode
		}, iconTextures, song.program.paragraphs[index]);
	}
	/** The live song as a context, for building scenes against what is currently on screen. */
	get liveSong() {
		return {
			seed: this.options.songSeed,
			program: this.options.program,
			theme: this.options.theme
		};
	}
	renderOnce() {
		if (this.destroyed || !this.app.canvas.isConnected) return;
		this.renderFrame();
		if (this.destroyed) return;
		this.app.renderer.render(this.app.stage);
	}
	/**
	* Hands the renderer a new track without rebuilding it. A rebuild re-initialises WebGL and the
	* icon texture pool with the canvas out of the DOM, so the frame goes empty for the whole
	* async build. Here the incoming theme's icons are warmed while the outgoing song is still
	* rendering, and only the scene layer changes - under a cover, so the cut is never a hole.
	*
	* Resolves when the cover has faded back out.
	*/
	async swapSong(next, signal) {
		if (this.destroyed) return;
		const isCoverWorthwhile = next.seed !== this.options.songSeed && !this.songSwap && this.lastWidth > 0 && this.options.program.paragraphs.length > 0 && !signal?.aborted;
		const pendingIcons = await this.loadIconTextures(next.theme);
		if (this.destroyed || signal?.aborted) {
			this.releaseIconUrls(pendingIcons.urls);
			return;
		}
		if (!isCoverWorthwhile) {
			this.commitSongContext(next, pendingIcons);
			return;
		}
		await new Promise((resolve) => {
			const onAbort = () => this.settleSongSwap();
			this.songSwap = {
				pending: next,
				pendingIcons,
				staged: null,
				startedAt: performance.now(),
				settle: resolve,
				detachAbort: () => signal?.removeEventListener("abort", onAbort)
			};
			signal?.addEventListener("abort", onAbort, { once: true });
			if (this.options.paused) this.app.start();
		});
	}
	/** The swap itself, at the instant the cover is opaque. */
	commitSongContext(next, icons, staged) {
		this.options.songSeed = next.seed;
		this.options.program = next.program;
		this.options.theme = next.theme;
		this.releaseIconUrls(this.iconUrls);
		this.iconTextures.clear();
		icons.textures.forEach((texture, key) => this.iconTextures.set(key, texture));
		icons.urls.forEach((url) => this.iconUrls.add(url));
		this.clearScenes();
		if (staged) {
			staged.scene.container.visible = true;
			this.sceneCache.adopt(staged.index, staged.scene);
			this.activeParagraphIndex = staged.index;
		}
		if (this.lastWidth > 0 && this.lastHeight > 0) {
			this.drawCredits(this.lastWidth, this.lastHeight);
			this.drawOverlay(this.lastWidth, this.lastHeight);
		}
	}
	/** Finishes an in-flight handover immediately, committing whatever it was still holding. */
	settleSongSwap() {
		const swap = this.songSwap;
		if (!swap) return;
		this.songSwap = null;
		swap.detachAbort();
		if (this.destroyed) {
			if (swap.pendingIcons) this.releaseIconUrls(swap.pendingIcons.urls);
			if (swap.staged) this.destroyScene(swap.staged.scene);
		} else {
			if (swap.pending && swap.pendingIcons) this.commitSongContext(swap.pending, swap.pendingIcons, swap.staged);
			else if (swap.staged) this.destroyScene(swap.staged.scene);
			if (this.options.paused) this.app.stop();
		}
		this.disposeSwapCover();
		swap.settle();
	}
	disposeSwapCover() {
		if (!this.swapCover) return;
		this.app.stage.removeChild(this.swapCover);
		this.swapCover.destroy();
		this.swapCover = null;
	}
	/**
	* Advances the wall-clock dissolve by one frame. The cover is a plain full-bleed rect added
	* above every container - not a filter - so it cannot interact with the per-scene blur and
	* glitch filters, and the frame is never transparent at any point of the swap.
	*/
	advanceSongSwap() {
		const swap = this.songSwap;
		if (!swap) return;
		const progress = (performance.now() - swap.startedAt) / 560;
		if (swap.pending && swap.pendingIcons && !swap.staged && progress >= SONNET_SWAP_STAGE_PROGRESS) {
			const index = findSonnetParagraphIndexAtTime(swap.pending.program, this.options.currentTime.get());
			if (index >= 0 && index < swap.pending.program.paragraphs.length) {
				const scene = this.buildScene(swap.pending, swap.pendingIcons.textures, index);
				scene.container.visible = false;
				this.sceneContainer.addChild(scene.container);
				swap.staged = {
					scene,
					index
				};
			}
		}
		if (swap.pending && swap.pendingIcons && progress >= .5) {
			this.commitSongContext(swap.pending, swap.pendingIcons, swap.staged);
			swap.pending = null;
			swap.pendingIcons = null;
			swap.staged = null;
		}
		if (progress >= 1) {
			this.settleSongSwap();
			return;
		}
		if (!this.swapCover) {
			this.swapCover = new this.pixi.Graphics();
			this.app.stage.addChild(this.swapCover);
		}
		const cover = this.swapCover;
		cover.alpha = 1 - Math.abs(progress * 2 - 1);
		cover.clear();
		cover.rect(0, 0, this.lastWidth, this.lastHeight).fill({ color: this.pixi.Color.shared.setValue(this.options.theme.backgroundColor).toNumber() });
	}
	/**
	* Applies a settings change to the live runtime. Every scene is rebuilt against the new
	* tuning, but the WebGL context, the canvas and the icon textures stay; the settings that
	* shape those (`textureResolution`, `showOnlyText`, `showBackgroundDecor`, and the resolved
	* antialiasing, which follows `postProcessEnabled` by default) are part of the
	* host's rebuild key instead.
	*/
	setTuning(tuning) {
		if (this.destroyed || this.options.tuning === tuning) return;
		const previous = this.options.tuning;
		this.options.tuning = tuning;
		if (onlyRenderChanged(previous, tuning)) return;
		this.rebuildScenes();
	}
	/**
	* 换分辨率倍数（#929）：就地改渲染器的 resolution，不重建 WebGL 上下文；场景按新 surface 重建一遍
	* （文字纹理跟着新密度）。首次 resize 之前只记下来，install 的那次 resize 会用上。
	*/
	setRenderScale(renderScale) {
		if (this.destroyed || this.options.renderScale === renderScale) return;
		this.options.renderScale = renderScale;
		if (this.lastWidth <= 0 || this.lastHeight <= 0) return;
		const resolution = resolveSonnetRenderResolution(this.lastWidth, this.lastHeight, this.options.tuning, renderScale);
		if (resolution === this.app.renderer.resolution) return;
		this.app.renderer.resize(this.lastWidth, this.lastHeight, resolution);
		this.rebuildScenes();
	}
	/**
	* Switches 智能动感模式. Scenes are built with or without its MG onset pop and tear filter, so they
	* are rebuilt like a tuning change; the 轻拍 / 重拍 strengths never come here, the beat clock
	* applies them to the signals every frame.
	*/
	setSmartBeatEnabled(enabled) {
		if (this.destroyed || this.options.smartBeatEnabled === enabled) return;
		this.options.smartBeatEnabled = enabled;
		this.rebuildScenes();
	}
	/** Rebuilds every scene against the current options on the live context. */
	rebuildScenes() {
		if (this.songSwap?.staged) {
			this.destroyScene(this.songSwap.staged.scene);
			this.songSwap.staged = null;
		}
		this.clearScenes();
		if (this.lastWidth > 0 && this.lastHeight > 0) {
			this.drawCredits(this.lastWidth, this.lastHeight);
			this.drawOverlay(this.lastWidth, this.lastHeight);
		}
		if (this.options.paused) this.renderOnce();
	}
	/** Hot-swaps the modulation map every time a mod slider moves, without recreating the Pixi context. */
	setModulation(modulation) {
		if (this.destroyed) return;
		this.options.modulation = modulation;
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
		sonnetDebugState.activeShot = null;
		sonnetDebugState.paragraphIndex = -1;
		this.settleSongSwap();
		this.resizeObserver?.disconnect();
		this.resizeObserver = null;
		this.app.stop();
		this.app.ticker.remove(this.renderFrame);
		this.clearScenes();
		destroyPixiContainerChildren(this.creditsContainer);
		this.iconTextures.clear();
		this.releaseIconUrls(this.iconUrls);
		this.app.destroy({ removeView: true }, {
			children: true,
			texture: true
		});
	}
};
//#endregion
export { SonnetPixiRuntime };
