import { r as __toESM } from "./rolldown-runtime-DC62tzP2.js";
import { t as require_react } from "./react-DGJh82ui.js";
//#region src/components/visualizer/runtime.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var getRecentCompletedLine = ({ lines, currentLineIndex, currentTime, getLineEndTime = (line) => line.endTime }) => {
	if (currentLineIndex !== -1 || lines.length === 0) return null;
	for (let i = lines.length - 1; i >= 0; i--) if (currentTime > getLineEndTime(lines[i])) return lines[i];
	return null;
};
var getUpcomingLine = (lines, currentLineIndex, currentTime) => {
	if (lines[currentLineIndex]) return lines[currentLineIndex + 1] ?? null;
	for (const line of lines) if (line.startTime > currentTime) return line;
	return null;
};
var getUpcomingLines = (lines, currentLineIndex, count = 2) => {
	if (currentLineIndex < 0) return [];
	return lines.slice(currentLineIndex + 1, currentLineIndex + 1 + count);
};
var getSubtitleNextLines = (lines, currentLineIndex, recentCompletedLine, count = 2) => getUpcomingLines(lines, currentLineIndex >= 0 || !recentCompletedLine ? currentLineIndex : lines.indexOf(recentCompletedLine), count);
var shouldPreheatLine = (line, currentTime, window) => {
	if (!line) return false;
	const leadTime = line.startTime - currentTime;
	return leadTime >= window.minLead && leadTime <= window.maxLead;
};
var prepareActiveAndUpcoming = ({ activeLine, upcomingLine, prepareLine }) => {
	if (!activeLine) {
		prepareLine(upcomingLine);
		return null;
	}
	const currentState = prepareLine(activeLine);
	prepareLine(upcomingLine);
	return currentState;
};
var useVisualizerRuntime = ({ currentTime, currentLineIndex, lines, getLineEndTime }) => {
	const currentTimeValue = currentTime.get();
	const activeLine = lines[currentLineIndex] ?? null;
	const recentCompletedLine = (0, import_react.useMemo)(() => getRecentCompletedLine({
		lines,
		currentLineIndex,
		currentTime: currentTimeValue,
		getLineEndTime
	}), [
		currentLineIndex,
		currentTimeValue,
		getLineEndTime,
		lines
	]);
	return {
		currentTimeValue,
		activeLine,
		recentCompletedLine,
		upcomingLine: (0, import_react.useMemo)(() => getUpcomingLine(lines, currentLineIndex, currentTimeValue), [
			currentLineIndex,
			currentTimeValue,
			lines
		]),
		nextLines: (0, import_react.useMemo)(() => getSubtitleNextLines(lines, currentLineIndex, recentCompletedLine), [
			currentLineIndex,
			lines,
			recentCompletedLine
		])
	};
};
//#endregion
export { useVisualizerRuntime as a, shouldPreheatLine as i, getSubtitleNextLines as n, prepareActiveAndUpcoming as r, getRecentCompletedLine as t };
