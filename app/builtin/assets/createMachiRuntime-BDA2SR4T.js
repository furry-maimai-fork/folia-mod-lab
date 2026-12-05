import { B as hslToHex, F as adjustLightnessForContrast, H as normalizeHue, I as getContrastRatio, L as getHueDistance, R as getRelativeLuminance, V as mixHexColors, z as hexToHsl } from "./urlBackground-DWGA5EF_.js";
import { r as getLineRenderEndTime } from "./renderHints-Pal4_3Wz.js";
import { W as isGpuAnalysisActive, r as getDrumHits } from "./drumHits-c3jXkrFr.js";
import { n as DEFAULT_LYRIC_RENDER_QUALITY } from "./lyricRenderQuality-DBrYt9RT.js";
import { l as smartBeatActive, n as BEAT_EFFECT_IDS } from "./beatEffects-C9kXXtqz.js";
import { a as visualizerHash01, r as hashVisualizerSeed, t as createVisualizerRng } from "./visualizerSeedHash-QUinXl6C.js";
import { t as buildLineGraphemeTimeline } from "./graphemeTiming-IA4FA-oV.js";
import { Bn as getBeatFxHeard, E as prepareWordColorMatchers, F as resolveThemeFontStack, Ft as resolveMachiSceneId, Gn as getBeatFxTrackScale, I as resolveThemeFontWeight, In as getBeatEffectStrength, It as reportMachiDegrade, Jn as isBeatFxReady, Lt as withdrawMachiDegrade, Mt as reportMachiShownScene, Nt as withdrawMachiShownScene, Rn as getBeatFxEvents, T as buildWordColorRangesFromMatchers, Xn as resolveBeatFxAccentGain, et as resolveLucideIconNames, it as useVisualizerSettingsStore, q as isInterludeLine, tt as resolveLucideIconNode } from "./stage-BQwVm3pe.js";
import { $ as NearestFilter, B as InstancedMesh, C as Color, Ct as UnsignedIntType, D as DataTexture, Dt as WebGLRenderTarget, E as CylinderGeometry, Et as Vector4, F as HalfFloatType, G as LinearMipmapLinearFilter, I as HemisphereLight, L as InstancedBufferAttribute, M as Float32BufferAttribute, O as DepthTexture, P as Group, Q as MeshToonMaterial, R as InstancedBufferGeometry, St as UnsignedByteType, T as ConeGeometry, Tt as Vector3, U as LineSegments, X as Mesh, Y as Matrix4, Z as MeshBasicMaterial, _ as BufferGeometry, _t as SphereGeometry, a as FXAAPass, at as Points, b as CircleGeometry, bt as TorusGeometry, c as Pass, d as WebGLRenderer, dt as SRGBTransfer, et as OrthographicCamera, ft as Scene, g as BufferAttribute, gt as Sphere, h as BoxGeometry, ht as ShapeGeometry, i as SMAAPass, it as PointLight, j as ExtrudeGeometry, k as DirectionalLight, l as OrbitControls, lt as RedFormat, m as Box3, mt as Shape, n as RoundedBoxGeometry, nt as Plane, o as EffectComposer, ot as Quaternion, p as AmbientLight, pt as ShaderMaterial, q as Material, r as UnrealBloomPass, rt as PlaneGeometry, s as FullScreenQuad, t as mergeGeometries, u as ShaderChunk, ut as SRGBColorSpace, v as CanvasTexture, vt as Spherical, w as ColorManagement, wt as Vector2, x as ClampToEdgeWrapping, xt as TubeGeometry, y as CatmullRomCurve3, yt as SpotLight } from "./three-Clta95do.js";
import { i as resolveParagraphGapThreshold, r as draftParagraphs, t as buildStructureLines } from "./paragraphStructure-DVr53eF5.js";
import { t as lucideIconPath2d } from "./lucidePath2d-CSHW41a8.js";
/** 调好的样子（各效果强度 1 时）。 */
var MACHI_BEAT = {
	/**
	* 霓虹随拍：每组亮起多久、暗下多久（秒）、亮起时涨多少、别的组跟着暗多少（按与平均的差）；小节第一拍再乘 downbeat。
	*/
	neon: {
		attack: .4,
		fall: 1.5,
		lift: .2,
		contrast: .2,
		downbeat: 1.2
	},
	/** 灯箱跟霓虹那一路的几成。 */
	lightbox: .3,
	/** 店里的灯：小节第一拍亮起多久、暗下多久、涨多少。 */
	warm: {
		attack: .6,
		fall: 2.2,
		lift: .08
	},
	/** bloom 跟三组平均涨多少。 */
	bloom: .1,
	/**
	* 鼓点涟漪：环走多快（米 / 秒）、活多久（秒）、最多几圈；弱于 floor 的底鼓不算，两圈至少隔 gap 秒（max 圈正好排满 life，
	* 底鼓再密也没有哪圈没走完就被挤掉）。路面湿度在 wet 两个值之间时，环渐渐出来、光斑的一跳渐渐退掉（地面着色器用同一对值）。
	*/
	ripple: {
		speed: 6.5,
		life: 1.3,
		max: 4,
		floor: .3,
		gap: .33,
		thump: .55,
		thumpDecay: .14,
		wet: [.1, .6]
	},
	/**
	* 大屏闪拍：每处亮起多久、暗下多久（秒）；弱于 floor 的军鼓不算，两处至少隔 gap 秒（max 处正好排满 attack + fall）。
	*/
	screen: {
		attack: .25,
		fall: 1.15,
		max: 4,
		floor: .4,
		gap: .35
	},
	/**
	* 没开智能动感模式时的固定节拍：一拍多久（秒）、一小节几拍；霓虹、大屏按多大的强度跟（大屏的每一处相当于这么响的军鼓）。
	* 大屏落在每小节的第二、四拍（像军鼓的反拍）。
	*/
	steady: {
		period: .75,
		beatsPerBar: 4,
		neon: .8,
		screen: .6
	}
};
var createMachiBeatFrame = () => ({
	neonGroups: (/* @__PURE__ */ new Float32Array(3)).fill(1),
	neon: 1,
	warm: 1,
	bloom: 1,
	thump: 0,
	swellAt: new Float32Array(MACHI_BEAT.screen.max).fill(.5),
	swellAmp: new Float32Array(MACHI_BEAT.screen.max)
});
/** 改回常态（就地，每帧复用）。 */
var resetMachiBeatFrame = (out) => {
	out.neonGroups.fill(1);
	out.neon = 1;
	out.warm = 1;
	out.bloom = 1;
	out.thump = 0;
	out.swellAt.fill(.5);
	out.swellAmp.fill(0);
	return out;
};
/** 第 group 组招牌霓虹的亮度倍数。 */
var machiNeonGroup = (beat, group) => beat.neonGroups[group % 3];
/** 第 group 组近白的招牌灯箱（店招、价格立柱）：霓虹那一路的一小份。 */
var machiLightboxGroup = (beat, group) => 1 + MACHI_BEAT.lightbox * (machiNeonGroup(beat, group) - 1);
/** 慢慢亮起、再慢慢暗下的一下（0..1）：前 attack 秒升上去，后 fall 秒落回来，两头都是缓的。 */
var machiSwell = (age, attack, fall) => {
	if (age < 0 || age >= attack + fall) return 0;
	if (age < attack) {
		const u = age / attack;
		return u * u * (3 - 2 * u);
	}
	const u = (age - attack) / fall;
	return 1 - u * u * (3 - 2 * u);
};
/** 路面有多湿就有多少涟漪（0..1，与地面着色器里的 smoothstep 一样）；剩下的给光斑的一跳。 */
var machiRippleWetness = (wetness) => {
	const [from, to] = MACHI_BEAT.ripple.wet;
	const t = Math.min(1, Math.max(0, (wetness - from) / (to - from)));
	return t * t * (3 - 2 * t);
};
/** 升序列表里最后一个 ≤ time 的下标；没有就 -1。 */
var lastAtOrBefore = (count, at, time) => {
	let low = 0;
	let high = count;
	while (low < high) {
		const middle = low + high >> 1;
		if (at(middle) <= time) low = middle + 1;
		else high = middle;
	}
	return low - 1;
};
/** 每组这一刻有多亮（0..），每帧复用。 */
var groupSwells = /* @__PURE__ */ new Float32Array(3);
/** 霓虹那一路的寿命：一拍的余光与小节第一拍的暖光取长的那个。 */
var neonLife = () => Math.max(MACHI_BEAT.neon.attack + MACHI_BEAT.neon.fall, MACHI_BEAT.warm.attack + MACHI_BEAT.warm.fall);
/**
* 把一拍叠进 groupSwells：第 index 拍轮到 index % 组数 那组，过了 age 秒；返回这拍给店里暖灯的量（不是小节第一拍为 0）。
* 一组被同一组前一拍的余光与这一拍叠着时取亮的那个。
*/
var addNeonBeat = (index, age, gain, tone, downbeat) => {
	const { neon, warm } = MACHI_BEAT;
	const neonTone = tone ? Math.max(0, .4 + .9 * (tone.mid + tone.high)) : 1;
	const group = index % 3;
	const swell = gain * neonTone * (downbeat ? neon.downbeat : 1) * machiSwell(age, neon.attack, neon.fall);
	groupSwells[group] = Math.max(groupSwells[group], swell);
	if (!downbeat) return 0;
	return gain * (tone ? Math.max(0, .4 + 1.8 * tone.low) : 1) * machiSwell(age, warm.attack, warm.fall);
};
/**
* 按 groupSwells 与暖灯的量写出这一帧：每组的倍数 = 1 + 强度 ×（lift × 这组 + contrast ×（这组 − 三组平均）），
* 三组一样亮时 contrast 那项为零，所以只是轮流，不会整体变暗。
*/
var writeNeonFrame = (strength, bar, out) => {
	const { neon, warm } = MACHI_BEAT;
	let mean = 0;
	for (let group = 0; group < 3; group += 1) mean += groupSwells[group];
	mean /= 3;
	for (let group = 0; group < 3; group += 1) {
		const swell = groupSwells[group];
		out.neonGroups[group] = Math.max(0, 1 + strength * (neon.lift * swell + neon.contrast * (swell - mean)));
	}
	out.neon = 1 + strength * neon.lift * mean;
	out.warm = 1 + strength * warm.lift * bar;
	out.bloom = 1 + strength * MACHI_BEAT.bloom * mean;
	return out;
};
var resetNeon = (out) => {
	out.neonGroups.fill(1);
	out.neon = 1;
	out.warm = 1;
	out.bloom = 1;
};
/**
* 霓虹随拍：events 是整张节拍表（升序），按它在表里的序号轮到第几组（拖进度也是同一组）；够不上拍（没有节奏的小节）的不亮。
*/
var resolveMachiNeonPulse = (events, time, strength, trackScale, out) => {
	resetNeon(out);
	if (!events.length || strength <= 0) return out;
	const life = neonLife();
	groupSwells.fill(0);
	let bar = 0;
	for (let index = lastAtOrBefore(events.length, (at) => events[at].t, time); index >= 0; index -= 1) {
		const event = events[index];
		const age = time - event.t;
		if (age >= life) break;
		const gain = resolveBeatFxAccentGain(event, trackScale);
		if (gain <= 0) continue;
		bar = Math.max(bar, addNeonBeat(index, age, gain, event.tone, event.kind === "downbeat"));
	}
	return writeNeonFrame(strength, bar, out);
};
/**
* 没开智能动感模式时的霓虹随拍：第 k 拍在 k × period 秒，每 beatsPerBar 拍一个小节第一拍，别的与 resolveMachiNeonPulse 一样。
* time 用氛围时钟（连续走、暂停时停），strength 再乘 MACHI_BEAT.steady.neon。
*/
var resolveMachiSteadyNeonPulse = (time, strength, out) => {
	resetNeon(out);
	if (strength <= 0 || time < 0) return out;
	const { period, beatsPerBar, neon: scale } = MACHI_BEAT.steady;
	const life = neonLife();
	groupSwells.fill(0);
	let bar = 0;
	for (let index = Math.floor(time / period); index >= 0; index -= 1) {
		const age = time - index * period;
		if (age >= life) break;
		bar = Math.max(bar, addNeonBeat(index, age, 1, void 0, index % beatsPerBar === 0));
	}
	return writeNeonFrame(strength * scale, bar, out);
};
/** 鼓点在 time 处还有效：分离还没做完的歌，until 之后的鼓点还不知道。 */
var machiDrumHitsAt = (hits, time) => hits && (hits.until === void 0 || time < hits.until) ? hits : null;
/** 每份鼓点按规则挑好的那几下（1 是挑中），一份鼓点只挑一次（分离到一半的歌每次交来的是新的一份）。 */
var pickedCache = /* @__PURE__ */ new WeakMap();
/**
* kind 的鼓点里挑哪几下：够响（≥ floor）、离上一个挑中的够远（不到 gap 的那下不算，留早的那下）。从头往后挑，
* 与画哪一帧无关：窗口滑动时不会有一下忽然冒出来或消失（只从窗口里往后挑的话，鼓点一密，挑中哪几下会跟着窗口的起点变）。
*/
var pickedDrumHits = (hits, kind, floor, gap) => {
	let byRule = pickedCache.get(hits);
	if (!byRule) {
		byRule = /* @__PURE__ */ new Map();
		pickedCache.set(hits, byRule);
	}
	const rule = `${kind}:${floor}:${gap}`;
	let picked = byRule.get(rule);
	if (!picked) {
		picked = new Uint8Array(hits.times.length);
		let previous = Number.NEGATIVE_INFINITY;
		for (let index = 0; index < hits.times.length; index += 1) {
			const hitAt = hits.times[index];
			if (hits.kinds[index] !== kind || hits.strengths[index] < floor || hitAt - previous < gap) continue;
			previous = hitAt;
			picked[index] = 1;
		}
		byRule.set(rule, picked);
	}
	return picked;
};
/**
* 挑中的鼓点里到 time 还活着（< life）的那几下：下标环形写进 kept（只留最新的 kept.length 个），返回一共几下；
* kept[(count - 1 - n) % kept.length] 是倒数第 n + 1 下。gap × kept.length ≥ life 时活着的不会超过 kept.length 个，没有哪下半路被挤掉。
*/
var pickDrumHits = (hits, time, kind, floor, gap, life, kept) => {
	const picked = pickedDrumHits(hits, kind, floor, gap);
	const at = (index) => hits.times[index];
	const last = lastAtOrBefore(hits.times.length, at, time);
	let count = 0;
	for (let index = lastAtOrBefore(hits.times.length, at, time - life) + 1; index <= last; index += 1) {
		if (!picked[index]) continue;
		kept[count % kept.length] = index;
		count += 1;
	}
	return count;
};
/** 涟漪、大屏亮起的那几下（每帧复用）。 */
var keptKicks = new Int32Array(MACHI_BEAT.ripple.max);
var keptSnares = new Int32Array(MACHI_BEAT.screen.max);
/**
* 鼓点涟漪：time 之前、还活着的几圈（最新的在前）。rings 是 [年龄, 幅度] × MACHI_BEAT.ripple.max 的扁平数组，
* 空的一圈年龄 -1、幅度 0（地面上幅度按剩余寿命的平方淡）。返回地面干时光斑的那一跳（0..）。
*/
var resolveMachiDrumRipples = (hits, time, strength, rings) => {
	const { life, max, floor, gap, thump, thumpDecay } = MACHI_BEAT.ripple;
	for (let slot = 0; slot < max; slot += 1) {
		rings[slot * 2] = -1;
		rings[slot * 2 + 1] = 0;
	}
	if (!hits || strength <= 0) return 0;
	const count = pickDrumHits(hits, time, 0, floor, gap, life, keptKicks);
	let pulse = 0;
	for (let slot = 0; slot < Math.min(count, max); slot += 1) {
		const hit = keptKicks[(count - 1 - slot) % max];
		const age = time - hits.times[hit];
		const amp = strength * hits.strengths[hit];
		rings[slot * 2] = age;
		rings[slot * 2 + 1] = amp;
		pulse = Math.max(pulse, thump * amp * Math.exp(-age / thumpDecay));
	}
	return pulse;
};
/**
* 大屏闪拍：还亮着的几下军鼓各在屏上的哪、多亮（写进 out.swellAt / out.swellAmp，最新的在前，空的亮度 0）。
* 位置按那下鼓点在表里的序号取（黄金分割步进，先后几下左右错开；拖进度也落在同一处）。
*/
var resolveMachiScreenFlash = (hits, time, strength, out) => {
	out.swellAt.fill(.5);
	out.swellAmp.fill(0);
	if (!hits || strength <= 0) return out;
	const { attack, fall, max, floor, gap } = MACHI_BEAT.screen;
	const count = pickDrumHits(hits, time, 1, floor, gap, attack + fall, keptSnares);
	for (let slot = 0; slot < Math.min(count, max); slot += 1) {
		const hit = keptSnares[(count - 1 - slot) % max];
		out.swellAt[slot] = machiSwellPlace(hit);
		out.swellAmp[slot] = strength * hits.strengths[hit] * machiSwell(time - hits.times[hit], attack, fall);
	}
	return out;
};
/** 第 index 下在屏上的位置（0..1）：黄金分割步进，先后几下左右错开。 */
var machiSwellPlace = (index) => .15 + .7 * (index * .618034 % 1);
/**
* 没开智能动感模式时的大屏闪拍：每小节第二、四拍（第 k 处在 (2k + 1) × period 秒）亮一处，每处相当于
* MACHI_BEAT.steady.screen 那么响的军鼓；位置按 k 取，与 resolveMachiScreenFlash 一样错开。
*/
var resolveMachiSteadyScreenFlash = (time, strength, out) => {
	out.swellAt.fill(.5);
	out.swellAmp.fill(0);
	if (strength <= 0) return out;
	const { attack, fall, max } = MACHI_BEAT.screen;
	const { period, screen: scale } = MACHI_BEAT.steady;
	const every = period * 2;
	let slot = 0;
	for (let index = Math.floor((time - period) / every); index >= 0 && slot < max; index -= 1) {
		const age = time - (index * every + period);
		if (age >= attack + fall) break;
		out.swellAt[slot] = machiSwellPlace(index);
		out.swellAmp[slot] = strength * scale * machiSwell(age, attack, fall);
		slot += 1;
	}
	return out;
};
//#endregion
//#region src/components/visualizer/machi/engine/camera.ts
var DEG$4 = Math.PI / 180;
/** 拖拽的范围与闲置回正（三个场景一样）。 */
var MACHI_CAMERA_LIMITS = {
	azimuthRange: 75 * DEG$4,
	minElevation: 20 * DEG$4,
	maxElevation: 70 * DEG$4,
	minZoom: .75,
	maxZoom: 3.6,
	/** 目标点沿地面平移的上限（米，按默认朝向的左右、前后各算）。 */
	pan: 5,
	idleReturnSeconds: 8
};
/** 运镜从静止到全幅（或关掉后回到静止位置）用的秒数（真实时间）。 */
var DRIFT_RAMP_SECONDS = 4;
/** 运镜在 time 秒（氛围时间）时相对静止位置的偏移：转角、俯仰（度）、缩放倍数、左右与前后平移（米）。 */
var resolveMachiDrift = (time) => {
	const wave = (period, phase) => Math.sin(time / period * Math.PI * 2 + phase);
	return {
		azimuth: 15 * wave(67, 0) + 5 * wave(29, 1.3),
		elevation: 4 * wave(47, .7),
		zoom: Math.exp(.08 * wave(41, 2.1)),
		panX: .45 * wave(53, .4),
		panZ: .3 * wave(71, 2.6)
	};
};
/** 构图留白（占画面的比例）与给字幕让出的下沿。 */
var MARGIN = .02;
var SUBTITLE_RESERVE = .05;
var CAMERA_DISTANCE = 60;
var orbitDirection = (azimuth, elevation) => new Vector3(Math.sin(azimuth) * Math.cos(elevation), Math.sin(elevation), Math.cos(azimuth) * Math.cos(elevation));
var clamp = (value, min, max) => Math.min(max, Math.max(min, value));
var sameView = (a, b) => a === b || !!a && !!b && Math.abs(a.azimuth - b.azimuth) < 1e-4 && Math.abs(a.elevation - b.elevation) < 1e-4 && Math.abs(a.zoom - b.zoom) < 1e-5 && Math.abs(a.panX - b.panX) < 1e-4 && Math.abs(a.panZ - b.panZ) < 1e-4;
var MachiCamera = class {
	constructor() {
		this.controls = null;
		this.base = new Vector3();
		this.target = new Vector3();
		this.framing = {
			points: [new Vector3()],
			view: {
				azimuth: 45 * DEG$4,
				elevation: 31 * DEG$4,
				zoom: 1
			}
		};
		this.fitCenter = new Vector3();
		this.fitUp = new Vector3();
		this.halfHeight = 8;
		this.fitHalf = {
			width: 9,
			height: 7
		};
		this.aspect = 16 / 9;
		this.custom = null;
		this.interacting = false;
		this.idleSince = 0;
		this.returning = false;
		this.commitPending = false;
		this.spherical = new Spherical();
		this.motion = false;
		this.motionSpeed = 1;
		this.motionTime = 0;
		this.motionWeight = 0;
		this.needsRender = true;
		this.onCommit = null;
		this.onWake = null;
		this.onStart = () => {
			this.interacting = true;
			this.motionWeight = 0;
			this.returning = false;
			this.commitPending = false;
			this.onWake?.();
		};
		this.onEnd = () => {
			this.interacting = false;
			if (this.custom) this.commitPending = true;
			else this.idleSince = performance.now();
		};
		this.onChange = () => {
			this.target.copy(this.controls.target);
			this.needsRender = true;
			this.onWake?.();
		};
		this.camera = new OrthographicCamera(-8, 8, 4.5, -4.5, .1, 200);
		this.camera.name = "Camera";
	}
	/** 默认视角（回正、调试钩子用）。 */
	get defaultView() {
		return this.framing.view;
	}
	/** 换场景：新的构图点与默认视角、这个场景的自定义视角（null 是默认构图），镜头直接摆到静止位置。 */
	setFraming(framing, custom) {
		this.framing = framing;
		this.custom = custom;
		this.interacting = false;
		this.returning = false;
		this.commitPending = false;
		this.idleSince = 0;
		this.fitDefault();
		this.applyLimits();
		this.settle();
	}
	/** 开关运镜：开了从静止位置慢慢走起来，关了慢慢回到静止位置。speed 是快慢的倍数（只改往后走的快慢，不跳）。 */
	setMotion(motion, speed = 1) {
		this.motionSpeed = speed;
		if (motion === this.motion) return;
		this.motion = motion;
		this.needsRender = true;
	}
	/**
	* 换视角设置：自定义视角（相对默认构图）或 null（默认构图）。从默认切到自定义时，要是刚拖过、还没回正，
	* 就把此刻的视角当成自定义视角（拖到想要的地方再点“固定”）。
	*/
	setCustom(view) {
		if (sameView(view, this.custom)) return;
		const adopt = view !== null && this.custom === null && this.controls !== null && (this.idleSince > 0 || this.returning);
		this.custom = view;
		this.returning = false;
		this.idleSince = 0;
		this.commitPending = false;
		if (adopt) {
			this.custom = this.offset();
			this.onCommit?.(this.custom);
			return;
		}
		if (this.interacting) return;
		if (view === null && this.controls) {
			this.returning = true;
			this.needsRender = true;
			return;
		}
		this.settle();
	}
	/** 按默认朝向把构图点投到镜头平面上，求目标点和半高。 */
	fitDefault() {
		const { view } = this.framing;
		const forward = orbitDirection(view.azimuth, view.elevation).clone().negate();
		const right = new Vector3().crossVectors(forward, new Vector3(0, 1, 0)).normalize();
		const up = new Vector3().crossVectors(right, forward).normalize();
		let minR = Infinity;
		let maxR = -Infinity;
		let minU = Infinity;
		let maxU = -Infinity;
		this.framing.points.forEach((point) => {
			const r = point.dot(right);
			const u = point.dot(up);
			minR = Math.min(minR, r);
			maxR = Math.max(maxR, r);
			minU = Math.min(minU, u);
			maxU = Math.max(maxU, u);
		});
		const centerR = (minR + maxR) / 2;
		const centerU = (minU + maxU) / 2;
		this.fitUp.copy(up);
		this.fitCenter.copy(right.multiplyScalar(centerR)).add(up.clone().multiplyScalar(centerU));
		this.fitHalf = {
			width: (maxR - minR) / 2,
			height: (maxU - minU) / 2
		};
		this.applyFrustum();
	}
	/**
	* 视口变了：按宽高比取能装下构图的半高，再给字幕让出下沿。默认缩放下竖向装不下的部分大多从下沿裁，
	* 所以目标点往上挪（只在竖向是瓶颈时；横向是瓶颈的竖屏视口竖向本来有富余）。平移量留着。
	*/
	applyFrustum() {
		const usable = 1 - MARGIN * 2 - SUBTITLE_RESERVE;
		const halfHeight = Math.max(this.fitHalf.height, this.fitHalf.width / this.aspect) / usable;
		this.halfHeight = halfHeight;
		const overflow = Math.max(0, this.fitHalf.height / usable - halfHeight / this.framing.view.zoom);
		const view = this.view();
		const pan = this.target.clone().sub(this.base);
		this.base.copy(this.fitCenter).addScaledVector(this.fitUp, overflow * .35 * 2);
		this.place(view, this.base.clone().add(pan));
		const shift = halfHeight * SUBTITLE_RESERVE;
		this.camera.left = -halfHeight * this.aspect;
		this.camera.right = halfHeight * this.aspect;
		this.camera.top = halfHeight - shift;
		this.camera.bottom = -halfHeight - shift;
		this.camera.updateProjectionMatrix();
		this.needsRender = true;
	}
	setAspect(width, height) {
		const aspect = width / Math.max(1, height);
		if (Math.abs(aspect - this.aspect) < 1e-4) return;
		this.aspect = aspect;
		this.applyFrustum();
	}
	/** 默认朝向的“右”与“往里”（都在地面上）：平移按它们算，换了视角平移的意思不变。 */
	axes() {
		const azimuth = this.framing.view.azimuth;
		return {
			right: new Vector3(Math.cos(azimuth), 0, -Math.sin(azimuth)),
			back: new Vector3(-Math.sin(azimuth), 0, -Math.cos(azimuth))
		};
	}
	/** 静止时的视角：默认构图，或默认构图加上自定义的转角、俯仰、缩放倍数。 */
	restView() {
		const home = this.framing.view;
		const custom = this.custom;
		if (!custom) return home;
		return {
			azimuth: home.azimuth + custom.azimuth * DEG$4,
			elevation: clamp(home.elevation + custom.elevation * DEG$4, MACHI_CAMERA_LIMITS.minElevation, MACHI_CAMERA_LIMITS.maxElevation),
			zoom: clamp(home.zoom * custom.zoom, MACHI_CAMERA_LIMITS.minZoom, MACHI_CAMERA_LIMITS.maxZoom)
		};
	}
	/** 静止时的目标点：默认目标点加上自定义平移（再加上运镜的平移，一起夹在平移范围里）。 */
	restTarget(extraX = 0, extraZ = 0) {
		const custom = this.custom;
		if (!custom && extraX === 0 && extraZ === 0) return this.base.clone();
		const { right, back } = this.axes();
		const limit = MACHI_CAMERA_LIMITS.pan;
		const x = clamp((custom?.panX ?? 0) + extraX, -limit, limit);
		const z = clamp((custom?.panZ ?? 0) + extraZ, -limit, limit);
		return this.base.clone().addScaledVector(right, x).addScaledVector(back, z);
	}
	/** 摆到静止位置，开着运镜就叠上此刻的运镜偏移（按幅度）。转角、俯仰、缩放都夹在拖拽的范围里。 */
	settle() {
		const rest = this.restView();
		const weight = this.motionWeight * this.motionWeight * (3 - 2 * this.motionWeight);
		if (weight <= 0) {
			this.place(rest, this.restTarget());
			return;
		}
		const drift = resolveMachiDrift(this.motionTime);
		const home = this.framing.view.azimuth;
		const range = MACHI_CAMERA_LIMITS.azimuthRange;
		const panScale = weight * Math.min(1, this.framing.view.zoom / rest.zoom);
		this.place({
			azimuth: clamp(rest.azimuth + drift.azimuth * DEG$4 * weight, home - range, home + range),
			elevation: clamp(rest.elevation + drift.elevation * DEG$4 * weight, MACHI_CAMERA_LIMITS.minElevation, MACHI_CAMERA_LIMITS.maxElevation),
			zoom: clamp(rest.zoom * drift.zoom ** weight, MACHI_CAMERA_LIMITS.minZoom, MACHI_CAMERA_LIMITS.maxZoom)
		}, this.restTarget(drift.panX * panScale, drift.panZ * panScale));
	}
	/** 此刻的视角，相对默认构图（自定义视角存的就是它）。 */
	offset() {
		const home = this.framing.view;
		const view = this.view();
		const pan = this.target.clone().sub(this.base);
		const { right, back } = this.axes();
		return {
			azimuth: (view.azimuth - home.azimuth) / DEG$4,
			elevation: (view.elevation - home.elevation) / DEG$4,
			zoom: view.zoom / home.zoom,
			panX: pan.dot(right),
			panZ: pan.dot(back)
		};
	}
	/** 摆到某个视角、绕某个目标点。 */
	place(view, target) {
		this.target.copy(target);
		this.controls?.target.copy(target);
		this.camera.position.copy(target).addScaledVector(orbitDirection(view.azimuth, view.elevation), CAMERA_DISTANCE);
		this.camera.zoom = view.zoom;
		this.camera.lookAt(target);
		this.camera.updateProjectionMatrix();
		this.controls?.update();
		this.needsRender = true;
	}
	/** 直接摆到某个视角，目标点不变（调试钩子用）。 */
	placeAt(view) {
		this.place(view, this.target);
	}
	/** 回到静止位置（调试钩子用）。 */
	placeAtRest() {
		this.settle();
	}
	/** 当前视角。 */
	view() {
		this.spherical.setFromVector3(this.camera.position.clone().sub(this.target));
		return {
			azimuth: this.spherical.theta,
			elevation: Math.PI / 2 - this.spherical.phi,
			zoom: this.camera.zoom
		};
	}
	/** 接上拖拽：限角、阻尼、缩放上下限；右键 / 双指沿地面平移。 */
	attach(element) {
		if (this.controls) return;
		const controls = new OrbitControls(this.camera, element);
		element.setAttribute("data-takes-drag", "");
		controls.target.copy(this.target);
		controls.enablePan = true;
		controls.screenSpacePanning = false;
		controls.panSpeed = .8;
		controls.enableDamping = true;
		controls.dampingFactor = .08;
		controls.rotateSpeed = .55;
		controls.zoomSpeed = .8;
		controls.minPolarAngle = Math.PI / 2 - MACHI_CAMERA_LIMITS.maxElevation;
		controls.maxPolarAngle = Math.PI / 2 - MACHI_CAMERA_LIMITS.minElevation;
		controls.minZoom = MACHI_CAMERA_LIMITS.minZoom;
		controls.maxZoom = MACHI_CAMERA_LIMITS.maxZoom;
		controls.addEventListener("start", this.onStart);
		controls.addEventListener("end", this.onEnd);
		controls.addEventListener("change", this.onChange);
		this.controls = controls;
		this.applyLimits();
		controls.update();
	}
	/** 方位角限在默认视角两侧。 */
	applyLimits() {
		if (!this.controls) return;
		this.controls.minAzimuthAngle = this.framing.view.azimuth - MACHI_CAMERA_LIMITS.azimuthRange;
		this.controls.maxAzimuthAngle = this.framing.view.azimuth + MACHI_CAMERA_LIMITS.azimuthRange;
	}
	/** 平移不出范围：目标点按默认朝向的左右、前后各夹在 ±pan 米里，镜头跟着挪同样的量。 */
	clampPan() {
		const controls = this.controls;
		const pan = controls.target.clone().sub(this.base);
		const { right, back } = this.axes();
		const limit = MACHI_CAMERA_LIMITS.pan;
		const x = pan.dot(right);
		const z = pan.dot(back);
		if (Math.abs(x) <= limit && Math.abs(z) <= limit && Math.abs(pan.y) < 1e-6) return;
		const next = this.base.clone().addScaledVector(right, clamp(x, -limit, limit)).addScaledVector(back, clamp(z, -limit, limit));
		this.camera.position.add(next.clone().sub(controls.target));
		controls.target.copy(next);
		this.target.copy(next);
	}
	/** 镜头停在静止位置上（没在拖、没在回正、没在等报新视角、也没在等闲置回正）：运镜只在这时走。 */
	get still() {
		return !this.interacting && !this.returning && !this.commitPending && this.idleSince === 0;
	}
	/** 运镜的幅度还在升降（开了正在走起来，或关了正在回去）。 */
	get ramping() {
		return this.motion ? this.still && this.motionWeight < 1 : this.motionWeight > 0;
	}
	/** 镜头还在动（阻尼、回正、等着报新视角、运镜幅度在升降）：暂停时也要继续出帧。 */
	get busy() {
		return this.interacting || this.returning || this.commitPending || this.needsRender || this.ramping;
	}
	/**
	* 每帧推进：阻尼、闲置回正（只在默认视角下）、运镜、自定义视角下停稳后报新视角。realDelta 是真实时间（镜头属于界面，
	* 不随歌曲暂停，运镜幅度的升降也按它）；ambientDelta 是氛围时间，运镜按它走，歌曲暂停时停住。
	*/
	update(realDelta, ambientDelta) {
		const controls = this.controls;
		if (!controls) {
			this.stepMotion(realDelta, ambientDelta);
			return;
		}
		const home = this.framing.view;
		if (!this.custom && !this.interacting && !this.returning && this.idleSince > 0 && performance.now() - this.idleSince > MACHI_CAMERA_LIMITS.idleReturnSeconds * 1e3) {
			const view = this.view();
			const off = Math.abs(view.azimuth - home.azimuth) + Math.abs(view.elevation - home.elevation) + Math.abs(view.zoom - home.zoom) + this.target.distanceTo(this.base);
			this.returning = off > .001;
			this.idleSince = 0;
		}
		if (this.returning) {
			const view = this.view();
			const rest = this.restView();
			const k = 1 - Math.exp(-realDelta * 1.6);
			const next = {
				azimuth: view.azimuth + (rest.azimuth - view.azimuth) * k,
				elevation: view.elevation + (rest.elevation - view.elevation) * k,
				zoom: view.zoom + (rest.zoom - view.zoom) * k
			};
			const restTarget = this.restTarget();
			const target = this.target.clone().lerp(restTarget, k);
			const done = Math.abs(next.azimuth - rest.azimuth) < 2e-4 && Math.abs(next.elevation - rest.elevation) < 2e-4 && Math.abs(next.zoom - rest.zoom) < 2e-4 && target.distanceTo(restTarget) < .002;
			this.place(done ? rest : next, done ? restTarget : target);
			if (done) this.returning = false;
		}
		this.stepMotion(realDelta, ambientDelta);
		this.clampPan();
		const moved = controls.update();
		if (moved) this.target.copy(controls.target);
		if (this.commitPending && !this.interacting && !moved) {
			this.commitPending = false;
			this.custom = this.offset();
			this.onCommit?.(this.custom);
		}
	}
	/** 运镜：镜头停在静止位置上时，幅度慢慢升到 1（关了就降回 0），按氛围时间走；别的时候幅度归零，交给拖拽和回正。 */
	stepMotion(realDelta, ambientDelta) {
		if (!this.still) {
			this.motionWeight = 0;
			return;
		}
		if (this.motion) this.motionTime += ambientDelta * this.motionSpeed;
		const weight = this.motionWeight;
		const step = realDelta / DRIFT_RAMP_SECONDS;
		this.motionWeight = this.motion ? Math.min(1, weight + step) : Math.max(0, weight - step);
		if (weight > 0 || this.motionWeight > 0) {
			if (this.motionWeight !== weight || this.motion && ambientDelta > 0) this.settle();
		}
	}
	/** 渲染后清掉“要补帧”的标记。 */
	rendered() {
		this.needsRender = false;
	}
	/** 镜头到目标点的距离（画面中心的深度）。 */
	get focusDistance() {
		return this.camera.position.distanceTo(this.target);
	}
	/** 某一点沿视线的深度（对焦在场景里某个东西上时用）。 */
	depthOf(point) {
		const forward = this.target.clone().sub(this.camera.position).normalize();
		return point.clone().sub(this.camera.position).dot(forward);
	}
	get frustumHalfHeight() {
		return this.halfHeight / this.camera.zoom;
	}
	dispose() {
		if (!this.controls) return;
		this.controls.removeEventListener("start", this.onStart);
		this.controls.removeEventListener("end", this.onEnd);
		this.controls.removeEventListener("change", this.onChange);
		this.controls.domElement?.removeAttribute("data-takes-drag");
		this.controls.dispose();
		this.controls = null;
	}
};
//#endregion
//#region src/components/visualizer/machi/engine/clock.ts
var MAX_STEP_SECONDS = .1;
var MachiClock = class {
	constructor() {
		this.elapsed = 0;
		this.delta = 0;
		this.realDelta = 0;
		this.paused = false;
		this.timeScale = 1;
		this.last = -1;
	}
	/** 每帧调一次，now 是 requestAnimationFrame 给的毫秒时间戳。 */
	tick(now) {
		const real = this.last < 0 ? 0 : Math.min(MAX_STEP_SECONDS, Math.max(0, (now - this.last) / 1e3));
		this.last = now;
		this.realDelta = real;
		this.delta = this.paused ? 0 : real * this.timeScale;
		this.elapsed += this.delta;
	}
	/** 循环停过一阵后重新开始：不把停着的这段算进下一帧。 */
	resync() {
		this.last = -1;
	}
};
//#endregion
//#region src/components/visualizer/machi/engine/director.ts
/** 一行唱完后，下一行还没来时牌面再留多久才换成曲名卡。 */
var BOARD_HOLD_SECONDS = 2.6;
/** 牌面比歌词略早一点亮出来，翻牌动画落在唱起的那一刻。 */
var BOARD_LEAD_SECONDS = .12;
/** 时刻 time 的牌面：在唱或刚唱完的那一行；间奏、开唱前、长空隙里是曲名卡。 */
var resolveMachiBoardTarget = (lines, time) => {
	let index = -1;
	for (let i = 0; i < lines.length; i += 1) if (lines[i].startTime <= time + BOARD_LEAD_SECONDS) index = i;
	else break;
	if (index < 0) return { kind: "card" };
	const line = lines[index];
	if (isInterludeLine(line) || !line.fullText.trim()) return { kind: "card" };
	const next = lines[index + 1];
	if (time > getLineRenderEndTime(line) + BOARD_HOLD_SECONDS && (!next || next.startTime - BOARD_LEAD_SECONDS > time)) return { kind: "card" };
	return {
		kind: "line",
		index
	};
};
var sameBoardTarget = (a, b) => !!a && a.kind === b.kind && (a.kind === "card" || b.kind === "line" && a.index === b.index);
var isChorusLine = (line) => !!line && (line.isChorus === true || /chorus|副歌/i.test(line.songPart ?? ""));
/** 副歌权重：正在唱副歌行（或刚唱完、下一行还是副歌）时为 1。运行时再做平滑。 */
var resolveMachiChorus = (lines, target) => {
	if (target.kind !== "line") return 0;
	return isChorusLine(lines[target.index]) ? 1 : 0;
};
/** 招牌闪烁：每 6.5 秒一个窗口，按哈希决定这个窗口里有没有一阵快速的明暗（三下），返回亮度倍数 0.5..1。 */
var resolveMachiFlicker = (time, seed, rate = 1) => {
	const window = 6.5 / Math.max(.3, rate);
	const index = Math.floor(time / window);
	const key = hashVisualizerSeed(`flicker:${seed}`);
	if (visualizerHash01(key, index, 81) > .42) return 1;
	const offset = visualizerHash01(key, index, 122) * (window - .6);
	const local = time - index * window - offset;
	if (local < 0 || local > .46) return 1;
	for (const [from, to, depth] of [
		[
			0,
			.07,
			.5
		],
		[
			.15,
			.2,
			.68
		],
		[
			.32,
			.36,
			.8
		]
	]) if (local >= from && local <= to) return depth;
	return 1;
};
/** 音频包络：一见到大于 1 的值就按 0..255 归一化（主播放器），否则当 0..1（预览、OBS）；起音快、释放慢。 */
var MachiAudioFollower = class {
	constructor() {
		this.value = 0;
		this.byteScale = false;
	}
	step(raw, deltaSeconds, attack = .06, release = .25) {
		if (raw > 1.0001) this.byteScale = true;
		const target = Math.max(0, Math.min(1, this.byteScale ? raw / 255 : raw));
		const tau = target > this.value ? attack : release;
		const k = deltaSeconds <= 0 ? 0 : 1 - Math.exp(-deltaSeconds / tau);
		this.value += (target - this.value) * k;
		return this.value;
	}
};
/** 每段副歌的开头（相邻副歌行算一段）。 */
var buildMachiLightningTimes = (lines) => lines.filter((line, index) => isChorusLine(line) && !isChorusLine(lines[index - 1])).map((line) => line.startTime);
/** 闪电亮度 0..1：两下闪，第二下略弱，一秒内收尽。 */
var resolveMachiLightning = (times, time) => {
	let since = Infinity;
	for (let index = times.length - 1; index >= 0; index -= 1) if (times[index] <= time) {
		since = time - times[index];
		break;
	}
	if (since > 1.2) return 0;
	const flash = (at, width, height) => height * Math.exp(-((since - at) ** 2) / (width * width));
	return Math.min(1, flash(.04, .05, 1) + flash(.24, .06, .7) + .25 * Math.exp(-since * 3.5));
};
/** 跑马灯（LED 字条、出租车顶灯）写什么：下一句；没有下一句时用这一句的译文；曲名卡时是曲名与歌手。 */
var resolveMachiTickerText = (target, lines, song, fallbackTitle) => {
	const title = song.title || fallbackTitle;
	if (target.kind === "card") return `♪ ${title}${song.artist ? ` — ${song.artist}` : ""}   ◆   OPEN 24H   ◆`;
	const next = lines.slice(target.index + 1).find((line) => line.fullText.trim());
	const current = lines[target.index];
	const parts = [next ? `NEXT ▸ ${next.fullText}` : "", current?.translation ? `◆ ${current.translation}` : ""].filter(Boolean);
	return parts.length ? `${parts.join("   ")}   ` : `♪ ${title}   ◆   `;
};
//#endregion
//#region src/components/visualizer/machi/engine/environment.ts
/** 白天程度：0 夜，约 0.45 黄昏，1 白天。 */
var MACHI_DAYLIGHT = {
	night: 0,
	dusk: .45,
	day: 1
};
var smoothstep = (edge0, edge1, x) => {
	const t = Math.min(1, Math.max(0, (x - edge0) / (edge1 - edge0)));
	return t * t * (3 - 2 * t);
};
/**
* 本地时钟 → 白天程度：05:00–06:30 天亮，06:30–16:30 白天，16:30–17:30 落到黄昏，17:30–18:30 入夜。
* hour 是带小数的小时（0..24）。
*/
var resolveMachiDaylightAt = (hour) => {
	const h = (hour % 24 + 24) % 24;
	if (h >= 5 && h < 6.5) return smoothstep(5, 6.5, h);
	if (h >= 6.5 && h < 16.5) return 1;
	if (h >= 16.5 && h < 17.5) return 1 - (1 - MACHI_DAYLIGHT.dusk) * smoothstep(16.5, 17.5, h);
	if (h >= 17.5 && h < 18.5) return MACHI_DAYLIGHT.dusk * (1 - smoothstep(17.5, 18.5, h));
	return 0;
};
var resolveMachiDaylight = (timeOfDay, now) => timeOfDay === "auto" ? resolveMachiDaylightAt(now.getHours() + now.getMinutes() / 60 + now.getSeconds() / 3600) : MACHI_DAYLIGHT[timeOfDay];
/** “自动”天气按 seed 加权：雨 35%、晴 30%、雾 20%、雪 15%。 */
var AUTO_WEATHER = [
	["rain", .35],
	["clear", .3],
	["fog", .2],
	["snow", .15]
];
var resolveMachiWeatherKind = (weather, seed) => {
	if (weather !== "auto") return weather;
	let roll = visualizerHash01(hashVisualizerSeed(`machi-weather:${seed}`), 0, 61);
	for (const [kind, weight] of AUTO_WEATHER) {
		if (roll < weight) return kind;
		roll -= weight;
	}
	return "rain";
};
var resolveMachiEnvironmentTarget = (daylight, kind) => ({
	daylight,
	rain: kind === "rain" ? 1 : 0,
	snow: kind === "snow" ? 1 : 0,
	fog: kind === "fog" ? 1 : 0
});
var createMachiEnvironmentState = (target) => ({
	...target,
	wetness: target.rain > .5 ? 1 : target.fog > .5 ? .35 : 0,
	snowCover: target.snow > .5 ? 1 : 0
});
/** 各项追目标的时间常数（秒）。 */
var TAU = {
	daylight: 1.6,
	precipitation: 1.4,
	fog: 2.2,
	wetUp: 3,
	wetDown: 20,
	snowUp: 8,
	snowDown: 12
};
var approach = (value, target, tau, delta) => {
	const next = value + (target - value) * (1 - Math.exp(-delta / tau));
	return Math.abs(next - target) < .001 ? target : next;
};
/** 推进 delta 秒：降水、雾、白天程度阻尼地追目标；下雨时路面变湿，停了慢慢干；下雪时慢慢积、停了慢慢化。 */
var stepMachiEnvironment = (state, target, delta) => {
	if (delta <= 0) return state;
	const rain = approach(state.rain, target.rain, TAU.precipitation, delta);
	const snow = approach(state.snow, target.snow, TAU.precipitation, delta);
	const fog = approach(state.fog, target.fog, TAU.fog, delta);
	const wetTarget = Math.max(rain, fog * .35);
	const wetness = approach(state.wetness, wetTarget, wetTarget > state.wetness ? TAU.wetUp : TAU.wetDown, delta);
	const snowCover = approach(state.snowCover, snow, snow > state.snowCover ? TAU.snowUp : TAU.snowDown, delta);
	return {
		daylight: approach(state.daylight, target.daylight, TAU.daylight, delta),
		rain,
		snow,
		fog,
		wetness,
		snowCover
	};
};
var sameMachiEnvironment = (a, b) => a.daylight === b.daylight && a.rain === b.rain && a.snow === b.snow && a.fog === b.fog && a.wetness === b.wetness && a.snowCover === b.snowCover;
var resolveMachiEnvironmentLook = (state) => {
	const { daylight } = state;
	const warmth = Math.max(0, 1 - Math.abs(daylight - MACHI_DAYLIGHT.dusk) / .38);
	const overcast = Math.min(1, Math.max(state.rain, state.fog, state.snow * .8));
	const night = 1 - daylight;
	return {
		warmth,
		overcast,
		artificial: .55 + .45 * smoothstep(.85, .2, daylight),
		streetLamps: smoothstep(.62, .3, daylight),
		sunIntensity: (1.35 + 1.65 * daylight) * (1 - .55 * overcast * daylight) * (1 - .25 * state.fog),
		hemiIntensity: 2.1 + .35 * daylight + .25 * overcast * daylight,
		bloom: .12 + .38 * night,
		streaks: .55 * night * night,
		clouds: .18 + .82 * overcast,
		stars: night * (1 - overcast) * smoothstep(.35, .05, daylight),
		mist: .16 * (1 - .4 * daylight) + .1 * state.rain + .45 * state.fog + .06 * state.snow,
		haze: .42 * state.fog + .08 * state.snow
	};
};
//#endregion
//#region src/components/visualizer/machi/engine/sheen.ts
var MACHI_GLOSS = {
	/** 墙、木头、布：湿了才有一点。 */
	matte: [0, .16],
	/** 车漆、贩卖机、点唱机的烤漆。 */
	paint: [.3, .65],
	glass: [.45, .8],
	chrome: [.5, .85],
	metal: [.16, .42],
	/** 路面、白线、屋面：干的时候几乎没有，湿了最亮。 */
	ground: [.03, .85]
};
var PAINT_KEYS = /^(car|taxiBody|truckCab|truckBox|vendingBody|pumpBody|fridgeBody|jukebox|bike|scooter|stool)/;
var GLASS_KEYS = /(glass|Glass|windowDark)/;
var CHROME_KEYS = /^(chrome|mirrorPole)/;
var METAL_KEYS = /^(metal|darkMetal|pole|motelPole|antenna|tank|canopyColumn|acUnit|ac$|pipe|wire|signBox|screenFrame|cage|drain)/;
var GROUND_KEYS = /^(asphalt|roadPaint|curb|roofTar|roof$|canopyTop|slab)/;
/** 按调色板颜色键猜材质的光泽。 */
var machiGlossFor = (key) => {
	if (PAINT_KEYS.test(key)) return MACHI_GLOSS.paint;
	if (GLASS_KEYS.test(key)) return MACHI_GLOSS.glass;
	if (CHROME_KEYS.test(key)) return MACHI_GLOSS.chrome;
	if (METAL_KEYS.test(key)) return MACHI_GLOSS.metal;
	if (GROUND_KEYS.test(key)) return MACHI_GLOSS.ground;
	return MACHI_GLOSS.matte;
};
var PARS$1 = `
uniform vec2 uMachiGloss;
uniform float uMachiWet;
// 点光、聚光在前，平行光在后：进平行光那段之前改成 0（见下面对 lights_fragment_begin 的改动）。
float machiLocalLight = 1.0;
void RE_Direct_Machi( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
    RE_Direct_Toon( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
    float wet = uMachiWet * (1.0 - machiSheltered(vMachiWorld));
    float gloss = mix(uMachiGloss.x, uMachiGloss.y, wet);
    if (gloss > 0.001) {
        vec3 halfDir = normalize(directLight.direction + geometryViewDir);
        float nh = saturate(dot(geometryNormal, halfDir));
        // 越湿越亮、越集中。灯离得很近时光很强，高光按亮度压一压，不至于一片死白。
        float soft = pow(nh, mix(14.0, 40.0, wet)) * 0.4;
        float core = smoothstep(mix(0.955, 0.975, wet), mix(0.968, 0.985, wet), nh) * machiLocalLight;
        vec3 color = directLight.color / (1.0 + dot(directLight.color, vec3(0.3333)) * 0.8);
        reflectedLight.directDiffuse += color * gloss * (soft * mix(0.5, 1.0, machiLocalLight) + core);
    }
}
#undef RE_Direct
#define RE_Direct RE_Direct_Machi
`;
var DIRECTIONAL = "#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )";
/** 把高光注入一个卡通材质的着色器（在 injectMachiSnow 之后调）。 */
var injectMachiSheen = (shader, uniforms, gloss) => {
	shader.uniforms.uMachiWet = uniforms.uMachiWet;
	shader.uniforms.uMachiGloss = { value: new Vector2(gloss[0], gloss[1]) };
	shader.fragmentShader = shader.fragmentShader.replace("#include <lights_toon_pars_fragment>", `#include <lights_toon_pars_fragment>\n${PARS$1}`).replace("#include <lights_fragment_begin>", ShaderChunk.lights_fragment_begin.replace(DIRECTIONAL, `machiLocalLight = 0.0;\n${DIRECTIONAL}`));
};
var createMachiSnowUniforms = () => ({
	uMachiSnow: { value: 0 },
	uMachiSnowColor: { value: new Color(15922682) },
	uMachiViewUp: { value: new Vector3(0, 1, 0) },
	uMachiRoofs: { value: Array.from({ length: 4 }, () => new Vector4()) },
	uMachiRoofY: { value: Array.from({ length: 4 }, () => -100) },
	uMachiWet: { value: 0 }
});
/** 换场景：屋顶范围（与天气布局同一份）。 */
var setMachiSnowRoofs = (uniforms, roofs) => {
	for (let index = 0; index < 4; index += 1) {
		const roof = roofs[index];
		uniforms.uMachiRoofs.value[index].set(roof?.x0 ?? 0, roof?.z0 ?? 0, roof?.x1 ?? 0, roof?.z1 ?? 0);
		uniforms.uMachiRoofY.value[index] = roof?.y ?? -100;
	}
};
var VERTEX_PARS = `
varying vec3 vMachiWorld;
`;
var VERTEX$4 = `
{
    vec4 machiLocal = vec4(transformed, 1.0);
    #ifdef USE_INSTANCING
        machiLocal = instanceMatrix * machiLocal;
    #endif
    vMachiWorld = (modelMatrix * machiLocal).xyz;
}
`;
var FRAGMENT_PARS = `
uniform float uMachiSnow;
uniform vec3 uMachiSnowColor;
uniform vec3 uMachiViewUp;
uniform vec4 uMachiRoofs[4];
uniform float uMachiRoofY[4];
varying vec3 vMachiWorld;
float machiSnowHash(vec2 p) { return fract(sin(dot(p, vec2(41.7, 289.3))) * 43758.5453); }
float machiSnowNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(machiSnowHash(i), machiSnowHash(i + vec2(1.0, 0.0)), u.x), mix(machiSnowHash(i + vec2(0.0, 1.0)), machiSnowHash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float machiSheltered(vec3 p) {
    for (int i = 0; i < 4; i++) {
        vec4 r = uMachiRoofs[i];
        if (p.x > r.x && p.x < r.z && p.z > r.y && p.z < r.w && p.y < uMachiRoofY[i] - 0.05) return 1.0;
    }
    return 0.0;
}
`;
var FRAGMENT$4 = `
if (uMachiSnow > 0.001) {
    float machiUp = dot(normalize(normal), uMachiViewUp);
    float machiNoise = machiSnowNoise(vMachiWorld.xz * 2.6) * 0.65 + machiSnowNoise(vMachiWorld.xz * 7.1) * 0.35;
    // 积得越多，噪声的门槛越低：先是一块块的，后来连成一片。
    float machiCover = smoothstep(0.5, 0.85, machiUp) * smoothstep(1.0 - uMachiSnow * 0.9, 1.16 - uMachiSnow * 0.9, machiNoise + 0.25);
    machiCover *= 1.0 - machiSheltered(vMachiWorld);
    diffuseColor.rgb = mix(diffuseColor.rgb, uMachiSnowColor, machiCover * min(1.0, uMachiSnow * 1.4));
}
`;
/** 把积雪注入一个卡通材质的着色器（在 onBeforeCompile 里调）。 */
var injectMachiSnow = (shader, uniforms) => {
	Object.assign(shader.uniforms, uniforms);
	shader.vertexShader = shader.vertexShader.replace("#include <common>", `#include <common>\n${VERTEX_PARS}`).replace("#include <project_vertex>", `#include <project_vertex>\n${VERTEX$4}`);
	shader.fragmentShader = shader.fragmentShader.replace("#include <common>", `#include <common>\n${FRAGMENT_PARS}`).replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>\n${FRAGMENT$4}`);
};
//#endregion
//#region src/components/visualizer/machi/engine/fx/ground.ts
var PARS = `
uniform float uTime;
uniform sampler2D uReflection;
uniform mat4 uReflectMatrix;
uniform vec2 uPuddleOffset;
uniform float uPuddleAmount;
uniform float uRain;
uniform float uWet;
uniform vec3 uSky;
uniform float uReflectStrength;
uniform float uPuddleBias;
uniform vec2 uKickCenter;
uniform vec4 uKickAge;
uniform vec4 uKickAmp;
varying vec3 vKWorld;

float kHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float kNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(kHash(i), kHash(i + vec2(1.0, 0.0)), u.x), mix(kHash(i + vec2(0.0, 1.0)), kHash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float kPuddle(vec2 p) {
    float n = kNoise(p * 0.62 + uPuddleOffset) * 0.62 + kNoise(p * 1.7 - uPuddleOffset * 1.3) * 0.38;
    float threshold = mix(0.78, 0.46, uPuddleAmount) + uPuddleBias;
    return smoothstep(threshold, threshold + 0.05, n);
}
// 一层涟漪：每格一个随机中心的扩散圆环，返回 xz 方向的法线扰动与环的亮度。
vec3 kRippleLayer(vec2 p, float scale, float t, float salt) {
    vec2 q = p * scale;
    vec2 cell = floor(q);
    vec2 center = cell + 0.22 + 0.56 * vec2(kHash(cell + salt), kHash(cell + salt + 7.13));
    float period = 0.75 + 0.9 * kHash(cell + salt + 3.31);
    float phase = fract(t / period + kHash(cell + salt + 11.7));
    float alive = step(kHash(cell + salt + floor(t / period + kHash(cell + salt + 11.7)) * 0.37), uRain);
    vec2 d = q - center;
    float dist = length(d);
    float radius = phase * 0.46;
    float band = 1.0 - smoothstep(0.0, 0.07, abs(dist - radius));
    float fade = (1.0 - phase) * alive;
    float wave = sin((dist - radius) * 48.0) * band * fade;
    return vec3(normalize(d + 1e-4) * wave, band * fade);
}
// 鼓点涟漪的一圈：从 uKickCenter 荡开、越走越宽越淡的环（按剩余寿命的平方淡），返回 xz 方向的法线扰动与环的亮度。
// 空的一圈年龄是 -1：先夹到 0，smoothstep 的两端不会倒过来。
vec3 kKick(vec2 p, float age, float amp) {
    float a = max(age, 0.0);
    vec2 d = p - uKickCenter;
    float dist = length(d);
    float radius = a * ${MACHI_BEAT.ripple.speed.toFixed(2)};
    float band = 1.0 - smoothstep(0.0, 0.18 + 0.3 * a, abs(dist - radius));
    float left = clamp(1.0 - a / ${MACHI_BEAT.ripple.life.toFixed(2)}, 0.0, 1.0);
    float fade = amp * left * left * step(0.0, age);
    float wave = sin((dist - radius) * 7.0) * band * fade;
    return vec3(normalize(d + 1e-4) * wave, band * fade);
}
// 倒影取样：湿路面不是镜子。灯和字在湿路面上拉成竖着的一道道光（倒影贴图和画面同一个朝向，竖向就是 v），
// 横向只糊一点。rough 0 是水洼（短一点、清楚一点），1 是水洼外的湿膜（长、糊）。
vec3 kReflect(vec2 uv, float rough) {
    float bias = mix(0.6, 1.8, rough);
    float reach = mix(10.0, 26.0, rough) / float(textureSize(uReflection, 0).y);
    vec3 sum = vec3(0.0);
    float total = 0.0;
    for (int i = -4; i <= 4; i++) {
        float t = float(i) / 4.0;
        float w = 1.0 - abs(t) * 0.75;
        sum += texture2D(uReflection, uv + vec2(0.0, t * reach), bias).rgb * w;
        total += w;
    }
    // 一盏灯摊成一道光以后不该暗那么多：按 0.6 倍的权重和归一，光带比平均更亮一点。
    return sum / (total * 0.6);
}
// 雨点打在路面上的闪光：约 7cm 一格，格里随机一点，每隔一阵（雨点打下来）亮一下再暗下去。
float kGlint(vec2 p, float t) {
    vec2 q = p * 14.0;
    vec2 cell = floor(q);
    float h = kHash(cell + 3.7);
    float period = 0.5 + h * 1.1;
    float beat = t / period + h * 7.0;
    float drop = floor(beat);
    vec2 center = cell + 0.2 + 0.6 * vec2(kHash(cell + drop * 0.71), kHash(cell + drop * 1.37 + 9.1));
    float d = length(q - center);
    float aa = fwidth(d) + 1e-4;
    return (1.0 - smoothstep(0.16 - aa, 0.16 + aa, d)) * (1.0 - fract(beat)) * step(0.45, h);
}
`;
var OUTPUT = `
// 干且没下雨时下面整段（水洼、涟漪、倒影取样、雨点闪光、鼓点涟漪）都乘成 0：直接跳过，路面照常是 outgoingLight。
if (uWet > 0.0 || uRain > 0.0) {
    vec2 kp = vKWorld.xz;
    // 干的时候没有水洼；积雪盖住水洼。
    float puddle = kPuddle(kp) * smoothstep(0.15, 0.85, uWet) * (1.0 - min(1.0, uMachiSnow * 1.5));
    vec3 ripple = kRippleLayer(kp, 2.3, uTime, 0.0) + kRippleLayer(kp, 3.9, uTime * 1.13, 19.0) * 0.7;
    // 鼓点涟漪：湿的地方才有，积雪盖住就没有。
    vec3 kick = vec3(0.0);
    if (any(greaterThan(uKickAmp, vec4(0.0)))) {
        kick = kKick(kp, uKickAge.x, uKickAmp.x) + kKick(kp, uKickAge.y, uKickAmp.y)
            + kKick(kp, uKickAge.z, uKickAmp.z) + kKick(kp, uKickAge.w, uKickAmp.w);
        kick *= smoothstep(${MACHI_BEAT.ripple.wet[0].toFixed(2)}, ${MACHI_BEAT.ripple.wet[1].toFixed(2)}, uWet) * (1.0 - min(1.0, uMachiSnow * 1.5));
    }
    vec4 rc = uReflectMatrix * vec4(vKWorld, 1.0);
    // 路面不平：一层低频的扰动让倒影的轮廓弯一弯，水洼里弯得少。
    vec2 wobble = vec2(kNoise(kp * 2.7 + 3.1), kNoise(kp * 2.7 - 11.4)) - 0.5;
    vec2 ruv = rc.xy / rc.w + ripple.xy * mix(0.004, 0.018, puddle) + wobble * mix(0.012, 0.005, puddle) + kick.xy * mix(0.09, 0.15, puddle);
    vec3 reflection = kReflect(ruv, 1.0 - puddle);
    // 灯底下才闪：按这一点受的直射光（含高光）亮度。
    float lit = dot(reflectedLight.directDiffuse, vec3(0.299, 0.587, 0.114));
    float glint = kGlint(kp, uTime) * uRain * smoothstep(0.03, 0.4, lit) * (1.0 - min(1.0, uMachiSnow * 1.5));
    // 水洼：压暗、映天空、映倒影；水洼外：一层湿膜，整片都映得出灯（拉长、糊开）。
    vec3 wet = outgoingLight * mix(1.0, 0.62, uWet) + reflection * uReflectStrength * 0.7 * uWet;
    vec3 pool = outgoingLight * 0.36 + uSky * 0.16 + reflection * uReflectStrength * 1.35 + ripple.z * uSky * 0.6;
    outgoingLight = mix(wet, pool, puddle) + glint * (vec3(lit) * 3.0 + reflection);
    outgoingLight += kick.z * (reflection * uReflectStrength * 3.6 + uSky * 2.4 + 0.24) * mix(0.6, 1.0, puddle);
}
`;
/** 倒影的强度（画质里关了倒影时是 0）。 */
var REFLECT_STRENGTH = .75;
var MachiGround = class {
	constructor(materials, blend, snow) {
		this.blend = blend;
		this.snow = snow;
		this.uniforms = {
			uTime: { value: 0 },
			uReflection: { value: null },
			uReflectMatrix: { value: new Matrix4() },
			uPuddleOffset: { value: new Vector2() },
			uPuddleAmount: { value: .6 },
			uRain: { value: .75 },
			uWet: { value: 1 },
			uSky: { value: new Color() },
			uReflectStrength: { value: REFLECT_STRENGTH },
			uKickCenter: { value: new Vector2() },
			uKickAge: { value: new Vector4(-1, -1, -1, -1) },
			uKickAmp: { value: new Vector4() }
		};
		this.gradient = materials.gradient;
		this.asphalt = materials.track(this.create("asphalt", 0));
		this.concrete = materials.track(this.create("concrete", .08));
	}
	create(key, puddleBias) {
		const material = new MeshToonMaterial({
			color: this.blend.get(key),
			gradientMap: this.gradient
		});
		material.name = `machi:wet:${key}`;
		material.onBeforeCompile = (shader) => {
			injectMachiSnow(shader, this.snow);
			injectMachiSheen(shader, this.snow, MACHI_GLOSS.ground);
			Object.assign(shader.uniforms, this.uniforms, { uPuddleBias: { value: puddleBias } });
			shader.vertexShader = shader.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vKWorld;").replace("#include <worldpos_vertex>", "#include <worldpos_vertex>\nvKWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;");
			shader.fragmentShader = shader.fragmentShader.replace("#include <common>", `#include <common>\n${PARS}`).replace("#include <opaque_fragment>", `${OUTPUT}\n#include <opaque_fragment>`);
		};
		material.customProgramCacheKey = () => `machi-wet-${puddleBias}`;
		return material;
	}
	/** 鼓点涟漪：圆心与 rings（[年龄, 幅度] × 4，engine/beatFx.ts 的 resolveMachiDrumRipples）。 */
	setKicks(centerX, centerZ, rings) {
		this.uniforms.uKickCenter.value.set(centerX, centerZ);
		this.uniforms.uKickAge.value.set(rings[0], rings[2], rings[4], rings[6]);
		this.uniforms.uKickAmp.value.set(rings[1], rings[3], rings[5], rings[7]);
	}
	/** 画质里关了倒影：倒影贴图不再更新，路面也不取它（只留湿润的暗色和天空色）。 */
	setReflections(enabled) {
		this.uniforms.uReflectStrength.value = enabled ? REFLECT_STRENGTH : 0;
	}
	syncColors() {
		this.asphalt.color.copy(this.blend.get("asphalt"));
		this.concrete.color.copy(this.blend.get("concrete"));
		this.uniforms.uSky.value.copy(this.blend.get("skyBottom"));
	}
};
//#endregion
//#region src/components/visualizer/machi/engine/programWarmup.ts
/** 问一次程序好了没有的间隔。 */
var POLL_MS = 12;
/** 最多等这么久（驱动卡住之类）：到点照样往下走，剩下的由第一帧同步编完。 */
var GIVE_UP_MS = 8e3;
/** 让出主线程一次：其它任务（选择框的动画、输入）先跑。 */
var yieldToMain = () => {
	const scheduler = globalThis.scheduler;
	if (typeof scheduler?.yield === "function") return scheduler.yield();
	return new Promise((resolve) => setTimeout(resolve, 0));
};
/**
* 在 target 这个渲染目标下，为 root 里 only 选中的网格发起编译（不等结果）。灯取自 lightsFrom（按镜头的图层），
* 雾、环境也按它；only 用来跳过这个镜头画不到的东西（倒影只画 REFLECT 图层）。
*/
var compileInto = (renderer, target, root, camera, lightsFrom, only) => {
	const subject = only ? {
		traverse: (visit) => root.traverse((object) => {
			if (only(object)) visit(object);
		}),
		traverseVisible: () => {}
	} : root;
	const previous = renderer.getRenderTarget();
	renderer.setRenderTarget(target);
	try {
		renderer.compile(subject, camera, lightsFrom);
	} finally {
		renderer.setRenderTarget(previous);
	}
};
/** 渲染器里的程序（three 的 WebGLProgram，类型里写成了 DOM 的 WebGLProgram）。 */
var programsOf = (renderer) => renderer.info.programs ?? [];
var checkedPrograms = /* @__PURE__ */ new WeakSet();
/**
* 查一遍新编好的程序有没有链接失败，失败的才取日志报出来。three 自己的检查（debug.checkShaderErrors）在每个程序第一次用时
* 同步取编译日志，几十个程序要几十毫秒，全落在第一帧里；生产构建关掉它，换成这里只问一次链接状态（便宜）。
*/
var reportBrokenPrograms = (renderer) => {
	if (renderer.debug.checkShaderErrors) return;
	const gl = renderer.getContext();
	programsOf(renderer).forEach((entry) => {
		if (checkedPrograms.has(entry) || !entry.isReady()) return;
		checkedPrograms.add(entry);
		if (gl.getProgramParameter(entry.program, gl.LINK_STATUS)) return;
		const shaderLogs = (gl.getAttachedShaders(entry.program) ?? []).filter((shader) => !gl.getShaderParameter(shader, gl.COMPILE_STATUS)).map((shader) => gl.getShaderInfoLog(shader));
		console.error(`[Machi] shader program ${entry.name || entry.type} failed to link`, {
			link: gl.getProgramInfoLog(entry.program),
			shaders: shaderLogs
		});
	});
};
/** 等渲染器里所有程序都编好（或中止、超时）。 */
var waitForPrograms = (renderer, signal) => new Promise((resolve, reject) => {
	const startedAt = performance.now();
	const check = () => {
		if (signal?.aborted) {
			reject(new DOMException("Aborted", "AbortError"));
			return;
		}
		if (programsOf(renderer).every((program) => program.isReady())) {
			resolve();
			return;
		}
		if (performance.now() - startedAt > GIVE_UP_MS) {
			console.warn(`[Machi] shader programs still compiling after ${GIVE_UP_MS} ms, drawing anyway`);
			resolve();
			return;
		}
		setTimeout(check, POLL_MS);
	};
	check();
});
//#endregion
//#region src/components/visualizer/machi/engine/fx/postPasses.ts
var FULLSCREEN_VERTEX = `
varying vec2 vUv;
void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;
var NOISE_GLSL = `
float pHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float pNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(pHash(i), pHash(i + vec2(1.0, 0.0)), u.x), mix(pHash(i + vec2(0.0, 1.0)), pHash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float pFbm(vec2 p) {
    float value = 0.0;
    float amplitude = 0.5;
    for (int i = 0; i < 4; i++) {
        value += amplitude * pNoise(p);
        p = p * 2.03 + vec2(17.1, 9.2);
        amplitude *= 0.5;
    }
    return value;
}
`;
/**
* 氛围之后的画面加上光晕：machiBloomed 加 bloom（post.ts 的 BLOOM_SCALE 分之一分辨率，双线性放大，已乘强度），machiGlowed 再加横向光条。
* 用它的材质要有 tDiffuse（氛围画好的画面）和 MachiGlowUniforms 那几项。
*/
var GLOW_GLSL = `
uniform sampler2D tBloom;
uniform sampler2D tStreak;
uniform vec3 uStreakTint;
uniform float uStreakStrength;
vec3 machiBloomed(vec2 uv) { return texture2D(tDiffuse, uv).rgb + texture2D(tBloom, uv).rgb; }
vec3 machiGlowed(vec2 uv) { return machiBloomed(uv) + texture2D(tStreak, uv).rgb * uStreakTint * uStreakStrength; }
`;
var createGlowUniforms = () => ({
	tBloom: { value: null },
	tStreak: { value: null },
	uStreakTint: { value: new Color(.62, .74, 1) },
	uStreakStrength: { value: 0 }
});
/** 全屏 pass 的材质：不做深度测试、不写深度。 */
var fullscreenMaterial = (parameters) => new ShaderMaterial({
	vertexShader: FULLSCREEN_VERTEX,
	depthTest: false,
	depthWrite: false,
	...parameters
});
var ATMOSPHERE_FRAGMENT = `
uniform sampler2D tDiffuse;
uniform sampler2D tDepth;
uniform vec2 uTexel;
uniform float uInkScale;
uniform float uDepthRange;
uniform float uThreshold;
uniform vec3 uInk;
uniform float uInkStrength;
uniform mat4 uProjInv;
uniform mat4 uCamWorld;
uniform float uTime;
uniform vec3 uMistColor;
uniform float uMistAmount;
uniform float uMistHeight;
uniform vec2 uWind;
uniform vec4 uGlowA;
uniform vec3 uGlowColorA;
uniform vec4 uGlowB;
uniform vec3 uGlowColorB;
uniform vec3 uCloudColor;
uniform float uCloudAmount;
uniform float uHaze;
uniform vec2 uHazeRange;
uniform float uLightning;
uniform vec3 uLightningColor;
uniform float uAspect;
varying vec2 vUv;
${NOISE_GLSL}
float depthAt(vec2 uv) { return texture2D(tDepth, uv).x * uDepthRange; }
void main() {
    vec4 color = texture2D(tDiffuse, vUv);
    float raw = texture2D(tDepth, vUv).x;
    float d = raw * uDepthRange;
    bool sky = raw > 0.9999;
    // 墨线：平面上深度的二阶差分为零，只有轮廓和折角不为零。取样步长按屏幕像素（超采样时 uInkScale > 1），线宽不随超采样变。
    vec2 inkStep = uTexel * uInkScale;
    float l = depthAt(vUv - vec2(inkStep.x, 0.0));
    float r = depthAt(vUv + vec2(inkStep.x, 0.0));
    float u = depthAt(vUv + vec2(0.0, inkStep.y));
    float b = depthAt(vUv - vec2(0.0, inkStep.y));
    float lu = depthAt(vUv + vec2(-inkStep.x, inkStep.y));
    float rb = depthAt(vUv + vec2(inkStep.x, -inkStep.y));
    float ru = depthAt(vUv + inkStep);
    float lb = depthAt(vUv - inkStep);
    float laplace = abs(l + r - 2.0 * d) + abs(u + b - 2.0 * d) + 0.5 * (abs(lu + rb - 2.0 * d) + abs(ru + lb - 2.0 * d));
    float line = smoothstep(uThreshold, uThreshold * 2.6, laplace) * (sky ? 0.0 : 1.0);
    vec3 rgb = mix(color.rgb, uInk, line * uInkStrength);

    if (sky) {
#ifndef MACHI_CUTOUT
        // 天空：两层慢慢漂的云，闪电时从云里亮起来。
        vec2 p = vec2(vUv.x * uAspect, vUv.y) * 2.4 + vec2(uTime * 0.012, 0.0);
        float cloud = smoothstep(mix(0.62, 0.38, uCloudAmount), 0.85, pFbm(p)) * smoothstep(0.0, 0.55, vUv.y) * (0.35 + 0.65 * uCloudAmount);
        float wisp = smoothstep(0.55, 0.9, pFbm(p * 2.3 + vec2(uTime * 0.02, 3.1))) * (0.5 + 0.5 * uCloudAmount);
        rgb += uCloudColor * (cloud * 0.55 + wisp * 0.18);
        rgb += uLightningColor * uLightning * (0.18 + 1.1 * cloud + 0.4 * wisp);
        rgb = mix(rgb, uMistColor, uHaze * 0.7);
#endif
    } else {
        // 还原世界坐标，画贴地的雾。
        vec4 ndc = vec4(vUv * 2.0 - 1.0, raw * 2.0 - 1.0, 1.0);
        vec4 view = uProjInv * ndc;
        view /= view.w;
        vec3 world = (uCamWorld * view).xyz;
        float height = max(world.y, 0.0);
        float drift = pFbm(world.xz * 0.32 + uWind * uTime) * 0.65 + pFbm(world.xz * 0.9 - uWind * uTime * 1.7) * 0.35;
        float density = uMistAmount * exp(-height / uMistHeight) * (0.35 + 0.9 * drift);
        // 灯在雾里散开：离店门、路灯越近，雾越亮越暖。
        vec2 da = world.xz - uGlowA.xz;
        vec2 db = world.xz - uGlowB.xz;
        vec3 lit = uMistColor
            + uGlowColorA * exp(-dot(da, da) / (uGlowA.w * uGlowA.w)) * exp(-height / 2.2)
            + uGlowColorB * exp(-dot(db, db) / (uGlowB.w * uGlowB.w)) * exp(-height / 3.0);
        rgb = mix(rgb, lit, clamp(density, 0.0, 0.85));
        // 雾天：离镜头越远越灰。
        rgb = mix(rgb, uMistColor, uHaze * (0.3 + 0.7 * smoothstep(uHazeRange.x, uHazeRange.y, d)));
        rgb += rgb * uLightning * 0.18;
    }
    gl_FragColor = vec4(rgb, color.a);
}
`;
var MachiAtmospherePass = class extends Pass {
	/** cutout：透明模式，天空像素上不画云、闪电和雾天的灰。 */
	constructor(scene, cutout = false) {
		super();
		this.scene = scene;
		this.needsSwap = false;
		this.material = fullscreenMaterial({
			uniforms: {
				tDiffuse: { value: null },
				tDepth: { value: null },
				uTexel: { value: new Vector2() },
				uInkScale: { value: 1 },
				uDepthRange: { value: 100 },
				uThreshold: { value: .05 },
				uInk: { value: new Color(724762) },
				uInkStrength: { value: .82 },
				uProjInv: { value: new Matrix4() },
				uCamWorld: { value: new Matrix4() },
				uTime: { value: 0 },
				uMistColor: { value: new Color() },
				uMistAmount: { value: .22 },
				uMistHeight: { value: .55 },
				uWind: { value: new Vector2(.05, .02) },
				uGlowA: { value: new Vector4(0, 0, 0, 2.4) },
				uGlowColorA: { value: new Color() },
				uGlowB: { value: new Vector4(0, 0, 0, 1.8) },
				uGlowColorB: { value: new Color() },
				uCloudColor: { value: new Color() },
				uCloudAmount: { value: 1 },
				uHaze: { value: 0 },
				uHazeRange: { value: new Vector2(50, 70) },
				uLightning: { value: 0 },
				uLightningColor: { value: new Color(13228287) },
				uAspect: { value: 16 / 9 }
			},
			fragmentShader: ATMOSPHERE_FRAGMENT,
			defines: cutout ? { MACHI_CUTOUT: "" } : {}
		});
		this.quad = new FullScreenQuad(this.material);
	}
	setSize(width, height) {
		this.material.uniforms.uTexel.value.set(1 / Math.max(1, width), 1 / Math.max(1, height));
		this.material.uniforms.uAspect.value = width / Math.max(1, height);
	}
	/** 读的是单独的场景目标，画进 scene.lit（都不是合成器的缓冲）。 */
	render(renderer) {
		this.material.uniforms.tDiffuse.value = this.scene.target.texture;
		this.material.uniforms.tDepth.value = this.scene.target.depthTexture;
		renderer.setRenderTarget(this.scene.lit);
		this.quad.render(renderer);
	}
	dispose() {
		this.material.dispose();
		this.quad.dispose();
	}
};
var BRIGHT_FRAGMENT = `
uniform sampler2D tDiffuse;
uniform vec2 uTexel;
uniform float uThreshold;
varying vec2 vUv;
${GLOW_GLSL}
void main() {
    vec3 c = machiBloomed(vUv + uTexel * vec2(-1.0, -1.0))
        + machiBloomed(vUv + uTexel * vec2(1.0, -1.0))
        + machiBloomed(vUv + uTexel * vec2(-1.0, 1.0))
        + machiBloomed(vUv + uTexel * vec2(1.0, 1.0));
    c *= 0.25;
    float luminance = dot(c, vec3(0.2126, 0.7152, 0.0722));
    gl_FragColor = vec4(c * smoothstep(uThreshold, uThreshold + 0.5, luminance), 1.0);
}
`;
var STREAK_BLUR_FRAGMENT = `
uniform sampler2D tDiffuse;
uniform vec2 uStep;
varying vec2 vUv;
void main() {
    vec3 sum = texture2D(tDiffuse, vUv).rgb * 0.2;
    float weights[4];
    weights[0] = 0.17; weights[1] = 0.13; weights[2] = 0.08; weights[3] = 0.04;
    for (int i = 0; i < 4; i++) {
        vec2 offset = uStep * float(i + 1);
        sum += (texture2D(tDiffuse, vUv + offset).rgb + texture2D(tDiffuse, vUv - offset).rgb) * weights[i];
    }
    gl_FragColor = vec4(sum, 1.0);
}
`;
/** 低分辨率的 HDR 中间贴图（尺寸由用它的 pass 定）。 */
var halfFloatTarget = () => new WebGLRenderTarget(1, 1, {
	type: HalfFloatType,
	depthBuffer: false
});
/**
* 横向镜头光条：亮处（氛围的画面加上 bloom）降到四分之一分辨率，横向越扩越宽地模糊三次，结果留在 texture 上
* （镜头 pass 叠，强度、色调在 MachiGlowUniforms 里）。
*/
var MachiStreakPass = class extends Pass {
	constructor(scene, glow) {
		super();
		this.scene = scene;
		this.targets = [halfFloatTarget(), halfFloatTarget()];
		this.quad = new FullScreenQuad();
		this.width = 1;
		this.needsSwap = false;
		this.bright = fullscreenMaterial({
			uniforms: {
				...glow,
				tDiffuse: { value: null },
				uTexel: { value: new Vector2() },
				uThreshold: { value: 1.1 }
			},
			fragmentShader: BRIGHT_FRAGMENT
		});
		this.blur = fullscreenMaterial({
			uniforms: {
				tDiffuse: { value: null },
				uStep: { value: new Vector2() }
			},
			fragmentShader: STREAK_BLUR_FRAGMENT
		});
		this.texture = this.targets[1].texture;
	}
	setSize(width, height) {
		this.width = Math.max(1, Math.round(width / 4));
		const h = Math.max(1, Math.round(height / 4));
		this.targets.forEach((target) => target.setSize(this.width, h));
		this.bright.uniforms.uTexel.value.set(1 / Math.max(1, width), 1 / Math.max(1, height));
	}
	render(renderer) {
		const [a, b] = this.targets;
		this.bright.uniforms.tDiffuse.value = this.scene.lit.texture;
		this.quad.material = this.bright;
		renderer.setRenderTarget(a);
		this.quad.render(renderer);
		let source = a;
		let target = b;
		[
			1,
			4,
			14
		].forEach((spread) => {
			this.blur.uniforms.tDiffuse.value = source.texture;
			this.blur.uniforms.uStep.value.set(spread / this.width, 0);
			this.quad.material = this.blur;
			renderer.setRenderTarget(target);
			this.quad.render(renderer);
			[source, target] = [target, source];
		});
	}
	dispose() {
		this.targets.forEach((target) => target.dispose());
		this.bright.dispose();
		this.blur.dispose();
		this.quad.dispose();
	}
};
//#endregion
//#region src/components/visualizer/machi/engine/fx/bloomPass.ts
/** UnrealBloomPass 一半分辨率时各级的模糊核半径。 */
var KERNEL_SIZES = [
	6,
	10,
	14,
	18,
	22
];
var BLUR_X = new Vector2(1, 0);
var BLUR_Y = new Vector2(0, 1);
/** 高斯权重（和 UnrealBloomPass 的算法一样：sigma 是半径的三分之一）。 */
var gaussian = (kernelRadius) => {
	const sigma = kernelRadius / 3;
	return Array.from({ length: kernelRadius }, (_, i) => .39894 * Math.exp(-.5 * i * i / (sigma * sigma)) / sigma);
};
/** 模糊的取样：paired 时第 i、i+1 个点合成一次，取在两点之间按权重分的位置上（纯函数，单测用）。 */
var blurTaps = (kernelRadius, paired) => {
	const w = gaussian(kernelRadius);
	const offsets = [];
	const weights = [];
	for (let i = 1; i < kernelRadius; i += paired ? 2 : 1) {
		const a = w[i];
		const b = paired && i + 1 < kernelRadius ? w[i + 1] : 0;
		offsets.push(i + b / (a + b));
		weights.push(a + b);
	}
	return {
		center: w[0],
		offsets,
		weights
	};
};
var BLUR_FRAGMENT = (taps) => `
uniform sampler2D colorTexture;
uniform vec2 invSize;
uniform vec2 direction;
uniform float uCenter;
uniform float uOffsets[${taps}];
uniform float uWeights[${taps}];
varying vec2 vUv;
void main() {
    vec3 sum = texture2D(colorTexture, vUv).rgb * uCenter;
    for (int i = 0; i < ${taps}; i++) {
        vec2 offset = direction * invSize * uOffsets[i];
        sum += (texture2D(colorTexture, vUv + offset).rgb + texture2D(colorTexture, vUv - offset).rgb) * uWeights[i];
    }
    gl_FragColor = vec4(sum, 1.0);
}
`;
var blurMaterial = (kernelRadius, paired) => {
	const { center, offsets, weights } = blurTaps(kernelRadius, paired);
	return fullscreenMaterial({
		uniforms: {
			colorTexture: { value: null },
			invSize: { value: new Vector2() },
			direction: { value: new Vector2() },
			uCenter: { value: center },
			uOffsets: { value: offsets },
			uWeights: { value: weights }
		},
		fragmentShader: BLUR_FRAGMENT(offsets.length)
	});
};
/**
* 提亮：亮度过门槛的留下，其余为黑（和 UnrealBloomPass 的 LuminosityHighPass 一样）。MACHI_SPREAD 时取四个点
* （各是一块 2×2 的平均）各自过门槛再平均。
*/
var HIGH_PASS_FRAGMENT = `
#include <common>
uniform sampler2D tDiffuse;
uniform float luminosityThreshold;
uniform float smoothWidth;
uniform vec2 uSpread;
varying vec2 vUv;
vec3 bright(vec2 uv) {
    vec3 texel = texture2D(tDiffuse, uv).rgb;
    return texel * smoothstep(luminosityThreshold, luminosityThreshold + smoothWidth, luminance(texel));
}
void main() {
#ifdef MACHI_SPREAD
    vec3 c = (bright(vUv - uSpread) + bright(vUv + vec2(uSpread.x, -uSpread.y))
        + bright(vUv + vec2(-uSpread.x, uSpread.y)) + bright(vUv + uSpread)) * 0.25;
#else
    vec3 c = bright(vUv);
#endif
    gl_FragColor = vec4(c, 1.0);
}
`;
var MachiBloomPass = class extends UnrealBloomPass {
	/** scale：整条链从画面的 1/scale 分辨率起（2 是 UnrealBloomPass 原来的一半分辨率）。 */
	constructor(scene, scale, strength, radius, threshold) {
		super(new Vector2(2, 2), strength, radius, threshold);
		this.scene = scene;
		this.scale = scale;
		this.quad = new FullScreenQuad();
		this.oldClearColor = new Color();
		this.separableBlurMaterials.forEach((material) => material.dispose());
		this.separableBlurMaterials = [];
		const kernels = KERNEL_SIZES.slice(0, this.nMips).map((size) => Math.max(2, Math.round(size * 2 / scale)));
		this.blurX = kernels.map((size, i) => blurMaterial(size, i === 0));
		this.blurY = kernels.map((size) => blurMaterial(size, true));
		this.highPass = fullscreenMaterial({
			uniforms: {
				tDiffuse: { value: null },
				luminosityThreshold: { value: threshold },
				smoothWidth: { value: .01 },
				uSpread: { value: new Vector2() }
			},
			fragmentShader: HIGH_PASS_FRAGMENT,
			defines: scale > 2 ? { MACHI_SPREAD: "" } : {}
		});
		this.materialHighPassFilter.dispose();
		this.materialHighPassFilter = this.highPass;
	}
	/** 合成好的 bloom（1/scale 分辨率，已乘强度）。 */
	get texture() {
		return this.renderTargetsHorizontal[0].texture;
	}
	setSize(width, height) {
		let x = Math.max(1, Math.round(width / this.scale));
		let y = Math.max(1, Math.round(height / this.scale));
		this.renderTargetBright.setSize(x, y);
		this.highPass.uniforms.uSpread.value.set(this.scale / 4 / Math.max(1, width), this.scale / 4 / Math.max(1, height));
		for (let i = 0; i < this.nMips; i += 1) {
			this.renderTargetsHorizontal[i].setSize(x, y);
			this.renderTargetsVertical[i].setSize(x, y);
			this.blurX[i].uniforms.invSize.value.set(1 / x, 1 / y);
			this.blurY[i].uniforms.invSize.value.set(1 / x, 1 / y);
			x = Math.max(1, Math.round(x / 2));
			y = Math.max(1, Math.round(y / 2));
		}
	}
	/** UnrealBloomPass.render 去掉最后那道叠回读缓冲（也不支持直接上屏：町景的 bloom 后面总有镜头 pass）。 */
	render(renderer) {
		renderer.getClearColor(this.oldClearColor);
		const oldClearAlpha = renderer.getClearAlpha();
		const oldAutoClear = renderer.autoClear;
		renderer.autoClear = false;
		renderer.setClearColor(this.clearColor, 0);
		const draw = (material, target) => {
			this.quad.material = material;
			renderer.setRenderTarget(target);
			renderer.clear();
			this.quad.render(renderer);
		};
		this.highPass.uniforms.tDiffuse.value = this.scene.lit.texture;
		this.highPass.uniforms.luminosityThreshold.value = this.threshold;
		draw(this.highPass, this.renderTargetBright);
		let input = this.renderTargetBright;
		for (let i = 0; i < this.nMips; i += 1) {
			const blurX = this.blurX[i];
			const blurY = this.blurY[i];
			blurX.uniforms.colorTexture.value = input.texture;
			blurX.uniforms.direction.value = BLUR_X;
			draw(blurX, this.renderTargetsHorizontal[i]);
			blurY.uniforms.colorTexture.value = this.renderTargetsHorizontal[i].texture;
			blurY.uniforms.direction.value = BLUR_Y;
			draw(blurY, this.renderTargetsVertical[i]);
			input = this.renderTargetsVertical[i];
		}
		const composite = this.compositeMaterial.uniforms;
		composite.bloomStrength.value = this.strength;
		composite.bloomRadius.value = this.radius;
		composite.bloomTintColors.value = this.bloomTintColors;
		draw(this.compositeMaterial, this.renderTargetsHorizontal[0]);
		renderer.setClearColor(this.oldClearColor, oldClearAlpha);
		renderer.autoClear = oldAutoClear;
	}
	dispose() {
		super.dispose();
		this.highPass.dispose();
		[...this.blurX, ...this.blurY].forEach((material) => material.dispose());
		this.quad.dispose();
	}
};
//#endregion
//#region src/components/visualizer/machi/engine/fx/lensPass.ts
/**
* 散景那一层里最大的离焦圆不超过这么多像素（超过就再降一层分辨率）：圆越小取样越少，默认的 f/8 在 1080p 上
* 留在一半分辨率，1440p 以上就降到四分之一，开销不比原来的高斯离焦层高多少。
*/
var LEVEL_MAX_COC = 8;
/** 离焦层最多降到全分辨率的 1/2、1/4……1/32（强度 2、f/1.4 在 4K 屏上也排得下）。 */
var LEVELS = 5;
/** 圆盘取样最多几个点（GLSL 的循环上限）。 */
var MAX_TAPS = 48;
/** 离焦圆的半径，景深的几道 pass 共用（uniform 也共用一份）。 */
var COC_GLSL = `
uniform float uDepthRange;
uniform float uFocus;
uniform float uFocusBand;
uniform float uFocusFalloff;
uniform float uCocRadius;
uniform float uTiltRadius;
// 离焦圆的半径（全分辨率像素）：对焦面之前为负、之后为正；移轴按画面上下另算，当成后景。
float machiCoc(float depth01, vec2 uv) {
    float offset = depth01 * uDepthRange - uFocus;
    float coc = smoothstep(uFocusBand, uFocusBand + uFocusFalloff, abs(offset)) * uCocRadius * (offset < 0.0 ? -1.0 : 1.0);
    float tilt = smoothstep(0.2, 0.55, abs(uv.y - 0.5)) * uTiltRadius;
    return abs(coc) >= tilt ? coc : tilt;
}
`;
/**
* 全分辨率 → 一半：2×2 平均颜色，CoC 取四个里离焦最多的那个（带正负号），存在 alpha 里。
* 透明模式（MACHI_CUTOUT）：天空是透明的黑，不进颜色的平均，CoC 记 0（当清楚的）——后景收样不会把它收进楼的边缘，压出一圈暗边。
*/
var PREFILTER_FRAGMENT = `
uniform sampler2D tDiffuse;
uniform sampler2D tDepth;
uniform vec2 uSourceTexel;
varying vec2 vUv;
${COC_GLSL}
${GLOW_GLSL}
float widest(float a, float b) { return abs(a) >= abs(b) ? a : b; }
void main() {
    vec2 o = uSourceTexel * 0.5;
    vec2 p0 = vUv + vec2(-o.x, -o.y);
    vec2 p1 = vUv + vec2(o.x, -o.y);
    vec2 p2 = vUv + vec2(-o.x, o.y);
    vec2 p3 = vUv + vec2(o.x, o.y);
#ifdef MACHI_CUTOUT
    float d0 = texture2D(tDepth, p0).x;
    float d1 = texture2D(tDepth, p1).x;
    float d2 = texture2D(tDepth, p2).x;
    float d3 = texture2D(tDepth, p3).x;
    float h0 = step(d0, 0.9999);
    float h1 = step(d1, 0.9999);
    float h2 = step(d2, 0.9999);
    float h3 = step(d3, 0.9999);
    float hits = h0 + h1 + h2 + h3;
    vec3 color = hits > 0.0
        ? (machiGlowed(p0) * h0 + machiGlowed(p1) * h1 + machiGlowed(p2) * h2 + machiGlowed(p3) * h3) / hits
        : (machiGlowed(p0) + machiGlowed(p1) + machiGlowed(p2) + machiGlowed(p3)) * 0.25;
    float coc = widest(
        widest(machiCoc(d0, p0) * h0, machiCoc(d1, p1) * h1),
        widest(machiCoc(d2, p2) * h2, machiCoc(d3, p3) * h3)
    );
#else
    vec3 color = (machiGlowed(p0) + machiGlowed(p1) + machiGlowed(p2) + machiGlowed(p3)) * 0.25;
    float coc = widest(
        widest(machiCoc(texture2D(tDepth, p0).x, p0), machiCoc(texture2D(tDepth, p1).x, p1)),
        widest(machiCoc(texture2D(tDepth, p2).x, p2), machiCoc(texture2D(tDepth, p3).x, p3))
    );
#endif
    gl_FragColor = vec4(color, coc);
}
`;
/** 再降一层：同样 2×2 平均颜色、CoC 取离焦最多的那个。 */
var DOWNSAMPLE_FRAGMENT = `
uniform sampler2D tSource;
uniform vec2 uSourceTexel;
varying vec2 vUv;
float widest(float a, float b) { return abs(a) >= abs(b) ? a : b; }
void main() {
    vec2 o = uSourceTexel * 0.5;
    vec4 s0 = texture2D(tSource, vUv + vec2(-o.x, -o.y));
    vec4 s1 = texture2D(tSource, vUv + vec2(o.x, -o.y));
    vec4 s2 = texture2D(tSource, vUv + vec2(-o.x, o.y));
    vec4 s3 = texture2D(tSource, vUv + vec2(o.x, o.y));
    gl_FragColor = vec4((s0.rgb + s1.rgb + s2.rgb + s3.rgb) * 0.25, widest(widest(s0.a, s1.a), widest(s2.a, s3.a)));
}
`;
/**
* 圆盘取样：uMaxCoc 是这一层里最大的离焦圆（像素），uLevelScale 是这一层一个像素合多少全分辨率像素（alpha 里的 CoC
* 按全分辨率像素存）。输出散景的颜色，alpha 是前景盖住这里的比例。
*/
var GATHER_FRAGMENT = `
uniform sampler2D tSource;
uniform vec2 uTexel;
uniform float uMaxCoc;
uniform float uLevelScale;
uniform float uTaps;
varying vec2 vUv;
// 每个取样点比上一个多转一个黄金角：方向用转一个黄金角的矩阵一路乘下去，不用每个点算一次 cos、sin。
const mat2 GOLDEN_TURN = mat2(-0.73736888, 0.67549029, -0.67549029, -0.73736888);
const float MARGIN = 1.2;
void main() {
    vec4 center = texture2D(tSource, vUv);
    float centerCoc = center.a / uLevelScale;
    vec4 far = vec4(0.0);
    vec4 near = vec4(0.0);
    vec2 direction = vec2(1.0, 0.0);
    for (int i = 0; i < ${MAX_TAPS}; i++) {
        if (float(i) >= uTaps) break;
        float radius = sqrt((float(i) + 0.5) / uTaps) * uMaxCoc;
        vec4 tap = texture2D(tSource, vUv + direction * radius * uTexel);
        direction = GOLDEN_TURN * direction;
        float tapCoc = tap.a / uLevelScale;
        // 后景：取样点的圆与中心的圆里小的那个盖得到这里才收（清楚的前景不被身后的虚景糊上）。
        float farCoc = max(min(centerCoc, tapCoc), 0.0);
        float farWeight = clamp((farCoc - radius + MARGIN) / MARGIN, 0.0, 1.0);
        // 前景：自己的圆盖得到这里就收；清楚的点不算前景。
        float nearWeight = clamp((-tapCoc - radius + MARGIN) / MARGIN, 0.0, 1.0) * step(1.0, -tapCoc);
        far += vec4(tap.rgb, 1.0) * farWeight;
        near += vec4(tap.rgb, 1.0) * nearWeight;
    }
    vec3 farColor = far.a > 0.0 ? far.rgb / far.a : center.rgb;
    vec3 nearColor = near.a > 0.0 ? near.rgb / near.a : center.rgb;
    // 前景盖住的比例：圆盘约三分之一的样是前景时就算全盖住。
    float nearAlpha = clamp(near.a * 3.14159 / uTaps, 0.0, 1.0);
    gl_FragColor = vec4(mix(farColor, nearColor, nearAlpha), nearAlpha);
}
`;
/** 抹掉取样的颗粒：四个对角的双线性取样（合起来是 3×3 的帐篷）。 */
var TENT_FRAGMENT = `
uniform sampler2D tSource;
uniform vec2 uTexel;
varying vec2 vUv;
void main() {
    vec2 o = uTexel * 0.5;
    gl_FragColor = (texture2D(tSource, vUv + vec2(-o.x, -o.y)) + texture2D(tSource, vUv + vec2(o.x, -o.y))
        + texture2D(tSource, vUv + vec2(-o.x, o.y)) + texture2D(tSource, vUv + vec2(o.x, o.y))) * 0.25;
}
`;
var LENS_FRAGMENT = `
uniform sampler2D tDiffuse;
uniform sampler2D tBokeh;
uniform sampler2D tDepth;
uniform sampler2D tCoverage;
uniform float uDofMix;
uniform vec2 uBlend;
uniform float uAberration;
uniform float uVignette;
uniform float uGrain;
uniform float uFade;
uniform float uStars;
uniform float uTime;
uniform float uAspect;
varying vec2 vUv;
${COC_GLSL}
${GLOW_GLSL}
#include <tonemapping_pars_fragment>
float gHash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
void main() {
    vec2 centered = vUv - 0.5;
    float edge = dot(centered, centered);
    // 边缘色差：红蓝沿径向错开，中间不动。
    vec2 shift = centered * edge * uAberration;
    vec3 sharp = vec3(
        machiGlowed(vUv + shift).r,
        machiGlowed(vUv).g,
        machiGlowed(vUv - shift).b
    );
    // 景深：这个像素自己离焦够多（超过散景那一层一两个像素）就用散景；虚掉的前景盖到这里也用散景。
    vec4 bokeh = texture2D(tBokeh, vUv);
    float depth01 = texture2D(tDepth, vUv).x;
    float own = smoothstep(uBlend.x, uBlend.y, abs(machiCoc(depth01, vUv)));
    float amount = (own + bokeh.a - own * bokeh.a) * uDofMix;
    vec3 color = mix(sharp, bokeh.rgb, clamp(amount, 0.0, 1.0));
#ifndef MACHI_CUTOUT
    // 晴夜的星星：天空像素上格子里稀疏的亮点，各自慢慢闪。
    if (uStars > 0.001 && depth01 > 0.9999) {
        vec2 sp = vec2(vUv.x * uAspect, vUv.y) * 140.0;
        vec2 cell = floor(sp);
        float starSeed = gHash(cell);
        vec2 starAt = vec2(gHash(cell + 3.7), gHash(cell + 9.1)) * 0.6 + 0.2;
        float star = step(0.984, starSeed) * smoothstep(0.24, 0.0, length(fract(sp) - starAt))
            * (0.55 + 0.45 * sin(uTime * (0.8 + starSeed * 3.0) + starSeed * 60.0));
        color += vec3(0.85, 0.9, 1.0) * star * uStars * 1.3 * smoothstep(0.1, 0.55, vUv.y);
    }
#endif
    // 暗角。
    vec2 v = centered * vec2(uAspect, 1.0);
    float vignette = smoothstep(1.15, 0.35, length(v) * 1.15);
    color *= mix(1.0, vignette, uVignette);
    // 颗粒：跟亮度走，暗部更细。
    float grain = gHash(vUv * vec2(1733.0, 977.0) + fract(uTime * 7.31)) - 0.5;
    color += grain * uGrain * (0.25 + dot(color, vec3(0.3333)));
#ifdef MACHI_CUTOUT
    float alpha = depth01 > 0.9999 ? 0.0 : clamp(texture2D(tCoverage, vUv).a, 0.0, 1.0);
    gl_FragColor = vec4(max(color, 0.0), alpha) * uFade;
#else
    gl_FragColor = vec4(max(color, 0.0) * uFade, 1.0);
#endif
    // 色调映射与 sRGB 编码（和 three 的 OutputPass 一样，defines 由 MachiPost 按渲染器的设置给）。
#ifdef NEUTRAL_TONE_MAPPING
    gl_FragColor.rgb = NeutralToneMapping(gl_FragColor.rgb);
#endif
#ifdef SRGB_TRANSFER
    gl_FragColor = sRGBTransferOETF(gl_FragColor);
#endif
}
`;
/** 散景那一层用第几层（0 是一半分辨率）、最大的圆在那一层多少像素、取多少个样（纯函数，单测用）。 */
var resolveMachiBokehLevel = (maxCocPx) => {
	let level = 0;
	let levelCoc = maxCocPx / 2;
	while (levelCoc > LEVEL_MAX_COC && level < 4) {
		level += 1;
		levelCoc /= 2;
	}
	const taps = Math.min(MAX_TAPS, Math.max(12, Math.ceil(Math.PI * levelCoc * levelCoc / 4)));
	return {
		level,
		levelCoc,
		taps,
		scale: 2 ** (level + 1)
	};
};
/** 镜头：叠上 bloom 与光条，散景景深（降分辨率的圆盘取样，按深度与清楚的原图混合），再加色差、暗角、颗粒，最后色调映射。 */
var MachiLensPass = class extends Pass {
	/** glow：bloom 与光条的取样（和光条 pass 共用）；cutout：透明模式，这一道写出画面的 alpha（天空透明）。 */
	constructor(scene, glow, output, cutout = false) {
		super();
		this.scene = scene;
		this.chain = Array.from({ length: LEVELS }, halfFloatTarget);
		this.work = [halfFloatTarget(), halfFloatTarget()];
		this.quad = new FullScreenQuad();
		this.fullSize = new Vector2(1, 1);
		this.dofEnabled = true;
		this.dofActive = true;
		this.bokeh = resolveMachiBokehLevel(0);
		const coc = {
			uDepthRange: { value: 100 },
			uFocus: { value: 60 },
			uFocusBand: { value: 3 },
			uFocusFalloff: { value: 7 },
			uCocRadius: { value: 0 },
			uTiltRadius: { value: 0 }
		};
		this.prefilter = fullscreenMaterial({
			uniforms: {
				...coc,
				...glow,
				tDiffuse: { value: null },
				tDepth: { value: null },
				uSourceTexel: { value: new Vector2() }
			},
			fragmentShader: PREFILTER_FRAGMENT,
			defines: cutout ? { MACHI_CUTOUT: "" } : {}
		});
		this.downsample = fullscreenMaterial({
			uniforms: {
				tSource: { value: null },
				uSourceTexel: { value: new Vector2() }
			},
			fragmentShader: DOWNSAMPLE_FRAGMENT
		});
		this.gather = fullscreenMaterial({
			uniforms: {
				tSource: { value: null },
				uTexel: { value: new Vector2() },
				uMaxCoc: { value: 1 },
				uLevelScale: { value: 2 },
				uTaps: { value: 12 }
			},
			fragmentShader: GATHER_FRAGMENT
		});
		this.tent = fullscreenMaterial({
			uniforms: {
				tSource: { value: null },
				uTexel: { value: new Vector2() }
			},
			fragmentShader: TENT_FRAGMENT
		});
		this.material = fullscreenMaterial({
			uniforms: {
				...coc,
				...glow,
				tDiffuse: { value: null },
				tBokeh: { value: null },
				tDepth: { value: null },
				tCoverage: { value: null },
				uDofMix: { value: 0 },
				uBlend: { value: new Vector2(1, 3) },
				uAberration: { value: .012 },
				uVignette: { value: .55 },
				uGrain: { value: .035 },
				uStars: { value: 0 },
				uFade: { value: 1 },
				uTime: { value: 0 },
				uAspect: { value: 16 / 9 }
			},
			fragmentShader: LENS_FRAGMENT,
			defines: {
				...cutout ? { MACHI_CUTOUT: "" } : {},
				...output.neutralToneMapping ? { NEUTRAL_TONE_MAPPING: "" } : {},
				...output.srgb ? { SRGB_TRANSFER: "" } : {}
			},
			toneMapped: false
		});
	}
	setSize(width, height) {
		this.fullSize.set(Math.max(1, width), Math.max(1, height));
		this.chain.forEach((target, index) => {
			const divisor = 2 ** (index + 1);
			target.setSize(Math.max(1, Math.round(width / divisor)), Math.max(1, Math.round(height / divisor)));
		});
		this.material.uniforms.uAspect.value = width / Math.max(1, height);
	}
	configure(settings, depthRange, time) {
		const uniforms = this.material.uniforms;
		const height = this.fullSize.y;
		const cocPx = Math.max(0, settings.coc) * height;
		const tiltPx = Math.max(0, settings.tilt) * height;
		this.dofActive = this.dofEnabled && (cocPx > .5 || tiltPx > .5);
		this.bokeh = resolveMachiBokehLevel(Math.max(cocPx, tiltPx));
		uniforms.uDepthRange.value = depthRange;
		uniforms.uFocus.value = settings.focus;
		uniforms.uFocusBand.value = settings.focusBand;
		uniforms.uFocusFalloff.value = settings.focusFalloff;
		uniforms.uCocRadius.value = this.dofActive ? cocPx : 0;
		uniforms.uTiltRadius.value = this.dofActive ? tiltPx : 0;
		uniforms.uDofMix.value = this.dofActive ? 1 : 0;
		uniforms.uBlend.value.set(.5 * this.bokeh.scale, 1.5 * this.bokeh.scale);
		uniforms.uAberration.value = settings.aberration;
		uniforms.uVignette.value = settings.vignette;
		uniforms.uGrain.value = settings.grain;
		uniforms.uStars.value = settings.stars ?? 0;
		uniforms.uFade.value = settings.fade ?? 1;
		uniforms.uTime.value = time;
	}
	draw(renderer, material, target) {
		this.quad.material = material;
		renderer.setRenderTarget(target);
		this.quad.render(renderer);
	}
	/** 读氛围画好的 scene.lit，画进合成器的写缓冲（8 位，已是显示用的颜色）或直接上屏。 */
	render(renderer, writeBuffer) {
		const uniforms = this.material.uniforms;
		const depth = this.scene.target.depthTexture;
		const lit = this.scene.lit.texture;
		uniforms.tBokeh.value = lit;
		if (this.dofActive) {
			const { level, levelCoc, taps, scale } = this.bokeh;
			const [first] = this.chain;
			this.prefilter.uniforms.tDiffuse.value = lit;
			this.prefilter.uniforms.tDepth.value = depth;
			this.prefilter.uniforms.uSourceTexel.value.set(1 / this.fullSize.x, 1 / this.fullSize.y);
			this.draw(renderer, this.prefilter, first);
			for (let index = 1; index <= level; index += 1) {
				const source = this.chain[index - 1];
				this.downsample.uniforms.tSource.value = source.texture;
				this.downsample.uniforms.uSourceTexel.value.set(1 / source.width, 1 / source.height);
				this.draw(renderer, this.downsample, this.chain[index]);
			}
			const source = this.chain[level];
			const [gathered, smoothed] = this.work;
			gathered.setSize(source.width, source.height);
			smoothed.setSize(source.width, source.height);
			const gather = this.gather.uniforms;
			gather.tSource.value = source.texture;
			gather.uTexel.value.set(1 / source.width, 1 / source.height);
			gather.uMaxCoc.value = levelCoc;
			gather.uLevelScale.value = scale;
			gather.uTaps.value = taps;
			this.draw(renderer, this.gather, gathered);
			this.tent.uniforms.tSource.value = gathered.texture;
			this.tent.uniforms.uTexel.value.set(1 / source.width, 1 / source.height);
			this.draw(renderer, this.tent, smoothed);
			uniforms.tBokeh.value = smoothed.texture;
		}
		uniforms.tDiffuse.value = lit;
		uniforms.tDepth.value = depth;
		uniforms.tCoverage.value = this.scene.target.texture;
		this.draw(renderer, this.material, this.renderToScreen ? null : writeBuffer);
	}
	dispose() {
		this.chain.forEach((target) => target.dispose());
		this.work.forEach((target) => target.dispose());
		this.prefilter.dispose();
		this.downsample.dispose();
		this.gather.dispose();
		this.tent.dispose();
		this.material.dispose();
		this.quad.dispose();
	}
};
//#endregion
//#region src/components/visualizer/machi/engine/fx/post.ts
/** bloom 那条链从画面的几分之一分辨率起（bloomPass.ts）：四分之一，模糊核跟着减半，光晕在屏幕上一样大。 */
var BLOOM_SCALE = 4;
/** 一道 pass 自己持有的材质（字段里的材质和材质数组；bloom 的几道模糊在一个数组里）。 */
var passMaterials = (pass) => {
	const materials = /* @__PURE__ */ new Set();
	Object.values(pass).forEach((value) => {
		if (value instanceof Material) materials.add(value);
		else if (Array.isArray(value)) value.forEach((item) => {
			if (item instanceof Material) materials.add(item);
		});
	});
	return materials;
};
/** 场景画进的 HDR 目标（带深度贴图，MSAA 采样数按画质）。 */
var createSceneTarget = (width, height, samples) => {
	const depthTexture = new DepthTexture(width, height);
	depthTexture.type = UnsignedIntType;
	const target = new WebGLRenderTarget(width, height, {
		type: HalfFloatType,
		samples,
		depthTexture
	});
	target.texture.name = "machi:scene";
	return target;
};
var MachiPost = class {
	constructor(renderer, sceneGraph, camera, quality, cutout = false) {
		this.renderer = renderer;
		this.sceneGraph = sceneGraph;
		this.camera = camera;
		this.glow = createGlowUniforms();
		this.black = new DataTexture(new Uint8Array([
			0,
			0,
			0,
			255
		]), 1, 1);
		this.bufferSize = new Vector2();
		this.bloomAllowed = true;
		this.streaksAllowed = true;
		this.bloomStrength = .5;
		this.streakStrength = .55;
		const size = renderer.getDrawingBufferSize(new Vector2());
		const lit = halfFloatTarget();
		lit.texture.name = "machi:lit";
		lit.setSize(size.x, size.y);
		this.scene = {
			target: createSceneTarget(size.x, size.y, quality.samples),
			lit
		};
		this.composer = new EffectComposer(renderer, new WebGLRenderTarget(size.x, size.y, {
			type: UnsignedByteType,
			depthBuffer: false
		}));
		this.black.needsUpdate = true;
		this.atmosphere = new MachiAtmospherePass(this.scene, cutout);
		this.composer.addPass(this.atmosphere);
		this.bloom = new MachiBloomPass(this.scene, BLOOM_SCALE, .5, .62, .86);
		this.composer.addPass(this.bloom);
		this.streaks = new MachiStreakPass(this.scene, this.glow);
		this.composer.addPass(this.streaks);
		this.lens = new MachiLensPass(this.scene, this.glow, {
			neutralToneMapping: renderer.toneMapping === 7,
			srgb: ColorManagement.getTransfer(renderer.outputColorSpace) === SRGBTransfer
		}, cutout);
		this.composer.addPass(this.lens);
		this.fxaa = new FXAAPass();
		this.composer.addPass(this.fxaa);
		this.smaa = new SMAAPass();
		const smaaTargets = this.smaa;
		[smaaTargets._edgesRT, smaaTargets._weightsRT].forEach((target) => {
			if (target) target.texture.type = UnsignedByteType;
		});
		this.composer.addPass(this.smaa);
		this.setQuality(quality);
	}
	/** 场景画进的那张 HDR 目标（预编主场景的着色器时按它编）。 */
	get sceneTarget() {
		return this.scene.target;
	}
	/**
	* 跟着画布改尺寸（在 renderer.setSize 之后调）。所有缓冲区都用画布的整数像素尺寸：画布是 floor(宽 × 像素比)，
	* 合成器自己乘像素比会得到带小数的尺寸（墨线的取样步长按它算），场景目标原来又是四舍五入，像素比让尺寸带小数时
	* （Windows 125% 缩放、画质 75%）三者差出一列，按最近邻取深度的墨线在画面中段多跳一个纹素，画出一整条竖线。
	*/
	setSize() {
		const { x: width, y: height } = this.renderer.getDrawingBufferSize(this.bufferSize);
		this.composer.setPixelRatio(1);
		this.composer.setSize(width, height);
		this.scene.target.setSize(width, height);
		this.scene.lit.setSize(width, height);
	}
	/** 换画质：MSAA 采样数变了就换一张场景目标（氛围、镜头 pass 读的是同一个 MachiSceneTarget，自动跟上）。 */
	setQuality(quality) {
		const current = this.scene.target;
		if (current.samples !== quality.samples) {
			this.scene.target = createSceneTarget(current.width, current.height, quality.samples);
			current.depthTexture?.dispose();
			current.dispose();
		}
		this.atmosphere.material.uniforms.uInkScale.value = quality.inkScale;
		this.bloomAllowed = quality.bloom;
		this.streaksAllowed = quality.streaks;
		this.lens.dofEnabled = quality.dof;
		this.fxaa.enabled = quality.postAA === "fxaa";
		this.smaa.enabled = quality.postAA === "smaa";
		this.applyGlow();
	}
	/**
	* 预编后处理的着色器（programWarmup.ts）：每道 pass 的材质按它画进的目标编，中间的都画进合成器的 HDR 缓冲，
	* 最后一道开着的（SMAA、FXAA 或镜头）上屏。bloom、光条也编：它们随夜色开关，开的那一刻不该卡。没选的抗锯齿不编。
	*/
	compile() {
		const passes = this.composer.passes.filter((pass) => pass !== this.fxaa && pass !== this.smaa || pass.enabled);
		const last = passes[passes.length - 1];
		const geometry = new BufferGeometry();
		geometry.setAttribute("position", new Float32BufferAttribute([
			-1,
			3,
			0,
			-1,
			-1,
			0,
			3,
			-1,
			0
		], 3));
		geometry.setAttribute("uv", new Float32BufferAttribute([
			0,
			2,
			0,
			0,
			2,
			0
		], 2));
		const quad = new Mesh(geometry);
		const camera = new OrthographicCamera(-1, 1, 1, -1, 0, 1);
		const empty = new Scene();
		passes.forEach((pass) => {
			passMaterials(pass).forEach((material) => {
				quad.material = material;
				compileInto(this.renderer, this.composer.renderTarget1, quad, camera, empty);
				if (pass === last) compileInto(this.renderer, null, quad, camera, empty);
			});
		});
		quad.geometry.dispose();
	}
	/** 光晕的强度随环境走：夜里 bloom 与横向光条明显，白天几乎没有（为 0 时整道 pass 跳过）。 */
	setGlow(bloom, streaks) {
		if (bloom === this.bloomStrength && streaks === this.streakStrength) return;
		this.bloomStrength = bloom;
		this.streakStrength = streaks;
		this.applyGlow();
	}
	applyGlow() {
		this.bloom.strength = this.bloomStrength;
		this.bloom.enabled = this.bloomAllowed && this.bloomStrength > .005;
		this.streaks.enabled = this.streaksAllowed && this.streakStrength > .005;
		this.glow.tBloom.value = this.bloom.enabled ? this.bloom.texture : this.black;
		this.glow.tStreak.value = this.streaks.enabled ? this.streaks.texture : this.black;
		this.glow.uStreakStrength.value = this.streakStrength;
	}
	/**
	* 画一帧。墨线门槛跟着每个像素代表的世界尺寸走，缩放后线不变粗也不消失；centerDistance 是镜头到画面中心（目标点）
	* 的距离，雾的远近按它；lens.focus 是对焦深度（离镜头的距离）。
	*/
	render(pixelWorldSize, centerDistance, atmosphere, lens) {
		const camera = this.camera;
		const range = camera.far - camera.near;
		const uniforms = this.atmosphere.material.uniforms;
		uniforms.uDepthRange.value = range;
		uniforms.uThreshold.value = Math.max(.004, pixelWorldSize * uniforms.uInkScale.value * .7);
		uniforms.uProjInv.value.copy(camera.projectionMatrixInverse);
		uniforms.uCamWorld.value.copy(camera.matrixWorld);
		uniforms.uTime.value = atmosphere.time;
		uniforms.uMistColor.value.copy(atmosphere.mistColor);
		uniforms.uMistAmount.value = atmosphere.mistAmount;
		uniforms.uCloudColor.value.copy(atmosphere.cloudColor);
		uniforms.uCloudAmount.value = atmosphere.cloudAmount;
		uniforms.uHaze.value = atmosphere.haze;
		uniforms.uHazeRange.value.set(centerDistance - camera.near - 8, centerDistance - camera.near + 14);
		uniforms.uLightning.value = atmosphere.lightning;
		uniforms.uGlowA.value.copy(atmosphere.glowA);
		uniforms.uGlowColorA.value.copy(atmosphere.glowColorA);
		uniforms.uGlowB.value.copy(atmosphere.glowB);
		uniforms.uGlowColorB.value.copy(atmosphere.glowColorB);
		uniforms.uWind.value.copy(atmosphere.wind);
		this.lens.configure({
			...lens,
			focus: lens.focus - camera.near,
			stars: atmosphere.stars
		}, range, atmosphere.time);
		this.renderer.setRenderTarget(this.scene.target);
		this.renderer.clear();
		this.renderer.render(this.sceneGraph, camera);
		this.composer.render();
	}
	dispose() {
		this.atmosphere.dispose();
		this.bloom.dispose();
		this.streaks.dispose();
		this.lens.dispose();
		this.black.dispose();
		this.fxaa.dispose();
		this.smaa.dispose();
		this.composer.dispose();
		this.scene.target.depthTexture?.dispose();
		this.scene.target.dispose();
		this.scene.lit.dispose();
	}
};
//#endregion
//#region src/components/visualizer/machi/engine/lens.ts
/** f/8、强度 1 时离焦最多处的离焦圆半径（画面高度的比例）：原来的微缩感。 */
var MACHI_BASE_COC = .012;
/**
* 清晰的那一层（米，半宽与过渡）按清晰范围放宽、随拉近变浅；光圈每大一档（f 值除以 √2），清晰的那一层薄到 1/√2、
* 离焦圆大到 √2 倍。从清晰到最虚的过渡只按光圈的平方根收窄：离开清晰的那一层越远越虚，一路渐渐虚上去（跟着光圈一起
* 缩的话，大光圈下离开一两米就虚到头，画面两边一团糊，对焦面斜着切过墙面、牌子的地方还会出一道生硬的分界；完全不缩
* 的话，纵深浅的便利店到 f/1.4 也几乎不虚）。
* 移轴的离焦圆只跟强度走，不随光圈变。
*/
var resolveMachiLens = (tuning, zoom) => {
	const open = 8 / tuning.aperture;
	const depth = tuning.dofRange / Math.max(.001, zoom);
	return {
		focusBand: 3.4 * depth / open,
		focusFalloff: 7.5 * depth / Math.sqrt(open),
		coc: MACHI_BASE_COC * tuning.dof * open,
		tilt: MACHI_BASE_COC * Math.max(1, tuning.dof) * tuning.tiltShift
	};
};
//#endregion
//#region src/components/visualizer/machi/engine/quality.ts
var SHADOW_MAP_SIZES = {
	off: 0,
	low: 1024,
	high: 2048
};
var REFLECTION_SCALES = {
	off: 0,
	low: .3,
	high: .5
};
/** 高 DPI 屏上分辨率最多按 2 倍 CSS 像素算；超采样后总像素比最多 3。 */
var MAX_DEVICE_RATIO = 2;
var MAX_SUPERSAMPLED_RATIO = 3;
var SUPERSAMPLE = 2;
var PREVIEW_PIXEL_RATIO = 1;
var SMAA_SAMPLES = 4;
var LEVEL_DOWN = {
	high: "low",
	low: "off",
	off: "off"
};
var POST_AA_DOWN = {
	smaa: "fxaa",
	fxaa: "off"
};
/** 不超采样的分辨率往下退一格（到 0.5 为止）；超采样的倍数（大于 1）一格就退回 1，和「超采样」抗锯齿一样。 */
var SCALE_DOWN = {
	1: .75,
	.75: .5
};
/** 降级的一格：把一项往下压一档；已经最低时返回 null（这格跳过）。 */
var DEGRADE_STEPS = [
	(s) => {
		if (s.antialias === "ssaa") return {
			...s,
			antialias: "smaa",
			msaa: true
		};
		return s.renderScale > 1 ? {
			...s,
			renderScale: 1
		} : null;
	},
	(s) => s.antialias === "smaa" && s.msaa ? {
		...s,
		msaa: false
	} : null,
	(s) => s.glow ? {
		...s,
		glow: false
	} : null,
	(s) => s.reflections !== "off" ? {
		...s,
		reflections: LEVEL_DOWN[s.reflections]
	} : null,
	(s) => s.dof ? {
		...s,
		dof: false
	} : null,
	(s) => {
		const lower = SCALE_DOWN[s.renderScale];
		return lower ? {
			...s,
			renderScale: lower
		} : null;
	},
	(s) => {
		const lower = POST_AA_DOWN[s.antialias];
		return lower ? {
			...s,
			antialias: lower
		} : null;
	},
	(s) => s.shadows !== "off" ? {
		...s,
		shadows: LEVEL_DOWN[s.shadows]
	} : null
];
/** 原来的门槛（60Hz 上约 48fps 以下）：按刷新间隔算出来的门槛不比它高。 */
var DEGRADE_MAX_FRAME_MS = 21;
/**
* 门槛最低到这里（90fps）：144、165、240Hz 的屏按刷新间隔乘 DEGRADE_SLACK 算只有 9.2、8.1、5.5 毫秒，100 多 fps 也要降，
* 一路压到底；刷新率再高也只要求 90fps。
*/
var DEGRADE_MIN_FRAME_MS = 1e3 / 90;
/**
* 平均帧时超过一帧应有的间隔这么多倍就算跟不上：120Hz 上约 11.1 毫秒（90fps 以下），视网膜屏上 4 倍 MSAA 的町景平时约 105fps，
* 不动它；60Hz 上算出来比 21 毫秒高，仍按 21 毫秒，和原来一样。
*/
var DEGRADE_SLACK = 1.33;
/** 连着这么多次检查都超过门槛才降一格（偶尔一下卡顿不算）。 */
var DEGRADE_SLOW_CHECKS = 2;
/** 降了一格之后平均帧时低于降级那次的这么多倍，才算降级让画面变快了。 */
var DEGRADE_RELIEF = .95;
/**
* 较慢那一成的帧间隔不超过较快那一成的这么多倍，才算帧间隔挤在一起：屏幕卡着刷新时几乎每帧一样长，
* GPU 不够时快慢混着（120Hz 上 16.7 和 25 交替）。
*/
var DEGRADE_STEADY = 1.2;
/** 换到别的屏上（刷新率可能不一样）、改了帧率上限时也从这里重新来。 */
var createMachiDegradeState = () => ({
	refresh: 0,
	slowChecks: 0,
	degradedAverage: 0,
	displayFloor: 0
});
/** 帧时门槛（毫秒）：一帧应有的间隔乘 DEGRADE_SLACK，不低于 90fps 的帧时，不超过原来的 21 毫秒。 */
var resolveMachiDegradeThreshold = (refresh) => refresh > 0 ? Math.min(DEGRADE_MAX_FRAME_MS, Math.max(DEGRADE_MIN_FRAME_MS, refresh * DEGRADE_SLACK)) : DEGRADE_MAX_FRAME_MS;
/**
* 自动降级的一次检查（纯函数）：intervals 是这段时间的帧间隔。
* 一帧应有的间隔（屏幕的刷新间隔，开了帧率上限就是实际跑出来的间隔）取这段里较快那一成的帧间隔，和以前检查见过的取小的：
* 不能只看这一段——高刷屏上几乎每帧都赶不上刷新时（120Hz 上稳定 55fps），这一段较快的帧也是两个刷新间隔，门槛跟着翻倍，
* 反而不降。窗口挪到别的屏上时以前见过的就不对了，由外面换一份新的状态（createMachiDegradeState）。
* 屏幕自己降了刷新率（Windows 的动态刷新率、macOS 的低电量模式）从帧间隔上看和赶不上一样，取小的就一直按原来的刷新算、一路降到底：
* 所以刚降过一格之后的第一次检查，平均帧时要是没比降级那次明显变快、帧间隔又挤在一起，卡住的就不是渲染而是屏幕的刷新，
* 一帧应有的间隔改成这一段较快那一成的帧间隔，并且记成下限（displayFloor）：动态刷新率偶尔升回去一下，较快的帧也不会把它拉回来、
* 再白降一格。只比这一次，下一次检查不再拿降级那次的平均比。帧间隔稳定在两个刷新间隔的 GPU 不够从帧间隔上分不出来，
* 也按屏幕卡着算，不再往下降（和原来固定 21 毫秒的门槛一样）。
*/
var stepMachiDegrade = (state, intervals) => {
	const sorted = [...intervals].sort((a, b) => a - b);
	const fast = sorted[Math.floor(sorted.length * .1)] ?? 0;
	const slow = sorted[Math.floor(sorted.length * .9)] ?? 0;
	const average = intervals.reduce((sum, value) => sum + value, 0) / Math.max(1, intervals.length);
	const displayLimited = state.degradedAverage > 0 && average >= state.degradedAverage * DEGRADE_RELIEF && slow <= fast * DEGRADE_STEADY;
	const displayFloor = displayLimited ? fast : state.displayFloor;
	const learned = state.refresh > 0 && !displayLimited ? Math.min(state.refresh, fast) : fast;
	const refresh = Math.max(learned, displayFloor);
	const threshold = resolveMachiDegradeThreshold(refresh);
	if (average <= threshold) return {
		state: {
			refresh,
			slowChecks: 0,
			degradedAverage: 0,
			displayFloor
		},
		degrade: false,
		average,
		threshold
	};
	const slowChecks = state.slowChecks + 1;
	if (slowChecks < DEGRADE_SLOW_CHECKS) return {
		state: {
			refresh,
			slowChecks,
			degradedAverage: 0,
			displayFloor
		},
		degrade: false,
		average,
		threshold
	};
	return {
		state: {
			refresh,
			slowChecks: 0,
			degradedAverage: average,
			displayFloor
		},
		degrade: true,
		average,
		threshold
	};
};
/** 把「跟随全局」换成全局挡位里的具体值。 */
var settle = (quality, global) => ({
	renderScale: quality.renderScale === "global" ? global.scale : quality.renderScale,
	antialias: quality.antialias === "global" ? global.antialias === "off" ? "off" : "smaa" : quality.antialias,
	msaa: true,
	shadows: quality.shadows,
	reflections: quality.reflections,
	glow: quality.glow,
	dof: true
});
var resolveMachiRenderQuality = (quality, options) => {
	let settled = settle(quality, options.previewMode ? DEFAULT_LYRIC_RENDER_QUALITY : options.global);
	const wanted = quality.adaptive && !options.previewMode ? Math.max(0, Math.floor(options.degrade)) : 0;
	let degrade = 0;
	for (let index = 0, idle = 0; degrade < wanted && idle < DEGRADE_STEPS.length; index += 1) {
		const next = DEGRADE_STEPS[index % DEGRADE_STEPS.length](settled);
		if (next) {
			settled = next;
			degrade += 1;
			idle = 0;
		} else idle += 1;
	}
	let { antialias, shadows, glow, renderScale } = settled;
	if (options.previewMode) {
		if (antialias === "ssaa") antialias = "smaa";
		if (shadows === "high") shadows = "low";
		glow = false;
		renderScale = 1;
	}
	const device = Math.min(Math.max(1, options.devicePixelRatio || 1), MAX_DEVICE_RATIO);
	const base = options.previewMode ? PREVIEW_PIXEL_RATIO : device * Math.min(1, renderScale);
	const scaled = renderScale > 1 ? Math.max(base, Math.min(base * renderScale, MAX_SUPERSAMPLED_RATIO)) : base;
	const pixelRatio = antialias === "ssaa" ? Math.max(scaled, Math.min(scaled * SUPERSAMPLE, MAX_SUPERSAMPLED_RATIO)) : scaled;
	return {
		pixelRatio,
		samples: antialias === "smaa" && settled.msaa && !options.previewMode ? SMAA_SAMPLES : 0,
		postAA: antialias === "fxaa" ? "fxaa" : antialias === "smaa" ? "smaa" : "none",
		inkScale: pixelRatio / base,
		shadowMapSize: SHADOW_MAP_SIZES[shadows],
		reflectionScale: REFLECTION_SCALES[settled.reflections],
		bloom: glow,
		streaks: glow,
		dof: settled.dof,
		antialias,
		renderScale,
		degrade
	};
};
var MachiReflection = class {
	constructor(planeY, scale) {
		this.textureMatrix = new Matrix4();
		this.mirror = new OrthographicCamera();
		this.up = new Vector3();
		this.lookTarget = new Vector3();
		this.forward = new Vector3();
		this.planeY = planeY;
		this.scale = scale;
		this.target = new WebGLRenderTarget(1, 1, {
			type: HalfFloatType,
			depthBuffer: true,
			generateMipmaps: true,
			minFilter: LinearMipmapLinearFilter
		});
		this.target.texture.name = "machi:reflection";
		this.mirror.layers.set(1);
	}
	setSize(width, height) {
		this.target.setSize(Math.max(1, Math.round(width * this.scale)), Math.max(1, Math.round(height * this.scale)));
	}
	setScale(scale, width, height) {
		this.scale = scale;
		this.setSize(width, height);
	}
	/**
	* 预编倒影那一遍的着色器（programWarmup.ts）：只编镜像镜头看得到的 REFLECT 图层，灯也只取这一层的
	* （所以是另一套变体），雾和天空像真正画时一样先摘掉。
	*/
	compile(renderer, scene) {
		const background = scene.background;
		const fog = scene.fog;
		scene.background = null;
		scene.fog = null;
		try {
			compileInto(renderer, this.target, scene, this.mirror, scene, (object) => object.layers.test(this.mirror.layers));
		} finally {
			scene.background = background;
			scene.fog = fog;
		}
	}
	/** 跟着主镜头更新镜像镜头和投影矩阵，再把 REFLECT 图层画进贴图。 */
	render(renderer, scene, camera) {
		const y = this.planeY;
		this.mirror.left = camera.left;
		this.mirror.right = camera.right;
		this.mirror.top = camera.top;
		this.mirror.bottom = camera.bottom;
		this.mirror.near = camera.near;
		this.mirror.far = camera.far;
		this.mirror.zoom = camera.zoom;
		this.mirror.updateProjectionMatrix();
		this.mirror.position.set(camera.position.x, 2 * y - camera.position.y, camera.position.z);
		camera.getWorldDirection(this.forward);
		this.lookTarget.copy(camera.position).add(this.forward);
		this.lookTarget.y = 2 * y - this.lookTarget.y;
		this.up.set(0, 1, 0).applyQuaternion(camera.quaternion);
		this.up.y = -this.up.y;
		this.mirror.up.copy(this.up);
		this.mirror.lookAt(this.lookTarget);
		this.mirror.updateMatrixWorld();
		this.textureMatrix.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1).multiply(this.mirror.projectionMatrix).multiply(this.mirror.matrixWorldInverse);
		const background = scene.background;
		const fog = scene.fog;
		const previousTarget = renderer.getRenderTarget();
		const previousClear = renderer.getClearColor(new Color());
		const previousAlpha = renderer.getClearAlpha();
		const shadowAuto = renderer.shadowMap.autoUpdate;
		scene.background = null;
		scene.fog = null;
		renderer.shadowMap.autoUpdate = false;
		renderer.setRenderTarget(this.target);
		renderer.setClearColor(0, 1);
		renderer.clear();
		renderer.render(scene, this.mirror);
		renderer.setRenderTarget(previousTarget);
		renderer.setClearColor(previousClear, previousAlpha);
		renderer.shadowMap.autoUpdate = shadowAuto;
		scene.background = background;
		scene.fog = fog;
	}
	dispose() {
		this.target.dispose();
	}
};
//#endregion
//#region src/components/visualizer/machi/engine/fx/weather.ts
var RAIN_TOP = 9.5;
/** 最多几块屋顶（雨停在屋顶上）。 */
var MAX_ROOFS = 4;
var GROUND_GLSL = `
uniform vec4 uRoofs[${MAX_ROOFS}];
uniform float uRoofY[${MAX_ROOFS}];
uniform float uGroundY;
uniform float uHalf;
float kGround(vec2 p) {
    float ground = uGroundY;
    for (int i = 0; i < ${MAX_ROOFS}; i++) {
        vec4 r = uRoofs[i];
        if (p.x > r.x && p.x < r.z && p.y > r.y && p.y < r.w) ground = max(ground, uRoofY[i]);
    }
    return ground;
}
float kHash1(float n) { return fract(sin(n) * 43758.5453123); }
`;
var RAIN_VERTEX = `
uniform float uTime;
uniform vec2 uWind;
uniform float uLength;
uniform float uSpeed;
uniform float uDensity;
uniform vec4 uGlints[3];
attribute vec4 aSeed;
attribute float aEnd;
varying float vAlpha;
varying float vGlint;
${GROUND_GLSL}
void main() {
    vec2 base = aSeed.xy;
    float ground = kGround(base);
    float fall = ${RAIN_TOP.toFixed(2)} - ground;
    float speed = uSpeed * (0.85 + 0.3 * aSeed.w);
    float y = ${RAIN_TOP.toFixed(2)} - mod(uTime * speed + aSeed.z * fall, fall);
    float drop = ${RAIN_TOP.toFixed(2)} - y;
    vec3 head = vec3(base.x + uWind.x * drop, y, base.y + uWind.y * drop);
    vec3 dir = normalize(vec3(-uWind.x, 1.0, -uWind.y));
    vec3 position = head + dir * uLength * aEnd * (0.75 + 0.5 * aSeed.w);
    position.y = max(position.y, ground);
    float inside = step(abs(head.x), uHalf + 0.1) * step(abs(head.z), uHalf + 0.1);
    float visible = step(aSeed.w, uDensity);
    vAlpha = (1.0 - aEnd * 0.85) * inside * visible * smoothstep(0.0, 0.6, y - ground);
    // 落进灯光里的雨丝被照亮（场景给的几处灯）。
    vGlint = 0.0;
    for (int i = 0; i < 3; i++) {
        vec3 d = head - uGlints[i].xyz;
        vGlint += exp(-dot(d, d) / (uGlints[i].w * uGlints[i].w));
    }
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;
var RAIN_FRAGMENT = `
uniform vec3 uColor;
uniform vec3 uGlintColor;
uniform float uOpacity;
varying float vAlpha;
varying float vGlint;
void main() {
    float glint = min(1.0, vGlint);
    vec3 color = mix(uColor, uGlintColor, glint) * (1.0 + 2.2 * glint);
    gl_FragColor = vec4(color * vAlpha * uOpacity, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
}
`;
var SPLASH_VERTEX = `
uniform float uTime;
uniform float uRate;
uniform float uDensity;
attribute vec4 aSeed;
varying vec2 vUv;
varying float vLife;
${GROUND_GLSL}
void main() {
    float cycle = uTime * uRate * (0.8 + 0.4 * aSeed.w) + aSeed.z;
    float index = floor(cycle);
    float life = fract(cycle);
    vec2 p = vec2(kHash1(index * 12.9898 + aSeed.x * 78.233), kHash1(index * 39.346 + aSeed.y * 11.135)) * 2.0 - 1.0;
    p *= uHalf - 0.05;
    float ground = kGround(p);
    float visible = step(aSeed.w, uDensity);
    float size = (0.06 + 0.24 * life) * visible;
    vUv = uv;
    vLife = life;
    vec3 local = vec3(position.x * size, 0.0, position.y * size);
    vec4 world = modelMatrix * vec4(local + vec3(p.x, ground + 0.012, p.y), 1.0);
    gl_Position = projectionMatrix * viewMatrix * world;
}
`;
var SPLASH_FRAGMENT = `
uniform vec3 uColor;
varying vec2 vUv;
varying float vLife;
void main() {
    float d = length(vUv - 0.5) * 2.0;
    float ring = smoothstep(0.62, 0.86, d) * (1.0 - smoothstep(0.86, 1.0, d));
    float alpha = ring * (1.0 - vLife) * 1.1;
    gl_FragColor = vec4(uColor * alpha, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
}
`;
var DRIP_VERTEX = `
uniform float uTime;
attribute vec4 aDrip; // x, z, 起点高度, 落点高度
attribute vec2 aTiming; // 周期, 相位
varying vec2 vUv;
varying float vMode;
varying float vFade;
void main() {
    float height = aDrip.z - aDrip.w;
    float fallTime = sqrt(2.0 * height / 9.8);
    float splashTime = 0.28;
    float t = mod(uTime + aTiming.y * aTiming.x, aTiming.x);
    vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
    vec3 up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
    vec3 world;
    if (t < fallTime) {
        // 下落：越落越拉长的水滴，朝镜头的小竖条。
        float y = aDrip.z - 0.5 * 9.8 * t * t;
        float stretch = 0.03 + 0.05 * (t / fallTime);
        world = vec3(aDrip.x, y, aDrip.y) + right * position.x * 0.026 + vec3(0.0, 1.0, 0.0) * position.y * stretch;
        vMode = 0.0;
        vFade = 1.0;
    } else if (t < fallTime + splashTime) {
        // 溅开：地上一个扩散的扁圆环。
        float s = (t - fallTime) / splashTime;
        world = vec3(aDrip.x + position.x * (0.05 + 0.16 * s), aDrip.w + 0.014, aDrip.y + position.y * (0.05 + 0.16 * s));
        vMode = 1.0;
        vFade = 1.0 - s;
    } else {
        world = vec3(0.0, -50.0, 0.0);
        vMode = 0.0;
        vFade = 0.0;
    }
    vUv = uv;
    gl_Position = projectionMatrix * viewMatrix * vec4(world, 1.0);
}
`;
var SNOW_VERTEX = `
uniform float uTime;
uniform vec2 uWind;
uniform float uDensity;
uniform float uPixelsPerUnit;
uniform vec4 uGlints[3];
attribute vec4 aSeed;
varying float vAlpha;
varying float vGlint;
${GROUND_GLSL}
void main() {
    vec2 base = aSeed.xy;
    float ground = kGround(base);
    float fall = ${RAIN_TOP.toFixed(2)} - ground;
    float speed = 0.75 + 0.45 * aSeed.w;
    float y = ${RAIN_TOP.toFixed(2)} - mod(uTime * speed + aSeed.z * fall, fall);
    float drop = ${RAIN_TOP.toFixed(2)} - y;
    // 左右飘：两层不同周期的摆，加上风。
    float sway = sin(uTime * 1.1 + aSeed.z * 40.0) * 0.22 + sin(uTime * 2.3 + aSeed.w * 23.0) * 0.08;
    vec3 position = vec3(base.x + uWind.x * drop * 0.6 + sway, y, base.y + uWind.y * drop * 0.6 + sway * 0.6);
    float inside = step(abs(position.x), uHalf + 0.1) * step(abs(position.z), uHalf + 0.1);
    float visible = step(aSeed.w, uDensity);
    vAlpha = inside * visible * smoothstep(0.0, 0.35, y - ground);
    vGlint = 0.0;
    for (int i = 0; i < 3; i++) {
        vec3 d = position - uGlints[i].xyz;
        vGlint += exp(-dot(d, d) / (uGlints[i].w * uGlints[i].w));
    }
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = (0.05 + 0.06 * aSeed.w) * uPixelsPerUnit * visible;
}
`;
var SNOW_FRAGMENT = `
uniform vec3 uColor;
uniform vec3 uGlintColor;
varying float vAlpha;
varying float vGlint;
void main() {
    float d = length(gl_PointCoord - 0.5) * 2.0;
    float alpha = (1.0 - smoothstep(0.35, 1.0, d)) * vAlpha;
    if (alpha < 0.01) discard;
    vec3 color = mix(uColor, uGlintColor, min(1.0, vGlint) * 0.6);
    gl_FragColor = vec4(color, alpha * 0.9);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
}
`;
var DRIP_FRAGMENT = `
uniform vec3 uColor;
uniform float uAmount;
varying vec2 vUv;
varying float vMode;
varying float vFade;
void main() {
    vec2 c = vUv - 0.5;
    float alpha;
    if (vMode < 0.5) {
        alpha = 1.0 - smoothstep(0.3, 0.5, length(c * vec2(1.0, 0.55)));
    } else {
        float d = length(c) * 2.0;
        alpha = smoothstep(0.6, 0.85, d) * (1.0 - smoothstep(0.85, 1.0, d)) * 0.8;
    }
    gl_FragColor = vec4(uColor * alpha * vFade * 1.3 * uAmount, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
}
`;
var additive$1 = (material) => {
	material.transparent = true;
	material.depthWrite = false;
	material.blending = 2;
	return material;
};
var MachiWeather = class {
	constructor(materials, blend, layout, counts) {
		this.blend = blend;
		this.group = new Group();
		this.geometries = [];
		this.group.name = "Weather";
		const roofs = Array.from({ length: MAX_ROOFS }, (_, index) => layout.roofs[index]);
		const shared = {
			uRoofs: { value: roofs.map((roof) => roof ? new Vector4(roof.x0, roof.z0, roof.x1, roof.z1) : new Vector4(0, 0, 0, 0)) },
			uRoofY: { value: roofs.map((roof) => roof?.y ?? -100) },
			uGroundY: { value: layout.groundY },
			uHalf: { value: layout.half }
		};
		const HALF = layout.half;
		const glints = layout.glints;
		this.glintRadii = [
			0,
			1,
			2
		].map((index) => glints[index]?.radius ?? .001);
		const wind = new Vector2(Math.sin(layout.windYaw), Math.cos(layout.windYaw)).multiplyScalar(layout.windSlant);
		const rainGeometry = new BufferGeometry();
		const seeds = new Float32Array(counts.rain * 2 * 4);
		const ends = new Float32Array(counts.rain * 2);
		const positions = new Float32Array(counts.rain * 2 * 3);
		for (let index = 0; index < counts.rain; index += 1) {
			const seed = [
				(Math.random() * 2 - 1) * (HALF + .6),
				(Math.random() * 2 - 1) * (HALF + .6),
				Math.random(),
				Math.random()
			];
			for (let end = 0; end < 2; end += 1) {
				seeds.set(seed, (index * 2 + end) * 4);
				ends[index * 2 + end] = end;
			}
		}
		rainGeometry.setAttribute("position", new BufferAttribute(positions, 3));
		rainGeometry.setAttribute("aSeed", new BufferAttribute(seeds, 4));
		rainGeometry.setAttribute("aEnd", new BufferAttribute(ends, 1));
		rainGeometry.boundingSphere = new Sphere(new Vector3(0, RAIN_TOP / 2, 0), 14);
		this.rainMaterial = materials.track(additive$1(new ShaderMaterial({
			vertexShader: RAIN_VERTEX,
			fragmentShader: RAIN_FRAGMENT,
			uniforms: {
				...shared,
				uTime: { value: 0 },
				uWind: { value: wind },
				uLength: { value: .42 },
				uSpeed: { value: 11 },
				uDensity: { value: .8 },
				uColor: { value: new Color() },
				uGlintColor: { value: new Color() },
				uGlints: { value: [
					0,
					1,
					2
				].map((index) => {
					const glint = glints[index];
					return glint ? new Vector4(glint.position.x, glint.position.y, glint.position.z, glint.radius) : new Vector4(0, -100, 0, .001);
				}) },
				uOpacity: { value: .3 }
			}
		})));
		const rain = new LineSegments(rainGeometry, this.rainMaterial);
		rain.name = "Weather/rain";
		rain.frustumCulled = false;
		rain.renderOrder = 5;
		this.rain = rain;
		const splashGeometry = new InstancedBufferGeometry();
		const quad = new PlaneGeometry(1, 1);
		splashGeometry.index = quad.index;
		splashGeometry.setAttribute("position", quad.getAttribute("position"));
		splashGeometry.setAttribute("uv", quad.getAttribute("uv"));
		const splashSeeds = new Float32Array(counts.splash * 4);
		for (let index = 0; index < counts.splash; index += 1) splashSeeds.set([
			Math.random(),
			Math.random(),
			Math.random() * 10,
			Math.random()
		], index * 4);
		splashGeometry.setAttribute("aSeed", new InstancedBufferAttribute(splashSeeds, 4));
		splashGeometry.instanceCount = counts.splash;
		this.splashMaterial = materials.track(additive$1(new ShaderMaterial({
			vertexShader: SPLASH_VERTEX,
			fragmentShader: SPLASH_FRAGMENT,
			uniforms: {
				...shared,
				uTime: { value: 0 },
				uRate: { value: 1.6 },
				uDensity: { value: .8 },
				uColor: { value: new Color() }
			}
		})));
		const splashes = new Mesh(splashGeometry, this.splashMaterial);
		splashes.name = "Weather/splashes";
		splashes.frustumCulled = false;
		splashes.renderOrder = 4;
		this.splashes = splashes;
		const drips = layout.drips.map((drip) => [
			drip.x,
			drip.z,
			drip.from,
			drip.to
		]);
		const timings = layout.drips.map((drip) => [drip.period, drip.phase]);
		const dripGeometry = new InstancedBufferGeometry();
		dripGeometry.index = quad.index;
		dripGeometry.setAttribute("position", quad.getAttribute("position"));
		dripGeometry.setAttribute("uv", quad.getAttribute("uv"));
		dripGeometry.setAttribute("aDrip", new InstancedBufferAttribute(new Float32Array(drips.flat()), 4));
		dripGeometry.setAttribute("aTiming", new InstancedBufferAttribute(new Float32Array(timings.flat()), 2));
		dripGeometry.instanceCount = drips.length;
		this.dripMaterial = materials.track(additive$1(new ShaderMaterial({
			vertexShader: DRIP_VERTEX,
			fragmentShader: DRIP_FRAGMENT,
			uniforms: {
				uTime: { value: 0 },
				uColor: { value: new Color() },
				uAmount: { value: 1 }
			}
		})));
		this.dripMaterial.side = 2;
		const dripMesh = new Mesh(dripGeometry, this.dripMaterial);
		dripMesh.name = "Weather/drips";
		dripMesh.frustumCulled = false;
		dripMesh.renderOrder = 5;
		this.drips = dripMesh;
		const snowGeometry = new BufferGeometry();
		const snowSeeds = new Float32Array(counts.snow * 4);
		for (let index = 0; index < counts.snow; index += 1) snowSeeds.set([
			(Math.random() * 2 - 1) * (HALF + .6),
			(Math.random() * 2 - 1) * (HALF + .6),
			Math.random(),
			Math.random()
		], index * 4);
		snowGeometry.setAttribute("position", new BufferAttribute(new Float32Array(counts.snow * 3), 3));
		snowGeometry.setAttribute("aSeed", new BufferAttribute(snowSeeds, 4));
		this.snowMaterial = materials.track(new ShaderMaterial({
			vertexShader: SNOW_VERTEX,
			fragmentShader: SNOW_FRAGMENT,
			uniforms: {
				...shared,
				uTime: { value: 0 },
				uWind: { value: wind },
				uDensity: { value: .8 },
				uPixelsPerUnit: { value: 60 },
				uColor: { value: new Color() },
				uGlintColor: { value: new Color() },
				uGlints: this.rainMaterial.uniforms.uGlints
			},
			transparent: true,
			depthWrite: false
		}));
		const snow = new Points(snowGeometry, this.snowMaterial);
		snow.name = "Weather/snow";
		snow.frustumCulled = false;
		snow.renderOrder = 5;
		this.snow = snow;
		this.geometries.push(rainGeometry, splashGeometry, dripGeometry, snowGeometry, quad);
		this.group.add(rain, splashes, dripMesh, snow);
		this.syncColors();
	}
	syncColors() {
		const rain = this.blend.get("skyBottom").clone().lerp(new Color(14674431), .72);
		this.rainMaterial.uniforms.uColor.value.copy(rain);
		this.rainMaterial.uniforms.uGlintColor.value.copy(this.blend.get("streetLight")).lerp(this.blend.get("interiorLight"), .4);
		this.splashMaterial.uniforms.uColor.value.copy(rain).multiplyScalar(.8);
		this.dripMaterial.uniforms.uColor.value.copy(rain).lerp(this.blend.get("interiorLight"), .25);
		this.snowMaterial.uniforms.uColor.value.set(16054268).lerp(this.blend.get("hemiSky"), .18);
		this.snowMaterial.uniforms.uGlintColor.value.copy(this.blend.get("streetLight"));
	}
	update(frame) {
		const rain = Math.min(1, frame.rain);
		const density = Math.max(.15, rain);
		this.rain.visible = rain > .01;
		this.splashes.visible = rain > .01;
		this.rainMaterial.uniforms.uTime.value = frame.time;
		this.rainMaterial.uniforms.uDensity.value = Math.min(1, rain * 4) * (.35 + .65 * density);
		this.splashMaterial.uniforms.uTime.value = frame.time;
		this.splashMaterial.uniforms.uDensity.value = Math.min(1, rain * 4) * (.3 + .7 * density);
		this.drips.visible = frame.wetness > .05;
		this.dripMaterial.uniforms.uTime.value = frame.time;
		this.dripMaterial.uniforms.uAmount.value = Math.min(1, frame.wetness * 1.2);
		const snow = Math.min(1, frame.snow);
		this.snow.visible = snow > .01;
		this.snowMaterial.uniforms.uTime.value = frame.time;
		this.snowMaterial.uniforms.uDensity.value = snow * .85;
		this.snowMaterial.uniforms.uPixelsPerUnit.value = frame.pixelsPerUnit;
		this.rainMaterial.uniforms.uGlints.value.forEach((glint, index) => {
			glint.w = Math.max(.001, this.glintRadii[index] * frame.glint);
		});
	}
	dispose() {
		this.geometries.forEach((geometry) => geometry.dispose());
	}
};
//#endregion
//#region src/components/visualizer/machi/engine/materials.ts
var flattenMachiPalette = (palette) => {
	const flat = {};
	Object.keys(palette).forEach((key) => {
		const value = palette[key];
		if (typeof value === "string") flat[key] = value;
	});
	palette.brand.forEach((color, index) => {
		flat[`brand${index}`] = color;
	});
	palette.products.forEach((color, index) => {
		flat[`product${index}`] = color;
	});
	Object.entries(palette.art).forEach(([key, color]) => {
		flat[key] = color;
	});
	return flat;
};
/** 换主题时颜色的插值：每个键一对当前 / 目标色，按指数阻尼追过去（与镜台的 COLOR_DAMP_RATE 同一个做法）。 */
var MachiColorBlend = class {
	constructor(palette) {
		this.current = /* @__PURE__ */ new Map();
		this.target = /* @__PURE__ */ new Map();
		this.settled = true;
		this.derived = /* @__PURE__ */ new Map();
		Object.entries(flattenMachiPalette(palette)).forEach(([key, value]) => {
			this.current.set(key, new Color(value));
			this.target.set(key, new Color(value));
		});
	}
	/** 新目标（换主题、换歌、换场景）。新出现的键（换了场景）直接取目标色，不从别处插值过来。 */
	setTarget(palette, immediate = false) {
		Object.entries(flattenMachiPalette(palette)).forEach(([key, value]) => {
			const target = this.target.get(key) ?? new Color();
			target.set(value);
			this.target.set(key, target);
			if (immediate || !this.current.has(key)) this.current.set(key, target.clone());
		});
		this.settled = immediate;
	}
	/** 推进插值；返回这一步颜色有没有变。 */
	step(deltaSeconds, rate = 2.4) {
		if (this.settled) return false;
		const k = 1 - Math.exp(-rate * deltaSeconds);
		let moving = false;
		this.current.forEach((color, key) => {
			const target = this.target.get(key);
			color.lerp(target, k);
			if (Math.abs(color.r - target.r) + Math.abs(color.g - target.g) + Math.abs(color.b - target.b) > .002) moving = true;
			else color.copy(target);
		});
		this.settled = !moving;
		return true;
	}
	setDerived(key, color) {
		const held = this.derived.get(key);
		if (held) held.copy(color);
		else this.derived.set(key, color.clone());
	}
	raw(key) {
		return this.current.get(key) ?? this.current.get("concrete");
	}
	get(key) {
		return this.derived.get(key) ?? this.raw(key);
	}
};
/** 4 阶的卡通渐变：暗部不压死，亮部一刀切，避免塑料感的连续高光。 */
var createToonGradient = () => {
	const data = new Uint8Array([
		86,
		146,
		206,
		255
	]);
	const texture = new DataTexture(data, data.length, 1, RedFormat);
	texture.minFilter = NearestFilter;
	texture.magFilter = NearestFilter;
	texture.generateMipmaps = false;
	texture.needsUpdate = true;
	return texture;
};
var MachiMaterials = class {
	/** prefix 是材质名前缀：场景的材质带场景 id，调试时看得出是谁的。 */
	constructor(blend, snow, prefix = "machi") {
		this.blend = blend;
		this.snow = snow;
		this.prefix = prefix;
		this.gradient = createToonGradient();
		this.toons = /* @__PURE__ */ new Map();
		this.glows = /* @__PURE__ */ new Map();
		this.glowSpecs = /* @__PURE__ */ new Map();
		this.glowLevels = /* @__PURE__ */ new Map();
		this.extra = [];
		this.glass = new MeshToonMaterial({
			color: blend.get("glass"),
			gradientMap: this.gradient,
			transparent: true,
			opacity: .2,
			depthWrite: false
		});
		this.glass.name = `${prefix}:glass`;
		this.snowy(this.glass, MACHI_GLOSS.glass);
		this.product = this.snowy(new MeshToonMaterial({
			color: 16777215,
			gradientMap: this.gradient
		}), MACHI_GLOSS.metal);
		this.product.name = `${prefix}:product`;
	}
	/** 给卡通材质注入积雪与高光（外面另建的卡通材质也可以用，比如车身）。gloss 只是 uniform，不分着色器程序。 */
	snowy(material, gloss = MACHI_GLOSS.matte) {
		material.onBeforeCompile = (shader) => {
			injectMachiSnow(shader, this.snow);
			injectMachiSheen(shader, this.snow, gloss);
		};
		material.customProgramCacheKey = () => "machi-snow";
		return material;
	}
	/** 按调色板颜色键上色的卡通材质（'white' 是纯白，不跟主题走）。 */
	toon(key) {
		let material = this.toons.get(key);
		if (!material) {
			material = this.snowy(new MeshToonMaterial({
				color: key === "white" ? 16777215 : this.blend.get(key),
				gradientMap: this.gradient
			}), machiGlossFor(key));
			material.name = `${this.prefix}:${key}`;
			this.toons.set(key, material);
		}
		return material;
	}
	/** 场景登记自己的自发光件规格（建几何之前）。 */
	defineGlows(specs) {
		Object.entries(specs).forEach(([role, spec]) => this.glowSpecs.set(role, spec));
	}
	glow(role) {
		let material = this.glows.get(role);
		if (!material) {
			if (!this.glowSpecs.has(role)) throw new Error(`[Machi] glow role "${role}" is not defined`);
			material = new MeshBasicMaterial({ color: 16777215 });
			material.name = `machi:glow:${role}`;
			this.glows.set(role, material);
			this.syncGlow(role, material);
		}
		return material;
	}
	/** 自发光件的亮度调制（闪烁、副歌加亮），1 是常态。 */
	setGlowLevel(role, level) {
		if (this.glowLevels.get(role) === level) return;
		this.glowLevels.set(role, level);
		const material = this.glows.get(role);
		if (material) this.syncGlow(role, material);
	}
	/** 外面另建的材质（招牌、天气）交给这里一起销毁。 */
	track(material) {
		this.extra.push(material);
		return material;
	}
	syncGlow(role, material) {
		const spec = this.glowSpecs.get(role);
		material.color.copy(this.blend.get(spec.key)).multiplyScalar(spec.level * (this.glowLevels.get(role) ?? 1));
	}
	/** 插值后的颜色写回所有材质。 */
	syncColors() {
		this.toons.forEach((material, key) => {
			if (key !== "white") material.color.copy(this.blend.get(key));
		});
		this.glass.color.copy(this.blend.get("glass"));
		this.glows.forEach((material, role) => this.syncGlow(role, material));
	}
	dispose() {
		this.toons.forEach((material) => material.dispose());
		this.glows.forEach((material) => material.dispose());
		this.glass.dispose();
		this.product.dispose();
		this.extra.forEach((material) => material.dispose());
		this.gradient.dispose();
	}
};
//#endregion
//#region src/components/visualizer/machi/engine/palette.ts
/** 主题背景亮度高于它时按亮色主题处理（广告屏换成白底）。 */
var MACHI_LIGHT_THEME_LUMINANCE = .4;
/** 广告屏上的字与底色的最低对比度。 */
var MACHI_BOARD_MIN_CONTRAST = 4.5;
/** 低于这个饱和度的颜色算“没有颜色”（默认主题的强调色就是灰的）。 */
var CHROMATIC_SATURATION = .22;
/** 主题偏灰时按 seed 选一组：几种常见的便利店招牌配色。 */
var CLASSIC_BRAND_TRIADS = [
	[
		"#f0781e",
		"#f4f1ea",
		"#1f9a52"
	],
	[
		"#2f6fd6",
		"#f4f1ea",
		"#58b8ea"
	],
	[
		"#1d9a63",
		"#f4f1ea",
		"#2d6cc0"
	],
	[
		"#e2402f",
		"#f4f1ea",
		"#f2b520"
	],
	[
		"#7a4fd0",
		"#f4f1ea",
		"#f07fae"
	]
];
var PRODUCT_FALLBACK = [
	"#e85d4a",
	"#f2c14e",
	"#4fa3d8",
	"#7ccf7a",
	"#f08cc0",
	"#f4f1ea",
	"#9b7be0",
	"#ff9d4d"
];
var ART = {
	skyTop: "#0e1524",
	skyBottom: "#26324a",
	asphalt: "#2a303c",
	roadPaint: "#c9d1dc",
	concrete: "#4b5363",
	curb: "#5f6878",
	plinthTop: "#20242c",
	plinthMid: "#3d3a36",
	plinthLow: "#2b2622",
	plinthTrim: "#15171c",
	glass: "#9cc3e6",
	metal: "#8a94a1",
	darkMetal: "#383e49",
	pole: "#979ca4",
	rubber: "#1c1f26",
	wire: "#11141a",
	caution: "#e7b42e",
	stopRed: "#c7302b",
	hemiSky: "#3a4b6c",
	hemiGround: "#141923",
	moon: "#9cb3dc",
	skyTopDusk: "#2c2f5c",
	skyBottomDusk: "#e58a62",
	hemiSkyDusk: "#8b79a6",
	hemiGroundDusk: "#30262a",
	moonDusk: "#ffae78",
	skyTopDay: "#4d8bd4",
	skyBottomDay: "#cde4f2",
	hemiSkyDay: "#bcd6ee",
	hemiGroundDay: "#5f5b52",
	moonDay: "#fff0da",
	interiorLight: "#ffc887",
	streetLight: "#ffe4b8",
	vendingLight: "#d4ebff",
	gold: "#ffc861"
};
var clampRange = (value, min, max) => Math.min(max, Math.max(min, value));
var hslOf = (color, fallback) => (color ? hexToHsl(color) : null) ?? hexToHsl(fallback);
/** 有颜色的主题色：饱和度够的才算。 */
var isChromatic = (color) => {
	const hsl = color ? hexToHsl(color) : null;
	return !!hsl && hsl.s >= CHROMATIC_SATURATION && hsl.l > .08 && hsl.l < .94;
};
/** 招牌色：拉到够鲜、亮度在招牌能读的区间。 */
var vivid = (color, minSaturation = .58, minLightness = .42, maxLightness = .62) => {
	const hsl = hslOf(color, ART.gold);
	return hslToHex({
		h: hsl.h,
		s: Math.max(minSaturation, hsl.s),
		l: clampRange(hsl.l, minLightness, maxLightness)
	});
};
/** 把 base 的色相向 toward 的色相拉 amount（0..1，按最短方向），饱和度、亮度不动。 */
var pullHue = (base, toward, amount) => {
	const from = hexToHsl(base);
	const to = hexToHsl(toward);
	if (!to || amount <= 0) return base;
	const distance = getHueDistance(from.h, to.h);
	const forward = normalizeHue(from.h + distance) === normalizeHue(to.h) ? 1 : -1;
	return hslToHex({
		h: normalizeHue(from.h + forward * distance * amount),
		s: from.s,
		l: from.l
	});
};
/** 天空 / 路面这些暗色：向主题背景色相偏 ≤25%（背景越有颜色偏得越多），亮度不动。 */
var tintDark = (base, themeBackground) => {
	const background = hexToHsl(themeBackground);
	if (!background || background.s < .08) return base;
	return pullHue(base, themeBackground, Math.min(.25, background.s * .45));
};
var seedIndex = (seed, salt, length) => hashVisualizerSeed(`${seed}:${salt}`) % length;
/** 主题里有颜色的候选：强调色、关键词色、主色、次色，按这个顺序。 */
var chromaticCandidates = (theme) => [
	theme.accentColor,
	...(theme.wordColors ?? []).map((entry) => entry.color),
	theme.primaryColor,
	theme.secondaryColor
].filter(isChromatic);
/** 店招三色条：有主题色时第一、三条用主题色（不够两个就把第一个转 150° 补上），中间一条是白；主题偏灰时按 seed 选经典配色。 */
var resolveBrand = (theme, seed) => {
	const candidates = chromaticCandidates(theme);
	if (candidates.length === 0) return CLASSIC_BRAND_TRIADS[seedIndex(seed, "brand", CLASSIC_BRAND_TRIADS.length)];
	const first = vivid(candidates[0]);
	const firstHue = hexToHsl(first).h;
	const second = candidates.slice(1).find((color) => getHueDistance(hexToHsl(color).h, firstHue) >= 40);
	return [
		first,
		"#f4f1ea",
		second ? vivid(second) : hslToHex({
			...hexToHsl(first),
			h: normalizeHue(firstHue + 150)
		})
	];
};
/** 广告屏的字：深色屏上是发光的强调色（偏灰时用金色），白底屏上是压暗到够对比的主题色。 */
var resolveBoard = (theme, brand, isLight) => {
	const accent = isChromatic(theme.accentColor) ? theme.accentColor : brand[0];
	if (isLight) {
		const base = "#f3eee4";
		return {
			base,
			unlit: "#9aa0ab",
			lit: adjustLightnessForContrast(vivid(accent, .62, .3, .46), base, MACHI_BOARD_MIN_CONTRAST)
		};
	}
	const base = mixHexColors("#0f1420", vivid(accent), .12);
	const glow = isChromatic(theme.accentColor) || isChromatic(brand[0]) ? vivid(accent, .62, .64, .74) : ART.gold;
	return {
		base,
		unlit: "#6c7384",
		lit: adjustLightnessForContrast(glow, base, MACHI_BOARD_MIN_CONTRAST)
	};
};
/** 商品色：先放主题的关键词色和招牌色，不够用经典的糖果色补齐 8 个。 */
var resolveProducts = (theme, brand, seed) => {
	const keywordColors = (theme.wordColors ?? []).map((entry) => entry.color).filter(isChromatic).map((color) => vivid(color, .45, .45, .7));
	const pool = [
		...keywordColors,
		brand[0],
		brand[2],
		...PRODUCT_FALLBACK
	];
	const offset = seedIndex(seed, "products", PRODUCT_FALLBACK.length);
	return Array.from({ length: 8 }, (_, index) => pool[index < keywordColors.length + 2 ? index : keywordColors.length + 2 + (index + offset) % PRODUCT_FALLBACK.length]);
};
/** 主题 → 町景调色板。同样的主题、seed 与场景总得到同样的结果。 */
var resolveMachiPalette = (theme, seed, resolveArt) => {
	const background = theme.backgroundColor;
	const isLight = getRelativeLuminance(background) > MACHI_LIGHT_THEME_LUMINANCE;
	const brand = resolveBrand(theme, seed);
	const board = resolveBoard(theme, brand, isLight);
	const accent = isChromatic(theme.accentColor) ? theme.accentColor : brand[0];
	const skyTop = tintDark(ART.skyTop, background);
	const skyBottom = tintDark(ART.skyBottom, background);
	const interiorHsl = hexToHsl(mixHexColors(ART.interiorLight, vivid(accent), .16));
	const interiorLight = hslToHex({
		...interiorHsl,
		l: Math.max(.72, interiorHsl.l)
	});
	const signText = getContrastRatio("#1b1f27", brand[1]) >= 4.5 ? "#1b1f27" : "#ffffff";
	const base = {
		skyTop,
		skyBottom,
		fog: skyBottom,
		hemiSky: tintDark(ART.hemiSky, background),
		hemiGround: ART.hemiGround,
		moon: ART.moon,
		skyTopDusk: tintDark(ART.skyTopDusk, background),
		skyBottomDusk: ART.skyBottomDusk,
		hemiSkyDusk: ART.hemiSkyDusk,
		hemiGroundDusk: ART.hemiGroundDusk,
		moonDusk: ART.moonDusk,
		skyTopDay: tintDark(ART.skyTopDay, background),
		skyBottomDay: ART.skyBottomDay,
		hemiSkyDay: ART.hemiSkyDay,
		hemiGroundDay: ART.hemiGroundDay,
		moonDay: ART.moonDay,
		asphalt: tintDark(ART.asphalt, background),
		roadPaint: ART.roadPaint,
		concrete: tintDark(ART.concrete, background),
		curb: ART.curb,
		plinthTop: ART.plinthTop,
		plinthMid: ART.plinthMid,
		plinthLow: ART.plinthLow,
		plinthTrim: ART.plinthTrim,
		glass: ART.glass,
		metal: ART.metal,
		darkMetal: ART.darkMetal,
		pole: ART.pole,
		rubber: ART.rubber,
		wire: ART.wire,
		caution: ART.caution,
		stopRed: ART.stopRed,
		interiorLight,
		streetLight: ART.streetLight,
		vendingLight: ART.vendingLight,
		brand,
		signBase: brand[1],
		signText,
		boardBase: board.base,
		boardUnlit: board.unlit,
		boardLit: board.lit,
		boardIsLight: isLight,
		led: vivid(accent, .85, .58, .66),
		neon: vivid(accent, .75, .6, .7),
		vendingBody: hslToHex({
			...hexToHsl(brand[2]),
			s: Math.min(.62, Math.max(.35, hexToHsl(brand[2]).s)),
			l: .42
		}),
		vendingAccent: vivid(brand[0], .6, .48, .6),
		products: resolveProducts(theme, brand, seed)
	};
	return {
		...base,
		art: resolveArt ? resolveArt(theme, seed, base) : {}
	};
};
//#endregion
//#region src/components/visualizer/machi/engine/sky.ts
var MachiSky = class {
	constructor() {
		const canvas = document.createElement("canvas");
		canvas.width = 4;
		canvas.height = 256;
		this.context = canvas.getContext("2d");
		this.texture = new CanvasTexture(canvas);
		this.texture.colorSpace = SRGBColorSpace;
	}
	paint(top, bottom) {
		const gradient = this.context.createLinearGradient(0, 0, 0, 256);
		gradient.addColorStop(0, `#${top.getHexString()}`);
		gradient.addColorStop(1, `#${bottom.getHexString()}`);
		this.context.fillStyle = gradient;
		this.context.fillRect(0, 0, 4, 256);
		this.texture.needsUpdate = true;
	}
	dispose() {
		this.texture.dispose();
	}
};
//#endregion
//#region src/components/visualizer/machi/engine/skyLights.ts
/** 夜、黄昏、白天三个方向（指向光源）。黄昏的太阳从左前方低低地照过来，正面被染成暖色、影子往后右拉长。 */
var DIRECTIONS = {
	night: new Vector3(-6.5, 14, -5).normalize(),
	dusk: new Vector3(-11, 5.5, 6).normalize(),
	day: new Vector3(-6, 16, 8).normalize()
};
var LIGHT_DISTANCE = 17;
/** 太阳方向变过这么多（单位向量的差）就重画一次阴影图。 */
var SHADOW_REDRAW_STEP = .012;
var MachiSkyLights = class {
	constructor(blend, shadowMapSize) {
		this.blend = blend;
		this.group = new Group();
		this.direction = new Vector3().copy(DIRECTIONS.night);
		this.shadowDirection = new Vector3().copy(DIRECTIONS.night);
		this.group.name = "SkyLights";
		this.hemi = new HemisphereLight(16777215, 16777215, 2.1);
		this.hemi.name = "Lights/hemi";
		this.moon = new DirectionalLight(16777215, 1.35);
		this.moon.name = "Lights/moon";
		this.moon.position.copy(this.direction).multiplyScalar(LIGHT_DISTANCE);
		this.moon.target.position.set(0, 0, 0);
		this.moon.castShadow = shadowMapSize > 0;
		this.moon.shadow.mapSize.setScalar(shadowMapSize > 0 ? shadowMapSize : 1024);
		const shadowCamera = this.moon.shadow.camera;
		shadowCamera.left = -9.5;
		shadowCamera.right = 9.5;
		shadowCamera.top = 9.5;
		shadowCamera.bottom = -9.5;
		shadowCamera.near = 1;
		shadowCamera.far = 40;
		this.moon.shadow.bias = -6e-4;
		this.moon.shadow.normalBias = .025;
		this.moon.shadow.radius = 3;
		this.moon.shadow.autoUpdate = false;
		this.group.add(this.hemi, this.moon, this.moon.target);
		this.sync();
	}
	/** 颜色（插值后的、按环境推出来的）写回。 */
	sync() {
		this.hemi.color.copy(this.blend.get("hemiSky"));
		this.hemi.groundColor.copy(this.blend.get("hemiGround"));
		this.moon.color.copy(this.blend.get("moon"));
	}
	/** 每帧：方向在夜、黄昏、白天之间插值，强度乘上闪电。太阳转过了一点就重画阴影图。 */
	update(frame) {
		const d = frame.daylight;
		if (d <= MACHI_DAYLIGHT.dusk) this.direction.lerpVectors(DIRECTIONS.night, DIRECTIONS.dusk, d / MACHI_DAYLIGHT.dusk);
		else this.direction.lerpVectors(DIRECTIONS.dusk, DIRECTIONS.day, (d - MACHI_DAYLIGHT.dusk) / (1 - MACHI_DAYLIGHT.dusk));
		this.direction.normalize();
		this.moon.position.copy(this.direction).multiplyScalar(LIGHT_DISTANCE);
		if (this.direction.distanceTo(this.shadowDirection) > SHADOW_REDRAW_STEP) {
			this.shadowDirection.copy(this.direction);
			this.invalidateShadows();
		}
		this.hemi.intensity = frame.hemiIntensity * (1 + 1.5 * frame.flash);
		this.moon.intensity = frame.sunIntensity * (1 + 1.2 * frame.flash);
	}
	/** 下一帧重画阴影图。 */
	invalidateShadows() {
		this.moon.shadow.needsUpdate = true;
	}
	/** 太阳方向停在中间值上时，补一次精确的阴影。 */
	settleShadows() {
		if (this.direction.equals(this.shadowDirection)) return;
		this.shadowDirection.copy(this.direction);
		this.invalidateShadows();
	}
	/** 0 是不投阴影（画质里关了阴影；会重编一次着色器，只在改设置时发生）。 */
	setShadowMapSize(size) {
		const cast = size > 0;
		if (this.moon.castShadow !== cast) {
			this.moon.castShadow = cast;
			this.invalidateShadows();
		}
		if (!cast || this.moon.shadow.mapSize.x === size) return;
		this.moon.shadow.mapSize.set(size, size);
		this.moon.shadow.map?.dispose();
		this.moon.shadow.map = null;
		this.invalidateShadows();
	}
	dispose() {
		this.moon.shadow.map?.dispose();
	}
};
//#endregion
//#region src/components/visualizer/machi/engine/actors/schedules.ts
/** 车速（米/秒，约 23 km/h：住宅区里的车速）。 */
var MACHI_CAR_SPEED = 6.5;
var CAR_WINDOW = 9.5;
var laneLength = (lane) => Math.hypot(lane.to[0] - lane.from[0], lane.to[1] - lane.from[1]);
/** 时刻 time（氛围时钟）路上的车：没有就是 null。chance 是每个窗口有车的概率。 */
var resolveMachiCar = (time, seed, lanes, chance = .62) => {
	if (lanes.length === 0) return null;
	const key = hashVisualizerSeed(`car:${seed}`);
	const window = Math.floor(time / CAR_WINDOW);
	for (const index of [window, window - 1]) {
		if (visualizerHash01(key, index, 17) > chance) continue;
		const local = time - (index * CAR_WINDOW + visualizerHash01(key, index, 34) * (CAR_WINDOW * .5));
		const lane = Math.floor(visualizerHash01(key, index, 51) * lanes.length);
		if (local < 0 || local > laneLength(lanes[lane]) / 6.5) continue;
		return {
			lane,
			distance: local * MACHI_CAR_SPEED,
			colorIndex: Math.floor(visualizerHash01(key, index, 68) * 1e3)
		};
	}
	return null;
};
var fontSpec = (font, px) => `${font.weight} ${px.toFixed(1)}px ${font.stack}`;
var measureContext = null;
/** 按参考字号量字宽（缓存在这一个字体上）。 */
var createMachiMeasure = (font) => {
	if (!measureContext) measureContext = document.createElement("canvas").getContext("2d");
	const cache = /* @__PURE__ */ new Map();
	const spec = fontSpec(font, 100);
	return (text) => {
		if (!text) return 0;
		let width = cache.get(text);
		if (width === void 0) {
			measureContext.font = spec;
			width = measureContext.measureText(text).width;
			if (cache.size > 4e3) cache.clear();
			cache.set(text, width);
		}
		return width;
	};
};
var createCanvas = (width, height) => {
	const canvas = document.createElement("canvas");
	canvas.width = width;
	canvas.height = height;
	return canvas;
};
var context2d = (canvas) => canvas.getContext("2d");
/** 一个主题图标，画成线稿（stroke），放在 (x, y) 起、边长 size 的方框里。 */
var drawIcon = (context, name, fallbacks, x, y, size, color, lineWidth = 2.2) => {
	const node = [name, ...fallbacks].map((candidate) => candidate ? resolveLucideIconNode(candidate) : null).find(Boolean);
	context.save();
	context.translate(x, y);
	context.scale(size / 24, size / 24);
	context.lineCap = "round";
	context.lineJoin = "round";
	context.strokeStyle = color;
	context.lineWidth = lineWidth;
	if (node) context.stroke(lucideIconPath2d(node));
	else {
		context.beginPath();
		context.arc(12, 12, 8, 0, Math.PI * 2);
		context.stroke();
	}
	context.restore();
};
/** 霓虹灯管写字（描边）：外面一圈光晕（同色），里面一道近白的芯。 */
var strokeNeonText = (context, text, x, y, color, glow) => {
	context.shadowColor = color;
	context.shadowBlur = glow;
	context.strokeStyle = color;
	context.lineWidth = glow * .45;
	context.strokeText(text, x, y);
	context.shadowBlur = glow * .4;
	context.strokeStyle = "#ffffff";
	context.lineWidth = glow * .14;
	context.strokeText(text, x, y);
	context.shadowBlur = 0;
};
/** 把一段字缩到 maxWidth 以内的字号。 */
var fitFont = (context, font, text, maxWidth, maxPx, minPx = 8) => {
	let px = maxPx;
	context.font = fontSpec(font, px);
	const width = context.measureText(text).width;
	if (width > maxWidth) px = Math.max(minPx, px * maxWidth / width);
	context.font = fontSpec(font, px);
	return px;
};
/** 按宽度折行（中日韩逐字，拉丁按词），最多 maxLines 行，超出的末行加省略号。 */
var wrapText = (context, text, maxWidth, maxLines) => {
	const units = text.match(/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]|[^\s\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]+\s*|\s+/gu) ?? [];
	const lines = [];
	let current = "";
	units.forEach((unit) => {
		const next = current + unit;
		if (current && context.measureText(next.trimEnd()).width > maxWidth) {
			lines.push(current.trimEnd());
			current = unit.trimStart();
		} else current = next;
	});
	if (current.trim()) lines.push(current.trimEnd());
	if (lines.length > maxLines) {
		const kept = lines.slice(0, maxLines);
		let last = kept[maxLines - 1];
		while (last.length > 1 && context.measureText(`${last}…`).width > maxWidth) last = last.slice(0, -1);
		kept[maxLines - 1] = `${last}…`;
		return kept;
	}
	return lines;
};
/** 广告屏字面：canvas 上半张是未唱的字，下半张是唱到的字（着色器按点亮位置在两者之间切）。 */
var paintMachiBoard = (canvas, paint) => {
	const context = context2d(canvas);
	const half = canvas.height / 2;
	context.clearRect(0, 0, canvas.width, canvas.height);
	context.textBaseline = "middle";
	context.textAlign = "left";
	const { layout, font } = paint;
	const scaleY = half / layout.height;
	const scaleX = canvas.width / layout.width;
	layout.rows.forEach((row, rowIndex) => {
		const px = row.fontPx;
		context.font = fontSpec(font, px * scaleX);
		row.glyphs.forEach((glyph) => {
			const x = glyph.x0 * scaleX;
			const y = row.centerY * scaleY;
			const keyword = paint.keywordRanges.find((range) => glyph.offset >= range.startOffset && glyph.offset < range.endOffset);
			context.fillStyle = paint.card && rowIndex === 0 ? paint.lit : paint.unlit;
			context.fillText(glyph.text, x, y);
			const color = paint.card ? rowIndex === 0 ? paint.lit : paint.unlit : keyword?.color ?? paint.lit;
			context.fillStyle = color;
			context.fillText(glyph.text, x, y + half);
		});
	});
};
/** LED 跑马灯的字条：黑底白字一长条，着色器按点阵采样、着 LED 色、横向滚动。返回字条的实际宽度（像素）。 */
var paintMachiLedStrip = (canvas, font, text) => {
	const context = context2d(canvas);
	const { width, height } = canvas;
	context.fillStyle = "#000000";
	context.fillRect(0, 0, width, height);
	context.textBaseline = "middle";
	context.textAlign = "left";
	context.fillStyle = "#ffffff";
	context.font = fontSpec(font, fitFont(context, font, text, width * .94, height * .78, height * .4));
	const used = Math.min(width, context.measureText(text).width + height * 3);
	context.fillText(text, height * 1.5, height * .54);
	return used;
};
//#endregion
//#region src/components/visualizer/machi/engine/actors/nobori.ts
var FLAG = {
	width: .46,
	height: 1.5,
	bottom: .62
};
var WAVE_SEGMENTS = 10;
var WAVE_PARS = `
uniform float uTime;
uniform float uWind;
uniform float uPhase;
`;
var WAVE_VERTEX = `
// 布面沿本地 +x 从旗杆往外，离旗杆越远摆幅越大。
float kFlagU = clamp(position.x / ${FLAG.width.toFixed(3)}, 0.0, 1.0);
float kWave = sin(position.x * 7.0 - uTime * (3.2 + uWind * 2.0) + uPhase + position.y * 1.3)
    + 0.4 * sin(position.x * 13.0 - uTime * 5.1 + uPhase * 1.7);
transformed.z += kWave * kFlagU * (0.035 + 0.05 * uWind);
transformed.x -= abs(kWave) * kFlagU * 0.012;
`;
/** 竖排写字：中日韩逐字竖排，拉丁字转 90° 顺着写；放不下就缩字。 */
var drawVertical = (context, font, text, x, top, bottom, maxWidth) => {
	const chars = Array.from(text.trim() || " ");
	const latin = !/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]/u.test(text);
	const available = bottom - top;
	context.textAlign = "center";
	context.textBaseline = "middle";
	if (latin) {
		let px = maxWidth * .8;
		context.font = fontSpec(font, px);
		const width = context.measureText(text).width;
		if (width > available) px = px * available / width;
		context.font = fontSpec(font, px);
		context.save();
		context.translate(x, (top + bottom) / 2);
		context.rotate(Math.PI / 2);
		context.fillText(text, 0, 0);
		context.restore();
		return;
	}
	const px = Math.min(maxWidth * .82, available / chars.length / 1.04);
	context.font = fontSpec(font, px);
	const step = px * 1.04;
	const start = top + (available - step * chars.length) / 2 + step / 2;
	chars.forEach((char, index) => context.fillText(char, x, start + index * step));
};
var MachiNobori = class {
	constructor(materials, spots) {
		this.group = new Group();
		this.flags = [];
		this.uniforms = {
			uTime: { value: 0 },
			uWind: { value: .5 }
		};
		this.geometries = [];
		this.group.name = "Nobori";
		const cloth = new PlaneGeometry(FLAG.width, FLAG.height, WAVE_SEGMENTS, 4).translate(FLAG.width / 2, FLAG.height / 2, 0);
		const pole = new CylinderGeometry(.018, .022, FLAG.bottom + FLAG.height + .12, 6).translate(0, (FLAG.bottom + FLAG.height + .12) / 2, 0);
		const bar = new CylinderGeometry(.012, .012, FLAG.width + .04, 5).rotateZ(Math.PI / 2).translate(FLAG.width / 2, 0, 0);
		const base = new CylinderGeometry(.14, .16, .12, 10).translate(0, .06, 0);
		this.geometries.push(cloth, pole, bar, base);
		const poleMaterial = materials.toon("white");
		const baseMaterial = materials.toon("darkMetal");
		spots.forEach((spot, index) => {
			const canvas = createCanvas(128, 416);
			const texture = new CanvasTexture(canvas);
			texture.colorSpace = SRGBColorSpace;
			texture.anisotropy = 4;
			this.flags.push({
				canvas,
				texture
			});
			const material = materials.track(new MeshToonMaterial({
				map: texture,
				gradientMap: materials.gradient,
				side: 2
			}));
			material.emissive.setScalar(.18);
			material.emissiveMap = texture;
			const phase = index * 1.9;
			material.onBeforeCompile = (shader) => {
				Object.assign(shader.uniforms, this.uniforms, { uPhase: { value: phase } });
				shader.vertexShader = shader.vertexShader.replace("#include <common>", `#include <common>\n${WAVE_PARS}`).replace("#include <begin_vertex>", `#include <begin_vertex>\n${WAVE_VERTEX}`);
			};
			material.customProgramCacheKey = () => `machi-nobori-${index}`;
			const flag = new Group();
			flag.name = `Nobori${index}`;
			const clothMesh = new Mesh(cloth, material);
			clothMesh.position.y = FLAG.bottom;
			clothMesh.castShadow = false;
			const poleMesh = new Mesh(pole, poleMaterial);
			const barMesh = new Mesh(bar, poleMaterial);
			barMesh.position.y = FLAG.bottom + FLAG.height + .01;
			const baseMesh = new Mesh(base, baseMaterial);
			flag.add(clothMesh, poleMesh, barMesh, baseMesh);
			flag.position.set(spot.x, spot.y, spot.z);
			flag.rotation.y = spot.rotationY;
			this.group.add(flag);
		});
	}
	/** 换歌 / 换主题时重画所有旗。 */
	paint(paint) {
		this.flags.forEach((flag, index) => {
			const content = paint.faces[index % paint.faces.length];
			const context = flag.canvas.getContext("2d");
			const { width, height } = flag.canvas;
			context.fillStyle = content.background;
			context.fillRect(0, 0, width, height);
			context.fillStyle = "rgba(255,255,255,0.85)";
			context.fillRect(0, height * .03, width, height * .012);
			context.fillRect(0, height * .955, width, height * .012);
			context.fillStyle = "rgba(0,0,0,0.18)";
			context.fillRect(0, 0, width * .08, height);
			context.fillStyle = content.ink;
			let top = height * .07;
			if (content.icon) {
				const size = width * .62;
				drawIcon(context, content.icon, paint.fallbacks, (width - size) / 2 + width * .03, top, size, content.ink, 2.2);
				top += size + height * .03;
			}
			drawVertical(context, paint.font, content.text, width * .53, top, height * .93, width);
			flag.texture.needsUpdate = true;
		});
	}
	update(time, wind) {
		this.uniforms.uTime.value = time;
		this.uniforms.uWind.value = wind;
	}
	dispose() {
		this.flags.forEach((flag) => flag.texture.dispose());
		this.geometries.forEach((geometry) => geometry.dispose());
	}
};
//#endregion
//#region src/components/visualizer/machi/engine/geometry/shapes.ts
var activeCache = /* @__PURE__ */ new Map();
var sharedGeometries = /* @__PURE__ */ new WeakSet();
/** 在 cache 上同步地建一段几何。 */
var withGeometryCache = (cache, build) => {
	const previous = activeCache;
	activeCache = cache;
	try {
		return build();
	} finally {
		activeCache = previous;
	}
};
/** 轻微圆角的盒子（默认 3cm），避免盒子堆叠的生硬边。 */
var roundedBox = (width, height, depth, radius = .03, segments = 2) => {
	const r = Math.min(radius, width / 2 - .001, height / 2 - .001, depth / 2 - .001);
	const key = `${width.toFixed(3)}:${height.toFixed(3)}:${depth.toFixed(3)}:${r.toFixed(3)}:${segments}`;
	let geometry = activeCache.get(key);
	if (!geometry) {
		geometry = r > .004 ? new RoundedBoxGeometry(width, height, depth, segments, r) : new BoxGeometry(width, height, depth);
		activeCache.set(key, geometry);
		sharedGeometries.add(geometry);
	}
	return geometry;
};
var mesh = (geometry, material, options = {}) => {
	const result = new Mesh(geometry, material);
	result.name = options.name ?? "";
	result.castShadow = options.castShadow ?? true;
	result.receiveShadow = options.receiveShadow ?? true;
	if (options.dynamic) result.userData.dynamic = true;
	return result;
};
/** 按“底面中心”放一个盒子：x、z 是中心，y 是底面高度。 */
var boxAt = (material, size, at, options = {}) => {
	const [width, height, depth] = size;
	const result = mesh(roundedBox(width, height, depth, options.radius ?? .03), material, options);
	result.position.set(at[0], at[1] + height / 2, at[2]);
	if (options.rotationY) result.rotation.y = options.rotationY;
	return result;
};
/** 两个角点围出的盒子（x0..x1、y0..y1、z0..z1）。 */
var boxSpan = (material, x0, x1, y0, y1, z0, z1, options = {}) => boxAt(material, [
	Math.abs(x1 - x0),
	Math.abs(y1 - y0),
	Math.abs(z1 - z0)
], [
	(x0 + x1) / 2,
	Math.min(y0, y1),
	(z0 + z1) / 2
], options);
/** 竖直圆柱（底面在 y）。 */
var cylinderAt = (material, radius, height, at, options = {}) => {
	const result = mesh(new CylinderGeometry(options.radiusTop ?? radius, radius, height, options.segments ?? 12), material, options);
	result.position.set(at[0], at[1] + height / 2, at[2]);
	return result;
};
/** 两点之间的一根管子（支架、扶手、车架）。 */
var tubeBetween = (material, from, to, radius, options = {}) => {
	const length = from.distanceTo(to);
	const result = mesh(new CylinderGeometry(radius, radius, length, options.segments ?? 8), material, options);
	result.position.copy(from).add(to).multiplyScalar(.5);
	result.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), to.clone().sub(from).normalize());
	return result;
};
/** 下垂的电线：两点之间的抛物线近似悬链线，下垂量 sag 米。 */
var sagWire = (material, from, to, sag, radius = .012) => {
	const points = [];
	const steps = 16;
	for (let index = 0; index <= steps; index += 1) {
		const t = index / steps;
		const point = from.clone().lerp(to, t);
		point.y -= sag * 4 * t * (1 - t);
		points.push(point);
	}
	return mesh(new TubeGeometry(new CatmullRomCurve3(points), 24, radius, 4, false), material, {
		castShadow: false,
		receiveShadow: false
	});
};
var group = (name, ...children) => {
	const result = new Group();
	result.name = name;
	children.forEach((child) => result.add(child));
	return result;
};
/** 统一成 position / normal / uv（有顶点色的再加 color）的非索引几何，才能合在一起。 */
var normalizeForMerge = (geometry, matrix) => {
	const result = geometry.index ? geometry.toNonIndexed() : geometry.clone();
	result.applyMatrix4(matrix);
	Object.keys(result.attributes).forEach((name) => {
		if (name !== "position" && name !== "normal" && name !== "uv" && name !== "color") result.deleteAttribute(name);
	});
	if (!result.attributes.normal) result.computeVertexNormals();
	if (!result.attributes.uv) {
		const count = result.attributes.position.count;
		result.setAttribute("uv", new Float32BufferAttribute(new Float32Array(count * 2), 2));
	}
	result.morphAttributes = {};
	result.clearGroups();
	return result;
};
/**
* 静态合批：把 root 下每个直接子 Group 里静止的普通网格按材质（和投影 / 受影设置）合成一个网格，挂回那个 Group。
* 会动的件（userData.dynamic）、InstancedMesh、透明件以外的特殊网格都留着原样。名字留在 Group 上，结构仍然可读。
*/
var bakeStatic = (root) => {
	root.updateMatrixWorld(true);
	root.children.forEach((top) => {
		const inverse = new Matrix4().copy(top.matrixWorld).invert();
		const buckets = /* @__PURE__ */ new Map();
		const removals = [];
		top.traverse((object) => {
			if (!(object instanceof Mesh) || object instanceof InstancedMesh) return;
			if (object.userData.dynamic || Array.isArray(object.material)) return;
			let ancestor = object.parent;
			while (ancestor && ancestor !== top) {
				if (ancestor.userData.dynamic) return;
				ancestor = ancestor.parent;
			}
			const material = object.material;
			const key = `${material.uuid}:${object.castShadow ? 1 : 0}:${object.receiveShadow ? 1 : 0}:${object.layers.mask}`;
			let bucket = buckets.get(key);
			if (!bucket) {
				bucket = {
					material,
					cast: object.castShadow,
					receive: object.receiveShadow,
					layers: object.layers.mask,
					parts: []
				};
				buckets.set(key, bucket);
			}
			const local = new Matrix4().multiplyMatrices(inverse, object.matrixWorld);
			bucket.parts.push(normalizeForMerge(object.geometry, local));
			removals.push(object);
		});
		buckets.forEach((bucket) => {
			if (bucket.parts.length < 2) {
				bucket.parts.forEach((part) => part.dispose());
				return;
			}
			if (bucket.parts.some((part) => part.attributes.color)) bucket.parts.forEach((part) => {
				if (part.attributes.color) return;
				const count = part.attributes.position.count;
				part.setAttribute("color", new Float32BufferAttribute(new Float32Array(count * 3).fill(1), 3));
			});
			const merged = mergeGeometries(bucket.parts, false);
			bucket.parts.forEach((part) => part.dispose());
			if (!merged) return;
			const result = new Mesh(merged, bucket.material);
			result.name = `${top.name}:${bucket.material.name || "merged"}`;
			result.castShadow = bucket.cast;
			result.receiveShadow = bucket.receive;
			result.layers.mask = bucket.layers;
			result.matrixAutoUpdate = false;
			top.add(result);
		});
		removals.forEach((object) => {
			const key = `${object.material.uuid}:${object.castShadow ? 1 : 0}:${object.receiveShadow ? 1 : 0}:${object.layers.mask}`;
			const bucket = buckets.get(key);
			if (!bucket || bucket.parts.length < 2) return;
			object.removeFromParent();
			if (!sharedGeometries.has(object.geometry)) object.geometry.dispose();
		});
	});
};
//#endregion
//#region src/components/visualizer/machi/engine/actors/traffic.ts
var WHEEL_RADIUS$1 = .27;
/** 开过的车的车身尺寸（沿车长、车宽）：场景按它定路宽和车道。 */
var MACHI_TRAFFIC_CAR = {
	length: 3.3,
	width: 1.46
};
/** 车身颜色：白、银、黑、藏青、红，最后一个是出租车（黄、车顶灯）。 */
var CAR_COLORS$1 = [
	"#e8eaee",
	"#aeb5bf",
	"#25292f",
	"#22385f",
	"#b8322e",
	"#f0c23a"
];
var TAXI_INDEX = CAR_COLORS$1.length - 1;
/** 底座边缘的四个裁切面（只留 |x|、|z| ≤ 6 的部分）。 */
var createBaseClippingPlanes = (half = 6) => [
	new Plane(new Vector3(-1, 0, 0), half),
	new Plane(new Vector3(1, 0, 0), half),
	new Plane(new Vector3(0, 0, -1), half),
	new Plane(new Vector3(0, 0, 1), half)
];
/**
* 在材质的着色器里按 planes 裁掉底座外面的部分（three 的约定：distanceToPoint < 0 的一侧裁掉）。接在材质原有的
* onBeforeCompile 后面，程序缓存键另加一段，和不裁切的同类材质分开。车不投影，阴影图那一遍不用管。
*/
var clipToBase = (material, planes) => {
	const uniform = { value: planes.map((plane) => new Vector4(plane.normal.x, plane.normal.y, plane.normal.z, plane.constant)) };
	const previous = material.onBeforeCompile;
	const previousKey = material.customProgramCacheKey;
	material.onBeforeCompile = (shader, renderer) => {
		previous.call(material, shader, renderer);
		shader.uniforms.uMachiBaseClip = uniform;
		shader.vertexShader = shader.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vMachiBaseClip;").replace("#include <project_vertex>", "#include <project_vertex>\nvMachiBaseClip = (modelMatrix * vec4(transformed, 1.0)).xyz;");
		shader.fragmentShader = shader.fragmentShader.replace("#include <common>", `#include <common>
varying vec3 vMachiBaseClip;
uniform vec4 uMachiBaseClip[${planes.length}];`).replace("#include <clipping_planes_fragment>", `#include <clipping_planes_fragment>
for (int i = 0; i < ${planes.length}; i++) {
    if (dot(uMachiBaseClip[i].xyz, vMachiBaseClip) + uMachiBaseClip[i].w < 0.0) discard;
}`);
	};
	material.customProgramCacheKey = () => `${previousKey.call(material)}:machi-base-clip`;
	return material;
};
/** 柔边的椭圆贴图：脚下阴影、前灯光斑共用。 */
var createSoftEllipseTexture = (forward = false) => {
	const size = 128;
	const canvas = document.createElement("canvas");
	canvas.width = size;
	canvas.height = size;
	const context = canvas.getContext("2d");
	const image = context.createImageData(size, size);
	for (let y = 0; y < size; y += 1) for (let x = 0; x < size; x += 1) {
		const u = (x + .5) / size * 2 - 1;
		const v = (y + .5) / size * 2 - 1;
		const d = Math.hypot(u, v);
		const bias = forward ? .45 + .55 * (1 - (u + 1) / 2) : 1;
		const value = Math.round(255 * Math.max(0, 1 - d) ** 1.6 * bias);
		const index = (y * size + x) * 4;
		image.data[index] = value;
		image.data[index + 1] = value;
		image.data[index + 2] = value;
		image.data[index + 3] = forward ? 255 : value;
	}
	context.putImageData(image, 0, 0);
	const texture = new CanvasTexture(canvas);
	texture.colorSpace = "";
	return texture;
};
var MachiTraffic = class {
	constructor(materials, blend, clipping, lanes, roadY) {
		this.blend = blend;
		this.lanes = lanes;
		this.roadY = roadY;
		this.group = new Group();
		this.car = new Group();
		this.wheels = [];
		this.textures = [];
		this.geometries = [];
		this.colorIndex = -1;
		this.active = false;
		this.group.name = "Traffic";
		const clip = (material) => materials.track(clipToBase(material, clipping));
		this.body = clip(materials.snowy(new MeshToonMaterial({
			color: CAR_COLORS$1[0],
			gradientMap: materials.gradient
		}), MACHI_GLOSS.paint));
		const glass = clip(materials.snowy(new MeshToonMaterial({
			color: "#1a2130",
			gradientMap: materials.gradient
		}), MACHI_GLOSS.glass));
		const rubber = clip(materials.snowy(new MeshToonMaterial({
			color: "#15171c",
			gradientMap: materials.gradient
		})));
		this.headlight = clip(new MeshBasicMaterial({ color: 16777215 }));
		this.taillight = clip(new MeshBasicMaterial({ color: 16777215 }));
		const lampMaterial = clip(new MeshBasicMaterial({ color: new Color(1.6, 1.25, .6) }));
		const shadowTexture = createSoftEllipseTexture();
		const poolTexture = createSoftEllipseTexture(true);
		this.textures.push(shadowTexture, poolTexture);
		const shadow = clip(new MeshBasicMaterial({
			color: 0,
			alphaMap: shadowTexture,
			transparent: true,
			opacity: .55,
			depthWrite: false
		}));
		this.pool = clip(new MeshBasicMaterial({
			map: poolTexture,
			transparent: true,
			blending: 2,
			depthWrite: false
		}));
		const part = (geometry, material, x, y, z, name) => {
			const mesh = new Mesh(geometry, material);
			mesh.position.set(x, y, z);
			mesh.name = name;
			this.car.add(mesh);
			return mesh;
		};
		part(roundedBox(MACHI_TRAFFIC_CAR.length, .56, MACHI_TRAFFIC_CAR.width, .15), this.body, 0, .5, 0, "Body");
		part(roundedBox(1.92, .5, 1.32, .13), glass, -.22, 1.02, 0, "Cabin");
		part(roundedBox(1.78, .08, 1.36, .04), this.body, -.22, 1.3, 0, "Roof");
		this.taxiLamp = part(roundedBox(.36, .14, .2, .03), lampMaterial, -.2, 1.41, 0, "TaxiLamp");
		[-1, 1].forEach((side) => {
			const head = part(roundedBox(.06, .13, .32, .02), this.headlight, 1.64, .6, side * .48, "Headlight");
			const tail = part(roundedBox(.06, .12, .26, .02), this.taillight, -1.64, .64, side * .52, "Taillight");
			head.layers.enable(1);
			tail.layers.enable(1);
		});
		const wheelGeometry = new CylinderGeometry(WHEEL_RADIUS$1, WHEEL_RADIUS$1, .2, 14);
		wheelGeometry.rotateX(Math.PI / 2);
		this.geometries.push(wheelGeometry);
		[
			[1.05, .66],
			[1.05, -.66],
			[-1.05, .66],
			[-1.05, -.66]
		].forEach(([x, z]) => {
			this.wheels.push(part(wheelGeometry, rubber, x, WHEEL_RADIUS$1, z, "Wheel"));
		});
		const shadowGeometry = new PlaneGeometry(3.7, 1.9);
		shadowGeometry.rotateX(-Math.PI / 2);
		const poolGeometry = new PlaneGeometry(3.6, 2.4);
		poolGeometry.rotateX(-Math.PI / 2);
		this.geometries.push(shadowGeometry, poolGeometry);
		const shadowMesh = part(shadowGeometry, shadow, 0, .004, 0, "Shadow");
		shadowMesh.renderOrder = 1;
		const poolMesh = part(poolGeometry, this.pool, 3.4, .008, 0, "HeadlightPool");
		poolMesh.renderOrder = 1;
		this.car.children.forEach((child) => {
			child.castShadow = false;
			child.receiveShadow = false;
		});
		this.car.visible = false;
		this.group.add(this.car);
		this.syncColors();
	}
	syncColors() {
		this.headlight.color.copy(this.blend.get("streetLight")).multiplyScalar(3.2);
		this.taillight.color.copy(this.blend.get("stopRed")).multiplyScalar(2.6);
		this.pool.color.copy(this.blend.get("streetLight")).multiplyScalar(.3);
	}
	/** 按氛围时间摆车；没有车时藏起来。 */
	update(time, seed, chance) {
		const pass = resolveMachiCar(time, seed, this.lanes, chance);
		this.active = !!pass;
		this.car.visible = !!pass;
		if (!pass) return;
		const lane = this.lanes[pass.lane];
		const dx = lane.to[0] - lane.from[0];
		const dz = lane.to[1] - lane.from[1];
		const length = Math.hypot(dx, dz);
		const t = pass.distance / length;
		this.car.position.set(lane.from[0] + dx * t, this.roadY, lane.from[1] + dz * t);
		this.car.rotation.y = Math.atan2(-dz, dx);
		this.wheels.forEach((wheel) => {
			wheel.rotation.z = -pass.distance / WHEEL_RADIUS$1;
		});
		const colorIndex = pass.colorIndex % CAR_COLORS$1.length;
		if (colorIndex !== this.colorIndex) {
			this.colorIndex = colorIndex;
			this.body.color.set(CAR_COLORS$1[colorIndex]);
			this.taxiLamp.visible = colorIndex === TAXI_INDEX;
		}
	}
	dispose() {
		this.textures.forEach((texture) => texture.dispose());
		this.geometries.forEach((geometry) => geometry.dispose());
	}
};
//#endregion
//#region src/components/visualizer/machi/engine/fx/lightCones.ts
var VERTEX$3 = `
varying vec2 vUv;
varying vec3 vNormalView;
varying vec3 vViewDir;
varying vec3 vWorld;
attribute float aGain;
varying float vGain;
void main() {
    vUv = uv;
    vGain = aGain;
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorld = world.xyz;
    vec4 view = viewMatrix * world;
    vNormalView = normalize(normalMatrix * normal);
    // 正交投影：视线方向处处一样。
    vViewDir = vec3(0.0, 0.0, 1.0);
    gl_Position = projectionMatrix * view;
}
`;
var FRAGMENT$3 = `
uniform vec3 uColor;
uniform float uTime;
uniform float uLevel;
varying vec2 vUv;
varying vec3 vNormalView;
varying vec3 vViewDir;
varying vec3 vWorld;
varying float vGain;
float cHash(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
float cNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(cHash(i), cHash(i + vec2(1.0, 0.0)), u.x), mix(cHash(i + vec2(0.0, 1.0)), cHash(i + vec2(1.0, 1.0)), u.x), u.y);
}
void main() {
    float facing = abs(dot(normalize(vNormalView), vViewDir));
    // 插值出来的 uv 可能是极小的负数，pow 的底必须夹到非负，否则 D3D 下得到 NaN，bloom 会把它铺满全屏。
    float axial = pow(clamp(vUv.y, 0.0, 1.0), 1.6);
    float haze = 0.7 + 0.6 * cNoise(vec2(vWorld.x * 1.3 + vWorld.z, vWorld.y * 2.0 - uTime * 0.6));
    float alpha = facing * facing * axial * haze * vGain * uLevel;
    gl_FragColor = vec4(uColor * alpha, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
}
`;
/** 一个从 apex 指向 target 的开口圆锥（uv.y：灯头处为 1）。 */
var cone = (apex, target, radius, gain) => {
	const height = apex.distanceTo(target);
	const geometry = new ConeGeometry(radius, height, 20, 1, true);
	geometry.translate(0, -height / 2, 0);
	const direction = target.clone().sub(apex).normalize();
	const quaternion = new Quaternion().setFromUnitVectors(new Vector3(0, -1, 0), direction);
	geometry.applyQuaternion(quaternion);
	geometry.translate(apex.x, apex.y, apex.z);
	const count = geometry.getAttribute("position").count;
	geometry.setAttribute("aGain", new Float32BufferAttribute(new Float32Array(count).fill(gain), 1));
	return geometry;
};
var MachiLightCones = class {
	constructor(materials, blend, cones, colorKey = "streetLight") {
		this.blend = blend;
		this.colorKey = colorKey;
		const parts = cones.map((spec) => cone(spec.apex, spec.target, spec.radius, spec.gain));
		const geometry = parts.length === 1 ? parts[0] : mergeGeometries(parts, false);
		if (parts.length > 1) parts.forEach((part) => part.dispose());
		this.material = materials.track(new ShaderMaterial({
			vertexShader: VERTEX$3,
			fragmentShader: FRAGMENT$3,
			uniforms: {
				uColor: { value: new Color() },
				uTime: { value: 0 },
				uLevel: { value: .55 }
			},
			transparent: true,
			depthWrite: false,
			blending: 2,
			side: 2
		}));
		this.mesh = new Mesh(geometry, this.material);
		this.mesh.name = "LightCones";
		this.mesh.renderOrder = 6;
		this.syncColors();
	}
	syncColors() {
		this.material.uniforms.uColor.value.copy(this.blend.get(this.colorKey));
	}
	update(time, level) {
		this.material.uniforms.uTime.value = time;
		this.material.uniforms.uLevel.value = .55 * level;
	}
	dispose() {
		this.mesh.geometry.dispose();
	}
};
//#endregion
//#region src/components/visualizer/machi/engine/fx/steam.ts
var VERTEX$2 = `
uniform float uTime;
uniform vec2 uWind;
attribute vec4 aSource; // xyz 出气口，w 周期
attribute vec2 aSeed;   // 相位、大小
varying vec2 vUv;
varying float vFade;
varying float vSeed;
void main() {
    float life = fract(uTime / aSource.w + aSeed.x);
    float rise = life * 1.6;
    vec3 center = aSource.xyz + vec3(uWind.x * life * 1.8 + sin(life * 6.0 + aSeed.x * 20.0) * 0.08, rise, uWind.y * life * 1.8);
    float size = (0.25 + life * 0.9) * aSeed.y;
    vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
    vec3 up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
    vec3 world = center + (right * position.x + up * position.y) * size;
    vUv = uv;
    vFade = smoothstep(0.0, 0.15, life) * (1.0 - smoothstep(0.55, 1.0, life));
    vSeed = aSeed.x * 31.0;
    gl_Position = projectionMatrix * viewMatrix * vec4(world, 1.0);
}
`;
var FRAGMENT$2 = `
uniform vec3 uColor;
uniform float uTime;
varying vec2 vUv;
varying float vFade;
varying float vSeed;
float sHash(vec2 p) { return fract(sin(dot(p, vec2(12.7, 61.3))) * 43758.5453); }
float sNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(sHash(i), sHash(i + vec2(1.0, 0.0)), u.x), mix(sHash(i + vec2(0.0, 1.0)), sHash(i + vec2(1.0, 1.0)), u.x), u.y);
}
void main() {
    vec2 c = vUv - 0.5;
    float shape = 1.0 - smoothstep(0.15, 0.5, length(c));
    float puff = sNoise(vUv * 3.0 + vec2(vSeed, uTime * 0.2)) * 0.6 + sNoise(vUv * 6.5 - vec2(uTime * 0.3, vSeed)) * 0.4;
    float alpha = shape * smoothstep(0.25, 0.75, puff) * vFade;
    gl_FragColor = vec4(uColor * alpha, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
}
`;
var MachiSteam = class {
	constructor(materials, blend, sources) {
		this.blend = blend;
		const quad = new PlaneGeometry(1, 1);
		const geometry = new InstancedBufferGeometry();
		geometry.index = quad.index;
		geometry.setAttribute("position", quad.getAttribute("position"));
		geometry.setAttribute("uv", quad.getAttribute("uv"));
		const source = [];
		const seeds = [];
		sources.forEach((item) => {
			for (let index = 0; index < item.puffs; index += 1) {
				source.push(item.position.x, item.position.y, item.position.z, item.period);
				seeds.push(index / item.puffs, item.size * (.8 + .4 * (index * 7 % 5) / 5));
			}
		});
		geometry.setAttribute("aSource", new InstancedBufferAttribute(new Float32Array(source), 4));
		geometry.setAttribute("aSeed", new InstancedBufferAttribute(new Float32Array(seeds), 2));
		geometry.instanceCount = seeds.length / 2;
		this.material = materials.track(new ShaderMaterial({
			vertexShader: VERTEX$2,
			fragmentShader: FRAGMENT$2,
			uniforms: {
				uTime: { value: 0 },
				uWind: { value: new Vector2() },
				uColor: { value: new Color() }
			},
			transparent: true,
			depthWrite: false,
			blending: 2
		}));
		this.mesh = new Mesh(geometry, this.material);
		this.mesh.name = "Steam";
		this.mesh.frustumCulled = false;
		this.mesh.renderOrder = 6;
		this.syncColors();
	}
	syncColors() {
		this.material.uniforms.uColor.value.copy(this.blend.get("skyBottom")).lerp(new Color(14542578), .5).multiplyScalar(.32);
	}
	update(time, wind) {
		this.material.uniforms.uTime.value = time;
		this.material.uniforms.uWind.value.copy(wind);
	}
	dispose() {
		this.mesh.geometry.dispose();
	}
};
//#endregion
//#region src/components/visualizer/machi/scenes/konbini/layout.ts
var DEG$3 = Math.PI / 180;
/** 底座：12m 见方、0.6m 厚，顶面就是路面。 */
var BASE = {
	half: 6,
	depth: .6,
	radius: .12
};
/** 各层地面的高度。 */
var LEVEL$2 = {
	road: 0,
	lot: .12,
	floor: .16
};
/** 两条路：前面（+z）一条沿 x，右面（+x）一条沿 z，在前右角相交；路外侧各有一条窄人行道到底座边。 */
var ROAD$1 = {
	inner: 2.2,
	outer: 5.5,
	curbWidth: .16,
	edgeLineInset: .24
};
/** 便利店：占后左象限；前面、右面前段是落地玻璃，右面后段和后墙、左墙是实墙。 */
var STORE = {
	x0: -5.4,
	x1: .8,
	z0: -5.4,
	z1: .4,
	wall: .18,
	wallHeight: 3.2,
	roofTop: 3.42,
	parapetTop: 3.62,
	overhang: .12,
	/** 右面玻璃到这里为止，往后是实墙（后场、贩卖机靠着它）。 */
	rightGlassEnd: -2.6,
	/** 前面左端的实墙垛。 */
	frontPillarEnd: -4.6,
	glassBottom: .24,
	glassTop: 2.5
};
/** 自动门（前面靠右，两扇对开）。 */
var DOOR = {
	x0: -1.3,
	x1: .5,
	height: 2.2,
	panelWidth: .92,
	slide: .86
};
/** 店招带：绕前面与右面一圈，挂在玻璃上沿与屋顶之间。 */
var FASCIA = {
	y0: 2.6,
	y1: 3.28,
	depth: .16
};
/** 屋顶的三面广告塔：三角柱，一面正对默认视线，另两面在 ±120°；转到限角边上时侧面接手。 */
var BOARD = {
	cx: -2.2,
	cz: -2.65,
	faceWidth: 5.6,
	faceHeight: 2.3,
	y0: 4,
	/** 正面法线的方位角（与默认镜头一致）。 */
	azimuth: 45 * DEG$3
};
/** 默认视角：从前右斜俯视（方位角按 three 的球坐标，从 +z 转向 +x）；整座底座框进去是缩放 1，默认再拉近一些。 */
var KONBINI_VIEW = {
	azimuth: 45 * DEG$3,
	elevation: 31 * DEG$3,
	zoom: 1.58
};
/** 道具的位置。 */
var PROPS = {
	utilityPole: {
		x: -5.3,
		z: 1.96,
		height: 7.6
	},
	streetLamp: {
		x: 5.74,
		z: -1.2,
		height: 5.2,
		arm: 1.3
	},
	pylon: {
		x: 1.62,
		z: -5.4,
		height: 4.6
	},
	curveMirror: {
		x: -1.2,
		z: 5.74,
		height: 2.7
	},
	stopSign: {
		x: 1.95,
		z: 5.74,
		height: 2.4
	},
	vending: {
		x: .82,
		z: [-3.25, -4.3],
		width: 1,
		depth: .74,
		height: 1.83
	},
	bikeSlots: [{
		x: -4.5,
		z: 1.32
	}, {
		x: -2.85,
		z: 1.36
	}],
	trash: {
		x: -3.55,
		z: .68
	},
	umbrellaStand: {
		x: -1.62,
		z: .68
	},
	aFrame: {
		x: .95,
		z: 1.15
	},
	groundAc: {
		x: -5.7,
		z: [-2, -3.1]
	},
	roofAc: [{
		x: -.1,
		z: -4.75
	}, {
		x: -4.85,
		z: -.35
	}]
};
//#endregion
//#region src/components/visualizer/machi/engine/geometry/plinth.ts
/** 底座：12m 见方、0.6m 厚，顶面就是路面（y = 0）。 */
var MACHI_BASE = {
	half: 6,
	depth: .6,
	radius: .12
};
/** 台座：三层土石加一圈深色底框，四角圆。 */
var buildMachiPlinth = (materials) => {
	const size = MACHI_BASE.half * 2;
	const parts = [
		{
			role: "plinthTop",
			y0: -.1,
			y1: 0,
			inset: 0
		},
		{
			role: "plinthMid",
			y0: -.3,
			y1: -.1,
			inset: .012
		},
		{
			role: "plinthLow",
			y0: -.52,
			y1: -.3,
			inset: .006
		}
	].map((layer) => {
		const width = size - layer.inset * 2;
		const part = mesh(roundedBox(width, layer.y1 - layer.y0, width, MACHI_BASE.radius, 3), materials.toon(layer.role), { name: `Plinth/${layer.role}` });
		part.position.set(0, (layer.y0 + layer.y1) / 2, 0);
		return part;
	});
	const trim = mesh(roundedBox(size + .08, .1, size + .08, MACHI_BASE.radius + .04, 3), materials.toon("plinthTrim"), { name: "Plinth/trim" });
	trim.position.set(0, -MACHI_BASE.depth + .05, 0);
	return group("Base/Plinth", ...parts, trim);
};
var SURFACE_LIFT = .002;
/** 沿 x、z 的一片平板顶面（x0..x1、z0..z1，高 y）：会换成湿地面材质，所以是动的件、不合批。 */
var machiSurface = (material, x0, x1, z0, z1, y, name) => {
	const geometry = new PlaneGeometry(x1 - x0, z1 - z0, 1, 1);
	geometry.rotateX(-Math.PI / 2);
	const result = mesh(geometry, material, {
		name,
		castShadow: false,
		receiveShadow: true,
		dynamic: true
	});
	result.position.set((x0 + x1) / 2, y + SURFACE_LIFT, (z0 + z1) / 2);
	return result;
};
//#endregion
//#region src/components/visualizer/machi/scenes/konbini/base.ts
/** 店前场地与路对面人行道：抬高的混凝土板，四边是路缘石。 */
var buildLots = (materials) => {
	const h = BASE.half;
	const slabs = [
		[
			-h,
			ROAD$1.inner,
			-h,
			ROAD$1.inner
		],
		[
			ROAD$1.outer,
			h,
			-h,
			ROAD$1.inner
		],
		[
			-h,
			ROAD$1.inner,
			ROAD$1.outer,
			h
		],
		[
			ROAD$1.outer,
			h,
			ROAD$1.outer,
			h
		]
	];
	const concrete = materials.toon("concrete");
	const curb = materials.toon("curb");
	const parts = [];
	slabs.forEach(([x0, x1, z0, z1], index) => {
		parts.push(boxSpan(concrete, x0 + .002, x1 - .002, LEVEL$2.road, LEVEL$2.lot - .004, z0 + .002, z1 - .002, {
			radius: .01,
			name: `Lot/slab${index}`
		}));
	});
	const c = ROAD$1.curbWidth;
	const curbTop = LEVEL$2.lot + .012;
	[
		[
			-h,
			ROAD$1.inner,
			ROAD$1.inner - c,
			ROAD$1.inner
		],
		[
			ROAD$1.inner - c,
			ROAD$1.inner,
			-h,
			ROAD$1.inner
		],
		[
			ROAD$1.outer,
			h,
			ROAD$1.inner - c,
			ROAD$1.inner
		],
		[
			ROAD$1.outer,
			ROAD$1.outer + c,
			-h,
			ROAD$1.inner
		],
		[
			-h,
			ROAD$1.inner,
			ROAD$1.outer,
			ROAD$1.outer + c
		],
		[
			ROAD$1.inner - c,
			ROAD$1.inner,
			ROAD$1.outer,
			h
		],
		[
			ROAD$1.outer,
			h,
			ROAD$1.outer,
			ROAD$1.outer + c
		],
		[
			ROAD$1.outer,
			ROAD$1.outer + c,
			ROAD$1.outer,
			h
		]
	].forEach(([x0, x1, z0, z1], index) => {
		parts.push(boxSpan(curb, x0, x1, LEVEL$2.road, curbTop, z0, z1, {
			radius: .02,
			name: `Lot/curb${index}`
		}));
	});
	return group("Base/Lots", ...parts);
};
/** 斑马线、路边线、停止线：同一种白漆，一个 InstancedMesh。 */
var buildRoadPaint = (materials) => {
	const h = BASE.half;
	const bars = [];
	const crossA = {
		x0: .15,
		x1: 1.95
	};
	for (let z = ROAD$1.inner + .42; z < ROAD$1.outer - .3; z += .8) bars.push({
		x: (crossA.x0 + crossA.x1) / 2,
		z: z + .2,
		w: crossA.x1 - crossA.x0,
		d: .4
	});
	const crossB = {
		z0: -.95,
		z1: .85
	};
	for (let x = ROAD$1.inner + .42; x < ROAD$1.outer - .3; x += .8) bars.push({
		x: x + .2,
		z: (crossB.z0 + crossB.z1) / 2,
		w: .4,
		d: crossB.z1 - crossB.z0
	});
	const inset = ROAD$1.edgeLineInset;
	const lineWidth = .1;
	[[-h, crossA.x0 - .3], [crossA.x1 + .3, ROAD$1.inner - .1]].forEach(([x0, x1]) => {
		bars.push({
			x: (x0 + x1) / 2,
			z: ROAD$1.inner + inset,
			w: x1 - x0,
			d: lineWidth
		});
		bars.push({
			x: (x0 + x1) / 2,
			z: ROAD$1.outer - inset,
			w: x1 - x0,
			d: lineWidth
		});
	});
	[[-h, crossB.z0 - .3], [crossB.z1 + .3, ROAD$1.inner - .1]].forEach(([z0, z1]) => {
		bars.push({
			x: ROAD$1.inner + inset,
			z: (z0 + z1) / 2,
			w: lineWidth,
			d: z1 - z0
		});
		bars.push({
			x: ROAD$1.outer - inset,
			z: (z0 + z1) / 2,
			w: lineWidth,
			d: z1 - z0
		});
	});
	bars.push({
		x: crossA.x0 - .45,
		z: (ROAD$1.inner + ROAD$1.outer) / 2 + .85,
		w: .3,
		d: (ROAD$1.outer - ROAD$1.inner) / 2 - .2
	});
	bars.push({
		x: (ROAD$1.inner + ROAD$1.outer) / 2 - .85,
		z: crossB.z0 - .45,
		w: (ROAD$1.outer - ROAD$1.inner) / 2 - .2,
		d: .3
	});
	const geometry = new PlaneGeometry(1, 1);
	geometry.rotateX(-Math.PI / 2);
	const paint = new InstancedMesh(geometry, materials.toon("roadPaint"), bars.length);
	paint.name = "Base/RoadPaint";
	paint.receiveShadow = true;
	const matrix = new Matrix4();
	bars.forEach((bar, index) => {
		matrix.makeScale(bar.w, 1, bar.d);
		matrix.setPosition(bar.x, LEVEL$2.road + .006, bar.z);
		paint.setMatrixAt(index, matrix);
	});
	return paint;
};
/** 井盖与排水沟盖板。 */
var buildRoadFixtures = (materials) => {
	const darkMetal = materials.toon("darkMetal");
	const parts = [];
	const manhole = mesh(new CylinderGeometry(.36, .36, .02, 24), darkMetal, {
		name: "Manhole",
		castShadow: false
	});
	manhole.position.set(-2.4, LEVEL$2.road + .01, (ROAD$1.inner + ROAD$1.outer) / 2 + .3);
	parts.push(manhole);
	const grateGeometry = roundedBox(.7, .012, .22, .004);
	const grates = new InstancedMesh(grateGeometry, darkMetal, 14);
	grates.name = "Grates";
	grates.receiveShadow = true;
	const matrix = new Matrix4();
	let count = 0;
	for (let x = -5.4; x < ROAD$1.inner - .6 && count < 7; x += 1.1, count += 1) {
		matrix.makeTranslation(x, LEVEL$2.road + .006, ROAD$1.inner + .13);
		grates.setMatrixAt(count, matrix);
	}
	for (let z = -5.4; z < ROAD$1.inner - .6 && count < 14; z += 1.1, count += 1) {
		matrix.makeRotationY(Math.PI / 2);
		matrix.setPosition(ROAD$1.inner + .13, LEVEL$2.road + .006, z);
		grates.setMatrixAt(count, matrix);
	}
	grates.count = count;
	parts.push(grates);
	return group("Base/Fixtures", ...parts);
};
var buildKonbiniBase = (materials) => {
	const h = BASE.half;
	const roadSurface = machiSurface(materials.toon("asphalt"), -h, h, -h, h, LEVEL$2.road, "Surface/road");
	const lotSurfaces = [
		machiSurface(materials.toon("concrete"), -h, ROAD$1.inner - ROAD$1.curbWidth, -h, ROAD$1.inner - ROAD$1.curbWidth, LEVEL$2.lot, "Surface/lot"),
		machiSurface(materials.toon("concrete"), ROAD$1.outer + ROAD$1.curbWidth, h, -h, ROAD$1.inner, LEVEL$2.lot, "Surface/farRight"),
		machiSurface(materials.toon("concrete"), -h, ROAD$1.inner, ROAD$1.outer + ROAD$1.curbWidth, h, LEVEL$2.lot, "Surface/farFront"),
		machiSurface(materials.toon("concrete"), ROAD$1.outer + ROAD$1.curbWidth, h, ROAD$1.outer + ROAD$1.curbWidth, h, LEVEL$2.lot, "Surface/farCorner")
	];
	const surfaces = group("Base/Surfaces", roadSurface, ...lotSurfaces);
	surfaces.userData.dynamic = true;
	return {
		group: group("Base", buildMachiPlinth(materials), buildLots(materials), buildRoadPaint(materials), buildRoadFixtures(materials), surfaces),
		roadSurface,
		lotSurfaces
	};
};
//#endregion
//#region src/components/visualizer/machi/scenes/konbini/interior.ts
var SHELF_ROWS = [-1.75, -3.15];
var SHELF_X = [-4.5, -1.4];
var SHELF_DEPTH = .86;
var SHELF_HEIGHT = 1.45;
var SHELF_LEVELS = [
	.12,
	.45,
	.78,
	1.1
];
var FRIDGE = {
	x0: -4.92,
	x1: -1.32,
	z0: -5.2,
	z1: -4.58,
	height: 2.05,
	doors: 5
};
/** 一排双面货架的骨架：底座、中间背板、四层隔板、两头的端板。 */
var buildGondola = (materials, z, index) => {
	const shelf = materials.toon("shelf");
	const dark = materials.toon("darkMetal");
	const [xa, xb] = SHELF_X;
	const y = LEVEL$2.floor;
	const half = SHELF_DEPTH / 2;
	const parts = [
		boxSpan(dark, xa, xb, y, y + .1, z - half, z + half, {
			radius: .015,
			name: "Kick"
		}),
		boxSpan(shelf, xa, xb, y + .1, y + SHELF_HEIGHT, z - .03, z + .03, {
			radius: .01,
			name: "Spine"
		}),
		boxSpan(shelf, xa - .04, xa, y, y + SHELF_HEIGHT + .05, z - half, z + half, {
			radius: .015,
			name: "End"
		}),
		boxSpan(shelf, xb, xb + .04, y, y + SHELF_HEIGHT + .05, z - half, z + half, {
			radius: .015,
			name: "End"
		}),
		boxSpan(materials.toon("brand0"), xb + .04, xb + .06, y + SHELF_HEIGHT - .3, y + SHELF_HEIGHT, z - half + .05, z + half - .05, {
			radius: .005,
			name: "EndCapSign"
		})
	];
	SHELF_LEVELS.slice(1).forEach((level) => {
		parts.push(boxSpan(shelf, xa, xb, y + level - .025, y + level, z - half, z + half, {
			radius: .008,
			name: "Board"
		}));
	});
	return group(`Shelf${index}`, ...parts);
};
/** 货架上的商品槽位：每层沿 x 排一串大小不一的盒子，两面都摆。 */
var fillGondola = (z, random, into) => {
	const [xa, xb] = SHELF_X;
	[-1, 1].forEach((side) => {
		SHELF_LEVELS.forEach((level) => {
			let x = xa + .06;
			while (x < xb - .12) {
				const w = .1 + random() * .14;
				const h = .12 + random() * .16;
				const d = .18 + random() * .14;
				if (random() > .08) into.push({
					x: x + w / 2,
					y: LEVEL$2.floor + level,
					z: z + side * (SHELF_DEPTH / 2 - d / 2 - .04),
					w,
					h,
					d,
					color: Math.floor(random() * 8),
					shade: .82 + random() * .3
				});
				x += w + .015 + random() * .03;
			}
		});
	});
};
/** 后墙冰柜：柜体、五扇玻璃门、里面的灯板与隔板。 */
var buildFridge = (materials) => {
	const body = materials.toon("fridgeBody");
	const frame = materials.toon("frame");
	const { x0, x1, z0, z1, height } = FRIDGE;
	const y = LEVEL$2.floor;
	const parts = [
		boxSpan(body, x0, x1, y, y + height, z0, z0 + .06, {
			radius: .01,
			name: "Back"
		}),
		boxSpan(body, x0, x0 + .06, y, y + height, z0, z1, {
			radius: .01,
			name: "Side"
		}),
		boxSpan(body, x1 - .06, x1, y, y + height, z0, z1, {
			radius: .01,
			name: "Side"
		}),
		boxSpan(body, x0, x1, y + height - .22, y + height, z0, z1, {
			radius: .015,
			name: "Header"
		}),
		boxSpan(body, x0, x1, y, y + .16, z0, z1, {
			radius: .015,
			name: "Base"
		})
	];
	const glow = mesh(new PlaneGeometry(x1 - x0 - .14, height - .42), materials.glow("fridgeGlow"), {
		name: "Glow",
		castShadow: false,
		receiveShadow: false
	});
	glow.position.set((x0 + x1) / 2, y + .16 + (height - .38) / 2, z0 + .065);
	parts.push(glow);
	for (let level = 1; level <= 4; level += 1) {
		const ly = y + .16 + level * .33;
		parts.push(boxSpan(materials.toon("metal"), x0 + .06, x1 - .06, ly - .012, ly, z0 + .06, z1 - .05, {
			radius: .004,
			name: "Rack"
		}));
	}
	const doorWidth = (x1 - x0) / FRIDGE.doors;
	for (let index = 0; index <= FRIDGE.doors; index += 1) {
		const x = x0 + doorWidth * index;
		parts.push(boxSpan(frame, x - .025, x + .025, y + .16, y + height - .22, z1 - .03, z1 + .01, {
			radius: .008,
			name: "Mullion"
		}));
		if (index < FRIDGE.doors) parts.push(boxSpan(frame, x + doorWidth - .1, x + doorWidth - .08, y + .8, y + 1.3, z1 + .01, z1 + .04, {
			radius: .006,
			name: "Handle"
		}));
	}
	const pane = mesh(new PlaneGeometry(x1 - x0 - .08, height - .4), materials.glass, {
		name: "Glass",
		castShadow: false,
		receiveShadow: false
	});
	pane.position.set((x0 + x1) / 2, y + .16 + (height - .38) / 2, z1 - .005);
	pane.renderOrder = 2;
	parts.push(pane);
	return group("Fridge", ...parts);
};
/** 冰柜里的瓶子槽位。 */
var fillFridge = (random, into) => {
	const { x0, x1, z0 } = FRIDGE;
	for (let level = 0; level < 5; level += 1) {
		const ly = LEVEL$2.floor + .16 + level * .33;
		let x = x0 + .1;
		while (x < x1 - .14) {
			const tall = .18 + random() * .07;
			into.push({
				x: x + .04,
				y: ly,
				z: z0 + .32,
				w: .075,
				h: tall,
				d: .075,
				color: Math.floor(random() * 8),
				shade: .85 + random() * .3
			});
			x += .11 + random() * .02;
		}
	}
};
/** 收银台：台身、台面、收银机与小屏、热食柜（暖光）、咖啡机。 */
var buildCounter = (materials) => {
	const counter = materials.toon("counter");
	const dark = materials.toon("darkMetal");
	const xa = -.38;
	const xb = .18;
	const za = -2.55;
	const zb = -1.05;
	const y = LEVEL$2.floor;
	const parts = [
		boxSpan(counter, xa, xb, y, y + .95, za, zb, {
			radius: .03,
			name: "Body"
		}),
		boxSpan(materials.toon("brand2"), -.39, -.37, y + .62, y + .72, -2.5, -1.1, {
			radius: .004,
			name: "Stripe"
		}),
		boxSpan(materials.toon("trim"), -.42, .19999999999999998, y + .95, y + .99, -2.57, -1.03, {
			radius: .015,
			name: "Top"
		}),
		boxSpan(dark, -.26, .03999999999999998, y + .99, y + 1.13, -1.47, -1.17, {
			radius: .02,
			name: "Register"
		}),
		boxSpan(dark, .020000000000000018, .04999999999999999, y + 1.1, y + 1.34, -1.4300000000000002, -1.21, {
			radius: .01,
			name: "Display"
		}),
		boxSpan(dark, -.3, 0, y + .99, y + 1.36, -2.4299999999999997, -2.13, {
			radius: .02,
			name: "CoffeeMachine"
		})
	];
	const screen = mesh(new PlaneGeometry(.2, .14), materials.glow("screen"), {
		name: "Screen",
		castShadow: false,
		receiveShadow: false
	});
	screen.position.set(.015000000000000013, y + 1.22, -1.32);
	screen.rotation.y = -Math.PI / 2;
	parts.push(screen);
	parts.push(boxSpan(materials.glow("snackCase"), -.32, .12, y + .99, y + 1.3, -1.9699999999999998, -1.5299999999999998, {
		radius: .03,
		name: "SnackCase",
		castShadow: false
	}));
	parts.push(boxSpan(dark, -.34, .14, y + 1.3, y + 1.34, -1.9899999999999998, -1.5099999999999998, {
		radius: .012,
		name: "SnackLid"
	}));
	return group("Counter", ...parts);
};
/** 窗边杂志架、复印机、ATM、员工门。 */
var buildFixtures = (materials, slots, random) => {
	const shelf = materials.toon("shelf");
	const dark = materials.toon("darkMetal");
	const y = LEVEL$2.floor;
	const parts = [
		boxSpan(shelf, -4.45, -1.65, y, y + .9, .02, .28, {
			radius: .02,
			name: "MagazineRack"
		}),
		boxSpan(materials.toon("acUnit"), -5.18, -4.62, y, y + 1.12, -.72, -.08, {
			radius: .04,
			name: "Copier"
		}),
		boxSpan(dark, -5.2, -4.72, y, y + 1.5, -1.72, -1.02, {
			radius: .04,
			name: "Atm"
		}),
		boxSpan(materials.toon("frame"), -.92, -.08, y, y + 2.05, STORE.z0 + STORE.wall, STORE.z0 + STORE.wall + .04, {
			radius: .01,
			name: "StaffDoor"
		})
	];
	const atmScreen = mesh(new PlaneGeometry(.3, .22), materials.glow("screen"), {
		name: "AtmScreen",
		castShadow: false,
		receiveShadow: false
	});
	atmScreen.position.set(-4.715, y + 1.12, -1.37);
	atmScreen.rotation.y = Math.PI / 2;
	parts.push(atmScreen);
	for (let x = -4.38; x < -1.75; x += .2 + random() * .04) slots.push({
		x,
		y: y + .9,
		z: .15,
		w: .17,
		h: .24,
		d: .02,
		color: Math.floor(random() * 8),
		shade: .9 + random() * .2
	});
	return group("Fixtures", ...parts);
};
/** 天花灯：三排灯条。 */
var buildCeilingLights = (materials) => {
	const positions = [];
	[
		-.7,
		-2.45,
		-4
	].forEach((z) => {
		[
			-3.9,
			-2.2,
			-.5
		].forEach((x) => positions.push([x, z]));
	});
	const lights = new InstancedMesh(roundedBox(1.25, .05, .22, .02), materials.glow("ceilingLight"), positions.length);
	lights.name = "CeilingLights";
	lights.castShadow = false;
	const matrix = new Matrix4();
	positions.forEach(([x, z], index) => {
		matrix.makeTranslation(x, STORE.wallHeight - .06, z);
		lights.setMatrixAt(index, matrix);
	});
	return lights;
};
/** 槽位 → 一批 InstancedMesh（单位盒按槽位缩放）。 */
var productBatch = (materials, slots, geometry, name, tilt = 0) => {
	const batch = new InstancedMesh(geometry, materials.product, slots.length);
	batch.name = name;
	batch.castShadow = false;
	batch.receiveShadow = true;
	const colorIndex = new Uint8Array(slots.length);
	const shade = new Float32Array(slots.length);
	const matrix = new Matrix4();
	const rotation = new Matrix4().makeRotationX(tilt);
	slots.forEach((slot, index) => {
		matrix.makeScale(slot.w, slot.h, slot.d).premultiply(rotation);
		matrix.setPosition(slot.x, slot.y + slot.h / 2, slot.z);
		batch.setMatrixAt(index, matrix);
		colorIndex[index] = slot.color;
		shade[index] = slot.shade;
		batch.setColorAt(index, new Color(1, 1, 1));
	});
	return {
		mesh: batch,
		colorIndex,
		shade
	};
};
var buildKonbiniInterior = (materials, shelfSeed) => {
	const random = createVisualizerRng(shelfSeed);
	const shelfSlots = [];
	const bottleSlots = [];
	const magazineSlots = [];
	const gondolas = SHELF_ROWS.map((z, index) => {
		fillGondola(z, random, shelfSlots);
		return buildGondola(materials, z, index);
	});
	fillFridge(random, bottleSlots);
	const fixtures = buildFixtures(materials, magazineSlots, random);
	const boxes = productBatch(materials, shelfSlots, roundedBox(1, 1, 1, 0), "Products");
	const bottles = productBatch(materials, bottleSlots, new CylinderGeometry(.5, .5, 1, 8), "Bottles");
	const magazines = productBatch(materials, magazineSlots, roundedBox(1, 1, 1, 0), "Magazines", -.25);
	return {
		group: group("Store/Interior", ...gondolas, buildFridge(materials), buildCounter(materials), fixtures, buildCeilingLights(materials), boxes.mesh, bottles.mesh, magazines.mesh),
		productBatches: [
			boxes,
			bottles,
			magazines
		]
	};
};
//#endregion
//#region src/components/visualizer/machi/scenes/konbini/konbiniDoor.ts
/** 自动门开合的几个时段（秒）。 */
var KONBINI_DOOR_TIMING = {
	open: .75,
	hold: 2.6,
	close: 1,
	lead: .7
};
var DOOR_CYCLE = KONBINI_DOOR_TIMING.open + KONBINI_DOOR_TIMING.hold + KONBINI_DOOR_TIMING.close;
/**
* 开门时刻（歌曲时间，秒）：每个段落开头（第一段除外）提前一点开门，像有人进店；段落之间空了很久时，
* 空隙里按这首歌的节奏再开几次。
*/
var buildKonbiniDoorEvents = (lines, variation) => {
	const sung = lines.filter((line) => !isInterludeLine(line) && line.fullText.trim());
	if (sung.length === 0) return [];
	const structure = buildStructureLines(sung);
	const drafts = draftParagraphs(structure, resolveParagraphGapThreshold(sung));
	const events = [];
	drafts.forEach((draft, index) => {
		if (index === 0) return;
		const start = draft.lines[0].line.startTime;
		events.push(Math.max(0, start - KONBINI_DOOR_TIMING.lead));
	});
	const gaps = [[0, sung[0].startTime]];
	for (let i = 1; i < sung.length; i += 1) gaps.push([getLineRenderEndTime(sung[i - 1]), sung[i].startTime]);
	gaps.forEach(([from, to]) => {
		if (to - from < variation.doorInterval * .6) return;
		for (let t = from + variation.doorInterval * (.35 + variation.doorPhase * .4); t < to - DOOR_CYCLE; t += variation.doorInterval) events.push(t);
	});
	return events.sort((a, b) => a - b).filter((time, index, all) => index === 0 || time - all[index - 1] >= DOOR_CYCLE);
};
var easeOutCubic = (t) => 1 - (1 - t) ** 3;
var easeInOutCubic = (t) => t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
/**
* 门开了多少（0 关、1 全开）。有歌词的歌按开门时刻表；纯音乐按 seed 的节奏周期性开。speed 是主题动效强度。
*/
var resolveKonbiniDoorOpenness = (events, time, variation, instrumental) => {
	let since = Infinity;
	if (instrumental || events.length === 0) {
		const phase = time / variation.doorInterval + variation.doorPhase;
		since = (phase - Math.floor(phase)) * variation.doorInterval;
	} else for (let i = events.length - 1; i >= 0; i -= 1) if (events[i] <= time) {
		since = time - events[i];
		break;
	}
	const { open, hold, close } = KONBINI_DOOR_TIMING;
	if (since < 0 || since >= open + hold + close) return 0;
	if (since < open) return easeOutCubic(since / open);
	if (since < open + hold) return 1;
	return 1 - easeInOutCubic((since - open - hold) / close);
};
//#endregion
//#region src/components/visualizer/machi/scenes/konbini/konbiniLights.ts
/** 光斑贴图：柔边的长方形（靠店的一侧更亮）与圆。 */
var createPoolTexture = (round) => {
	const size = 128;
	const canvas = document.createElement("canvas");
	canvas.width = size;
	canvas.height = size;
	const context = canvas.getContext("2d");
	const image = context.createImageData(size, size);
	for (let y = 0; y < size; y += 1) for (let x = 0; x < size; x += 1) {
		const u = (x + .5) / size * 2 - 1;
		const v = (y + .5) / size * 2 - 1;
		const d = round ? Math.hypot(u, v) : Math.max(Math.abs(u) * .9, Math.abs(v));
		const falloff = Math.max(0, 1 - d);
		const bias = round ? 1 : .55 + .45 * (1 - (v + 1) / 2);
		const value = Math.round(255 * falloff * falloff * bias);
		const index = (y * size + x) * 4;
		image.data[index] = value;
		image.data[index + 1] = value;
		image.data[index + 2] = value;
		image.data[index + 3] = 255;
	}
	context.putImageData(image, 0, 0);
	const texture = new CanvasTexture(canvas);
	texture.colorSpace = "";
	return texture;
};
var KonbiniLights = class {
	constructor(blend, materials, streetLampHead) {
		this.blend = blend;
		this.group = new Group();
		this.pools = [];
		this.poolMaterials = [];
		this.levels = {
			interior: 1,
			street: 1,
			pools: 1
		};
		this.stripTexture = createPoolTexture(false);
		this.roundTexture = createPoolTexture(true);
		this.group.name = "KonbiniLights";
		const point = (intensity, distance, position, name) => {
			const light = new PointLight(16777215, intensity, distance, 2);
			light.position.set(...position);
			light.name = name;
			return light;
		};
		this.interior = [point(9, 9, [
			-3.2,
			STORE.wallHeight - .45,
			-1.6
		], "Lights/interior0"), point(8, 9, [
			-1,
			STORE.wallHeight - .45,
			-3.6
		], "Lights/interior1")];
		this.spill = [point(4.2, 6, [
			-2.8,
			1.9,
			STORE.z1 + .9
		], "Lights/spill0"), point(3.6, 6, [
			STORE.x1 + .9,
			1.9,
			-.9
		], "Lights/spill1")];
		this.street = new SpotLight(16777215, 26, 9, .95, .65, 2);
		this.street.name = "Lights/street";
		this.street.position.copy(streetLampHead);
		this.street.target.position.set(streetLampHead.x - .3, 0, streetLampHead.z);
		this.vending = point(2.4, 3.2, [
			PROPS.vending.x + PROPS.vending.depth + .5,
			1.3,
			(PROPS.vending.z[0] + PROPS.vending.z[1]) / 2
		], "Lights/vending");
		const pool = (key, level, size, at, round) => {
			const material = materials.track(new MeshBasicMaterial({
				color: 16777215,
				map: round ? this.roundTexture : this.stripTexture,
				transparent: true,
				blending: 2,
				depthWrite: false
			}));
			const geometry = new PlaneGeometry(size[0], size[1]);
			geometry.rotateX(-Math.PI / 2);
			const result = new Mesh(geometry, material);
			result.position.set(at[0], LEVEL$2.lot + .006, at[1]);
			result.renderOrder = 1;
			result.name = `Pool/${key}`;
			this.pools.push(result);
			this.poolMaterials.push({
				material,
				key,
				level
			});
			return result;
		};
		const doorMid = (DOOR.x0 + DOOR.x1) / 2;
		const pools = [
			pool("spillLight", .5, [STORE.x1 - STORE.frontPillarEnd + .6, 2], [(STORE.frontPillarEnd + STORE.x1) / 2, STORE.z1 + 1], false),
			pool("spillLight", .42, [2.2, 1.7], [doorMid, STORE.z1 + .95], true),
			pool("spillLight", .42, [3.6, 1.6], [STORE.x1 + .85, (STORE.rightGlassEnd + STORE.z1) / 2], false),
			pool("streetLight", .55, [3.4, 3.4], [streetLampHead.x - .3, streetLampHead.z], true),
			pool("vendingLight", .32, [1.4, 2.4], [PROPS.vending.x + PROPS.vending.depth + .6, (PROPS.vending.z[0] + PROPS.vending.z[1]) / 2], true)
		];
		pools[2].rotation.y = Math.PI / 2;
		pools[3].position.y = LEVEL$2.road + .016;
		this.group.add(...this.interior, ...this.spill, this.street, this.street.target, this.vending, ...pools);
		this.sync();
	}
	setLevels(levels) {
		if (levels.interior === this.levels.interior && levels.street === this.levels.street && levels.pools === this.levels.pools) return;
		this.levels = levels;
		this.sync();
	}
	/** 颜色（插值后的）与亮度写回灯和光斑。 */
	sync() {
		const { interior, street, pools } = this.levels;
		this.interior.forEach((light, index) => {
			light.color.copy(this.blend.get("interiorLight"));
			light.intensity = (index === 0 ? 9 : 8) * interior;
		});
		this.spill.forEach((light, index) => {
			light.color.copy(this.blend.get("spillLight"));
			light.intensity = (index === 0 ? 4.2 : 3.6) * interior;
		});
		this.street.color.copy(this.blend.get("streetLight"));
		this.street.intensity = 26 * street;
		this.vending.color.copy(this.blend.get("vendingLight"));
		this.poolMaterials.forEach(({ material, key, level }) => {
			const scale = (key === "streetLight" ? street : key === "spillLight" ? interior : 1) * pools;
			material.color.copy(this.blend.get(key)).multiplyScalar(level * scale);
		});
	}
	dispose() {
		this.pools.forEach((pool) => pool.geometry.dispose());
		this.stripTexture.dispose();
		this.roundTexture.dispose();
	}
};
//#endregion
//#region src/components/visualizer/machi/scenes/konbini/konbiniSeed.ts
/** seed → 这首歌的街角变化。 */
var resolveKonbiniVariation = (seed) => {
	const random = createVisualizerRng(`machi:${seed}`);
	const pick = (min, max) => min + (max - min) * random();
	return {
		bikeSlot: random() < .5 ? 0 : 1,
		secondBike: random() < .45,
		bikeYaw: pick(-.12, .12),
		umbrellaInStand: random() < .75,
		openUmbrella: random() < .35,
		posterLayout: Math.floor(random() * 3),
		windYaw: pick(-.6, .6),
		windSlant: pick(.06, .2),
		puddleOffset: [pick(-40, 40), pick(-40, 40)],
		puddleAmount: pick(.45, .75),
		doorPhase: pick(0, 1),
		doorInterval: pick(22, 40),
		fanSpeed: pick(1.6, 3.2),
		shelfSeed: Math.floor(random() * 4294967295)
	};
};
//#endregion
//#region src/components/visualizer/machi/engine/ledStrip.ts
var TEXTURE$1 = {
	width: 4096,
	height: 96
};
var VERTEX$1 = `
varying vec2 vUv;
void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;
var FRAGMENT$1 = `
uniform sampler2D uMap;
uniform vec3 uLed;
uniform float uScroll;
uniform float uUsed;
uniform float uWindow;
uniform float uDots;
uniform float uAspect;
uniform float uBright;
varying vec2 vUv;
void main() {
    vec2 grid = vec2(floor(uDots * uAspect), uDots);
    vec2 cell = floor(vUv * grid);
    vec2 f = fract(vUv * grid) - 0.5;
    vec2 sampleUv = (cell + 0.5) / grid;
    float u = fract(uScroll + sampleUv.x * uWindow) * uUsed;
    float a = texture2D(uMap, vec2(u, sampleUv.y)).r;
    float dotMask = 1.0 - smoothstep(0.28, 0.42, length(f));
    vec3 off = vec3(0.025, 0.022, 0.03);
    vec3 color = mix(off, mix(uLed * 0.08, uLed * 2.2, a) * uBright, dotMask);
    gl_FragColor = vec4(color, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
}
`;
var MachiLedStrip = class {
	/** width / height 是灯条的尺寸（米），dots 是竖向的点数。colorKey 是 LED 的颜色键。 */
	constructor(materials, blend, width, height, dots = 18, colorKey = "led") {
		this.blend = blend;
		this.width = width;
		this.height = height;
		this.colorKey = colorKey;
		this.canvas = createCanvas(TEXTURE$1.width, TEXTURE$1.height);
		this.geometries = [];
		this.text = "";
		this.scroll = 0;
		this.texture = new CanvasTexture(this.canvas);
		this.texture.colorSpace = "";
		this.texture.wrapS = ClampToEdgeWrapping;
		this.material = materials.track(new ShaderMaterial({
			vertexShader: VERTEX$1,
			fragmentShader: FRAGMENT$1,
			uniforms: {
				uMap: { value: this.texture },
				uLed: { value: new Color() },
				uScroll: { value: 0 },
				uUsed: { value: 1 },
				uWindow: { value: .3 },
				uDots: { value: dots },
				uAspect: { value: width / height },
				uBright: { value: 1 }
			}
		}));
		this.material.name = "machi:led";
	}
	/** 一块灯条面（平面网格）。 */
	createFace(position, rotationY, name) {
		const geometry = new PlaneGeometry(this.width, this.height);
		this.geometries.push(geometry);
		const face = new Mesh(geometry, this.material);
		face.name = name;
		face.position.copy(position);
		face.rotation.y = rotationY;
		return face;
	}
	/** 换字：内容一样就不重画。 */
	setText(text, font) {
		if (text === this.text) return;
		this.text = text;
		const used = paintMachiLedStrip(this.canvas, font, text);
		this.texture.needsUpdate = true;
		const uniforms = this.material.uniforms;
		uniforms.uUsed.value = used / TEXTURE$1.width;
		const dots = uniforms.uDots.value;
		const aspect = uniforms.uAspect.value;
		uniforms.uWindow.value = Math.min(4, Math.floor(dots * aspect) * (TEXTURE$1.height / dots) / Math.max(1, used));
	}
	/** 内容作废（换主题、换字体）：下次 setText 一定重画。 */
	invalidate() {
		this.text = "";
	}
	get hasText() {
		return this.text !== "";
	}
	update(frame) {
		const speed = (frame.staticMode ? 0 : 70) * frame.speed;
		const used = this.material.uniforms.uUsed.value * TEXTURE$1.width;
		this.scroll = (this.scroll + frame.delta * speed / Math.max(1, used)) % 1;
		this.material.uniforms.uScroll.value = this.scroll;
		this.material.uniforms.uLed.value.copy(this.blend.get(this.colorKey));
		this.material.uniforms.uBright.value = .9 + .2 * frame.audio;
	}
	dispose() {
		this.texture.dispose();
		this.geometries.forEach((geometry) => geometry.dispose());
	}
};
//#endregion
//#region src/components/visualizer/machi/engine/boardLayout.ts
var MAX_ROWS = 3;
/** 一行字高占字面高的上限（单行时字也不会顶满）。 */
var SINGLE_ROW_FILL = .56;
var LINE_GAP = 1.22;
/** 行数多了略扣分：同样大的字，少一行更好读。 */
var ROW_PENALTY = [
	1,
	.94,
	.84
];
var CJK_PATTERN = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]/u;
/** 不该出现在行首的标点：并到前一个字上。 */
var STICKY_PUNCTUATION = /^[，。、！？；：,.!?;:」』）)\]】〉》…~～ー]+$/u;
/** 一行歌词 → 断行单位：中日韩字一个字一个单位，拉丁词连同后面的空格一个单位，行首禁则标点并到前面。 */
var tokenize = (line) => {
	const timeline = buildLineGraphemeTimeline(line);
	const tokens = [];
	let current = null;
	let offset = 0;
	timeline.forEach((entry) => {
		const glyph = {
			text: entry.char,
			offset,
			startTime: entry.startTime,
			endTime: entry.endTime
		};
		offset += entry.char.length;
		const isSpace = /^\s+$/u.test(entry.char);
		const isCjk = CJK_PATTERN.test(entry.char);
		if (STICKY_PUNCTUATION.test(entry.char) && tokens.length > 0 && !current) {
			tokens[tokens.length - 1].glyphs.push(glyph);
			return;
		}
		if (isCjk) {
			if (current) tokens.push(current);
			current = null;
			tokens.push({ glyphs: [glyph] });
			return;
		}
		if (!current) current = { glyphs: [] };
		current.glyphs.push(glyph);
		if (isSpace) {
			tokens.push(current);
			current = null;
		}
	});
	if (current) tokens.push(current);
	return tokens.filter((token) => token.glyphs.length > 0);
};
var tokenText = (token) => token.glyphs.map((glyph) => glyph.text).join("");
/** 去掉行尾空格后的宽度（行尾空格不占排版）。 */
var rowWidth = (tokens, measure) => measure(tokens.map(tokenText).join("").trimEnd());
/** 把单位分成 rows 行，尽量等宽（贪心：每行装到接近总宽 / 行数）。 */
var splitRows = (tokens, rows, measure) => {
	if (rows <= 1 || tokens.length <= 1) return [tokens];
	const target = rowWidth(tokens, measure) / rows;
	const result = [];
	let current = [];
	tokens.forEach((token, index) => {
		const remainingRows = rows - result.length;
		const remainingTokens = tokens.length - index;
		const next = [...current, token];
		if (current.length > 0 && remainingRows > 1 && rowWidth(next, measure) > target * 1.04 && remainingTokens >= remainingRows - 1) {
			const without = rowWidth(current, measure);
			const withIt = rowWidth(next, measure);
			if (Math.abs(withIt - target) < Math.abs(without - target) && remainingTokens > remainingRows - 1) {
				result.push(next);
				current = [];
				return;
			}
			result.push(current);
			current = [token];
			return;
		}
		current = next;
	});
	if (current.length > 0) result.push(current);
	return result;
};
/** 一行歌词在字面上的排版：1–3 行里挑字最大的（行数多扣分）。 */
var layoutMachiBoardLine = (line, box, measure) => {
	const tokens = tokenize(line);
	const usableWidth = box.width * (1 - box.paddingX * 2);
	let best = null;
	for (let rows = 1; rows <= MAX_ROWS; rows += 1) {
		if (rows > tokens.length) break;
		const split = splitRows(tokens, rows, measure);
		const byWidth = usableWidth / Math.max(1, ...split.map((row) => rowWidth(row, measure))) * box.referencePx;
		const byHeight = rows === 1 ? box.height * SINGLE_ROW_FILL : box.height * .86 / (split.length * LINE_GAP);
		const fontPx = Math.min(byWidth, byHeight);
		const score = fontPx * ROW_PENALTY[split.length - 1];
		if (!best || score > best.score) best = {
			rows: split,
			fontPx,
			score
		};
	}
	if (!best) return {
		fontPx: box.height * .4,
		rows: [],
		width: box.width,
		height: box.height
	};
	return placeRows(best.rows, best.fontPx, box, measure);
};
/** 按字号把各行居中摆好，量出每个字的 x 区间。 */
var placeRows = (rows, fontPx, box, measure) => {
	const scale = fontPx / box.referencePx;
	const lineHeight = fontPx * LINE_GAP;
	const blockHeight = lineHeight * rows.length;
	const firstCenter = box.height / 2 - blockHeight / 2 + lineHeight / 2;
	return {
		fontPx,
		width: box.width,
		height: box.height,
		rows: rows.map((tokens, rowIndex) => {
			const glyphs = tokens.flatMap((token) => token.glyphs);
			const width = measure(glyphs.map((glyph) => glyph.text).join("").trimEnd()) * scale;
			const left = (box.width - width) / 2;
			let prefix = "";
			const placed = glyphs.map((glyph) => {
				const x0 = left + measure(prefix) * scale;
				prefix += glyph.text;
				const x1 = left + measure(prefix) * scale;
				return {
					...glyph,
					length: glyph.text.length,
					x0,
					x1
				};
			});
			const centerY = firstCenter + rowIndex * lineHeight;
			return {
				glyphs: placed,
				fontPx,
				centerY,
				top: centerY - lineHeight / 2,
				bottom: centerY + lineHeight / 2
			};
		})
	};
};
/** 曲名卡（间奏、纯音乐、没开显示歌词时）：主标题一行（放不下缩字），副标题小一号。 */
var layoutMachiBoardCard = (title, subtitle, box, measure) => {
	const usableWidth = box.width * (1 - box.paddingX * 2);
	const titleFont = Math.min(box.height * (subtitle ? .4 : .5), usableWidth / Math.max(1, measure(title)) * box.referencePx);
	const subtitleFont = subtitle ? Math.min(titleFont * .52, usableWidth / Math.max(1, measure(subtitle)) * box.referencePx) : 0;
	const rows = [];
	const totalHeight = titleFont * 1.15 + (subtitle ? subtitleFont * 1.4 : 0);
	let y = box.height / 2 - totalHeight / 2;
	const row = (text, fontPx) => {
		const scale = fontPx / box.referencePx;
		const width = measure(text) * scale;
		const left = (box.width - width) / 2;
		const height = fontPx * (rows.length === 0 ? 1.15 : 1.4);
		const centerY = y + height / 2;
		rows.push({
			glyphs: [{
				text,
				offset: 0,
				length: text.length,
				x0: left,
				x1: left + width,
				startTime: -Infinity,
				endTime: -Infinity
			}],
			fontPx,
			centerY,
			top: y,
			bottom: y + height
		});
		y += height;
	};
	row(title, titleFont);
	if (subtitle) row(subtitle, subtitleFont);
	return {
		fontPx: titleFont,
		rows,
		width: box.width,
		height: box.height
	};
};
/**
* 时刻 time 每一行亮到的 x（像素）。字在 [startTime, endTime] 里从左往右扫亮，唱完的字全亮；
* 一行里按字的顺序走，遇到还没开始的字就停。结果对时间单调不减。
*/
var resolveMachiBoardReveal = (layout, time) => layout.rows.map((row) => {
	let lit = row.glyphs[0]?.x0 ?? 0;
	for (const glyph of row.glyphs) {
		if (time >= glyph.endTime) {
			lit = glyph.x1;
			continue;
		}
		if (time > glyph.startTime) {
			const span = Math.max(.001, glyph.endTime - glyph.startTime);
			lit = glyph.x0 + (glyph.x1 - glyph.x0) * Math.min(1, (time - glyph.startTime) / span);
		}
		break;
	}
	return lit;
});
//#endregion
//#region src/components/visualizer/machi/engine/lyricScreen.ts
/** 字面贴图的宽度（每半张）：高度按字面宽高比取。 */
var TEXTURE_WIDTH = 1280;
/** 换行时屏幕信号切换的总时长（秒）。 */
var SWITCH_SECONDS$1 = .3;
/** 横向的像素格数（竖向按面的宽高比取，格子是方的）。 */
var CELLS_X = 150;
/** 屏幕最亮的通道压到这里：深色屏的字只轻轻碰到 bloom 门槛，亮色屏的底不进 bloom。 */
var PEAK = {
	dark: .95,
	light: .8
};
var POOL_SIZE = 3;
var VERTEX = `
varying vec2 vUv;
varying vec3 vViewNormal;
void main() {
    vUv = uv;
    vViewNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;
var FRAGMENT = `
uniform sampler2D uMap;
uniform vec3 uBase;
uniform float uBright;
uniform float uLitGain;
uniform float uUnlitGain;
uniform vec3 uRowBottom;
uniform vec3 uReveal;
uniform float uSoft;
uniform vec2 uCells;
uniform float uTime;
uniform float uGlitch;
uniform float uPeak;
uniform vec3 uSheen;
uniform vec4 uSwellAt;
uniform vec4 uSwellAmp;
varying vec2 vUv;
varying vec3 vViewNormal;
float bHash(float n) { return fract(sin(n * 127.1) * 43758.5453); }
void main() {
    // 换行时的信号切换：几条横带错开、色散变大、亮度掉一下。
    vec2 uv = vUv;
    float tear = bHash(floor(vUv.y * 22.0) + floor(uTime * 24.0) * 7.0);
    uv.x += (tear - 0.5) * 0.08 * uGlitch * step(0.62, tear);
    // 像素格：贴图按原分辨率取（字不糊），点亮的边界对齐到格；格子小到约 2.5 个屏幕像素以下就把网格淡掉，免得出摩尔纹。
    vec2 cellUv = vUv * uCells;
    vec2 perPixel = fwidth(cellUv);
    float grid = 1.0 - smoothstep(0.3, 0.55, max(perPixel.x, perPixel.y));
    float y = 1.0 - vUv.y;
    float split = 0.0008 + 0.006 * uGlitch;
    vec4 unlit = texture2D(uMap, vec2(uv.x, 0.5 + uv.y * 0.5));
    vec4 litR = texture2D(uMap, vec2(uv.x + split, uv.y * 0.5));
    vec4 litG = texture2D(uMap, vec2(uv.x, uv.y * 0.5));
    vec4 litB = texture2D(uMap, vec2(uv.x - split, uv.y * 0.5));
    float reveal = y < uRowBottom.x ? uReveal.x : (y < uRowBottom.y ? uReveal.y : uReveal.z);
    float snapped = (floor(vUv.x * uCells.x) + 0.5) / uCells.x;
    float on = 1.0 - smoothstep(reveal - uSoft, reveal + uSoft, mix(vUv.x, snapped, grid));
    // 屏幕的底：边缘一圈略暗（像素老化 / 边框阴影）。
    float edge = smoothstep(0.0, 0.03, vUv.x) * smoothstep(1.0, 0.97, vUv.x) * smoothstep(0.0, 0.06, vUv.y) * smoothstep(1.0, 0.94, vUv.y);
    vec3 base = uBase * (0.92 + 0.08 * smoothstep(1.0, 0.0, y)) * (0.8 + 0.2 * edge);
    vec3 color = mix(base, unlit.rgb * uUnlitGain, unlit.a);
    color = mix(color, vec3(litR.r, litG.g, litB.b) * uLitGain, vec3(litR.a, litG.a, litB.a) * on);
    // 像素之间的黑缝与 RGB 子像素条（按格的可见度淡入淡出），平均亮度不变。
    vec2 f = fract(cellUv) - 0.5;
    float gap = smoothstep(0.5, 0.38, abs(f.x)) * smoothstep(0.5, 0.36, abs(f.y));
    vec3 stripe = clamp(1.6 - abs(vec3(fract(cellUv.x) * 3.0) - vec3(0.5, 1.5, 2.5)) * 1.1, 0.0, 1.0) * 2.0;
    vec3 mask = gap * mix(vec3(1.0), stripe, 0.35) / 0.78;
    color *= mix(vec3(1.0), mask, grid * 0.8);
    // 慢慢往下走的刷新带，切换时的雪花点。
    float roll = fract(vUv.y + uTime * 0.07);
    color *= (1.0 + 0.045 * exp(-pow((roll - 0.5) * 9.0, 2.0))) * (1.0 - 0.3 * uGlitch);
    color += (bHash(dot(floor(cellUv), vec2(1.0, 157.0)) + floor(uTime * 30.0)) - 0.5) * 0.12 * uGlitch;
    color = max(color * uBright, 0.0);
    // 大屏闪拍：几处宽的亮斑（整块也带一点），叠起来按 1 - e^-x 收住，军鼓再密也不过亮；字和底色一起提亮。
    vec4 swellDx = vec4(vUv.x) - uSwellAt;
    float swell = 1.0 - exp(-dot(uSwellAmp, 0.2 + 0.8 * exp(-swellDx * swellDx * 10.0)));
    color = color * (1.0 + 0.85 * swell) + uBase * 0.5 * swell;
    // 最亮的通道压到 uPeak（保色相）：字清楚，不被 bloom 晕开。
    float peak = max(max(color.r, color.g), color.b);
    color *= min(1.0, (uPeak + 0.55 * swell) / max(peak, 1e-4));
    // 面板玻璃：一点天光反射，侧着看更明显，再加一道斜的柔光。
    float fresnel = pow(1.0 - clamp(vViewNormal.z, 0.0, 1.0), 3.0);
    float glare = smoothstep(0.22, 0.0, abs(vUv.x * 0.7 + vUv.y * 0.9 - 1.05));
    color += uSheen * (0.035 + 0.22 * fresnel + 0.05 * glare);
    gl_FragColor = vec4(color, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
}
`;
var MachiLyricScreen = class {
	/** width / height 是屏幕面的尺寸（米）。 */
	constructor(materials, blend, width, height) {
		this.blend = blend;
		this.width = width;
		this.height = height;
		this.slot = null;
		this.pendingSlot = null;
		this.switchElapsed = SWITCH_SECONDS$1;
		this.target = null;
		this.content = null;
		this.lines = [];
		this.chorusGlow = 0;
		this.geometries = [];
		const half = Math.round(TEXTURE_WIDTH * (height / width));
		this.box = {
			width: TEXTURE_WIDTH,
			height: half,
			paddingX: .05,
			referencePx: 100
		};
		this.pool = Array.from({ length: POOL_SIZE }, () => {
			const canvas = createCanvas(TEXTURE_WIDTH, half * 2);
			const texture = new CanvasTexture(canvas);
			texture.colorSpace = SRGBColorSpace;
			texture.anisotropy = 8;
			return {
				canvas,
				texture,
				key: "",
				layout: null,
				usedAt: 0
			};
		});
		this.material = materials.track(new ShaderMaterial({
			vertexShader: VERTEX,
			fragmentShader: FRAGMENT,
			uniforms: {
				uMap: { value: this.pool[0].texture },
				uBase: { value: new Color() },
				uBright: { value: 1 },
				uLitGain: { value: 1.25 },
				uUnlitGain: { value: .9 },
				uRowBottom: { value: new Vector3(1, 1, 1) },
				uReveal: { value: new Vector3(0, 0, 0) },
				uSoft: { value: .004 },
				uCells: { value: new Vector2(CELLS_X, Math.round(CELLS_X * height / width)) },
				uTime: { value: 0 },
				uGlitch: { value: 0 },
				uPeak: { value: PEAK.dark },
				uSheen: { value: new Color() },
				uSwellAt: { value: new Vector4(.5, .5, .5, .5) },
				uSwellAmp: { value: new Vector4() }
			}
		}));
		this.material.name = "machi:lyricScreen";
	}
	/** 一块屏幕面（平面网格），摆在 position、绕 y 转 rotationY。 */
	createFace(position, rotationY, name) {
		const geometry = new PlaneGeometry(this.width, this.height);
		this.geometries.push(geometry);
		const face = new Mesh(geometry, this.material);
		face.name = name;
		face.position.copy(position);
		face.rotation.y = rotationY;
		return face;
	}
	/** 换歌 / 换主题：牌面按新颜色、字体重画。 */
	setContent(content) {
		this.content = content;
		this.pool.forEach((slot) => {
			slot.key = "";
		});
		const target = this.target;
		this.target = null;
		if (target) this.show(target, this.lines, true);
	}
	slotKey(target, showText) {
		return target.kind === "line" && showText ? `line:${target.index}` : "card";
	}
	/** 把 target 画进一个空闲槽（或命中已画好的槽）。 */
	prepare(target, lines, showText) {
		const content = this.content;
		if (!content) return null;
		const key = this.slotKey(target, showText);
		const hit = this.pool.find((slot) => slot.key === key);
		if (hit) {
			hit.usedAt = performance.now();
			return hit;
		}
		const slot = this.pool.filter((candidate) => candidate !== this.slot && candidate !== this.pendingSlot).sort((a, b) => a.usedAt - b.usedAt)[0];
		if (!slot) return null;
		const line = target.kind === "line" ? lines[target.index] : void 0;
		const card = !line || !showText;
		const layout = card ? layoutMachiBoardCard(content.cardTitle, content.cardSubtitle, this.box, content.measure) : layoutMachiBoardLine(line, this.box, content.measure);
		const keywordRanges = card ? [] : buildWordColorRangesFromMatchers(line.fullText, content.matchers);
		paintMachiBoard(slot.canvas, {
			layout,
			font: content.font,
			unlit: content.palette.boardUnlit,
			lit: content.palette.boardLit,
			keywordRanges,
			card
		});
		slot.texture.needsUpdate = true;
		slot.key = key;
		slot.layout = layout;
		slot.usedAt = performance.now();
		return slot;
	}
	/** 换牌面：画好新的，信号切换过去（静态模式、暂停时直接换）。 */
	show(target, lines, immediate, showText = true) {
		this.lines = lines;
		const sameKey = this.target && this.slotKey(this.target, showText) === this.slotKey(target, showText);
		this.target = target;
		const slot = this.prepare(target, lines, showText);
		if (!slot) return;
		if (sameKey && this.slot === slot) return;
		if (immediate || !this.slot) {
			this.apply(slot);
			this.switchElapsed = SWITCH_SECONDS$1;
			this.pendingSlot = null;
		} else {
			this.pendingSlot = slot;
			this.switchElapsed = 0;
		}
	}
	/** 空闲时提前画好下一行。 */
	preheat(target, lines, showText) {
		const key = this.slotKey(target, showText);
		if (this.pool.some((slot) => slot.key === key)) return;
		this.prepare(target, lines, showText);
	}
	apply(slot) {
		this.slot = slot;
		this.material.uniforms.uMap.value = slot.texture;
		const layout = slot.layout;
		const bottoms = [
			1,
			1,
			1
		];
		if (layout) layout.rows.forEach((row, index) => {
			if (index < 3) bottoms[index] = index === layout.rows.length - 1 ? 1 : row.bottom / layout.height;
		});
		this.material.uniforms.uRowBottom.value.set(bottoms[0], bottoms[1], bottoms[2]);
	}
	/** 每帧：点亮位置、换行的信号切换、亮度（副歌、音频）。 */
	update(frame) {
		const content = this.content;
		if (!content) return;
		const palette = content.palette;
		let glitch = 0;
		if (this.switchElapsed < SWITCH_SECONDS$1) {
			this.switchElapsed += frame.staticMode ? SWITCH_SECONDS$1 : Math.max(frame.delta, 1 / 120);
			const t = Math.min(1, this.switchElapsed / SWITCH_SECONDS$1);
			if (t >= .45 && this.pendingSlot) {
				this.apply(this.pendingSlot);
				this.pendingSlot = null;
			}
			glitch = t >= 1 ? 0 : Math.sin(Math.PI * t) ** .7;
		}
		this.chorusGlow += (frame.chorus - this.chorusGlow) * (1 - Math.exp(-frame.delta * 3));
		const layout = this.slot?.layout;
		const reveal = layout ? resolveMachiBoardReveal(layout, frame.songTime) : [];
		this.material.uniforms.uReveal.value.set((reveal[0] ?? 0) / this.box.width, (reveal[1] ?? 0) / this.box.width, (reveal[2] ?? 0) / this.box.width);
		const uniforms = this.material.uniforms;
		uniforms.uBase.value.copy(this.blend.get("boardBase")).multiplyScalar(palette.boardIsLight ? .98 : 1);
		uniforms.uLitGain.value = palette.boardIsLight ? 1 : 1.25 + .2 * this.chorusGlow;
		uniforms.uUnlitGain.value = palette.boardIsLight ? 1 : .9;
		uniforms.uBright.value = 1 + .05 * frame.audio + .06 * this.chorusGlow;
		uniforms.uPeak.value = palette.boardIsLight ? PEAK.light : PEAK.dark;
		uniforms.uGlitch.value = glitch;
		uniforms.uTime.value = frame.ambientTime;
		uniforms.uSheen.value.copy(this.blend.get("moon")).multiplyScalar(.35);
		uniforms.uSwellAt.value.fromArray(frame.beat.swellAt);
		uniforms.uSwellAmp.value.fromArray(frame.beat.swellAmp);
	}
	/** 副歌的平滑权重（招牌跟着它加亮、不闪）。 */
	get chorus() {
		return this.chorusGlow;
	}
	/** 屏幕上有切换动画：暂停时也要继续出帧。 */
	get busy() {
		return this.switchElapsed < SWITCH_SECONDS$1;
	}
	dispose() {
		this.pool.forEach((slot) => slot.texture.dispose());
		this.geometries.forEach((geometry) => geometry.dispose());
	}
};
//#endregion
//#region src/components/visualizer/machi/scenes/konbini/konbiniSignPaint.ts
/** 前面店招：左边一个圆形 logo（主题图标），中间店名（曲名），右边小字 24H。 */
var paintKonbiniFascia = (canvas, paint) => {
	const context = context2d(canvas);
	const { width, height } = canvas;
	context.fillStyle = paint.base;
	context.fillRect(0, 0, width, height);
	const badge = height * .86;
	const badgeX = height * .3;
	const badgeY = (height - badge) / 2;
	context.fillStyle = paint.brand[0];
	context.beginPath();
	context.arc(badgeX + badge / 2, badgeY + badge / 2, badge / 2, 0, Math.PI * 2);
	context.fill();
	drawIcon(context, paint.icon, paint.fallbacks, badgeX + badge * .2, badgeY + badge * .2, badge * .6, "#ffffff", 2.4);
	const tagWidth = height * 1.5;
	const textLeft = badgeX + badge + height * .35;
	const textRight = width - tagWidth - height * .3;
	context.textBaseline = "middle";
	context.textAlign = "left";
	context.fillStyle = paint.text;
	fitFont(context, paint.font, paint.title, textRight - textLeft, height * .6);
	context.fillText(paint.title, textLeft, height * .53);
	context.fillStyle = paint.brand[2];
	context.beginPath();
	context.roundRect(width - tagWidth - height * .15, height * .18, tagWidth, height * .64, height * .12);
	context.fill();
	context.fillStyle = "#ffffff";
	context.textAlign = "center";
	fitFont(context, {
		...paint.font,
		weight: 800
	}, "24H", tagWidth * .8, height * .42);
	context.fillText("24H", width - tagWidth / 2 - height * .15, height * .52);
};
/** 立柱灯箱：上半品牌色带大图标，下半白底写 24 HOURS。 */
var paintKonbiniPylon = (canvas, paint) => {
	const context = context2d(canvas);
	const { width, height } = canvas;
	context.fillStyle = paint.base;
	context.fillRect(0, 0, width, height);
	context.fillStyle = paint.brand[0];
	context.fillRect(0, 0, width, height * .58);
	context.fillStyle = paint.brand[2];
	context.fillRect(0, height * .58, width, height * .05);
	const iconSize = height * .44;
	drawIcon(context, paint.icon, paint.fallbacks, (width - iconSize) / 2, height * .07, iconSize, "#ffffff", 2.6);
	context.fillStyle = paint.brand[2];
	context.textAlign = "center";
	context.textBaseline = "middle";
	fitFont(context, {
		...paint.font,
		weight: 800
	}, "24", width * .5, height * .26);
	context.fillText("24", width * .32, height * .8);
	context.fillStyle = "#2a2f3a";
	fitFont(context, paint.font, "HOURS", width * .36, height * .12);
	context.fillText("HOURS", width * .66, height * .8);
};
/** 玻璃上的海报：色底、大图标、标题（歌手 / 专辑）、角上一个小标签。 */
var paintKonbiniPoster = (canvas, paint) => {
	const context = context2d(canvas);
	const { width, height } = canvas;
	context.fillStyle = paint.background;
	context.fillRect(0, 0, width, height);
	context.strokeStyle = paint.ink;
	context.globalAlpha = .18;
	context.lineWidth = width * .02;
	context.strokeRect(width * .05, width * .05, width * .9, height - width * .1);
	context.globalAlpha = 1;
	const iconSize = width * .5;
	drawIcon(context, paint.icon, paint.fallbacks, (width - iconSize) / 2, height * .12, iconSize, paint.ink, 2.4);
	context.fillStyle = paint.ink;
	context.textAlign = "center";
	context.textBaseline = "middle";
	const headingPx = fitFont(context, paint.font, paint.heading, width * .84, width * .15);
	wrapText(context, paint.heading, width * .84, 2).forEach((line, index) => context.fillText(line, width / 2, height * .62 + index * headingPx * 1.15));
	context.globalAlpha = .75;
	fitFont(context, {
		...paint.font,
		weight: Math.max(400, paint.font.weight - 300)
	}, paint.body, width * .8, width * .075);
	context.fillText(paint.body, width / 2, height * .86);
	context.globalAlpha = 1;
	context.save();
	context.translate(width * .78, height * .07);
	context.rotate(.22);
	context.fillStyle = paint.accent;
	context.beginPath();
	context.roundRect(-width * .17, -width * .06, width * .34, width * .12, width * .03);
	context.fill();
	context.fillStyle = "#ffffff";
	fitFont(context, {
		...paint.font,
		weight: 800
	}, paint.tag, width * .28, width * .08);
	context.fillText(paint.tag, 0, width * .005);
	context.restore();
};
/** 广告塔顶的屋顶 logo：品牌色三角、内圈一道第三色描边、中间一个大的主题图标。 */
var paintKonbiniRoofLogo = (canvas, paint) => {
	const context = context2d(canvas);
	const { width, height } = canvas;
	context.clearRect(0, 0, width, height);
	const path = new Path2D();
	paint.corners.forEach((corner, index) => index === 0 ? path.moveTo(corner.x, corner.y) : path.lineTo(corner.x, corner.y));
	path.closePath();
	context.fillStyle = paint.brand[0];
	context.fill(path);
	const cx = paint.corners.reduce((sum, corner) => sum + corner.x, 0) / paint.corners.length;
	const cy = paint.corners.reduce((sum, corner) => sum + corner.y, 0) / paint.corners.length;
	const inset = (scale) => {
		const inner = new Path2D();
		paint.corners.forEach((corner, index) => {
			const x = cx + (corner.x - cx) * scale;
			const y = cy + (corner.y - cy) * scale;
			if (index === 0) inner.moveTo(x, y);
			else inner.lineTo(x, y);
		});
		inner.closePath();
		return inner;
	};
	context.lineJoin = "round";
	context.strokeStyle = paint.brand[1];
	context.lineWidth = width * .022;
	context.stroke(inset(.86));
	context.strokeStyle = paint.brand[2];
	context.lineWidth = width * .014;
	context.stroke(inset(.78));
	const size = Math.min(...paint.corners.map((corner) => Math.hypot(corner.x - cx, corner.y - cy))) * .62;
	context.save();
	context.translate(cx, cy);
	context.rotate(paint.rotation);
	drawIcon(context, paint.icon, paint.fallbacks, -size / 2, -size / 2, size, "#ffffff", 2.6);
	context.restore();
};
/** 窗内霓虹：透明底上一个发光的图标线稿（加色混合贴在玻璃后面）。 */
var paintKonbiniNeon = (canvas, icon, fallbacks, color) => {
	const context = context2d(canvas);
	const { width, height } = canvas;
	context.clearRect(0, 0, width, height);
	const size = Math.min(width, height) * .7;
	const x = (width - size) / 2;
	const y = (height - size) / 2;
	context.shadowColor = color;
	context.shadowBlur = size * .12;
	drawIcon(context, icon, fallbacks, x, y, size, color, 1.6);
	context.shadowBlur = size * .04;
	drawIcon(context, icon, fallbacks, x, y, size, "#ffffff", .6);
	context.shadowBlur = 0;
};
/** 门口 A 字立牌：黑板底、粉笔字。 */
var paintKonbiniAFrame = (canvas, paint) => {
	const context = context2d(canvas);
	const { width, height } = canvas;
	context.fillStyle = "#7a5a3a";
	context.fillRect(0, 0, width, height);
	context.fillStyle = "#1f2a25";
	context.fillRect(width * .05, width * .05, width * .9, height - width * .1);
	context.textAlign = "center";
	context.textBaseline = "middle";
	context.fillStyle = paint.accent;
	fitFont(context, paint.font, paint.heading, width * .8, width * .09);
	context.fillText(paint.heading, width / 2, height * .12);
	context.fillStyle = paint.chalk;
	const titlePx = fitFont(context, paint.font, paint.title, width * .82, width * .15, width * .08);
	wrapText(context, paint.title, width * .82, 2).forEach((line, index) => context.fillText(line, width / 2, height * .3 + index * titlePx * 1.2));
	context.globalAlpha = .85;
	context.font = fontSpec({
		...paint.font,
		weight: Math.max(400, paint.font.weight - 300)
	}, width * .065);
	wrapText(context, paint.note, width * .8, 4).forEach((line, index) => context.fillText(line, width / 2, height * .55 + index * width * .085));
	context.globalAlpha = 1;
	drawIcon(context, paint.icon, paint.fallbacks, width * .38, height * .8, width * .24, paint.accent, 1.8);
};
//#endregion
//#region src/components/visualizer/machi/scenes/konbini/konbiniSigns.ts
var canvasTexture$1 = (canvas, anisotropy = 4) => {
	const texture = new CanvasTexture(canvas);
	texture.colorSpace = SRGBColorSpace;
	texture.anisotropy = anisotropy;
	return texture;
};
var placedPlane$1 = (material, width, height, position, rotationY, name) => {
	const result = new Mesh(new PlaneGeometry(width, height), material);
	result.name = name;
	result.position.copy(position);
	result.rotation.y = rotationY;
	return result;
};
var KonbiniSigns = class {
	constructor(materials, blend, placements) {
		this.group = new Group();
		this.boardTarget = null;
		this.statics = [];
		this.content = null;
		this.lines = [];
		this.group.name = "Signs";
		this.screen = new MachiLyricScreen(materials, blend, BOARD.faceWidth - .14, BOARD.faceHeight - .12);
		placements.boardFaces.forEach((face, index) => {
			this.group.add(this.screen.createFace(face.position, face.rotationY, `Board/face${index}`));
		});
		const fasciaFront = placements.fasciaFaces[0];
		this.fascia = this.staticSign(materials, 1600, Math.round(1600 * fasciaFront.height / fasciaFront.width), .78, "basic");
		this.group.add(placedPlane$1(this.fascia.material, fasciaFront.width, fasciaFront.height, fasciaFront.position, fasciaFront.rotationY, "Fascia/front"));
		const fasciaRight = placements.fasciaFaces[1];
		this.led = new MachiLedStrip(materials, blend, fasciaRight.width, fasciaRight.height);
		this.group.add(this.led.createFace(fasciaRight.position, fasciaRight.rotationY, "Fascia/led"));
		const pylonFace = placements.pylonFaces[0];
		this.pylon = this.staticSign(materials, 384, Math.round(384 * pylonFace.height / pylonFace.width), .95, "basic");
		placements.pylonFaces.forEach((face, index) => {
			this.group.add(placedPlane$1(this.pylon.material, face.width, face.height, face.position, face.rotationY, `Pylon/face${index}`));
		});
		this.posters = [0, 1].map((index) => {
			const sign = this.staticSign(materials, 256, 364, .95, "basic");
			const position = new Vector3(-4.05 + index * .72, 1.62, STORE.z1 - .075);
			this.group.add(placedPlane$1(sign.material, .56, .8, position, 0, `Poster${index}`));
			return sign;
		});
		this.neon = this.staticSign(materials, 256, 256, 1.6, "additive");
		this.group.add(placedPlane$1(this.neon.material, .86, .86, new Vector3(STORE.x1 - .1, 1.55, -1.95), Math.PI / 2, "Neon"));
		const lid = placements.boardLid;
		const reach = Math.max(...lid.shape.map((point) => point.length())) * 1.02;
		this.roofLogo = this.staticSign(materials, 512, 512, 1, "toon");
		this.roofLogo.texture.repeat.set(1 / (2 * reach), 1 / (2 * reach));
		this.roofLogo.texture.offset.set(.5, .5);
		this.roofLogo.material.emissive.setScalar(.32);
		this.roofLogo.material.emissiveMap = this.roofLogo.texture;
		this.roofCorners = lid.shape.map((point) => ({
			x: (point.x / (2 * reach) + .5) * 512,
			y: (.5 - point.y / (2 * reach)) * 512
		}));
		const logoGeometry = new ShapeGeometry(new Shape(lid.shape));
		logoGeometry.rotateX(-Math.PI / 2);
		const logo = new Mesh(logoGeometry, this.roofLogo.material);
		logo.name = "Board/roofLogo";
		logo.position.set(lid.center.x, lid.topY + .004, lid.center.z);
		logo.receiveShadow = true;
		this.group.add(logo);
		const aFace = placements.aFrameFaces[0];
		this.aFrame = this.staticSign(materials, 256, Math.round(256 * aFace.height / aFace.width), 1, "toon");
		const aMesh = placedPlane$1(this.aFrame.material, aFace.width, aFace.height, aFace.position, aFace.rotationY, "AFrame/face");
		aMesh.rotateX(-(aFace.lean ?? 12 * DEG$3));
		this.group.add(aMesh);
	}
	/** 一块静态招牌：一张 canvas 贴图 + 材质（自发光、加色或受光）。 */
	staticSign(materials, width, height, level, kind) {
		const canvas = createCanvas(width, height);
		const texture = canvasTexture$1(canvas);
		const material = kind === "toon" ? materials.track(new MeshToonMaterial({
			map: texture,
			gradientMap: materials.gradient
		})) : materials.track(new MeshBasicMaterial({
			map: texture,
			transparent: kind === "additive",
			blending: kind === "additive" ? 2 : 1,
			depthWrite: kind !== "additive"
		}));
		if (material instanceof MeshBasicMaterial) material.color.setScalar(level);
		const sign = {
			canvas,
			texture,
			material,
			level
		};
		this.statics.push(sign);
		return sign;
	}
	/** 换歌 / 换主题：重画所有静态招牌，牌面按新颜色重画。 */
	setContent(content) {
		this.content = content;
		const { palette, font, song, fallbacks } = content;
		const icon = (index) => content.icons.length ? content.icons[index % content.icons.length] : fallbacks[index % fallbacks.length];
		const title = song.title || song.album || "KONBINI";
		paintKonbiniFascia(this.fascia.canvas, {
			font,
			title,
			icon: icon(0),
			fallbacks,
			base: palette.signBase,
			text: palette.signText,
			brand: palette.brand
		});
		paintKonbiniPylon(this.pylon.canvas, {
			font,
			icon: icon(0),
			fallbacks,
			base: palette.signBase,
			brand: palette.brand
		});
		paintKonbiniPoster(this.posters[0].canvas, {
			font,
			heading: song.artist || title,
			body: song.album || "NOW ON SALE",
			icon: icon(1),
			fallbacks,
			background: palette.brand[1],
			ink: palette.brand[0],
			accent: palette.brand[2],
			tag: "NEW"
		});
		paintKonbiniPoster(this.posters[1].canvas, {
			font,
			heading: content.theme.name && content.theme.provider === "AI" ? content.theme.name : song.album || title,
			body: "LIMITED",
			icon: icon(2),
			fallbacks,
			background: palette.brand[2],
			ink: "#ffffff",
			accent: palette.brand[0],
			tag: "限定"
		});
		paintKonbiniNeon(this.neon.canvas, icon(0), fallbacks, palette.neon);
		paintKonbiniRoofLogo(this.roofLogo.canvas, {
			corners: this.roofCorners,
			icon: icon(0),
			fallbacks,
			brand: palette.brand,
			rotation: -Math.PI / 4
		});
		const hasThemeName = !!content.theme.name && content.theme.provider === "AI";
		paintKonbiniAFrame(this.aFrame.canvas, {
			font,
			heading: "本日のテーマ",
			title: hasThemeName ? content.theme.name : title,
			note: (hasThemeName ? content.theme.description : song.artist) || "",
			icon: icon(1),
			fallbacks,
			chalk: "#eef1ea",
			accent: palette.brand[0]
		});
		this.statics.forEach((sign) => {
			sign.texture.needsUpdate = true;
		});
		this.screen.setContent({
			palette,
			font,
			measure: createMachiMeasure(font),
			matchers: prepareWordColorMatchers(content.theme.wordColors),
			cardTitle: `♪ ${song.title || "KONBINI"}`,
			cardSubtitle: song.artist || song.album || ""
		});
		this.led.invalidate();
	}
	/** 换牌面（静态模式、暂停时直接换）。 */
	showBoard(target, lines, immediate, showText = true) {
		this.lines = lines;
		this.boardTarget = target;
		this.screen.show(target, lines, immediate, showText);
		this.led.invalidate();
	}
	/** 空闲时提前画好下一行。 */
	preheat(target, lines, showText) {
		this.screen.preheat(target, lines, showText);
	}
	/** 每帧：屏幕、LED 滚动、招牌亮度（闪烁、副歌、音频）。 */
	update(frame) {
		const content = this.content;
		if (!content) return;
		this.screen.update(frame);
		const chorus = this.screen.chorus;
		if (!this.led.hasText && this.boardTarget) this.led.setText(resolveMachiTickerText(this.boardTarget, this.lines, content.song, "KONBINI"), content.font);
		this.led.update({
			delta: frame.delta,
			staticMode: frame.staticMode,
			speed: 1 + .5 * chorus,
			audio: frame.audio
		});
		const flicker = chorus > .5 ? 1 : frame.flicker;
		const lift = 1 + .08 * chorus + .05 * frame.audio;
		const { beat } = frame;
		this.setLevel(this.fascia, this.fascia.level * lift * machiLightboxGroup(beat, 2));
		this.setLevel(this.pylon, this.pylon.level * flicker * lift * machiLightboxGroup(beat, 0));
		const neonPulse = frame.staticMode ? 1 : .85 + .15 * Math.sin(frame.ambientTime * 2.2) + .4 * chorus;
		this.setLevel(this.neon, this.neon.level * neonPulse * machiNeonGroup(beat, 0));
	}
	setLevel(sign, level) {
		if (sign.material instanceof MeshBasicMaterial) sign.material.color.setScalar(level);
	}
	/** 屏幕上有招牌在动画：暂停时也要继续出帧。 */
	get busy() {
		return this.screen.busy;
	}
	dispose() {
		this.screen.dispose();
		this.led.dispose();
		this.statics.forEach((sign) => sign.texture.dispose());
		this.group.traverse((object) => {
			if (object instanceof Mesh && object.material !== this.screen.material && object.material !== this.led.material) object.geometry.dispose();
		});
	}
};
//#endregion
//#region src/components/visualizer/machi/scenes/konbini/props.ts
var v$2 = (x, y, z) => new Vector3(x, y, z);
/** 自动贩卖机：机身、上部陈列窗（发光 + 样品罐）、按钮条、投币区、取物口。 */
var buildVendingMachine = (materials, name, cans) => {
	const { width: w, depth: d, height: h } = PROPS.vending;
	const parts = [
		boxAt(materials.toon("vendingBody"), [
			w,
			h,
			d
		], [
			0,
			0,
			0
		], {
			radius: .05,
			name: "Body"
		}),
		boxAt(materials.toon("darkMetal"), [
			w + .04,
			.08,
			d + .04
		], [
			0,
			0,
			0
		], {
			radius: .02,
			name: "Plinth"
		}),
		boxAt(materials.toon("vendingAccent"), [
			w - .08,
			.06,
			.02
		], [
			0,
			h - .12,
			d / 2
		], {
			radius: .01,
			name: "TopStripe"
		}),
		boxAt(materials.toon("darkMetal"), [
			w - .3,
			.2,
			.04
		], [
			-.08,
			.16,
			d / 2 - .01
		], {
			radius: .02,
			name: "Dispenser"
		}),
		boxAt(materials.toon("metal"), [
			.18,
			.42,
			.03
		], [
			w / 2 - .17,
			.62,
			d / 2
		], {
			radius: .02,
			name: "CoinPanel"
		})
	];
	const windowHeight = .86;
	const glow = mesh(new PlaneGeometry(w - .12, windowHeight), materials.glow("vendingGlow"), {
		name: "Display",
		castShadow: false,
		receiveShadow: false
	});
	glow.position.set(0, h - .2 - windowHeight / 2, d / 2 - .05);
	parts.push(glow);
	const buttons = new InstancedMesh(roundedBox(.05, .022, .02, .006), materials.glow("redLamp"), 16);
	buttons.name = "Buttons";
	const matrix = new Matrix4();
	for (let index = 0; index < 16; index += 1) {
		const row = Math.floor(index / 8);
		matrix.makeTranslation(-w / 2 + .1 + index % 8 * ((w - .2) / 7), h - .2 - (row === 0 ? .42 : .91), d / 2 - .02);
		buttons.setMatrixAt(index, matrix);
	}
	parts.push(buttons);
	for (let row = 0; row < 2; row += 1) for (let column = 0; column < 8; column += 1) cans.push({
		x: -w / 2 + .1 + column * ((w - .2) / 7),
		y: h - .2 - windowHeight + .08 + row * .44,
		z: d / 2 - .12,
		color: (column + row * 3) % 8
	});
	return group(name, ...parts);
};
/** 菜篮自行车（日式 mamachari）：本地坐标沿 +x 是车头。 */
var buildBicycle = (materials, name) => {
	const frame = materials.toon("bike");
	const metal = materials.toon("metal");
	const rubber = materials.toon("rubber");
	const wheelRadius = .33;
	const parts = [];
	const wheel = (x) => {
		const tire = mesh(new TorusGeometry(wheelRadius, .028, 6, 28), rubber, { name: "Tire" });
		tire.position.set(x, .36, 0);
		const rim = mesh(new TorusGeometry(.30000000000000004, .01, 4, 24), metal, { name: "Rim" });
		rim.position.copy(tire.position);
		const hub = mesh(new CylinderGeometry(.03, .03, .09, 8), metal, { name: "Hub" });
		hub.rotation.x = Math.PI / 2;
		hub.position.copy(tire.position);
		parts.push(tire, rim, hub);
		for (let index = 0; index < 6; index += 1) {
			const angle = index * Math.PI / 6;
			const a = tire.position.clone().add(v$2(Math.cos(angle) * .30000000000000004, Math.sin(angle) * .30000000000000004, 0));
			const b = tire.position.clone().add(v$2(-Math.cos(angle) * .30000000000000004, -Math.sin(angle) * .30000000000000004, 0));
			parts.push(tubeBetween(metal, a, b, .004, {
				segments: 3,
				castShadow: false,
				name: "Spoke"
			}));
		}
	};
	const rearX = -.55;
	const frontX = .58;
	wheel(rearX);
	wheel(frontX);
	const axleY = .36;
	const bottomBracket = v$2(-.05, .3, 0);
	const seatTop = v$2(-.25, .86, 0);
	const headTop = v$2(.42, .95, 0);
	const headLow = v$2(.48, .66, 0);
	parts.push(tubeBetween(frame, bottomBracket, seatTop, .022, { name: "SeatTube" }), tubeBetween(frame, bottomBracket, headLow, .026, { name: "DownTube" }), tubeBetween(frame, headLow, headTop, .024, { name: "HeadTube" }), tubeBetween(frame, bottomBracket, v$2(rearX, axleY, .05), .014, { name: "ChainStay" }), tubeBetween(frame, v$2(-.22, .78, 0), v$2(rearX, axleY, .05), .014, { name: "SeatStay" }), tubeBetween(metal, headLow, v$2(frontX, axleY, 0), .016, { name: "Fork" }));
	parts.push(boxAt(rubber, [
		.24,
		.06,
		.13
	], [
		seatTop.x - .02,
		seatTop.y,
		0
	], {
		radius: .025,
		name: "Saddle"
	}));
	parts.push(tubeBetween(metal, v$2(headTop.x - .12, headTop.y + .08, -.26), v$2(headTop.x - .12, headTop.y + .08, .26), .014, { name: "Handlebar" }));
	parts.push(tubeBetween(metal, headTop, v$2(headTop.x - .1, headTop.y + .08, 0), .016, { name: "Stem" }));
	parts.push(boxAt(frame, [
		.42,
		.09,
		.025
	], [
		-.28,
		.28,
		.07
	], {
		radius: .02,
		name: "ChainGuard"
	}));
	parts.push(boxAt(metal, [
		.38,
		.02,
		.2
	], [
		-.5700000000000001,
		.72,
		0
	], {
		radius: .006,
		name: "Carrier"
	}));
	parts.push(boxAt(metal, [
		.32,
		.22,
		.3
	], [
		.62,
		.82,
		0
	], {
		radius: .02,
		name: "Basket"
	}));
	parts.push(tubeBetween(metal, v$2(-.45000000000000007, .31, .04), v$2(-.30000000000000004, .01, .14), .01, { name: "Kickstand" }));
	const bike = group(name, ...parts);
	bike.rotation.x = -4 * DEG$3;
	return bike;
};
/** 空调外机：机身、圆形出风格栅、会转的风扇叶、冷媒管。正面朝 +z。 */
var buildAcUnit = (materials, name, fans) => {
	const body = materials.toon("acUnit");
	const dark = materials.toon("darkMetal");
	const parts = [boxAt(body, [
		.82,
		.62,
		.3
	], [
		0,
		.04,
		0
	], {
		radius: .04,
		name: "Body"
	}), boxAt(dark, [
		.86,
		.04,
		.34
	], [
		0,
		0,
		0
	], {
		radius: .01,
		name: "Feet"
	})];
	const grille = mesh(new CylinderGeometry(.22, .22, .02, 20), dark, { name: "Grille" });
	grille.rotation.x = Math.PI / 2;
	grille.position.set(-.12, .36, .15);
	parts.push(grille);
	const blades = [];
	for (let index = 0; index < 3; index += 1) {
		const blade = mesh(roundedBox(.18, .07, .01, .004), materials.toon("metal"), {
			name: "Blade",
			castShadow: false
		});
		blade.position.set(Math.cos(index * 2 * Math.PI / 3) * .09, Math.sin(index * 2 * Math.PI / 3) * .09, 0);
		blade.rotation.z = index * 2 * Math.PI / 3;
		blades.push(blade);
	}
	const fan = group("Fan", ...blades);
	fan.position.set(-.12, .36, .165);
	fan.userData.dynamic = true;
	fans.push(fan);
	parts.push(fan);
	parts.push(boxAt(dark, [
		.04,
		.3,
		.04
	], [
		.32,
		.1,
		-.14
	], {
		radius: .01,
		name: "Pipe"
	}));
	return group(name, ...parts);
};
/** 路灯：锥形灯杆、伸出的灯臂、灯头（底面发光）。 */
var buildStreetLamp = (materials) => {
	const { x, z, height, arm } = PROPS.streetLamp;
	const metal = materials.toon("metal");
	const parts = [
		cylinderAt(metal, .085, height, [
			0,
			LEVEL$2.lot,
			0
		], {
			radiusTop: .055,
			segments: 10,
			name: "Pole"
		}),
		cylinderAt(materials.toon("darkMetal"), .12, .3, [
			0,
			LEVEL$2.lot,
			0
		], {
			segments: 10,
			name: "Foot"
		}),
		tubeBetween(metal, v$2(0, LEVEL$2.lot + height - .15, 0), v$2(-arm * .55, LEVEL$2.lot + height + .12, 0), .04, { name: "Arm" }),
		tubeBetween(metal, v$2(-arm * .55, LEVEL$2.lot + height + .12, 0), v$2(-arm, LEVEL$2.lot + height + .08, 0), .04, { name: "Arm" }),
		boxAt(materials.toon("darkMetal"), [
			.56,
			.1,
			.24
		], [
			-arm - .12,
			LEVEL$2.lot + height,
			0
		], {
			radius: .04,
			name: "Head"
		})
	];
	const lens = mesh(new PlaneGeometry(.46, .16), materials.glow("lampHead"), {
		name: "Lens",
		castShadow: false,
		receiveShadow: false
	});
	lens.rotation.x = Math.PI / 2;
	lens.position.set(-arm - .12, LEVEL$2.lot + height - .003, 0);
	parts.push(lens);
	const lamp = group("StreetLamp", ...parts);
	lamp.position.set(x, 0, z);
	return {
		group: lamp,
		head: v$2(x - arm - .12, LEVEL$2.lot + height - .02, z)
	};
};
/** 电线杆：混凝土杆、两层横担与瓷瓶、变压器、底部黄黑护套；电线顺着左边沿伸出底座。 */
var buildUtilityPole = (materials) => {
	const { x, z, height } = PROPS.utilityPole;
	const top = LEVEL$2.lot + height;
	const parts = [
		cylinderAt(materials.toon("pole"), .15, height, [
			x,
			LEVEL$2.lot,
			z
		], {
			radiusTop: .11,
			segments: 14,
			name: "Pole"
		}),
		cylinderAt(materials.toon("caution"), .165, 1.6, [
			x,
			LEVEL$2.lot,
			z
		], {
			segments: 14,
			name: "Guard"
		}),
		cylinderAt(materials.toon("acUnit"), .2, .62, [
			x + .32,
			top - 2.2,
			z
		], {
			segments: 12,
			name: "Transformer"
		}),
		tubeBetween(materials.toon("darkMetal"), v$2(x, top - 1.9, z), v$2(x + .32, top - 1.9, z), .03, { name: "TransformerBracket" })
	];
	const insulators = [];
	const wireEnds = [];
	[top - .7, top - .25].forEach((y, level) => {
		const span = level === 0 ? .9 : 1.2;
		parts.push(boxSpan(materials.toon("darkMetal"), x - span / 2, x + span / 2, y - .05, y + .05, z - .06, z + .06, {
			radius: .015,
			name: "Crossarm"
		}));
		[
			-span / 2 + .08,
			0,
			span / 2 - .08
		].forEach((offset) => {
			if (offset === 0 && level === 1) return;
			insulators.push(v$2(x + offset, y + .05, z));
		});
	});
	insulators.forEach((point) => {
		parts.push(cylinderAt(materials.toon("white"), .04, .1, [
			point.x,
			point.y,
			point.z
		], {
			radiusTop: .025,
			segments: 8,
			name: "Insulator"
		}));
		wireEnds.push(point.clone().setY(point.y + .09));
	});
	const wire = materials.toon("wire");
	wireEnds.forEach((end, index) => {
		const backEnd = v$2(end.x + (index - 2) * .03, end.y - .3, -BASE.half);
		const frontEnd = v$2(end.x + (index - 2) * .03, end.y - .2, BASE.half);
		parts.push(sagWire(wire, end, backEnd, .55 + index * .04));
		parts.push(sagWire(wire, end, frontEnd, .35 + index * .03));
	});
	parts.push(sagWire(wire, v$2(x + .1, top - 2.6, z), v$2(STORE.x0 + .1, STORE.parapetTop - .1, STORE.z1 - .1), .35, .01));
	parts.push(boxAt(materials.toon("brand2"), [
		.03,
		.42,
		.14
	], [
		x + .15,
		LEVEL$2.lot + 1.9,
		z
	], {
		radius: .01,
		name: "AddressPlate"
	}));
	return group("UtilityPole", ...parts);
};
/** 立柱灯箱：两根立柱托着一个双面灯箱（字面另挂）。 */
var buildPylon$1 = (materials) => {
	const { x, z, height } = PROPS.pylon;
	const box = {
		w: 1.35,
		h: 1.25,
		d: .32
	};
	const rotationY = 45 * DEG$3;
	const pylon = group("Pylon", ...[
		boxAt(materials.toon("darkMetal"), [
			.12,
			height - box.h,
			.12
		], [
			-.42,
			LEVEL$2.lot,
			0
		], {
			radius: .02,
			name: "Post"
		}),
		boxAt(materials.toon("darkMetal"), [
			.12,
			height - box.h,
			.12
		], [
			.42,
			LEVEL$2.lot,
			0
		], {
			radius: .02,
			name: "Post"
		}),
		boxAt(materials.toon("signBase"), [
			box.w,
			box.h,
			box.d
		], [
			0,
			LEVEL$2.lot + height - box.h,
			0
		], {
			radius: .05,
			name: "Box"
		}),
		boxAt(materials.toon("brand0"), [
			box.w + .04,
			.1,
			box.d + .04
		], [
			0,
			LEVEL$2.lot + height - .04,
			0
		], {
			radius: .03,
			name: "Cap"
		}),
		boxAt(materials.toon("brand2"), [
			box.w + .02,
			.07,
			box.d + .02
		], [
			0,
			LEVEL$2.lot + height - box.h,
			0
		], {
			radius: .02,
			name: "Base"
		}),
		boxAt(materials.toon("concrete"), [
			1,
			.18,
			.4
		], [
			0,
			LEVEL$2.lot,
			0
		], {
			radius: .03,
			name: "Footing"
		})
	]);
	pylon.position.set(x, 0, z);
	pylon.rotation.y = rotationY;
	const center = v$2(x, LEVEL$2.lot + height - box.h / 2 - .02, z);
	const normal = v$2(Math.sin(rotationY), 0, Math.cos(rotationY));
	return {
		group: pylon,
		faces: [0, Math.PI].map((turn) => ({
			position: center.clone().addScaledVector(normal, (turn === 0 ? 1 : -1) * (box.d / 2 + .006)),
			rotationY: rotationY + turn,
			width: box.w - .12,
			height: box.h - .22
		}))
	};
};
/** 路口的反光镜：橙色立杆、圆镜。 */
var buildCurveMirror = (materials) => {
	const { x, z, height } = PROPS.curveMirror;
	const pole = materials.toon("mirrorPole");
	const parts = [cylinderAt(pole, .035, height, [
		0,
		LEVEL$2.lot,
		0
	], {
		segments: 8,
		name: "Pole"
	}), tubeBetween(pole, v$2(0, LEVEL$2.lot + height - .1, 0), v$2(.2, LEVEL$2.lot + height - .1, -.14), .025, { name: "Bracket" })];
	[mesh(new TorusGeometry(.3, .035, 6, 24), pole, { name: "Rim" }), mesh(new CircleGeometry(.29, 24), materials.toon("metal"), {
		name: "Mirror",
		castShadow: false
	})].forEach((part) => {
		part.position.set(.26, LEVEL$2.lot + height - .1, -.18);
		part.rotation.y = 125 * DEG$3;
		part.rotateX(-12 * DEG$3);
		parts.push(part);
	});
	const mirror = group("CurveMirror", ...parts);
	mirror.position.set(x, 0, z);
	return mirror;
};
/** 停车标志：倒三角红牌、白边。 */
var buildStopSign = (materials) => {
	const { x, z, height } = PROPS.stopSign;
	const shape = new Shape();
	const r = .36;
	for (let index = 0; index < 3; index += 1) {
		const angle = -Math.PI / 2 + index * 2 * Math.PI / 3;
		const px = Math.cos(angle) * r;
		const py = Math.sin(angle) * r;
		if (index === 0) shape.moveTo(px, py);
		else shape.lineTo(px, py);
	}
	shape.closePath();
	const plate = new ExtrudeGeometry(shape, {
		depth: .02,
		bevelEnabled: true,
		bevelSize: .03,
		bevelThickness: .01,
		bevelSegments: 1
	});
	const parts = [cylinderAt(materials.toon("metal"), .03, height, [
		0,
		LEVEL$2.lot,
		0
	], {
		segments: 8,
		name: "Pole"
	})];
	const back = mesh(plate, materials.toon("white"), { name: "Rim" });
	back.position.set(0, LEVEL$2.lot + height - .15, .03);
	const face = mesh(new ShapeGeometry(shape), materials.toon("stopRed"), { name: "Face" });
	face.scale.setScalar(.86);
	face.position.set(0, LEVEL$2.lot + height - .15 - .012, .08);
	parts.push(back, face);
	const sign = group("StopSign", ...parts);
	sign.position.set(x, 0, z);
	sign.rotation.y = 60 * DEG$3;
	return sign;
};
/** 店前的分类垃圾箱：三个，盖子是招牌色。 */
var buildTrash = (materials) => {
	const { x, z } = PROPS.trash;
	const trash = group("TrashBins", ...[
		"brand0",
		"brand2",
		"trim"
	].flatMap((lid, index) => [boxAt(materials.toon("acUnit"), [
		.34,
		.82,
		.36
	], [
		(index - 1) * .37,
		LEVEL$2.lot,
		0
	], {
		radius: .03,
		name: "Bin"
	}), boxAt(materials.toon(lid), [
		.36,
		.08,
		.38
	], [
		(index - 1) * .37,
		LEVEL$2.lot + .82,
		0
	], {
		radius: .03,
		name: "Lid"
	})]));
	trash.position.set(x, 0, z);
	return trash;
};
/** 伞架（几把收着的伞）与地上撑开晾着的一把伞。 */
var buildUmbrellas = (materials, variation) => {
	const { x, z } = PROPS.umbrellaStand;
	const umbrella = materials.toon("umbrella");
	const parts = [boxAt(materials.toon("metal"), [
		.36,
		.5,
		.22
	], [
		0,
		LEVEL$2.lot,
		0
	], {
		radius: .02,
		name: "Stand"
	})];
	if (variation.umbrellaInStand) [
		-.09,
		.04,
		.11
	].forEach((offset, index) => {
		const closed = mesh(new ConeGeometry(.05, .72, 8), index === 1 ? materials.toon("trim") : umbrella, { name: "Closed" });
		closed.position.set(offset, LEVEL$2.lot + .4, (index - 1) * .04);
		closed.rotation.z = (index - 1) * .12;
		closed.rotation.x = Math.PI;
		parts.push(closed);
	});
	const stand = group("UmbrellaStand", ...parts);
	stand.position.set(x, 0, z);
	const result = [stand];
	if (variation.openUmbrella) {
		const canopy = mesh(new ConeGeometry(.48, .28, 8, 1, true), umbrella, { name: "Canopy" });
		canopy.material = umbrella;
		const open = group("OpenUmbrella", canopy, tubeBetween(materials.toon("darkMetal"), v$2(0, .14, 0), v$2(0, -.45, 0), .01, { name: "Shaft" }));
		open.position.set(x - .75, LEVEL$2.lot + .32, z + .55);
		open.rotation.set(.9, .6, .4);
		result.push(open);
	}
	return result;
};
/** 门口的 A 字立牌：两块斜靠的板，正面贴主题名。 */
var buildAFrame = (materials) => {
	const { x, z } = PROPS.aFrame;
	const lean = 12 * DEG$3;
	const board = {
		w: .56,
		h: .82
	};
	const rotationY = 30 * DEG$3;
	const parts = [];
	[1, -1].forEach((side) => {
		const panel = mesh(roundedBox(board.w, board.h, .03, .012), materials.toon("darkMetal"), { name: "Panel" });
		panel.position.set(0, LEVEL$2.lot + Math.cos(lean) * board.h / 2, side * Math.sin(lean) * board.h / 2);
		panel.rotation.x = side * -lean;
		parts.push(panel);
	});
	const frame = group("AFrame", ...parts);
	frame.position.set(x, 0, z);
	frame.rotation.y = rotationY;
	const normal = v$2(Math.sin(rotationY), 0, Math.cos(rotationY));
	return {
		group: frame,
		faces: [{
			position: v$2(x, LEVEL$2.lot + Math.cos(lean) * board.h / 2, z).addScaledVector(normal, Math.sin(lean) * board.h / 2 + .02),
			rotationY,
			width: board.w - .06,
			height: board.h - .08,
			lean
		}]
	};
};
/**
* 按歌变的道具 Group "SongProps"：自行车（一到两辆、停在哪、颜色走调色板）、伞架里的伞、地上晾着的伞。
* 换歌时整组换掉重建，其余道具不动。
*/
var buildKonbiniSongProps = (materials, variation) => {
	const parts = [];
	const firstSlot = PROPS.bikeSlots[variation.bikeSlot];
	const bike = buildBicycle(materials, "Bicycle0");
	bike.position.set(firstSlot.x, LEVEL$2.lot, firstSlot.z);
	bike.rotation.y = Math.PI + variation.bikeYaw;
	parts.push(bike);
	if (variation.secondBike) {
		const otherSlot = PROPS.bikeSlots[variation.bikeSlot === 0 ? 1 : 0];
		const second = buildBicycle(materials, "Bicycle1");
		second.position.set(otherSlot.x, LEVEL$2.lot, otherSlot.z + .05);
		second.rotation.y = Math.PI - variation.bikeYaw * .7;
		parts.push(second);
	}
	parts.push(...buildUmbrellas(materials, variation));
	return group("SongProps", ...parts);
};
var buildKonbiniProps = (materials) => {
	const fans = [];
	const cans = [];
	const vendingPanels = [];
	const machines = PROPS.vending.z.map((z, index) => {
		const localCans = [];
		const machine = buildVendingMachine(materials, `Vending${index}`, localCans);
		machine.position.set(PROPS.vending.x + PROPS.vending.depth / 2 + .02, LEVEL$2.lot, z);
		machine.rotation.y = Math.PI / 2;
		localCans.forEach((can) => {
			cans.push({
				x: machine.position.x + can.z,
				y: LEVEL$2.lot + can.y,
				z: z - can.x,
				color: can.color
			});
		});
		vendingPanels.push({
			position: v$2(machine.position.x + PROPS.vending.depth / 2 + .004, LEVEL$2.lot + PROPS.vending.height - .2 - .43, z),
			rotationY: Math.PI / 2,
			width: PROPS.vending.width - .12,
			height: .86
		});
		return machine;
	});
	const canBatch = new InstancedMesh(new CylinderGeometry(.5, .5, 1, 8), materials.product, cans.length);
	canBatch.name = "SampleCans";
	canBatch.castShadow = false;
	const colorIndex = new Uint8Array(cans.length);
	const shade = new Float32Array(cans.length);
	const matrix = new Matrix4();
	cans.forEach((can, index) => {
		matrix.makeScale(.07, .14, .07);
		matrix.setPosition(can.x, can.y + .07, can.z);
		canBatch.setMatrixAt(index, matrix);
		canBatch.setColorAt(index, new Color(1, 1, 1));
		colorIndex[index] = can.color;
		shade[index] = 1.1;
	});
	const acUnits = [...PROPS.roofAc.map((at, index) => {
		const unit = buildAcUnit(materials, `RoofAc${index}`, fans);
		unit.position.set(at.x, STORE.roofTop, at.z);
		unit.rotation.y = index === 0 ? 0 : Math.PI / 2;
		return unit;
	}), ...PROPS.groundAc.z.map((z, index) => {
		const unit = buildAcUnit(materials, `GroundAc${index}`, fans);
		unit.position.set(PROPS.groundAc.x, LEVEL$2.lot, z);
		unit.rotation.y = -Math.PI / 2;
		return unit;
	})];
	const lamp = buildStreetLamp(materials);
	const pylon = buildPylon$1(materials);
	const aFrame = buildAFrame(materials);
	return {
		group: group("Props", ...machines, canBatch, ...acUnits, lamp.group, buildUtilityPole(materials), pylon.group, buildCurveMirror(materials), buildStopSign(materials), buildTrash(materials), aFrame.group),
		fans,
		productBatches: [{
			mesh: canBatch,
			colorIndex,
			shade
		}],
		pylonFaces: pylon.faces,
		aFrameFaces: aFrame.faces,
		vendingPanels,
		streetLampHead: lamp.head
	};
};
//#endregion
//#region src/components/visualizer/machi/scenes/konbini/store.ts
var { x0, x1, z0, z1, wall } = STORE;
/** 地坪与实墙（外墙一层、内衬一层，透过玻璃看到的是内衬的颜色）。 */
var buildShell = (materials) => {
	const outer = materials.toon("wall");
	const lining = materials.toon("interiorWall");
	const floor = materials.toon("interiorFloor");
	const frame = materials.toon("frame");
	const h = STORE.wallHeight;
	return group("Store/Shell", ...[
		boxSpan(floor, x0, x1, LEVEL$2.lot - .02, LEVEL$2.floor, z0, z1, {
			radius: .01,
			name: "Floor"
		}),
		boxSpan(outer, x0, x1, LEVEL$2.floor, h, z0, z0 + wall, { name: "Wall/back" }),
		boxSpan(outer, x0, x0 + wall, LEVEL$2.floor, h, z0, z1, { name: "Wall/left" }),
		boxSpan(outer, x1 - wall, x1, LEVEL$2.floor, h, z0, STORE.rightGlassEnd, { name: "Wall/rightSolid" }),
		boxSpan(outer, x0, STORE.frontPillarEnd, LEVEL$2.floor, h, z1 - wall, z1, { name: "Wall/frontPillar" }),
		boxSpan(outer, x0, x1, STORE.glassTop, h, z1 - wall, z1, { name: "Wall/frontTransom" }),
		boxSpan(outer, x1 - wall, x1, STORE.glassTop, h, STORE.rightGlassEnd, z1, { name: "Wall/rightTransom" }),
		boxSpan(lining, x0 + wall, x1 - wall, LEVEL$2.floor, h - .05, z0 + wall, z0 + wall + .02, {
			radius: .005,
			name: "Lining/back"
		}),
		boxSpan(lining, x0 + wall, x0 + wall + .02, LEVEL$2.floor, h - .05, z0 + wall, z1 - wall, {
			radius: .005,
			name: "Lining/left"
		}),
		boxSpan(lining, x1 - wall - .02, x1 - wall, LEVEL$2.floor, h - .05, z0 + wall, STORE.rightGlassEnd, {
			radius: .005,
			name: "Lining/right"
		}),
		boxSpan(frame, x1 - .12, x1, LEVEL$2.floor, STORE.glassTop, z1 - .12, z1, {
			radius: .015,
			name: "CornerPost"
		}),
		boxSpan(frame, STORE.frontPillarEnd, x1, LEVEL$2.floor, STORE.glassBottom, z1 - .1, z1, {
			radius: .01,
			name: "Kick/front"
		}),
		boxSpan(frame, x1 - .1, x1, LEVEL$2.floor, STORE.glassBottom, STORE.rightGlassEnd, z1, {
			radius: .01,
			name: "Kick/right"
		}),
		boxSpan(frame, STORE.frontPillarEnd, x1, STORE.glassTop - .05, STORE.glassTop + .02, z1 - .1, z1, {
			radius: .01,
			name: "Head/front"
		}),
		boxSpan(frame, x1 - .1, x1, STORE.glassTop - .05, STORE.glassTop + .02, STORE.rightGlassEnd, z1, {
			radius: .01,
			name: "Head/right"
		})
	]);
};
/** 落地玻璃：前面门两侧、右面前段；竖框约每 1.25m 一根。 */
var buildGlazing = (materials) => {
	const glass = materials.glass;
	const frame = materials.toon("frame");
	const bottom = STORE.glassBottom;
	const top = STORE.glassTop - .05;
	const height = top - bottom;
	const parts = [];
	const pane = (width, x, z, rotationY, name) => {
		const result = mesh(new PlaneGeometry(width, height), glass, {
			name,
			castShadow: false,
			receiveShadow: false
		});
		result.position.set(x, bottom + height / 2, z);
		result.rotation.y = rotationY;
		result.renderOrder = 2;
		return result;
	};
	[[STORE.frontPillarEnd, DOOR.x0 - .08], [DOOR.x1 + .08, x1 - .12]].forEach(([a, b], index) => {
		parts.push(pane(b - a, (a + b) / 2, z1 - .05, 0, `Glass/front${index}`));
		const count = Math.max(1, Math.round((b - a) / 1.25));
		for (let i = 0; i <= count; i += 1) {
			const x = a + (b - a) * i / count;
			parts.push(boxSpan(frame, x - .03, x + .03, bottom, top, z1 - .09, z1 - .01, {
				radius: .01,
				name: "Mullion"
			}));
		}
	});
	const windowGlow = materials.glow("warmWindow");
	const standIn = (width, x, z, rotationY) => {
		const plane = mesh(new PlaneGeometry(width, height * .92), windowGlow, {
			name: "ReflectionWindow",
			castShadow: false,
			receiveShadow: false
		});
		plane.position.set(x, bottom + height * .5, z);
		plane.rotation.y = rotationY;
		plane.layers.set(1);
		parts.push(plane);
	};
	standIn(x1 - STORE.frontPillarEnd - .2, (STORE.frontPillarEnd + x1) / 2, z1 - .2, 0);
	standIn(z1 - STORE.rightGlassEnd - .2, x1 - .2, (z1 + STORE.rightGlassEnd) / 2, Math.PI / 2);
	const rightSpan = [STORE.rightGlassEnd, z1 - .12];
	parts.push(pane(rightSpan[1] - rightSpan[0], x1 - .05, (rightSpan[0] + rightSpan[1]) / 2, Math.PI / 2, "Glass/right"));
	const rightCount = Math.max(1, Math.round((rightSpan[1] - rightSpan[0]) / 1.25));
	for (let i = 0; i <= rightCount; i += 1) {
		const z = rightSpan[0] + (rightSpan[1] - rightSpan[0]) * i / rightCount;
		parts.push(boxSpan(frame, x1 - .09, x1 - .01, bottom, top, z - .03, z + .03, {
			radius: .01,
			name: "Mullion"
		}));
	}
	return group("Store/Glazing", ...parts);
};
/** 对开自动门：门框、门上感应器、两扇带框的玻璃门（各自是一个会动的 Group）。 */
var buildDoor = (materials) => {
	const frame = materials.toon("frame");
	const darkMetal = materials.toon("darkMetal");
	const glass = materials.glass;
	const panelHeight = DOOR.height - LEVEL$2.floor - .02;
	const mid = (DOOR.x0 + DOOR.x1) / 2;
	const z = z1 + .035;
	const parts = [
		boxSpan(frame, DOOR.x0 - .08, DOOR.x0, LEVEL$2.floor, STORE.glassTop, z1 - .1, z1 + .08, {
			radius: .01,
			name: "Jamb/left"
		}),
		boxSpan(frame, DOOR.x1, DOOR.x1 + .08, LEVEL$2.floor, STORE.glassTop, z1 - .1, z1 + .08, {
			radius: .01,
			name: "Jamb/right"
		}),
		boxSpan(frame, DOOR.x0 - .9, DOOR.x1 + .9, DOOR.height, DOOR.height + .16, z1 - .02, z1 + .1, {
			radius: .015,
			name: "Header"
		}),
		boxSpan(darkMetal, mid - .18, mid + .18, DOOR.height - .07, DOOR.height, z1 + .04, z1 + .11, {
			radius: .012,
			name: "Sensor"
		}),
		boxSpan(materials.toon("rubber"), DOOR.x0 - .1, DOOR.x1 + .1, LEVEL$2.lot, LEVEL$2.lot + .012, z1 + .12, z1 + .85, {
			radius: .006,
			name: "Mat/out"
		}),
		boxSpan(materials.toon("rubber"), DOOR.x0, DOOR.x1, LEVEL$2.floor, LEVEL$2.floor + .01, z1 - .9, z1 - .12, {
			radius: .006,
			name: "Mat/in"
		})
	];
	const transom = mesh(new PlaneGeometry(DOOR.x1 - DOOR.x0, STORE.glassTop - DOOR.height - .16), glass, {
		name: "Glass/transom",
		castShadow: false,
		receiveShadow: false
	});
	transom.position.set(mid, (DOOR.height + .16 + STORE.glassTop) / 2, z1 - .05);
	transom.renderOrder = 2;
	parts.push(transom);
	const panels = [];
	[-1, 1].forEach((direction) => {
		const w = DOOR.panelWidth;
		const panelGlass = mesh(new PlaneGeometry(w - .1, panelHeight - .14), glass, {
			name: "Glass",
			castShadow: false,
			receiveShadow: false
		});
		panelGlass.position.set(0, panelHeight / 2 + .02, 0);
		panelGlass.renderOrder = 2;
		const rails = [
			boxSpan(frame, -w / 2, -w / 2 + .05, 0, panelHeight, -.025, .025, {
				radius: .01,
				name: "Stile"
			}),
			boxSpan(frame, w / 2 - .05, w / 2, 0, panelHeight, -.025, .025, {
				radius: .01,
				name: "Stile"
			}),
			boxSpan(frame, -w / 2, w / 2, 0, .09, -.025, .025, {
				radius: .01,
				name: "Rail"
			}),
			boxSpan(frame, -w / 2, w / 2, panelHeight - .05, panelHeight, -.025, .025, {
				radius: .01,
				name: "Rail"
			}),
			boxSpan(darkMetal, -.02, .02, .9, 1.25, .025, .045, {
				radius: .008,
				name: "Pull"
			})
		];
		const panel = group(direction < 0 ? "Door/left" : "Door/right", ...rails, panelGlass);
		panel.userData.dynamic = true;
		const closedX = mid + direction * (w / 2 - .02);
		panel.position.set(closedX, LEVEL$2.floor + .01, z);
		panels.push({
			object: panel,
			closedX,
			direction
		});
		parts.push(panel);
	});
	return {
		group: group("Store/Door", ...parts),
		panels
	};
};
/** 屋顶、女儿墙、落水管。 */
var buildRoof = (materials) => {
	const roof = materials.toon("roof");
	const trim = materials.toon("trim");
	const o = STORE.overhang;
	const top = STORE.roofTop;
	const p = STORE.parapetTop;
	const t = .1;
	const parts = [
		boxSpan(roof, x0 - o, x1 + o, STORE.wallHeight, top, z0 - o, z1 + o, {
			radius: .025,
			name: "Slab"
		}),
		boxSpan(trim, x0 - o, x1 + o, top, p, z0 - o, z0 - o + t, {
			radius: .02,
			name: "Parapet/back"
		}),
		boxSpan(trim, x0 - o, x1 + o, top, p, z1 + o - t, z1 + o, {
			radius: .02,
			name: "Parapet/front"
		}),
		boxSpan(trim, x0 - o, x0 - o + t, top, p, z0 - o, z1 + o, {
			radius: .02,
			name: "Parapet/left"
		}),
		boxSpan(trim, x1 + o - t, x1 + o, top, p, z0 - o, z1 + o, {
			radius: .02,
			name: "Parapet/right"
		})
	];
	const pipe = materials.toon("metal");
	const px = x0 - .06;
	const pz = z1 - .12;
	parts.push(cylinderAt(pipe, .045, top - LEVEL$2.lot - .2, [
		px,
		LEVEL$2.lot + .2,
		pz
	], {
		segments: 10,
		name: "Downspout"
	}));
	parts.push(tubeBetween(pipe, new Vector3(px, LEVEL$2.lot + .22, pz), new Vector3(px - .05, LEVEL$2.lot + .06, pz + .2), .045, { name: "Downspout/elbow" }));
	parts.push(tubeBetween(pipe, new Vector3(px, top - .02, pz), new Vector3(px + .18, top - .02, pz + .2), .04, { name: "Downspout/head" }));
	return group("Store/Roof", ...parts);
};
/** 店招带：前面、右面各一块灯箱底板，上沿一条、下沿两条三色条。字面贴图另挂。 */
var buildFascia = (materials) => {
	const base = materials.toon("signBase");
	const d = FASCIA.depth;
	const parts = [boxSpan(base, x0 - .02, x1 + d, FASCIA.y0, FASCIA.y1, z1, z1 + d, {
		radius: .03,
		name: "Board/front"
	}), boxSpan(base, x1, x1 + d, FASCIA.y0, FASCIA.y1, z0 + .4, z1 + d - .01, {
		radius: .03,
		name: "Board/right"
	})];
	[
		[
			"brand0",
			FASCIA.y1 - .07,
			FASCIA.y1 - .01
		],
		[
			"brand2",
			FASCIA.y0 + .1,
			FASCIA.y0 + .15
		],
		[
			"brand0",
			FASCIA.y0 + .03,
			FASCIA.y0 + .08
		]
	].forEach(([role, y0, y1], index) => {
		const material = materials.toon(role);
		parts.push(boxSpan(material, x0 - .01, x1 + d + .01, y0, y1, z1 + d - .02, z1 + d + .008, {
			radius: .006,
			name: `Stripe/front${index}`
		}));
		parts.push(boxSpan(material, x1 + d - .02, x1 + d + .008, y0, y1, z0 + .41, z1 + d, {
			radius: .006,
			name: `Stripe/right${index}`
		}));
	});
	const textHeight = FASCIA.y1 - .08 - (FASCIA.y0 + .16);
	const textY = (FASCIA.y1 - .08 + FASCIA.y0 + .16) / 2;
	const faces = [{
		position: new Vector3((x0 + x1) / 2, textY, z1 + d + .006),
		rotationY: 0,
		width: x1 - x0 - .2,
		height: textHeight
	}, {
		position: new Vector3(x1 + d + .006, textY, (z0 + .4 + z1) / 2),
		rotationY: Math.PI / 2,
		width: z1 - z0 - .6,
		height: textHeight
	}];
	return {
		group: group("Store/Fascia", ...parts),
		faces
	};
};
/** 屋顶的三面广告塔：三角柱，每面一块自发光屏幕（屏幕自己亮，不要射灯），三根立柱与斜撑、顶盖。 */
var buildBoardTower = (materials) => {
	const steel = materials.toon("darkMetal");
	const trim = materials.toon("trim");
	const W = BOARD.faceWidth;
	const H = BOARD.faceHeight;
	const inradius = W / (2 * Math.sqrt(3));
	const circumradius = W / Math.sqrt(3);
	const center = new Vector3(BOARD.cx, 0, BOARD.cz);
	const parts = [];
	const faces = [];
	const vertices = [];
	for (let k = 0; k < 3; k += 1) {
		const a = BOARD.azimuth + k * 2 * Math.PI / 3;
		const normal = new Vector3(Math.sin(a), 0, Math.cos(a));
		const position = center.clone().addScaledVector(normal, inradius + .012);
		position.y = BOARD.y0 + H / 2;
		faces.push({
			position,
			rotationY: a
		});
		const va = a + Math.PI / 3;
		vertices.push(center.clone().add(new Vector3(Math.sin(va) * circumradius, 0, Math.cos(va) * circumradius)));
	}
	for (let k = 0; k < 3; k += 1) {
		const a = BOARD.azimuth + k * 2 * Math.PI / 3;
		const normal = new Vector3(Math.sin(a), 0, Math.cos(a));
		const panelCenter = center.clone().addScaledVector(normal, inradius - .07);
		const panel = mesh(roundedBox(W + .06, H + .16, .14, .03), steel, { name: `Panel${k}` });
		panel.position.set(panelCenter.x, BOARD.y0 + H / 2, panelCenter.z);
		panel.rotation.y = a;
		parts.push(panel);
		[BOARD.y0 + H + .1, BOARD.y0 - .1].forEach((y, index) => {
			const beam = mesh(roundedBox(W + .14, .09, .2, .02), trim, { name: index === 0 ? "TopBeam" : "BottomBeam" });
			const beamCenter = center.clone().addScaledVector(normal, inradius - .04);
			beam.position.set(beamCenter.x, y, beamCenter.z);
			beam.rotation.y = a;
			parts.push(beam);
		});
		const rim = mesh(roundedBox(W + .1, .04, .04, .012), materials.glow("neonRim"), {
			name: "NeonRim",
			castShadow: false,
			receiveShadow: false
		});
		const rimCenter = center.clone().addScaledVector(normal, inradius + .075);
		rim.position.set(rimCenter.x, BOARD.y0 + H + .1, rimCenter.z);
		rim.rotation.y = a;
		parts.push(rim);
	}
	const lidShape = new Shape();
	vertices.forEach((vertex, index) => {
		const local = vertex.clone().sub(center).multiplyScalar(1.01);
		if (index === 0) lidShape.moveTo(local.x, -local.z);
		else lidShape.lineTo(local.x, -local.z);
	});
	lidShape.closePath();
	const lidGeometry = new ExtrudeGeometry(lidShape, {
		depth: .06,
		bevelEnabled: true,
		bevelSize: .03,
		bevelThickness: .015,
		bevelSegments: 1
	});
	lidGeometry.rotateX(-Math.PI / 2);
	const lid = mesh(lidGeometry, materials.toon("metal"), { name: "Lid" });
	lid.position.set(center.x, BOARD.y0 + H + .08, center.z);
	parts.push(lid);
	vertices.forEach((vertex, index) => {
		const inward = center.clone().sub(vertex).setY(0).normalize();
		const foot = vertex.clone().addScaledVector(inward, .18);
		parts.push(cylinderAt(steel, .06, BOARD.y0 + H + .1 - STORE.roofTop, [
			foot.x,
			STORE.roofTop,
			foot.z
		], {
			segments: 8,
			name: `Post${index}`
		}));
		const brace = foot.clone().addScaledVector(inward, .9);
		parts.push(tubeBetween(steel, new Vector3(brace.x, STORE.roofTop, brace.z), new Vector3(foot.x, BOARD.y0 - .1, foot.z), .03, { name: "Brace" }));
		parts.push(boxSpan(trim, brace.x - .14, brace.x + .14, STORE.roofTop, STORE.roofTop + .06, brace.z - .14, brace.z + .14, {
			radius: .01,
			name: "BracePad"
		}));
	});
	const lidTop = BOARD.y0 + H + .08 + .06 + .015;
	const lidShapePoints = vertices.map((vertex) => {
		const local = vertex.clone().sub(center).multiplyScalar(1.01);
		return new Vector2(local.x, -local.z);
	});
	return {
		group: group("Store/BoardTower", ...parts),
		faces,
		lid: {
			center,
			shape: lidShapePoints,
			topY: lidTop
		}
	};
};
var buildKonbiniStore = (materials, interior) => {
	const door = buildDoor(materials);
	const fascia = buildFascia(materials);
	const tower = buildBoardTower(materials);
	return {
		group: group("Store", buildShell(materials), buildGlazing(materials), door.group, buildRoof(materials), fascia.group, tower.group, interior),
		doorPanels: door.panels,
		boardFaces: tower.faces,
		fasciaFaces: fascia.faces,
		boardLid: tower.lid
	};
};
//#endregion
//#region src/components/visualizer/machi/scenes/konbini/konbiniScene.ts
/** 便利店自己的颜色：店身、店内、空调外机、反光镜；自行车和伞按 seed 选。 */
var KONBINI_ART = {
	wall: "#cfc9bd",
	trim: "#7f8898",
	roof: "#3a404d",
	frame: "#272c35",
	interiorFloor: "#d6d0c3",
	interiorWall: "#ece6d9",
	shelf: "#c6ccd4",
	counter: "#e6dfcf",
	fridgeBody: "#d3d8de",
	acUnit: "#d4d6d0",
	mirrorPole: "#e5702a",
	spillLight: "#ffcf92"
};
var BIKE_COLORS = [
	"#c8423a",
	"#2f6db0",
	"#e7c64a",
	"#3f8f5a",
	"#e9e6dc",
	"#2a2d34"
];
var UMBRELLA_COLORS = [
	"#e8ecf2",
	"#2f6db0",
	"#d24d6e",
	"#3e4655",
	"#f0b23e"
];
var resolveKonbiniArt = (_theme, seed, base) => ({
	...KONBINI_ART,
	spillLight: mixHexColors(KONBINI_ART.spillLight, base.interiorLight, .5),
	bike: BIKE_COLORS[seedIndex(seed, "bike", BIKE_COLORS.length)],
	umbrella: UMBRELLA_COLORS[seedIndex(seed, "umbrella", UMBRELLA_COLORS.length)]
});
/** 门开合时阴影图隔多大一段重画一次（开合度 0..1）。 */
var DOOR_SHADOW_STEP = .06;
/** 自发光件：颜色键与亮度倍数（线性空间，> 1 才会被 bloom 轻轻带出光晕）。 */
var KONBINI_GLOWS = {
	ceilingLight: {
		key: "interiorLight",
		level: 2.4
	},
	fridgeGlow: {
		key: "vendingLight",
		level: 1.5
	},
	vendingGlow: {
		key: "vendingLight",
		level: 1.7
	},
	lampHead: {
		key: "streetLight",
		level: 3.2
	},
	warmWindow: {
		key: "interiorLight",
		level: .42
	},
	snackCase: {
		key: "spillLight",
		level: 1.6
	},
	screen: {
		key: "led",
		level: 1.3
	},
	redLamp: {
		key: "brand0",
		level: 1
	},
	neonRim: {
		key: "neon",
		level: 1.4
	}
};
/** 四条车道（靠左行驶）：前路东行 / 西行，右路北行 / 南行。两端伸出底座，车由裁切面从底座边缘“开出来”。 */
var LANE_REACH$1 = 8;
var KONBINI_LANES = [
	{
		from: [-8, ROAD$1.inner + .92],
		to: [LANE_REACH$1, ROAD$1.inner + .92]
	},
	{
		from: [LANE_REACH$1, ROAD$1.outer - 1.12],
		to: [-8, ROAD$1.outer - 1.12]
	},
	{
		from: [ROAD$1.inner + .92, LANE_REACH$1],
		to: [ROAD$1.inner + .92, -8]
	},
	{
		from: [ROAD$1.outer - 1.12, -8],
		to: [ROAD$1.outer - 1.12, LANE_REACH$1]
	}
];
/** 默认构图要框进去的点：底座顶面四角与两侧厚度、广告塔顶、立柱灯箱顶、店的后角。 */
var framingPoints = () => {
	const h = BASE.half;
	const points = [];
	[-h, h].forEach((x) => [-h, h].forEach((z) => {
		points.push(new Vector3(x, 0, z));
		if (x !== z || x < 0) points.push(new Vector3(x, -BASE.depth, z));
	}));
	const boardTop = BOARD.y0 + BOARD.faceHeight + .6;
	const r = BOARD.faceWidth / Math.sqrt(3);
	for (let k = 0; k < 3; k += 1) {
		const a = BOARD.azimuth + Math.PI / 3 + k * 2 * Math.PI / 3;
		points.push(new Vector3(BOARD.cx + Math.sin(a) * r, boardTop, BOARD.cz + Math.cos(a) * r));
	}
	points.push(new Vector3(PROPS.pylon.x, PROPS.pylon.height + .3, PROPS.pylon.z));
	points.push(new Vector3(STORE.x0, STORE.parapetTop, STORE.z0));
	return points;
};
/** 滴水：店招下沿（前面、右面）每隔一段一滴，落水管口一串。 */
var konbiniDrips = () => {
	const drips = [];
	const frontZ = STORE.z1 + FASCIA.depth + .07;
	const rightX = STORE.x1 + FASCIA.depth + .07;
	for (let x = STORE.x0 + .3; x < STORE.x1; x += .42) drips.push({
		x: x + (Math.random() - .5) * .12,
		z: frontZ,
		from: FASCIA.y0 - .02,
		to: LEVEL$2.lot,
		period: 1.1 + Math.random() * 1.8,
		phase: Math.random()
	});
	for (let z = STORE.z1; z > STORE.z0 + .5; z -= .45) drips.push({
		x: rightX,
		z: z + (Math.random() - .5) * .12,
		from: FASCIA.y0 - .02,
		to: LEVEL$2.lot,
		period: 1.1 + Math.random() * 1.8,
		phase: Math.random()
	});
	for (let index = 0; index < 4; index += 1) drips.push({
		x: STORE.x0 - .12 + (Math.random() - .5) * .04,
		z: STORE.z1 + .06,
		from: LEVEL$2.lot + .08,
		to: LEVEL$2.lot,
		period: .32 + Math.random() * .12,
		phase: index / 4
	});
	return drips;
};
/** object 是不是 ancestor 的后代。 */
var isInside = (object, ancestor) => {
	for (let node = object; node; node = node.parent) if (node === ancestor) return true;
	return false;
};
var KonbiniScene = class {
	constructor(context) {
		this.context = context;
		this.root = new Group();
		this.reflectionPlaneY = .06;
		this.focusPoint = new Vector3(BOARD.cx + Math.sin(BOARD.azimuth) * BOARD.faceWidth / (2 * Math.sqrt(3)), BOARD.y0 + BOARD.faceHeight / 2, BOARD.cz + Math.cos(BOARD.azimuth) * BOARD.faceWidth / (2 * Math.sqrt(3)));
		this.world = new Group();
		this.doorOpenness = 0;
		this.shadowDoorOpenness = 0;
		const { materials, blend, geometryCache } = context;
		this.song = context.song;
		const variation = resolveKonbiniVariation(context.song.seed);
		this.variation = variation;
		this.doorEvents = buildKonbiniDoorEvents(context.song.lines, variation);
		materials.defineGlows(KONBINI_GLOWS);
		this.root.name = "Konbini";
		const { base, interior, store, props, songProps } = withGeometryCache(geometryCache, () => {
			const builtInterior = buildKonbiniInterior(materials, variation.shelfSeed);
			return {
				base: buildKonbiniBase(materials),
				interior: builtInterior,
				store: buildKonbiniStore(materials, builtInterior.group),
				props: buildKonbiniProps(materials),
				songProps: buildKonbiniSongProps(materials, variation)
			};
		});
		this.productBatches = [...interior.productBatches, ...props.productBatches];
		this.doorPanels = store.doorPanels;
		this.fans = props.fans;
		this.world.name = "Konbini/world";
		this.world.add(base.group, store.group, props.group, songProps);
		this.world.traverse((object) => {
			if (!(object instanceof Mesh) || Array.isArray(object.material)) return;
			const isGlow = object.material.name.startsWith("machi:glow");
			const isStoreBody = !object.material.transparent && object.parent !== null && isInside(object, store.group);
			if (isGlow || isStoreBody) object.layers.enable(1);
		});
		this.surfaces = {
			road: [base.roadSurface],
			lot: base.lotSurfaces
		};
		this.puddles = {
			offset: variation.puddleOffset,
			amount: variation.puddleAmount
		};
		bakeStatic(this.world);
		this.songProps = songProps;
		this.lights = new KonbiniLights(blend, materials, props.streetLampHead);
		this.signs = new KonbiniSigns(materials, blend, {
			boardFaces: store.boardFaces,
			fasciaFaces: store.fasciaFaces,
			pylonFaces: props.pylonFaces,
			aFrameFaces: props.aFrameFaces,
			boardLid: store.boardLid
		});
		this.signs.group.traverse((object) => {
			if (object instanceof Mesh && !object.name.startsWith("Poster") && !object.name.startsWith("AFrame") && object.name !== "Board/roofLogo") object.layers.enable(1);
		});
		const clipping = createBaseClippingPlanes(BASE.half);
		this.traffic = withGeometryCache(geometryCache, () => new MachiTraffic(materials, blend, clipping, KONBINI_LANES, LEVEL$2.road));
		this.nobori = new MachiNobori(materials, [
			-3.25,
			-2.5,
			-1.78
		].map((x) => ({
			x,
			y: LEVEL$2.lot,
			z: 1.9,
			rotationY: .35
		})));
		const lamp = props.streetLampHead;
		this.lightCones = new MachiLightCones(materials, blend, [{
			apex: lamp,
			target: new Vector3(lamp.x - .2, LEVEL$2.road, lamp.z),
			radius: 1.65,
			gain: 1
		}]);
		this.steam = new MachiSteam(materials, blend, [{
			position: new Vector3(-2.4, LEVEL$2.road + .02, (ROAD$1.inner + ROAD$1.outer) / 2 + .3),
			puffs: 7,
			period: 4.4,
			size: 1
		}, {
			position: new Vector3(PROPS.roofAc[0].x - .12, STORE.roofTop + .68, PROPS.roofAc[0].z + .2),
			puffs: 5,
			period: 3.3,
			size: .6
		}]);
		this.root.add(this.world, this.lights.group, this.signs.group, this.traffic.group, this.nobori.group, this.lightCones.mesh, this.steam.mesh);
		const boardFront = new Vector3(Math.sin(BOARD.azimuth), 0, Math.cos(BOARD.azimuth)).multiplyScalar(BOARD.faceWidth / (2 * Math.sqrt(3)) + .8);
		this.weather = {
			half: BASE.half,
			groundY: LEVEL$2.lot * .5,
			roofs: [{
				x0: STORE.x0 - STORE.overhang,
				z0: STORE.z0 - STORE.overhang,
				x1: STORE.x1 + STORE.overhang,
				z1: STORE.z1 + STORE.overhang,
				y: STORE.roofTop
			}],
			drips: konbiniDrips(),
			glints: [
				{
					position: new Vector3(lamp.x - .2, 2.4, lamp.z),
					radius: 1.7
				},
				{
					position: new Vector3((STORE.frontPillarEnd + STORE.x1) / 2, 1.5, STORE.z1 + .9),
					radius: 2
				},
				{
					position: new Vector3(BOARD.cx + boardFront.x, BOARD.y0 + BOARD.faceHeight * .55, BOARD.cz + boardFront.z),
					radius: 2.1
				}
			],
			windYaw: variation.windYaw,
			windSlant: variation.windSlant
		};
		this.framing = {
			points: framingPoints(),
			view: { ...KONBINI_VIEW }
		};
		this.glowA = new Vector4((STORE.frontPillarEnd + STORE.x1) / 2 + .6, 0, STORE.z1 + .9, 3.4);
		this.glowB = new Vector4(lamp.x, 0, lamp.z, 2.3);
		this.syncColors();
		context.invalidateShadows();
	}
	setContent(content) {
		this.signs.setContent(content);
		const icons = content.icons;
		const { palette } = content;
		this.nobori.paint({
			font: content.font,
			fallbacks: content.fallbacks,
			faces: [
				{
					background: palette.brand[0],
					ink: "#ffffff",
					text: content.song.title || content.song.album || "町景"
				},
				{
					background: palette.brand[2],
					ink: "#ffffff",
					text: (content.theme.provider === "AI" ? content.theme.name : "") || "新発売",
					icon: icons[0]
				},
				{
					background: palette.brand[1],
					ink: palette.signText,
					text: "おでん"
				}
			]
		});
	}
	swapSong(song, content) {
		const seedChanged = song.seed !== this.song.seed;
		this.song = song;
		this.variation = resolveKonbiniVariation(song.seed);
		if (seedChanged) this.rebuildSongProps();
		this.doorEvents = buildKonbiniDoorEvents(song.lines, this.variation);
		this.setContent(content);
	}
	/** 换歌：按新 seed 重建自行车和伞（只有这一组跟着歌变几何）。 */
	rebuildSongProps() {
		const shared = new Set(this.context.geometryCache.values());
		this.songProps.removeFromParent();
		this.songProps.traverse((object) => {
			if (object instanceof Mesh && !shared.has(object.geometry)) object.geometry.dispose();
		});
		const holder = new Group();
		const next = withGeometryCache(this.context.geometryCache, () => buildKonbiniSongProps(this.context.materials, this.variation));
		holder.add(next);
		bakeStatic(holder);
		next.removeFromParent();
		this.world.add(next);
		this.songProps = next;
		this.context.invalidateShadows();
	}
	direct(frame) {
		const { songTime, ambientTime, chorus, staticMode } = frame;
		if (frame.targetChanged) this.signs.showBoard(frame.target, frame.lines, frame.immediate, frame.showText);
		else if (frame.preheat) this.signs.preheat(frame.preheat, frame.lines, frame.showText);
		const { environment, look } = frame;
		const streetFlicker = staticMode ? 1 : resolveMachiFlicker(ambientTime + 3.1, `${frame.seed}:street`, .45);
		const street = look.streetLamps * (.75 + .25 * streetFlicker);
		const openness = resolveKonbiniDoorOpenness(this.doorEvents, songTime, this.variation, this.song.isInstrumental || frame.lines.length === 0);
		if (Math.abs(openness - this.doorOpenness) > 1e-4) {
			this.doorOpenness = openness;
			const settled = openness === 0 || openness === 1;
			if (Math.abs(openness - this.shadowDoorOpenness) >= DOOR_SHADOW_STEP || settled && openness !== this.shadowDoorOpenness) {
				this.shadowDoorOpenness = openness;
				this.context.invalidateShadows();
			}
		}
		const { beat } = frame;
		const interiorLevel = (1 + .1 * chorus + .06 * this.doorOpenness) * look.artificial * beat.warm;
		this.lights.setLevels({
			interior: interiorLevel,
			street,
			pools: (1 - .85 * environment.daylight) * (1 + beat.thump)
		});
		this.context.materials.setGlowLevel("neonRim", (.75 + .25 * frame.flicker) * (1 + .4 * chorus) * look.artificial * machiNeonGroup(beat, 1));
		this.context.materials.setGlowLevel("lampHead", .15 + .85 * look.streetLamps);
		this.traffic.group.visible = !staticMode;
		this.traffic.update(ambientTime, frame.seed, frame.trafficChance);
		this.nobori.update(ambientTime, .35 + .65 * Math.min(1, frame.rain));
		this.lightCones.update(ambientTime, street * (1 - .6 * environment.daylight));
		this.steam.update(ambientTime, frame.atmosphere.wind);
		const atmosphere = frame.atmosphere;
		atmosphere.glowA.copy(this.glowA);
		atmosphere.glowB.copy(this.glowB);
		const night = 1 - .85 * environment.daylight;
		atmosphere.glowColorA.copy(this.context.blend.get("interiorLight")).multiplyScalar(.55 * interiorLevel * night);
		atmosphere.glowColorB.copy(this.context.blend.get("streetLight")).multiplyScalar(.42 * street * night);
		this.signs.update({
			songTime,
			ambientTime,
			delta: frame.delta,
			staticMode,
			chorus,
			audio: frame.audio,
			flicker: frame.flicker,
			beat
		});
		this.fans.forEach((fan, index) => {
			fan.rotation.z = -ambientTime * (this.variation.fanSpeed + index * .37) * Math.PI * 2;
		});
		this.doorPanels.forEach((panel) => {
			panel.object.position.x = panel.closedX + panel.direction * .86 * this.doorOpenness;
		});
	}
	syncColors() {
		this.context.materials.syncColors();
		this.lights.sync();
		this.traffic.syncColors();
		this.lightCones.syncColors();
		this.steam.syncColors();
		const color = new Color();
		this.productBatches.forEach((batch) => {
			for (let index = 0; index < batch.colorIndex.length; index += 1) {
				color.copy(this.context.blend.get(`product${batch.colorIndex[index]}`)).multiplyScalar(batch.shade[index]);
				batch.mesh.setColorAt(index, color);
			}
			if (batch.mesh.instanceColor) batch.mesh.instanceColor.needsUpdate = true;
		});
	}
	get busy() {
		return this.signs.busy;
	}
	nextCar(from, seed, chance) {
		for (let t = from; t < from + 120; t += .04) {
			const car = resolveMachiCar(t, seed, KONBINI_LANES, chance);
			if (car && Math.abs(car.distance - LANE_REACH$1) < .3) return t;
		}
		return null;
	}
	dispose() {
		const geometries = new Set(this.context.geometryCache.values());
		this.root.traverse((object) => {
			if (object instanceof Mesh || object instanceof LineSegments || object instanceof Points) geometries.add(object.geometry);
		});
		geometries.forEach((geometry) => geometry.dispose());
		this.lights.dispose();
		this.signs.dispose();
		this.traffic.dispose();
		this.nobori.dispose();
		this.lightCones.dispose();
		this.steam.dispose();
		this.context.materials.dispose();
		this.root.removeFromParent();
	}
};
var KONBINI_SCENE = {
	resolveArt: resolveKonbiniArt,
	create: (context) => new KonbiniScene(context)
};
//#endregion
//#region src/components/visualizer/machi/scenes/kowloon/layout.ts
var DEG$2 = Math.PI / 180;
/** 巷子地面、酒吧地板。 */
var LEVEL$1 = {
	ground: .02,
	floor: .06
};
/** 楼层：一楼是铺面，往上每层 1m（微缩里压扁一点，楼才显得密）。 */
var FLOORS = {
	ground: 3,
	height: 1
};
/** 楼：左边一排（L0–L5，一栋栋窄楼，进深与高低都错开，越往前越矮），后排一排（B0–B2，B1 是酒吧和大屏）。 */
var BLOCKS = [
	{
		name: "L0",
		x0: -6,
		x1: -3,
		z0: -6,
		z1: -1.8,
		height: 6.9,
		wall: "wallA"
	},
	{
		name: "L1",
		x0: -6,
		x1: -3.35,
		z0: -1.8,
		z1: -.2,
		height: 7.3,
		wall: "wallB"
	},
	{
		name: "L2",
		x0: -6,
		x1: -3.6,
		z0: -.2,
		z1: 1.3,
		height: 6.6,
		wall: "wallD"
	},
	{
		name: "L3",
		x0: -6,
		x1: -3.2,
		z0: 1.3,
		z1: 2.9,
		height: 6.2,
		wall: "wallC"
	},
	{
		name: "L4",
		x0: -6,
		x1: -3.45,
		z0: 2.9,
		z1: 4.5,
		height: 5.2,
		wall: "wallE"
	},
	{
		name: "L5",
		x0: -6,
		x1: -3.75,
		z0: 4.5,
		z1: 6,
		height: 4,
		wall: "wallD"
	},
	{
		name: "B0",
		x0: -3,
		x1: -1.6,
		z0: -6,
		z1: -1.8,
		height: 6.4,
		wall: "wallE"
	},
	{
		name: "B0b",
		x0: -1.6,
		x1: -.3,
		z0: -6,
		z1: -2.05,
		height: 7,
		wall: "wallC"
	},
	{
		name: "B1",
		x0: -.3,
		x1: 4.5,
		z0: -6,
		z1: -1.5,
		height: 6.2,
		wall: "wallA",
		hollow: {
			x0: -.1,
			x1: 4.3,
			z0: -4.2,
			y1: 2.95
		}
	},
	{
		name: "B2",
		x0: 4.5,
		x1: 6,
		z0: -6,
		z1: -2.3,
		height: 5.4,
		wall: "wallB"
	}
];
/** 左排楼在 z 处的楼面（x）。 */
var leftFaceAt = (z) => {
	const block = BLOCKS.find((candidate) => candidate.name.startsWith("L") && z >= candidate.z0 && z < candidate.z1);
	return block ? block.x1 : -3.4;
};
/** 酒吧：B1 的一楼，玻璃门面略往里收，右边一扇门。 */
var BAR = {
	x0: -.1,
	x1: 4.3,
	front: -1.5,
	glass: -1.62,
	back: -4.2,
	ceiling: 2.95,
	door: [3.3, 4.2],
	counter: {
		x0: .2,
		x1: 3,
		z0: -3.4,
		z1: -2.85,
		height: 1.05
	}
};
/** 酒吧门头的霓虹店招（曲名）、屏幕下沿的 LED 跑马灯、歌词大屏（面的中心与尺寸，朝 +z）。 */
var BAR_SIGN = {
	x: 2.1,
	y: 2.68,
	z: -1.38,
	width: 3.9,
	height: .46
};
var TICKER = {
	x: 2.1,
	y: 3.09,
	z: -1.41,
	width: 4.2,
	height: .17
};
var SCREEN = {
	x: 2.1,
	y: 4.22,
	z: -1.38,
	width: 4.2,
	height: 1.8
};
var HANGING_SIGNS = [
	{
		axis: "x",
		wall: -3.45,
		tip: -2.65,
		y0: 2.95,
		y1: 4.75,
		at: 3.65,
		vertical: true,
		role: "artist"
	},
	{
		axis: "x",
		wall: -3.6,
		tip: -1.35,
		y0: 5.15,
		y1: 5.95,
		at: .55,
		vertical: false,
		role: "shop"
	},
	{
		axis: "x",
		wall: -3.35,
		tip: -2.67,
		y0: 3.3,
		y1: 5.5,
		at: -.85,
		vertical: true,
		role: "shop"
	},
	{
		axis: "x",
		wall: -3.2,
		tip: -1.45,
		y0: 3.45,
		y1: 4.2,
		at: 2.25,
		vertical: false,
		role: "shop"
	},
	{
		axis: "x",
		wall: -3.2,
		tip: -1.95,
		y0: 4.45,
		y1: 5.05,
		at: 1.5,
		vertical: false,
		role: "shop"
	},
	{
		axis: "x",
		wall: -3.75,
		tip: -3.1,
		y0: 2.6,
		y1: 3.75,
		at: 5.25,
		vertical: true,
		role: "shop"
	},
	{
		axis: "z",
		wall: -2.05,
		tip: -1.3,
		y0: 3.4,
		y1: 5.7,
		at: -.72,
		vertical: true,
		role: "shop"
	},
	{
		axis: "z",
		wall: -1.8,
		tip: -1.25,
		y0: 4,
		y1: 5.5,
		at: -2.2,
		vertical: true,
		role: "shop"
	}
];
/** 招牌的板厚。 */
var SIGN_DEPTH = .16;
/** B1 楼顶的大霓虹广告架（「九龍城寨」），在歌词屏正上方。 */
var ROOF_BILLBOARD = {
	x0: -.05,
	x1: 2.45,
	z: -2.15,
	y0: 6.6,
	y1: 7.5
};
/** 全息投影：巷子里一台地上的投影机，往上投一块转向镜头的面板（下一句）。 */
var HOLOGRAM = {
	x: .9,
	z: 2.3,
	y: 3,
	width: 3,
	height: 1.1,
	rotationY: 30 * DEG$2
};
/** 大排档：右前一个绿铁皮档口（柜台朝 +z），前面一张折台与几张塑料凳。 */
var STALL = {
	x0: 4.1,
	x1: 5.85,
	z0: 1.3,
	z1: 2.25,
	counter: 1,
	back: 2.1,
	canopy: 2.35
};
var STALL_TABLE = {
	x: 4.85,
	z: 3.25
};
/** 电线杆：B2 门前，顶上横担拉出一把电线，伸一盏街灯照巷子。 */
var POLE = {
	x: 5.55,
	z: -1.15,
	height: 7,
	lampArm: 1.25,
	lampY: 5.05
};
/** 贩卖机：B2 门前。 */
var VENDING = {
	x: 4.95,
	z: -1.95
};
/** 默认视角：从前右斜俯视。 */
var KOWLOON_VIEW = {
	azimuth: 30 * DEG$2,
	elevation: 30 * DEG$2,
	zoom: 1.55
};
//#endregion
//#region src/components/visualizer/machi/scenes/kowloon/bar.ts
/** 酒瓶：琥珀、深绿、透明、蓝、红、金。 */
var BOTTLE_COLORS = [
	"#c98a3a",
	"#2f6b45",
	"#d9e4e8",
	"#3d6fb6",
	"#a8323a",
	"#e0b84f",
	"#7a4a2a"
];
var buildKowloonBar = (materials, seed) => {
	const random = createVisualizerRng(`kowloon:bar:${seed}`);
	const { x0, x1, glass: glassZ, back, ceiling } = BAR;
	const frame = materials.toon("barFrame");
	const parts = [
		boxSpan(materials.toon("barFloor"), x0, x1, 0, LEVEL$1.floor, back, glassZ, {
			radius: .005,
			name: "Floor"
		}),
		boxSpan(materials.toon("barWall"), x0, x1, ceiling - .05, ceiling, back, glassZ, {
			radius: 0,
			name: "Ceiling"
		}),
		boxSpan(materials.toon("barWall"), x0, x0 + .04, LEVEL$1.floor, ceiling, back, glassZ, {
			radius: 0,
			name: "Wall"
		}),
		boxSpan(materials.toon("barWall"), x1 - .04, x1, LEVEL$1.floor, ceiling, back, glassZ, {
			radius: 0,
			name: "Wall"
		}),
		boxSpan(materials.toon("barWall"), x0, x1, LEVEL$1.floor, ceiling, back, back + .04, {
			radius: 0,
			name: "Wall"
		}),
		boxSpan(frame, x0 - .22, x0 + .01, 0, ceiling, glassZ - .02, BAR.front + .03, {
			radius: .01,
			name: "Pier"
		}),
		boxSpan(frame, x1 - .01, x1 + .22, 0, ceiling, glassZ - .02, BAR.front + .03, {
			radius: .01,
			name: "Pier"
		}),
		boxSpan(frame, x0, BAR.door[0], 0, .36, glassZ - .06, glassZ + .04, {
			radius: .01,
			name: "Kick"
		}),
		boxSpan(frame, x0, x1, 2.32, 2.4, glassZ - .06, glassZ + .04, {
			radius: .01,
			name: "Head"
		}),
		boxSpan(materials.toon("slab"), BAR.door[0] - .1, BAR.door[1] + .1, 0, LEVEL$1.floor, glassZ, BAR.front + .3, {
			radius: .01,
			name: "Step"
		})
	];
	const glass = materials.glass;
	const pane = (a, b, bottom, top, name) => {
		const result = mesh(new PlaneGeometry(b - a, top - bottom), glass, {
			name,
			castShadow: false,
			receiveShadow: false
		});
		result.position.set((a + b) / 2, (bottom + top) / 2, glassZ);
		result.renderOrder = 2;
		return result;
	};
	parts.push(pane(x0, BAR.door[0], .36, 2.32, "Glass/window"));
	const mullions = Math.max(1, Math.round((BAR.door[0] - x0) / 1.1));
	for (let index = 0; index <= mullions; index += 1) {
		const x = x0 + (BAR.door[0] - x0) * index / mullions;
		parts.push(boxSpan(frame, x - .03, x + .03, .36, 2.32, glassZ - .04, glassZ + .03, {
			radius: .01,
			name: "Mullion"
		}));
	}
	const [d0, d1] = BAR.door;
	parts.push(boxSpan(frame, d0, d0 + .07, LEVEL$1.floor, 2.32, glassZ - .04, glassZ + .04, {
		radius: .01,
		name: "Door"
	}), boxSpan(frame, d1 - .07, d1, LEVEL$1.floor, 2.32, glassZ - .04, glassZ + .04, {
		radius: .01,
		name: "Door"
	}), boxSpan(frame, d0, d1, LEVEL$1.floor, LEVEL$1.floor + .12, glassZ - .04, glassZ + .04, {
		radius: .01,
		name: "Door"
	}), boxSpan(materials.toon("chrome"), d1 - .2, d1 - .16, .9, 1.4, glassZ + .03, glassZ + .07, {
		radius: .01,
		name: "Door"
	}), pane(d0 + .07, d1 - .07, LEVEL$1.floor + .12, 2.32, "Glass/door"), boxSpan(frame, x1 - .2, x1, .36, 2.32, glassZ - .04, glassZ + .04, {
		radius: .01,
		name: "Pier"
	}));
	const shelfX0 = x0 + .35;
	const shelfX1 = BAR.counter.x1 + .15;
	parts.push(boxSpan(materials.glow("barBacklight"), shelfX0, shelfX1, 1, 2.55, back + .04, back + .06, {
		radius: 0,
		name: "Backlight"
	}));
	const shelfLevels = [
		1.05,
		1.55,
		2.05
	];
	shelfLevels.forEach((level) => parts.push(boxSpan(materials.toon("counterTop"), shelfX0, shelfX1, level - .03, level, back + .06, back + .3, {
		radius: .005,
		name: "Shelf"
	})));
	const bottles = [];
	shelfLevels.forEach((level) => {
		let x = shelfX0 + .08;
		while (x < shelfX1 - .08) {
			if (random() > .12) bottles.push({
				x,
				y: level,
				z: back + .17 + (random() - .5) * .06,
				h: .2 + random() * .14,
				color: BOTTLE_COLORS[Math.floor(random() * BOTTLE_COLORS.length)]
			});
			x += .1 + random() * .05;
		}
	});
	const bottleGeometry = new CylinderGeometry(.032, .04, 1, 8).translate(0, .5, 0);
	const bottleMesh = new InstancedMesh(bottleGeometry, materials.product, bottles.length);
	bottleMesh.name = "Bar/bottles";
	bottleMesh.castShadow = false;
	const matrix = new Matrix4();
	const color = new Color();
	bottles.forEach((bottle, index) => {
		matrix.makeScale(1, bottle.h, 1).setPosition(bottle.x, bottle.y, bottle.z);
		bottleMesh.setMatrixAt(index, matrix);
		bottleMesh.setColorAt(index, color.set(bottle.color));
	});
	const counter = BAR.counter;
	parts.push(boxSpan(materials.toon("counter"), counter.x0, counter.x1, LEVEL$1.floor, counter.height - .05, counter.z0, counter.z1, {
		radius: .02,
		name: "Counter"
	}), boxSpan(materials.toon("counterTop"), counter.x0 - .06, counter.x1 + .06, counter.height - .05, counter.height, counter.z0 - .04, counter.z1 + .1, {
		radius: .015,
		name: "CounterTop"
	}), boxSpan(materials.glow("barStrip"), counter.x0, counter.x1, counter.height - .11, counter.height - .08, counter.z1 + .005, counter.z1 + .03, {
		radius: 0,
		name: "Strip"
	}), boxSpan(materials.toon("chrome"), counter.x0 + .05, counter.x1 - .05, .22, .25, counter.z1 + .08, counter.z1 + .11, {
		radius: .01,
		name: "FootRail"
	}));
	const stools = 5;
	for (let index = 0; index < stools; index += 1) {
		const x = counter.x0 + .3 + (counter.x1 - counter.x0 - .6) * index / 4;
		const z = counter.z1 + .42;
		parts.push(cylinderAt(materials.toon("chrome"), .15, .03, [
			x,
			LEVEL$1.floor,
			z
		], {
			name: "Stool",
			segments: 12
		}), cylinderAt(materials.toon("chrome"), .025, .7, [
			x,
			LEVEL$1.floor,
			z
		], {
			name: "Stool",
			segments: 6
		}), cylinderAt(materials.toon("stool"), .17, .08, [
			x,
			.74,
			z
		], {
			name: "Stool",
			segments: 14
		}));
	}
	[
		.25,
		.5,
		.75
	].forEach((t) => {
		const x = counter.x0 + (counter.x1 - counter.x0) * t;
		const z = (counter.z0 + counter.z1) / 2 + .25;
		parts.push(cylinderAt(materials.toon("wire"), .008, ceiling - 2.25, [
			x,
			2.25,
			z
		], {
			name: "Pendant",
			segments: 4
		}));
		const shade = mesh(new SphereGeometry(.09, 12, 8), materials.glow("pendant"), {
			name: "Pendant",
			castShadow: false
		});
		shade.position.set(x, 2.2, z);
		parts.push(shade);
	});
	const jx = (counter.x1 + x1) / 2 + .15;
	const jz = back + .32;
	parts.push(boxSpan(materials.toon("jukebox"), jx - .32, jx + .32, LEVEL$1.floor, 1.05, jz - .22, jz + .22, {
		radius: .04,
		name: "Jukebox"
	}), boxSpan(materials.toon("windowDark"), jx - .22, jx + .22, .55, .95, jz + .2, jz + .235, {
		radius: .01,
		name: "Jukebox"
	}));
	const arch = mesh(new CylinderGeometry(.32, .32, .44, 16, 1, false, -Math.PI / 2, Math.PI), materials.glow("jukebox"), {
		name: "Jukebox/arch",
		castShadow: false
	});
	arch.rotation.x = Math.PI / 2;
	arch.position.set(jx, 1.05, jz);
	parts.push(arch);
	const signBox = materials.toon("signBox");
	parts.push(boxSpan(signBox, BAR_SIGN.x - BAR_SIGN.width / 2 - .08, BAR_SIGN.x + BAR_SIGN.width / 2 + .08, BAR_SIGN.y - BAR_SIGN.height / 2 - .06, BAR_SIGN.y + BAR_SIGN.height / 2 + .06, BAR.front, BAR_SIGN.z - .005, {
		radius: .02,
		name: "SignBox"
	}), boxSpan(signBox, TICKER.x - TICKER.width / 2 - .05, TICKER.x + TICKER.width / 2 + .05, TICKER.y - TICKER.height / 2 - .04, TICKER.y + TICKER.height / 2 + .04, BAR.front, TICKER.z - .005, {
		radius: .01,
		name: "TickerBox"
	}), boxSpan(materials.toon("screenFrame"), SCREEN.x - SCREEN.width / 2 - .1, SCREEN.x + SCREEN.width / 2 + .1, SCREEN.y - SCREEN.height / 2 - .08, SCREEN.y + SCREEN.height / 2 + .08, BAR.front, SCREEN.z - .005, {
		radius: .03,
		name: "ScreenFrame"
	}));
	const standIn = mesh(new PlaneGeometry(BAR.door[1] - x0 - .2, 1.8), materials.glow("barWindow"), {
		name: "ReflectionWindow",
		castShadow: false,
		receiveShadow: false
	});
	standIn.position.set((x0 + BAR.door[1]) / 2, 1.3, glassZ - .15);
	standIn.layers.set(1);
	parts.push(standIn);
	return {
		group: group("Bar", ...parts, bottleMesh),
		bottles: bottleMesh
	};
};
//#endregion
//#region src/components/visualizer/machi/scenes/kowloon/blocks.ts
/** 亮窗的颜色：暖黄的灯泡、日光灯白、偏绿的日光灯、粉色的灯（赛博朋克的城寨）。 */
var WINDOW_LIGHTS = [
	"#ffc47a",
	"#ffd39a",
	"#cfe2f5",
	"#b4f0cf",
	"#ff8fd0",
	"#8fc8f5"
];
var WINDOW_WEIGHTS = [
	.3,
	.16,
	.22,
	.12,
	.1,
	.1
];
/** 晾的衫：白、浅蓝、红、黄、粉、藏青、灰。 */
var CLOTHES = [
	"#f1efe8",
	"#a9c8e8",
	"#d0463c",
	"#e8c24a",
	"#f0a3c0",
	"#2c3d63",
	"#9a9fa6",
	"#6fb08a"
];
var UP = new Vector3(0, 1, 0);
/** 一栋楼朝外的三面：前（+z）、右（+x）、左（-x）。 */
var facesOf = (block) => [
	{
		block,
		origin: new Vector3(block.x0, 0, block.z1),
		along: new Vector3(1, 0, 0),
		normal: new Vector3(0, 0, 1),
		width: block.x1 - block.x0,
		rotationY: 0
	},
	{
		block,
		origin: new Vector3(block.x1, 0, block.z1),
		along: new Vector3(0, 0, -1),
		normal: new Vector3(1, 0, 0),
		width: block.z1 - block.z0,
		rotationY: Math.PI / 2
	},
	{
		block,
		origin: new Vector3(block.x0, 0, block.z0),
		along: new Vector3(0, 0, 1),
		normal: new Vector3(-1, 0, 0),
		width: block.z1 - block.z0,
		rotationY: -Math.PI / 2
	}
];
/** 点在哪栋楼里面（eps 往里收一点，贴着墙面的点不算）。 */
var insideAnyBlock = (point, eps = .01) => BLOCKS.some((block) => point.x > block.x0 + eps && point.x < block.x1 - eps && point.z > block.z0 + eps && point.z < block.z1 - eps && point.y < block.height - eps);
var insideAny = (point, boxes) => boxes.some((box) => box.containsPoint(point));
/** 墙面上 (s, y) 处、往外 out 米的点。 */
var facePoint = (face, s, y, out = 0) => face.origin.clone().addScaledVector(face.along, s).addScaledVector(UP, y).addScaledVector(face.normal, out);
/** 墙面上一块地方的包围盒：沿墙 s0..s1、高 y0..y1、往外 out0..out1。 */
var faceBounds = (face, s0, s1, y0, y1, out0, out1) => new Box3().setFromPoints([facePoint(face, s0, y0, out0), facePoint(face, s1, y1, out1)]);
var hitsAny = (box, boxes) => boxes.some((other) => other.intersectsBox(box));
/** 贴着墙面的一个盒子：宽沿墙、高、厚沿法线；中心在墙外 out 米。 */
var faceBox = (material, face, s, y, size, out, name) => {
	const result = mesh(roundedBox(size[0], size[1], size[2], 0), material, { name });
	result.position.copy(facePoint(face, s, y + size[1] / 2, out));
	result.rotation.y = face.rotationY;
	return result;
};
var pickWeighted = (random, weights) => {
	let roll = random() * weights.reduce((sum, weight) => sum + weight, 0);
	for (let index = 0; index < weights.length; index += 1) {
		roll -= weights[index];
		if (roll <= 0) return index;
	}
	return weights.length - 1;
};
var instanced = (geometry, material, slots, name, castShadow = false) => {
	const result = new InstancedMesh(geometry, material, Math.max(1, slots.length));
	result.name = name;
	result.count = slots.length;
	result.castShadow = castShadow;
	result.receiveShadow = true;
	const matrix = new Matrix4();
	const quaternion = new Quaternion();
	const color = new Color();
	slots.forEach((slot, index) => {
		quaternion.setFromAxisAngle(UP, slot.rotationY);
		matrix.compose(slot.position, quaternion, slot.scale);
		result.setMatrixAt(index, matrix);
		if (slot.color) result.setColorAt(index, color.set(slot.color));
	});
	result.instanceMatrix.needsUpdate = true;
	if (result.instanceColor) result.instanceColor.needsUpdate = true;
	return result;
};
/**
* 所有的楼。avoid 是不铺窗的地方（歌词屏、广告架）；signs 是招牌占的地方：冷气机、铁笼、晾衫竹、水管都让开它们；
* footing 是楼脚的铺面与杂物：水管碰到它们就只落到一楼楼板。
*/
var buildKowloonBlocks = (materials, seed, avoid, signs, footing = []) => {
	const random = createVisualizerRng(`kowloon:blocks:${seed}`);
	const frame = materials.toon("windowFrame");
	const slab = materials.toon("slab");
	const cageMaterials = [materials.toon("cage"), materials.toon("rust")];
	const ac = materials.toon("ac");
	const acGrille = materials.toon("acGrille");
	const pipe = materials.toon("pipe");
	const bamboo = materials.toon("bamboo");
	const stain = materials.toon("stain");
	const blocks = [];
	const lit = [];
	const dark = [];
	const clothes = [];
	const drips = [];
	/** 伸出墙外的东西（加建、铁窗笼、冷气机、晾衫竹连衣服）各占的地方：后放的让开先放的，楼上的冷气机不插进楼下的
	* 晾衫竹、铁窗笼，楼角两面伸出来的竹竿不交叉。claim 放得下就占住。 */
	const outward = [];
	const claim = (box) => {
		if (hitsAny(box, outward)) return false;
		outward.push(box);
		return true;
	};
	const overhead = [...signs, ...avoid];
	const ground = [...footing, ...BLOCKS.flatMap((block) => block.hollow ? [new Box3(new Vector3(block.hollow.x0, 0, block.z1 - .05), new Vector3(block.hollow.x1, block.hollow.y1, block.z1 + .5))] : [])];
	const glass = (face, s, y, w, h, out) => {
		const slot = {
			position: facePoint(face, s, y, out),
			rotationY: face.rotationY,
			scale: new Vector3(w, h, 1)
		};
		if (random() < .46) lit.push({
			...slot,
			color: WINDOW_LIGHTS[pickWeighted(random, WINDOW_WEIGHTS)]
		});
		else dark.push(slot);
	};
	BLOCKS.forEach((block) => {
		const parts = [];
		const wall = materials.toon(block.wall);
		const hollow = block.hollow;
		if (hollow) parts.push(boxSpan(wall, block.x0, block.x1, hollow.y1, block.height, block.z0, block.z1, {
			radius: .02,
			name: "Body"
		}), boxSpan(wall, block.x0, block.x1, 0, hollow.y1, block.z0, hollow.z0, {
			radius: .02,
			name: "Body"
		}), boxSpan(wall, block.x0, hollow.x0, 0, hollow.y1, hollow.z0, block.z1, {
			radius: .02,
			name: "Body"
		}), boxSpan(wall, hollow.x1, block.x1, 0, hollow.y1, hollow.z0, block.z1, {
			radius: .02,
			name: "Body"
		}));
		else parts.push(boxSpan(wall, block.x0, block.x1, 0, block.height, block.z0, block.z1, {
			radius: .02,
			name: "Body"
		}));
		facesOf(block).forEach((face) => {
			const probe = facePoint(face, face.width / 2, block.height - .5, .2);
			const outer = Math.abs(probe.x) > 6 || Math.abs(probe.z) > 6;
			for (let y = FLOORS.ground; y < block.height - .3; y += FLOORS.height) {
				parts.push(faceBox(slab, face, face.width / 2, y - .03, [
					face.width,
					.06,
					.1
				], 0, "Slab"));
				if (!outer && random() < .14) {
					const length = Math.min(face.width - .2, .9 + random() * 1.6);
					const s = .1 + length / 2 + random() * (face.width - .2 - length);
					if (!insideAnyBlock(facePoint(face, s, y + .1, .15)) && !insideAny(facePoint(face, s, y, .1), avoid)) parts.push(faceBox(materials.glow(random() < .55 ? "stripPink" : "stripCyan"), face, s, y + .03, [
						length,
						.035,
						.03
					], .06, "Strip"));
				}
			}
			const columns = Math.max(1, Math.floor((face.width - .2) / .64));
			const spacing = face.width / columns;
			const pipes = 1 + Math.floor(random() * 2);
			for (let index = 0; index < pipes; index += 1) {
				const pick = random();
				const s = columns > 1 ? (1 + Math.floor(pick * (columns - 1))) * spacing : pick < .5 ? .12 : face.width - .12;
				if (insideAnyBlock(facePoint(face, s, block.height - .4, .12))) continue;
				const top = block.height - .1;
				const bottom = hitsAny(faceBounds(face, s - .05, s + .05, 0, FLOORS.ground, .04, .14), ground) ? FLOORS.ground - .03 : 0;
				const bounds = faceBounds(face, s - .05, s + .05, bottom, top, .04, .14);
				if (hitsAny(bounds, overhead) || !claim(bounds)) continue;
				const at = facePoint(face, s, 0, .09);
				parts.push(cylinderAt(pipe, .045, top - bottom, [
					at.x,
					bottom,
					at.z
				], {
					name: "Pipe",
					segments: 6
				}));
			}
			for (let y = FLOORS.ground; y + .85 <= block.height - .15; y += FLOORS.height) for (let column = 0; column < columns; column += 1) {
				const s = (column + .5) * spacing + (random() - .5) * .08;
				const center = y + .55;
				const probes = [
					-.27,
					0,
					.27
				].map((ds) => facePoint(face, s + ds, center, .12));
				if (probes.some((point) => insideAnyBlock(point))) continue;
				if (probes.some((point) => insideAny(point, avoid))) continue;
				const blocked = [...signs, ...avoid];
				const nearSign = (out, dy = 0) => [
					-.26,
					0,
					.26
				].some((ds) => insideAny(facePoint(face, s + ds, center + dy, out), blocked));
				const roll = random();
				if (!outer && roll < .08 && !nearSign(.3) && claim(faceBounds(face, s - .3, s + .3, y + .06, y + .92, 0, .4))) {
					const color = random() < .5 ? "wallD" : "wallB";
					parts.push(faceBox(materials.toon(color), face, s, y + .06, [
						.6,
						.86,
						.4
					], .2, "Addition"));
					parts.push(faceBox(frame, face, s, y + .3, [
						.42,
						.44,
						.04
					], .41, "Frame"));
					glass(face, s, center + .02, .32, .34, .435);
					continue;
				}
				parts.push(faceBox(frame, face, s, center - .3, [
					.46,
					.6,
					.06
				], 0, "Frame"));
				parts.push(faceBox(slab, face, s, center - .33, [
					.52,
					.04,
					.12
				], .02, "Sill"));
				glass(face, s, center, .36, .48, .035);
				if (outer) continue;
				if (roll < .36 && !nearSign(.15) && claim(faceBounds(face, s - .27, s + .27, center - .37, center + .37, 0, .25))) {
					const material = cageMaterials[random() < .35 ? 1 : 0];
					const depth = .24;
					const bottom = center - .34;
					const top = center + .34;
					parts.push(faceBox(material, face, s, top, [
						.54,
						.03,
						depth
					], depth / 2, "Cage"));
					parts.push(faceBox(material, face, s, bottom - .03, [
						.54,
						.03,
						depth
					], depth / 2, "Cage"));
					[
						-.25,
						-.125,
						0,
						.125,
						.25
					].forEach((ds) => parts.push(faceBox(material, face, s + ds, bottom, [
						.02,
						top - bottom,
						.02
					], depth, "Cage")));
					parts.push(faceBox(material, face, s, center, [
						.54,
						.02,
						.02
					], depth, "Cage"));
					[-.25, .25].forEach((ds) => parts.push(faceBox(material, face, s + ds, center, [
						.02,
						.02,
						depth
					], depth / 2, "Cage")));
					if (random() < .4) parts.push(faceBox(materials.toon("plant"), face, s + (random() - .5) * .24, bottom, [
						.14,
						.14,
						.14
					], .14, "Plant"));
				} else if (roll < .7 && !nearSign(.2, -.4) && claim(faceBounds(face, s - .21, s + .21, center - .72, center - .42, 0, .33))) {
					const acY = center - .72;
					parts.push(faceBox(ac, face, s, acY, [
						.42,
						.3,
						.32
					], .16, "AC"));
					parts.push(faceBox(acGrille, face, s - .04, acY + .05, [
						.28,
						.2,
						.02
					], .325, "AC"));
					if (random() < .45) {
						const length = .45 + random() * .7;
						parts.push(faceBox(stain, face, s + (random() - .5) * .2, acY - length, [
							.08 + random() * .08,
							length,
							.012
						], .006, "Stain"));
					}
					if (drips.length < 28 && random() < .6) {
						const at = facePoint(face, s + .12, acY, .3);
						drips.push({
							x: at.x,
							z: at.z,
							from: acY,
							to: LEVEL$1.ground,
							period: 1.4 + random() * 2.2,
							phase: random()
						});
					}
				} else if (roll < .82 && !nearSign(.6, .35) && claim(faceBounds(face, s - .03, s + .03, center - .08, center + .4, 0, .96))) {
					const poleY = center + .38;
					const from = facePoint(face, s, poleY, .02);
					const to = facePoint(face, s, poleY, .95);
					const result = mesh(new CylinderGeometry(.014, .014, .93, 5), bamboo, {
						name: "Bamboo",
						castShadow: false
					});
					result.position.copy(from).add(to).multiplyScalar(.5);
					result.quaternion.setFromUnitVectors(UP, face.normal);
					parts.push(result);
					const count = 2 + Math.floor(random() * 2);
					const pieces = Array.from({ length: count }, () => ({
						w: .16 + random() * .12,
						h: .26 + random() * .18,
						shift: random(),
						color: CLOTHES[Math.floor(random() * CLOTHES.length)]
					}));
					const [near, far, gap] = [
						.12,
						.92,
						.03
					];
					const room = far - near - gap * (count - 1);
					const total = pieces.reduce((sum, piece) => sum + piece.w, 0);
					const narrow = Math.min(1, room / total);
					const slack = (room - total * narrow) / count;
					let out = near;
					pieces.forEach((piece) => {
						const w = piece.w * narrow;
						out += slack * piece.shift;
						clothes.push({
							position: facePoint(face, s, poleY - piece.h / 2 - .01, out + w / 2),
							rotationY: face.rotationY + Math.PI / 2,
							scale: new Vector3(w, piece.h, .018),
							color: piece.color
						});
						out += w + gap + slack * (1 - piece.shift);
					});
				}
			}
		});
		const top = block.height;
		parts.push(boxSpan(materials.toon("roofTar"), block.x0 + .06, block.x1 - .06, top, top + .03, block.z0 + .06, block.z1 - .06, {
			radius: .01,
			name: "Roof"
		}));
		const parapet = materials.toon("slab");
		parts.push(boxSpan(parapet, block.x0, block.x1, top, top + .26, block.z1 - .08, block.z1, {
			radius: .01,
			name: "Parapet"
		}));
		parts.push(boxSpan(parapet, block.x0, block.x1, top, top + .26, block.z0, block.z0 + .08, {
			radius: .01,
			name: "Parapet"
		}));
		parts.push(boxSpan(parapet, block.x0, block.x0 + .08, top, top + .26, block.z0, block.z1, {
			radius: .01,
			name: "Parapet"
		}));
		parts.push(boxSpan(parapet, block.x1 - .08, block.x1, top, top + .26, block.z0, block.z1, {
			radius: .01,
			name: "Parapet"
		}));
		parts.push(...buildRoofClutter(materials, block, random, avoid));
		blocks.push(group(`Block/${block.name}`, ...parts));
	});
	const glassGeometry = new PlaneGeometry(1, 1);
	const litMaterial = materials.track(new MeshBasicMaterial({ color: 16777215 }));
	litMaterial.name = "machi:glow:windows";
	const litWindows = instanced(glassGeometry, litMaterial, lit, "Windows/lit");
	const darkWindows = instanced(glassGeometry, materials.toon("windowDark"), dark, "Windows/dark");
	const clothesMesh = instanced(new BoxGeometry(1, 1, 1), materials.product, clothes, "Laundry", true);
	return {
		group: group("Blocks", ...blocks, litWindows, darkWindows, clothesMesh),
		litWindows: {
			mesh: litWindows,
			material: litMaterial
		},
		darkWindows,
		clothes: clothesMesh,
		drips
	};
};
/** 一栋楼顶上的杂物：按格子撒，碰到更高的楼、广告架就不放。 */
var buildRoofClutter = (materials, block, random, avoid) => {
	const parts = [];
	const top = block.height + .03;
	const tank = materials.toon("tank");
	const metal = materials.toon("antenna");
	const fits = (x, z, r, h) => {
		return [
			[x - r, z - r],
			[x + r, z - r],
			[x - r, z + r],
			[x + r, z + r]
		].every(([cx, cz]) => {
			if (cx < block.x0 + .15 || cx > block.x1 - .15 || cz < block.z0 + .15 || cz > block.z1 - .15) return false;
			const point = new Vector3(cx, top + h * .5, cz);
			return !insideAnyBlock(point) && !insideAny(point, avoid);
		});
	};
	const step = .95;
	for (let x = block.x0 + .6; x < block.x1 - .4; x += step) for (let z = block.z0 + .6; z < block.z1 - .4; z += step) {
		const px = x + (random() - .5) * .4;
		const pz = z + (random() - .5) * .4;
		const roll = random();
		if (roll < .22 && fits(px, pz, .4, 1)) {
			[
				[-.22, -.22],
				[.22, -.22],
				[-.22, .22],
				[.22, .22]
			].forEach(([dx, dz]) => {
				parts.push(boxAt(metal, [
					.05,
					.36,
					.05
				], [
					px + dx,
					top,
					pz + dz
				], {
					radius: 0,
					name: "TankLeg"
				}));
			});
			parts.push(cylinderAt(tank, .33, .6, [
				px,
				top + .36,
				pz
			], {
				name: "Tank",
				segments: 14
			}));
		} else if (roll < .36 && fits(px, pz, .55, 1)) {
			const color = random() < .5 ? "wallD" : "shutter";
			parts.push(boxAt(materials.toon(color), [
				1,
				.85,
				.85
			], [
				px,
				top,
				pz
			], {
				radius: .02,
				name: "Shack"
			}));
			parts.push(boxAt(materials.toon("roofTar"), [
				1.12,
				.05,
				.98
			], [
				px,
				top + .85,
				pz
			], {
				radius: .01,
				name: "Shack"
			}));
			parts.push(boxAt(materials.toon("windowDark"), [
				.32,
				.62,
				.04
			], [
				px + .2,
				top,
				pz + .43
			], {
				radius: 0,
				name: "Shack"
			}));
		} else if (roll < .68 && fits(px, pz, .32, 1.4)) {
			const height = .9 + random() * .6;
			parts.push(cylinderAt(metal, .018, height, [
				px,
				top,
				pz
			], {
				name: "Antenna",
				segments: 5
			}));
			const yaw = random() * Math.PI;
			[
				.55,
				.75,
				.92
			].forEach((t, index) => {
				const bar = boxAt(metal, [
					.62 - index * .12,
					.016,
					.016
				], [
					px,
					top + height * t,
					pz
				], {
					radius: 0,
					name: "Antenna"
				});
				bar.rotation.y = yaw;
				parts.push(bar);
			});
		} else if (roll < .76 && fits(px, pz, .3, .8)) {
			parts.push(cylinderAt(metal, .025, .35, [
				px,
				top,
				pz
			], {
				name: "Dish",
				segments: 5
			}));
			const dish = mesh(new SphereGeometry(.26, 12, 6, 0, Math.PI * 2, 0, Math.PI * .32), materials.toon("ac"), { name: "Dish" });
			dish.position.set(px, top + .42, pz);
			dish.rotation.set(-.9 - random() * .4, random() * Math.PI * 2, 0, "YXZ");
			parts.push(dish);
		} else if (roll < .86 && fits(px, pz, .36, .6)) {
			parts.push(boxAt(materials.toon("ac"), [
				.62,
				.48,
				.48
			], [
				px,
				top,
				pz
			], {
				radius: .02,
				name: "RoofAC"
			}));
			parts.push(boxAt(materials.toon("acGrille"), [
				.4,
				.04,
				.4
			], [
				px,
				top + .48,
				pz
			], {
				radius: 0,
				name: "RoofAC"
			}));
		}
	}
	return parts;
};
//#endregion
//#region src/components/visualizer/machi/scenes/kowloon/kowloonLights.ts
var KowloonLights = class {
	constructor(blend, materials, lampHead, stallBulb) {
		this.blend = blend;
		this.group = new Group();
		this.points = [];
		this.glow = new AmbientLight(16777215, 0);
		this.pools = [];
		this.texture = createSoftEllipseTexture();
		this.levels = {
			bar: 1,
			screen: 1,
			neon: 1,
			holo: 1,
			stall: 1,
			lamp: 1,
			pools: 1
		};
		this.group.name = "KowloonLights";
		const point = (key, intensity, distance, at, source, name) => {
			const light = new PointLight(16777215, intensity, distance, 2);
			light.position.copy(at);
			light.name = `Lights/${name}`;
			this.points.push({
				light,
				key,
				intensity,
				source
			});
			this.group.add(light);
		};
		point("barLight", 4.2, 6, new Vector3((BAR.x0 + BAR.x1) / 2, 2.3, (BAR.back + BAR.glass) / 2 + .3), "bar", "bar");
		point("boardLit", 2.2, 6, new Vector3(SCREEN.x, SCREEN.y - .6, SCREEN.z + 1.6), "screen", "screen");
		point("neonPink", 3.6, 6.5, new Vector3(-2.4, 4.3, 1.4), "neon", "neonPink");
		point("neonCyan", 2.6, 5.5, new Vector3(-1.7, 4.9, -.9), "neon", "neonCyan");
		point("holo", 1.6, 4, new Vector3(HOLOGRAM.x, HOLOGRAM.y - .3, HOLOGRAM.z + .3), "holo", "holo");
		point("interiorLight", 3, 4.5, stallBulb.clone().add(new Vector3(0, -.1, 0)), "stall", "stall");
		this.lamp = new SpotLight(16777215, 20, 9, .85, .6, 2);
		this.lamp.name = "Lights/lamp";
		this.lamp.position.copy(lampHead);
		this.lamp.target.position.set(lampHead.x - .25, 0, lampHead.z + .1);
		this.glow.name = "Lights/cityGlow";
		this.group.add(this.lamp, this.lamp.target, this.glow);
		const pool = (key, level, source, size, at) => {
			const material = materials.track(new MeshBasicMaterial({
				color: 16777215,
				map: this.texture,
				transparent: true,
				blending: 2,
				depthWrite: false
			}));
			const geometry = new PlaneGeometry(size[0], size[1]).rotateX(-Math.PI / 2);
			const result = new Mesh(geometry, material);
			result.position.set(at[0], LEVEL$1.ground + .008, at[1]);
			result.renderOrder = 1;
			result.name = `Pool/${source}`;
			this.pools.push({
				mesh: result,
				material,
				key,
				level,
				source
			});
			this.group.add(result);
		};
		pool("barLight", .34, "bar", [4.8, 2.4], [(BAR.x0 + BAR.x1) / 2, BAR.front + 1]);
		pool("neonPink", .3, "neon", [3.6, 4.2], [-2.3, 1.4]);
		pool("neonCyan", .22, "neon", [2.6, 2.4], [-1.6, -.6]);
		pool("holo", .26, "holo", [2.4, 1.8], [HOLOGRAM.x, HOLOGRAM.z + .2]);
		pool("interiorLight", .32, "stall", [2.6, 2.4], [(STALL.x0 + STALL.x1) / 2, STALL.z1 + .7]);
		pool("lampCool", .4, "lamp", [3, 3], [lampHead.x - .25, lampHead.z + .1]);
		this.sync();
	}
	setLevels(levels) {
		const previous = this.levels;
		if (Object.keys(levels).every((key) => previous[key] === levels[key])) return;
		this.levels = levels;
		this.sync();
	}
	sync() {
		const levels = this.levels;
		this.points.forEach(({ light, key, intensity, source }) => {
			light.color.copy(this.blend.get(key));
			light.intensity = intensity * levels[source];
		});
		this.glow.color.copy(this.blend.get("cityGlow"));
		this.glow.intensity = 1.1 * levels.neon * levels.pools;
		this.lamp.color.copy(this.blend.get("lampCool"));
		this.lamp.intensity = 20 * levels.lamp;
		this.pools.forEach(({ material, key, level, source }) => {
			material.color.copy(this.blend.get(key)).multiplyScalar(level * levels[source] * levels.pools);
		});
	}
	dispose() {
		this.pools.forEach((pool) => pool.mesh.geometry.dispose());
		this.texture.dispose();
	}
};
//#endregion
//#region src/components/visualizer/machi/scenes/kowloon/hologram.ts
/** 面板写什么：下一句；没有下一句时用这一句的译文；曲名卡时是曲名与歌手。 */
var resolveKowloonHologramText = (target, lines, song) => {
	const title = song.title || "KOWLOON";
	if (target.kind === "line") {
		const next = lines.slice(target.index + 1).find((line) => line.fullText.trim());
		if (next) return {
			label: "NEXT",
			text: next.fullText.trim()
		};
		const translation = lines[target.index]?.translation?.trim();
		if (translation) return {
			label: "TRANSLATION",
			text: translation
		};
	}
	return {
		label: "NOW PLAYING",
		text: song.artist ? `${title} — ${song.artist}` : title
	};
};
var TEXTURE = {
	width: 1024,
	height: 376
};
/** 换字时的错位持续多久（秒）。 */
var SWITCH_SECONDS = .35;
var PANEL_VERTEX = `
varying vec2 vUv;
void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;
var PANEL_FRAGMENT = `
uniform sampler2D uMap;
uniform vec3 uColor;
uniform float uTime;
uniform float uLevel;
uniform float uGlitch;
uniform float uAspect;
varying vec2 vUv;
float hHash(float n) { return fract(sin(n * 91.7) * 43758.5453); }
void main() {
    vec2 uv = vUv;
    // 换字时几条横带错开。
    float band = floor(uv.y * 26.0);
    float tear = hHash(band + floor(uTime * 24.0) * 3.1);
    uv.x += (tear - 0.5) * 0.06 * uGlitch * step(0.55, tear);
    float text = texture2D(uMap, uv).r;
    // 扫描线、往上走的一道亮带、细框与四角的折角。
    float scan = 0.82 + 0.18 * sin(vUv.y * 190.0 - uTime * 8.0);
    // 负数的 pow 在 D3D 上是 NaN（会被 bloom 晕满全屏），平方都写成相乘。
    float sweepAt = (fract(vUv.y - uTime * 0.22) - 0.5) * 7.0;
    float sweep = exp(-sweepAt * sweepAt) * 0.35;
    vec2 edge = min(vUv, 1.0 - vUv) * vec2(uAspect, 1.0);
    float frame = 1.0 - smoothstep(0.006, 0.016, min(edge.x, edge.y));
    float corner = step(min(edge.x, edge.y), 0.035) * step(max(edge.x, edge.y), 0.12);
    float fill = 0.07 + 0.06 * (1.0 - vUv.y);
    float flicker = 0.9 + 0.1 * hHash(floor(uTime * 14.0));
    float intensity = (text * 1.35 + frame * 0.5 + corner * 0.6 + fill) * scan * flicker + sweep * (0.15 + text * 0.4);
    gl_FragColor = vec4(uColor * intensity * uLevel * (1.0 - 0.4 * uGlitch), 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
}
`;
var BEAM_FRAGMENT = `
uniform vec3 uColor;
uniform float uLevel;
uniform float uTime;
varying vec2 vUv;
void main() {
    // 光束：越往上越淡，中间亮两边淡，几条往上流的细纹。
    float across = max(0.0, 1.0 - abs(vUv.x - 0.5) * 2.0);
    float streak = 0.75 + 0.25 * sin(vUv.x * 40.0 + uTime * 1.3) * sin(vUv.y * 9.0 - uTime * 3.0);
    float alpha = pow(across, 1.5) * (0.35 + 0.65 * (1.0 - vUv.y)) * streak;
    gl_FragColor = vec4(uColor * alpha * 0.3 * uLevel, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
}
`;
var additive = (material) => {
	material.transparent = true;
	material.depthWrite = false;
	material.blending = 2;
	material.side = 2;
	return material;
};
var KowloonHologram = class {
	/** base 是投影机镜头的位置，panel 是面板中心（在镜头正上方）；面板绕 y 转 rotationY 朝向镜头。 */
	constructor(materials, base, panel) {
		this.group = new Group();
		this.canvas = createCanvas(TEXTURE.width, TEXTURE.height);
		this.geometries = [];
		this.key = "";
		this.switchElapsed = SWITCH_SECONDS;
		this.pending = null;
		this.group.name = "Hologram";
		this.texture = new CanvasTexture(this.canvas);
		this.texture.colorSpace = "";
		this.texture.anisotropy = 4;
		this.panel = materials.track(additive(new ShaderMaterial({
			vertexShader: PANEL_VERTEX,
			fragmentShader: PANEL_FRAGMENT,
			uniforms: {
				uMap: { value: this.texture },
				uColor: { value: new Color() },
				uTime: { value: 0 },
				uLevel: { value: 1 },
				uGlitch: { value: 0 },
				uAspect: { value: panel.width / panel.height }
			}
		})));
		this.panel.name = "machi:glow:hologram";
		const panelGeometry = new PlaneGeometry(panel.width, panel.height);
		const panelMesh = new Mesh(panelGeometry, this.panel);
		panelMesh.name = "Hologram/panel";
		panelMesh.position.copy(panel.position);
		panelMesh.rotation.y = panel.rotationY;
		panelMesh.renderOrder = 4;
		this.beam = materials.track(additive(new ShaderMaterial({
			vertexShader: PANEL_VERTEX,
			fragmentShader: BEAM_FRAGMENT,
			uniforms: {
				uColor: { value: new Color() },
				uLevel: { value: 1 },
				uTime: { value: 0 }
			}
		})));
		const top = panel.position.y - panel.height / 2;
		const beamGeometry = new BufferGeometry();
		const half = panel.width / 2;
		const lens = .08;
		const rise = top - base.y;
		beamGeometry.setAttribute("position", new Float32BufferAttribute([
			-.08,
			0,
			0,
			lens,
			0,
			0,
			half,
			rise,
			0,
			-half,
			rise,
			0
		], 3));
		beamGeometry.setAttribute("uv", new Float32BufferAttribute([
			0,
			0,
			1,
			0,
			1,
			1,
			0,
			1
		], 2));
		beamGeometry.setIndex([
			0,
			1,
			2,
			0,
			2,
			3
		]);
		const beamMesh = new Mesh(beamGeometry, this.beam);
		beamMesh.name = "Hologram/beam";
		beamMesh.position.copy(base);
		beamMesh.rotation.y = panel.rotationY;
		beamMesh.renderOrder = 3;
		this.geometries.push(panelGeometry, beamGeometry);
		this.group.add(beamMesh, panelMesh);
	}
	/** 换字：内容一样就不重画；immediate 时不做错位。 */
	setText(text, font, immediate) {
		const key = `${text.label}|${text.text}|${font.stack}|${font.weight}`;
		if (key === this.key) return;
		this.key = key;
		if (immediate) {
			this.paint(text, font);
			this.switchElapsed = SWITCH_SECONDS;
			this.pending = null;
		} else {
			this.pending = {
				text,
				font
			};
			this.switchElapsed = 0;
		}
	}
	/** 内容作废（换主题、换字体）：下次 setText 一定重画。 */
	invalidate() {
		this.key = "";
	}
	paint(text, font) {
		const context = context2d(this.canvas);
		const { width, height } = this.canvas;
		context.clearRect(0, 0, width, height);
		context.fillStyle = "#000000";
		context.fillRect(0, 0, width, height);
		context.fillStyle = "#ffffff";
		context.textBaseline = "middle";
		context.textAlign = "left";
		context.font = fontSpec({
			stack: "ui-monospace, \"Cascadia Mono\", Consolas, monospace",
			weight: 700
		}, height * .1);
		context.globalAlpha = .75;
		context.fillText(`▸ ${text.label}`, width * .05, height * .14);
		context.globalAlpha = 1;
		context.textAlign = "center";
		const maxWidth = width * .88;
		let px = height * .3;
		context.font = fontSpec(font, px);
		let rows = wrapText(context, text.text, maxWidth, 2);
		if (rows.length > 1) {
			px = height * .28;
			context.font = fontSpec(font, px);
			rows = wrapText(context, text.text, maxWidth, 2);
		}
		if (rows.length === 1) px = fitFont(context, font, rows[0], maxWidth, px);
		const center = height * .58;
		rows.forEach((row, index) => {
			const y = center + (index - (rows.length - 1) / 2) * px * 1.18;
			context.fillText(row, width / 2, y);
		});
		this.texture.needsUpdate = true;
	}
	update(frame) {
		let glitch = 0;
		if (this.switchElapsed < SWITCH_SECONDS) {
			this.switchElapsed += frame.staticMode ? SWITCH_SECONDS : Math.max(frame.delta, 1 / 120);
			const t = Math.min(1, this.switchElapsed / SWITCH_SECONDS);
			if (t >= .4 && this.pending) {
				this.paint(this.pending.text, this.pending.font);
				this.pending = null;
			}
			glitch = t >= 1 ? 0 : Math.sin(Math.PI * t);
		}
		const time = frame.staticMode ? 0 : frame.time;
		const uniforms = this.panel.uniforms;
		uniforms.uTime.value = time;
		uniforms.uLevel.value = frame.level;
		uniforms.uGlitch.value = glitch;
		uniforms.uColor.value.copy(frame.color);
		this.beam.uniforms.uTime.value = time;
		this.beam.uniforms.uLevel.value = frame.level;
		this.beam.uniforms.uColor.value.copy(frame.color);
	}
	get busy() {
		return this.switchElapsed < SWITCH_SECONDS;
	}
	dispose() {
		this.texture.dispose();
		this.geometries.forEach((geometry) => geometry.dispose());
	}
};
//#endregion
//#region src/components/visualizer/machi/scenes/kowloon/kowloonSignPaint.ts
var CJK = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]/u;
var NEON_BACKGROUND = "#130f19";
/** 竖排：中日韩字、或不超过 7 个字母的拉丁字一个个竖着排；其余转 90° 横写。 */
var resolveKowloonVerticalText = (text) => {
	const compact = text.replace(/\s+/g, "");
	const glyphs = Array.from(compact);
	if (glyphs.length === 0) return {
		mode: "stack",
		glyphs: []
	};
	if (CJK.test(compact) || glyphs.length <= 7) return {
		mode: "stack",
		glyphs: glyphs.length > 8 ? [...glyphs.slice(0, 7), "…"] : glyphs
	};
	return {
		mode: "rotate",
		text: text.trim()
	};
};
var roundRect = (context, x, y, width, height, radius) => {
	context.beginPath();
	context.roundRect(x, y, width, height, radius);
};
/** 板面：霓虹是深色底加一圈灯管边，灯箱是亮色板面加一道内边。返回写字用的颜色与写法。 */
var paintPanel = (context, rect, style) => {
	const { x, y, width, height } = rect;
	const unit = Math.min(width, height);
	if (style.kind === "neon") {
		context.fillStyle = NEON_BACKGROUND;
		context.fillRect(x, y, width, height);
		context.save();
		context.shadowColor = style.border;
		context.shadowBlur = unit * .05;
		context.strokeStyle = style.border;
		context.lineWidth = Math.max(2, unit * .025);
		const inset = unit * .06;
		roundRect(context, x + inset, y + inset, width - inset * 2, height - inset * 2, unit * .06);
		context.stroke();
		context.restore();
		return;
	}
	context.fillStyle = style.background;
	context.fillRect(x, y, width, height);
	context.fillStyle = "rgba(0, 0, 0, 0.16)";
	context.fillRect(x, y, width, height);
	context.strokeStyle = style.ink;
	context.globalAlpha = .55;
	context.lineWidth = Math.max(2, unit * .02);
	const inset = unit * .05;
	roundRect(context, x + inset, y + inset, width - inset * 2, height - inset * 2, unit * .04);
	context.stroke();
	context.globalAlpha = 1;
};
/** 写一段字：霓虹是灯管（填色 + 光晕 + 白芯），灯箱是实心粗字。 */
var writeText = (context, text, cx, cy, px, style) => {
	if (style.kind === "neon") {
		context.save();
		context.shadowColor = style.color;
		context.shadowBlur = px * .25;
		context.fillStyle = style.color;
		context.fillText(text, cx, cy);
		context.restore();
		strokeNeonText(context, text, cx, cy, style.color, px * .07);
		return;
	}
	context.fillStyle = style.ink;
	context.fillText(text, cx, cy);
};
/** 一块店招（横或竖）。 */
var paintKowloonSign = (context, rect, paint) => {
	const { x, y, width, height } = rect;
	context.save();
	context.beginPath();
	context.rect(x, y, width, height);
	context.clip();
	paintPanel(context, rect, paint.style);
	context.textAlign = "center";
	context.textBaseline = "middle";
	const font = {
		...paint.font,
		weight: 800
	};
	const captionHeight = paint.caption ? Math.min(width, height) * .22 : 0;
	if (paint.vertical) {
		const vertical = resolveKowloonVerticalText(paint.text);
		const top = y + height * .07;
		const usable = height * .86 - captionHeight;
		if (vertical.mode === "stack") {
			const step = usable / Math.max(1, vertical.glyphs.length);
			const px = Math.min(width * .7, step * .86);
			context.font = fontSpec(font, px);
			vertical.glyphs.forEach((glyph, index) => writeText(context, glyph, x + width / 2, top + step * (index + .5), px, paint.style));
		} else {
			context.save();
			context.translate(x + width / 2, top + usable / 2);
			context.rotate(Math.PI / 2);
			const px = fitFont(context, font, vertical.text, usable * .94, width * .62);
			writeText(context, vertical.text, 0, 0, px, paint.style);
			context.restore();
		}
		if (paint.caption) {
			const px = fitFont(context, {
				...paint.font,
				weight: 700
			}, paint.caption, width * .84, captionHeight * .7);
			writeText(context, paint.caption, x + width / 2, y + height * .93 - captionHeight / 2, px, paint.style);
		}
	} else {
		const px = fitFont(context, font, paint.text, width * .84, height * .66);
		writeText(context, paint.text, x + width / 2, y + height * .53, px, paint.style);
	}
	context.restore();
};
/** 一只鸡尾酒杯（灯管）：倒三角的杯身、杯脚、底座、一颗橄榄。 */
var drawCocktail = (context, cx, cy, size, color) => {
	context.save();
	context.shadowColor = color;
	context.shadowBlur = size * .18;
	context.strokeStyle = color;
	context.lineWidth = size * .07;
	context.lineJoin = "round";
	context.lineCap = "round";
	const top = cy - size * .42;
	context.beginPath();
	context.moveTo(cx - size * .38, top);
	context.lineTo(cx + size * .38, top);
	context.lineTo(cx, cy + size * .05);
	context.closePath();
	context.moveTo(cx, cy + size * .05);
	context.lineTo(cx, cy + size * .38);
	context.moveTo(cx - size * .2, cy + size * .4);
	context.lineTo(cx + size * .2, cy + size * .4);
	context.stroke();
	context.beginPath();
	context.arc(cx + size * .08, top + size * .14, size * .07, 0, Math.PI * 2);
	context.stroke();
	context.restore();
};
/** 酒吧门头：深色灯箱，左边鸡尾酒杯，中间曲名（灯管字），右边竖着的「酒吧」。 */
var paintKowloonBarSign = (context, rect, paint) => {
	const { x, y, width, height } = rect;
	context.save();
	context.beginPath();
	context.rect(x, y, width, height);
	context.clip();
	context.fillStyle = NEON_BACKGROUND;
	context.fillRect(x, y, width, height);
	drawCocktail(context, x + height * .6, y + height * .5, height * .8, paint.glass);
	const markWidth = height * .7;
	const markX = x + width - markWidth * .75;
	context.textAlign = "center";
	context.textBaseline = "middle";
	const markPx = height * .36;
	context.font = fontSpec({
		...paint.font,
		weight: 800
	}, markPx);
	writeText(context, "酒", markX, y + height * .29, markPx, {
		kind: "neon",
		color: paint.mark,
		border: paint.mark
	});
	writeText(context, "吧", markX, y + height * .71, markPx, {
		kind: "neon",
		color: paint.mark,
		border: paint.mark
	});
	const left = x + height * 1.15;
	const right = markX - markWidth * .55;
	const px = fitFont(context, paint.font, paint.title, right - left, height * .6);
	writeText(context, paint.title, (left + right) / 2, y + height * .54, px, {
		kind: "neon",
		color: paint.neon,
		border: paint.neon
	});
	context.restore();
};
//#endregion
//#region src/components/visualizer/machi/scenes/kowloon/kowloonSigns.ts
/** 店名：竖招牌与横招牌各一池，有的带一行英文小字。 */
var VERTICAL_SHOPS = [
	["義體診所", "CYBER CLINIC"],
	["夜總會", "NIGHT CLUB"],
	["麻雀館"],
	["跌打"],
	["大押"],
	["旅館", "HOTEL"],
	["牙科", "DENTAL"],
	["電腦維修"],
	["髮廊"],
	["找換店"],
	["義肢"],
	["桑拿"]
];
var HORIZONTAL_SHOPS = [
	"冰室",
	"魚蛋粉",
	"卡拉OK",
	"當舖",
	"網吧",
	"雀館",
	"燒臘",
	"涼茶",
	"電子煙",
	"記憶交易"
];
var NEON_COLORS = [
	"#ff4fb0",
	"#3fe8ff",
	"#ffb547",
	"#57ff9a",
	"#ff5a4a",
	"#b38bff"
];
var BOX_STYLES = [
	["#f4efe2", "#c8282c"],
	["#ffd23f", "#1c1c1c"],
	["#d8262c", "#fff4d6"],
	["#1f6fd1", "#ffffff"],
	["#18a058", "#ffffff"]
];
/** 图集的像素密度（每米多少像素）：要读的字（门头、歌手、楼顶）密一点。 */
var PX_PER_METER = {
	fine: 300,
	shop: 220
};
var ATLAS_WIDTH = 2048;
var ATLAS_PAD = 6;
/**
* 图集招牌分几个网格（各一个材质）：group 是坏灯管那组（0 稳定，1、2 是两组会坏的灯管），beat 是霓虹随拍轮到的那组。
* 稳定的招牌占了大半，按顺序轮流分进三组，免得随拍时整条街一起亮；两组坏灯管各自就是一组。
*/
var ATLAS_SLOTS = [
	{
		group: 0,
		beat: 0
	},
	{
		group: 0,
		beat: 1
	},
	{
		group: 0,
		beat: 2
	},
	{
		group: 1,
		beat: 1
	},
	{
		group: 2,
		beat: 2
	}
];
/** 按行装箱：从高到矮排，一行放不下就换行。 */
var packAtlas = (sizes) => {
	const order = sizes.map((size, index) => ({
		...size,
		index
	})).sort((a, b) => b.height - a.height);
	const rects = new Array(sizes.length);
	let x = ATLAS_PAD;
	let y = ATLAS_PAD;
	let row = 0;
	order.forEach((size) => {
		if (x + size.width + ATLAS_PAD > ATLAS_WIDTH) {
			x = ATLAS_PAD;
			y += row + ATLAS_PAD;
			row = 0;
		}
		rects[size.index] = {
			x,
			y,
			width: size.width,
			height: size.height
		};
		x += size.width + ATLAS_PAD;
		row = Math.max(row, size.height);
	});
	return {
		rects,
		height: Math.ceil((y + row + ATLAS_PAD) / 4) * 4
	};
};
/** 一块招牌面：平面网格，UV 映到图集里的一格。 */
var atlasFace = (placement, rect, atlasHeight) => {
	const geometry = new PlaneGeometry(placement.width, placement.height);
	const uv = geometry.getAttribute("uv");
	const u0 = rect.x / ATLAS_WIDTH;
	const u1 = (rect.x + rect.width) / ATLAS_WIDTH;
	const vTop = 1 - rect.y / atlasHeight;
	const vBottom = 1 - (rect.y + rect.height) / atlasHeight;
	for (let index = 0; index < uv.count; index += 1) uv.setXY(index, u0 + uv.getX(index) * (u1 - u0), vBottom + uv.getY(index) * (vTop - vBottom));
	geometry.rotateY(placement.rotationY);
	geometry.translate(placement.position.x, placement.position.y, placement.position.z);
	return geometry;
};
/** 屏幕下沿的跑马灯：这一句的译文；没有译文时滚曲名与歌手。 */
var resolveKowloonTickerText = (target, lines, song) => {
	const current = target.kind === "line" ? lines[target.index] : void 0;
	if (current?.translation?.trim()) return `◆ ${current.translation.trim()}   `;
	return `♪ ${song.title || "KOWLOON"}${song.artist ? ` — ${song.artist}` : ""}   ◆   九龍城寨   ◆   OPEN ALL NIGHT   ◆   `;
};
var KowloonSigns = class {
	constructor(materials, blend, placements, seed) {
		this.blend = blend;
		this.seed = seed;
		this.group = new Group();
		this.geometries = [];
		this.content = null;
		this.boardTarget = null;
		this.lines = [];
		this.tickerDirty = true;
		this.group.name = "Signs";
		const { screen, ticker, hologram } = placements;
		this.screen = new MachiLyricScreen(materials, blend, screen.width, screen.height);
		this.group.add(this.screen.createFace(screen.position, screen.rotationY, "Bar/screen"));
		this.ticker = new MachiLedStrip(materials, blend, ticker.width, ticker.height, 9);
		this.group.add(this.ticker.createFace(ticker.position, ticker.rotationY, "Bar/ticker"));
		this.hologram = new KowloonHologram(materials, hologram.base, hologram.panel);
		this.group.add(this.hologram.group);
		const random = createVisualizerRng(`kowloon:signs:${seed}`);
		const verticalPool = [...VERTICAL_SHOPS];
		const horizontalPool = [...HORIZONTAL_SHOPS];
		const take = (pool) => pool.splice(Math.floor(random() * pool.length), 1)[0];
		const neon = () => {
			const color = NEON_COLORS[Math.floor(random() * NEON_COLORS.length)];
			return {
				kind: "neon",
				color,
				border: random() < .5 ? color : NEON_COLORS[Math.floor(random() * NEON_COLORS.length)]
			};
		};
		const box = () => {
			const [background, ink] = BOX_STYLES[Math.floor(random() * BOX_STYLES.length)];
			return {
				kind: "box",
				background,
				ink
			};
		};
		const entries = [];
		entries.push({
			placement: placements.barSign,
			group: 0,
			fine: true,
			paint: (context, content) => paintKowloonBarSign(context, this.rectOf(0), {
				font: content.font,
				title: content.song.title || content.song.album || "KOWLOON",
				neon: content.palette.neon,
				glass: "#3fe8ff",
				mark: "#ff4fb0"
			})
		});
		placements.boards.forEach((board) => {
			const index = entries.length;
			if (board.role === "artist") {
				entries.push({
					placement: board,
					group: 0,
					fine: true,
					paint: (context, content) => {
						const background = "#f4efe2";
						const ink = adjustLightnessForContrast(vivid(content.palette.brand[0], .62, .3, .46), background, 4.5);
						paintKowloonSign(context, this.rectOf(index), {
							font: content.font,
							text: content.song.artist || content.song.album || content.song.title || "歌手",
							vertical: true,
							style: {
								kind: "box",
								background,
								ink
							}
						});
					}
				});
				return;
			}
			let text;
			let caption;
			let style;
			if (board.role === "billboard") {
				text = "九龍城寨";
				style = {
					kind: "neon",
					color: "#ff4a5a",
					border: "#3fe8ff"
				};
			} else if (board.role === "stall") {
				text = "大牌檔";
				style = {
					kind: "box",
					background: "#f3ead6",
					ink: "#c6282c"
				};
			} else if (board.vertical) {
				[text, caption] = take(verticalPool);
				style = random() < .55 ? neon() : box();
			} else {
				text = take(horizontalPool);
				style = random() < .6 ? neon() : box();
			}
			const group = board.role === "shop" && style.kind === "neon" && random() < .45 ? 1 + Math.floor(random() * 2) : 0;
			entries.push({
				placement: board,
				group,
				fine: board.role === "billboard",
				paint: (context) => paintKowloonSign(context, this.rectOf(index), {
					font: {
						stack: this.content.font.stack,
						weight: 800
					},
					text,
					vertical: board.vertical,
					style,
					caption
				})
			});
		});
		const packed = packAtlas(entries.map((entry) => {
			const density = entry.fine ? PX_PER_METER.fine : PX_PER_METER.shop;
			return {
				width: Math.round(entry.placement.width * density),
				height: Math.round(entry.placement.height * density)
			};
		}));
		this.entries = entries.map((entry, index) => ({
			...entry,
			rect: packed.rects[index]
		}));
		this.canvas = createCanvas(ATLAS_WIDTH, packed.height);
		this.texture = new CanvasTexture(this.canvas);
		this.texture.colorSpace = SRGBColorSpace;
		this.texture.anisotropy = 8;
		this.atlasMaterials = ATLAS_SLOTS.map((slot) => {
			const material = materials.track(new MeshBasicMaterial({ map: this.texture }));
			material.name = `machi:glow:neon${slot.group}-${slot.beat}`;
			return material;
		});
		const faces = ATLAS_SLOTS.map(() => []);
		let steady = 0;
		this.entries.forEach((entry) => {
			const slot = entry.group === 0 ? steady++ % 3 : ATLAS_SLOTS.findIndex((candidate) => candidate.group === entry.group);
			faces[slot].push(atlasFace(entry.placement, entry.rect, packed.height));
		});
		this.atlasMaterials.forEach((material, slotIndex) => {
			const slotFaces = faces[slotIndex];
			if (slotFaces.length === 0) return;
			const merged = mergeGeometries(slotFaces, false);
			slotFaces.forEach((face) => face.dispose());
			this.geometries.push(merged);
			const result = new Mesh(merged, material);
			const slot = ATLAS_SLOTS[slotIndex];
			result.name = `Neon/${slot.group}-${slot.beat}`;
			this.group.add(result);
		});
	}
	rectOf(index) {
		return this.entries[index].rect;
	}
	/** 换歌 / 换主题：重画图集里所有的招牌、屏幕的字面。 */
	setContent(content) {
		this.content = content;
		const context = context2d(this.canvas);
		context.clearRect(0, 0, this.canvas.width, this.canvas.height);
		this.entries.forEach((entry) => entry.paint(context, content));
		this.texture.needsUpdate = true;
		const { palette, song, font } = content;
		this.screen.setContent({
			palette,
			font,
			measure: createMachiMeasure(font),
			matchers: prepareWordColorMatchers(content.theme.wordColors),
			cardTitle: `♪ ${song.title || "KOWLOON"}`,
			cardSubtitle: song.artist || song.album || ""
		});
		this.ticker.invalidate();
		this.hologram.invalidate();
		this.tickerDirty = true;
	}
	showBoard(target, lines, immediate, showText = true) {
		this.lines = lines;
		this.boardTarget = target;
		this.screen.show(target, lines, immediate, showText);
		this.tickerDirty = true;
		const content = this.content;
		if (content) {
			const text = resolveKowloonHologramText(showText ? target : { kind: "card" }, lines, content.song);
			this.hologram.setText(text, content.font, immediate);
		}
	}
	preheat(target, lines, showText) {
		this.screen.preheat(target, lines, showText);
	}
	update(frame) {
		const content = this.content;
		if (!content) return;
		this.screen.update(frame);
		const chorus = this.screen.chorus;
		if (this.tickerDirty && this.boardTarget) {
			this.tickerDirty = false;
			this.ticker.setText(resolveKowloonTickerText(this.boardTarget, this.lines, content.song), content.font);
		}
		this.ticker.update({
			delta: frame.delta,
			staticMode: frame.staticMode,
			speed: .8 + .4 * chorus,
			audio: frame.audio
		});
		const neon = Math.pow(frame.artificial, 1.4) * (1 + .1 * chorus);
		const steady = neon * (.93 + .07 * frame.flicker);
		const broken = (salt, offset) => {
			if (frame.staticMode) return neon;
			const flicker = resolveMachiFlicker(frame.ambientTime + offset, `${this.seed}:${salt}`, 1.8);
			return neon * (flicker < 1 ? .12 + .3 * (flicker - .5) : 1);
		};
		const levels = [
			steady,
			broken("neonA", 1.3),
			broken("neonB", 3.7)
		];
		this.atlasMaterials.forEach((material, index) => {
			const slot = ATLAS_SLOTS[index];
			material.color.setScalar(levels[slot.group] * machiNeonGroup(frame.beat, slot.beat));
		});
		this.hologram.update({
			time: frame.ambientTime,
			delta: frame.delta,
			staticMode: frame.staticMode,
			level: (.3 + .7 * (1 - frame.daylight)) * (.9 + .1 * frame.flicker) * (1 + .15 * chorus),
			color: this.blend.get("holo")
		});
	}
	get busy() {
		return this.screen.busy || this.hologram.busy;
	}
	dispose() {
		this.screen.dispose();
		this.ticker.dispose();
		this.hologram.dispose();
		this.texture.dispose();
		this.geometries.forEach((geometry) => geometry.dispose());
	}
};
//#endregion
//#region src/components/visualizer/machi/scenes/kowloon/street.ts
var v$1 = (x, y, z) => new Vector3(x, y, z);
/** 伸出楼面的招牌占的盒子（含一点余量）。 */
var hangingSignBox = (sign, margin = 0) => {
	const [a, b] = [Math.min(sign.wall, sign.tip), Math.max(sign.wall, sign.tip)];
	const half = SIGN_DEPTH / 2 + margin;
	return sign.axis === "x" ? new Box3(v$1(a - margin, sign.y0 - margin, sign.at - half), v$1(b + margin, sign.y1 + margin, sign.at + half)) : new Box3(v$1(sign.at - half, sign.y0 - margin, a - margin), v$1(sign.at + half, sign.y1 + margin, b + margin));
};
/** 不铺窗的地方：歌词屏（含外框）、楼顶广告架。 */
var kowloonWindowAvoid = () => [new Box3(v$1(SCREEN.x - SCREEN.width / 2 - .25, SCREEN.y - SCREEN.height / 2 - .25, -1.9), v$1(SCREEN.x + SCREEN.width / 2 + .25, SCREEN.y + SCREEN.height / 2 + .1, -1)), new Box3(v$1(ROOF_BILLBOARD.x0 - .3, ROOF_BILLBOARD.y0 - .5, ROOF_BILLBOARD.z - .6), v$1(ROOF_BILLBOARD.x1 + .3, ROOF_BILLBOARD.y1 + .3, ROOF_BILLBOARD.z + .6))];
/** 歌词屏前面与上沿一层：楼面上伸出去的冷气机、晾衫竹不放这里，免得挡字。 */
var kowloonScreenFront = () => new Box3(v$1(SCREEN.x - SCREEN.width / 2 - .4, SCREEN.y - SCREEN.height / 2 - .3, SCREEN.z - .2), v$1(SCREEN.x + SCREEN.width / 2 + .4, SCREEN.y + SCREEN.height / 2 + 1.2, SCREEN.z + 1.6));
/** 底座、地面、明渠、沙井盖。 */
var buildGround = (materials) => {
	const h = MACHI_BASE.half;
	const surface = machiSurface(materials.toon("concrete"), -h, h, -h, h, LEVEL$1.ground, "Surface/alley");
	const surfaces = group("Base/Surfaces", surface);
	surfaces.userData.dynamic = true;
	const drain = materials.toon("drain");
	const curb = materials.toon("curb");
	const parts = [];
	BLOCKS.filter((block) => block.name.startsWith("L")).forEach((block) => {
		const z0 = Math.max(block.z0, -1.8);
		if (block.z1 <= z0) return;
		parts.push(boxSpan(drain, block.x1, block.x1 + .22, 0, LEVEL$1.ground + .004, z0, block.z1, {
			radius: 0,
			name: "Drain"
		}));
		parts.push(boxSpan(curb, block.x1 + .22, block.x1 + .28, 0, LEVEL$1.ground + .05, z0, block.z1, {
			radius: .01,
			name: "Curb"
		}));
	});
	const manhole = mesh(new CylinderGeometry(.32, .32, .02, 20), materials.toon("darkMetal"), {
		name: "Manhole",
		castShadow: false
	});
	manhole.position.set(1.6, LEVEL$1.ground + .01, 4.1);
	parts.push(manhole);
	return {
		base: group("Base", buildMachiPlinth(materials), group("Base/Alley", ...parts), surfaces),
		surface,
		manhole: manhole.position.clone()
	};
};
/** 各家铺面：贴在楼面上的卷闸、玻璃、灯箱。 */
var buildShopfronts = (materials) => {
	const shutter = materials.toon("shutter");
	const shutterDark = materials.toon("shutterDark");
	const frame = materials.toon("windowFrame");
	const dark = materials.toon("windowDark");
	const parts = [];
	const face = (name) => {
		const block = BLOCKS.find((candidate) => candidate.name === name);
		return name.startsWith("L") ? block.x1 : block.z1;
	};
	/** 一道卷闸（沿 x，贴在 z 的墙面上）：横条纹、顶上的卷轴箱；open 是卷起来的高度。 */
	const shutterX = (x0, x1, z, top, open = 0) => {
		parts.push(boxSpan(shutterDark, x0 - .05, x1 + .05, top, top + .28, z, z + .2, {
			radius: .02,
			name: "ShutterBox"
		}));
		for (let y = open; y < top - .05; y += .16) parts.push(boxSpan(y % .32 < .16 ? shutter : shutterDark, x0, x1, y, Math.min(top, y + .15), z, z + .04, {
			radius: 0,
			name: "Shutter"
		}));
	};
	/** 同上，贴在 x 的墙面上（左排楼），沿 z。 */
	const shutterZ = (z0, z1, x, top, open = 0) => {
		parts.push(boxSpan(shutterDark, x, x + .2, top, top + .28, z0 - .05, z1 + .05, {
			radius: .02,
			name: "ShutterBox"
		}));
		for (let y = open; y < top - .05; y += .16) parts.push(boxSpan(y % .32 < .16 ? shutter : shutterDark, x, x + .04, y, Math.min(top, y + .15), z0, z1, {
			radius: 0,
			name: "Shutter"
		}));
	};
	/** 左排楼面上一个暗门洞（带门框）。 */
	const doorZ = (z0, z1, x, top = 2.3) => {
		parts.push(boxSpan(dark, x, x + .03, 0, top, z0, z1, {
			radius: 0,
			name: "Door"
		}));
		parts.push(boxSpan(frame, x, x + .08, 0, top + .1, z0 - .07, z0, {
			radius: .01,
			name: "Jamb"
		}));
		parts.push(boxSpan(frame, x, x + .08, 0, top + .1, z1, z1 + .07, {
			radius: .01,
			name: "Jamb"
		}));
		parts.push(boxSpan(frame, x, x + .08, top, top + .12, z0 - .07, z1 + .07, {
			radius: .01,
			name: "Jamb"
		}));
	};
	/** 左排楼面上一扇亮着的橱窗：发光的店里、竖框、踢脚。 */
	const windowZ = (z0, z1, x, glow) => {
		parts.push(boxSpan(materials.glow(glow), x, x + .02, .45, 2.3, z0, z1, {
			radius: 0,
			name: "ShopGlow"
		}));
		const count = Math.max(1, Math.round((z1 - z0) / .65));
		for (let index = 0; index <= count; index += 1) {
			const z = z0 + (z1 - z0) * index / count;
			parts.push(boxSpan(frame, x, x + .07, .45, 2.3, z - .03, z + .03, {
				radius: .01,
				name: "Mullion"
			}));
		}
		parts.push(boxSpan(frame, x, x + .08, 0, .45, z0 - .03, z1 + .03, {
			radius: .01,
			name: "Kick"
		}));
		parts.push(boxSpan(frame, x, x + .08, 2.3, 2.42, z0 - .03, z1 + .03, {
			radius: .01,
			name: "Head"
		}));
	};
	shutterX(-2.9, -1.7, face("B0"), 2.45);
	const cafe = face("B0b");
	parts.push(boxSpan(materials.glow("cafe"), -1.5, -.42, .4, 2.4, cafe, cafe + .02, {
		radius: 0,
		name: "ShopGlow"
	}));
	parts.push(boxSpan(frame, -1.56, -.36, 0, .4, cafe, cafe + .08, {
		radius: .01,
		name: "Kick"
	}));
	parts.push(boxSpan(frame, -1.56, -.36, 2.4, 2.55, cafe, cafe + .08, {
		radius: .01,
		name: "Head"
	}));
	[
		-1.53,
		-.96,
		-.39
	].forEach((x) => parts.push(boxSpan(frame, x - .03, x + .03, .4, 2.4, cafe, cafe + .07, {
		radius: .01,
		name: "Mullion"
	})));
	parts.push(boxSpan(dark, -1.42, -1.04, .4, .95, cafe + .02, cafe + .035, {
		radius: 0,
		name: "Booth"
	}));
	parts.push(boxSpan(dark, -.88, -.5, .4, .95, cafe + .02, cafe + .035, {
		radius: 0,
		name: "Booth"
	}));
	const l1 = face("L1");
	doorZ(-1.55, -.85, l1);
	parts.push(boxSpan(materials.toon("rust"), l1, l1 + .1, 1.1, 1.6, -.65, -.32, {
		radius: .01,
		name: "Mailbox"
	}));
	windowZ(0, 1.15, face("L2"), "pharmacy");
	const l3 = face("L3");
	parts.push(boxSpan(materials.glow("shopWarm"), l3, l3 + .02, .02, .95, 1.45, 2.75, {
		radius: 0,
		name: "ShopGlow"
	}));
	shutterZ(1.45, 2.75, l3, 2.5, .95);
	const l4 = face("L4");
	doorZ(3.05, 3.7, l4);
	windowZ(3.9, 4.4, l4, "shopGlow");
	doorZ(4.8, 5.5, face("L5"), 2.2);
	const b2 = face("B2");
	parts.push(boxSpan(dark, 5.3, 5.95, 0, 2.4, b2, b2 + .03, {
		radius: 0,
		name: "Passage"
	}));
	parts.push(boxSpan(frame, 5.22, 5.3, 0, 2.5, b2, b2 + .08, {
		radius: .01,
		name: "Jamb"
	}));
	parts.push(boxSpan(materials.glow("tube"), 5.35, 5.9, 2.55, 2.59, b2, b2 + .06, {
		radius: .01,
		name: "Tube"
	}));
	const wire = materials.toon("wire");
	BLOCKS.filter((block) => block.name.startsWith("L") && block.z1 > -1.8).forEach((block) => {
		for (let z = block.z0 + .1; z < block.z1 - .3; z += .7) parts.push(sagWire(wire, v$1(block.x1 + .05, 2.8, z), v$1(block.x1 + .05, 2.8, Math.min(block.z1 - .05, z + .7)), .06, .018));
	});
	parts.push(boxSpan(materials.toon("ac"), l1, l1 + .12, 1.6, 2.1, -.3, -.18, {
		radius: .01,
		name: "Meter"
	}));
	parts.push(boxSpan(materials.toon("ac"), -2.95, -2.6, 2.55, 2.85, face("B0"), face("B0") + .12, {
		radius: .01,
		name: "Meter"
	}));
	return group("Shopfronts", ...parts);
};
/** 伸出楼面的招牌箱：箱体、拉杆；返回字面位置（左排楼的朝 +z，后排楼的朝 +x）。 */
var buildHangingSigns = (materials) => {
	const box = materials.toon("signBox");
	const rod = materials.toon("antenna");
	const parts = [];
	const placements = [];
	HANGING_SIGNS.forEach((sign, index) => {
		const bounds = hangingSignBox(sign);
		parts.push(boxSpan(box, bounds.min.x, bounds.max.x, bounds.min.y, bounds.max.y, bounds.min.z, bounds.max.z, {
			radius: .02,
			name: `Sign${index}`
		}));
		const length = Math.abs(sign.tip - sign.wall);
		const direction = Math.sign(sign.tip - sign.wall);
		const along = (offset, y) => sign.axis === "x" ? v$1(sign.wall + direction * offset, y, sign.at) : v$1(sign.at, y, sign.wall + direction * offset);
		parts.push(tubeBetween(rod, along(0, sign.y1 + .45), along(length * .85, sign.y1 + .02), .015, {
			name: "Rod",
			castShadow: false
		}));
		parts.push(tubeBetween(rod, along(0, sign.y1 + .02), along(.06, sign.y1 + .02), .03, {
			name: "Rod",
			castShadow: false
		}));
		const width = length - .08;
		const height = sign.y1 - sign.y0 - .08;
		const mid = (sign.wall + sign.tip) / 2;
		const face = SIGN_DEPTH / 2 + .004;
		placements.push(sign.axis === "x" ? {
			position: v$1(mid, (sign.y0 + sign.y1) / 2, sign.at + face),
			rotationY: 0,
			width,
			height,
			vertical: sign.vertical,
			role: sign.role
		} : {
			position: v$1(sign.at + face, (sign.y0 + sign.y1) / 2, mid),
			rotationY: Math.PI / 2,
			width,
			height,
			vertical: sign.vertical,
			role: sign.role
		});
	});
	return {
		group: group("HangingSigns", ...parts),
		placements
	};
};
/** B1 楼顶的广告架（在歌词屏正上方）：两根立柱、斜撑、背板。 */
var buildRoofBillboard = (materials) => {
	const steel = materials.toon("antenna");
	const { x0, x1, z, y0, y1 } = ROOF_BILLBOARD;
	const roof = BLOCKS.find((block) => block.name === "B1").height + .03;
	const parts = [boxSpan(materials.toon("signBox"), x0, x1, y0, y1, z - .1, z, {
		radius: .02,
		name: "Board"
	})];
	[x0 + .25, x1 - .25].forEach((x) => {
		parts.push(boxSpan(steel, x - .04, x + .04, roof, y0 + .2, z - .14, z - .1, {
			radius: 0,
			name: "Leg"
		}));
		parts.push(tubeBetween(steel, v$1(x, roof, z - .7), v$1(x, y0 + .1, z - .12), .02, {
			name: "Brace",
			castShadow: false
		}));
	});
	parts.push(boxSpan(steel, x0, x1, y0 + .05, y0 + .1, z - .16, z - .1, {
		radius: 0,
		name: "Rail"
	}));
	const placement = {
		position: v$1((x0 + x1) / 2, (y0 + y1) / 2, z + .004),
		rotationY: 0,
		width: x1 - x0 - .06,
		height: y1 - y0 - .06,
		vertical: false,
		role: "billboard"
	};
	return {
		group: group("Billboard", ...parts),
		placement
	};
};
/** 大排档：档口、帆布篷、灯泡、镬与汤锅、折台与塑料凳。 */
var buildStall = (materials) => {
	const green = materials.toon("stallGreen");
	const steel = materials.toon("chrome");
	const { x0, x1, z0, z1, counter, back, canopy } = STALL;
	const parts = [
		boxSpan(green, x0, x1, 0, counter, z0, z1, {
			radius: .03,
			name: "Kiosk"
		}),
		boxSpan(steel, x0 - .04, x1 + .04, counter, counter + .04, z0 - .04, z1 + .08, {
			radius: .01,
			name: "Top"
		}),
		boxSpan(green, x0, x1, counter, back, z0, z0 + .06, {
			radius: .01,
			name: "Back"
		}),
		boxSpan(green, x0, x0 + .05, counter, back, z0, z1, {
			radius: .01,
			name: "Side"
		}),
		boxSpan(green, x1 - .05, x1, counter, back, z0, z1, {
			radius: .01,
			name: "Side"
		}),
		boxSpan(materials.toon("slab"), x0 + .1, x1 - .1, 1.55, 1.58, z0 + .06, z0 + .3, {
			radius: 0,
			name: "Shelf"
		})
	];
	const board = {
		x0: x0 + .2,
		x1: x1 - .2,
		y0: canopy + .12,
		y1: canopy + .52
	};
	parts.push(boxSpan(materials.toon("signBox"), board.x0, board.x1, board.y0, board.y1, z0 - .1, z0 - .02, {
		radius: .015,
		name: "Board"
	}));
	[board.x0 + .15, board.x1 - .15].forEach((x) => parts.push(boxSpan(steel, x - .02, x + .02, back, board.y0, z0 - .08, z0 - .04, {
		radius: 0,
		name: "BoardPost"
	})));
	const tarp = new Group();
	tarp.name = "Tarp";
	const stripes = 8;
	const width = x1 - x0 + .3;
	const depth = z1 - z0 + .9;
	for (let index = 0; index < stripes; index += 1) {
		const stripe = mesh(new BoxGeometry(width / stripes, .025, depth), materials.toon(index % 2 ? "tarpWhite" : "tarpRed"), { name: "Tarp" });
		stripe.position.set(-width / 2 + (index + .5) * (width / stripes), 0, depth / 2);
		tarp.add(stripe);
	}
	tarp.position.set((x0 + x1) / 2, canopy, z0 - .1);
	tarp.rotation.x = .2;
	parts.push(tarp);
	const front = z0 - .1 + depth * Math.cos(.2) - .06;
	const frontY = canopy - depth * Math.sin(.2);
	[x0 - .1, x1 + .1].forEach((x) => parts.push(cylinderAt(steel, .025, frontY, [
		x,
		0,
		front
	], {
		name: "Pole",
		segments: 6
	})));
	const bulb = v$1((x0 + x1) / 2 + .2, frontY - .35, (z1 + front) / 2);
	parts.push(cylinderAt(materials.toon("wire"), .006, .3, [
		bulb.x,
		bulb.y + .05,
		bulb.z
	], {
		name: "Cord",
		segments: 4
	}));
	const glow = mesh(new SphereGeometry(.07, 10, 8), materials.glow("stallBulb"), {
		name: "Bulb",
		castShadow: false
	});
	glow.position.copy(bulb);
	parts.push(glow);
	const wok = v$1(x0 + .5, counter + .04, (z0 + z1) / 2 + .1);
	parts.push(cylinderAt(materials.toon("darkMetal"), .2, .08, [
		wok.x,
		wok.y,
		wok.z
	], {
		name: "Burner",
		segments: 12
	}));
	const pan = mesh(new SphereGeometry(.24, 14, 6, 0, Math.PI * 2, Math.PI * .62, Math.PI * .38), materials.toon("darkMetal"), { name: "Wok" });
	pan.position.set(wok.x, wok.y + .32, wok.z);
	parts.push(pan);
	parts.push(cylinderAt(steel, .2, .36, [
		x1 - .45,
		counter + .04,
		(z0 + z1) / 2
	], {
		name: "Pot",
		segments: 14
	}));
	const table = STALL_TABLE;
	parts.push(boxAt(materials.toon("table"), [
		.85,
		.04,
		.85
	], [
		table.x,
		.7,
		table.z
	], {
		radius: .01,
		name: "Table"
	}));
	[
		[-.36, -.36],
		[.36, -.36],
		[-.36, .36],
		[.36, .36]
	].forEach(([dx, dz]) => parts.push(boxAt(steel, [
		.03,
		.7,
		.03
	], [
		table.x + dx,
		0,
		table.z + dz
	], {
		radius: 0,
		name: "TableLeg"
	})));
	[
		[-.68, .1],
		[.68, -.05],
		[.05, .7],
		[-.1, -.68]
	].forEach(([dx, dz], index) => {
		parts.push(cylinderAt(materials.toon(index % 3 === 2 ? "stoolBlue" : "plastic"), .15, .42, [
			table.x + dx,
			0,
			table.z + dz
		], {
			name: "Stool",
			segments: 10,
			radiusTop: .13
		}));
	});
	const placement = {
		position: v$1((board.x0 + board.x1) / 2, (board.y0 + board.y1) / 2, z0 - .016),
		rotationY: 0,
		width: board.x1 - board.x0 - .06,
		height: board.y1 - board.y0 - .06,
		vertical: false,
		role: "stall"
	};
	return {
		group: group("Stall", ...parts),
		placement,
		bulb,
		wok: wok.clone().setY(counter + .45)
	};
};
/** 电线杆：杆、两道横担与瓷碗、变压器、街灯（灯臂伸向巷子）。返回灯头与横担上拉线的点。 */
var buildPole = (materials) => {
	const { x, z, height, lampArm, lampY } = POLE;
	const steel = materials.toon("antenna");
	const parts = [cylinderAt(materials.toon("pole"), .12, height, [
		x,
		0,
		z
	], {
		name: "Pole",
		radiusTop: .085,
		segments: 10
	})];
	const arms = [height - .35, height - .8];
	const anchors = [];
	arms.forEach((y) => {
		parts.push(boxSpan(steel, x - .05, x + .05, y - .05, y + .05, z - .65, z + .65, {
			radius: 0,
			name: "Crossarm"
		}));
		[
			-.55,
			-.2,
			.2,
			.55
		].forEach((dz) => {
			parts.push(cylinderAt(materials.toon("ac"), .03, .09, [
				x,
				y + .05,
				z + dz
			], {
				name: "Insulator",
				segments: 6
			}));
			anchors.push(v$1(x, y + .12, z + dz));
		});
	});
	parts.push(cylinderAt(materials.toon("tank"), .24, .62, [
		x + .3,
		height - 2.2,
		z
	], {
		name: "Transformer",
		segments: 12
	}));
	parts.push(boxSpan(steel, x + .05, x + .1, height - 2, height - 1.9, z - .04, z + .04, {
		radius: 0,
		name: "Bracket"
	}));
	const head = v$1(x - .05, lampY + .12, z + lampArm);
	parts.push(tubeBetween(steel, v$1(x, lampY - .15, z + .1), v$1(head.x, head.y + .08, head.z - .2), .03, { name: "LampArm" }));
	parts.push(boxSpan(materials.toon("darkMetal"), head.x - .13, head.x + .13, head.y, head.y + .1, head.z - .26, head.z + .26, {
		radius: .03,
		name: "LampHead"
	}));
	parts.push(boxSpan(materials.glow("lampHead"), head.x - .09, head.x + .09, head.y - .02, head.y, head.z - .2, head.z + .2, {
		radius: 0,
		name: "LampLens"
	}));
	return {
		group: group("Pole", ...parts),
		lampHead: head.clone().setY(head.y - .04),
		anchors
	};
};
/** 电线：电线杆横担往楼顶拉一把，左边楼面与后排楼面之间斜着交错一堆（都在招牌那一角，不横过歌词屏）。 */
var buildCables = (materials, anchors, random) => {
	const wire = materials.toon("wire");
	const parts = [];
	const b1 = BLOCKS.find((block) => block.name === "B1");
	const b2 = BLOCKS.find((block) => block.name === "B2");
	const l1 = BLOCKS.find((block) => block.name === "L1");
	anchors.slice(0, 4).forEach((anchor, index) => {
		const to = index < 2 ? v$1(3.4 + index * .5, b1.height + .2, b1.z1 - .3 - index * .4) : v$1(b2.x0 + .4 + index * .2, b2.height + .15, b2.z1 - .2);
		parts.push(sagWire(wire, anchor, to, .15 + random() * .15, .013));
	});
	anchors.slice(4).forEach((anchor, index) => {
		const to = v$1(l1.x1, l1.height - .25 - index * .12, l1.z0 + .4 + index * .25);
		parts.push(sagWire(wire, anchor, to, .3 + random() * .2, .013));
	});
	for (let index = 0; index < 11; index += 1) {
		const z = -1.6 + random() * 4.4;
		const from = v$1(leftFaceAt(z), 3.3 + random() * 2.8, z);
		const toX = -2.9 + random() * 2.5;
		const to = v$1(toX, 3.3 + random() * 2.7, toX < -1.6 ? -1.8 : -2.05);
		parts.push(sagWire(wire, from, to, .12 + random() * .35, .011));
	}
	return group("Cables", ...parts);
};
/** 贩卖机（发光的正面）、杂物（木箱、垃圾袋、石油气罐）、全息投影机的底座。 */
var buildProps = (materials, random) => {
	const parts = [];
	const { x, z } = VENDING;
	parts.push(boxSpan(materials.toon("vendingBody"), x - .34, x + .34, 0, 1.8, z - .32, z + .28, {
		radius: .03,
		name: "Vending"
	}));
	parts.push(boxSpan(materials.glow("vending"), x - .27, x + .27, .75, 1.65, z + .28, z + .3, {
		radius: 0,
		name: "Vending/face"
	}));
	parts.push(boxSpan(materials.toon("windowDark"), x - .24, x + .24, .18, .4, z + .28, z + .31, {
		radius: .01,
		name: "Vending"
	}));
	const crate = materials.toon("crate");
	[
		[
			-3.45,
			5.75,
			0
		],
		[
			-3.45,
			5.75,
			.36
		],
		[
			-3,
			5.6,
			0
		]
	].forEach(([cx, cz, cy]) => {
		parts.push(boxAt(crate, [
			.5,
			.36,
			.42
		], [
			cx,
			cy,
			cz
		], {
			radius: .02,
			name: "Crate"
		}));
	});
	for (let index = 0; index < 4; index += 1) {
		const bag = mesh(new SphereGeometry(.22, 10, 8), materials.toon("bag"), { name: "Bag" });
		bag.scale.set(1, .75 + random() * .2, .9);
		bag.position.set(-3.05 + random() * .25, .16, -.75 + index * .24 + random() * .1);
		parts.push(bag);
	}
	[[-3.1, 4.25], [-3.1, 3.95]].forEach(([cx, cz]) => {
		parts.push(cylinderAt(materials.toon("gas"), .13, .62, [
			cx,
			LEVEL$1.ground,
			cz
		], {
			name: "Gas",
			segments: 10
		}));
	});
	parts.push(boxAt(materials.toon("holoBase"), [
		.46,
		.24,
		.46
	], [
		HOLOGRAM.x,
		0,
		HOLOGRAM.z
	], {
		radius: .04,
		name: "Projector"
	}));
	parts.push(cylinderAt(materials.glow("holoLens"), .13, .03, [
		HOLOGRAM.x,
		.24,
		HOLOGRAM.z
	], {
		name: "Projector/lens",
		segments: 14
	}));
	[[
		-2.75,
		4.75,
		"scooterA"
	], [
		-2.75,
		5.35,
		"scooterB"
	]].forEach(([sx, sz, color]) => {
		parts.push(buildScooter(materials, color, v$1(sx, LEVEL$1.ground, sz), Math.PI / 2 + (random() - .5) * .3));
	});
	const cart = materials.toon("crate");
	parts.push(boxAt(cart, [
		1,
		.06,
		.6
	], [
		3.25,
		.55,
		3.55
	], {
		radius: .01,
		name: "Cart"
	}));
	parts.push(boxAt(cart, [
		1,
		.18,
		.04
	], [
		3.25,
		.61,
		3.27
	], {
		radius: .01,
		name: "Cart"
	}));
	parts.push(boxAt(cart, [
		1,
		.18,
		.04
	], [
		3.25,
		.61,
		3.83
	], {
		radius: .01,
		name: "Cart"
	}));
	parts.push(tubeBetween(cart, v$1(2.75, .62, 3.3), v$1(2.35, .8, 3.3), .025, { name: "Cart" }));
	parts.push(tubeBetween(cart, v$1(2.75, .62, 3.8), v$1(2.35, .8, 3.8), .025, { name: "Cart" }));
	[3.27, 3.83].forEach((z) => {
		const wheel = mesh(new CylinderGeometry(.22, .22, .05, 14), materials.toon("rubber"), { name: "Cart" });
		wheel.rotation.x = Math.PI / 2;
		wheel.position.set(3.45, .24, z + (z < 3.5 ? -.05 : .05));
		parts.push(wheel);
	});
	parts.push(boxAt(cart, [
		.04,
		.32,
		.04
	], [
		2.85,
		.24,
		3.55
	], {
		radius: 0,
		name: "Cart"
	}));
	[
		[
			5.55,
			2.8,
			0
		],
		[
			5.55,
			2.8,
			.3
		],
		[
			5.15,
			2.75,
			0
		]
	].forEach(([cx, cz, cy]) => {
		parts.push(boxAt(materials.toon("crateBlue"), [
			.42,
			.3,
			.32
		], [
			cx,
			cy,
			cz
		], {
			radius: .02,
			name: "Crate"
		}));
	});
	return group("Props", ...parts);
};
/** 一架电单车（停着）：车身、踏板、座位、前挡、车头与把手、前后轮；车头朝 rotationY 方向的 +x。 */
var buildScooter = (materials, color, at, rotationY) => {
	const body = materials.toon(color);
	const dark = materials.toon("rubber");
	const parts = [
		boxSpan(body, -.42, .05, .22, .55, -.16, .16, {
			radius: .05,
			name: "Body"
		}),
		boxSpan(body, .05, .42, .18, .26, -.13, .13, {
			radius: .02,
			name: "Floor"
		}),
		boxSpan(body, .38, .48, .2, .85, -.17, .17, {
			radius: .04,
			name: "Shield"
		}),
		boxSpan(dark, -.4, .02, .55, .64, -.13, .13, {
			radius: .04,
			name: "Seat"
		}),
		boxSpan(materials.toon("chrome"), .45, .5, .85, .9, -.24, .24, {
			radius: .01,
			name: "Bar"
		})
	];
	[-.38, .5].forEach((x) => {
		const wheel = mesh(new CylinderGeometry(.16, .16, .08, 14), dark, { name: "Wheel" });
		wheel.rotation.x = Math.PI / 2;
		wheel.position.set(x, .16, 0);
		parts.push(wheel);
	});
	const scooter = group("Scooter", ...parts);
	scooter.position.copy(at);
	scooter.rotation.y = rotationY;
	return scooter;
};
/** 巷子里除了楼以外的固定几何。 */
var buildKowloonStreet = (materials, seed) => {
	const random = createVisualizerRng(`kowloon:street:${seed}`);
	const ground = buildGround(materials);
	const hanging = buildHangingSigns(materials);
	const billboard = buildRoofBillboard(materials);
	const stall = buildStall(materials);
	const pole = buildPole(materials);
	const cables = buildCables(materials, pole.anchors, random);
	const shopfronts = buildShopfronts(materials);
	const props = buildProps(materials, random);
	const footing = [...shopfronts.children, ...props.children].filter((part) => !(part instanceof Mesh && part.geometry instanceof TubeGeometry)).map((part) => new Box3().setFromObject(part));
	return {
		group: group("Street", ground.base, shopfronts, hanging.group, billboard.group, stall.group, pole.group, cables, props),
		surface: ground.surface,
		signs: [
			...hanging.placements,
			billboard.placement,
			stall.placement
		],
		lampHead: pole.lampHead,
		stallBulb: stall.bulb,
		wok: stall.wok,
		manhole: ground.manhole,
		signBoxes: HANGING_SIGNS.map((sign) => hangingSignBox(sign, .08)),
		footing
	};
};
/** 默认构图要框进去的点：底座顶面四角与两侧厚度、各栋楼顶的外角、广告架顶、电线杆顶。 */
var kowloonFramingPoints = () => {
	const h = MACHI_BASE.half;
	const points = [];
	[-h, h].forEach((x) => [-h, h].forEach((z) => {
		points.push(v$1(x, 0, z));
		if (z < 0 || x < 0) points.push(v$1(x, -MACHI_BASE.depth, z));
	}));
	BLOCKS.forEach((block) => {
		points.push(v$1(block.x0, block.height + .3, block.z0), v$1(block.x1, block.height + .3, block.z0), v$1(block.x0, block.height + .3, block.z1));
	});
	points.push(v$1(ROOF_BILLBOARD.x0, ROOF_BILLBOARD.y1 + .1, ROOF_BILLBOARD.z), v$1(ROOF_BILLBOARD.x1, ROOF_BILLBOARD.y1 + .1, ROOF_BILLBOARD.z));
	points.push(v$1(POLE.x, POLE.height + .1, POLE.z));
	return points;
};
//#endregion
//#region src/components/visualizer/machi/scenes/kowloon/kowloonScene.ts
var KOWLOON_ART = {
	wallA: "#6b6660",
	wallB: "#7a6e62",
	wallC: "#5d666e",
	wallD: "#857a6b",
	wallE: "#6e6a73",
	slab: "#4c4a47",
	stain: "#3f3a36",
	windowFrame: "#383c43",
	windowDark: "#1c222b",
	cage: "#5a6068",
	rust: "#7a4a33",
	ac: "#c6c4bb",
	acGrille: "#55595e",
	pipe: "#666a70",
	bamboo: "#b9a06a",
	plant: "#4f8a46",
	roofTar: "#3a393b",
	tank: "#557282",
	antenna: "#2b2f35",
	shutter: "#8d9095",
	shutterDark: "#62656a",
	drain: "#1d2026",
	barFrame: "#25222a",
	barFloor: "#2a2426",
	barWall: "#2d2533",
	counter: "#3b2620",
	counterTop: "#6b4a3a",
	chrome: "#aab1b9",
	stool: "#c2384a",
	jukebox: "#8a2f3c",
	signBox: "#1d1a22",
	screenFrame: "#26282d",
	stallGreen: "#2e6a55",
	tarpRed: "#c8423a",
	tarpWhite: "#efe9df",
	table: "#d9d3c5",
	plastic: "#d23a3a",
	stoolBlue: "#2f6fc0",
	crate: "#8a6a45",
	crateBlue: "#2f6fb0",
	scooterA: "#c43c3c",
	scooterB: "#e3dfd2",
	bag: "#22282a",
	gas: "#c9452f",
	holoBase: "#2b2f36",
	neonPink: "#ff4fb0",
	neonCyan: "#3fe8ff",
	neonAmber: "#ffb547",
	shopGlow: "#d6ecff",
	cafeLight: "#ffd2a0",
	cityGlow: "#5a4688",
	pharmacy: "#c9ffe0",
	tube: "#c8f4ff",
	lampCool: "#e2f2ff"
};
var resolveKowloonArt = (_theme, _seed, base) => ({
	...KOWLOON_ART,
	barBack: vivid(base.brand[0], .7, .55, .66),
	barLight: mixHexColors("#ff9fd0", base.interiorLight, .45),
	holo: mixHexColors("#62f2ff", base.led, .3)
});
var KOWLOON_GLOWS = {
	barBacklight: {
		key: "barBack",
		level: 1.2
	},
	barStrip: {
		key: "neonCyan",
		level: 1.6
	},
	barWindow: {
		key: "barLight",
		level: .9
	},
	pendant: {
		key: "interiorLight",
		level: 2
	},
	jukebox: {
		key: "neonAmber",
		level: 1.5
	},
	shopGlow: {
		key: "shopGlow",
		level: .72
	},
	cafe: {
		key: "cafeLight",
		level: .8
	},
	stripPink: {
		key: "neonPink",
		level: 1.3
	},
	stripCyan: {
		key: "neonCyan",
		level: 1.3
	},
	pharmacy: {
		key: "pharmacy",
		level: .72
	},
	shopWarm: {
		key: "interiorLight",
		level: .9
	},
	tube: {
		key: "tube",
		level: 1.5
	},
	stallBulb: {
		key: "interiorLight",
		level: 2.6
	},
	lampHead: {
		key: "lampCool",
		level: 3
	},
	vending: {
		key: "vendingLight",
		level: .75
	},
	holoLens: {
		key: "holo",
		level: 2.2
	}
};
var blockOf = (name) => BLOCKS.find((block) => block.name === name);
/** 屋顶（雨停在上面、下面不积雪）：最多 4 块，几栋楼并成一块，高度取那几栋里最矮的。 */
var kowloonRoofs = () => {
	const span = (names) => {
		const blocks = names.map(blockOf);
		return {
			x0: Math.min(...blocks.map((block) => block.x0)),
			z0: Math.min(...blocks.map((block) => block.z0)),
			x1: Math.min(...blocks.map((block) => block.x1)),
			z1: Math.max(...blocks.map((block) => block.z1)),
			y: Math.min(...blocks.map((block) => block.height))
		};
	};
	return [
		span([
			"L0",
			"L1",
			"L2"
		]),
		span([
			"L3",
			"L4",
			"L5"
		]),
		{
			...span(["B0", "B0b"]),
			x0: -3,
			x1: -.3,
			z1: -2.05
		},
		span(["B1"])
	];
};
/** 夜里程度：白天程度 0.65 以上是 0，0.2 以下是 1。 */
var smoothNight = (daylight) => {
	const t = Math.min(1, Math.max(0, (.65 - daylight) / .45));
	return t * t * (3 - 2 * t);
};
var KowloonScene = class {
	constructor(context) {
		this.context = context;
		this.root = new Group();
		this.reflectionPlaneY = LEVEL$1.ground;
		this.focusPoint = new Vector3(SCREEN.x, SCREEN.y, SCREEN.z);
		this.rebuildsForSeed = true;
		this.world = new Group();
		const { materials, blend, geometryCache } = context;
		const seed = context.song.seed;
		const random = createVisualizerRng(`kowloon:${seed}`);
		materials.defineGlows(KOWLOON_GLOWS);
		this.root.name = "Kowloon";
		const { street, blocks, bar } = withGeometryCache(geometryCache, () => {
			const street = buildKowloonStreet(materials, seed);
			return {
				street,
				blocks: buildKowloonBlocks(materials, seed, kowloonWindowAvoid(), [...street.signBoxes, kowloonScreenFront()], street.footing),
				bar: buildKowloonBar(materials, seed)
			};
		});
		this.windows = blocks.litWindows;
		this.world.name = "Kowloon/world";
		this.world.add(street.group, blocks.group, bar.group);
		this.world.traverse((object) => {
			if (!(object instanceof Mesh) || Array.isArray(object.material)) return;
			const isGlow = object.material.name.startsWith("machi:glow");
			const isOccluder = object.name === "Body" || object.name.startsWith("Sign");
			if (isGlow || isOccluder) object.layers.enable(1);
		});
		this.surfaces = {
			road: [],
			lot: [street.surface]
		};
		this.puddles = {
			offset: [random() * 80 - 40, random() * 80 - 40],
			amount: .5 + random() * .25
		};
		bakeStatic(this.world);
		this.signs = new KowloonSigns(materials, blend, {
			screen: {
				position: new Vector3(SCREEN.x, SCREEN.y, SCREEN.z),
				rotationY: 0,
				width: SCREEN.width,
				height: SCREEN.height
			},
			ticker: {
				position: new Vector3(TICKER.x, TICKER.y, TICKER.z),
				rotationY: 0,
				width: TICKER.width,
				height: TICKER.height
			},
			barSign: {
				position: new Vector3(BAR_SIGN.x, BAR_SIGN.y, BAR_SIGN.z),
				rotationY: 0,
				width: BAR_SIGN.width,
				height: BAR_SIGN.height
			},
			boards: street.signs,
			hologram: {
				base: new Vector3(HOLOGRAM.x, .27, HOLOGRAM.z),
				panel: {
					position: new Vector3(HOLOGRAM.x, HOLOGRAM.y, HOLOGRAM.z),
					rotationY: HOLOGRAM.rotationY,
					width: HOLOGRAM.width,
					height: HOLOGRAM.height
				}
			}
		}, seed);
		this.signs.group.traverse((object) => {
			if (object instanceof Mesh) object.layers.enable(1);
		});
		this.lights = new KowloonLights(blend, materials, street.lampHead, street.stallBulb);
		this.steam = new MachiSteam(materials, blend, [{
			position: street.wok,
			puffs: 5,
			period: 2.6,
			size: .45
		}, {
			position: street.manhole.clone().setY(LEVEL$1.ground + .02),
			puffs: 6,
			period: 4.4,
			size: .85
		}]);
		this.lightCones = new MachiLightCones(materials, blend, [{
			apex: street.lampHead,
			target: new Vector3(street.lampHead.x - .25, LEVEL$1.ground, street.lampHead.z + .1),
			radius: 1.3,
			gain: 1
		}], "lampCool");
		this.root.add(this.world, this.signs.group, this.lights.group, this.steam.mesh, this.lightCones.mesh);
		const drips = [...blocks.drips];
		for (let x = STALL.x0; x <= STALL.x1 + .1; x += .45) drips.push({
			x: x + (random() - .5) * .1,
			z: STALL.z1 + .62,
			from: 1.95,
			to: LEVEL$1.ground,
			period: 1 + random() * 1.4,
			phase: random()
		});
		for (let x = BAR_SIGN.x - BAR_SIGN.width / 2; x < BAR_SIGN.x + BAR_SIGN.width / 2; x += .6) drips.push({
			x: x + random() * .2,
			z: BAR.front + .12,
			from: BAR_SIGN.y - BAR_SIGN.height / 2 - .08,
			to: LEVEL$1.ground,
			period: 1.3 + random() * 1.8,
			phase: random()
		});
		this.weather = {
			half: MACHI_BASE.half,
			groundY: LEVEL$1.ground,
			roofs: kowloonRoofs(),
			drips,
			glints: [
				{
					position: new Vector3(-2, 3, 1),
					radius: 2
				},
				{
					position: new Vector3(SCREEN.x, 1.9, BAR.front + 1),
					radius: 2
				},
				{
					position: new Vector3(street.lampHead.x - .25, 2.6, street.lampHead.z + .1),
					radius: 1.6
				}
			],
			windYaw: (random() - .5) * 1.2,
			windSlant: .06 + random() * .12
		};
		this.framing = {
			points: kowloonFramingPoints(),
			view: { ...KOWLOON_VIEW }
		};
		this.glowA = new Vector4(-2, 0, 1, 3.4);
		this.glowB = new Vector4(SCREEN.x, 0, BAR.front + .8, 3);
		this.syncColors();
		context.invalidateShadows();
	}
	setContent(content) {
		this.signs.setContent(content);
	}
	/** 换歌（seed 不变）：只重画招牌；seed 变了运行时会重建整个场景（rebuildsForSeed）。 */
	swapSong(_song, content) {
		this.setContent(content);
	}
	direct(frame) {
		const { songTime, ambientTime, chorus, staticMode, environment, look } = frame;
		if (frame.targetChanged) this.signs.showBoard(frame.target, frame.lines, frame.immediate, frame.showText);
		else if (frame.preheat) this.signs.preheat(frame.preheat, frame.lines, frame.showText);
		const daylight = environment.daylight;
		const night = 1 - daylight;
		const lampFlicker = staticMode ? 1 : resolveMachiFlicker(ambientTime + 4.2, `${frame.seed}:lamp`, .45);
		const tubeFlicker = staticMode ? 1 : resolveMachiFlicker(ambientTime + .6, `${frame.seed}:tube`, 2.2);
		const lamp = look.streetLamps * (.75 + .25 * lampFlicker);
		const { beat } = frame;
		const artificial = look.artificial * beat.warm;
		const neon = (.25 + .75 * night) * (.85 + .15 * frame.flicker);
		this.lights.setLevels({
			bar: artificial * (1 + .1 * chorus),
			screen: (1 - .8 * daylight) * (1 + .2 * chorus),
			neon: neon * beat.neon,
			holo: 1 - .85 * daylight,
			stall: .3 + .7 * look.streetLamps,
			lamp,
			pools: (1 - .85 * daylight) * (1 + beat.thump)
		});
		const materials = this.context.materials;
		materials.setGlowLevel("barBacklight", artificial * (1 + .15 * chorus));
		materials.setGlowLevel("barStrip", artificial);
		materials.setGlowLevel("barWindow", artificial);
		materials.setGlowLevel("pendant", artificial);
		materials.setGlowLevel("jukebox", artificial * (.65 + .6 * frame.audio));
		materials.setGlowLevel("shopGlow", artificial);
		materials.setGlowLevel("cafe", artificial);
		materials.setGlowLevel("stripPink", neon * machiNeonGroup(beat, 1));
		materials.setGlowLevel("stripCyan", neon * machiNeonGroup(beat, 2));
		materials.setGlowLevel("pharmacy", artificial);
		materials.setGlowLevel("shopWarm", artificial);
		materials.setGlowLevel("tube", artificial * tubeFlicker * tubeFlicker);
		materials.setGlowLevel("stallBulb", .4 + .6 * look.streetLamps);
		materials.setGlowLevel("lampHead", .15 + .85 * look.streetLamps);
		materials.setGlowLevel("vending", artificial);
		materials.setGlowLevel("holoLens", .4 + .6 * night);
		this.windows.material.color.setScalar((.28 + .6 * smoothNight(daylight)) * beat.warm);
		this.signs.update({
			songTime,
			ambientTime,
			delta: frame.delta,
			staticMode,
			chorus,
			audio: frame.audio,
			flicker: frame.flicker,
			artificial: look.artificial,
			daylight,
			beat
		});
		this.steam.update(ambientTime, frame.atmosphere.wind);
		this.lightCones.update(ambientTime, lamp * (1 - .6 * daylight));
		const atmosphere = frame.atmosphere;
		const glow = 1 - .85 * daylight;
		atmosphere.glowA.copy(this.glowA);
		atmosphere.glowB.copy(this.glowB);
		atmosphere.glowColorA.copy(this.context.blend.get("neonPink")).multiplyScalar(.42 * neon * beat.neon * glow);
		atmosphere.glowColorB.copy(this.context.blend.get("barLight")).multiplyScalar(.36 * artificial * glow);
	}
	syncColors() {
		this.context.materials.syncColors();
		this.lights.sync();
		this.steam.syncColors();
		this.lightCones.syncColors();
	}
	get busy() {
		return this.signs.busy;
	}
	dispose() {
		const geometries = new Set(this.context.geometryCache.values());
		this.world.traverse((object) => {
			if (object instanceof Mesh || object instanceof LineSegments || object instanceof Points) geometries.add(object.geometry);
		});
		geometries.forEach((geometry) => geometry.dispose());
		this.signs.dispose();
		this.lights.dispose();
		this.steam.dispose();
		this.lightCones.dispose();
		this.context.materials.dispose();
		this.root.removeFromParent();
	}
};
var KOWLOON_SCENE = {
	resolveArt: resolveKowloonArt,
	create: (context) => new KowloonScene(context)
};
//#endregion
//#region src/components/visualizer/machi/scenes/station/layout.ts
var DEG$1 = Math.PI / 180;
/** 各层地面的高度：路面与停车场同高，加油区是抬高一点的混凝土。 */
var LEVEL = {
	road: 0,
	lot: .02,
	apron: .1
};
/**
* 前面一条路（沿 x），一直通到底座边上；停车场在路后面，中间一道路缘、两处出入口。路宽按开过的车定：两条车道各宽约 1.6m
* （车宽 1.46m），外侧车道的车身离底座边缘还有一点，不会被底座的裁切面切掉一边。
*/
var ROAD = {
	z0: 2.35,
	z1: 6,
	curb: .16,
	/** 两条车道的中线（靠左行驶）：近的一条往 +x，远的一条往 -x。各在两条边线与中线之间居中。 */
	lanes: [3.36, 4.99],
	/** 路缘在这两段断开，是出入口。 */
	gaps: [[-1.2, .8], [1.8, 3.6]]
};
/** 加油站罩棚：后排右边，四根柱子，前沿与右沿挂品牌条。 */
var CANOPY = {
	x0: 1.4,
	x1: 5.9,
	z0: -5.6,
	z1: -1.4,
	/** 罩棚底面与顶面。 */
	under: 3.85,
	top: 4.3,
	columns: [
		[2.05, -2.1],
		[5.25, -2.1],
		[2.05, -4.9],
		[5.25, -4.9]
	]
};
/** 加油岛：两座，沿 x，各两台加油机。 */
var ISLANDS = {
	x0: 2.45,
	x1: 4.85,
	z: [-4.35, -2.75],
	width: .5,
	height: .16,
	pumps: [3.05, 4.25]
};
/** 抬高的加油区（混凝土）：罩棚下和罩棚前的一片。 */
var APRON = {
	x0: 1.2,
	x1: 6,
	z0: -6,
	z1: .4
};
/** 货车（アドトラック）：后排左边，沿 x 停着，货厢侧面朝 +z 是一块 LED 屏；车头朝 +x。 */
var TRUCK = {
	rear: -5.85,
	front: 1.1,
	z0: -5.7,
	z1: -3.6,
	deck: 1,
	boxTop: 3.4,
	/** 货厢到这里为止，往前是车头。 */
	boxFront: -.7,
	cabBack: -.55,
	cabTop: 2.75
};
/** 货厢侧面的屏幕（屏幕面的中心与尺寸）。 */
var TRUCK_SCREEN = {
	x: (TRUCK.rear + TRUCK.boxFront) / 2,
	y: (TRUCK.deck + .22 + TRUCK.boxTop - .16) / 2,
	z: TRUCK.z1 + .03,
	width: TRUCK.boxFront - TRUCK.rear - .36,
	height: TRUCK.boxTop - .16 - (TRUCK.deck + .22)
};
/** 前排的停车位：车头朝 +z（朝路），车身沿 z。 */
var STALLS = {
	x: [
		-4.75,
		-2.85,
		-.95
	],
	z: -.3,
	width: 1.9,
	depth: 3.6
};
/** 车的尺寸（沿车长、车宽、高）。 */
var CAR = {
	length: 3.2,
	width: 1.42,
	height: 1.38
};
/**
* 加油区里停着的一辆（沿 x，车头朝 +x），与罩棚前面、加油区外的空地上一辆轻卡（沿 x，让开右边的价格立柱）。
* 罩棚前排两根柱子之间只有 2.7m，停不下一辆车（车长 3.2m）：这辆车停在柱子那一排前面，罩棚前沿底下。
*/
var PUMP_CAR = {
	x: 3.65,
	z: -.95
};
var KEI_TRUCK = {
	x: 3.1,
	z: 1.1
};
/** 加油区的小道具（底面中心）：充气机与两格垃圾箱在左前柱外侧，轮胎堆在右边加油岛的尽头，都让开上面那辆车。 */
var APRON_PROPS = {
	airPump: {
		x: 1.6,
		z: -.75,
		width: .36,
		depth: .3
	},
	bins: {
		x: 1.6,
		z: [-1.2, -1.57],
		size: .34
	},
	tires: {
		x: 5.6,
		z: -2.9,
		radius: .37
	}
};
/** 路缘后面一排：价格立柱、汽车旅馆的高立牌、场地灯。 */
var PYLON = {
	x: 5.35,
	z: 1.75,
	height: 4.1,
	width: 1
};
var MOTEL_SIGN = {
	x: -5.25,
	z: 1.85,
	height: 6.4
};
var LOT_LAMP = {
	x: .9,
	z: 1.85,
	height: 5,
	arm: 1.2
};
/** 默认视角：从正前偏右 25° 斜俯视（方位角按 three 的球坐标，从 +z 转向 +x）。 */
var STATION_VIEW = {
	azimuth: 25 * DEG$1,
	elevation: 30 * DEG$1,
	zoom: 1.48
};
//#endregion
//#region src/components/visualizer/machi/scenes/station/stationLights.ts
var StationLights = class {
	constructor(blend, materials, lampHead, neonAt) {
		this.blend = blend;
		this.group = new Group();
		this.pools = [];
		this.textures = [];
		this.levels = {
			canopy: 1,
			lamp: 1,
			neon: 1,
			screen: 1,
			pools: 1
		};
		this.group.name = "StationLights";
		const point = (intensity, distance, position, name) => {
			const light = new PointLight(16777215, intensity, distance, 2);
			light.position.copy(position);
			light.name = name;
			return light;
		};
		this.canopy = [CANOPY.x0 + 1.3, CANOPY.x1 - 1.3].map((x, index) => {
			const light = new SpotLight(16777215, 16, 9, 1.15, .7, 2);
			light.name = `Lights/canopy${index}`;
			light.position.set(x, CANOPY.under - .06, (CANOPY.z0 + CANOPY.z1) / 2);
			light.target.position.set(x, 0, (CANOPY.z0 + CANOPY.z1) / 2 + .4);
			return light;
		});
		this.lamp = new SpotLight(16777215, 24, 9, .9, .6, 2);
		this.lamp.name = "Lights/lotLamp";
		this.lamp.position.copy(lampHead);
		this.lamp.target.position.set(lampHead.x - .4, 0, lampHead.z - .6);
		this.neon = point(3, 5, neonAt, "Lights/motel");
		this.screen = point(2.4, 5.5, new Vector3(TRUCK_SCREEN.x, TRUCK_SCREEN.y - .4, TRUCK_SCREEN.z + 1.4), "Lights/screen");
		const strip = createSoftEllipseTexture();
		this.textures.push(strip);
		const pool = (key, level, source, size, at) => {
			const material = materials.track(new MeshBasicMaterial({
				color: 16777215,
				map: strip,
				transparent: true,
				blending: 2,
				depthWrite: false
			}));
			const geometry = new PlaneGeometry(size[0], size[1]).rotateX(-Math.PI / 2);
			const result = new Mesh(geometry, material);
			result.position.set(at[0], at[1] + .016, at[2]);
			result.renderOrder = 1;
			result.name = `Pool/${source}`;
			this.pools.push({
				mesh: result,
				material,
				key,
				level,
				source
			});
			return result;
		};
		const pools = [
			pool("canopyLight", .34, "canopy", [CANOPY.x1 - CANOPY.x0 + 1.2, CANOPY.z1 - CANOPY.z0 + 1.4], [
				(CANOPY.x0 + CANOPY.x1) / 2,
				LEVEL.apron,
				(CANOPY.z0 + CANOPY.z1) / 2
			]),
			pool("streetLight", .5, "lamp", [3.4, 3.4], [
				lampHead.x - .4,
				LEVEL.road,
				lampHead.z - .6
			]),
			pool("boardLit", .16, "screen", [5.2, 2.6], [
				TRUCK_SCREEN.x,
				LEVEL.road,
				TRUCK_SCREEN.z + 1.5
			])
		];
		this.group.add(...this.canopy, ...this.canopy.map((light) => light.target), this.lamp, this.lamp.target, this.neon, this.screen, ...pools);
		this.sync();
	}
	setLevels(levels) {
		const previous = this.levels;
		if (previous.canopy === levels.canopy && previous.lamp === levels.lamp && previous.neon === levels.neon && previous.screen === levels.screen && previous.pools === levels.pools) return;
		this.levels = levels;
		this.sync();
	}
	sync() {
		const levels = this.levels;
		this.canopy.forEach((light) => {
			light.color.copy(this.blend.get("canopyLight"));
			light.intensity = 16 * levels.canopy;
		});
		this.lamp.color.copy(this.blend.get("streetLight"));
		this.lamp.intensity = 24 * levels.lamp;
		this.neon.color.copy(this.blend.get("neon"));
		this.neon.intensity = 3 * levels.neon;
		this.screen.color.copy(this.blend.get("boardLit"));
		this.screen.intensity = 2.4 * levels.screen;
		this.pools.forEach(({ material, key, level, source }) => {
			material.color.copy(this.blend.get(key)).multiplyScalar(level * levels[source] * levels.pools);
		});
	}
	dispose() {
		this.pools.forEach((pool) => pool.mesh.geometry.dispose());
		this.textures.forEach((texture) => texture.dispose());
	}
};
//#endregion
//#region src/components/visualizer/machi/scenes/station/stationSeed.ts
var STALL_PATTERNS = [
	[
		"taxi",
		"sedan",
		"taxi"
	],
	[
		"sedan",
		"taxi",
		"taxi"
	],
	[
		"taxi",
		"taxi",
		"sedan"
	],
	[
		"taxi",
		"empty",
		"taxi"
	],
	[
		"sedan",
		"taxi",
		"empty"
	],
	[
		"empty",
		"taxi",
		"sedan"
	]
];
var resolveStationVariation = (seed, colorCount, liveryCount) => {
	const random = createVisualizerRng(`station:${seed}`);
	const pick = (min, max) => min + (max - min) * random();
	const stalls = STALL_PATTERNS[Math.floor(random() * STALL_PATTERNS.length)];
	const occupied = stalls.map((kind, index) => kind === "sedan" ? index : -1).filter((index) => index >= 0);
	return {
		stalls,
		carColors: stalls.map(() => Math.floor(random() * colorCount)),
		pumpColor: Math.floor(random() * colorCount),
		keiColor: Math.floor(random() * colorCount),
		taxiLivery: Math.floor(random() * liveryCount),
		pumpCar: random() < .7,
		keiTruck: random() < .6,
		hazardStall: occupied.length && random() < .75 ? occupied[Math.floor(random() * occupied.length)] : -1,
		windYaw: pick(-.6, .6),
		windSlant: pick(.06, .2),
		puddleOffset: [pick(-40, 40), pick(-40, 40)],
		puddleAmount: pick(.45, .75)
	};
};
//#endregion
//#region src/components/visualizer/machi/scenes/station/stationSignPaint.ts
/** 罩棚前沿的店招：左边圆形 logo，中间站名，右边 SELF 小牌。 */
var paintStationCanopy = (canvas, paint) => {
	const context = context2d(canvas);
	const { width, height } = canvas;
	context.fillStyle = paint.base;
	context.fillRect(0, 0, width, height);
	const badge = height * .86;
	const badgeX = height * .2;
	const badgeY = (height - badge) / 2;
	context.fillStyle = paint.brand[0];
	context.beginPath();
	context.arc(badgeX + badge / 2, badgeY + badge / 2, badge / 2, 0, Math.PI * 2);
	context.fill();
	drawIcon(context, paint.icon, paint.fallbacks, badgeX + badge * .2, badgeY + badge * .2, badge * .6, "#ffffff", 2.4);
	const tagWidth = height * 1.7;
	const textLeft = badgeX + badge + height * .3;
	const textRight = width - tagWidth - height * .3;
	context.textBaseline = "middle";
	context.textAlign = "left";
	context.fillStyle = paint.text;
	fitFont(context, paint.font, paint.name, textRight - textLeft, height * .62);
	context.fillText(paint.name, textLeft, height * .53);
	context.fillStyle = paint.brand[2];
	context.beginPath();
	context.roundRect(width - tagWidth - height * .12, height * .16, tagWidth, height * .68, height * .12);
	context.fill();
	context.fillStyle = "#ffffff";
	context.textAlign = "center";
	fitFont(context, {
		...paint.font,
		weight: 800
	}, "SELF", tagWidth * .8, height * .46);
	context.fillText("SELF", width - tagWidth / 2 - height * .12, height * .53);
};
/** 七段数码管的段（a 上、b 右上、c 右下、d 下、e 左下、f 左上、g 中）。 */
var SEGMENTS = {
	0: "abcdef",
	1: "bc",
	2: "abdeg",
	3: "abcdg",
	4: "bcfg",
	5: "acdfg",
	6: "acdefg",
	7: "abc",
	8: "abcdefg",
	9: "abcdfg",
	"-": "g",
	" ": ""
};
/** 一个七段数字：亮的段用 on 色，暗的段用 off 色（像没点亮的灯管）。 */
var drawSevenSegment = (context, char, x, y, w, h, on, off) => {
	const lit = SEGMENTS[char] ?? "";
	const t = w * .18;
	const half = h / 2;
	const segment = (name, sx, sy, horizontal, length) => {
		context.fillStyle = lit.includes(name) ? on : off;
		context.beginPath();
		if (horizontal) {
			context.moveTo(sx + t * .5, sy);
			context.lineTo(sx + t, sy - t * .5);
			context.lineTo(sx + length - t, sy - t * .5);
			context.lineTo(sx + length - t * .5, sy);
			context.lineTo(sx + length - t, sy + t * .5);
			context.lineTo(sx + t, sy + t * .5);
		} else {
			context.moveTo(sx, sy + t * .5);
			context.lineTo(sx + t * .5, sy + t);
			context.lineTo(sx + t * .5, sy + length - t);
			context.lineTo(sx, sy + length - t * .5);
			context.lineTo(sx - t * .5, sy + length - t);
			context.lineTo(sx - t * .5, sy + t);
		}
		context.closePath();
		context.fill();
	};
	segment("a", x, y + t * .5, true, w);
	segment("g", x, y + half, true, w);
	segment("d", x, y + h - t * .5, true, w);
	segment("f", x + t * .5, y, false, half);
	segment("e", x + t * .5, y + half, false, half);
	segment("b", x + w - t * .5, y, false, half);
	segment("c", x + w - t * .5, y + half, false, half);
};
/** 价格立柱：上面品牌色块里一个大图标与 SELF，下面三行：左边白字标签，右边七段数字。 */
var paintStationPylon = (canvas, paint) => {
	const context = context2d(canvas);
	const { width, height } = canvas;
	context.fillStyle = "#f4f2ec";
	context.fillRect(0, 0, width, height);
	const head = height * .34;
	context.fillStyle = paint.brand[0];
	context.fillRect(0, 0, width, head);
	context.fillStyle = paint.brand[2];
	context.fillRect(0, head - height * .025, width, height * .025);
	const icon = head * .62;
	drawIcon(context, paint.icon, paint.fallbacks, (width - icon) / 2, head * .08, icon, "#ffffff", 2.3);
	context.fillStyle = "#ffffff";
	context.textAlign = "center";
	context.textBaseline = "middle";
	fitFont(context, {
		...paint.font,
		weight: 800
	}, "SELF", width * .8, head * .2);
	context.fillText("SELF", width / 2, head * .84);
	const rowTop = head + height * .03;
	const rowHeight = (height - rowTop - height * .03) / paint.rows.length;
	const span = (value) => value.split("").reduce((sum, char, index) => sum + (char === ":" ? .26 : .52) + (index > 0 && char !== ":" && value[index - 1] !== ":" ? .1664 : 0), 0);
	const widest = Math.max(...paint.rows.map((row) => span(row.value)), 1);
	const panelTop = rowHeight * .06;
	const panelHeight = rowHeight * .88;
	const labelBand = panelHeight * .28;
	const digitArea = panelHeight - labelBand - panelHeight * .06;
	const digitH = Math.min(digitArea * .88, width * .8 / widest);
	paint.rows.forEach((row, index) => {
		const y = rowTop + index * rowHeight;
		context.fillStyle = "#16191f";
		context.fillRect(width * .05, y + panelTop, width * .9, panelHeight);
		context.fillStyle = "#e8eaee";
		context.textAlign = "left";
		fitFont(context, paint.font, row.label, width * .78, labelBand * .62);
		context.fillText(row.label, width * .1, y + panelTop + labelBand * .58);
		const chars = row.value.split("");
		const digitW = digitH * .52;
		const gap = digitW * .32;
		const colonW = digitW * .5;
		let x = width * .9 - span(row.value) * digitH;
		const dy = y + panelTop + labelBand + (digitArea - digitH) / 2;
		chars.forEach((char, charIndex) => {
			if (charIndex > 0 && char !== ":" && chars[charIndex - 1] !== ":") x += gap;
			if (char === ":") {
				context.fillStyle = paint.digit;
				const r = digitW * .09;
				context.beginPath();
				context.arc(x + colonW * .5, dy + digitH * .32, r, 0, Math.PI * 2);
				context.arc(x + colonW * .5, dy + digitH * .72, r, 0, Math.PI * 2);
				context.fill();
				x += colonW;
				return;
			}
			drawSevenSegment(context, char, x, dy, digitW, digitH, paint.digit, "rgba(255,255,255,0.05)");
			x += digitW;
		});
	});
};
/** 立牌顶上的竖灯箱：「MOTEL」五个字母竖排，霓虹色。 */
var paintMotelTall = (canvas, font, neon) => {
	const context = context2d(canvas);
	const { width, height } = canvas;
	context.fillStyle = "#10161c";
	context.fillRect(0, 0, width, height);
	context.textAlign = "center";
	context.textBaseline = "middle";
	const letters = "MOTEL".split("");
	const step = height / (letters.length + .2);
	context.font = fontSpec({
		...font,
		weight: 800
	}, Math.min(width * .72, step * .86));
	letters.forEach((letter, index) => strokeNeonText(context, letter, width / 2, step * (index + .6), neon, width * .08));
};
/** 名字横牌：曲名（放不下就缩字），霓虹描边。 */
var paintMotelName = (canvas, font, title, neon) => {
	const context = context2d(canvas);
	const { width, height } = canvas;
	context.fillStyle = "#10161c";
	context.fillRect(0, 0, width, height);
	context.textAlign = "center";
	context.textBaseline = "middle";
	fitFont(context, font, title, width * .86, height * .62);
	strokeNeonText(context, title, width / 2, height * .54, neon, height * .1);
};
/** VACANCY 小灯箱：noLit 时前面的「NO」也亮（客满）。 */
var paintMotelVacancy = (canvas, font, noLit) => {
	const context = context2d(canvas);
	const { width, height } = canvas;
	context.fillStyle = "#10161c";
	context.fillRect(0, 0, width, height);
	context.textBaseline = "middle";
	context.font = fontSpec({
		...font,
		weight: 800
	}, height * .62);
	context.textAlign = "left";
	if (noLit) strokeNeonText(context, "NO", width * .05, height * .55, "#ff3b4a", height * .12);
	else {
		context.fillStyle = "#3a2328";
		context.fillText("NO", width * .05, height * .55);
	}
	context.textAlign = "right";
	strokeNeonText(context, "VACANCY", width * .95, height * .55, "#58f0a0", height * .12);
};
//#endregion
//#region src/components/visualizer/machi/scenes/station/stationSigns.ts
var BULB_VERTEX = `
attribute float aIndex;
uniform float uTime;
uniform float uCount;
varying float vOn;
void main() {
    // 走马灯：每四个灯泡一组，亮的那一位沿着箭头往前走。
    float phase = fract((aIndex - uTime * 6.0) / 4.0);
    vOn = step(0.5, phase);
    gl_Position = projectionMatrix * viewMatrix * modelMatrix * instanceMatrix * vec4(position, 1.0);
}
`;
var BULB_FRAGMENT = `
uniform vec3 uColor;
uniform float uLevel;
varying float vOn;
void main() {
    gl_FragColor = vec4(uColor * mix(0.18, 1.9, vOn) * uLevel, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
}
`;
var canvasTexture = (canvas, anisotropy = 4) => {
	const texture = new CanvasTexture(canvas);
	texture.colorSpace = SRGBColorSpace;
	texture.anisotropy = anisotropy;
	return texture;
};
var placedPlane = (material, placement, name) => {
	const result = new Mesh(new PlaneGeometry(placement.width, placement.height), material);
	result.name = name;
	result.position.copy(placement.position);
	result.rotation.y = placement.rotationY;
	return result;
};
var formatClock = (seconds) => {
	const total = Math.max(0, Math.floor(seconds));
	const minutes = Math.min(99, Math.floor(total / 60));
	return `${String(minutes).padStart(2, " ")}:${String(total % 60).padStart(2, "0")}`;
};
var StationSigns = class {
	constructor(materials, blend, placements) {
		this.blend = blend;
		this.group = new Group();
		this.statics = [];
		this.geometries = [];
		this.content = null;
		this.boardTarget = null;
		this.lines = [];
		this.pylonKey = "";
		this.full = false;
		this.group.name = "Signs";
		this.screen = new MachiLyricScreen(materials, blend, placements.screen.width, placements.screen.height);
		this.group.add(this.screen.createFace(placements.screen.position, placements.screen.rotationY, "Truck/screen"));
		this.tickers = placements.andons.map((andon, index) => {
			const strip = new MachiLedStrip(materials, blend, andon.width, andon.height, 10);
			this.group.add(strip.createFace(andon.position, andon.rotationY, `Taxi${index}/andon`));
			return {
				strip,
				role: andon.role
			};
		});
		this.canopy = this.staticSign(materials, 1024, Math.round(1024 * placements.canopy[0].height / placements.canopy[0].width), .82);
		placements.canopy.forEach((face, index) => this.group.add(placedPlane(this.canopy.material, face, `Canopy/sign${index}`)));
		const pylonFace = placements.pylon[0];
		this.pylon = this.staticSign(materials, 360, Math.round(360 * pylonFace.height / pylonFace.width), .92);
		placements.pylon.forEach((face, index) => this.group.add(placedPlane(this.pylon.material, face, `Pylon/face${index}`)));
		const { tall, name, vacancy } = placements.motel;
		this.motelTall = this.staticSign(materials, 256, Math.round(256 * tall.height / tall.width), 1.15);
		this.group.add(placedPlane(this.motelTall.material, tall, "Motel/tall"));
		this.motelName = this.staticSign(materials, 640, Math.round(640 * name.height / name.width), 1.1);
		this.group.add(placedPlane(this.motelName.material, name, "Motel/name"));
		this.vacancy = this.staticSign(materials, 384, Math.round(384 * vacancy.height / vacancy.width), 1.1);
		this.group.add(placedPlane(this.vacancy.material, vacancy, "Motel/vacancy"));
		const fullCanvas = createCanvas(this.vacancy.canvas.width, this.vacancy.canvas.height);
		this.vacancyFull = {
			canvas: fullCanvas,
			texture: canvasTexture(fullCanvas)
		};
		const bulbGeometry = new SphereGeometry(.04, 8, 6);
		this.geometries.push(bulbGeometry);
		const bulbs = placements.motel.bulbs;
		const indices = new Float32Array(bulbs.length).map((_, index) => index);
		bulbGeometry.setAttribute("aIndex", new InstancedBufferAttribute(indices, 1));
		this.bulbMaterial = materials.track(new ShaderMaterial({
			vertexShader: BULB_VERTEX,
			fragmentShader: BULB_FRAGMENT,
			uniforms: {
				uTime: { value: 0 },
				uCount: { value: bulbs.length },
				uColor: { value: new Color(1, .82, .48) },
				uLevel: { value: 1 }
			}
		}));
		const bulbMesh = new InstancedMesh(bulbGeometry, this.bulbMaterial, bulbs.length);
		bulbMesh.name = "Motel/bulbs";
		const matrix = new Matrix4();
		bulbs.forEach((bulb, index) => {
			matrix.makeTranslation(bulb.x, bulb.y, bulb.z);
			bulbMesh.setMatrixAt(index, matrix);
		});
		bulbMesh.castShadow = false;
		this.group.add(bulbMesh);
	}
	staticSign(materials, width, height, level) {
		const canvas = createCanvas(width, height);
		const texture = canvasTexture(canvas);
		const material = materials.track(new MeshBasicMaterial({ map: texture }));
		material.color.setScalar(level);
		const sign = {
			canvas,
			texture,
			material,
			level
		};
		this.statics.push(sign);
		return sign;
	}
	get font() {
		return this.content.font;
	}
	/** 换歌 / 换主题：重画所有招牌。 */
	setContent(content) {
		this.content = content;
		const { palette, font, song, fallbacks } = content;
		const icon = (index) => content.icons.length ? content.icons[index % content.icons.length] : fallbacks[index % fallbacks.length];
		const title = song.title || song.album || "MACHI";
		paintStationCanopy(this.canopy.canvas, {
			font,
			name: (song.artist || song.album || title).toUpperCase(),
			icon: icon(0),
			fallbacks,
			base: palette.signBase,
			text: palette.signText,
			brand: palette.brand
		});
		paintMotelTall(this.motelTall.canvas, font, palette.neon);
		paintMotelName(this.motelName.canvas, font, title, palette.brand[2]);
		paintMotelVacancy(this.vacancy.canvas, font, false);
		paintMotelVacancy(this.vacancyFull.canvas, font, true);
		this.vacancyFull.texture.needsUpdate = true;
		this.statics.forEach((sign) => {
			sign.texture.needsUpdate = true;
		});
		this.pylonKey = "";
		this.screen.setContent({
			palette,
			font,
			measure: createMachiMeasure(font),
			matchers: prepareWordColorMatchers(content.theme.wordColors),
			cardTitle: `♪ ${song.title || "MACHI"}`,
			cardSubtitle: song.artist || song.album || ""
		});
		this.tickers.forEach((ticker) => ticker.strip.invalidate());
	}
	showBoard(target, lines, immediate, showText = true) {
		this.lines = lines;
		this.boardTarget = target;
		this.screen.show(target, lines, immediate, showText);
		this.tickers.forEach((ticker) => {
			if (ticker.role === "ticker") ticker.strip.invalidate();
		});
	}
	preheat(target, lines, showText) {
		this.screen.preheat(target, lines, showText);
	}
	/** 价格立柱的三行：播放进度、总时长、第几句（变了才重画）。 */
	paintPylon(songTime, lineIndex) {
		const content = this.content;
		const lines = content.song.lines;
		const total = lines.length ? lines[lines.length - 1].endTime : 0;
		const rows = [
			{
				label: "レギュラー",
				value: formatClock(songTime)
			},
			{
				label: "ハイオク",
				value: formatClock(total)
			},
			{
				label: "軽油",
				value: lineIndex >= 0 ? String(lineIndex + 1).padStart(3, " ") : "---"
			}
		];
		const key = rows.map((row) => row.value).join("|");
		if (key === this.pylonKey) return;
		this.pylonKey = key;
		const icons = content.icons;
		paintStationPylon(this.pylon.canvas, {
			font: this.font,
			icon: icons.length ? icons[0] : content.fallbacks[0],
			fallbacks: content.fallbacks,
			brand: content.palette.brand,
			rows,
			digit: "#ff5a3c"
		});
		this.pylon.texture.needsUpdate = true;
	}
	update(frame) {
		const content = this.content;
		if (!content) return;
		this.screen.update(frame);
		const chorus = this.screen.chorus;
		this.tickers.forEach((ticker) => {
			if (!ticker.strip.hasText && this.boardTarget) {
				const text = ticker.role === "ticker" ? resolveMachiTickerText(this.boardTarget, this.lines, content.song, "MACHI") : `♪ ${content.song.title || "MACHI"}${content.song.artist ? ` — ${content.song.artist}` : ""}   ◆   空車   ◆   `;
				ticker.strip.setText(text, content.font);
			}
			ticker.strip.update({
				delta: frame.delta,
				staticMode: frame.staticMode,
				speed: .8 + .4 * chorus,
				audio: frame.audio
			});
		});
		this.paintPylon(frame.songTime, frame.lineIndex);
		const full = chorus > .5;
		if (full !== this.full) {
			this.full = full;
			this.vacancy.material.map = full ? this.vacancyFull.texture : this.vacancy.texture;
			this.vacancy.material.needsUpdate = true;
		}
		const { beat } = frame;
		const neon = (.8 + .2 * frame.flicker) * (1 + .15 * chorus) * machiNeonGroup(beat, 0);
		this.motelTall.material.color.setScalar(this.motelTall.level * neon * frame.artificial);
		this.motelName.material.color.setScalar(this.motelName.level * frame.artificial * machiNeonGroup(beat, 1));
		this.vacancy.material.color.setScalar(this.vacancy.level * frame.artificial * machiNeonGroup(beat, 2));
		this.canopy.material.color.setScalar(this.canopy.level * (.7 + .3 * frame.artificial) * machiLightboxGroup(beat, 1));
		this.pylon.material.color.setScalar(this.pylon.level * (.75 + .25 * frame.artificial) * machiLightboxGroup(beat, 2));
		this.bulbMaterial.uniforms.uTime.value = frame.staticMode ? 0 : frame.ambientTime;
		this.bulbMaterial.uniforms.uLevel.value = frame.artificial;
		this.bulbMaterial.uniforms.uColor.value.copy(this.blend.get("streetLight"));
	}
	get busy() {
		return this.screen.busy;
	}
	dispose() {
		this.screen.dispose();
		this.tickers.forEach((ticker) => ticker.strip.dispose());
		this.statics.forEach((sign) => sign.texture.dispose());
		this.vacancyFull.texture.dispose();
		this.geometries.forEach((geometry) => geometry.dispose());
		this.group.traverse((object) => {
			if (object instanceof Mesh && object.name.match(/^(Canopy|Pylon|Motel)\//)) object.geometry.dispose();
		});
	}
};
//#endregion
//#region src/components/visualizer/machi/scenes/station/structures.ts
var v = (x, y, z) => new Vector3(x, y, z);
/** 底座、路、停车场、加油区的地面。 */
var buildStationGround = (materials) => {
	const h = MACHI_BASE.half;
	const roadSurface = machiSurface(materials.toon("asphalt"), -h, h, -h, h, LEVEL.road, "Surface/road");
	const apronSurface = machiSurface(materials.toon("concrete"), APRON.x0, APRON.x1, APRON.z0, APRON.z1, LEVEL.apron, "Surface/apron");
	const surfaces = group("Base/Surfaces", roadSurface, apronSurface);
	surfaces.userData.dynamic = true;
	const concrete = materials.toon("concrete");
	const curb = materials.toon("curb");
	const parts = [];
	parts.push(boxSpan(concrete, APRON.x0 + .002, APRON.x1 - .002, LEVEL.road, LEVEL.apron - .004, APRON.z0 + .002, APRON.z1 - .002, {
		radius: .02,
		name: "Apron/slab"
	}));
	const curbZ0 = ROAD.z0 - ROAD.curb;
	let from = -h;
	[...ROAD.gaps, [h, h]].forEach(([gap0, gap1]) => {
		if (gap0 - from > .05) parts.push(boxSpan(curb, from, gap0, LEVEL.road, .12, curbZ0, ROAD.z0, {
			radius: .02,
			name: "Curb"
		}));
		from = gap1;
	});
	const bars = [];
	const mid = (ROAD.lanes[0] + ROAD.lanes[1]) / 2;
	for (let x = -h + .3; x < h - .6; x += 1.4) bars.push({
		x: x + .4,
		z: mid,
		w: .8,
		d: .1
	});
	bars.push({
		x: 0,
		z: ROAD.z0 + .22,
		w: h * 2,
		d: .08
	});
	bars.push({
		x: 0,
		z: ROAD.z1 - .2,
		w: h * 2,
		d: .08
	});
	const stallEdges = [STALLS.x[0] - STALLS.width / 2, ...STALLS.x.map((x) => x + STALLS.width / 2)];
	stallEdges.forEach((x) => bars.push({
		x,
		z: STALLS.z,
		w: .09,
		d: STALLS.depth
	}));
	bars.push({
		x: (stallEdges[0] + stallEdges[stallEdges.length - 1]) / 2,
		z: STALLS.z - STALLS.depth / 2,
		w: stallEdges[stallEdges.length - 1] - stallEdges[0] + .09,
		d: .09
	});
	const paintGeometry = new PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
	const paint = new InstancedMesh(paintGeometry, materials.toon("roadPaint"), bars.length);
	paint.name = "Base/Paint";
	paint.receiveShadow = true;
	const matrix = new Matrix4();
	bars.forEach((bar, index) => {
		matrix.makeScale(bar.w, 1, bar.d);
		matrix.setPosition(bar.x, LEVEL.road + .006, bar.z);
		paint.setMatrixAt(index, matrix);
	});
	parts.push(paint);
	STALLS.x.forEach((x) => {
		parts.push(boxAt(materials.toon("curb"), [
			.9,
			.1,
			.16
		], [
			x,
			LEVEL.road,
			STALLS.z - STALLS.depth / 2 + .45
		], {
			radius: .03,
			name: "WheelStop"
		}));
	});
	const manhole = mesh(new CylinderGeometry(.34, .34, .02, 24), materials.toon("darkMetal"), {
		name: "Manhole",
		castShadow: false
	});
	manhole.position.set(-2.6, LEVEL.road + .01, mid + .4);
	parts.push(manhole);
	return {
		group: group("Base", buildMachiPlinth(materials), group("Base/Lot", ...parts), surfaces),
		roadSurface,
		lotSurfaces: [apronSurface]
	};
};
/** 罩棚：柱子、顶板、四边的品牌条、底面的灯板。返回前沿招牌面。 */
var buildCanopy = (materials) => {
	const C = CANOPY;
	const parts = [];
	parts.push(boxSpan(materials.toon("canopyUnder"), C.x0, C.x1, C.under, C.top - .06, C.z0, C.z1, {
		radius: .04,
		name: "Canopy/deck"
	}));
	parts.push(boxSpan(materials.toon("canopyTop"), C.x0 - .04, C.x1 + .04, C.top - .08, C.top, C.z0 - .04, C.z1 + .04, {
		radius: .03,
		name: "Canopy/lid"
	}));
	const band = (role, y0, y1, inset) => {
		const material = materials.toon(role);
		const o = .02 + inset;
		parts.push(boxSpan(material, C.x0 - o, C.x1 + o, y0, y1, C.z1 - .02, C.z1 + o, {
			radius: .01,
			name: `Canopy/band:${role}`
		}));
		parts.push(boxSpan(material, C.x0 - o, C.x1 + o, y0, y1, C.z0 - o, C.z0 + .02, {
			radius: .01,
			name: `Canopy/band:${role}`
		}));
		parts.push(boxSpan(material, C.x1 - .02, C.x1 + o, y0, y1, C.z0 - o, C.z1 + o, {
			radius: .01,
			name: `Canopy/band:${role}`
		}));
		parts.push(boxSpan(material, C.x0 - o, C.x0 + .02, y0, y1, C.z0 - o, C.z1 + o, {
			radius: .01,
			name: `Canopy/band:${role}`
		}));
	};
	band("brand0", C.under - .02, C.under + .14, .01);
	band("brand2", C.under + .16, C.under + .21, .012);
	C.columns.forEach(([x, z], index) => {
		parts.push(boxAt(materials.toon("canopyColumn"), [
			.32,
			C.under - LEVEL.apron,
			.32
		], [
			x,
			LEVEL.apron,
			z
		], {
			radius: .03,
			name: `Canopy/column${index}`
		}));
		parts.push(boxAt(materials.toon("brand0"), [
			.34,
			.5,
			.34
		], [
			x,
			1.4,
			z
		], {
			radius: .03,
			name: "Canopy/columnBand"
		}));
		parts.push(boxAt(materials.toon("caution"), [
			.5,
			.42,
			.5
		], [
			x,
			LEVEL.apron,
			z
		], {
			radius: .05,
			name: "Canopy/guard"
		}));
	});
	const lights = [];
	for (let row = 0; row < 2; row += 1) for (let col = 0; col < 3; col += 1) {
		const x = C.x0 + .85 + col * ((C.x1 - C.x0 - 1.7) / 2);
		const z = C.z0 + 1.2 + row * (C.z1 - C.z0 - 2.4);
		const panel = mesh(new PlaneGeometry(.9, .5).rotateX(Math.PI / 2), materials.glow("canopyLight"), {
			name: "Canopy/light",
			castShadow: false,
			receiveShadow: false
		});
		panel.position.set(x, C.under - .005, z);
		parts.push(panel);
		lights.push(v(x, C.under - .05, z));
	}
	const signFront = {
		position: v((C.x0 + C.x1) / 2, C.top - .2, C.z1 + .035),
		rotationY: 0,
		width: 2.3,
		height: .34
	};
	const signRight = {
		position: v(C.x1 + .035, C.top - .2, (C.z0 + C.z1) / 2),
		rotationY: Math.PI / 2,
		width: 2.3,
		height: .34
	};
	return {
		group: group("Canopy", ...parts),
		lights,
		signFront,
		signRight
	};
};
/** 两座加油岛，各两台加油机（机身、顶上的品牌色灯箱、两面的小屏、油枪与软管）。 */
var buildIslands = (materials) => {
	const I = ISLANDS;
	const parts = [];
	const dark = materials.toon("darkMetal");
	I.z.forEach((z, islandIndex) => {
		parts.push(boxSpan(materials.toon("concrete"), I.x0, I.x1, LEVEL.apron, LEVEL.apron + I.height, z - I.width / 2, z + I.width / 2, {
			radius: .05,
			name: "Island"
		}));
		[I.x0 + .12, I.x1 - .12].forEach((x) => {
			parts.push(cylinderAt(materials.toon("caution"), .06, .75, [
				x,
				LEVEL.apron + I.height,
				z
			], {
				segments: 10,
				name: "Island/bollard"
			}));
		});
		I.pumps.forEach((x, pumpIndex) => {
			const y0 = LEVEL.apron + I.height;
			parts.push(boxAt(materials.toon("pumpBody"), [
				.55,
				1.45,
				.36
			], [
				x,
				y0,
				z
			], {
				radius: .05,
				name: `Pump${islandIndex}${pumpIndex}`
			}));
			parts.push(boxAt(materials.toon("brand0"), [
				.58,
				.24,
				.39
			], [
				x,
				y0 + 1.45,
				z
			], {
				radius: .04,
				name: "Pump/crown"
			}));
			[-1, 1].forEach((side) => {
				const screen = mesh(new PlaneGeometry(.34, .2), materials.glow("pumpScreen"), {
					name: "Pump/screen",
					castShadow: false,
					receiveShadow: false
				});
				screen.position.set(x, y0 + 1.05, z + side * .185);
				if (side < 0) screen.rotation.y = Math.PI;
				parts.push(screen);
				const holster = v(x + side * .3, y0 + .8, z);
				parts.push(boxAt(dark, [
					.08,
					.2,
					.12
				], [
					holster.x,
					holster.y - .1,
					holster.z
				], {
					radius: .02,
					name: "Pump/nozzle"
				}));
				const hoseTop = v(x + side * .2, y0 + 1.3, z);
				const hoseLow = v(x + side * .42, y0 + .35, z + .05);
				parts.push(tubeBetween(dark, hoseTop, hoseLow, .025, {
					name: "Pump/hose",
					castShadow: false
				}));
				parts.push(tubeBetween(dark, hoseLow, holster, .025, {
					name: "Pump/hose",
					castShadow: false
				}));
			});
		});
	});
	return group("Islands", ...parts);
};
/** 路边的价格立柱：两根柱子托一块高灯箱。返回两面招牌（朝前、朝后）。 */
var buildPylon = (materials) => {
	const P = PYLON;
	const rotationY = STATION_VIEW.azimuth * .6;
	const root = new Group();
	root.name = "Pylon";
	const boxBottom = .9;
	const boxHeight = P.height - boxBottom;
	root.add(boxAt(materials.toon("darkMetal"), [
		.1,
		1,
		.14
	], [
		-P.width * .3,
		LEVEL.road,
		0
	], {
		radius: .02,
		name: "Post"
	}), boxAt(materials.toon("darkMetal"), [
		.1,
		1,
		.14
	], [
		P.width * .3,
		LEVEL.road,
		0
	], {
		radius: .02,
		name: "Post"
	}), boxAt(materials.toon("canopyFascia"), [
		P.width,
		boxHeight,
		.22
	], [
		0,
		boxBottom,
		0
	], {
		radius: .05,
		name: "Box"
	}), boxAt(materials.toon("brand0"), [
		P.width + .04,
		.08,
		.26
	], [
		0,
		P.height - .02,
		0
	], {
		radius: .02,
		name: "Cap"
	}), boxAt(materials.toon("concrete"), [
		P.width + .2,
		.16,
		.5
	], [
		0,
		LEVEL.road,
		0
	], {
		radius: .03,
		name: "Footing"
	}));
	root.position.set(P.x, 0, P.z);
	root.rotation.y = rotationY;
	const faceWidth = P.width - .08;
	const faceHeight = boxHeight - .1;
	const center = v(0, boxBottom + boxHeight / 2, 0);
	return {
		group: root,
		faces: [1, -1].map((side) => {
			return {
				position: center.clone().setZ(side * .115).applyAxisAngle(new Vector3(0, 1, 0), rotationY).add(v(P.x, 0, P.z)),
				rotationY: rotationY + (side > 0 ? 0 : Math.PI),
				width: faceWidth,
				height: faceHeight
			};
		})
	};
};
/**
* 汽车旅馆的高立牌：一根柱子，顶上一块竖的「MOTEL」灯箱，下面一块写名字的横牌、一个「VACANCY」小灯箱，
* 一支指向下方的箭头（边上一圈走马灯泡）。整块牌朝着默认镜头。返回各块字面与箭头的轮廓（世界坐标）。
*/
var buildMotelSign = (materials) => {
	const M = MOTEL_SIGN;
	const root = new Group();
	root.name = "MotelSign";
	const back = materials.toon("motelBack");
	const neonTrim = materials.glow("motelNeon");
	root.add(cylinderAt(materials.toon("motelPole"), .11, M.height, [
		0,
		LEVEL.road,
		0
	], {
		radiusTop: .09,
		segments: 12,
		name: "Pole"
	}));
	root.add(cylinderAt(materials.toon("concrete"), .3, .2, [
		0,
		LEVEL.road,
		0
	], {
		segments: 14,
		name: "Footing"
	}));
	const tall = {
		w: .86,
		h: 2.5,
		y0: M.height - 2.55,
		x: .38
	};
	root.add(boxAt(back, [
		tall.w,
		tall.h,
		.26
	], [
		tall.x,
		tall.y0,
		0
	], {
		radius: .06,
		name: "Tall"
	}));
	root.add(boxAt(neonTrim, [
		tall.w + .06,
		.04,
		.3
	], [
		tall.x,
		tall.y0 + tall.h,
		0
	], {
		radius: .01,
		name: "Tall/trim",
		castShadow: false
	}));
	root.add(boxAt(neonTrim, [
		tall.w + .06,
		.04,
		.3
	], [
		tall.x,
		tall.y0 - .04,
		0
	], {
		radius: .01,
		name: "Tall/trim",
		castShadow: false
	}));
	const name = {
		w: 2.1,
		h: .62,
		y0: tall.y0 - .85,
		x: .55
	};
	root.add(boxAt(back, [
		name.w,
		name.h,
		.26
	], [
		name.x,
		name.y0,
		0
	], {
		radius: .05,
		name: "Name"
	}));
	const vacancy = {
		w: 1.3,
		h: .34,
		y0: name.y0 - .5,
		x: .7
	};
	root.add(boxAt(back, [
		vacancy.w,
		vacancy.h,
		.24
	], [
		vacancy.x,
		vacancy.y0,
		0
	], {
		radius: .04,
		name: "Vacancy"
	}));
	const arrow = new Shape();
	const ax = tall.x + tall.w / 2;
	const top = tall.y0 + tall.h * .78;
	const neck = name.y0 + name.h + .28;
	arrow.moveTo(ax, top);
	arrow.lineTo(ax + .85, top);
	arrow.lineTo(ax + .85, neck);
	arrow.lineTo(ax + 1.12, neck);
	arrow.lineTo(ax + .65, name.y0 + name.h + .02);
	arrow.lineTo(ax + .18, neck);
	arrow.lineTo(ax + .45, neck);
	arrow.lineTo(ax + .45, top - .4);
	arrow.lineTo(ax, top - .4);
	arrow.closePath();
	const arrowGeometry = new ExtrudeGeometry(arrow, {
		depth: .12,
		bevelEnabled: false
	});
	arrowGeometry.translate(0, 0, -.06);
	root.add(mesh(arrowGeometry, materials.toon("brand0"), { name: "Arrow" }));
	const rotationY = STATION_VIEW.azimuth;
	root.position.set(M.x, 0, M.z);
	root.rotation.y = rotationY;
	root.updateMatrixWorld(true);
	const world = (x, y, z) => v(x, y, z).applyMatrix4(root.matrixWorld);
	const face = (x, y, width, height, depth) => ({
		position: world(x, y, depth),
		rotationY,
		width,
		height
	});
	const outline = arrow.getPoints(1);
	const bulbs = [];
	for (let index = 0; index < outline.length - 1; index += 1) {
		const a = outline[index];
		const b = outline[index + 1];
		const steps = Math.max(1, Math.round(a.distanceTo(b) / .16));
		for (let step = 0; step < steps; step += 1) {
			const p = a.clone().lerp(b, step / steps);
			bulbs.push(world(p.x, p.y, .075));
		}
	}
	return {
		group: root,
		tall: face(tall.x, tall.y0 + tall.h / 2, tall.w - .12, tall.h - .12, .135),
		name: face(name.x, name.y0 + name.h / 2, name.w - .1, name.h - .1, .135),
		vacancy: face(vacancy.x, vacancy.y0 + vacancy.h / 2, vacancy.w - .08, vacancy.h - .06, .125),
		bulbs,
		rotationY,
		glow: world(.8, tall.y0 + .5, .6)
	};
};
/** 场地灯：一根高杆，臂伸向停车场，灯头朝下。返回灯头（世界坐标）。 */
var buildLotLamp = (materials) => {
	const L = LOT_LAMP;
	const metal = materials.toon("pole");
	const top = LEVEL.road + L.height;
	const parts = [
		cylinderAt(metal, .085, L.height, [
			L.x,
			LEVEL.road,
			L.z
		], {
			radiusTop: .06,
			segments: 10,
			name: "Pole"
		}),
		cylinderAt(materials.toon("darkMetal"), .13, .3, [
			L.x,
			LEVEL.road,
			L.z
		], {
			segments: 10,
			name: "Foot"
		}),
		tubeBetween(metal, v(L.x, top - .15, L.z), v(L.x - L.arm, top + .05, L.z - .4), .04, { name: "Arm" }),
		boxAt(materials.toon("darkMetal"), [
			.6,
			.1,
			.3
		], [
			L.x - L.arm - .1,
			top - .04,
			L.z - .45
		], {
			radius: .04,
			name: "Head",
			rotationY: .3
		})
	];
	const lens = mesh(new PlaneGeometry(.5, .22).rotateX(Math.PI / 2), materials.glow("lampHead"), {
		name: "Lens",
		castShadow: false,
		receiveShadow: false
	});
	lens.position.set(L.x - L.arm - .1, top - .045, L.z - .45);
	lens.rotation.y = .3;
	parts.push(lens);
	return {
		group: group("LotLamp", ...parts),
		head: v(L.x - L.arm - .1, top - .06, L.z - .45)
	};
};
/** 小道具：充气机、轮胎堆、垃圾箱、机油架。 */
var buildStationProps = (materials) => {
	const parts = [];
	const dark = materials.toon("darkMetal");
	const { airPump, bins, tires } = APRON_PROPS;
	parts.push(boxAt(materials.toon("brand2"), [
		airPump.width,
		1.1,
		airPump.depth
	], [
		airPump.x,
		LEVEL.apron,
		airPump.z
	], {
		radius: .04,
		name: "AirPump"
	}));
	parts.push(tubeBetween(dark, v(airPump.x + .1, LEVEL.apron + .95, airPump.z + .15), v(airPump.x + .3, LEVEL.apron + .1, airPump.z + .3), .02, {
		name: "AirPump/hose",
		castShadow: false
	}));
	const tire = new TorusGeometry(.26, .11, 8, 18).rotateX(Math.PI / 2);
	for (let index = 0; index < 4; index += 1) {
		const ring = mesh(tire, materials.toon("rubber"), { name: "Tire" });
		ring.position.set(tires.x, LEVEL.apron + .11 + index * .21, tires.z);
		parts.push(ring);
	}
	bins.z.forEach((z, index) => {
		parts.push(boxAt(materials.toon(index === 0 ? "brand0" : "brand2"), [
			bins.size,
			.78,
			bins.size
		], [
			bins.x,
			LEVEL.apron,
			z
		], {
			radius: .03,
			name: "Bin"
		}));
	});
	parts.push(boxAt(materials.toon("canopyColumn"), [
		.9,
		1,
		.32
	], [
		5.3,
		LEVEL.apron,
		-5.55
	], {
		radius: .03,
		name: "OilRack"
	}));
	for (let index = 0; index < 6; index += 1) parts.push(boxAt(materials.toon(`product${index}`), [
		.1,
		.18,
		.08
	], [
		4.95 + index % 3 * .32,
		LEVEL.apron + 1 + Math.floor(index / 3) * 0,
		-5.42
	], {
		radius: .01,
		name: "OilCan"
	}));
	return group("StationProps", ...parts);
};
/** 默认构图要框进去的点：底座顶面四角与两侧厚度、罩棚顶、货车顶、旅馆立牌顶。 */
var stationFramingPoints = () => {
	const h = MACHI_BASE.half;
	const points = [];
	[-h, h].forEach((x) => [-h, h].forEach((z) => {
		points.push(v(x, 0, z));
		if (z < 0 || x < 0) points.push(v(x, -MACHI_BASE.depth, z));
	}));
	points.push(v(CANOPY.x0, CANOPY.top, CANOPY.z0), v(CANOPY.x1, CANOPY.top, CANOPY.z0), v(CANOPY.x1, CANOPY.top, CANOPY.z1));
	points.push(v(MOTEL_SIGN.x, MOTEL_SIGN.height + .2, MOTEL_SIGN.z));
	points.push(v(-5.9, 3.5, -5.7), v(1.1, 3.5, -5.7));
	return points;
};
//#endregion
//#region src/components/visualizer/machi/scenes/station/vehicles.ts
var WHEEL_RADIUS = .27;
var wheel = (materials, x, z, radius = WHEEL_RADIUS, width = .2) => {
	const geometry = new CylinderGeometry(radius, radius, width, 14);
	geometry.rotateZ(Math.PI / 2);
	const result = mesh(geometry, materials.toon("rubber"), { name: "Wheel" });
	result.position.set(x, radius, z);
	return result;
};
/** 一辆停着的车（轿车 / 出租车 / 轻卡）。bodyKey 是车身颜色的调色板键。 */
var buildParkedCar = (materials, kind, bodyKey, name, shadowMaterial, hazard = false) => {
	const hazardRole = hazard ? "hazard" : "hazardIdle";
	const length = kind === "kei" ? 3 : CAR.length;
	const width = kind === "kei" ? 1.36 : CAR.width;
	const half = length / 2;
	const body = materials.toon(bodyKey);
	const glass = materials.toon("carGlass");
	const dark = materials.toon("darkMetal");
	const parts = [];
	let andon;
	if (kind === "kei") {
		parts.push(boxSpan(body, -width / 2, width / 2, .3, .72, -half, half, {
			radius: .06,
			name: "Kei/chassis"
		}));
		parts.push(boxSpan(body, -width / 2 + .02, width / 2 - .02, .72, 1.42, half - 1.05, half, {
			radius: .1,
			name: "Kei/cab"
		}));
		parts.push(boxSpan(glass, -width / 2 + .06, width / 2 - .06, .95, 1.36, half - .06, half + .005, {
			radius: .03,
			name: "Kei/windshield"
		}));
		parts.push(boxSpan(glass, -width / 2 - .005, width / 2 + .005, .98, 1.34, half - .95, half - .2, {
			radius: .02,
			name: "Kei/sideWindow"
		}));
		const bedBack = -half + .04;
		const bedFront = half - 1.12;
		[-1, 1].forEach((side) => {
			parts.push(boxSpan(body, side * width / 2 - .03, side * width / 2 + .03, .72, 1, bedBack, bedFront, {
				radius: .01,
				name: "Kei/sideGate"
			}));
		});
		parts.push(boxSpan(body, -width / 2, width / 2, .72, 1, bedBack - .03, bedBack + .03, {
			radius: .01,
			name: "Kei/tailGate"
		}));
		parts.push(boxSpan(dark, -width / 2 + .06, width / 2 - .06, 1.42, 1.48, bedFront - .02, bedFront + .04, {
			radius: .01,
			name: "Kei/guard"
		}));
	} else {
		parts.push(boxSpan(body, -width / 2, width / 2, .25, .8, -half, half, {
			radius: .14,
			name: "Car/body"
		}));
		parts.push(boxSpan(glass, -width / 2 + .07, width / 2 - .07, .78, 1.3, -half * .62, half * .42, {
			radius: .12,
			name: "Car/cabin"
		}));
		parts.push(boxSpan(body, -width / 2 + .08, width / 2 - .08, 1.27, 1.35, -half * .55, half * .32, {
			radius: .04,
			name: "Car/roof"
		}));
		parts.push(boxSpan(dark, -width / 2 - .004, width / 2 + .004, .52, .54, -half + .3, half - .3, {
			radius: .005,
			name: "Car/beltline"
		}));
		if (kind === "taxi") {
			parts.push(boxSpan(dark, -.5, .5, 1.35, 1.4000000000000001, -.2, .12, {
				radius: .01,
				name: "Taxi/andonBase"
			}));
			parts.push(boxSpan(materials.toon("taxiTrim"), -.6, .6, 1.4000000000000001, 1.78, -.18, .1, {
				radius: .04,
				name: "Taxi/andon"
			}));
			andon = {
				position: new Vector3(0, 1.59, .106),
				width: 1.08,
				height: .32
			};
			const vacant = mesh(new PlaneGeometry(.34, .11), materials.glow("vacant"), {
				name: "Taxi/vacant",
				castShadow: false,
				receiveShadow: false
			});
			vacant.position.set(width / 2 - .42, .9, half * .42 + .004);
			parts.push(vacant);
			[-1, 1].forEach((side) => {
				parts.push(boxSpan(materials.toon("taxiTrim"), side * (width / 2 + .004) - .004, side * (width / 2 + .004) + .004, .56, .66, -half + .25, half - .25, {
					radius: .003,
					name: "Taxi/stripe"
				}));
			});
		}
	}
	parts.push(boxSpan(dark, -width / 2 + .04, width / 2 - .04, .22, .38, half - .04, half + .04, {
		radius: .03,
		name: "Bumper/front"
	}));
	parts.push(boxSpan(dark, -width / 2 + .04, width / 2 - .04, .22, .38, -half - .04, -half + .04, {
		radius: .03,
		name: "Bumper/rear"
	}));
	[-1, 1].forEach((side) => {
		const head = boxAt(materials.glow("carHead"), [
			.3,
			.1,
			.04
		], [
			side * (width / 2 - .26),
			.58,
			half + .005
		], {
			radius: .02,
			name: "Headlight",
			castShadow: false
		});
		const tail = boxAt(materials.glow("carTail"), [
			.26,
			.1,
			.04
		], [
			side * (width / 2 - .22),
			.62,
			-half - .005
		], {
			radius: .02,
			name: "Taillight",
			castShadow: false
		});
		const blinkFront = boxAt(materials.glow(hazardRole), [
			.1,
			.06,
			.03
		], [
			side * (width / 2 - .06),
			.5,
			half + .012
		], {
			radius: .01,
			name: "Hazard",
			castShadow: false
		});
		const blinkRear = boxAt(materials.glow(hazardRole), [
			.1,
			.06,
			.03
		], [
			side * (width / 2 - .06),
			.5,
			-half - .012
		], {
			radius: .01,
			name: "Hazard",
			castShadow: false
		});
		parts.push(head, tail, blinkFront, blinkRear);
		if (kind !== "kei") parts.push(boxAt(body, [
			.14,
			.08,
			.06
		], [
			side * (width / 2 + .05),
			.92,
			half * .36
		], {
			radius: .02,
			name: "Mirror"
		}));
	});
	const axle = half - (kind === "kei" ? .5 : .62);
	[
		[-1, axle],
		[1, axle],
		[-1, -axle],
		[1, -axle]
	].forEach(([side, z]) => parts.push(wheel(materials, side * (width / 2 - .085), z)));
	const shadow = mesh(new PlaneGeometry(width + .5, length + .5).rotateX(-Math.PI / 2), shadowMaterial, {
		name: "Shadow",
		castShadow: false,
		receiveShadow: false
	});
	shadow.position.y = .004;
	parts.push(shadow);
	return {
		group: group(name, ...parts),
		andon
	};
};
/** 后排的アドトラック：车头朝 +x，货厢侧面（+z）是屏幕。返回屏幕框的位置（世界坐标）与排气管口。 */
var buildAdTruck = (materials, shadowMaterial) => {
	const T = TRUCK;
	const zc = (T.z0 + T.z1) / 2;
	const width = T.z1 - T.z0;
	const dark = materials.toon("darkMetal");
	const box = materials.toon("truckBox");
	const cab = materials.toon("truckCab");
	const glass = materials.toon("carGlass");
	const parts = [];
	parts.push(boxSpan(dark, T.rear + .1, T.front - .2, .55, T.deck, zc - .7, zc + .7, {
		radius: .04,
		name: "Truck/frame"
	}));
	parts.push(boxSpan(box, T.rear, T.boxFront, T.deck, T.boxTop, T.z0, T.z1, {
		radius: .07,
		name: "Truck/box"
	}));
	parts.push(boxSpan(dark, T.rear + .12, T.boxFront - .12, T.deck + .14, T.boxTop - .08, T.z1 - .02, T.z1 + .02, {
		radius: .02,
		name: "Truck/bezel"
	}));
	const markerSpacing = (T.boxFront - T.rear - .4) / 7;
	for (let index = 0; index <= 7; index += 1) {
		const x = T.rear + .2 + index * markerSpacing;
		parts.push(boxAt(materials.glow("marker"), [
			.1,
			.05,
			.03
		], [
			x,
			T.boxTop - .05,
			T.z1 + .02
		], {
			radius: .01,
			name: "Marker",
			castShadow: false
		}));
		parts.push(boxAt(materials.glow("marker"), [
			.1,
			.05,
			.03
		], [
			x,
			T.deck + .02,
			T.z1 + .02
		], {
			radius: .01,
			name: "Marker",
			castShadow: false
		}));
	}
	parts.push(boxSpan(cab, T.cabBack, T.front, .75, T.cabTop, T.z0 + .05, T.z1 - .05, {
		radius: .12,
		name: "Truck/cab"
	}));
	parts.push(boxSpan(glass, T.front - .03, T.front + .005, 1.55, T.cabTop - .25, T.z0 + .18, T.z1 - .18, {
		radius: .03,
		name: "Truck/windshield"
	}));
	[T.z0 + .045, T.z1 - .045].forEach((z) => {
		parts.push(boxSpan(glass, T.front - .75, T.front - .12, 1.6, T.cabTop - .3, z - .01, z + .01, {
			radius: .02,
			name: "Truck/sideWindow"
		}));
	});
	parts.push(boxSpan(dark, T.front - .05, T.front + .06, T.cabTop - .2, T.cabTop - .12, T.z0 + .1, T.z1 - .1, {
		radius: .02,
		name: "Truck/visor"
	}));
	parts.push(boxSpan(dark, T.front - .1, T.front + .08, .45, .85, T.z0 + .04, T.z1 - .04, {
		radius: .04,
		name: "Truck/bumper"
	}));
	[T.z0 + .32, T.z1 - .32].forEach((z) => {
		parts.push(boxAt(materials.glow("carHead"), [
			.04,
			.14,
			.3
		], [
			T.front + .085,
			.86,
			z
		], {
			radius: .02,
			name: "Truck/headlight",
			castShadow: false
		}));
	});
	parts.push(boxSpan(dark, T.front - .03, T.front + .01, .95, 1.45, (T.z0 + T.z1) / 2 - .45, (T.z0 + T.z1) / 2 + .45, {
		radius: .02,
		name: "Truck/grille"
	}));
	[T.z0 - .08, T.z1 + .08].forEach((z) => {
		parts.push(tubeBetween(dark, new Vector3(T.front - .2, 2.05, z > zc ? T.z1 - .05 : T.z0 + .05), new Vector3(T.front - .05, 2.05, z), .02, { name: "Truck/mirrorArm" }));
		parts.push(boxAt(dark, [
			.06,
			.38,
			.14
		], [
			T.front - .03,
			1.86,
			z
		], {
			radius: .02,
			name: "Truck/mirror"
		}));
	});
	const stack = new Vector3(T.cabBack - .1, T.cabTop + .35, T.z1 - .18);
	parts.push(cylinderAt(materials.toon("metal"), .07, stack.y - 1, [
		stack.x,
		1,
		stack.z
	], {
		segments: 10,
		name: "Truck/stack"
	}));
	parts.push(cylinderAt(materials.toon("metal"), .22, .9, [
		T.cabBack + .55,
		.12,
		T.z1 - .3
	], {
		segments: 14,
		name: "Truck/tank"
	}).rotateZ(Math.PI / 2));
	const wheelZ = width / 2 - .22;
	[
		T.rear + .95,
		T.rear + 1.95,
		T.front - .9
	].forEach((x) => {
		[-1, 1].forEach((side) => parts.push(wheel(materials, x, zc + side * wheelZ, .45, .32)));
	});
	const shadow = mesh(new PlaneGeometry(T.front - T.rear + .6, width + .6).rotateX(-Math.PI / 2), shadowMaterial, {
		name: "Truck/shadow",
		castShadow: false,
		receiveShadow: false
	});
	shadow.position.set((T.front + T.rear) / 2, .004, zc);
	parts.push(shadow);
	parts.filter((part) => part.name === "Wheel").forEach((part) => part.rotateY(Math.PI / 2));
	return {
		group: group("Truck", ...parts),
		exhaust: stack.clone().setY(stack.y + .05)
	};
};
//#endregion
//#region src/components/visualizer/machi/scenes/station/stationScene.ts
/** 车身颜色（白、银、黑、藏青、红、深绿、米色）。 */
var CAR_COLORS = [
	"#e8eaee",
	"#aeb5bf",
	"#25292f",
	"#22385f",
	"#b8322e",
	"#2f5a48",
	"#d8cdb4"
];
/** 出租车配色：车身与腰线 / 顶灯色。 */
var TAXI_LIVERIES = [
	["#f1c232", "#2b2f36"],
	["#2a2d33", "#e8a23a"],
	["#e9ecef", "#2f8a4f"],
	["#2f6fb0", "#f1f1ec"]
];
var STATION_ART = {
	canopyFascia: "#f3f1eb",
	canopyTop: "#aeb4bc",
	canopyUnder: "#d4d7dd",
	canopyColumn: "#e5e3dd",
	canopyLight: "#eef4ff",
	pumpBody: "#ecebe6",
	truckBox: "#e9ecef",
	carGlass: "#1b2230",
	motelBack: "#1b333d",
	motelPole: "#bdb6a8",
	marker: "#ffae42"
};
var resolveStationArt = (_theme, seed, base) => {
	const variation = resolveStationVariation(seed, CAR_COLORS.length, TAXI_LIVERIES.length);
	const livery = TAXI_LIVERIES[variation.taxiLivery];
	return {
		...STATION_ART,
		truckCab: vivid(base.brand[2], .5, .38, .5),
		taxiBody: livery[0],
		taxiTrim: livery[1],
		car0: CAR_COLORS[variation.carColors[0]],
		car1: CAR_COLORS[variation.carColors[1]],
		car2: CAR_COLORS[variation.carColors[2]],
		carPump: CAR_COLORS[variation.pumpColor],
		carKei: CAR_COLORS[(variation.keiColor + seedIndex(seed, "kei", 2)) % CAR_COLORS.length]
	};
};
var STATION_GLOWS = {
	canopyLight: {
		key: "canopyLight",
		level: 2.4
	},
	pumpScreen: {
		key: "led",
		level: 1.1
	},
	marker: {
		key: "marker",
		level: 1.8
	},
	carHead: {
		key: "streetLight",
		level: 2.2
	},
	carTail: {
		key: "stopRed",
		level: 1.6
	},
	hazard: {
		key: "marker",
		level: 2.4
	},
	hazardIdle: {
		key: "marker",
		level: .12
	},
	vacant: {
		key: "stopRed",
		level: 1.8
	},
	lampHead: {
		key: "streetLight",
		level: 3.2
	},
	motelNeon: {
		key: "neon",
		level: 1.6
	}
};
/** 两条车道（靠左行驶）：近的往 +x，远的往 -x。两端伸出底座，车由裁切面从底座边缘“开出来”。 */
var LANE_REACH = 8;
var STATION_LANES = [{
	from: [-8, ROAD.lanes[0]],
	to: [LANE_REACH, ROAD.lanes[0]]
}, {
	from: [LANE_REACH, ROAD.lanes[1]],
	to: [-8, ROAD.lanes[1]]
}];
/** 双闪：每 18 秒一个窗口，按哈希决定这个窗口里那辆车打不打双闪（打的话闪 6 秒）。 */
var hazardOn = (time, seed) => {
	const window = 18;
	const index = Math.floor(time / window);
	const key = hashVisualizerSeed(`hazard:${seed}`);
	if (visualizerHash01(key, index, 33) > .5) return false;
	const local = time - index * window - visualizerHash01(key, index, 66) * 10;
	if (local < 0 || local > 6) return false;
	return Math.floor(local * 2.8) % 2 === 0;
};
/** 罩棚前沿、右沿的滴水。 */
var stationDrips = () => {
	const drips = [];
	for (let x = CANOPY.x0 + .2; x < CANOPY.x1; x += .45) drips.push({
		x: x + (Math.random() - .5) * .1,
		z: CANOPY.z1 + .06,
		from: CANOPY.under - .02,
		to: LEVEL.apron,
		period: 1 + Math.random() * 1.6,
		phase: Math.random()
	});
	for (let z = CANOPY.z1; z > CANOPY.z0 + .3; z -= .5) drips.push({
		x: CANOPY.x1 + .06,
		z: z + (Math.random() - .5) * .1,
		from: CANOPY.under - .02,
		to: LEVEL.apron,
		period: 1 + Math.random() * 1.6,
		phase: Math.random()
	});
	return drips;
};
var StationScene = class {
	constructor(context) {
		this.context = context;
		this.root = new Group();
		this.reflectionPlaneY = .04;
		this.rebuildsForSeed = true;
		this.focusPoint = new Vector3(TRUCK_SCREEN.x, TRUCK_SCREEN.y, TRUCK_SCREEN.z);
		this.world = new Group();
		this.textures = [];
		const { materials, blend, geometryCache } = context;
		const variation = resolveStationVariation(context.song.seed, CAR_COLORS.length, TAXI_LIVERIES.length);
		this.variation = variation;
		materials.defineGlows(STATION_GLOWS);
		this.root.name = "Station";
		const shadowTexture = createSoftEllipseTexture();
		this.textures.push(shadowTexture);
		const shadow = materials.track(new MeshBasicMaterial({
			color: 0,
			alphaMap: shadowTexture,
			transparent: true,
			opacity: .5,
			depthWrite: false
		}));
		const built = withGeometryCache(geometryCache, () => {
			const ground = buildStationGround(materials);
			const canopy = buildCanopy(materials);
			const pylon = buildPylon(materials);
			const motel = buildMotelSign(materials);
			const lamp = buildLotLamp(materials);
			const truck = buildAdTruck(materials, shadow);
			const andons = [];
			const cars = [];
			variation.stalls.forEach((kind, index) => {
				if (kind === "empty") return;
				const car = buildParkedCar(materials, kind, kind === "taxi" ? "taxiBody" : `car${index}`, `Stall${index}`, shadow, index === variation.hazardStall);
				car.group.position.set(STALLS.x[index], LEVEL.road, STALLS.z + .15);
				cars.push(car.group);
				if (car.andon) andons.push({
					position: car.andon.position.clone().add(car.group.position),
					rotationY: 0,
					width: car.andon.width,
					height: car.andon.height,
					role: andons.length === 0 ? "ticker" : "credits"
				});
			});
			if (variation.pumpCar) {
				const car = buildParkedCar(materials, "sedan", "carPump", "PumpCar", shadow);
				car.group.position.set(PUMP_CAR.x, LEVEL.apron, PUMP_CAR.z);
				car.group.rotation.y = Math.PI / 2;
				cars.push(car.group);
			}
			if (variation.keiTruck) {
				const car = buildParkedCar(materials, "kei", "carKei", "KeiTruck", shadow);
				car.group.position.set(KEI_TRUCK.x, LEVEL.road, KEI_TRUCK.z);
				car.group.rotation.y = -Math.PI / 2;
				cars.push(car.group);
			}
			return {
				ground,
				canopy,
				pylon,
				motel,
				lamp,
				truck,
				andons,
				cars: group("Cars", ...cars),
				islands: buildIslands(materials),
				props: buildStationProps(materials)
			};
		});
		const { ground, canopy, pylon, motel, lamp, truck, andons } = built;
		this.world.name = "Station/world";
		this.world.add(ground.group, canopy.group, built.islands, pylon.group, motel.group, lamp.group, truck.group, built.cars, built.props);
		this.world.traverse((object) => {
			if (!(object instanceof Mesh) || Array.isArray(object.material)) return;
			const isGlow = object.material.name.startsWith("machi:glow");
			const isOccluder = !object.material.transparent && (object.name.startsWith("Canopy/") || object.name === "Truck/box");
			if (isGlow || isOccluder) object.layers.enable(1);
		});
		this.surfaces = {
			road: [ground.roadSurface],
			lot: ground.lotSurfaces
		};
		this.puddles = {
			offset: variation.puddleOffset,
			amount: variation.puddleAmount
		};
		bakeStatic(this.world);
		this.lights = new StationLights(blend, materials, lamp.head, motel.glow);
		this.signs = new StationSigns(materials, blend, {
			screen: {
				position: new Vector3(TRUCK_SCREEN.x, TRUCK_SCREEN.y, TRUCK_SCREEN.z),
				rotationY: 0,
				width: TRUCK_SCREEN.width,
				height: TRUCK_SCREEN.height
			},
			andons,
			canopy: [canopy.signFront, canopy.signRight],
			pylon: pylon.faces,
			motel: {
				tall: motel.tall,
				name: motel.name,
				vacancy: motel.vacancy,
				bulbs: motel.bulbs
			}
		});
		this.signs.group.traverse((object) => {
			if (object instanceof Mesh) object.layers.enable(1);
		});
		const clipping = createBaseClippingPlanes(MACHI_BASE.half);
		this.traffic = withGeometryCache(geometryCache, () => new MachiTraffic(materials, blend, clipping, STATION_LANES, LEVEL.road));
		this.nobori = new MachiNobori(materials, [
			1.45,
			1.95,
			2.45
		].map((x) => ({
			x,
			y: LEVEL.apron,
			z: .15,
			rotationY: .4
		})));
		this.lightCones = new MachiLightCones(materials, blend, [{
			apex: lamp.head,
			target: new Vector3(lamp.head.x - .4, LEVEL.road, lamp.head.z - .6),
			radius: 1.6,
			gain: 1
		}]);
		this.steam = new MachiSteam(materials, blend, [{
			position: truck.exhaust,
			puffs: 5,
			period: 3.2,
			size: .55
		}, {
			position: new Vector3(-2.6, LEVEL.road + .02, (ROAD.lanes[0] + ROAD.lanes[1]) / 2 + .4),
			puffs: 6,
			period: 4.6,
			size: .9
		}]);
		this.root.add(this.world, this.lights.group, this.signs.group, this.traffic.group, this.nobori.group, this.lightCones.mesh, this.steam.mesh);
		this.weather = {
			half: MACHI_BASE.half,
			groundY: LEVEL.apron * .5,
			roofs: [
				{
					x0: CANOPY.x0 - .05,
					z0: CANOPY.z0 - .05,
					x1: CANOPY.x1 + .05,
					z1: CANOPY.z1 + .05,
					y: CANOPY.top
				},
				{
					x0: TRUCK.rear,
					z0: TRUCK.z0,
					x1: TRUCK.boxFront,
					z1: TRUCK.z1,
					y: TRUCK.boxTop
				},
				{
					x0: TRUCK.cabBack,
					z0: TRUCK.z0,
					x1: TRUCK.front,
					z1: TRUCK.z1,
					y: TRUCK.cabTop
				}
			],
			drips: stationDrips(),
			glints: [
				{
					position: new Vector3(lamp.head.x - .3, 2.4, lamp.head.z - .5),
					radius: 1.7
				},
				{
					position: new Vector3((CANOPY.x0 + CANOPY.x1) / 2, 2, CANOPY.z1 + .6),
					radius: 2.2
				},
				{
					position: motel.glow.clone(),
					radius: 1.6
				}
			],
			windYaw: variation.windYaw,
			windSlant: variation.windSlant
		};
		this.framing = {
			points: stationFramingPoints(),
			view: { ...STATION_VIEW }
		};
		this.glowA = new Vector4((CANOPY.x0 + CANOPY.x1) / 2, 0, (CANOPY.z0 + CANOPY.z1) / 2 + 1, 3.6);
		this.glowB = new Vector4(lamp.head.x - .4, 0, lamp.head.z - .6, 2.3);
		this.syncColors();
		context.invalidateShadows();
	}
	setContent(content) {
		this.signs.setContent(content);
		const { palette } = content;
		this.nobori.paint({
			font: content.font,
			fallbacks: content.fallbacks,
			faces: [
				{
					background: palette.brand[0],
					ink: "#ffffff",
					text: "セルフ"
				},
				{
					background: palette.brand[2],
					ink: "#ffffff",
					text: "洗車",
					icon: content.icons[0]
				},
				{
					background: palette.brand[1],
					ink: palette.signText,
					text: "灯油"
				}
			]
		});
	}
	/** 换歌（seed 不变）：只重画招牌；seed 变了运行时会重建整个场景（rebuildsForSeed）。 */
	swapSong(_song, content) {
		this.setContent(content);
	}
	direct(frame) {
		const { songTime, ambientTime, chorus, staticMode, environment, look } = frame;
		if (frame.targetChanged) this.signs.showBoard(frame.target, frame.lines, frame.immediate, frame.showText);
		else if (frame.preheat) this.signs.preheat(frame.preheat, frame.lines, frame.showText);
		const flicker = staticMode ? 1 : resolveMachiFlicker(ambientTime + 1.7, `${frame.seed}:canopy`, .4);
		const lampFlicker = staticMode ? 1 : resolveMachiFlicker(ambientTime + 4.2, `${frame.seed}:lamp`, .45);
		const lamp = look.streetLamps * (.75 + .25 * lampFlicker);
		const { beat } = frame;
		const canopyLevel = (.85 + .15 * flicker) * (1 + .08 * chorus) * look.artificial * beat.warm;
		const motelNeon = look.artificial * (.8 + .2 * frame.flicker);
		this.lights.setLevels({
			canopy: canopyLevel,
			lamp,
			neon: motelNeon * beat.neon,
			screen: (1 - .8 * environment.daylight) * (1 + .2 * chorus),
			pools: (1 - .85 * environment.daylight) * (1 + beat.thump)
		});
		const materials = this.context.materials;
		materials.setGlowLevel("canopyLight", .4 + .6 * canopyLevel);
		materials.setGlowLevel("lampHead", .15 + .85 * look.streetLamps);
		materials.setGlowLevel("motelNeon", motelNeon * machiNeonGroup(beat, 2));
		materials.setGlowLevel("marker", .5 + .5 * look.artificial);
		materials.setGlowLevel("carHead", .12 + .88 * (1 - environment.daylight));
		materials.setGlowLevel("carTail", .3 + .7 * (1 - environment.daylight));
		materials.setGlowLevel("hazard", !staticMode && this.variation.hazardStall >= 0 && hazardOn(ambientTime, frame.seed) ? 1 : .06);
		this.traffic.group.visible = !staticMode;
		this.traffic.update(ambientTime, frame.seed, frame.trafficChance);
		this.nobori.update(ambientTime, .35 + .65 * Math.min(1, frame.rain));
		this.lightCones.update(ambientTime, lamp * (1 - .6 * environment.daylight));
		this.steam.update(ambientTime, frame.atmosphere.wind);
		const night = 1 - .85 * environment.daylight;
		const atmosphere = frame.atmosphere;
		atmosphere.glowA.copy(this.glowA);
		atmosphere.glowB.copy(this.glowB);
		atmosphere.glowColorA.copy(this.context.blend.get("canopyLight")).multiplyScalar(.5 * canopyLevel * night);
		atmosphere.glowColorB.copy(this.context.blend.get("streetLight")).multiplyScalar(.42 * lamp * night);
		this.signs.update({
			songTime,
			ambientTime,
			delta: frame.delta,
			staticMode,
			chorus,
			audio: frame.audio,
			flicker: frame.flicker,
			artificial: look.artificial,
			lineIndex: frame.target.kind === "line" ? frame.target.index : -1,
			beat
		});
	}
	syncColors() {
		this.context.materials.syncColors();
		this.lights.sync();
		this.traffic.syncColors();
		this.lightCones.syncColors();
		this.steam.syncColors();
	}
	get busy() {
		return this.signs.busy;
	}
	nextCar(from, seed, chance) {
		for (let t = from; t < from + 120; t += .04) {
			const car = resolveMachiCar(t, seed, STATION_LANES, chance);
			if (car && Math.abs(car.distance - LANE_REACH) < .3) return t;
		}
		return null;
	}
	dispose() {
		const geometries = new Set(this.context.geometryCache.values());
		this.root.traverse((object) => {
			if (object instanceof Mesh || object instanceof LineSegments || object instanceof Points) geometries.add(object.geometry);
		});
		geometries.forEach((geometry) => geometry.dispose());
		this.lights.dispose();
		this.signs.dispose();
		this.traffic.dispose();
		this.nobori.dispose();
		this.lightCones.dispose();
		this.steam.dispose();
		this.textures.forEach((texture) => texture.dispose());
		this.context.materials.dispose();
		this.root.removeFromParent();
	}
};
//#endregion
//#region src/components/visualizer/machi/scenes/index.ts
var MACHI_SCENES = {
	konbini: KONBINI_SCENE,
	station: {
		resolveArt: resolveStationArt,
		create: (context) => new StationScene(context)
	},
	kowloon: KOWLOON_SCENE
};
//#endregion
//#region src/components/visualizer/machi/createMachiRuntime.ts
var throwIfAborted = (signal) => {
	if (signal.aborted) throw new DOMException("Aborted", "AbortError");
};
/** 换主题时只看真正影响画面的字段：主题对象在改字体时也会换引用。 */
var themeKey = (theme) => [
	theme.backgroundColor,
	theme.primaryColor,
	theme.accentColor,
	theme.secondaryColor,
	(theme.wordColors ?? []).map((entry) => `${entry.word}=${entry.color}`).join(","),
	(theme.lyricsIcons ?? []).join(","),
	theme.fontStyle,
	theme.fontFamily ?? "",
	(theme.fontFamilyStack ?? []).join(","),
	String(theme.fontWeight ?? ""),
	theme.name ?? "",
	theme.description ?? "",
	theme.animationIntensity
].join("|");
/** 主题的动效强度 → 雨量、闪烁这些氛围动效的倍数。 */
var INTENSITY_SCALE = {
	calm: .7,
	normal: 1,
	chaotic: 1.3
};
/** 每个窗口有车开过的概率，按主题的动效强度。 */
var TRAFFIC_CHANCE = {
	calm: .4,
	normal: .6,
	chaotic: .78
};
/** 自动降级至少隔这么久才看一次（怎么判见 engine/quality.ts 的 stepMachiDegrade）。 */
var DEGRADE_WINDOW_MS = 2500;
/** 刚起来、刚换了画质的这么久不算：着色器、贴图还在热身（新装的版本缓存是冷的），头几秒帧时偏高，不是跟不上。 */
var DEGRADE_SETTLE_MS = 1e4;
/** 换主题时重画招牌的防抖（调色时主题一直在变）。 */
var SIGN_REPAINT_DEBOUNCE_MS = 150;
/** 提前多久把下一行画好。 */
var PREHEAT_LEAD_SECONDS = 2.5;
var DEG = Math.PI / 180;
/** 时间“自动”时多久看一次钟。 */
var CLOCK_CHECK_MS = 3e4;
/** 换场景的淡出、淡入（秒）。 */
var SCENE_FADE_OUT = .18;
var SCENE_FADE_IN = .32;
var WHITE = new Color(1, 1, 1);
var lerpColor = (out, a, b, t) => out.copy(a).lerp(b, t);
/** 画质设置的指纹：设置面板每次给的是新对象，按内容比。 */
var qualityKey = (quality) => [
	quality.renderScale,
	quality.antialias,
	quality.shadows,
	quality.reflections,
	quality.glow,
	quality.adaptive
].join("|");
var MachiRuntime = class MachiRuntime {
	/**
	* 建运行时：引擎、场景、着色器分几段做，中间让出主线程；着色器交给 GPU 在后台编，编好再画第一帧
	* （programWarmup.ts）。换样式的过渡等第一帧（firstFrame.ts），等的这段时间页面上别的动画照常走。
	*/
	static async create(options) {
		throwIfAborted(options.signal);
		const runtime = new MachiRuntime(options);
		try {
			await yieldToMain();
			throwIfAborted(options.signal);
			const loaded = await runtime.loadScene(resolveMachiSceneId(options.tuning, options.song.seed), options.signal);
			throwIfAborted(options.signal);
			if (!loaded) throw new DOMException("Aborted", "AbortError");
			runtime.start();
		} catch (error) {
			runtime.destroy();
			throw error;
		}
		return runtime;
	}
	constructor(options) {
		this.options = options;
		this.scene = new Scene();
		this.camera = new MachiCamera();
		this.clock = new MachiClock();
		this.sky = new MachiSky();
		this.snow = createMachiSnowUniforms();
		this.environmentDirty = true;
		this.clockTimer = 0;
		this.fade = 1;
		this.fadePhase = "idle";
		this.pendingScene = null;
		this.holding = true;
		this.songChangedWhileBuilding = false;
		this.lifetime = new AbortController();
		this.scratchColor = new Color();
		this.scratchColorB = new Color();
		this.lightningTimes = [];
		this.beat = createMachiBeatFrame();
		this.kickRings = new Float32Array(MACHI_BEAT.ripple.max * 2);
		this.debugDrumHits = null;
		this.degrade = 0;
		this.qualityCheckedAt = 0;
		this.degradeState = createMachiDegradeState();
		this.degradeScreen = "";
		this.settleUntil = NaN;
		this.analysisSeenAt = Number.NEGATIVE_INFINITY;
		this.size = {
			width: 1,
			height: 1
		};
		this.audio = new MachiAudioFollower();
		this.boardTarget = null;
		this.chorus = 0;
		this.signRepaintTimer = 0;
		this.atmosphere = {
			time: 0,
			mistColor: new Color(),
			mistAmount: .2,
			cloudColor: new Color(),
			cloudAmount: 1,
			stars: 0,
			haze: 0,
			lightning: 0,
			glowA: new Vector4(),
			glowColorA: new Color(),
			glowB: new Vector4(),
			glowColorB: new Color(),
			wind: new Vector2()
		};
		this.raf = 0;
		this.disposed = false;
		this.wantsFrame = true;
		this.frameTimes = [];
		this.lastFrameAt = 0;
		this.lastCalls = 0;
		this.checkedProgramCount = 0;
		this.lastTriangles = 0;
		this.onContextLost = (event) => {
			event.preventDefault();
			console.warn("[Machi] WebGL context lost, rebuilding the runtime");
			this.stopLoop();
			this.options.onContextLost();
		};
		this.onResize = (entries) => {
			const entry = entries[0];
			if (!entry) return;
			this.resize(entry.contentRect.width, entry.contentRect.height);
			this.wake();
		};
		this.frame = (now) => {
			this.raf = 0;
			if (this.disposed || this.holding || this.fadePhase === "building") return;
			this.renderFrame(now);
			if (this.raf) return;
			if (!this.clock.paused || this.camera.busy || this.stage.busy || this.wantsFrame || this.environmentMoving || this.fadePhase !== "idle") this.raf = requestAnimationFrame(this.frame);
		};
		this.onClockCheck = () => {
			if (this.tuning.timeOfDay !== "auto" || this.disposed) return;
			const daylight = resolveMachiDaylight("auto", /* @__PURE__ */ new Date());
			if (Math.abs(daylight - this.environmentTarget.daylight) > .001) this.refreshEnvironmentTarget();
		};
		this.paused = options.paused;
		this.staticMode = options.staticMode;
		this.showText = options.showText;
		this.song = options.song;
		this.theme = options.theme;
		this.tuning = options.tuning;
		this.globalQuality = options.renderQuality;
		this.themeSignature = themeKey(options.theme);
		this.renderQuality = this.resolveQuality();
		this.pixelRatio = this.renderQuality.pixelRatio;
		this.renderer = new WebGLRenderer({
			antialias: false,
			alpha: options.transparent,
			powerPreference: "high-performance",
			stencil: false
		});
		this.renderer.setPixelRatio(this.pixelRatio);
		this.renderer.outputColorSpace = SRGBColorSpace;
		this.renderer.toneMapping = 7;
		this.renderer.toneMappingExposure = 1;
		this.renderer.shadowMap.enabled = true;
		this.renderer.shadowMap.type = 1;
		this.renderer.shadowMap.autoUpdate = false;
		this.renderer.info.autoReset = false;
		this.renderer.debug.checkShaderErrors = false;
		const canvas = this.renderer.domElement;
		canvas.style.position = "absolute";
		canvas.style.inset = "0";
		canvas.style.width = "100%";
		canvas.style.height = "100%";
		canvas.style.display = "block";
		canvas.style.visibility = "hidden";
		canvas.addEventListener("webglcontextlost", this.onContextLost);
		options.host.appendChild(canvas);
		const sceneId = resolveMachiSceneId(options.tuning, options.song.seed);
		this.blend = new MachiColorBlend(resolveMachiPalette(options.theme, options.song.seed, MACHI_SCENES[sceneId].resolveArt));
		this.materials = new MachiMaterials(this.blend, this.snow);
		this.lightningTimes = buildMachiLightningTimes(options.song.lines);
		this.environmentTarget = this.resolveEnvironmentTarget();
		this.environment = createMachiEnvironmentState(this.environmentTarget);
		this.look = resolveMachiEnvironmentLook(this.environment);
		this.ground = new MachiGround(this.materials, this.blend, this.snow);
		const quality = this.renderQuality;
		this.skyLights = new MachiSkyLights(this.blend, quality.shadowMapSize);
		this.scene.add(this.skyLights.group);
		this.reflection = new MachiReflection(.06, quality.reflectionScale || .3);
		this.ground.uniforms.uReflection.value = this.reflection.target.texture;
		this.ground.setReflections(quality.reflectionScale > 0);
		this.post = new MachiPost(this.renderer, this.scene, this.camera.camera, quality, options.transparent);
		this.scene.background = options.transparent ? null : this.sky.texture;
		this.camera.onCommit = (view) => this.options.onViewChange?.(view, this.stageId);
		this.camera.onWake = () => this.wake();
		this.camera.setMotion(options.tuning.motion, options.tuning.motionSpeed);
		this.resizeObserver = new ResizeObserver(this.onResize);
		this.resizeObserver.observe(options.host);
		this.resize(options.host.clientWidth, options.host.clientHeight);
		this.clock.paused = this.paused || this.staticMode;
	}
	/** 场景和着色器都好了：接上拖拽和时钟，画第一帧，开始循环。 */
	start() {
		this.holding = false;
		this.reportDegrade();
		if (!this.options.previewMode) this.camera.attach(this.renderer.domElement);
		this.clockTimer = window.setInterval(this.onClockCheck, CLOCK_CHECK_MS);
		this.renderFrame(performance.now());
		this.renderer.domElement.style.visibility = "";
		this.wake();
	}
	/** 招牌要的东西：歌、主题、调色板、字体、图标。 */
	sceneContent(palette = resolveMachiPalette(this.theme, this.song.seed, MACHI_SCENES[this.stageId].resolveArt)) {
		return {
			song: this.song,
			theme: this.theme,
			palette,
			font: {
				stack: resolveThemeFontStack(this.theme),
				weight: resolveThemeFontWeight(this.theme, 700)
			},
			icons: resolveLucideIconNames(this.theme.lyricsIcons),
			fallbacks: this.options.fallbackIcons
		};
	}
	/** 建场景（或换场景：先拆旧的）：几何、灯、招牌进场景树，湿地面、天气、镜头取景、倒影平面跟着换。同步做完（预览、调试钩子）。 */
	mountScene(id) {
		this.buildStage(id);
		this.fillStage();
	}
	/**
	* 起步和换场景：建场景、让出一次主线程、画招牌，再把这一帧要用的着色器交给 GPU 编、等它们编好。
	* 中途运行时被拆了返回 false（不抛错）；signal 中止时抛 AbortError。
	*/
	async loadScene(id, signal = this.lifetime.signal) {
		this.buildStage(id);
		await yieldToMain();
		if (this.disposed) return false;
		throwIfAborted(signal);
		this.fillStage();
		await yieldToMain();
		if (this.disposed) return false;
		throwIfAborted(signal);
		this.compilePrograms();
		await waitForPrograms(this.renderer, signal);
		if (this.disposed) return false;
		reportBrokenPrograms(this.renderer);
		return true;
	}
	/**
	* 把这一帧会用到的着色器都交给 GPU 去编（不等结果）：主场景画进后处理的 HDR 目标，倒影画进倒影目标（只有 REFLECT 图层，
	* 不带灯），后处理各道 pass 按各自的目标。都要和真正画时同一个目标，不然编出的变体用不上（programWarmup.ts）。
	*/
	compilePrograms() {
		const camera = this.camera.camera;
		compileInto(this.renderer, this.post.sceneTarget, this.scene, camera, this.scene, (object) => object.layers.test(camera.layers));
		if (this.renderQuality.reflectionScale > 0) this.reflection.compile(this.renderer, this.scene);
		this.post.compile();
	}
	/** 拆旧场景、建新场景的几何、灯和天气（招牌在 fillStage 里画）。 */
	buildStage(id) {
		if (this.stage) {
			this.stage.dispose();
			this.weather.group.removeFromParent();
			this.weather.dispose();
		}
		const definition = MACHI_SCENES[id];
		const palette = resolveMachiPalette(this.theme, this.song.seed, definition.resolveArt);
		this.blend.setTarget(palette, !this.stage || this.staticMode);
		this.stageId = id;
		this.songChangedWhileBuilding = false;
		this.stageContext = {
			materials: new MachiMaterials(this.blend, this.snow, id),
			blend: this.blend,
			geometryCache: /* @__PURE__ */ new Map(),
			song: this.song,
			previewMode: this.options.previewMode,
			invalidateShadows: () => this.skyLights.invalidateShadows()
		};
		const stage = definition.create(this.stageContext);
		this.stage = stage;
		stage.surfaces.road.forEach((surface) => {
			surface.material = this.ground.asphalt;
		});
		stage.surfaces.lot.forEach((surface) => {
			surface.material = this.ground.concrete;
		});
		this.ground.uniforms.uPuddleOffset.value.set(stage.puddles.offset[0], stage.puddles.offset[1]);
		this.ground.uniforms.uPuddleAmount.value = stage.puddles.amount;
		this.scene.add(stage.root);
		this.weather = new MachiWeather(this.stageContext.materials, this.blend, stage.weather, this.options.previewMode ? {
			rain: 800,
			splash: 160,
			snow: 500
		} : {
			rain: 2e3,
			splash: 560,
			snow: 1400
		});
		this.scene.add(this.weather.group);
		setMachiSnowRoofs(this.snow, stage.weather.roofs);
		this.atmosphere.wind.set(Math.sin(stage.weather.windYaw), Math.cos(stage.weather.windYaw)).multiplyScalar(.06);
		this.reflection.planeY = stage.reflectionPlaneY;
		this.camera.setFraming(stage.framing, this.customView(id));
	}
	/** 新场景画上招牌（歌、主题、调色板、字体、图标），颜色同步一次，报出换上了哪个场景。 */
	fillStage() {
		const id = this.stageId;
		reportMachiShownScene(this, id);
		this.options.onSceneShown?.(id);
		this.stage.setContent(this.sceneContent());
		this.boardTarget = null;
		this.environmentDirty = true;
		this.syncColors();
		this.skyLights.invalidateShadows();
		this.wantsFrame = true;
	}
	/**
	* 换场景：先淡出，在黑场里拆旧建新、等新场景的着色器在后台编好（loadScene，期间不出帧），再淡入。
	* 正在黑场里建的时候又要换：记下来，建完接着建。预览和调试钩子直接同步换。
	*/
	requestScene(id, immediate = this.options.previewMode) {
		if (immediate && this.fadePhase !== "building") {
			this.pendingScene = null;
			this.fadePhase = "idle";
			this.fade = 1;
			this.mountScene(id);
			this.compilePrograms();
			return;
		}
		this.pendingScene = id;
		if (this.fadePhase === "building") return;
		this.fadePhase = "out";
		this.wantsFrame = true;
		this.wake();
	}
	/** 黑场里换场景：建完若又有要换的就接着建，最后淡入。 */
	async switchScene() {
		try {
			await yieldToMain();
			while (this.pendingScene && !this.disposed) {
				const id = this.pendingScene;
				this.pendingScene = null;
				if (!await this.loadScene(id)) return;
			}
		} catch (error) {
			if (this.disposed) return;
			console.warn("[Machi] scene switch failed", error);
			this.pendingScene = null;
		}
		if (this.disposed) return;
		if (this.songChangedWhileBuilding) {
			this.songChangedWhileBuilding = false;
			const palette = resolveMachiPalette(this.theme, this.song.seed, MACHI_SCENES[this.stageId].resolveArt);
			this.blend.setTarget(palette, this.staticMode);
			this.stage.swapSong(this.song, this.sceneContent(palette));
			this.boardTarget = null;
		}
		this.fadePhase = "in";
		this.wantsFrame = true;
		this.wake();
	}
	/** 推进淡出淡入（真实时间，暂停时也走完）；淡到黑时建新场景。 */
	stepFade(delta) {
		const step = Math.min(delta, 1 / 30);
		if (this.fadePhase === "out") {
			this.fade = Math.max(0, this.fade - step / SCENE_FADE_OUT);
			if (this.fade === 0) {
				if (this.pendingScene) {
					this.fadePhase = "building";
					this.switchScene();
				} else this.fadePhase = "in";
			}
		} else if (this.fadePhase === "in") {
			this.fade = Math.min(1, this.fade + step / SCENE_FADE_IN);
			if (this.fade === 1) this.fadePhase = "idle";
		}
	}
	/** 某个场景的自定义视角；默认视角时是 null。 */
	customView(id) {
		return this.tuning.camera === "custom" ? this.tuning.views[id] : null;
	}
	/** 正在画的场景，或淡出后马上要换上的场景。 */
	get targetSceneId() {
		return this.pendingScene ?? this.stageId;
	}
	resize(width, height) {
		const w = Math.max(1, Math.round(width));
		const h = Math.max(1, Math.round(height));
		this.size = {
			width: w,
			height: h
		};
		this.renderer.setSize(w, h, false);
		this.camera.setAspect(w, h);
		this.post.setSize();
		this.reflection.setSize(w * this.pixelRatio, h * this.pixelRatio);
		this.wantsFrame = true;
	}
	/** 画质设置 + 自动降级的格数 → 实际用的渲染参数。 */
	resolveQuality(degrade = this.degrade) {
		return resolveMachiRenderQuality(this.tuning.quality, {
			degrade,
			devicePixelRatio: window.devicePixelRatio || 1,
			previewMode: this.options.previewMode,
			global: this.globalQuality
		});
	}
	/** 把画质用上：DPR、倒影、阴影、后处理（MSAA、抗锯齿、bloom / 光条、景深离焦层）。改设置与自动降级都走这里。 */
	applyQuality() {
		const quality = this.resolveQuality();
		this.renderQuality = quality;
		this.pixelRatio = quality.pixelRatio;
		this.renderer.setPixelRatio(quality.pixelRatio);
		if (quality.reflectionScale > 0) this.reflection.setScale(quality.reflectionScale, this.size.width * quality.pixelRatio, this.size.height * quality.pixelRatio);
		this.ground.setReflections(quality.reflectionScale > 0);
		this.skyLights.setShadowMapSize(quality.shadowMapSize);
		this.post.setQuality(quality);
		this.resize(this.size.width, this.size.height);
		this.frameTimes.length = 0;
		this.degradeState = {
			...this.degradeState,
			slowChecks: 0
		};
		this.settleUntil = performance.now() + DEGRADE_SETTLE_MS;
		this.reportDegrade();
		this.wake();
	}
	/** 帧时一直偏高就在用户那套画质之下再压一格（engine/quality.ts 的顺序），只降不升；自动降级关着时不管。 */
	adaptQuality(now) {
		if (this.options.previewMode || !this.tuning.quality.adaptive) return;
		if (isGpuAnalysisActive(now)) this.analysisSeenAt = now;
		if (Number.isNaN(this.settleUntil)) this.settleUntil = now + DEGRADE_SETTLE_MS;
		if (now < this.settleUntil || this.clock.paused || document.visibilityState !== "visible" || now - this.analysisSeenAt < DEGRADE_WINDOW_MS) {
			this.frameTimes.length = 0;
			if (this.degradeState.slowChecks !== 0) this.degradeState = {
				...this.degradeState,
				slowChecks: 0
			};
			this.qualityCheckedAt = now;
			return;
		}
		if (now - this.qualityCheckedAt < DEGRADE_WINDOW_MS || this.frameTimes.length < 60) return;
		this.qualityCheckedAt = now;
		const { screen } = window;
		const frameRate = useVisualizerSettingsStore.getState().visualizerFrameRate;
		const screenKey = `${screen.width}x${screen.height}@${window.devicePixelRatio}:${screen.availLeft ?? 0},${screen.availTop ?? 0}|${frameRate}`;
		if (screenKey !== this.degradeScreen) {
			const changed = this.degradeScreen !== "";
			this.degradeScreen = screenKey;
			this.degradeState = createMachiDegradeState();
			if (changed) {
				this.frameTimes.length = 0;
				return;
			}
		}
		const { state, degrade, average, threshold } = stepMachiDegrade(this.degradeState, this.frameTimes);
		this.degradeState = state;
		if (!degrade) return;
		if (this.resolveQuality(this.degrade + 1).degrade <= this.renderQuality.degrade) return;
		this.degrade += 1;
		this.applyQuality();
		console.info(`[Machi] frame time ${average.toFixed(1)} ms (threshold ${threshold.toFixed(1)} ms), degraded ${this.degrade} step(s)`);
	}
	/**
	* 天空、天光、月光 / 太阳的颜色按环境推：夜、黄昏、白天三套之间插值（换时间时经过黄昏，像日落日出），
	* 阴天往灰里拉，积雪时地面反上来的光更亮。结果盖在调色板的同名键上（MachiColorBlend.setDerived）。
	*/
	applyEnvironmentColors() {
		const { daylight, snowCover } = this.environment;
		const { overcast } = this.look;
		const color = this.scratchColor;
		const other = this.scratchColorB;
		const dusk = MACHI_DAYLIGHT.dusk;
		[
			"skyTop",
			"skyBottom",
			"hemiSky",
			"hemiGround",
			"moon"
		].forEach((key) => {
			if (daylight <= dusk) lerpColor(color, this.blend.raw(key), this.blend.raw(`${key}Dusk`), daylight / dusk);
			else lerpColor(color, this.blend.raw(`${key}Dusk`), this.blend.raw(`${key}Day`), (daylight - dusk) / (1 - dusk));
			const luminance = color.r * .2126 + color.g * .7152 + color.b * .0722;
			other.setRGB(luminance, luminance, luminance).multiplyScalar(key === "moon" ? 1 : .9 + .35 * daylight);
			color.lerp(other, overcast * (key === "moon" ? .45 : .7));
			if (key === "hemiGround") color.lerp(other.setRGB(.55, .6, .7).multiplyScalar(.35 + .65 * daylight), snowCover * .5);
			this.blend.setDerived(key, color);
		});
	}
	/** 插值后的颜色写回材质、灯、天空、场景。 */
	syncColors() {
		this.applyEnvironmentColors();
		this.materials.syncColors();
		this.skyLights.sync();
		this.sky.paint(this.blend.get("skyTop"), this.blend.get("skyBottom"));
		this.ground.syncColors();
		this.weather.syncColors();
		this.stage.syncColors();
	}
	wake() {
		if (this.disposed || this.raf || this.holding || this.fadePhase === "building") return;
		this.clock.resync();
		this.raf = requestAnimationFrame(this.frame);
	}
	stopLoop() {
		if (this.raf) cancelAnimationFrame(this.raf);
		this.raf = 0;
	}
	/** 推进一帧并画出来。 */
	renderFrame(now) {
		this.clock.tick(now);
		this.wantsFrame = false;
		if (this.lastFrameAt > 0) {
			const interval = now - this.lastFrameAt;
			if (interval > 0 && interval < 100) {
				this.frameTimes.push(interval);
				if (this.frameTimes.length > 120) this.frameTimes.shift();
			}
		}
		this.lastFrameAt = now;
		this.stepFade(this.clock.realDelta);
		this.camera.update(this.clock.realDelta, this.clock.delta);
		this.stepEnvironment(this.clock.realDelta);
		if (this.blend.step(this.clock.realDelta) || this.environmentDirty) {
			this.environmentDirty = false;
			this.syncColors();
			this.wantsFrame = true;
		}
		this.direct();
		this.renderer.info.reset();
		if (this.skyLights.moon.shadow.needsUpdate) this.renderer.shadowMap.needsUpdate = true;
		const camera = this.camera.camera;
		if (this.environment.wetness > .02 && this.renderQuality.reflectionScale > 0) {
			this.reflection.render(this.renderer, this.scene, camera);
			this.ground.uniforms.uReflectMatrix.value.copy(this.reflection.textureMatrix);
		}
		const pixelWorldSize = (camera.top - camera.bottom) / camera.zoom / Math.max(1, this.size.height * this.pixelRatio);
		const zoom = camera.zoom / this.camera.defaultView.zoom;
		this.post.render(pixelWorldSize, this.camera.focusDistance, this.atmosphere, {
			focus: this.focusDepth(),
			...resolveMachiLens(this.tuning, zoom),
			aberration: .014,
			vignette: .55,
			grain: .032,
			fade: this.fade
		});
		this.adaptQuality(now);
		const programCount = this.renderer.info.programs?.length ?? 0;
		if (programCount !== this.checkedProgramCount) {
			this.checkedProgramCount = programCount;
			reportBrokenPrograms(this.renderer);
		}
		this.lastCalls = this.renderer.info.render.calls;
		this.lastTriangles = this.renderer.info.render.triangles;
		this.camera.rendered();
	}
	/** 设置 + 歌（自动天气按 seed）+ 本地时钟（自动时间）→ 环境目标。 */
	resolveEnvironmentTarget() {
		return resolveMachiEnvironmentTarget(resolveMachiDaylight(this.tuning.timeOfDay, /* @__PURE__ */ new Date()), resolveMachiWeatherKind(this.tuning.weather, this.song.seed));
	}
	/** 目标变了（设置、换歌、钟走到了黄昏）：静态模式直接跳过去，否则渐变。 */
	refreshEnvironmentTarget(immediate = this.staticMode) {
		this.environmentTarget = this.resolveEnvironmentTarget();
		if (immediate) {
			this.environment = createMachiEnvironmentState(this.environmentTarget);
			this.look = resolveMachiEnvironmentLook(this.environment);
			this.skyLights.invalidateShadows();
		}
		this.environmentDirty = true;
		this.wantsFrame = true;
		this.wake();
	}
	/** 环境按真实时间追目标（暂停时也走完，设置改了能看到结果）；没在变就什么都不做。 */
	stepEnvironment(delta) {
		const next = stepMachiEnvironment(this.environment, this.environmentTarget, Math.min(delta, .1));
		if (sameMachiEnvironment(next, this.environment)) return;
		this.environment = next;
		this.look = resolveMachiEnvironmentLook(next);
		this.environmentDirty = true;
		if (next.daylight === this.environmentTarget.daylight) this.skyLights.settleShadows();
	}
	/** 环境还在渐变：暂停时也要继续出帧。 */
	get environmentMoving() {
		const target = this.environmentTarget;
		const state = this.environment;
		return state.daylight !== target.daylight || state.rain !== target.rain || state.snow !== target.snow || state.fog !== target.fog || state.wetness !== Math.max(target.rain, target.fog * .35) || state.snowCover !== target.snow;
	}
	/** 按歌曲时间决定牌面、副歌、闪电；按氛围时钟决定闪烁；音频包络平滑；场景推一步。 */
	direct() {
		const songTime = this.options.currentTime.get();
		const beat = this.stepBeat(songTime);
		const lines = this.song.lines;
		const target = this.showText ? resolveMachiBoardTarget(lines, songTime) : { kind: "card" };
		const targetChanged = !sameBoardTarget(this.boardTarget, target);
		let preheat = null;
		if (targetChanged) {
			this.boardTarget = target;
			this.wantsFrame = true;
		} else if (target.kind === "line" && !this.clock.paused) {
			const next = lines[target.index + 1];
			if (next && next.startTime - songTime < PREHEAT_LEAD_SECONDS) preheat = {
				kind: "line",
				index: target.index + 1
			};
		}
		const chorusTarget = resolveMachiChorus(lines, target);
		this.chorus += (chorusTarget - this.chorus) * (1 - Math.exp(-this.clock.delta * 2.5));
		if (this.staticMode) this.chorus = chorusTarget;
		const audio = this.clock.paused ? this.audio.step(0, 0) : this.audio.step(this.options.audioPower.get(), this.clock.delta);
		const flicker = this.staticMode ? 1 : resolveMachiFlicker(this.clock.elapsed, this.song.seed);
		const intensity = INTENSITY_SCALE[this.theme.animationIntensity] ?? 1;
		const environment = this.environment;
		const look = this.look;
		const rain = environment.rain * (.62 + .22 * audio + .12 * this.chorus) * intensity;
		const camera = this.camera.camera;
		const pixelsPerUnit = this.size.height * this.pixelRatio / ((camera.top - camera.bottom) / camera.zoom);
		this.weather.update({
			time: this.clock.elapsed,
			rain,
			snow: environment.snow * (.75 + .25 * intensity),
			wetness: environment.wetness,
			glint: 1 - .9 * environment.daylight,
			pixelsPerUnit
		});
		const lightning = this.staticMode || environment.rain < .5 ? 0 : resolveMachiLightning(this.lightningTimes, songTime) * environment.rain;
		this.skyLights.update({
			daylight: environment.daylight,
			sunIntensity: look.sunIntensity,
			hemiIntensity: look.hemiIntensity,
			flash: lightning
		});
		this.post.setGlow(look.bloom * beat.bloom, look.streaks);
		const atmosphere = this.atmosphere;
		atmosphere.lightning = lightning;
		atmosphere.time = this.clock.elapsed;
		const skyBottom = this.blend.get("skyBottom");
		atmosphere.mistColor.copy(skyBottom).multiplyScalar(1.35 - .4 * environment.daylight);
		atmosphere.mistAmount = look.mist + .06 * Math.min(1, rain);
		lerpColor(this.scratchColor, skyBottom, this.blend.get("moon"), .25).multiplyScalar(.7);
		this.scratchColorB.copy(skyBottom).lerp(WHITE, .55 - .25 * look.overcast).multiplyScalar(.55);
		atmosphere.cloudColor.copy(this.scratchColor).lerp(this.scratchColorB, environment.daylight);
		atmosphere.cloudAmount = look.clouds;
		atmosphere.stars = look.stars;
		atmosphere.haze = look.haze;
		this.ground.uniforms.uTime.value = this.clock.elapsed;
		this.ground.uniforms.uRain.value = environment.rain > .02 ? Math.min(1, .45 + .5 * rain) : 0;
		this.ground.uniforms.uWet.value = environment.wetness;
		this.snow.uMachiSnow.value = environment.snowCover;
		this.snow.uMachiWet.value = environment.wetness;
		this.snow.uMachiViewUp.value.set(0, 1, 0).transformDirection(camera.matrixWorldInverse);
		this.stage.direct({
			songTime,
			ambientTime: this.clock.elapsed,
			delta: this.clock.delta,
			staticMode: this.staticMode,
			immediate: this.staticMode || this.clock.paused,
			showText: this.showText,
			seed: this.song.seed,
			lines,
			target,
			targetChanged,
			preheat,
			chorus: this.chorus,
			audio,
			flicker,
			rain,
			trafficChance: TRAFFIC_CHANCE[this.theme.animationIntensity] ?? .6,
			environment,
			look,
			pixelsPerUnit,
			atmosphere,
			beat
		});
	}
	/**
	* 智能动感模式：霓虹随拍读整张节拍表、鼓点效果读这首歌的鼓点，都按听到的时间取；涟漪交给地面。
	* 静态模式、暂停（停在霓虹或大屏亮到一半的那帧不留着）、效果关着、拍点 / 鼓点还没有时都是常态值。
	* 没开智能动感模式时，开着「模拟节拍」就让霓虹随拍和大屏闪拍按氛围时钟上的固定节拍走（engine/beatFx.ts 的
	* MACHI_BEAT.steady），关着就是常态值。
	*/
	stepBeat(songTime) {
		const beat = resetMachiBeatFrame(this.beat);
		const idle = this.clock.paused;
		const focus = this.stage.focusPoint;
		if (!smartBeatActive(useVisualizerSettingsStore.getState().smartBeat)) {
			resolveMachiDrumRipples(null, 0, 0, this.kickRings);
			this.ground.setKicks(focus.x, focus.z, this.kickRings);
			if (idle || !this.tuning.simulatedBeat) return beat;
			resolveMachiSteadyNeonPulse(this.clock.elapsed, 1, beat);
			resolveMachiSteadyScreenFlash(this.clock.elapsed, 1, beat);
			return beat;
		}
		const neonStrength = idle ? 0 : getBeatEffectStrength(BEAT_EFFECT_IDS.machiNeonPulse);
		const rippleStrength = idle ? 0 : getBeatEffectStrength(BEAT_EFFECT_IDS.machiDrumRipple);
		const flashStrength = idle ? 0 : getBeatEffectStrength(BEAT_EFFECT_IDS.machiScreenFlash);
		const heard = getBeatFxHeard();
		const time = heard.time ?? songTime;
		if (neonStrength > 0 && isBeatFxReady()) resolveMachiNeonPulse(getBeatFxEvents(), time, neonStrength, getBeatFxTrackScale(), beat);
		let hits = null;
		if (rippleStrength > 0 || flashStrength > 0) hits = machiDrumHitsAt(this.debugDrumHits ?? getDrumHits(heard.key), time);
		beat.thump = resolveMachiDrumRipples(hits, time, rippleStrength, this.kickRings) * (1 - machiRippleWetness(this.environment.wetness));
		resolveMachiScreenFlash(hits, time, flashStrength, beat);
		this.ground.setKicks(focus.x, focus.z, this.kickRings);
		return beat;
	}
	/** 主题 / 歌换了：按目标调色板、字体、图标重画招牌。 */
	repaintSigns() {
		window.clearTimeout(this.signRepaintTimer);
		this.signRepaintTimer = 0;
		this.stage.setContent(this.sceneContent());
		this.boardTarget = null;
		this.wantsFrame = true;
	}
	swapSong(song) {
		const seedChanged = song.seed !== this.song.seed;
		this.song = song;
		this.lightningTimes = buildMachiLightningTimes(song.lines);
		this.refreshEnvironmentTarget();
		const sceneId = resolveMachiSceneId(this.tuning, song.seed);
		if (sceneId !== this.targetSceneId || seedChanged && this.stage.rebuildsForSeed) this.requestScene(sceneId);
		else if (this.fadePhase === "building") this.songChangedWhileBuilding = true;
		else if (!this.pendingScene) {
			const palette = resolveMachiPalette(this.theme, song.seed, MACHI_SCENES[sceneId].resolveArt);
			this.blend.setTarget(palette, this.staticMode);
			this.stage.swapSong(song, this.sceneContent(palette));
			this.boardTarget = null;
		}
		this.wantsFrame = true;
		this.wake();
	}
	setTheme(theme) {
		const signature = themeKey(theme);
		this.theme = theme;
		if (signature === this.themeSignature) return;
		this.themeSignature = signature;
		this.blend.setTarget(resolveMachiPalette(theme, this.song.seed, MACHI_SCENES[this.stageId].resolveArt), this.staticMode);
		if (this.staticMode) this.syncColors();
		window.clearTimeout(this.signRepaintTimer);
		this.signRepaintTimer = window.setTimeout(() => {
			if (this.disposed) return;
			this.repaintSigns();
			this.wake();
		}, SIGN_REPAINT_DEBOUNCE_MS);
		this.wake();
	}
	/** 对焦深度（离镜头的距离）：画面中心、歌词屏，或画面中心往前往后挪。 */
	focusDepth() {
		const tuning = this.tuning;
		if (tuning.focus === "lyrics") return this.camera.depthOf(this.stage.focusPoint);
		const center = this.camera.focusDistance;
		return tuning.focus === "manual" ? center + tuning.focusOffset : center;
	}
	/** 设置变了：场景不同就换场景；时间、天气渐变到新目标；镜头换到这个场景的新视角、开关运镜；景深下一帧就用新值。 */
	setTuning(tuning) {
		const previous = this.tuning;
		if (previous === tuning) return;
		this.tuning = tuning;
		if (previous.scene !== tuning.scene) {
			const sceneId = resolveMachiSceneId(tuning, this.song.seed);
			if (sceneId !== this.targetSceneId) this.requestScene(sceneId);
		}
		if (previous.timeOfDay !== tuning.timeOfDay || previous.weather !== tuning.weather) this.refreshEnvironmentTarget();
		this.camera.setCustom(this.customView(this.stageId));
		this.camera.setMotion(tuning.motion, tuning.motionSpeed);
		if (qualityKey(previous.quality) !== qualityKey(tuning.quality)) {
			this.degrade = 0;
			this.degradeState = {
				...this.degradeState,
				degradedAverage: 0
			};
			this.applyQuality();
		}
		this.wantsFrame = true;
		this.wake();
	}
	/** 全局挡位改了：画质里跟随全局的两项跟着变，自动降级从头算（和改了画质设置一样）；两项都没跟随全局时什么也不变。 */
	setRenderQuality(renderQuality) {
		const previous = this.globalQuality;
		if (previous.scale === renderQuality.scale && previous.antialias === renderQuality.antialias) return;
		this.globalQuality = renderQuality;
		const { renderScale, antialias } = this.tuning.quality;
		if (renderScale !== "global" && antialias !== "global") return;
		this.degrade = 0;
		this.degradeState = {
			...this.degradeState,
			degradedAverage: 0
		};
		this.applyQuality();
	}
	/** 报出自动降级压了几格（面板上看）；预览不降级，不报，免得盖住播放页那个。 */
	reportDegrade() {
		if (!this.options.previewMode) reportMachiDegrade(this, this.renderQuality.degrade);
	}
	setPaused(paused) {
		this.paused = paused;
		this.clock.paused = this.paused || this.staticMode;
		this.wake();
	}
	setStaticMode(staticMode) {
		this.staticMode = staticMode;
		if (staticMode) this.refreshEnvironmentTarget(true);
		this.clock.paused = this.paused || this.staticMode;
		this.wake();
	}
	setShowText(showText) {
		if (this.showText === showText) return;
		this.showText = showText;
		this.boardTarget = null;
		this.wantsFrame = true;
		this.wake();
	}
	/** 暂停时外面要求补一帧（拖进度条、换行）。 */
	renderOnce() {
		this.wantsFrame = true;
		this.wake();
	}
	installDebugHook() {
		window.__machiDebug = {
			setView: (azimuthDeg, elevationDeg, zoom) => {
				this.camera.placeAt({
					azimuth: azimuthDeg * DEG,
					elevation: elevationDeg * DEG,
					zoom: zoom ?? this.camera.defaultView.zoom
				});
				this.renderFrame(performance.now());
			},
			resetView: () => {
				this.camera.placeAtRest();
				this.renderFrame(performance.now());
			},
			cameraOffset: () => this.camera.offset(),
			renderAt: (songSeconds, ambientSeconds) => {
				this.options.currentTime.set(songSeconds);
				if (ambientSeconds !== void 0) this.clock.elapsed = ambientSeconds;
				this.renderFrame(performance.now());
			},
			nextCar: (from) => this.stage.nextCar?.(from, this.song.seed, TRAFFIC_CHANCE[this.theme.animationIntensity] ?? .6) ?? null,
			setTuning: (patch, transition = false) => {
				const sceneId = resolveMachiSceneId({
					...this.tuning,
					...patch
				}, this.song.seed);
				if (!transition && sceneId !== this.targetSceneId) this.requestScene(sceneId, true);
				this.setTuning({
					...this.tuning,
					...patch
				});
				if (!transition) this.refreshEnvironmentTarget(true);
				this.renderFrame(performance.now());
			},
			environment: () => ({ ...this.environment }),
			setDrumHits: (hits) => {
				this.debugDrumHits = hits;
				this.renderFrame(performance.now());
			},
			stats: () => {
				const average = this.frameTimes.length ? this.frameTimes.reduce((sum, value) => sum + value, 0) / this.frameTimes.length : 0;
				return {
					scene: this.stageId,
					daylight: Math.round(this.environment.daylight * 100) / 100,
					weather: resolveMachiWeatherKind(this.tuning.weather, this.song.seed),
					calls: this.lastCalls,
					triangles: this.lastTriangles,
					geometries: this.renderer.info.memory.geometries,
					textures: this.renderer.info.memory.textures,
					programs: this.renderer.info.programs?.length ?? 0,
					frameMs: Math.round(average * 100) / 100,
					pixelRatio: this.pixelRatio,
					antialias: this.renderQuality.antialias,
					samples: this.renderQuality.samples,
					degrade: this.renderQuality.degrade,
					showText: this.showText ? 1 : 0
				};
			},
			runtime: this
		};
	}
	destroy() {
		if (this.disposed) return;
		this.disposed = true;
		this.lifetime.abort();
		this.stopLoop();
		window.clearTimeout(this.signRepaintTimer);
		window.clearInterval(this.clockTimer);
		this.resizeObserver.disconnect();
		this.camera.dispose();
		withdrawMachiShownScene(this);
		withdrawMachiDegrade(this);
		const canvas = this.renderer.domElement;
		canvas.removeEventListener("webglcontextlost", this.onContextLost);
		this.stage?.dispose();
		this.weather?.dispose();
		this.materials.dispose();
		this.skyLights.dispose();
		this.reflection.dispose();
		this.post.dispose();
		this.sky.dispose();
		this.renderer.dispose();
		this.renderer.forceContextLoss();
		canvas.remove();
		if (window.__machiDebug?.runtime === this) delete window.__machiDebug;
	}
};
//#endregion
export { MachiRuntime };
