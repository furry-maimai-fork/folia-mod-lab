import { r as __toESM } from "./rolldown-runtime-DC62tzP2.js";
import { t as require_react } from "./react-DGJh82ui.js";
import { it as useVisualizerSettingsStore } from "./stage-SVrsjqvh.js";
//#region src/components/visualizer/renderQuality/lyricRenderQualityPin.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var LyricRenderQualityPinContext = (0, import_react.createContext)(null);
/** 钉住的那一组（导出时），没钉时是 null。 */
var useLyricRenderQualityPin = () => (0, import_react.useContext)(LyricRenderQualityPinContext);
/**
* 全局挡位从外面给（OBS 页面：本机的设置在 OBS 的浏览器里读不到，经外观配置码带过来）。
* 和钉住不同，它只替换全局挡位，样式自己的覆盖照常生效。不在它里面时用「动画与性能」里的设置。
*/
var LyricRenderQualityGlobalContext = (0, import_react.createContext)(null);
/** 全局挡位：钉住时用钉住的值，外面给了就用给的，否则是「动画与性能」里的设置。 */
var useGlobalLyricRenderQuality = () => {
	const pinned = useLyricRenderQualityPin();
	const provided = (0, import_react.useContext)(LyricRenderQualityGlobalContext);
	const global = useVisualizerSettingsStore((state) => state.lyricRenderQuality);
	return pinned ?? provided ?? global;
};
//#endregion
export { useLyricRenderQualityPin as n, useGlobalLyricRenderQuality as t };
