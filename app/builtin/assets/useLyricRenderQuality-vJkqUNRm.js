import { r as __toESM } from "./rolldown-runtime-DC62tzP2.js";
import { t as require_react } from "./react-DGJh82ui.js";
import { d as resolveLyricRenderQuality } from "./lyricRenderQuality-DBrYt9RT.js";
import { n as useLyricRenderQualityPin, t as useGlobalLyricRenderQuality } from "./lyricRenderQualityPin-8fIWPIzp.js";
//#region src/components/visualizer/renderQuality/useLyricRenderQuality.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
/** 全局挡位叠上 override（样式 tuning 里的 render 一项；没有时全跟随全局）；导出时是钉住的那一组。 */
var useLyricRenderQuality = (override) => {
	const pinned = useLyricRenderQualityPin();
	const global = useGlobalLyricRenderQuality();
	const scale = pinned ? void 0 : override?.scale;
	const antialias = pinned ? void 0 : override?.antialias;
	return (0, import_react.useMemo)(() => resolveLyricRenderQuality(global, scale && antialias ? {
		scale,
		antialias
	} : null), [
		global,
		scale,
		antialias
	]);
};
//#endregion
export { useLyricRenderQuality as t };
