import "./rolldown-runtime-DC62tzP2.js";
import { t as require_react } from "./react-DGJh82ui.js";
import { Mt as require_jsx_runtime, a as ToggleRow, i as SliderRow, s as times, x as Group } from "./urlBackground-DWGA5EF_.js";
import { Fn as LyricRenderQualityRows, jt as METAPHOR_LIMITS } from "./stage-BQwVm3pe.js";
require_react();
var import_jsx_runtime = require_jsx_runtime();
var CAMERA_GROUP = {
	id: "vis-metaphor-camera",
	titleKey: "options.metaphorCameraSection"
};
var INK_GROUP = {
	id: "vis-metaphor-ink",
	titleKey: "options.metaphorInkSection"
};
var RENDER_GROUP = {
	id: "vis-metaphor-render",
	titleKey: "options.lyricRenderSection"
};
var CAMERA_SLIDERS = [[
	"cutPace",
	"options.metaphorCutPace",
	"options.metaphorCutPaceHint"
], ["cameraMotion", "options.metaphorCameraMotion"]];
var CAMERA_TOGGLES = [[
	"negative",
	"options.metaphorNegative",
	"options.metaphorNegativeHint"
], [
	"transitions",
	"options.metaphorTransitions",
	"options.metaphorTransitionsHint"
]];
var INK_TOGGLES = [[
	"flip",
	"options.metaphorFlip",
	"options.metaphorFlipHint"
], [
	"keywordColors",
	"options.metaphorKeywordColors",
	"options.metaphorKeywordColorsHint"
]];
var INK_SLIDERS = [
	["flow", "options.metaphorFlow"],
	["blobs", "options.metaphorBlobs"],
	["halftone", "options.metaphorHalftone"],
	["grain", "options.metaphorGrain"]
];
var MetaphorSettingsPanel = ({ t, tuning, onTuningChange, onSliderPointerDown, onSliderCommit }) => {
	const renderSlider = ([key, labelKey, noteKey]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SliderRow, {
		label: t(labelKey),
		note: noteKey && t(noteKey),
		value: tuning[key],
		min: METAPHOR_LIMITS[key].min,
		max: METAPHOR_LIMITS[key].max,
		step: .05,
		format: times,
		onChange: (value) => onTuningChange({ [key]: value }),
		onDragStart: onSliderPointerDown,
		onDragEnd: onSliderCommit
	}, key);
	const renderToggle = ([key, labelKey, noteKey]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToggleRow, {
		label: t(labelKey),
		note: noteKey && t(noteKey),
		checked: tuning[key],
		onChange: (value) => onTuningChange({ [key]: value })
	}, key);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Group, {
			def: CAMERA_GROUP,
			children: [CAMERA_SLIDERS.map(renderSlider), CAMERA_TOGGLES.map(renderToggle)]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Group, {
			def: INK_GROUP,
			children: [INK_TOGGLES.map(renderToggle), INK_SLIDERS.map(renderSlider)]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Group, {
			def: RENDER_GROUP,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LyricRenderQualityRows, {
				value: tuning.render,
				onChange: (patch) => onTuningChange({ render: {
					...tuning.render,
					...patch
				} }),
				antialias: false
			})
		})
	] });
};
//#endregion
export { MetaphorSettingsPanel as default };
