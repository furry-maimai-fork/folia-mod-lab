//#region src/components/visualizer/visualizerSeedHash.ts
/** FNV-1a 32 位字符串散列。 */
var hashVisualizerSeed = (value) => {
	let hash = 2166136261;
	for (let index = 0; index < value.length; index += 1) {
		hash ^= value.charCodeAt(index);
		hash = Math.imul(hash, 16777619);
	}
	return hash >>> 0;
};
/** 把数字种子与盐混合，让不同子系统（版式、装饰、逐字抖动）互不相关。 */
var mixVisualizerSeed = (seed, salt) => Math.imul((Math.trunc(seed) ^ salt) >>> 0, 2654435761) >>> 0;
/** 按元素下标取确定性的 0..1 抖动。 */
var visualizerHash01 = (seed, index, salt) => mixVisualizerSeed(seed + Math.imul(index + 1, 97), salt) / 4294967296;
/**
* 按 key 播种、可连续取值的随机流：mulberry32，32 位状态，周期 2^32，对装饰用的随机足够。数字种子直接当状态，
* 字符串种子先经 FNV-1a 散列。绘光、花火的编译与场景构建里的随机量都从这里取。
*/
var createVisualizerRng = (seed) => {
	let state = typeof seed === "number" ? seed >>> 0 : hashVisualizerSeed(seed);
	return () => {
		state = state + 1831565813 | 0;
		let t = Math.imul(state ^ state >>> 15, 1 | state);
		t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
		return ((t ^ t >>> 14) >>> 0) / 4294967296;
	};
};
/**
* 与 createVisualizerRng(seed) 同一条流，但从第 skip 个值之后开始：mulberry32 每取一次状态加一个常数，跳过是 O(1)。
*/
var createVisualizerRngAt = (seed, skip) => {
	return createVisualizerRng((typeof seed === "number" ? seed >>> 0 : hashVisualizerSeed(seed)) + Math.imul(skip, 1831565813) >>> 0);
};
//#endregion
export { visualizerHash01 as a, mixVisualizerSeed as i, createVisualizerRngAt as n, hashVisualizerSeed as r, createVisualizerRng as t };
