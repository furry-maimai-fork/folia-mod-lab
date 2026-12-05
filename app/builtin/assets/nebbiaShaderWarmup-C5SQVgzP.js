import { Ot as tuning_default, at as readStoredTuning } from "./stage-C42M-yc4.js";
import { n as canRenderFogToFloat, t as NebbiaProgramBuild } from "./nebbiaPrograms-CVh2T4Fj.js";
//#region src/components/visualizer/nebbia/nebbiaShaderWarmup.ts
var POLL_MS = 100;
/** 最多等这么久：还编不完（驱动卡住之类）就放弃，运行时自己再编。 */
var GIVE_UP_MS = 3e4;
var started = false;
/** 预热一次（同一个窗口里只做一次）；没有 WebGL2 或编不过时什么都不做，运行时照常处理。 */
var warmNebbiaShaders = () => {
	if (started || typeof document === "undefined") return;
	started = true;
	const canvas = document.createElement("canvas");
	canvas.width = canvas.height = 1;
	const gl = canvas.getContext("webgl2", {
		antialias: false,
		alpha: false,
		preserveDrawingBuffer: false
	});
	if (!gl) {
		console.info("[Nebbia] shader warm-up skipped: no WebGL2");
		return;
	}
	if (!gl.getExtension("KHR_parallel_shader_compile")) {
		gl.getExtension("WEBGL_lose_context")?.loseContext();
		console.info("[Nebbia] shader warm-up skipped: no KHR_parallel_shader_compile");
		return;
	}
	const startedAt = performance.now();
	const { defaults, storage } = tuning_default;
	const saved = storage ? readStoredTuning({
		defaults,
		storage
	}) : defaults;
	const scene = saved.behind === "aquarium" ? "aquarium" : "night";
	const build = new NebbiaProgramBuild(gl, canRenderFogToFloat(gl), scene, saved.glass);
	const finish = (outcome, error) => {
		gl.getExtension("WEBGL_lose_context")?.loseContext();
		const ms = Math.round(performance.now() - startedAt);
		if (error) console.warn(`[Nebbia] shader warm-up ${outcome} after ${ms} ms`, error);
		else console.info(`[Nebbia] shader warm-up ${outcome} in ${ms} ms`);
	};
	const poll = () => {
		if (gl.isContextLost()) return finish("lost the context");
		try {
			if (build.poll()) return finish("done");
		} catch (error) {
			return finish("failed", error);
		}
		if (performance.now() - startedAt > GIVE_UP_MS) return finish("gave up");
		window.setTimeout(poll, POLL_MS);
	};
	window.setTimeout(poll, POLL_MS);
};
//#endregion
export { warmNebbiaShaders };
