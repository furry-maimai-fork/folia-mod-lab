//#region src/utils/lyrics/textDirection.ts
var RTL_LETTER_RE = /[\p{Script=Arabic}\p{Script=Hebrew}\p{Script=Syriac}\p{Script=Thaana}\p{Script=Nko}\p{Script=Samaritan}\p{Script=Mandaic}\p{Script=Adlam}\p{Script=Hanifi_Rohingya}\p{Script=Yezidi}]/u;
var LETTER_RE = /\p{L}/u;
/**
* The base direction of one lyric line, from its first letter. Whole-line only: words are placed
* right to left when this says 'rtl', but a Latin run or number embedded in an RTL line is not
* reordered on its own (that needs the full bidi algorithm).
*/
var resolveLyricTextDirection = (text) => {
	for (const char of text) {
		if (!LETTER_RE.test(char)) continue;
		return RTL_LETTER_RE.test(char) ? "rtl" : "ltr";
	}
	return "ltr";
};
//#endregion
export { resolveLyricTextDirection as t };
