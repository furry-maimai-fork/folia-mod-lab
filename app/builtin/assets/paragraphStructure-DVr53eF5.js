import { r as getLineRenderEndTime } from "./renderHints-Pal4_3Wz.js";
import { G as segmentLyricWords } from "./stage-BQwVm3pe.js";
//#region src/components/visualizer/paragraphStructure.ts
var DEFAULT_PARAGRAPH_STRUCTURE_PARAMS = {
	gapMultiplier: 2.5,
	gapMin: 1.25,
	gapMax: 3.5,
	maxLines: 6,
	maxDuration: 18,
	recursiveSplit: true
};
var clamp = (value, min, max) => Math.min(max, Math.max(min, value));
var median = (values) => {
	if (values.length === 0) return .5;
	const sorted = [...values].sort((a, b) => a - b);
	const middle = Math.floor(sorted.length / 2);
	return sorted.length % 2 === 0 ? ((sorted[middle - 1] ?? sorted[middle]) + sorted[middle]) / 2 : sorted[middle];
};
/** 编译用的行：视觉结束时间可以超出 endTime，但不越过下一行开始。 */
var buildStructureLines = (lines) => lines.map((line, sourceIndex) => ({
	sourceIndex,
	line,
	renderEndTime: Math.max(line.startTime, Math.min(getLineRenderEndTime(line), lines[sourceIndex + 1]?.startTime ?? Number.POSITIVE_INFINITY))
}));
var resolveParagraphGapThreshold = (lines, params = DEFAULT_PARAGRAPH_STRUCTURE_PARAMS) => {
	return clamp(median(lines.slice(1).map((line, index) => line.startTime - Math.min(getLineRenderEndTime(lines[index]), line.startTime)).filter((gap) => gap > 0)) * params.gapMultiplier, params.gapMin, params.gapMax);
};
var metadataChanged = (previous, next) => previous.blockIndex !== void 0 && next.blockIndex !== void 0 && previous.blockIndex !== next.blockIndex || previous.songPart !== void 0 && next.songPart !== void 0 && previous.songPart !== next.songPart;
/** 超过行数或时长的段落在最大空隙处切开；recursiveSplit 时左半部分也继续切。 */
var splitOversizedDraft = (draft, params) => {
	const output = [];
	let remaining = draft.lines;
	let boundary = draft.boundary;
	let loopGuard = 0;
	while (remaining.length > params.maxLines || remaining.length > 1 && remaining.at(-1).renderEndTime - remaining[0].line.startTime > params.maxDuration) {
		if (loopGuard++ > 1e3) break;
		const rawSplitIndex = remaining.slice(2, -1).map((line, offset) => ({
			splitIndex: offset + 2,
			gap: line.line.startTime - remaining[offset + 1].renderEndTime
		})).filter((candidate) => !Number.isNaN(candidate.gap)).sort((a, b) => b.gap - a.gap)[0]?.splitIndex ?? Math.min(4, remaining.length - 1);
		const splitIndex = Math.max(1, rawSplitIndex);
		const head = {
			lines: remaining.slice(0, splitIndex),
			boundary
		};
		output.push(...params.recursiveSplit ? splitOversizedDraft(head, params) : [head]);
		remaining = remaining.slice(splitIndex);
		boundary = output.at(-1).lines.length >= params.maxLines ? "line-cap" : "duration-cap";
	}
	output.push({
		lines: remaining,
		boundary
	});
	return output;
};
/** 自动分段：元数据变化或空隙超过阈值处切开，再按上限切开超长的段落。 */
var draftParagraphs = (lines, threshold, params = DEFAULT_PARAGRAPH_STRUCTURE_PARAMS) => {
	const drafts = [];
	let current = {
		lines: [],
		boundary: "song-start"
	};
	lines.forEach((line, index) => {
		const previous = lines[index - 1];
		const gap = previous ? line.line.startTime - previous.renderEndTime : 0;
		const boundary = previous && metadataChanged(previous.line, line.line) ? "metadata" : previous && gap >= threshold ? "time-gap" : null;
		if (boundary && current.lines.length > 0) {
			drafts.push(...splitOversizedDraft(current, params));
			current = {
				lines: [],
				boundary
			};
		}
		current.lines.push(line);
	});
	if (current.lines.length > 0) drafts.push(...splitOversizedDraft(current, params));
	return drafts;
};
/** 一行里「像词」的片段数。 */
var countWordLike = (line) => segmentLyricWords(line).filter((part) => part.isWordLike).length;
/** 段落性质：副歌标记 → 间奏标记 → 最后一段是尾声 → 短或词少是换气 → 标点多或词密是上扬 → 其余是主歌。 */
var classifyParagraph = (lines, index, total) => {
	if (lines.some((item) => item.line.isChorus || /chorus|副歌/i.test(item.line.songPart ?? ""))) return "chorus";
	if (lines.some((item) => /bridge|break|間奏|ブリッジ/i.test(item.line.songPart ?? ""))) return "break";
	if (index === total - 1) return "outro";
	const duration = lines.at(-1).renderEndTime - lines[0].line.startTime;
	const segmentCount = lines.reduce((sum, line) => sum + countWordLike(line.line), 0);
	const punctuationCount = lines.reduce((sum, line) => sum + (line.line.fullText.match(/[!?！？…]/g)?.length ?? 0), 0);
	if (duration <= 3.5 || segmentCount <= 3) return "breath";
	if (punctuationCount >= 2 || segmentCount / Math.max(duration, 1) > 2.5) return "lift";
	return "verse";
};
//#endregion
export { resolveParagraphGapThreshold as i, classifyParagraph as n, draftParagraphs as r, buildStructureLines as t };
