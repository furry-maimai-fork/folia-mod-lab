//#region src/components/visualizer/tuningDefinition.ts
/** A numeric mod tuning key from `min` to `max`, landing on whole `step`s when one is given. */
var modNumber = (min, max, step) => step === void 0 ? {
	type: "number",
	min,
	max
} : {
	type: "number",
	min,
	max,
	step
};
/** A mod tuning key that is a switch. */
var MOD_SWITCH = { type: "boolean" };
/** A mod tuning key that is one of `options`. */
var modChoice = (options) => ({
	type: "choice",
	options
});
/** A stored or patched value as a number between `min` and `max`: what is no finite number is the fallback. */
var numberWithin = (value, fallback, min, max) => typeof value === "number" && Number.isFinite(value) ? Math.min(max, Math.max(min, value)) : fallback;
var defineVisualizerTuning = (definition) => ({
	...definition,
	read: (bundle) => bundle?.[definition.mode] ?? definition.defaults
});
var defineBackgroundTuning = (definition) => definition;
//#endregion
export { modNumber as a, modChoice as i, defineBackgroundTuning as n, numberWithin as o, defineVisualizerTuning as r, MOD_SWITCH as t };
