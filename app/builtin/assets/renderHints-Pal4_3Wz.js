var MICRO_LINE_RENDER_FLOOR = .067;
var getLastWordEndTime = (line) => {
	return (line.words?.[line.words.length - 1])?.endTime ?? line.endTime;
};
var getLineTransitionTiming = (rawDuration, lineTransitionMode, wordRevealMode) => {
	if (lineTransitionMode === "none") return {
		enterDuration: 0,
		exitDuration: 0,
		linePassHold: 0
	};
	if (lineTransitionMode === "fast") return {
		enterDuration: clamp(rawDuration * .45, .045, .06),
		exitDuration: clamp(rawDuration * .22, .03, .04),
		linePassHold: wordRevealMode === "instant" ? 0 : .03
	};
	return {
		enterDuration: Math.min(.42, Math.max(.22, Math.max(rawDuration, .12) * .34)),
		exitDuration: Math.min(.32, Math.max(.18, Math.max(rawDuration, .12) * .18)),
		linePassHold: wordRevealMode === "instant" ? 0 : .06
	};
};
var getTimingClass = (rawDuration) => {
	if (rawDuration < .1) return "micro";
	if (rawDuration < .18) return "short";
	return "normal";
};
var getLineTransitionMode = (timingClass) => {
	if (timingClass === "micro") return "none";
	if (timingClass === "short") return "fast";
	return "normal";
};
var getWordRevealMode = (timingClass) => {
	if (timingClass === "micro") return "instant";
	if (timingClass === "short") return "fast";
	return "normal";
};
var clamp = (value, min, max) => Math.min(Math.max(value, min), max);
var buildLineRenderEndTime = (line, rawDuration, lineTransitionMode, wordRevealMode) => {
	if (lineTransitionMode === "none") return Math.max(line.endTime, line.startTime + MICRO_LINE_RENDER_FLOOR);
	const transitionTiming = getLineTransitionTiming(rawDuration, lineTransitionMode, wordRevealMode);
	const linePassStart = Math.max(getLastWordEndTime(line), line.startTime) + transitionTiming.linePassHold;
	const exitStart = lineTransitionMode === "fast" ? Math.max(line.startTime + transitionTiming.enterDuration + .01, linePassStart, line.endTime - transitionTiming.exitDuration) : Math.max(linePassStart, line.endTime - transitionTiming.exitDuration);
	return Math.max(line.endTime, exitStart + transitionTiming.exitDuration);
};
function buildLineRenderHints(lineOrStart, endTime) {
	const line = typeof lineOrStart === "number" ? {
		startTime: lineOrStart,
		endTime: endTime ?? lineOrStart
	} : lineOrStart;
	const rawDuration = Math.max(line.endTime - line.startTime, 0);
	const timingClass = getTimingClass(rawDuration);
	const lineTransitionMode = getLineTransitionMode(timingClass);
	const wordRevealMode = getWordRevealMode(timingClass);
	return {
		rawDuration,
		timingClass,
		renderEndTime: buildLineRenderEndTime(line, rawDuration, lineTransitionMode, wordRevealMode),
		lineTransitionMode,
		wordRevealMode
	};
}
var getLineRenderHints = (line) => {
	if (!line) return null;
	return line.renderHints ?? buildLineRenderHints(line);
};
var getLineRenderEndTime = (line) => {
	if (!line) return Number.NEGATIVE_INFINITY;
	return getLineRenderHints(line)?.renderEndTime ?? line.endTime;
};
var hasExpectedRenderHints = (line, expected) => {
	const current = line.renderHints;
	return Boolean(current && current.rawDuration === expected.rawDuration && current.timingClass === expected.timingClass && current.renderEndTime === expected.renderEndTime && current.lineTransitionMode === expected.lineTransitionMode && current.wordRevealMode === expected.wordRevealMode);
};
var migrateLyricLinesRenderHints = (lines) => {
	let changed = false;
	const nextLines = lines.map((line) => {
		const renderHints = buildLineRenderHints(line);
		if (hasExpectedRenderHints(line, renderHints)) return line;
		changed = true;
		return {
			...line,
			renderHints
		};
	});
	return {
		value: changed ? nextLines : lines,
		changed
	};
};
var annotateLyricLines = (lines) => {
	return migrateLyricLinesRenderHints(lines).value;
};
function migrateLyricDataRenderHints(lyrics) {
	if (!lyrics) return {
		value: null,
		changed: false
	};
	const migration = migrateLyricLinesRenderHints(lyrics.lines);
	if (!migration.changed) return {
		value: lyrics,
		changed: false
	};
	return {
		value: {
			...lyrics,
			lines: migration.value
		},
		changed: true
	};
}
var ensureLyricDataRenderHints = (lyrics) => {
	return migrateLyricDataRenderHints(lyrics).value;
};
//#endregion
export { getLineTransitionTiming as a, getLineRenderHints as i, ensureLyricDataRenderHints as n, getLineRenderEndTime as r, annotateLyricLines as t };
