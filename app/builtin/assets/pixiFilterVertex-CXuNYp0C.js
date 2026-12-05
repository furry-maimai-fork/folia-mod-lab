const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/lib-B-0-Hd6R.js","assets/rolldown-runtime-DC62tzP2.js","assets/perf-DDesTMq2.js","assets/Shader-B-ThFsYS.js","assets/Geometry-Bz9x5ISb.js","assets/CanvasSource-C_nj_6jz.js","assets/Cache-DBXqvjMH.js","assets/canvasUtils-Cz0aYyaz.js","assets/GraphicsContext-75csgKBI.js","assets/getTextureBatchBindGroup-C8siOmPY.js","assets/GCManagedHash-TIRW8ecK.js","assets/VividLightBlend-DcYH0TYl.js","assets/RenderTargetSystem-U4WEKjqh.js","assets/BufferResource-D8XdaSV9.js"])))=>i.map(i=>d[i]);
import { t as __vitePreload } from "./perf-DDesTMq2.js";
//#region src/components/visualizer/pixi/pixiFilterPoolCompat.ts
var PATCHED = Symbol.for("folia.pixi821FilterPoolCompat");
/** Unbind all live renderers before the shared pool destroys textures; keep normal draws unchanged. */
var installPixiFilterPoolCompat = (pixi) => {
	if (pixi.VERSION !== "8.21.0") return;
	const prototype = pixi.FilterSystem.prototype;
	if (prototype[PATCHED]) return;
	prototype[PATCHED] = true;
	const groups = /* @__PURE__ */ new Set();
	const pool = pixi.TexturePool;
	const unbindPassTextures = () => {
		const source = pixi.Texture.EMPTY.source;
		groups.forEach((group) => {
			group.setResource(source, 1);
			group.setResource(source.style, 2);
			group.setResource(source, 3);
		});
	};
	const init = prototype.init;
	prototype.init = function() {
		init?.call(this);
		groups.add(this._globalFilterBindGroup);
	};
	const destroy = prototype.destroy;
	prototype.destroy = function() {
		groups.delete(this._globalFilterBindGroup);
		this._globalFilterBindGroup.destroy();
		destroy.call(this);
	};
	const push = prototype.push;
	prototype.push = function(instruction) {
		const entry = this._filterStack[this._filterStackIndex];
		if (entry) entry.inputTexture = null;
		push.call(this, instruction);
	};
	const dropTextures = pool._dropTextures;
	pool._dropTextures = function(textures, shouldDestroy) {
		if (shouldDestroy && textures.length > 0) unbindPassTextures();
		dropTextures.call(this, textures, shouldDestroy);
	};
	const returnTexture = pool.returnTexture;
	pool.returnTexture = function(texture, resetStyle) {
		const key = this._poolKey[texture.uid];
		if (key !== void 0 && !this._buckets.has(key)) unbindPassTextures();
		returnTexture.call(this, texture, resetStyle);
	};
};
//#endregion
//#region src/components/visualizer/pixi/loadPixi.ts
/**
* Must be awaited before any renderer, filter or shader is constructed: `GlProgram.from` caches
* compiled sources, so a program built before the flip would keep its mediump variant.
*/
var loadPixi = async () => {
	const pixi = await __vitePreload(() => import("./lib-B-0-Hd6R.js").then((n) => n.t), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13]));
	pixi.GlProgram.defaultOptions.preferredFragmentPrecision = "highp";
	installPixiFilterPoolCompat(pixi);
	return pixi;
};
//#endregion
//#region src/components/visualizer/pixi/pixiProgramLinks.ts
/** KHR_parallel_shader_compile: whether a link has finished, asked without waiting for it. */
var COMPLETION_STATUS_KHR = 37297;
/** How often the links are looked at. */
var LOOK_EVERY_MS = 10;
/** How long one look may hand linked programs to the renderer: each takes a few answers from the GPU process. */
var HAND_OVER_MS = 4;
/** The attributes a vertex source declares (GLSL ES 1.00 `attribute`, 3.00 `in`). */
var DECLARED_ATTRIBUTE = /^[ \t]*(?:attribute|in)[ \t]+(?:(?:lowp|mediump|highp)[ \t]+)?\w+[ \t]+(\w+)[ \t]*;/gm;
/**
* The programs `stage` draws with that can be seen before it is drawn: each filter's, and those of
* the passes a filter keeps as fields (Pixi's blur, 绘光's bloom); a mesh's shader; the shader of
* Graphics; the back buffer's, where the renderer uses one; and the batch program text and sprites
* draw with.
*/
var programsOf = (pixi, renderer, stage) => {
	const found = /* @__PURE__ */ new Map();
	const add = (shader) => {
		const program = shader?.glProgram;
		if (program && !found.has(program._key)) found.set(program._key, program);
	};
	let drawsGraphics = false;
	const walk = (node) => {
		for (const filter of node.filters ?? []) {
			add(filter);
			for (const field of Object.values(filter)) for (const value of Array.isArray(field) ? field : [field]) if (value instanceof pixi.Shader) add(value);
		}
		if (node instanceof pixi.Mesh) add(node.shader);
		if (node instanceof pixi.Graphics) {
			if (node.context.customShader) add(node.context.customShader);
			else drawsGraphics = true;
		}
		node.children.forEach(walk);
	};
	walk(stage);
	add(new pixi.DefaultBatcher({ maxTextures: renderer.limits.maxBatchableTextures }).shader);
	if (drawsGraphics) add(renderer.renderPipes.graphics._adaptor.shader);
	if (renderer.backBuffer.useBackBuffer) add(renderer.backBuffer._bigTriangleShader);
	return [...found.values()];
};
/** Pixi binds the attributes of these in name order and links again (generateProgram, extractAttributesFromGlProgram). */
var bindsAttributesInNameOrder = (program) => !/^[ \t]*#[ \t]*version[ \t]+300[ \t]+es[ \t]*$/m.test(program.vertex ?? "");
var byName = (a, b) => a > b ? 1 : -1;
/**
* For a program Pixi binds in name order: whether its active attributes are where Pixi puts them
* (0, 1, ... in name order). The binding before the link put the declared ones there; an attribute
* declared but unused can shift them, and the program is then bound again and linked again.
*/
var attributesInNameOrder = (gl, webGLProgram) => {
	const names = [];
	const count = gl.getProgramParameter(webGLProgram, gl.ACTIVE_ATTRIBUTES);
	for (let index = 0; index < count; index += 1) {
		const name = gl.getActiveAttrib(webGLProgram, index)?.name;
		if (name && !name.startsWith("gl_")) names.push(name);
	}
	names.sort(byName);
	if (names.every((name, location) => gl.getAttribLocation(webGLProgram, name) === location)) return true;
	names.forEach((name, location) => gl.bindAttribLocation(webGLProgram, location, name));
	gl.linkProgram(webGLProgram);
	return false;
};
/**
* What Pixi's generateProgram does once a link has finished. The attributes are read where they are
* bound: for a program Pixi binds in name order that is where its second link would have put them.
*/
var handOver = (pixi, gl, { program, webGLProgram, vertex, fragment }) => {
	if (!gl.getProgramParameter(webGLProgram, gl.LINK_STATUS)) pixi.logProgramError(gl, webGLProgram, vertex, fragment);
	program._attributeData = pixi.extractAttributesFromGlProgram(webGLProgram, gl, false);
	program._uniformData = pixi.getUniformData(webGLProgram, gl);
	program._uniformBlockData = pixi.getUboData(webGLProgram, gl);
	gl.deleteShader(vertex);
	gl.deleteShader(fragment);
	const uniformData = {};
	for (const name in program._uniformData) {
		const data = program._uniformData[name];
		uniformData[name] = {
			location: gl.getUniformLocation(webGLProgram, name),
			value: pixi.defaultValue(data.type, data.size)
		};
	}
	return new pixi.GlProgramData(webGLProgram, uniformData);
};
/**
* Links every program the next render of `stage` is seen to draw with that `renderer` has not linked
* yet, and resolves once each is in the renderer's cache: that render then links none of them. The
* page runs meanwhile. Resolves at once where the GPU cannot link without being waited for, and
* early when `signal` is aborted (the caller drops the renderer then).
*/
var linkPixiPrograms = async (pixi, renderer, stage, label, signal) => {
	if (pixi.VERSION !== "8.21.0" || renderer.type !== pixi.RendererType.WEBGL) return;
	const webgl = renderer;
	const gl = webgl.gl;
	if (!gl.getExtension("KHR_parallel_shader_compile")) {
		console.info(`[PixiPrograms] ${label}: no parallel shader linking here; programs link on first draw`);
		return;
	}
	const linked = webgl.shader._programDataHash;
	const started = performance.now();
	const pending = programsOf(pixi, webgl, stage).filter((program) => !linked[program._key] && !program.transformFeedbackVaryings).map((program) => {
		const vertex = pixi.compileShader(gl, gl.VERTEX_SHADER, program.vertex ?? "");
		const fragment = pixi.compileShader(gl, gl.FRAGMENT_SHADER, program.fragment ?? "");
		const webGLProgram = gl.createProgram();
		gl.attachShader(webGLProgram, vertex);
		gl.attachShader(webGLProgram, fragment);
		if (bindsAttributesInNameOrder(program)) [...(program.vertex ?? "").matchAll(DECLARED_ATTRIBUTE)].map((match) => match[1]).sort(byName).forEach((name, location) => gl.bindAttribLocation(webGLProgram, location, name));
		gl.linkProgram(webGLProgram);
		return {
			program,
			webGLProgram,
			vertex,
			fragment,
			rebound: false
		};
	});
	const count = pending.length;
	while (pending.length > 0) {
		await new Promise((resolve) => {
			window.setTimeout(resolve, LOOK_EVERY_MS);
		});
		if (signal?.aborted || gl.isContextLost()) return;
		const look = performance.now();
		while (pending.length > 0 && performance.now() - look < HAND_OVER_MS) {
			const next = pending[0];
			if (!gl.getProgramParameter(next.webGLProgram, COMPLETION_STATUS_KHR)) break;
			pending.shift();
			if (!next.rebound && bindsAttributesInNameOrder(next.program) && !attributesInNameOrder(gl, next.webGLProgram)) {
				pending.push({
					...next,
					rebound: true
				});
				continue;
			}
			linked[next.program._key] = handOver(pixi, gl, next);
		}
	}
	if (count > 0) console.info(`[PixiPrograms] ${label}: ${count} programs linked side by side in ${Math.round(performance.now() - started)} ms`);
};
//#endregion
//#region src/components/visualizer/pixi/pixiWebGLContext.ts
/** The extensions Pixi 8.21's GlContextSystem.getExtensions asks a WebGL 2 context for, in its order. */
var PIXI_EXTENSIONS = [
	"EXT_texture_filter_anisotropic",
	"OES_texture_float_linear",
	"WEBGL_compressed_texture_s3tc",
	"WEBGL_compressed_texture_s3tc_srgb",
	"WEBGL_compressed_texture_etc",
	"WEBGL_compressed_texture_etc1",
	"WEBGL_compressed_texture_pvrtc",
	"WEBKIT_WEBGL_compressed_texture_pvrtc",
	"WEBGL_compressed_texture_atc",
	"WEBGL_compressed_texture_astc",
	"EXT_texture_compression_bptc",
	"EXT_texture_compression_rgtc",
	"WEBGL_lose_context",
	"EXT_color_buffer_float",
	"WEBGL_provoking_vertex",
	"KHR_parallel_shader_compile"
];
/** How long one task may switch extensions on: each takes two answers from the GPU process. */
var TASK_MS = 4;
var nextTask = () => new Promise((resolve) => {
	window.setTimeout(resolve);
});
var cancelled = () => new DOMException("Pixi context creation was cancelled", "AbortError");
/**
* `{ canvas, context }` to add to Pixi's init options: a WebGL 2 context with the attributes Pixi
* would ask for with `options`, its extensions on, made in a task of its own. Empty (Pixi makes the
* context itself, as before) for another Pixi version and where WebGL 2 is not there. Throws an
* AbortError when `signal` is aborted meanwhile, the context given back.
*/
var makePixiContext = async (pixi, options, signal) => {
	if (pixi.VERSION !== "8.21.0") return {};
	await nextTask();
	if (signal?.aborted) throw cancelled();
	const canvas = document.createElement("canvas");
	const context = canvas.getContext("webgl2", {
		alpha: (options.backgroundAlpha ?? 1) < 1,
		premultipliedAlpha: true,
		antialias: Boolean(options.antialias) && !options.useBackBuffer,
		stencil: true,
		preserveDrawingBuffer: false,
		powerPreference: options.powerPreference ?? "default"
	});
	if (!context) return {};
	let started = performance.now();
	for (const name of PIXI_EXTENSIONS) {
		if (performance.now() - started > TASK_MS) {
			await nextTask();
			if (signal?.aborted) {
				context.getExtension("WEBGL_lose_context")?.loseContext();
				throw cancelled();
			}
			started = performance.now();
		}
		context.getExtension(name);
	}
	return {
		canvas,
		context
	};
};
//#endregion
//#region src/components/visualizer/pixiSceneCache.ts
var PixiSceneCache = class {
	constructor(hooks) {
		this.hooks = hooks;
		this.scenes = /* @__PURE__ */ new Map();
		this.retired = [];
	}
	get size() {
		return this.scenes.size;
	}
	/** 还有等着销毁的换下场景。 */
	get hasRetired() {
		return this.retired.length > 0;
	}
	has(index) {
		return this.scenes.has(index);
	}
	get(index) {
		return this.scenes.get(index);
	}
	forEach(callback) {
		this.scenes.forEach(callback);
	}
	/** 取缓存里的场景，没有就建；越界返回 null。 */
	ensure(index) {
		if (index < 0 || index >= this.hooks.count()) return null;
		const cached = this.scenes.get(index);
		if (cached) return cached;
		const scene = this.hooks.build(index);
		this.scenes.set(index, scene);
		return scene;
	}
	/** 收下一个在缓存外建好的场景（换歌交接的 staged）。 */
	adopt(index, scene) {
		this.scenes.set(index, scene);
	}
	/** 销毁离 index 超过一段、且不在 keep 里的场景。 */
	prune(index, keep) {
		this.scenes.forEach((scene, sceneIndex) => {
			if (Math.abs(sceneIndex - index) <= 1 || keep?.has(sceneIndex)) return;
			this.hooks.destroy(scene);
			this.scenes.delete(sceneIndex);
		});
	}
	/** 立即销毁全部缓存场景（不含已换下的）。 */
	clear() {
		this.scenes.forEach((scene) => this.hooks.destroy(scene));
		this.scenes.clear();
	}
	/** 整批换下：摘离场景层但不销毁，留给 drainRetired 一帧一个地释放。 */
	retireAll() {
		this.scenes.forEach((scene) => {
			this.hooks.detach?.(scene);
			this.retired.push(scene);
		});
		this.scenes.clear();
	}
	/**
	* 销毁一个换下的场景；没有可销毁的返回 false。
	*
	* Frees one retired scene. Called on frames that are not doing anything else expensive.
	*/
	drainRetired() {
		const scene = this.retired.shift();
		if (scene === void 0) return false;
		this.hooks.destroy(scene);
		return true;
	}
	/** 运行时销毁：缓存与换下的场景全部释放。 */
	destroyAll() {
		this.clear();
		this.retired.forEach((scene) => this.hooks.destroy(scene));
		this.retired.length = 0;
	}
};
//#endregion
//#region src/components/visualizer/pixiFilterVertex.ts
var PIXI_FILTER_VERTEX = `
in vec2 aPosition;
out vec2 vTextureCoord;

uniform vec4 uInputSize;
uniform vec4 uOutputFrame;
uniform vec4 uOutputTexture;

void main(void) {
    vec2 position = aPosition * uOutputFrame.zw + uOutputFrame.xy;
    position.x = position.x * (2.0 / uOutputTexture.x) - 1.0;
    position.y = position.y * (2.0 * uOutputTexture.z / uOutputTexture.y) - uOutputTexture.z;
    gl_Position = vec4(position, 0.0, 1.0);
    vTextureCoord = aPosition * (uOutputFrame.zw * uInputSize.zw);
}
`;
//#endregion
export { loadPixi as a, linkPixiPrograms as i, PixiSceneCache as n, makePixiContext as r, PIXI_FILTER_VERTEX as t };
