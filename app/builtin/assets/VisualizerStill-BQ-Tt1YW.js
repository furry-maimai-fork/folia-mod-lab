import { r as __toESM } from "./rolldown-runtime-DC62tzP2.js";
import { t as require_react } from "./react-DGJh82ui.js";
import { Mt as require_jsx_runtime } from "./urlBackground-DWGA5EF_.js";
import { F as resolveThemeFontStack, I as resolveThemeFontWeight, L as resolveThemeTranslationFontStack } from "./stage-qS4oB2L9.js";
import { t as VisualizerShell } from "./VisualizerShell-CXvHnHmA.js";
//#region src/components/visualizer/still/VisualizerStill.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var VisualizerStill = ({ currentLineIndex, lines, theme, subtitleTheme, lyricsFontScale = 1, subtitleFontScale = 1, hideTranslationSubtitle = false, isDaylight = false, showText = true, audioPower, audioBands, ...sharedProps }) => {
	const [effectiveIndex, setEffectiveIndex] = (0, import_react.useState)(() => Math.max(0, currentLineIndex));
	(0, import_react.useEffect)(() => {
		if (currentLineIndex !== -1) setEffectiveIndex(currentLineIndex);
		else if (effectiveIndex >= lines.length) setEffectiveIndex(0);
	}, [
		currentLineIndex,
		effectiveIndex,
		lines.length
	]);
	const resolvedSubtitleTheme = subtitleTheme ?? theme;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(VisualizerShell, {
		theme,
		audioPower,
		audioBands,
		sharedProps: {
			...sharedProps,
			isDaylight
		},
		renderBackground: false,
		className: "visualizer-still",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `absolute inset-0 z-0 pointer-events-none ${isDaylight ? "opacity-30 mix-blend-multiply" : "opacity-[0.65]"} bg-[radial-gradient(ellipse_at_center,transparent_0%,#000_100%)]` }), showText && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "absolute inset-0 z-0 flex flex-col items-center justify-center pointer-events-none px-12 pb-16 gap-8",
			children: [
				-1,
				0,
				1
			].map((offset) => {
				const lineIndex = effectiveIndex + offset;
				const line = lines[lineIndex];
				if (!line) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-20" }, `empty-${offset}`);
				const isCurrent = offset === 0;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col items-center w-full max-w-4xl",
					children: [line.fullText && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: `drop-shadow-md text-center tracking-[0.02em] ${isCurrent ? "text-[2.5rem] opacity-100 leading-tight" : "text-3xl opacity-30"}`,
						style: {
							color: theme.primaryColor,
							fontFamily: resolveThemeFontStack(theme),
							scale: lyricsFontScale,
							fontWeight: resolveThemeFontWeight(theme, isCurrent ? 700 : 600)
						},
						children: line.fullText
					}), line.translation && !hideTranslationSubtitle && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: `drop-shadow-sm text-center tracking-wide ${isCurrent ? "text-2xl opacity-80 mt-3" : "text-xl opacity-30 mt-2"}`,
						style: {
							color: resolvedSubtitleTheme.secondaryColor,
							fontFamily: resolveThemeTranslationFontStack(resolvedSubtitleTheme),
							scale: lyricsFontScale * subtitleFontScale,
							fontWeight: resolveThemeFontWeight(resolvedSubtitleTheme, isCurrent ? 500 : 400)
						},
						children: line.translation
					})]
				}, lineIndex);
			})
		})]
	});
};
//#endregion
export { VisualizerStill as default };
