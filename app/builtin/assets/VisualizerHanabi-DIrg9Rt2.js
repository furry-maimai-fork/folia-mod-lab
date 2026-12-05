const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/createHanabiPixiRuntime-C2fG9bjQ.js","assets/colorMix-18bH04yK.js","assets/motionSignals-RTRVfzYW.js","assets/playerBottomBarLayout-58U7Rkdx.js","assets/lyricRenderQuality-DBrYt9RT.js","assets/beatEffects-C9kXXtqz.js","assets/visualizerSeedHash-QUinXl6C.js","assets/graphemeTiming-IA4FA-oV.js","assets/stage-f8PooAmZ.js","assets/rolldown-runtime-DC62tzP2.js","assets/perf-Dc6Wi4c0.js","assets/react-DGJh82ui.js","assets/react-dom-CXSXGzSp.js","assets/urlBackground-DWGA5EF_.js","assets/db-BxgqjJGa.js","assets/storagePrimitives-BVqCqepy.js","assets/check-DGLiTBjh.js","assets/createLucideIcon-CIOTlMsf.js","assets/chevron-down-BCqrOXiB.js","assets/chevron-right-C3xAZ0-t.js","assets/info-CLhAkrCE.js","assets/urlBackground-D9fnbuF4.css","assets/audio-waveform-swrWTkEK.js","assets/camera-BoiwZa4p.js","assets/contrast-DL-xUR5x.js","assets/disc-3-hfhNK-mo.js","assets/download-CzDGnfCp.js","assets/eye-off-Bvp476xw.js","assets/face-slightly-smiling-VVcq4WW-.js","assets/frame-BQUj7hzI.js","assets/ghost-P-JN5gWf.js","assets/highlighter-BAdSwUuv.js","assets/image-plus-CKRnHNkP.js","assets/loader-circle-B8AH6Dma.js","assets/move-D2wZykwP.js","assets/orbit-zZEcNOib.js","assets/plus-BQJWhTJ4.js","assets/replace-huzx640U.js","assets/rotate-cw-w8BFIImW.js","assets/scan-BwfNe3Re.js","assets/scissors-BHUbIVxj.js","assets/separator-vertical-CQ3kaPRc.js","assets/sparkles-DnulpmEL.js","assets/spline--5ltWkE-.js","assets/text-align-start-DovdTEbB.js","assets/trash-BSaaCBVb.js","assets/upload-DvOqxpkz.js","assets/wand-sparkles-U0ZwvdVo.js","assets/x-TrZXFPXm.js","assets/visualizerModes-4mwLQU-i.js","assets/appPlaybackHelpers-CpKfgjXr.js","assets/renderHints-Pal4_3Wz.js","assets/drumHits-DiJovKUM.js","assets/tuningDefinition-WdjLuKm6.js","assets/estimatedLineTiming-B9rLgWda.js","assets/layout-XOiwsFxG.js","assets/rich-inline-D3f8ZuNR.js","assets/alternateText-DGBAkOyw.js","assets/subtitleTrackStyle-g20IPkUQ.js","assets/stage-bublVm5Q.css","assets/pixiFilterVertex-Dz5Ye0LT.js","assets/pixiDisplayResources-DebuT7OS.js","assets/pixiSongSwap-DVQSKkLr.js","assets/lucidePath2d-CSHW41a8.js","assets/bloomFilter-DcCemCgl.js"])))=>i.map(i=>d[i]);
import { n as __exportAll, r as __toESM } from "./rolldown-runtime-DC62tzP2.js";
import { t as __vitePreload } from "./perf-Dc6Wi4c0.js";
import { t as require_react } from "./react-DGJh82ui.js";
import { Mt as require_jsx_runtime, Nt as useTranslation } from "./urlBackground-DWGA5EF_.js";
import { r as getLineRenderEndTime } from "./renderHints-Pal4_3Wz.js";
import { l as resolveLyricAntialias } from "./lyricRenderQuality-DBrYt9RT.js";
import { t as createVisualizerRng } from "./visualizerSeedHash-QUinXl6C.js";
import { r as splitLyricGraphemes } from "./graphemeTiming-IA4FA-oV.js";
import { F as resolveThemeFontStack, G as segmentLyricWords, I as resolveThemeFontWeight, Q as loadLucideIcons } from "./stage-f8PooAmZ.js";
import { a as useVisualizerRuntime } from "./runtime-C_wMBAjk.js";
import { t as VisualizerShell } from "./VisualizerShell-Dx969IpE.js";
import { t as useLyricRenderQuality } from "./useLyricRenderQuality-D5GMSn2P.js";
import { t as VisualizerSubtitleOverlay } from "./VisualizerSubtitleOverlay-BzMiz8q4.js";
import { t as resolveSubtitleFontSizes } from "./subtitleFontSizes-DrbwP1Zd.js";
import { t as useVisualizerPixiHost } from "./pixiRuntimeHost-BtAVFHyY.js";
import { t as useVisualizerSongCommit } from "./songHandover-DcCWhlD9.js";
import { i as resolveParagraphGapThreshold, n as classifyParagraph, r as draftParagraphs, t as buildStructureLines } from "./paragraphStructure-1FkhI9cS.js";
//#region src/components/visualizer/hanabi/hanabiScreenBloom.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
/** 两段副歌之间空隙短于这么多秒就并成一段。 */
var CHORUS_MERGE_GAP = 1.5;
/** 副歌开始前多久开始亮、开始后多久亮满；结束前多久开始收、结束后多久收完（秒）。 */
var RAMP_IN_BEFORE = .5;
var RAMP_OUT_BEFORE = .2;
var RAMP_OUT_AFTER = .9;
/** 副歌行 → 副歌时段：一行从开始唱到下一行开始（最后一行到它的视觉结束），相邻的并起来。 */
var resolveHanabiChorusSpans = (lines) => {
	const spans = [];
	lines.forEach((line, index) => {
		if (!line.isChorus) return;
		const next = lines[index + 1];
		const endTime = next ? Math.max(line.startTime, next.startTime) : getLineRenderEndTime(line);
		const last = spans.at(-1);
		if (last && line.startTime - last.endTime < CHORUS_MERGE_GAP) last.endTime = Math.max(last.endTime, endTime);
		else spans.push({
			startTime: line.startTime,
			endTime
		});
	});
	return spans;
};
var smooth$1 = (value) => {
	const t = Math.min(1, Math.max(0, value));
	return t * t * (3 - 2 * t);
};
/** time 时刻的副歌权重 0..1（时段按时间排好）。 */
var resolveHanabiChorusWeight = (spans, time) => {
	let weight = 0;
	for (const span of spans) {
		if (time < span.startTime - RAMP_IN_BEFORE) break;
		if (time > span.endTime + RAMP_OUT_AFTER) continue;
		const rampIn = smooth$1((time - (span.startTime - RAMP_IN_BEFORE)) / .8);
		const rampOut = 1 - smooth$1((time - (span.endTime - RAMP_OUT_BEFORE)) / 1.1);
		weight = Math.max(weight, Math.min(rampIn, rampOut));
	}
	return weight;
};
/** 整体辉光 1 与副歌辉光 1 时 bloom 的强度（叠加）。 */
var HANABI_SCREEN_BLOOM = {
	base: .45,
	chorus: .9
};
/** 这一帧全屏 bloom 的强度；为 0 时运行时把 filter 摘掉（一个挂着不用的 filter 也要多一次整屏离屏渲染）。 */
var resolveHanabiScreenBloomStrength = (bloom, chorusBloom, chorusWeight) => Math.max(0, bloom) * HANABI_SCREEN_BLOOM.base + Math.max(0, chorusBloom) * HANABI_SCREEN_BLOOM.chorus * chorusWeight;
//#endregion
//#region src/components/visualizer/hanabi/timeline.ts
/** 边界前后上升的时长上限（秒）。 */
var RISE_BEFORE = .6;
var RISE_AFTER = .6;
/** 升空尾迹飞行时长。 */
var LAUNCH_DURATION = .45;
/** 文字入场比第一个字被唱到提前多少秒。 */
var ENTER_LEAD = .4;
/** 镜头内上漂：每秒约 3% 画面高度，整个镜头最多 15%。 */
var DRIFT_PER_SECOND = .03;
var DRIFT_MAX = .15;
/** 镜头之间的快转、上升的缓急：速度曲线是 (1 − u²)^n 的圆顶鼓包，n 越大两头越缓、中间甩得越快。 */
var SWING_SHARPNESS = 4;
/** 入场震动起势的时长（秒）：几帧之内震起来，不在一帧里跳。 */
var PUNCH_ATTACK = .05;
/** 镜头内一直在转的角速度上限（弧度 / 秒，约 11°/秒）与一个镜头里慢转最多转过的角度（约 49°）。 */
var SPIN_CRUISE = .2;
var SPIN_CRUISE_TOTAL = .85;
/** 边界快转在慢转之外再转过的角度：0.6–1.4 弧度（约 34°–80°）。 */
var SPIN_SWING_MIN = .6;
var SPIN_SWING_RANGE = .8;
/** 每个边界换向的概率。反着转时每个边界一半概率转回来，单元最后一个镜头一定转回起转的方向。 */
var SPIN_FLIP = .2;
var clamp$1 = (value, min, max) => Math.min(max, Math.max(min, value));
var smooth = (value) => {
	const t = clamp$1(value, 0, 1);
	return t * t * (3 - 2 * t);
};
/**
* 七次 smootherstep：两端速度、加速度、加加速度都为 0，速度曲线是一个圆顶的鼓包（140·t³(1 − t)³），中间没有折点。
* 拿它在两段运动之间过渡，接缝处位置、速度、加速度都连续；easeInOutCubic 与三次贝塞尔缓动都做不到这一点
* （前者中点处加速度从 +12 跳到 −12，后者两端加速度不为 0）。
*/
var easeSeptic = (value) => {
	const t = clamp$1(value, 0, 1);
	return t ** 4 * (35 + t * (-84 + t * (70 - 20 * t)));
};
/** easeSeptic 从 0 积到 t（t ∈ [0, 1]），积到 1 是 1/2。 */
var easeSepticIntegral = (t) => t ** 5 * (7 + t * (-14 + t * (10 - 2.5 * t)));
var binomial = (n, k) => {
	let result = 1;
	for (let i = 1; i <= k; i += 1) result = result * (n - k + i) / i;
	return result;
};
/** (1 − u²)^n 的原函数：Σ C(n, k)(−1)^k u^(2k+1) / (2k + 1)。 */
var SWING_TERMS = Array.from({ length: 5 }, (_, k) => binomial(SWING_SHARPNESS, k) * (-1) ** k / (2 * k + 1));
var swingPrimitive = (u) => {
	const u2 = u * u;
	let power = u;
	let sum = 0;
	for (const term of SWING_TERMS) {
		sum += term * power;
		power *= u2;
	}
	return sum;
};
var SWING_HALF = swingPrimitive(1);
/**
* 镜头之间的过渡缓动：速度是 (1 − u²)^SWING_SHARPNESS 的圆顶鼓包——起步与落定又缓又稳（两端速度、加速度都为 0），
* 中间一下甩过去，像 MG 里拉满影响度的缓入缓出，但接缝处不会顿一下。
*/
var easeSwing = (value) => .5 + swingPrimitive(2 * clamp$1(value, 0, 1) - 1) / (2 * SWING_HALF);
/**
* 一个单元的世界旋转安排：每个镜头中点时转到的角度（第一个为 0）与镜头内慢转的角速度，都乘 amount（tuning.spin）。
* 镜头内一直按 SPIN_CRUISE 慢转（镜头越长越慢，一个镜头最多转 SPIN_CRUISE_TOTAL）；相邻两个中点之间的角度差
* = 两边各半个镜头的慢转 + 边界快转再甩过去的 SPIN_SWING。从 direction 起转，偶尔换向，单元结束前一定转回来，
* 所以段落之间接上的总是同一个方向。
*/
var planSpin = (durations, options) => {
	const angles = [];
	const drift = [];
	let direction = options.direction;
	durations.forEach((duration, index) => {
		if (index > 0) {
			const last = index === durations.length - 1;
			const roll = options.random();
			if (direction !== options.direction ? last || roll < .5 : !last && roll < SPIN_FLIP) direction = -direction;
		}
		const cruise = direction * options.amount * Math.min(SPIN_CRUISE, SPIN_CRUISE_TOTAL / Math.max(duration, .5));
		drift.push(cruise);
		if (index === 0) {
			angles.push(0);
			return;
		}
		const swing = direction * options.amount * (SPIN_SWING_MIN + SPIN_SWING_RANGE * options.random());
		angles.push(angles[index - 1] + (drift[index - 1] * durations[index - 1] + cruise * duration) / 2 + swing);
	});
	return {
		angles,
		drift
	};
};
var buildTimeline = (shots, options) => {
	const { height, riseSpeed, motion } = options;
	const count = shots.length;
	const durationOf = (index) => Math.max(shots[index].endTime - shots[index].startTime, .05);
	const before = shots.map((_, index) => index === 0 ? 0 : Math.min(RISE_BEFORE, .45 * durationOf(index - 1)));
	const after = shots.map((_, index) => index === 0 ? 0 : Math.min(RISE_AFTER, .35 * durationOf(index)));
	const timings = [];
	let worldY = 0;
	shots.forEach((shot, index) => {
		if (index > 0) worldY -= clamp$1(shot.camera.rise, 0, 1.2) * riseSpeed * height;
		const boundary = shot.startTime;
		const sung = shot.firstSung ?? boundary;
		let enterAt = shot.isBridge ? boundary : Math.min(boundary, sung) - ENTER_LEAD;
		if (index > 0) enterAt = Math.max(enterAt, boundary - before[index], timings[index - 1].enterAt + .1);
		const duration = durationOf(index);
		timings.push({
			start: shot.startTime,
			end: shot.endTime,
			worldY,
			launchAt: enterAt - LAUNCH_DURATION,
			enterAt,
			exitAt: 0,
			exitDuration: 0,
			punchAt: enterAt + .08,
			riseIn: index === 0 ? null : {
				from: boundary - before[index],
				to: boundary + after[index]
			},
			drift: riseSpeed * height * Math.min(DRIFT_PER_SECOND, DRIFT_MAX / duration),
			spin: options.spinAngles?.[index] ?? 0,
			spinDrift: options.spinDrift?.[index] ?? 0
		});
	});
	timings.forEach((timing, index) => {
		const sungEnd = shots[index].lastSungEnd ?? timing.end;
		let exitAt;
		let exitDuration;
		if (index < count - 1) {
			const boundary = timing.end;
			exitAt = clamp$1(sungEnd, boundary - before[index + 1], boundary - .15);
			exitDuration = clamp$1(boundary + after[index + 1] - exitAt, .35, .9);
		} else if (options.exitStart != null) {
			exitAt = Math.min(Math.max(sungEnd, options.exitStart), options.unitEnd - .2);
			exitDuration = clamp$1(options.unitEnd - exitAt, .25, .7);
		} else {
			exitAt = options.unitEnd;
			exitDuration = .5;
		}
		timing.exitAt = Math.max(exitAt, timing.enterAt + .3);
		timing.exitDuration = exitDuration;
	});
	const shotAt = (time) => {
		let found = 0;
		for (let index = 0; index < count; index += 1) if (timings[index].start <= time) found = index;
		return found;
	};
	/**
	* 按镜头取值：上升窗口里用 easeSwing 在两个镜头之间过渡，其余时间取所在镜头的值。
	* 两边的值在窗口里都按各自的规律接着走（不在边界处钳住），接缝两端的速度、加速度就都是镜头里的。
	*/
	const blended = (time, value) => {
		for (let index = 1; index < count; index += 1) {
			const window = timings[index].riseIn;
			if (time >= window.from && time <= window.to) {
				const k = easeSwing((time - window.from) / Math.max(window.to - window.from, .001));
				return value(index - 1, time) + (value(index, time) - value(index - 1, time)) * k;
			}
		}
		return value(shotAt(time), time);
	};
	const target = (index, time) => {
		const timing = timings[index];
		return -timing.worldY + timing.drift * (time - (timing.start + timing.end) / 2);
	};
	const rise = (time) => count === 0 ? 0 : blended(time, target);
	const mids = timings.map((timing) => (timing.start + timing.end) / 2);
	const spinSteps = timings.map((timing, index) => {
		if (index === 0) return null;
		const previous = timings[index - 1];
		const window = timing.riseIn;
		const ramp = Math.max(window.to - window.from, .001);
		const from = mids[index - 1];
		/** 慢转部分从上一个镜头中点积到 time。 */
		const drift = (time) => {
			const x = (time - window.from) / ramp;
			const switched = x <= 0 ? 0 : x >= 1 ? ramp / 2 + (time - window.to) : ramp * easeSepticIntegral(x);
			return previous.spinDrift * (time - from) + (timing.spinDrift - previous.spinDrift) * switched;
		};
		const swing = timing.spin - previous.spin - drift(mids[index]);
		return (time) => previous.spin + drift(time) + swing * easeSwing((time - window.from) / ramp);
	});
	const spin = (time) => {
		if (count === 0) return 0;
		if (time <= mids[0]) return timings[0].spin + timings[0].spinDrift * (time - mids[0]);
		for (let index = 1; index < count; index += 1) if (time < mids[index]) return spinSteps[index](time);
		const last = timings[count - 1];
		return last.spin + last.spinDrift * (time - mids[count - 1]);
	};
	const pushOf = (index, time) => {
		const timing = timings[index];
		return 1 + shots[index].camera.push * smooth((time - timing.start) / Math.max(timing.end - timing.start, .05));
	};
	const rollOf = (index, time) => {
		const timing = timings[index];
		return shots[index].camera.roll * motion * Math.sin((time - timing.start) * .9 + index * 1.3);
	};
	const camera = (time) => {
		if (count === 0) return {
			scale: 1,
			rotation: 0,
			dx: 0,
			dy: 0
		};
		let scale = blended(time, pushOf);
		const rotation = blended(time, rollOf);
		let dx = 0;
		let dy = 0;
		for (let index = 0; index < count; index += 1) {
			const age = time - timings[index].punchAt;
			const punch = shots[index].camera.punch;
			if (age < 0 || age > .9 || punch <= 0 || shots[index].isBridge) continue;
			const amp = punch * motion * Math.exp(-age / .16) * smooth(age / PUNCH_ATTACK);
			dx += amp * .012 * height * Math.sin(age * 70 + index);
			dy += amp * .016 * height * Math.cos(age * 55 + index * 2);
			scale *= 1 + amp * .03;
		}
		return {
			scale,
			rotation,
			dx,
			dy
		};
	};
	return {
		shots: timings,
		rise,
		spin,
		shotAt,
		camera
	};
};
//#endregion
//#region src/components/visualizer/hanabi/hanabiTransitions.ts
var HANABI_TRANSITION_KINDS = [
	"ascend",
	"flash",
	"bloom"
];
/** 两端速度、加速度都为 0 的缓动（与镜头之间慢转换速度的是同一条）。 */
var ease = easeSeptic;
/**
* 从静止起步、越走越快，到 1 时正好变成匀速（速度 2、加速度 0）；超过 1 接着匀速走。
* 上升转场的旧画面过了边界还按这个速度继续往下滑、继续转着淡掉，不会在边界上一下停住。
*/
var launch = (p) => p <= 0 ? 0 : p >= 1 ? 1 + 2 * (p - 1) : p * p * p * (2 - p);
var frame = (partial) => ({
	alpha: 1,
	scale: 1,
	blur: 0,
	y: 0,
	rotation: 0,
	...partial
});
/** exit 的 progress 可以超过 1（边界之后还在淡出的旧段落）：上升接着走，闪白 / 开花停在终点。 */
var resolveFrame = (kind, phase, progress) => {
	const p = Math.max(0, phase === "exit" ? progress : Math.min(1, progress));
	if (kind === "ascend") {
		if (phase === "exit") {
			const e = launch(p);
			return frame({
				y: .32 * e,
				blur: 10 * Math.min(e, 1),
				alpha: 1 - .7 * ease((p - .5) / .5),
				rotation: .55 * e
			});
		}
		const k = launch(1 - p);
		return frame({
			y: -.26 * k,
			blur: 10 * k,
			alpha: 1 - .7 * k,
			rotation: -.5 * k
		});
	}
	if (kind === "flash") {
		const near = phase === "exit" ? ease(p) : 1 - ease(p);
		return frame({
			scale: 1 + .05 * near,
			blur: 9 * near * near,
			alpha: 1 - .55 * near * near,
			rotation: (phase === "exit" ? .12 : -.12) * near
		});
	}
	if (phase === "exit") {
		const e = ease(p);
		return frame({
			scale: 1 + .18 * e,
			blur: 5 * e,
			alpha: 1 - e,
			rotation: .3 * e
		});
	}
	const k = 1 - ease(p);
	return frame({
		scale: 1 - .08 * k,
		blur: 4 * k,
		alpha: 1 - k,
		rotation: -.25 * k
	});
};
var HANABI_TRANSITIONS = Object.fromEntries(HANABI_TRANSITION_KINDS.map((kind) => [kind, {
	kind,
	duration: (gap) => kind === "flash" ? Math.min(.5, Math.max(.28, gap > 0 ? gap * .4 : .35)) : Math.min(1.1, Math.max(.5, gap > 0 ? gap * .6 : .8)),
	enterClamp: kind === "flash" ? [.2, .45] : [.4, .9],
	resolveFrame: (phase, progress) => resolveFrame(kind, phase, progress)
}]));
/** 进入阶段的时长：上一段 transitionOut 窗口（startTime..endTime）的长度钳在转场的 enterClamp 里。 */
var resolveHanabiEnterDuration = (kind, startTime, endTime) => {
	const [min, max] = HANABI_TRANSITIONS[kind].enterClamp;
	return Math.max(min, Math.min(max, endTime - startTime));
};
/**
* 选转场：上升占一半（连续升空是这个模式的主线），另一半在闪白 / 开花里挑；不与上一次相同，按 (seed, 段落序号) 散列确定。
*/
var chooseHanabiTransition = (seed, paragraphIndex, previous) => {
	let hash = 0;
	for (const char of `${seed}:${paragraphIndex}:hanabi-transition`) hash = hash * 31 + char.charCodeAt(0) | 0;
	const roll = Math.abs(hash);
	if (previous !== "ascend" && roll % 2 === 0) return "ascend";
	const choices = HANABI_TRANSITION_KINDS.filter((kind) => kind !== previous && kind !== "ascend");
	return choices[(roll >> 1) % choices.length];
};
//#endregion
//#region src/components/visualizer/hanabi/hanabiRandom.ts
var createRng = createVisualizerRng;
//#endregion
//#region src/components/visualizer/hanabi/catalog.ts
/** 各种烟花的基准参数（组件槽换烟花种类时也用它）。 */
var BURST_PRESETS = {
	kiku: {
		count: 96,
		radius: .3,
		duration: 1.9,
		trail: .65,
		twinkle: .2
	},
	botan: {
		count: 84,
		radius: .26,
		duration: 1.4,
		trail: .1,
		twinkle: .1
	},
	yanagi: {
		count: 64,
		radius: .3,
		duration: 3.2,
		trail: .9,
		twinkle: .3
	},
	kamuro: {
		count: 110,
		radius: .36,
		duration: 3.6,
		trail: .95,
		twinkle: .55
	},
	senrin: {
		count: 72,
		radius: .22,
		duration: 1.7,
		trail: .3,
		twinkle: .45
	},
	ring: {
		count: 60,
		radius: .26,
		duration: 1.4,
		trail: .3,
		twinkle: .1
	},
	heart: {
		count: 60,
		radius: .2,
		duration: 1.6,
		trail: .2,
		twinkle: .2
	},
	star: {
		count: 55,
		radius: .2,
		duration: 1.6,
		trail: .2,
		twinkle: .3
	},
	palm: {
		count: 36,
		radius: .32,
		duration: 2.3,
		trail: .8,
		twinkle: .1
	},
	crossette: {
		count: 40,
		radius: .26,
		duration: 1.9,
		trail: .4,
		twinkle: .2
	},
	strobe: {
		count: 72,
		radius: .28,
		duration: 2.3,
		trail: .15,
		twinkle: 1
	},
	hachi: {
		count: 50,
		radius: .24,
		duration: 1.6,
		trail: .6,
		twinkle: .5
	},
	"willow-ring": {
		count: 100,
		radius: .34,
		duration: 2.8,
		trail: .7,
		twinkle: .3
	},
	mine: {
		count: 84,
		radius: .5,
		duration: 1.8,
		trail: .7,
		twinkle: .3
	}
};
Object.keys(BURST_PRESETS);
/** 某种烟花的基准 spec（colors 取调色板 sparks 的下标）。 */
var burstPreset = (kind, colors = [
	0,
	1,
	2
]) => ({
	kind,
	colors,
	...BURST_PRESETS[kind]
});
var burst = (kind, colors, patch = {}) => ({
	...burstPreset(kind, colors),
	...patch
});
/** 被唱到的字放的小烟花。 */
var small = (kind, colors, patch = {}) => ({
	...burstPreset(kind, colors),
	count: 14,
	radius: .05,
	duration: .8,
	...patch
});
var orn = (kind, placement, layer, patch = {}) => ({
	kind,
	placement,
	layer,
	density: .6,
	scale: 1,
	color: "accent",
	delay: 0,
	...patch
});
/** 文字区：离画面边缘至少 6%（内核的镜头畸变会把边缘 5% 推出画面）。 */
var REGIONS = {
	center: {
		cx: .5,
		cy: .5,
		w: .74,
		h: .34
	},
	centerHigh: {
		cx: .5,
		cy: .45,
		w: .72,
		h: .32
	},
	left: {
		cx: .42,
		cy: .56,
		w: .6,
		h: .34
	},
	right: {
		cx: .58,
		cy: .46,
		w: .6,
		h: .34
	},
	stagger: {
		cx: .5,
		cy: .5,
		w: .7,
		h: .46
	},
	diagonal: {
		cx: .5,
		cy: .5,
		w: .74,
		h: .5
	},
	scatter: {
		cx: .5,
		cy: .5,
		w: .78,
		h: .56
	},
	vertical: {
		cx: .5,
		cy: .5,
		w: .34,
		h: .72
	},
	verticalRight: {
		cx: .62,
		cy: .5,
		w: .3,
		h: .72
	},
	verticalSplit: {
		cx: .5,
		cy: .5,
		w: .46,
		h: .72
	},
	arc: {
		cx: .5,
		cy: .54,
		w: .74,
		h: .4
	},
	giant: {
		cx: .5,
		cy: .5,
		w: .8,
		h: .52
	},
	giantLeft: {
		cx: .44,
		cy: .52,
		w: .68,
		h: .5
	}
};
var REGION_OF_LAYOUT = {
	center: REGIONS.center,
	left: REGIONS.left,
	right: REGIONS.right,
	stagger: REGIONS.stagger,
	diagonal: REGIONS.diagonal,
	scatter: REGIONS.scatter,
	vertical: REGIONS.vertical,
	"vertical-split": REGIONS.verticalSplit,
	arc: REGIONS.arc
};
var family = (id, base, recipes) => recipes.map((recipe) => ({
	kind: recipe.kind,
	label: recipe.label,
	family: id,
	mood: recipe.mood,
	text: {
		...base.text,
		...recipe.text,
		layout: recipe.layout,
		block: recipe.block,
		enter: recipe.enter,
		sing: recipe.sing,
		exit: recipe.exit
	},
	region: recipe.region ?? REGION_OF_LAYOUT[recipe.layout],
	burst: recipe.burst,
	burstAt: recipe.burstAt ?? base.burstAt,
	sungBurst: recipe.sungBurst !== void 0 ? recipe.sungBurst : base.sungBurst,
	ornaments: recipe.ornaments,
	launch: recipe.launch ?? base.launch,
	palette: recipe.palette,
	camera: {
		...base.camera,
		...recipe.camera
	}
}));
/** 打上：升空尾迹 + 从下往上升入，镜头上升最多。 */
var UCHIAGE = family("uchiage", {
	text: {
		heroSize: .1,
		emphasis: .45,
		tilt: 0,
		stagger: .045,
		outline: false,
		hardShadow: true
	},
	burstAt: "above",
	sungBurst: null,
	launch: true,
	camera: {
		rise: .72,
		push: .04,
		roll: .01,
		punch: .35
	}
}, [
	{
		kind: "uchiage-kiku",
		label: "打上·菊",
		mood: "neutral",
		layout: "center",
		block: "band",
		enter: "rise",
		sing: "bounce",
		exit: "ascend",
		palette: "kawaii",
		burst: burst("kiku", [
			0,
			1,
			2
		]),
		ornaments: [
			orn("streaks", "screen", "back", {
				density: .5,
				color: "spark",
				delay: -.3
			}),
			orn("sparkle", "glyphs", "front", {
				density: .5,
				color: "glow"
			}),
			orn("ring", "behind", "back", {
				scale: 1.1,
				color: "spark",
				delay: .05
			})
		]
	},
	{
		kind: "uchiage-botan",
		label: "打上·牡丹",
		mood: "loud",
		layout: "stagger",
		block: "pill",
		enter: "rise",
		sing: "jump",
		exit: "ascend",
		palette: "festival",
		burst: burst("botan", [
			0,
			1,
			2,
			3
		], { count: 96 }),
		sungBurst: small("botan", [
			0,
			1,
			2
		]),
		ornaments: [
			orn("chevrons", "line-end", "back", {
				density: .7,
				color: "block"
			}),
			orn("confetti", "screen", "front", {
				density: .55,
				color: "spark",
				delay: .1
			}),
			orn("dots-line", "glyphs", "back", {
				density: .6,
				color: "paper"
			})
		],
		camera: {
			rise: .8,
			punch: .5
		}
	},
	{
		kind: "uchiage-palm",
		label: "打上·椰",
		mood: "neutral",
		layout: "left",
		block: "slant",
		enter: "elastic",
		sing: "swell",
		exit: "ascend",
		palette: "ocean",
		burst: burst("palm", [0, 1]),
		burstAt: "sides",
		text: { tilt: -.05 },
		ornaments: [
			orn("streaks", "line-start", "back", {
				density: .45,
				color: "spark"
			}),
			orn("underline", "glyphs", "back", {
				color: "block",
				scale: 1.1
			}),
			orn("cross", "around", "front", {
				density: .4,
				scale: .8,
				color: "paper"
			})
		]
	},
	{
		kind: "uchiage-crossette",
		label: "打上·分裂",
		mood: "neutral",
		layout: "arc",
		block: "none",
		enter: "wave",
		sing: "flash",
		exit: "ascend",
		palette: "night",
		burst: burst("crossette", [
			0,
			2,
			3
		]),
		text: {
			outline: true,
			hardShadow: false,
			heroSize: .095
		},
		ornaments: [
			orn("dash-circle", "behind", "back", {
				scale: 1.2,
				color: "glow",
				delay: -.1
			}),
			orn("sparkle", "glyphs", "front", {
				density: .7,
				color: "spark"
			}),
			orn("streaks", "screen", "back", {
				density: .35,
				color: "paper",
				delay: -.4
			})
		]
	},
	{
		kind: "uchiage-double",
		label: "打上·锦",
		mood: "neutral",
		layout: "center",
		block: "double",
		enter: "drop",
		sing: "bounce",
		exit: "scatter",
		palette: "gold",
		burst: burst("willow-ring", [
			0,
			1,
			2
		]),
		burstAt: "behind",
		ornaments: [
			orn("rays", "behind", "back", {
				density: .5,
				scale: 1.2,
				color: "glow",
				delay: .05
			}),
			orn("glints", "glyphs", "front", {
				density: .6,
				color: "paper"
			}),
			orn("chevrons", "line-start", "back", {
				density: .5,
				color: "accent"
			})
		],
		camera: { rise: .65 }
	}
]);
/** 菊：居中大字、背后开菊，集中线与圆环。 */
var KIKU = family("kiku", {
	text: {
		heroSize: .13,
		emphasis: .35,
		tilt: 0,
		stagger: .035,
		outline: true,
		hardShadow: false
	},
	burstAt: "behind",
	sungBurst: null,
	launch: true,
	camera: {
		rise: .55,
		push: .07,
		roll: 0,
		punch: .5
	}
}, [
	{
		kind: "kiku-center",
		label: "菊·正面",
		mood: "loud",
		layout: "center",
		block: "none",
		enter: "zoom",
		sing: "glow",
		exit: "shrink",
		palette: "night",
		burst: burst("kiku", [
			0,
			1,
			2,
			3
		], {
			count: 120,
			radius: .36
		}),
		ornaments: [
			orn("spokes", "behind", "back", {
				density: .8,
				scale: 1.3,
				color: "paper",
				delay: .05
			}),
			orn("ring", "behind", "back", {
				density: .7,
				scale: 1.4,
				color: "spark",
				delay: .1
			}),
			orn("glints", "glyphs", "front", {
				density: .5,
				color: "glow"
			})
		]
	},
	{
		kind: "kiku-ring",
		label: "菊·輪",
		mood: "loud",
		layout: "center",
		block: "outline",
		enter: "burst",
		sing: "flash",
		exit: "dissolve",
		palette: "neon",
		burst: burst("ring", [
			0,
			1,
			2
		], { count: 72 }),
		ornaments: [
			orn("ring", "around", "back", {
				density: .9,
				scale: 1.2,
				color: "accent"
			}),
			orn("dash-circle", "behind", "back", {
				scale: 1.5,
				color: "glow",
				delay: -.15
			}),
			orn("sparkle", "glyphs", "front", {
				density: .6,
				color: "spark"
			})
		],
		camera: { punch: .65 }
	},
	{
		kind: "kiku-spokes",
		label: "菊·集中线",
		mood: "neutral",
		layout: "center",
		block: "circle",
		enter: "pop",
		sing: "bounce",
		exit: "scatter",
		palette: "festival",
		burst: burst("kiku", [
			1,
			2,
			0
		]),
		text: {
			heroSize: .11,
			outline: false,
			hardShadow: true
		},
		ornaments: [
			orn("spokes", "around", "back", {
				density: .9,
				scale: 1.1,
				color: "block"
			}),
			orn("shards", "around", "front", {
				density: .45,
				color: "spark",
				delay: .1
			}),
			orn("ring", "behind", "back", {
				density: .5,
				color: "paper",
				delay: .15
			})
		]
	},
	{
		kind: "kiku-halo",
		label: "菊·光冠",
		mood: "neutral",
		layout: "arc",
		block: "tile",
		enter: "spiral",
		sing: "swell",
		exit: "ascend",
		palette: "gold",
		burst: burst("kamuro", [0, 1], { radius: .32 }),
		burstAt: "above",
		text: {
			heroSize: .1,
			outline: false
		},
		ornaments: [
			orn("dash-circle", "behind", "back", {
				scale: 1.3,
				color: "accent"
			}),
			orn("orbit", "around", "front", {
				density: .6,
				color: "glow"
			}),
			orn("glints", "glyphs", "front", {
				density: .4,
				color: "paper"
			})
		],
		camera: {
			push: .05,
			roll: .012
		}
	},
	{
		kind: "kiku-marker",
		label: "菊·荧光",
		mood: "neutral",
		layout: "right",
		block: "marker",
		enter: "wipe",
		sing: "underline",
		exit: "slide",
		palette: "ocean",
		burst: burst("kiku", [0, 2]),
		burstAt: "sky",
		text: {
			heroSize: .1,
			outline: false,
			stagger: .05
		},
		ornaments: [
			orn("ring", "line-start", "back", {
				density: .5,
				color: "spark"
			}),
			orn("spokes", "corners", "back", {
				density: .5,
				scale: .8,
				color: "paper"
			}),
			orn("dots-line", "glyphs", "front", {
				density: .6,
				color: "accent"
			})
		],
		camera: {
			push: .03,
			punch: .25
		}
	}
]);
/** 牡丹：饱满的大色块、弹出与砸下、圆润的色点。 */
var BOTAN = family("botan", {
	text: {
		heroSize: .11,
		emphasis: .6,
		tilt: 0,
		stagger: .05,
		outline: false,
		hardShadow: true
	},
	burstAt: "behind",
	sungBurst: null,
	launch: false,
	camera: {
		rise: .5,
		push: .05,
		roll: 0,
		punch: .6
	}
}, [
	{
		kind: "botan-band",
		label: "牡丹·色带",
		mood: "loud",
		layout: "center",
		block: "band",
		enter: "stamp",
		sing: "jump",
		exit: "shrink",
		palette: "festival",
		burst: burst("botan", [
			0,
			1,
			2,
			3
		], { count: 110 }),
		text: { heroSize: .12 },
		ornaments: [
			orn("halftone", "behind", "back", {
				density: .7,
				scale: 1.3,
				color: "block"
			}),
			orn("confetti", "screen", "front", {
				density: .6,
				color: "spark",
				delay: .05
			}),
			orn("squares", "around", "back", {
				density: .5,
				color: "accent"
			})
		],
		camera: { punch: .8 }
	},
	{
		kind: "botan-tile",
		label: "牡丹·方块",
		mood: "neutral",
		layout: "stagger",
		block: "tile",
		enter: "pop",
		sing: "color",
		exit: "scatter",
		palette: "pastel",
		burst: burst("botan", [
			1,
			2,
			3
		]),
		sungBurst: small("botan", [
			0,
			1,
			2,
			3
		], { count: 10 }),
		ornaments: [
			orn("squares", "corners", "back", {
				density: .6,
				color: "block"
			}),
			orn("confetti", "screen", "front", {
				density: .4,
				color: "spark"
			}),
			orn("cross", "around", "front", {
				density: .5,
				scale: .8,
				color: "accent"
			})
		],
		camera: { punch: .4 }
	},
	{
		kind: "botan-double",
		label: "牡丹·心",
		mood: "loud",
		layout: "left",
		block: "double",
		enter: "stamp",
		sing: "bounce",
		exit: "blink",
		palette: "sakura",
		burst: burst("heart", [0, 2]),
		burstAt: "sides",
		text: { tilt: -.04 },
		ornaments: [
			orn("halftone", "behind", "back", {
				density: .6,
				color: "accent"
			}),
			orn("stamp", "line-end", "front", {
				scale: 1.1,
				color: "accent",
				delay: .3
			}),
			orn("sparkle", "glyphs", "front", {
				density: .5,
				color: "paper"
			})
		]
	},
	{
		kind: "botan-split",
		label: "牡丹·双色",
		mood: "loud",
		layout: "diagonal",
		block: "split",
		enter: "flip",
		sing: "jump",
		exit: "slide",
		palette: "neon",
		burst: burst("botan", [0, 1]),
		burstAt: "above",
		text: { tilt: -.12 },
		ornaments: [
			orn("shards", "around", "front", {
				density: .55,
				color: "spark"
			}),
			orn("chevrons", "line-end", "back", {
				density: .7,
				color: "block"
			}),
			orn("zigzag", "around", "back", {
				density: .6,
				color: "accent"
			})
		],
		camera: { roll: .02 }
	},
	{
		kind: "botan-circle",
		label: "牡丹·丸",
		mood: "neutral",
		layout: "scatter",
		block: "circle",
		enter: "pop",
		sing: "bounce",
		exit: "shrink",
		palette: "pastel",
		burst: burst("star", [
			0,
			1,
			3
		]),
		burstAt: "sky",
		text: {
			heroSize: .09,
			emphasis: .8
		},
		ornaments: [
			orn("cross", "screen", "back", {
				density: .5,
				color: "paper"
			}),
			orn("confetti", "around", "front", {
				density: .5,
				color: "block"
			}),
			orn("orbit", "around", "back", {
				density: .5,
				color: "accent"
			})
		],
		camera: { punch: .35 }
	}
]);
/** 柳：竖排、慢，柳火与冠下垂，字落下退场。 */
var YANAGI = family("yanagi", {
	text: {
		heroSize: .085,
		emphasis: .2,
		tilt: 0,
		stagger: .09,
		outline: false,
		hardShadow: false
	},
	burstAt: "above",
	sungBurst: null,
	launch: true,
	camera: {
		rise: .35,
		push: .025,
		roll: .006,
		punch: 0
	}
}, [
	{
		kind: "yanagi-shidare",
		label: "柳·枝垂",
		mood: "quiet",
		layout: "vertical",
		block: "none",
		enter: "drop",
		sing: "glow",
		exit: "fall",
		palette: "night",
		burst: burst("yanagi", [0, 1]),
		ornaments: [
			orn("petals", "screen", "front", {
				density: .3,
				color: "glow",
				delay: .4
			}),
			orn("dots-line", "glyphs", "back", {
				density: .5,
				scale: .8,
				color: "spark"
			}),
			orn("glints", "glyphs", "front", {
				density: .35,
				color: "paper"
			})
		]
	},
	{
		kind: "yanagi-kamuro",
		label: "柳·金冠",
		mood: "quiet",
		layout: "vertical-split",
		block: "outline",
		enter: "wipe",
		sing: "glow",
		exit: "fall",
		palette: "gold",
		burst: burst("kamuro", [
			0,
			1,
			2
		], { duration: 4 }),
		ornaments: [
			orn("brackets", "around", "back", {
				scale: 1.05,
				color: "accent",
				delay: .1
			}),
			orn("glints", "glyphs", "front", {
				density: .4,
				color: "glow"
			}),
			orn("wave", "behind", "back", {
				density: .35,
				color: "spark"
			})
		]
	},
	{
		kind: "yanagi-ame",
		label: "柳·雨",
		mood: "quiet",
		layout: "vertical",
		block: "marker",
		enter: "wave",
		sing: "underline",
		exit: "fall",
		palette: "ocean",
		burst: burst("willow-ring", [0, 2], { count: 80 }),
		region: REGIONS.verticalRight,
		ornaments: [
			orn("wave", "screen", "back", {
				density: .4,
				color: "accent"
			}),
			orn("streaks", "screen", "back", {
				density: .3,
				scale: .8,
				color: "paper"
			}),
			orn("dots-line", "line-end", "front", {
				density: .5,
				color: "spark"
			})
		]
	},
	{
		kind: "yanagi-kaze",
		label: "柳·风",
		mood: "quiet",
		layout: "right",
		block: "none",
		enter: "drop",
		sing: "swell",
		exit: "fall",
		palette: "sakura",
		burst: burst("yanagi", [
			0,
			1,
			3
		]),
		burstAt: "sky",
		text: {
			heroSize: .08,
			stagger: .07
		},
		ornaments: [
			orn("petals", "screen", "front", {
				density: .5,
				color: "block"
			}),
			orn("sparkle", "glyphs", "front", {
				density: .35,
				color: "glow"
			}),
			orn("wave", "line-start", "back", {
				density: .4,
				color: "accent"
			})
		]
	},
	{
		kind: "yanagi-palm",
		label: "柳·椰影",
		mood: "quiet",
		layout: "vertical-split",
		block: "pill",
		enter: "rise",
		sing: "color",
		exit: "dissolve",
		palette: "kawaii",
		burst: burst("palm", [0, 2], { duration: 2.8 }),
		burstAt: "sides",
		ornaments: [
			orn("brackets", "around", "back", {
				color: "paper",
				delay: .1
			}),
			orn("petals", "screen", "front", {
				density: .25,
				color: "spark"
			}),
			orn("dash-circle", "behind", "back", {
				scale: 1.3,
				color: "glow"
			})
		]
	}
]);
/** 千輪：每个被唱到的字各开一朵小花，散落与错落，快节奏。 */
var SENRIN = family("senrin", {
	text: {
		heroSize: .09,
		emphasis: .7,
		tilt: 0,
		stagger: .03,
		outline: false,
		hardShadow: true
	},
	burstAt: "behind",
	sungBurst: small("senrin", [
		0,
		1,
		2,
		3
	], {
		count: 16,
		radius: .06
	}),
	launch: false,
	camera: {
		rise: .45,
		push: .04,
		roll: .012,
		punch: .4
	}
}, [
	{
		kind: "senrin-scatter",
		label: "千輪·散",
		mood: "loud",
		layout: "scatter",
		block: "pill",
		enter: "pop",
		sing: "jump",
		exit: "scatter",
		palette: "festival",
		burst: burst("senrin", [
			0,
			1,
			2,
			3
		]),
		ornaments: [
			orn("confetti", "screen", "front", {
				density: .6,
				color: "spark"
			}),
			orn("cross", "around", "back", {
				density: .6,
				color: "accent"
			}),
			orn("sparkle", "glyphs", "front", {
				density: .5,
				color: "paper"
			})
		]
	},
	{
		kind: "senrin-stagger",
		label: "千輪·阶",
		mood: "neutral",
		layout: "stagger",
		block: "tile",
		enter: "burst",
		sing: "bounce",
		exit: "shrink",
		palette: "neon",
		burst: burst("senrin", [
			1,
			2,
			3
		]),
		ornaments: [
			orn("squares", "around", "back", {
				density: .5,
				color: "block"
			}),
			orn("shards", "around", "front", {
				density: .45,
				color: "spark"
			}),
			orn("sparkle", "glyphs", "front", {
				density: .4,
				color: "glow"
			})
		]
	},
	{
		kind: "senrin-strobe",
		label: "千輪·点滅",
		mood: "neutral",
		layout: "scatter",
		block: "circle",
		enter: "spin",
		sing: "flash",
		exit: "blink",
		palette: "pastel",
		burst: burst("strobe", [
			0,
			1,
			2,
			3
		]),
		burstAt: "sky",
		sungBurst: small("strobe", [
			0,
			1,
			2,
			3
		], { twinkle: 1 }),
		ornaments: [
			orn("cross", "screen", "back", {
				density: .5,
				color: "paper"
			}),
			orn("orbit", "around", "front", {
				density: .5,
				color: "spark"
			}),
			orn("dots-line", "glyphs", "back", {
				density: .5,
				color: "accent"
			})
		]
	},
	{
		kind: "senrin-hachi",
		label: "千輪·蜂",
		mood: "loud",
		layout: "diagonal",
		block: "stair",
		enter: "spin",
		sing: "shake",
		exit: "scatter",
		palette: "festival",
		burst: burst("hachi", [
			0,
			1,
			2
		]),
		sungBurst: small("hachi", [
			0,
			1,
			2
		], { count: 12 }),
		text: { tilt: -.1 },
		ornaments: [
			orn("zigzag", "around", "back", {
				density: .7,
				color: "block"
			}),
			orn("confetti", "screen", "front", {
				density: .5,
				color: "spark"
			}),
			orn("chevrons", "line-end", "front", {
				density: .5,
				color: "paper"
			})
		],
		camera: {
			roll: .02,
			punch: .55
		}
	},
	{
		kind: "senrin-heart",
		label: "千輪·心",
		mood: "neutral",
		layout: "arc",
		block: "pill",
		enter: "pop",
		sing: "bounce",
		exit: "shrink",
		palette: "sakura",
		burst: burst("heart", [0, 1]),
		burstAt: "above",
		sungBurst: small("heart", [0, 2], { count: 12 }),
		ornaments: [
			orn("petals", "screen", "front", {
				density: .45,
				color: "block"
			}),
			orn("confetti", "around", "front", {
				density: .35,
				color: "spark"
			}),
			orn("sparkle", "glyphs", "front", {
				density: .4,
				color: "paper"
			})
		]
	}
]);
/** 星屑：四角星、光点、点线，发光强调、碎成星屑退场。 */
var HOSHIKUZU = family("hoshikuzu", {
	text: {
		heroSize: .085,
		emphasis: .3,
		tilt: 0,
		stagger: .07,
		outline: false,
		hardShadow: false
	},
	burstAt: "sky",
	sungBurst: small("star", [
		0,
		1,
		2
	], {
		count: 10,
		radius: .04,
		duration: 1
	}),
	launch: false,
	camera: {
		rise: .4,
		push: .03,
		roll: .008,
		punch: 0
	}
}, [
	{
		kind: "hoshikuzu-star",
		label: "星屑·星",
		mood: "quiet",
		layout: "center",
		block: "none",
		enter: "spiral",
		sing: "glow",
		exit: "dissolve",
		palette: "night",
		burst: burst("star", [0, 2]),
		burstAt: "above",
		ornaments: [
			orn("sparkle", "glyphs", "front", {
				density: .7,
				color: "glow"
			}),
			orn("glints", "glyphs", "front", {
				density: .5,
				color: "paper"
			}),
			orn("orbit", "around", "back", {
				density: .4,
				scale: 1.2,
				color: "spark"
			})
		]
	},
	{
		kind: "hoshikuzu-orbit",
		label: "星屑·轨道",
		mood: "quiet",
		layout: "arc",
		block: "outline",
		enter: "zoom",
		sing: "glow",
		exit: "dissolve",
		palette: "ocean",
		burst: burst("strobe", [
			0,
			1,
			2
		], { count: 56 }),
		ornaments: [
			orn("orbit", "around", "front", {
				density: .7,
				color: "glow"
			}),
			orn("dash-circle", "behind", "back", {
				scale: 1.4,
				color: "accent"
			}),
			orn("sparkle", "around", "front", {
				density: .4,
				color: "paper"
			})
		]
	},
	{
		kind: "hoshikuzu-dust",
		label: "星屑·尘",
		mood: "quiet",
		layout: "vertical",
		block: "circle",
		enter: "wave",
		sing: "glow",
		exit: "dissolve",
		palette: "pastel",
		burst: burst("ring", [0, 1], {
			count: 48,
			radius: .2
		}),
		burstAt: "behind",
		ornaments: [
			orn("dots-line", "glyphs", "back", {
				density: .6,
				color: "spark"
			}),
			orn("sparkle", "screen", "front", {
				density: .45,
				color: "glow"
			}),
			orn("petals", "screen", "front", {
				density: .2,
				scale: .7,
				color: "paper"
			})
		]
	},
	{
		kind: "hoshikuzu-line",
		label: "星屑·点线",
		mood: "quiet",
		layout: "left",
		block: "pill",
		enter: "zoom",
		sing: "none",
		exit: "dissolve",
		palette: "neon",
		burst: burst("crossette", [0, 1]),
		ornaments: [
			orn("dots-line", "line-end", "back", {
				density: .7,
				color: "accent"
			}),
			orn("glints", "glyphs", "front", {
				density: .5,
				color: "glow"
			}),
			orn("cross", "corners", "back", {
				density: .4,
				color: "paper"
			})
		]
	},
	{
		kind: "hoshikuzu-veil",
		label: "星屑·纱",
		mood: "quiet",
		layout: "stagger",
		block: "none",
		enter: "spiral",
		sing: "color",
		exit: "ascend",
		palette: "sakura",
		burst: burst("kamuro", [
			0,
			1,
			3
		], { count: 90 }),
		ornaments: [
			orn("sparkle", "glyphs", "front", {
				density: .6,
				color: "glow"
			}),
			orn("wave", "behind", "back", {
				density: .4,
				color: "accent"
			}),
			orn("orbit", "around", "back", {
				density: .35,
				color: "spark"
			})
		]
	}
]);
/** 帯：色带排字，斜块、票据、荧光笔、阶梯，擦出、打字、滑动。 */
var OBI = family("obi", {
	text: {
		heroSize: .09,
		emphasis: .4,
		tilt: 0,
		stagger: .04,
		outline: false,
		hardShadow: false
	},
	burstAt: "sides",
	sungBurst: null,
	launch: false,
	camera: {
		rise: .5,
		push: .02,
		roll: 0,
		punch: .2
	}
}, [
	{
		kind: "obi-band",
		label: "帯·横带",
		mood: "neutral",
		layout: "left",
		block: "band",
		enter: "wipe",
		sing: "underline",
		exit: "slide",
		palette: "festival",
		burst: burst("ring", [0, 1]),
		ornaments: [
			orn("zigzag", "line-end", "back", {
				density: .6,
				color: "block"
			}),
			orn("chevrons", "line-start", "back", {
				density: .5,
				color: "accent"
			}),
			orn("underline", "glyphs", "front", { color: "paper" })
		]
	},
	{
		kind: "obi-ticket",
		label: "帯·票据",
		mood: "neutral",
		layout: "center",
		block: "ticket",
		enter: "flip",
		sing: "color",
		exit: "slide",
		palette: "pastel",
		burst: burst("botan", [0, 2], { count: 64 }),
		burstAt: "above",
		ornaments: [
			orn("brackets", "around", "back", { color: "accent" }),
			orn("dots-line", "line-end", "back", {
				density: .5,
				color: "paper"
			}),
			orn("stamp", "line-start", "front", {
				scale: .9,
				color: "accent",
				delay: .35
			})
		]
	},
	{
		kind: "obi-slant",
		label: "帯·斜块",
		mood: "loud",
		layout: "diagonal",
		block: "slant",
		enter: "wipe",
		sing: "underline",
		exit: "slide",
		palette: "neon",
		burst: burst("palm", [
			0,
			1,
			2
		]),
		text: {
			tilt: -.14,
			hardShadow: true
		},
		ornaments: [
			orn("chevrons", "line-end", "front", {
				density: .7,
				color: "spark"
			}),
			orn("streaks", "screen", "back", {
				density: .5,
				color: "paper"
			}),
			orn("zigzag", "around", "back", {
				density: .5,
				color: "block"
			})
		],
		camera: { punch: .45 }
	},
	{
		kind: "obi-marker",
		label: "帯·荧光笔",
		mood: "neutral",
		layout: "stagger",
		block: "marker",
		enter: "type",
		sing: "underline",
		exit: "blink",
		palette: "ocean",
		burst: burst("star", [0, 1]),
		burstAt: "sky",
		ornaments: [
			orn("underline", "glyphs", "back", {
				scale: 1.2,
				color: "accent"
			}),
			orn("squares", "corners", "back", {
				density: .5,
				color: "block"
			}),
			orn("brackets", "around", "front", {
				scale: 1.1,
				color: "paper"
			})
		]
	},
	{
		kind: "obi-stair",
		label: "帯·阶梯",
		mood: "neutral",
		layout: "right",
		block: "stair",
		enter: "stretch",
		sing: "jump",
		exit: "slide",
		palette: "gold",
		burst: burst("crossette", [
			0,
			1,
			3
		]),
		text: { hardShadow: true },
		ornaments: [
			orn("squares", "around", "back", {
				density: .55,
				color: "accent"
			}),
			orn("halftone", "behind", "back", {
				density: .5,
				color: "block"
			}),
			orn("chevrons", "line-start", "front", {
				density: .5,
				color: "paper"
			})
		]
	}
]);
/** 閃光：点滅、故障、乱码、频闪、速度线，硬切。 */
var SENKO = family("senko", {
	text: {
		heroSize: .1,
		emphasis: .5,
		tilt: 0,
		stagger: .025,
		outline: false,
		hardShadow: true
	},
	burstAt: "behind",
	sungBurst: null,
	launch: false,
	camera: {
		rise: .6,
		push: .06,
		roll: .015,
		punch: .7
	}
}, [
	{
		kind: "senko-glitch",
		label: "閃光·故障",
		mood: "loud",
		layout: "center",
		block: "split",
		enter: "glitch",
		sing: "shake",
		exit: "blink",
		palette: "neon",
		burst: burst("strobe", [
			0,
			1,
			2,
			3
		]),
		ornaments: [
			orn("streaks", "screen", "back", {
				density: .7,
				color: "spark"
			}),
			orn("shards", "around", "front", {
				density: .5,
				color: "block"
			}),
			orn("squares", "around", "back", {
				density: .5,
				color: "paper"
			})
		]
	},
	{
		kind: "senko-scramble",
		label: "閃光·乱码",
		mood: "neutral",
		layout: "left",
		block: "outline",
		enter: "scramble",
		sing: "flash",
		exit: "blink",
		palette: "mono",
		burst: burst("hachi", [0, 1]),
		burstAt: "sides",
		text: {
			outline: true,
			hardShadow: false
		},
		ornaments: [
			orn("brackets", "around", "back", { color: "paper" }),
			orn("cross", "corners", "front", {
				density: .5,
				color: "accent"
			}),
			orn("streaks", "line-end", "back", {
				density: .5,
				color: "glow"
			})
		],
		camera: { punch: .4 }
	},
	{
		kind: "senko-strobe",
		label: "閃光·频闪",
		mood: "loud",
		layout: "scatter",
		block: "tile",
		enter: "glitch",
		sing: "flash",
		exit: "scatter",
		palette: "kawaii",
		burst: burst("mine", [
			0,
			1,
			2
		]),
		burstAt: "sky",
		sungBurst: small("strobe", [0, 1], {
			count: 10,
			twinkle: 1
		}),
		ornaments: [
			orn("streaks", "screen", "back", {
				density: .8,
				color: "paper"
			}),
			orn("zigzag", "around", "front", {
				density: .5,
				color: "accent"
			}),
			orn("glints", "glyphs", "front", {
				density: .5,
				color: "glow"
			})
		]
	},
	{
		kind: "senko-stretch",
		label: "閃光·拉伸",
		mood: "loud",
		layout: "center",
		block: "slant",
		enter: "stretch",
		sing: "shake",
		exit: "shrink",
		palette: "neon",
		burst: burst("crossette", [
			0,
			2,
			3
		]),
		text: { tilt: -.06 },
		ornaments: [
			orn("spokes", "around", "back", {
				density: .8,
				color: "paper"
			}),
			orn("streaks", "screen", "front", {
				density: .5,
				color: "spark"
			}),
			orn("shards", "around", "back", {
				density: .4,
				color: "block"
			})
		]
	},
	{
		kind: "senko-type",
		label: "閃光·打字",
		mood: "neutral",
		layout: "right",
		block: "ticket",
		enter: "scramble",
		sing: "none",
		exit: "blink",
		palette: "mono",
		burst: burst("ring", [0, 1], { count: 48 }),
		burstAt: "above",
		ornaments: [
			orn("dots-line", "line-start", "back", {
				density: .6,
				color: "paper"
			}),
			orn("brackets", "around", "front", {
				scale: 1.08,
				color: "accent"
			}),
			orn("cross", "screen", "back", {
				density: .35,
				color: "glow"
			})
		],
		camera: {
			punch: .3,
			roll: 0
		}
	}
]);
/** 線香：小而密的火花贴着字噼啪，温柔，暗色调。 */
var SENKOHANABI = family("senkohanabi", {
	text: {
		heroSize: .08,
		emphasis: .2,
		tilt: 0,
		stagger: .08,
		outline: false,
		hardShadow: false
	},
	burstAt: "behind",
	sungBurst: small("hachi", [0, 1], {
		count: 12,
		radius: .035,
		duration: .6,
		trail: .4,
		twinkle: .8
	}),
	launch: false,
	camera: {
		rise: .3,
		push: .02,
		roll: .004,
		punch: 0
	}
}, [
	{
		kind: "senkohanabi-hachi",
		label: "線香·火花",
		mood: "quiet",
		layout: "vertical",
		block: "none",
		enter: "type",
		sing: "glow",
		exit: "fall",
		palette: "gold",
		burst: burst("hachi", [0, 1], {
			count: 36,
			radius: .14
		}),
		region: REGIONS.verticalRight,
		ornaments: [
			orn("glints", "glyphs", "front", {
				density: .6,
				color: "spark"
			}),
			orn("sparkle", "glyphs", "front", {
				density: .35,
				scale: .7,
				color: "glow"
			}),
			orn("dots-line", "glyphs", "back", {
				density: .4,
				scale: .7,
				color: "accent"
			})
		]
	},
	{
		kind: "senkohanabi-tama",
		label: "線香·火玉",
		mood: "quiet",
		layout: "center",
		block: "none",
		enter: "split",
		sing: "glow",
		exit: "dissolve",
		palette: "night",
		burst: burst("botan", [0, 1], {
			count: 40,
			radius: .12,
			duration: 1.2
		}),
		burstAt: "above",
		text: { heroSize: .085 },
		ornaments: [orn("glints", "glyphs", "front", {
			density: .5,
			color: "spark"
		}), orn("sparkle", "around", "front", {
			density: .3,
			scale: .7,
			color: "glow"
		})]
	},
	{
		kind: "senkohanabi-matsuba",
		label: "線香·松葉",
		mood: "quiet",
		layout: "left",
		block: "circle",
		enter: "elastic",
		sing: "swell",
		exit: "dissolve",
		palette: "gold",
		burst: burst("crossette", [0, 1], {
			count: 28,
			radius: .15
		}),
		burstAt: "sides",
		ornaments: [orn("sparkle", "glyphs", "front", {
			density: .45,
			color: "spark"
		}), orn("cross", "around", "back", {
			density: .35,
			scale: .7,
			color: "glow"
		})]
	},
	{
		kind: "senkohanabi-chiri",
		label: "線香·散菊",
		mood: "quiet",
		layout: "arc",
		block: "marker",
		enter: "flip",
		sing: "underline",
		exit: "fall",
		palette: "sakura",
		burst: burst("yanagi", [0, 1], {
			count: 40,
			radius: .18
		}),
		burstAt: "above",
		ornaments: [orn("petals", "screen", "front", {
			density: .35,
			color: "block"
		}), orn("glints", "glyphs", "front", {
			density: .4,
			color: "paper"
		})]
	},
	{
		kind: "senkohanabi-tsubomi",
		label: "線香·蕾",
		mood: "quiet",
		layout: "vertical-split",
		block: "none",
		enter: "split",
		sing: "glow",
		exit: "fall",
		palette: "kawaii",
		burst: burst("strobe", [0, 1], {
			count: 30,
			radius: .14
		}),
		ornaments: [
			orn("dots-line", "glyphs", "back", {
				density: .5,
				color: "spark"
			}),
			orn("glints", "glyphs", "front", {
				density: .5,
				color: "glow"
			}),
			orn("dash-circle", "behind", "back", {
				scale: .9,
				density: .4,
				color: "paper"
			})
		]
	}
]);
/** 尺玉：一两个字的超大显示，巨大的冠与双层烟花、旭日放射。 */
var SHAKUDAMA = family("shakudama", {
	text: {
		heroSize: .19,
		emphasis: .25,
		tilt: 0,
		stagger: .06,
		outline: true,
		hardShadow: true
	},
	burstAt: "behind",
	sungBurst: null,
	launch: true,
	camera: {
		rise: .85,
		push: .09,
		roll: 0,
		punch: .9
	}
}, [
	{
		kind: "shakudama-kamuro",
		label: "尺玉·金冠",
		mood: "loud",
		layout: "center",
		block: "none",
		enter: "stamp",
		sing: "none",
		exit: "shrink",
		palette: "gold",
		burst: burst("kamuro", [
			0,
			1,
			2
		], {
			count: 160,
			radius: .48,
			duration: 4.2
		}),
		region: REGIONS.giant,
		ornaments: [
			orn("rays", "behind", "back", {
				density: .8,
				scale: 1.5,
				color: "glow"
			}),
			orn("ring", "behind", "back", {
				density: .6,
				scale: 1.6,
				color: "accent",
				delay: .1
			}),
			orn("spokes", "around", "front", {
				density: .5,
				scale: 1.3,
				color: "paper"
			})
		]
	},
	{
		kind: "shakudama-nishiki",
		label: "尺玉·锦",
		mood: "loud",
		layout: "center",
		block: "double",
		enter: "zoom",
		sing: "swell",
		exit: "scatter",
		palette: "festival",
		burst: burst("willow-ring", [
			0,
			1,
			2,
			3
		], {
			count: 150,
			radius: .46
		}),
		region: REGIONS.giant,
		text: { heroSize: .17 },
		ornaments: [
			orn("rays", "behind", "back", {
				density: .6,
				scale: 1.4,
				color: "block"
			}),
			orn("stamp", "line-end", "front", {
				scale: 1.2,
				color: "accent",
				delay: .4
			}),
			orn("ring", "around", "back", {
				density: .7,
				scale: 1.3,
				color: "spark"
			})
		]
	},
	{
		kind: "shakudama-asahi",
		label: "尺玉·旭日",
		mood: "loud",
		layout: "center",
		block: "circle",
		enter: "burst",
		sing: "flash",
		exit: "shrink",
		palette: "festival",
		burst: burst("kamuro", [1, 0], {
			count: 140,
			radius: .44
		}),
		region: REGIONS.giant,
		ornaments: [
			orn("rays", "behind", "back", {
				density: .9,
				scale: 1.6,
				color: "block"
			}),
			orn("spokes", "behind", "back", {
				density: .6,
				scale: 1.4,
				color: "paper"
			}),
			orn("confetti", "screen", "front", {
				density: .5,
				color: "spark",
				delay: .2
			})
		]
	},
	{
		kind: "shakudama-heart",
		label: "尺玉·心",
		mood: "loud",
		layout: "center",
		block: "tile",
		enter: "stretch",
		sing: "jump",
		exit: "scatter",
		palette: "sakura",
		burst: burst("heart", [
			0,
			1,
			3
		], {
			count: 110,
			radius: .36
		}),
		region: REGIONS.giant,
		text: { heroSize: .17 },
		ornaments: [
			orn("stamp", "line-start", "front", {
				scale: 1.3,
				color: "accent",
				delay: .3
			}),
			orn("rays", "behind", "back", {
				density: .5,
				scale: 1.3,
				color: "glow"
			}),
			orn("confetti", "screen", "front", {
				density: .55,
				color: "block"
			})
		]
	},
	{
		kind: "shakudama-mine",
		label: "尺玉·速射",
		mood: "loud",
		layout: "left",
		block: "split",
		enter: "stamp",
		sing: "shake",
		exit: "scatter",
		palette: "neon",
		burst: burst("mine", [
			0,
			1,
			2,
			3
		], { count: 120 }),
		burstAt: "sky",
		region: REGIONS.giantLeft,
		text: {
			heroSize: .16,
			tilt: -.05
		},
		ornaments: [
			orn("streaks", "screen", "back", {
				density: .8,
				color: "spark"
			}),
			orn("shards", "around", "front", {
				density: .6,
				color: "block"
			}),
			orn("rays", "behind", "back", {
				density: .5,
				scale: 1.3,
				color: "accent"
			})
		]
	}
]);
var HANABI_PROFILES = [
	...UCHIAGE,
	...KIKU,
	...BOTAN,
	...YANAGI,
	...SENRIN,
	...HOSHIKUZU,
	...OBI,
	...SENKO,
	...SENKOHANABI,
	...SHAKUDAMA
];
var BY_KIND = new Map(HANABI_PROFILES.map((profile) => [profile.kind, profile]));
var HANABI_KINDS = HANABI_PROFILES.map((profile) => profile.kind);
/** 未知的 kind 退回「打上·菊」。 */
var profileOf = (kind) => BY_KIND.get(kind) ?? HANABI_PROFILES[0];
//#endregion
//#region src/components/visualizer/hanabi/program.ts
var DEFAULT_HANABI_PARAMS = {
	bridgeGap: 3,
	maxChars: 18,
	maxLineSeconds: 6
};
/** 间奏（スターマイン / 千輪）偏向的族。 */
var BRIDGE_FAMILIES = [
	"senrin",
	"uchiage",
	"kiku",
	"shakudama"
];
/** 行唱完到间奏开始留的余韵（秒）。 */
var BRIDGE_TAIL$1 = .6;
/** 一行最多切成几个镜头。 */
var MAX_PIECES = 3;
var MOODS_BY_KIND = {
	chorus: ["loud", "neutral"],
	lift: ["loud", "neutral"],
	verse: ["neutral", "quiet"],
	breath: ["quiet", "neutral"],
	outro: ["quiet", "neutral"],
	break: null
};
/** 逐字时间里的词在 fullText 里的位置；对不上返回 null。 */
var locateWords = (line) => {
	const text = line.fullText;
	const located = [];
	let cursor = 0;
	for (const word of line.words ?? []) {
		if (!word.text) continue;
		const index = text.indexOf(word.text, cursor);
		if (index < 0) return null;
		located.push({
			word,
			start: index,
			end: index + word.text.length
		});
		cursor = index + word.text.length;
	}
	return located.length > 0 ? located : null;
};
var hasLetters = (text) => /[\p{L}\p{N}]/u.test(text);
/**
* 把一行切成词（切长行的边界）：有逐字时间就用逐字时间的词，否则用应用的分词（手动分词 → icu-folia →
* Intl.Segmenter，与文字排版同一份），时间按文字偏移在整行里线性分配。空白与标点并进前一个词。
*/
var segmentHanabiLine = (line) => {
	const text = line.fullText;
	const located = locateWords(line);
	if (located && located.length >= 2) return located.map(({ word, start, end }) => ({
		startOffset: start,
		endOffset: end,
		startTime: word.startTime,
		endTime: word.endTime
	}));
	const pieces = segmentLyricWords(line).map(({ segment, index }) => ({
		start: index,
		end: index + segment.length,
		text: segment
	}));
	const merged = [];
	for (const piece of pieces) {
		const last = merged.at(-1);
		if (last && !hasLetters(piece.text)) last.end = piece.end;
		else merged.push({
			start: piece.start,
			end: piece.end
		});
	}
	const length = Math.max(text.length, 1);
	const timeAt = (offset) => line.startTime + (line.endTime - line.startTime) * (offset / length);
	return merged.map(({ start, end }) => ({
		startOffset: start,
		endOffset: end,
		startTime: timeAt(start),
		endTime: timeAt(end)
	}));
};
/** 一行在 [start, end) 这段文字上的切片：词按偏移裁开，时间按比例分配。整行时原样返回。 */
var sliceLine = (line, startOffset, endOffset) => {
	const text = line.fullText;
	const start = Math.max(0, Math.min(startOffset, text.length));
	const end = Math.max(start, Math.min(endOffset, text.length));
	if (start === 0 && end === text.length) return line;
	const located = locateWords(line) ?? [{
		word: {
			text,
			startTime: line.startTime,
			endTime: line.endTime
		},
		start: 0,
		end: text.length
	}];
	const words = [];
	for (const { word, start: ws, end: we } of located) {
		const from = Math.max(ws, start);
		const to = Math.min(we, end);
		if (to <= from) continue;
		const span = Math.max(we - ws, 1);
		const duration = word.endTime - word.startTime;
		words.push({
			text: text.slice(from, to),
			startTime: word.startTime + duration * ((from - ws) / span),
			endTime: word.startTime + duration * ((to - ws) / span)
		});
	}
	const fullText = text.slice(start, end);
	if (words.length === 0) {
		const length = Math.max(text.length, 1);
		const timeAt = (offset) => line.startTime + (line.endTime - line.startTime) * (offset / length);
		words.push({
			text: fullText,
			startTime: timeAt(start),
			endTime: timeAt(end)
		});
	}
	return {
		...line,
		fullText,
		words,
		startTime: words[0].startTime,
		endTime: words.at(-1).endTime,
		translation: void 0,
		romanization: void 0
	};
};
/** 镜头的文字：切片拼成一行（跨行的切片之间加一个空格）。间奏返回 null。 */
var shotLine = (lines, slices) => {
	const parts = slices.map((slice) => {
		const line = lines.get(slice.lineIndex);
		return line ? sliceLine(line, slice.startOffset, slice.endOffset) : null;
	}).filter((line) => line !== null && line.fullText.trim().length > 0);
	if (parts.length === 0) return null;
	if (parts.length === 1) return parts[0];
	const words = [];
	parts.forEach((part, index) => {
		if (index > 0) {
			const gapAt = words.at(-1).endTime;
			words.push({
				text: " ",
				startTime: gapAt,
				endTime: Math.max(gapAt, part.startTime)
			});
		}
		words.push(...part.words);
	});
	return {
		...parts[0],
		fullText: words.map((word) => word.text).join(""),
		words,
		startTime: parts[0].startTime,
		endTime: Math.max(...parts.map((part) => part.endTime))
	};
};
var visibleLength = (text) => splitLyricGraphemes(text).filter((grapheme) => grapheme.trim().length > 0).length;
/** 一行 → 1–3 段：超过 maxChars 个字或 maxLineSeconds 秒时，在最接近等分处的词边界切开。 */
var splitLine = (unified, params) => {
	const { line } = unified;
	const text = line.fullText;
	const whole = [{
		slice: {
			lineIndex: unified.sourceIndex,
			startOffset: 0,
			endOffset: text.length
		},
		startTime: line.startTime,
		lyricEndTime: unified.renderEndTime
	}];
	const count = visibleLength(text);
	const duration = line.endTime - line.startTime;
	const maxChars = Math.max(4, params.maxChars);
	const maxSeconds = Math.max(1, params.maxLineSeconds);
	if (count <= maxChars && duration <= maxSeconds) return whole;
	const segments = segmentHanabiLine(line);
	const pieces = Math.min(MAX_PIECES, segments.length, Math.max(2, Math.ceil(Math.max(count / maxChars, duration / maxSeconds))));
	if (pieces < 2) return whole;
	const cuts = [];
	let after = -1;
	for (let k = 1; k < pieces; k += 1) {
		const target = text.length * k / pieces;
		let best = -1;
		for (let j = after + 1; j <= segments.length - 1 - (pieces - k); j += 1) {
			const offset = segments[j + 1].startOffset;
			if (best < 0 || Math.abs(offset - target) < Math.abs(segments[best + 1].startOffset - target)) best = j;
		}
		if (best < 0) break;
		cuts.push(best);
		after = best;
	}
	if (cuts.length === 0) return whole;
	const bounds = [
		-1,
		...cuts,
		segments.length - 1
	];
	const result = [];
	for (let k = 0; k < bounds.length - 1; k += 1) {
		const first = segments[bounds[k] + 1];
		const last = segments[bounds[k + 1]];
		const isFirst = k === 0;
		const isLast = k === bounds.length - 2;
		result.push({
			slice: {
				lineIndex: unified.sourceIndex,
				startOffset: isFirst ? 0 : first.startOffset,
				endOffset: isLast ? text.length : segments[bounds[k + 1] + 1].startOffset
			},
			startTime: isFirst ? line.startTime : first.startTime,
			lyricEndTime: isLast ? unified.renderEndTime : last.endTime
		});
	}
	return result;
};
/**
* 镜头的时间：一段一个镜头，从它的第一个字开始（段首镜头从段落开始），到下一个镜头开始为止，首尾相接；
* 行后的空隙不少于 bridgeGap 时，镜头在唱完后 0.6 秒收住，空隙交给间奏镜头。
*/
var planShots = (lines, paragraphStart, paragraphEnd, params) => {
	const pieces = lines.flatMap((line) => splitLine(line, params).map((piece, index) => ({
		...piece,
		slot: `s${index}`
	})));
	const shots = [];
	let cursor = pieces.length > 0 ? Math.min(paragraphStart, pieces[0].startTime) : paragraphStart;
	pieces.forEach((piece, index) => {
		const start = cursor;
		const nextStart = Math.max(pieces[index + 1]?.startTime ?? paragraphEnd, start + .05);
		const lyricEnd = piece.lyricEndTime;
		if (index < pieces.length - 1 && nextStart - lyricEnd >= params.bridgeGap) {
			const end = Math.max(start + .05, lyricEnd + BRIDGE_TAIL$1);
			shots.push({
				slices: [piece.slice],
				slot: piece.slot,
				startTime: start,
				endTime: end,
				lyricEndTime: lyricEnd,
				isBridge: false
			});
			shots.push({
				slices: [],
				slot: null,
				startTime: end,
				endTime: nextStart,
				lyricEndTime: nextStart,
				isBridge: true
			});
		} else {
			const end = index < pieces.length - 1 ? nextStart : Math.max(nextStart, lyricEnd);
			shots.push({
				slices: [piece.slice],
				slot: piece.slot,
				startTime: start,
				endTime: end,
				lyricEndTime: Math.min(lyricEnd, end),
				isBridge: false
			});
		}
		cursor = shots.at(-1).endTime;
	});
	if (pieces.length === 0 && paragraphEnd > paragraphStart) shots.push({
		slices: [],
		slot: null,
		startTime: paragraphStart,
		endTime: paragraphEnd,
		lyricEndTime: paragraphEnd,
		isBridge: true
	});
	return shots;
};
/**
* 选预设：全部预设 → 间奏偏向的族 → 段落性质对应的 mood → 避开最近用过的与上一个的族；每一步筛空了就不收。
*/
var castShot = (options) => {
	const { chain } = options;
	let candidates = HANABI_KINDS;
	const narrow = (keep) => {
		const next = candidates.filter(keep);
		if (next.length > 0) candidates = next;
	};
	const moods = MOODS_BY_KIND[options.kind];
	if (options.isBridge) narrow((kind) => BRIDGE_FAMILIES.includes(profileOf(kind).family));
	if (moods) narrow((kind) => moods.includes(profileOf(kind).mood));
	narrow((kind) => !chain.recent.includes(kind));
	if (chain.family) narrow((kind) => profileOf(kind).family !== chain.family);
	const random = createRng(`${options.seed}:${options.paragraphIndex}:${options.shotIndex}:hanabi-cast`);
	return candidates[Math.floor(random() * candidates.length)];
};
/** 选定之后更新 chain（跨段落保留）。 */
var advanceChain = (chain, kind) => {
	chain.recent = [...chain.recent, kind].slice(-6);
	chain.family = profileOf(kind).family;
};
/** 镜头的预设套上逐镜头的组件（色块、入场、主烟花种类）。 */
/** 镜头的文字处理：排版组件指向的预设的 text，再套上色块与入场组件。 */
var shotText = (shot) => {
	const text = profileOf(shot.typography ?? shot.kind).text;
	const block = shot.block ?? text.block;
	const enter = shot.enter ?? text.enter;
	return block === text.block && enter === text.enter ? text : {
		...text,
		block,
		enter
	};
};
var resolveShotProfile = (shot) => {
	const base = profileOf(shot.kind);
	const text = shotText(shot);
	const burst = shot.burst && shot.burst !== base.burst?.kind ? burstPreset(shot.burst, base.burst?.colors) : base.burst;
	if (text === base.text && burst === base.burst) return base;
	return {
		...base,
		text,
		burst
	};
};
//#endregion
//#region src/components/visualizer/hanabi/hanabiProgram.ts
/** 纯音乐缺省时长、每段时长（秒）。 */
var INSTRUMENTAL_DURATION = 480;
var INSTRUMENTAL_PARAGRAPH = 28;
/** 间奏镜头的目标时长；长于 BRIDGE_SPLIT 秒的切成几个。 */
var BRIDGE_SHOT = 7;
var BRIDGE_SPLIT = 10;
/** 段落最后一行唱完到段后间奏开始留的余韵（与 program.ts 行间间奏相同）。 */
var BRIDGE_TAIL = .6;
/** 段落最后一个镜头后面空隙够长时，镜头在唱完后收住，剩下的交给间奏镜头。 */
var closeTail = (shots, endTime, params) => {
	const last = shots.at(-1);
	if (!last || last.isBridge || endTime - last.lyricEndTime < params.bridgeGap) return shots;
	const end = Math.max(last.startTime + .05, last.lyricEndTime + BRIDGE_TAIL);
	return [
		...shots.slice(0, -1),
		{
			...last,
			endTime: end
		},
		{
			slices: [],
			slot: null,
			startTime: end,
			endTime,
			lyricEndTime: endTime,
			isBridge: true
		}
	];
};
/** 把过长的间奏镜头等分成约 BRIDGE_SHOT 秒的几段。 */
var splitLongBridges = (shots) => shots.flatMap((shot) => {
	const length = shot.endTime - shot.startTime;
	if (!shot.isBridge || length <= BRIDGE_SPLIT) return [shot];
	const count = Math.max(2, Math.round(length / BRIDGE_SHOT));
	return Array.from({ length: count }, (_, index) => {
		const startTime = shot.startTime + length * index / count;
		const endTime = index === count - 1 ? shot.endTime : shot.startTime + length * (index + 1) / count;
		return {
			slices: [],
			slot: null,
			startTime,
			endTime,
			lyricEndTime: endTime,
			isBridge: true
		};
	});
});
/** 有歌词时的段落计划：可选的前奏段 + 分段结果，首尾相接铺到 programEnd。 */
var planLyricParagraphs = (lines, params, duration) => {
	const structure = buildStructureLines(lines);
	const drafts = draftParagraphs(structure, resolveParagraphGapThreshold(lines));
	const lyricEndTime = Math.max(...structure.map((line) => line.renderEndTime));
	const programEnd = Math.max(lyricEndTime, duration ?? 0);
	const firstStart = structure[0].line.startTime;
	const plans = [];
	const intro = firstStart >= params.bridgeGap;
	if (intro) plans.push({
		lines: [],
		kind: "break",
		startTime: 0,
		endTime: firstStart,
		lyricEndTime: firstStart
	});
	drafts.forEach((draft, index) => {
		const next = drafts[index + 1];
		plans.push({
			lines: draft.lines,
			kind: classifyParagraph(draft.lines, index, drafts.length),
			startTime: index === 0 && !intro ? Math.min(0, firstStart) : draft.lines[0].line.startTime,
			endTime: next ? next.lines[0].line.startTime : programEnd,
			lyricEndTime: draft.lines.at(-1).renderEndTime
		});
	});
	return {
		plans,
		lyricEndTime,
		programEnd
	};
};
/** 纯音乐的段落计划：duration 等分成约 INSTRUMENTAL_PARAGRAPH 秒的段落。 */
var planInstrumentalParagraphs = (duration) => {
	const count = Math.max(1, Math.round(duration / INSTRUMENTAL_PARAGRAPH));
	return Array.from({ length: count }, (_, index) => {
		const startTime = duration * index / count;
		const endTime = index === count - 1 ? duration : duration * (index + 1) / count;
		return {
			lines: [],
			kind: "break",
			startTime,
			endTime,
			lyricEndTime: endTime
		};
	});
};
/**
* 编译整首歌。lines 是按时间排序的歌词，seed 缺省为 'hanabi'；params 覆盖切块参数。
* 纯函数：同样的输入得到逐字段相同的程序。
*/
var compileHanabiProgram = (lines, seed, params = {}, options = {}) => {
	const resolvedParams = {
		...DEFAULT_HANABI_PARAMS,
		...params
	};
	const resolvedSeed = String(seed ?? "hanabi");
	const instrumental = lines.length === 0;
	const lyric = instrumental ? null : planLyricParagraphs(lines, resolvedParams, options.duration);
	const instrumentalDuration = Math.max(1, options.duration && options.duration > 0 ? options.duration : INSTRUMENTAL_DURATION);
	const plans = lyric ? lyric.plans : planInstrumentalParagraphs(instrumentalDuration);
	const chain = {
		recent: [],
		family: null
	};
	let previousTransition = null;
	const paragraphs = plans.map((plan, index) => {
		const shots = splitLongBridges(closeTail(planShots(plan.lines, plan.startTime, plan.endTime, resolvedParams), plan.endTime, resolvedParams)).map((shot, shotIndex) => {
			const kind = castShot({
				seed: resolvedSeed,
				paragraphIndex: index,
				shotIndex,
				kind: plan.kind,
				isBridge: shot.isBridge,
				chain
			});
			advanceChain(chain, kind);
			return {
				id: `p${index}-hb${shotIndex}`,
				kind,
				slices: shot.slices,
				startTime: shot.startTime,
				endTime: shot.endTime,
				lyricEndTime: shot.lyricEndTime,
				isBridge: shot.isBridge
			};
		});
		const next = plans[index + 1];
		let transitionOut = null;
		if (next) {
			const kind = chooseHanabiTransition(resolvedSeed, index, previousTransition);
			previousTransition = kind;
			const gap = next.startTime - plan.lyricEndTime;
			transitionOut = {
				kind,
				startTime: Math.max(plan.startTime, plan.endTime - HANABI_TRANSITIONS[kind].duration(gap)),
				endTime: plan.endTime
			};
		}
		const lineIndices = [...new Set(shots.flatMap((shot) => shot.slices.map((slice) => slice.lineIndex)))].sort((a, b) => a - b);
		return {
			id: `hanabi-p${index}`,
			index,
			kind: plan.kind,
			startTime: plan.startTime,
			endTime: plan.endTime,
			lyricEndTime: plan.lyricEndTime,
			lineIndices,
			lines: lineIndices.map((lineIndex) => lines[lineIndex]),
			shots,
			transitionOut
		};
	});
	return {
		version: 1,
		seed: resolvedSeed,
		instrumental,
		duration: lyric ? lyric.programEnd : instrumentalDuration,
		lyricEndTime: lyric ? lyric.lyricEndTime : null,
		paragraphs,
		chorus: resolveHanabiChorusSpans(lines)
	};
};
/** 时刻 time 所在的段落序号（第一段之前算第一段，最后一段之后算最后一段）。 */
var findHanabiParagraphIndexAtTime = (program, time) => {
	for (let index = program.paragraphs.length - 1; index >= 0; index -= 1) if (time >= program.paragraphs[index].startTime) return index;
	return 0;
};
//#endregion
//#region src/components/visualizer/hanabi/mg/mgMath.ts
var TAU = Math.PI * 2;
var clamp01 = (value) => value <= 0 ? 0 : value >= 1 ? 1 : value;
var clamp = (value, low, high) => value < low ? low : value > high ? high : value;
var lerp = (a, b, t) => a + (b - a) * t;
var fract = (value) => value - Math.floor(value);
/** 落在 [0, span) 里的取模（负数也对）。 */
var wrap = (value, span) => value - span * Math.floor(value / span);
var easeOutCubic = (t) => 1 - (1 - clamp01(t)) ** 3;
var easeInCubic = (t) => clamp01(t) ** 3;
var easeOutExpo = (t) => {
	const x = clamp01(t);
	return x >= 1 ? 1 : 1 - 2 ** (-10 * x);
};
/** 过冲：冲过 1 再落回。overshoot 越大冲得越远。 */
var easeOutBack = (t, overshoot = 1.70158) => {
	const x = clamp01(t) - 1;
	return 1 + x * x * ((overshoot + 1) * x + overshoot);
};
/** 反向蓄力：先往回退一点再冲出去。 */
var easeInBack = (t, overshoot = 1.70158) => {
	const x = clamp01(t);
	return x * x * ((overshoot + 1) * x - overshoot);
};
/** 欠阻尼弹簧：从 0 弹到 1。seconds 为经过的秒数，freq 为振荡频率（Hz），decay 为衰减（1/s）。 */
var spring = (seconds, freq = 2.6, decay = 7) => seconds <= 0 ? 0 : 1 - Math.exp(-decay * seconds) * Math.cos(TAU * freq * seconds);
/** 一拍一格地走：每个节拍用 easeOutBack 跳到下一格。 */
var beatSteps = (beats, snap = .35) => {
	return Math.floor(beats) + easeOutBack(fract(beats) / snap, 2.2);
};
/** 确定性噪声：同一 (n, salt) 永远同一个 [0, 1) 值。 */
var hash01 = (n, salt = 0) => fract(Math.sin(n * 127.1 + salt * 311.7) * 43758.5453123);
/** 字符串 → 32 位散列（FNV-1a），给逐帧的噪声当盐。 */
var hashString = (key) => {
	let hash = 2166136261;
	for (let i = 0; i < key.length; i += 1) {
		hash ^= key.charCodeAt(i);
		hash = Math.imul(hash, 16777619);
	}
	return hash >>> 0;
};
/** 0xRRGGBB 逐通道线性混合。 */
var mixColor = (a, b, t) => {
	const k = clamp01(t);
	if (k <= 0) return a;
	if (k >= 1) return b;
	const r = Math.round((a >> 16 & 255) + ((b >> 16 & 255) - (a >> 16 & 255)) * k);
	const g = Math.round((a >> 8 & 255) + ((b >> 8 & 255) - (a >> 8 & 255)) * k);
	const bl = Math.round((a & 255) + ((b & 255) - (a & 255)) * k);
	return r << 16 | g << 8 | bl;
};
var WHITE = 16777215;
/** 火药燃烧的金色（冠、柳、椰的主色调）。 */
var GOLD = 16762720;
/** 尾迹里的橙色火粉。 */
var EMBER = 16751164;
//#endregion
//#region src/components/visualizer/hanabi/collage/collagePlan.ts
/** 每个族偏好的配方（前面的权重大）。 */
var FAMILY_RECIPES = {
	uchiage: [
		"strips",
		"scrapbook",
		"stickerbomb"
	],
	kiku: [
		"echo",
		"strips",
		"window"
	],
	botan: [
		"stickerbomb",
		"scrapbook",
		"window"
	],
	yanagi: ["quiet", "echo"],
	senrin: [
		"stickerbomb",
		"strips",
		"scrapbook"
	],
	hoshikuzu: [
		"window",
		"quiet",
		"stickerbomb"
	],
	obi: [
		"strips",
		"scrapbook",
		"echo"
	],
	senko: [
		"window",
		"echo",
		"strips"
	],
	senkohanabi: ["quiet", "scrapbook"],
	shakudama: [
		"echo",
		"strips",
		"stickerbomb"
	]
};
/** 日系可爱 PV 的糖果色：贴纸、胶带、色带都从这里和镜头调色板的粉彩版里取。 */
var CANDY = [
	16757713,
	12120806,
	16773544,
	14140671,
	16763304,
	11066623
];
/** 标签上的深色字、胶片片基与深色卡片。 */
var CANDY_INK = 2826045;
var DEEP_CARD = 1906744;
/** 没有主题图标时用的图标（lucide 的导出名）。 */
var HANABI_FALLBACK_ICON = "Flower";
/** 图标贴纸的描边色：比糖果色深一档，白边上看得清。 */
var ICON_INKS = [
	16736162,
	4174591,
	16753434,
	10185727,
	3066272
];
var BUBBLE_LABELS = [
	"♡",
	"!!",
	"♪",
	"LOVE",
	"yay!",
	"(≧▽≦)",
	"☆彡"
];
var WINDOW_TITLES = [
	"♡ hanabi.exe",
	"♪ lyric.txt",
	"✦ night_sky.png",
	"☆ summer.mp3",
	"♡ kirakira.app"
];
var SHAPES = [
	"heart",
	"star",
	"sparkle",
	"flower",
	"cloud",
	"ribbon",
	"cat"
];
var STRIP_STYLES = [
	"film",
	"cut",
	"lace"
];
/** 各样式带子的粗细（占画面短边）：胶片要放得下齿孔与画面格，剪切线细。 */
var STRIP_THICKNESS = {
	film: .075,
	cut: .045,
	lace: .06
};
var pick = (list, random) => list[Math.floor(random() * list.length) % list.length];
/** 调色板颜色的粉彩版：往白里混，保持色相。 */
var pastel = (color, amount = .45) => mixColor(color, 16777215, amount);
var LATIN = /^[\p{Script=Latin}\p{N}'’\- ]+$/u;
/**
* 一句里最像关键词的词（重复空心字、色带用）：很短的句子（≤ 5 个字）整句；否则取最长的词（2–10 个字），
* 拉丁字母转大写（PV 里的英文装饰字都是大写）。没有合适的返回 null。
*/
var pickCollageKeyword = (line) => {
	if (!line) return null;
	const text = line.fullText.trim();
	const graphemes = splitLyricGraphemes(text).filter((grapheme) => grapheme.trim().length > 0);
	const shout = (word) => LATIN.test(word) ? word.toLocaleUpperCase() : word;
	if (graphemes.length >= 2 && graphemes.length <= 5) return shout(text);
	let best = null;
	let bestLength = 0;
	segmentLyricWords(line).forEach((part) => {
		const word = part.segment.trim();
		const length = splitLyricGraphemes(word).length;
		if (!part.isWordLike || length < 2 || length > 10) return;
		if (length > bestLength) {
			best = word;
			bestLength = length;
		}
	});
	return best ? shout(best) : null;
};
/** 挑配方：族偏好里避开上一个镜头的配方；间奏固定 bridge；数量为 0 时没有。 */
var chooseCollageRecipe = (family, isBridge, previous, random) => {
	if (isBridge) return "bridge";
	const preferred = FAMILY_RECIPES[family] ?? [
		"scrapbook",
		"strips",
		"stickerbomb"
	];
	const choices = preferred.filter((recipe) => recipe !== previous);
	const list = choices.length > 0 ? choices : preferred;
	const total = list.length * (list.length + 1) / 2;
	let roll = random() * total;
	for (let index = 0; index < list.length; index += 1) {
		roll -= list.length - index;
		if (roll < 0) return list[index];
	}
	return list[0];
};
/** 数量倍率下的件数：0 时 0，其余至少 min。 */
var countOf = (base, amount, min = 1) => amount <= 0 ? 0 : Math.max(min, Math.round(base * amount));
/**
* 一个镜头的拼贴。确定性：同样的输入（含 seed）永远同样的件。
*/
var planShotCollage = (input) => {
	if (input.amount <= 0) return {
		recipe: null,
		items: []
	};
	const random = createRng(`${input.seed}:collage`);
	const recipe = input.isBridge && input.opening ? "opening" : chooseCollageRecipe(input.family, input.isBridge, input.previous, random);
	const { bounds, screen, unit, amount } = input;
	const items = [];
	const exit = {
		exitAt: input.exitAt,
		exitDuration: input.exitDuration
	};
	const candy = [
		...CANDY,
		pastel(input.palette.accent),
		pastel(input.palette.sparks[1] ?? input.palette.accent)
	];
	const candyColor = () => pick(candy, random);
	/** 画面左缘留给竖排跑马灯（unitCollage）与画框朱印的宽度。 */
	const railGap = unit * .14;
	const cx = bounds.x + bounds.width / 2;
	const cy = bounds.y + bounds.height / 2;
	const sx = screen.x + screen.width / 2;
	const clampX = (x, pad) => clamp(x, screen.x + railGap * .5 + pad, screen.x + screen.width - pad);
	const clampY = (y, pad) => clamp(y, screen.y + pad, screen.y + screen.height - pad);
	const signed = () => random() < .5 ? -1 : 1;
	const motifs = input.motifs.length > 0 ? input.motifs : ["HANABI", "花火"];
	const motif = () => pick(motifs, random);
	const sticker = (shape, x, y, size, delay, layer = "front", label = null) => ({
		kind: "sticker",
		shape,
		x: clampX(x, size * .6),
		y: clampY(y, size * .6),
		size,
		rotation: (random() - .5) * .7,
		color: candyColor(),
		label,
		layer,
		at: input.enterAt + delay,
		...exit
	});
	/** 包围盒四角往外的落点（corner 0..3 = 左上、右上、右下、左下）。 */
	const corner = (index, out) => {
		const dx = index === 0 || index === 3 ? -1 : 1;
		const dy = index < 2 ? -1 : 1;
		return {
			x: (dx < 0 ? bounds.x : bounds.x + bounds.width) + dx * out,
			y: (dy < 0 ? bounds.y : bounds.y + bounds.height) + dy * out * .6
		};
	};
	/** 一条斜跨画面的装饰带，摆在字组上方或下方（在字后面）。 */
	const strip = (style, side, delay) => {
		const thickness = Math.max(style === "cut" ? 14 : 18, unit * STRIP_THICKNESS[style]);
		const gap = unit * .05 + thickness / 2;
		let y = side < 0 ? bounds.y - gap : bounds.y + bounds.height + gap;
		y = clampY(y, thickness);
		return {
			kind: "strip",
			style,
			x: sx,
			y,
			length: Math.hypot(screen.width, screen.height) * 1.25,
			thickness,
			rotation: side * (.06 + random() * .1),
			color: candyColor(),
			speed: signed() * unit * (style === "film" ? .12 : .05) * (.8 + random() * .4),
			from: signed(),
			at: input.enterAt + delay,
			...exit
		};
	};
	const echo = (axis, side, alpha) => {
		const text = input.keyword ?? motif();
		if (!text.trim()) return null;
		const size = unit * (axis === "x" ? .13 : .11);
		if (axis === "x") {
			const y = side < 0 ? bounds.y - size * .75 : bounds.y + bounds.height + size * .75;
			return {
				kind: "echo",
				axis,
				text,
				size,
				alpha,
				x: sx,
				y: clampY(y, size * .5),
				width: screen.width * 1.3,
				height: size * 1.25,
				rotation: (random() - .5) * .08,
				color: random() < .5 ? input.palette.paper : candyColor(),
				speed: side * unit * .07,
				at: input.enterAt - .15,
				...exit
			};
		}
		const width = size * Math.max(1, Array.from(text).length) * .9 + size * .4;
		const free = (screen.width - bounds.width) / 2;
		const x = side < 0 ? bounds.x - width * .55 : bounds.x + bounds.width + width * .55;
		return {
			kind: "echo",
			axis,
			text,
			size,
			alpha,
			x: clamp(free > width * .6 ? x : side < 0 ? -Infinity : Infinity, screen.x + railGap + width * .5, screen.x + screen.width - unit * .06 - width * .5),
			y: cy,
			width,
			height: screen.height * 1.3,
			rotation: 0,
			color: random() < .5 ? input.palette.paper : candyColor(),
			speed: side * unit * .06,
			at: input.enterAt - .15,
			...exit
		};
	};
	const patch = (pad, offset, pattern, delay) => {
		const dark = input.block === "none" || input.block === "outline" || input.block === "marker";
		return {
			kind: "patch",
			x: cx + offset * signed(),
			y: cy + offset * signed() * .6,
			width: bounds.width + pad * 2,
			height: bounds.height + pad * 2,
			rotation: (random() - .5) * .09,
			color: dark ? DEEP_CARD : candyColor(),
			pattern,
			dark,
			at: input.enterAt + delay,
			...exit
		};
	};
	const tape = (index, delay, around) => {
		const length = unit * (.12 + random() * .04);
		const x = index === 0 || index === 3 ? around.x : around.x + around.width;
		const y = index < 2 ? around.y : around.y + around.height;
		const diagonal = index === 0 || index === 2 ? -1 : 1;
		return {
			kind: "tape",
			x,
			y,
			length,
			width: length * .3,
			rotation: diagonal * (.62 + random() * .2),
			color: candyColor(),
			pattern: pick([
				"stripe",
				"dot",
				"check"
			], random),
			at: input.enterAt + delay,
			...exit
		};
	};
	const label = (delay) => {
		const size = Math.max(12, unit * .026);
		const text = random() < .5 ? `No.${String(input.shotNumber + 1).padStart(2, "0")}` : `#${String(input.shotNumber + 1).padStart(2, "0")} ${pick([
			"♪",
			"♡",
			"✦"
		], random)}`;
		const at = corner(3, size * .4);
		return {
			kind: "label",
			x: clampX(at.x + size * 2.2, size * 3),
			y: clampY(at.y + size * .9, size),
			text,
			color: candyColor(),
			size,
			rotation: (random() - .5) * .2,
			at: input.enterAt + delay,
			...exit
		};
	};
	const stickerSize = () => unit * (.065 + random() * .04);
	switch (recipe) {
		case "scrapbook": {
			const pad = unit * .045;
			const card = patch(pad, unit * .012, pick([
				"grid",
				"dots",
				"gingham"
			], random), -.12);
			items.push(patch(pad * .6, unit * .04, "plain", -.2), card);
			const around = {
				x: card.x - card.width / 2,
				y: card.y - card.height / 2,
				width: card.width,
				height: card.height
			};
			const first = Math.floor(random() * 2);
			items.push(tape(first, .05, around), tape(first + 2, .12, around));
			for (let k = 0; k < countOf(1.5, amount); k += 1) {
				const at = corner((first + 1 + k * 2) % 4, unit * .03);
				items.push(sticker(pick(SHAPES, random), at.x, at.y, stickerSize(), .25 + k * .1));
			}
			items.push(label(.3));
			break;
		}
		case "strips": {
			const side = random() < .5 ? -1 : 1;
			const first = pick(STRIP_STYLES, random);
			items.push(strip(first, side, -.1));
			if (amount >= .75) items.push(strip(pick(STRIP_STYLES.filter((style) => style !== first), random), side === -1 ? 1 : -1, .05));
			for (let k = 0; k < countOf(2, amount); k += 1) {
				const at = corner((k * 2 + (side < 0 ? 1 : 0)) % 4, unit * .04);
				items.push(sticker(k % 2 === 0 ? "sparkle" : "star", at.x, at.y, stickerSize() * .85, .2 + k * .12));
			}
			break;
		}
		case "echo": {
			const vertical = screen.width - bounds.width > unit * .5;
			const first = echo(vertical ? "y" : "x", -1, .3);
			const second = echo(vertical ? "y" : "x", 1, .3);
			if (first) items.push(first);
			if (second && amount >= .75) items.push(second);
			const at = corner(1, unit * .04);
			items.push(sticker("bubble", at.x, at.y, stickerSize() * 1.6, .3, "front", pick(BUBBLE_LABELS, random)));
			break;
		}
		case "window": {
			const pad = unit * .05;
			const bar = Math.max(16, unit * .04);
			const width = bounds.width + pad * 2;
			const height = bounds.height + pad * 2 + bar;
			const win = {
				kind: "window",
				x: cx,
				y: cy - bar / 2,
				width,
				height,
				rotation: (random() - .5) * .05,
				bar,
				title: pick(WINDOW_TITLES, random),
				at: input.enterAt - .18,
				...exit
			};
			items.push(win);
			for (let k = 0; k < countOf(2, amount); k += 1) {
				const at = corner(k === 0 ? 0 : 2, unit * .035);
				items.push(sticker(pick(SHAPES, random), at.x, at.y, stickerSize(), .25 + k * .12));
			}
			break;
		}
		case "stickerbomb": {
			const count = countOf(4, amount, 2);
			for (let k = 0; k < count; k += 1) {
				const at = corner(k % 4, unit * (.03 + .03 * Math.floor(k / 4)));
				const jitter = unit * .03;
				items.push(sticker(pick(SHAPES, random), at.x + (random() - .5) * jitter, at.y + (random() - .5) * jitter, stickerSize(), .15 + k * .08));
			}
			const at = corner(Math.floor(random() * 4), unit * .09);
			items.push(sticker("bubble", at.x, at.y, stickerSize() * 1.5, .4, "front", pick(BUBBLE_LABELS, random)));
			break;
		}
		case "quiet": {
			const row = echo("x", random() < .5 ? -1 : 1, .16);
			if (row) items.push(row);
			const at = corner(Math.floor(random() * 4), unit * .03);
			items.push(sticker("sparkle", at.x, at.y, stickerSize() * .7, .35));
			break;
		}
		case "opening": {
			const opening = input.opening;
			const leave = {
				exitAt: Math.max(input.start + 1.2, input.end - .7),
				exitDuration: .5
			};
			const titleSize = Math.min(unit * .11, screen.width * .5 / Math.max(4, Array.from(opening.title).length * .62));
			const width = Math.min(screen.width * .72, Math.max(unit * .6, titleSize * Array.from(opening.title).length * .7 + unit * .2));
			const bar = Math.max(16, unit * .045);
			const height = titleSize * 1.9 + bar + (opening.artist ? unit * .06 : 0);
			const y = screen.y + screen.height * .42;
			const at = input.start + .25;
			items.push({
				kind: "window",
				x: sx,
				y,
				width,
				height,
				rotation: -.02,
				bar,
				title: "♪ now playing",
				at,
				...leave
			}, {
				kind: "headline",
				x: sx,
				y: y + bar / 2 - (opening.artist ? unit * .02 : 0),
				text: opening.title,
				color: candyColor(),
				size: titleSize,
				rotation: -.03,
				at: at + .18,
				...leave
			});
			if (opening.artist) items.push({
				kind: "label",
				x: sx,
				y: y + height / 2 - unit * .045,
				text: opening.artist,
				color: candyColor(),
				size: Math.max(12, unit * .028),
				rotation: .02,
				at: at + .4,
				...leave
			});
			const card = {
				x: sx - width / 2,
				y: y - height / 2,
				width,
				height
			};
			[
				0,
				1,
				2,
				3
			].forEach((k) => {
				const x = k === 0 || k === 3 ? card.x : card.x + card.width;
				const cornerY = k < 2 ? card.y : card.y + card.height;
				items.push({
					...sticker(pick([
						"heart",
						"star",
						"ribbon",
						"sparkle"
					], random), x, cornerY, unit * .075, 0),
					at: at + .3 + k * .08,
					...leave
				});
			});
			const floaters = countOf(5, amount, 2);
			for (let k = 0; k < floaters; k += 1) items.push({
				kind: "floater",
				shape: pick([
					"heart",
					"star",
					"sparkle"
				], random),
				x: screen.x + screen.width * (.1 + random() * .8),
				y: screen.y + screen.height * 1.08,
				rise: screen.height * (1.25 + random() * .3),
				size: unit * (.045 + random() * .04),
				color: candyColor(),
				at: input.start + .6 + k / floaters * Math.max(.5, input.end - input.start - 1.5),
				duration: 3.4 + random() * 1.4,
				sway: unit * (.02 + random() * .03)
			});
			break;
		}
		case "bridge": {
			const film = strip("film", 1, 0);
			film.y = screen.y + screen.height * (.62 + random() * .12);
			film.at = input.start + .1;
			items.push(film);
			const floaters = countOf(7, amount, 3);
			const span = Math.max(.5, input.end - input.start);
			for (let k = 0; k < floaters; k += 1) {
				const at = input.start + k / floaters * span * .8 + random() * .3;
				items.push({
					kind: "floater",
					shape: pick([
						"heart",
						"star",
						"sparkle",
						"flower"
					], random),
					x: screen.x + screen.width * (.08 + random() * .84),
					y: screen.y + screen.height * 1.08,
					rise: screen.height * (1.25 + random() * .3),
					size: unit * (.05 + random() * .05),
					color: candyColor(),
					at,
					duration: 3.2 + random() * 1.6,
					sway: unit * (.02 + random() * .03)
				});
			}
			break;
		}
	}
	const icons = input.icons && input.icons.length > 0 ? input.icons : [HANABI_FALLBACK_ICON];
	let iconTurn = Math.floor(random() * icons.length);
	const nextIcon = () => icons[iconTurn++ % icons.length];
	const mains = input.bursts.filter((burst) => burst.main);
	(recipe === "opening" ? [] : input.isBridge ? mains.filter((_, index) => index % 2 === 0).slice(0, 5) : mains.slice(0, 1)).forEach((burst) => {
		if (random() > Math.min(1, .55 + .35 * amount)) return;
		const size = unit * (input.isBridge ? .1 : .115) * (.9 + random() * .25);
		const view = input.screenAt?.(burst.at + .35) ?? screen;
		const halfWidth = size * .6;
		const left = view.x + railGap * .5 + halfWidth;
		const right = view.x + view.width - halfWidth - size * .3;
		const top = view.y + size * .8;
		const bottom = view.y + view.height * .8;
		const preferRight = input.isBridge ? burst.x > sx : burst.x >= cx;
		const beside = (dir) => ({
			x: dir > 0 ? bounds.x + bounds.width + halfWidth + size * .3 : bounds.x - halfWidth - size * .3,
			y: bounds.y + size * .2
		});
		const candidates = input.isBridge ? [{
			x: burst.x + (preferRight ? 1 : -1) * burst.radius * .45,
			y: burst.y - burst.radius * .35
		}] : [
			beside(preferRight ? 1 : -1),
			beside(preferRight ? -1 : 1),
			{
				x: cx + (random() - .5) * bounds.width * .3,
				y: bounds.y - size * .75
			}
		];
		const fits = (p) => p.x >= left && p.x <= right && p.y >= top && p.y <= bottom;
		const spot = candidates.find(fits) ?? candidates[0];
		items.push({
			kind: "pop",
			icon: nextIcon(),
			x: clamp(spot.x, left, Math.max(left, right)),
			y: clamp(spot.y, top, Math.max(top, bottom)),
			color: pick(ICON_INKS, random),
			size,
			rotation: (preferRight ? 1 : -1) * (.08 + random() * .18),
			at: burst.at + .04,
			duration: 1.3
		});
	});
	input.launches.slice(0, 2).forEach((launch) => {
		if (random() > .45 + .25 * amount) return;
		items.push({
			kind: "whoosh",
			icon: nextIcon(),
			fromX: launch.fromX,
			fromY: launch.fromY,
			toX: launch.toX,
			toY: launch.toY,
			at: launch.at,
			duration: launch.duration,
			color: pick(ICON_INKS, random),
			size: Math.max(18, unit * .055)
		});
	});
	return {
		recipe,
		items
	};
};
//#endregion
//#region src/components/visualizer/hanabi/VisualizerHanabi.tsx
var VisualizerHanabi_exports = /* @__PURE__ */ __exportAll({ default: () => VisualizerHanabi });
var import_jsx_runtime = require_jsx_runtime();
var EMPTY_HANABI_LINES = [];
/** 场景同步建，拼贴里的图标贴纸只画已加载的图标：建运行时与换歌 / 换主题前先把主题图标和花加载好。 */
var loadHanabiIcons = (theme) => loadLucideIcons([...theme.lyricsIcons ?? [], HANABI_FALLBACK_ICON]);
var VisualizerHanabi = (props) => {
	const { currentTime, currentLineIndex, lines, theme, audioPower, audioBands, showText = true, lyricsFontScale = 1, staticMode = false, paused = false, seed = "hanabi", songTitle, songArtist, songAlbum, isPlayerChromeHidden = false, hideTranslationSubtitle = false, subtitleOverlayLayout, subtitleTheme, subtitleFontScale, subtitleOverlayOpacity, subtitleOverlayBackground, subtitleUpcomingLyricsBlur, isPreviewMode = false, hanabiTuning } = props;
	const { t } = useTranslation();
	const hostRef = (0, import_react.useRef)(null);
	const [runtimeFailed, setRuntimeFailed] = (0, import_react.useState)(false);
	const renderQuality = useLyricRenderQuality(hanabiTuning.render);
	const renderScale = isPreviewMode ? 1 : renderQuality.scale;
	const antialias = isPreviewMode ? false : resolveLyricAntialias(renderQuality.antialias, false);
	const latestRef = (0, import_react.useRef)({
		tuning: hanabiTuning,
		paused,
		showText,
		staticMode,
		renderScale
	});
	latestRef.current = {
		tuning: hanabiTuning,
		paused,
		showText,
		staticMode,
		renderScale
	};
	const metadataRef = (0, import_react.useRef)({
		title: songTitle,
		artist: songArtist,
		album: songAlbum
	});
	metadataRef.current = {
		title: songTitle,
		artist: songArtist,
		album: songAlbum
	};
	const committedSong = useVisualizerSongCommit({
		seed,
		lines,
		currentTime,
		readyGraceMs: 3e3
	});
	const committedSeed = committedSong.seed;
	const committedLines = committedSong.isInstrumental ? EMPTY_HANABI_LINES : committedSong.lines;
	const program = (0, import_react.useMemo)(() => compileHanabiProgram(committedLines, committedSeed), [committedLines, committedSeed]);
	const { activeLine, recentCompletedLine, nextLines } = useVisualizerRuntime({
		currentTime,
		currentLineIndex,
		lines,
		getLineEndTime: getLineRenderEndTime
	});
	const songContext = (0, import_react.useMemo)(() => ({
		seed: committedSeed,
		program,
		theme
	}), [
		committedSeed,
		program,
		theme
	]);
	const runtimeRef = useVisualizerPixiHost({
		hostRef,
		label: "Hanabi",
		rebuildKey: [currentTime, antialias],
		song: songContext,
		create: async (host, song, signal) => {
			const [{ HanabiPixiRuntime }] = await Promise.all([__vitePreload(() => import("./createHanabiPixiRuntime-C2fG9bjQ.js"), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64])), loadHanabiIcons(song.theme)]);
			const latest = latestRef.current;
			const runtime = await HanabiPixiRuntime.create({
				host,
				song,
				tuning: latest.tuning,
				currentTime,
				staticMode: latest.staticMode,
				showText: latest.showText,
				paused: latest.paused,
				metadata: metadataRef.current,
				renderScale: latest.renderScale,
				antialias,
				signal
			});
			const current = latestRef.current;
			runtime.setSongMetadata(metadataRef.current);
			runtime.setTuning(current.tuning);
			runtime.setRenderScale(current.renderScale);
			runtime.setShowText(current.showText);
			runtime.setStaticMode(current.staticMode);
			runtime.setPaused(current.paused);
			return runtime;
		},
		swap: async (runtime, song, signal) => {
			await loadHanabiIcons(song.theme);
			return runtime.swapSong(song, signal);
		},
		destroy: (runtime) => runtime.destroy(),
		onFailedChange: setRuntimeFailed
	});
	(0, import_react.useEffect)(() => {
		runtimeRef.current?.setTuning(hanabiTuning);
	}, [hanabiTuning, runtimeRef]);
	(0, import_react.useEffect)(() => {
		runtimeRef.current?.setRenderScale(renderScale);
	}, [renderScale, runtimeRef]);
	(0, import_react.useEffect)(() => {
		runtimeRef.current?.setShowText(showText);
	}, [showText, runtimeRef]);
	(0, import_react.useEffect)(() => {
		runtimeRef.current?.setStaticMode(staticMode);
	}, [staticMode, runtimeRef]);
	(0, import_react.useEffect)(() => {
		runtimeRef.current?.setSongMetadata(metadataRef.current);
	}, [
		songAlbum,
		songArtist,
		songTitle,
		runtimeRef
	]);
	(0, import_react.useEffect)(() => {
		runtimeRef.current?.setPaused(paused);
	}, [paused, runtimeRef]);
	(0, import_react.useEffect)(() => currentTime.on("change", () => {
		if (paused) runtimeRef.current?.renderOnce();
	}), [
		currentTime,
		paused,
		runtimeRef
	]);
	const fallbackFontFamily = resolveThemeFontStack(theme);
	const fallbackFontWeight = resolveThemeFontWeight(theme, 700);
	const subtitleFontSizes = resolveSubtitleFontSizes(lyricsFontScale);
	const creditsRecentCompletedLine = recentCompletedLine === lines.at(-1) ? null : recentCompletedLine;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(VisualizerShell, {
		theme,
		audioPower,
		audioBands,
		sharedProps: props,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "pointer-events-none absolute inset-0 z-10 overflow-hidden",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				ref: hostRef,
				className: "absolute inset-0 z-10",
				"aria-hidden": "true"
			}), runtimeFailed && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute inset-0 flex items-center justify-center px-10 text-center transition-opacity duration-300",
				style: {
					color: theme.primaryColor,
					fontFamily: fallbackFontFamily,
					fontWeight: fallbackFontWeight,
					fontSize: `clamp(2rem, ${5.4 * lyricsFontScale}vw, 5.6rem)`
				},
				children: showText && !committedSong.isInstrumental ? activeLine?.fullText || t("ui.waitingForMusic") : null
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VisualizerSubtitleOverlay, {
			showText,
			activeLine,
			recentCompletedLine: creditsRecentCompletedLine,
			nextLines,
			theme,
			subtitleTheme,
			translationFontSize: subtitleFontSizes.translationFontSize,
			upcomingFontSize: subtitleFontSizes.upcomingFontSize,
			subtitleFontScale,
			subtitleOverlayOpacity,
			subtitleOverlayBackground,
			subtitleUpcomingLyricsBlur,
			isPlayerChromeHidden,
			hideTranslationSubtitle,
			subtitleOverlayLayout
		})]
	});
};
//#endregion
export { createRng as A, mixColor as C, resolveShotProfile as D, findHanabiParagraphIndexAtTime as E, planSpin as F, resolveHanabiChorusWeight as I, resolveHanabiScreenBloomStrength as L, resolveHanabiEnterDuration as M, LAUNCH_DURATION as N, shotLine as O, buildTimeline as P, lerp as S, wrap as T, easeOutCubic as _, ICON_INKS as a, hash01 as b, EMBER as c, WHITE as d, VisualizerHanabi as default, beatSteps as f, easeOutBack as g, easeInCubic as h, HANABI_FALLBACK_ICON as i, HANABI_TRANSITIONS as j, burstPreset as k, GOLD as l, easeInBack as m, CANDY as n, pickCollageKeyword as o, clamp01 as p, CANDY_INK as r, planShotCollage as s, VisualizerHanabi_exports as t, TAU as u, easeOutExpo as v, spring as w, hashString as x, fract as y };
