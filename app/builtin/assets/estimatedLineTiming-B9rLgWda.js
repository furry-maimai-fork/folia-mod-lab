import { r as splitLyricGraphemes } from "./graphemeTiming-IA4FA-oV.js";
//#region src/utils/lyrics/estimatedLineTiming.ts
/** Spreads a line-synced lyric over evenly weighted tokens: one per CJK character, one per spaced word otherwise. */
var buildTimedWords = (text, startTime, endTime) => {
	const duration = Math.max(endTime - startTime, .1);
	const rawTokens = text.split(/\s+/).filter((token) => token);
	const words = [];
	const tokens = [];
	let totalWeight = 0;
	for (const token of rawTokens) if (/[\u4e00-\u9fa5\u3040-\u30ff\uac00-\ud7af]/.test(token)) splitLyricGraphemes(token).forEach((char) => {
		const weight = /[，。！？、：；"'）]/.test(char) ? 0 : 1;
		tokens.push({
			text: char,
			weight
		});
		totalWeight += weight;
	});
	else {
		const weight = 1 + token.length * .15;
		tokens.push({
			text: token,
			weight
		});
		totalWeight += weight;
	}
	if (totalWeight === 0) totalWeight = 1;
	const timePerWeight = duration * .9 / totalWeight;
	let currentWordStart = startTime;
	tokens.forEach((token) => {
		const wordDuration = token.weight * timePerWeight;
		const finalDuration = Math.max(wordDuration, .05);
		words.push({
			text: token.text,
			startTime: currentWordStart,
			endTime: currentWordStart + finalDuration
		});
		if (token.weight > 0) currentWordStart += wordDuration;
		else currentWordStart += .05;
	});
	if (words.length > 0) {
		const lastWord = words[words.length - 1];
		if (lastWord.endTime > endTime) {
			const scale = (endTime - startTime) / (lastWord.endTime - startTime);
			words.forEach((word) => {
				word.startTime = startTime + (word.startTime - startTime) * scale;
				word.endTime = startTime + (word.endTime - startTime) * scale;
			});
		}
	}
	return words;
};
//#endregion
export { buildTimedWords as t };
