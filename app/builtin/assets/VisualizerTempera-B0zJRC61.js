const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/createTemperaPixiRuntime-DDnOjHHA.js","assets/colorMix-18bH04yK.js","assets/drumHits-DiJovKUM.js","assets/db-BxgqjJGa.js","assets/rolldown-runtime-DC62tzP2.js","assets/react-DGJh82ui.js","assets/storagePrimitives-BVqCqepy.js","assets/appPlaybackHelpers-CpKfgjXr.js","assets/lyricRenderQuality-DBrYt9RT.js","assets/beatEffects-C9kXXtqz.js","assets/visualizerSeedHash-QUinXl6C.js","assets/layout-XOiwsFxG.js","assets/stage-SVrsjqvh.js","assets/perf-ZAuLKogd.js","assets/react-dom-CXSXGzSp.js","assets/urlBackground-DWGA5EF_.js","assets/playerBottomBarLayout-58U7Rkdx.js","assets/check-DGLiTBjh.js","assets/createLucideIcon-CIOTlMsf.js","assets/chevron-down-BCqrOXiB.js","assets/chevron-right-C3xAZ0-t.js","assets/info-CLhAkrCE.js","assets/urlBackground-D9fnbuF4.css","assets/audio-waveform-swrWTkEK.js","assets/camera-BoiwZa4p.js","assets/contrast-DL-xUR5x.js","assets/disc-3-hfhNK-mo.js","assets/download-CzDGnfCp.js","assets/eye-off-Bvp476xw.js","assets/face-slightly-smiling-VVcq4WW-.js","assets/frame-BQUj7hzI.js","assets/ghost-P-JN5gWf.js","assets/highlighter-BAdSwUuv.js","assets/image-plus-CKRnHNkP.js","assets/loader-circle-B8AH6Dma.js","assets/move-D2wZykwP.js","assets/orbit-zZEcNOib.js","assets/plus-BQJWhTJ4.js","assets/replace-huzx640U.js","assets/rotate-cw-w8BFIImW.js","assets/scan-BwfNe3Re.js","assets/scissors-BHUbIVxj.js","assets/separator-vertical-CQ3kaPRc.js","assets/sparkles-DnulpmEL.js","assets/spline--5ltWkE-.js","assets/text-align-start-DovdTEbB.js","assets/trash-BSaaCBVb.js","assets/upload-DvOqxpkz.js","assets/wand-sparkles-U0ZwvdVo.js","assets/x-TrZXFPXm.js","assets/visualizerModes-4mwLQU-i.js","assets/renderHints-Pal4_3Wz.js","assets/motionSignals-RTRVfzYW.js","assets/tuningDefinition-WdjLuKm6.js","assets/graphemeTiming-IA4FA-oV.js","assets/estimatedLineTiming-B9rLgWda.js","assets/rich-inline-D3f8ZuNR.js","assets/alternateText-DGBAkOyw.js","assets/subtitleTrackStyle-g20IPkUQ.js","assets/stage-bublVm5Q.css","assets/pixiFilterVertex-B8RXpzU_.js","assets/pixiDisplayResources-DebuT7OS.js","assets/pixiSongSwap-DVQSKkLr.js","assets/sonnetPostProcess-wcPguaXK.js"])))=>i.map(i=>d[i]);
import { n as __exportAll, r as __toESM } from "./rolldown-runtime-DC62tzP2.js";
import { t as __vitePreload } from "./perf-ZAuLKogd.js";
import { t as require_react } from "./react-DGJh82ui.js";
import { Mt as require_jsx_runtime, Nt as useTranslation } from "./urlBackground-DWGA5EF_.js";
import { T as DEFAULT_TEMPERA_TUNING } from "./visualizerModes-4mwLQU-i.js";
import { r as getLineRenderEndTime } from "./renderHints-Pal4_3Wz.js";
import { l as resolveLyricAntialias } from "./lyricRenderQuality-DBrYt9RT.js";
import { a as visualizerHash01, i as mixVisualizerSeed, r as hashVisualizerSeed } from "./visualizerSeedHash-QUinXl6C.js";
import { r as splitLyricGraphemes, t as buildLineGraphemeTimeline } from "./graphemeTiming-IA4FA-oV.js";
import { F as resolveThemeFontStack, G as segmentLyricWords, I as resolveThemeFontWeight, Y as extractRepresentativeColors, yt as loadTemperaLayerImageBlobs } from "./stage-SVrsjqvh.js";
import { a as useVisualizerRuntime } from "./runtime-C_wMBAjk.js";
import { t as VisualizerShell } from "./VisualizerShell-XjT4rjbb.js";
import { t as useLyricRenderQuality } from "./useLyricRenderQuality-CE4cwj0f.js";
import { t as VisualizerSubtitleOverlay } from "./VisualizerSubtitleOverlay-BtYjE-N9.js";
import { t as useVisualizerPixiHost } from "./pixiRuntimeHost-DrICDkD0.js";
import { t as useVisualizerSongCommit } from "./songHandover-DcCWhlD9.js";
//#region src/components/visualizer/tempera/temperaRandom.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var chooseWithoutRepeat = (choices, seed, previous) => {
	const start = hashVisualizerSeed(seed) % choices.length;
	for (let offset = 0; offset < choices.length; offset += 1) {
		const candidate = choices[(start + offset) % choices.length];
		if (candidate !== previous) return candidate;
	}
	return choices[start];
};
//#endregion
//#region src/components/visualizer/tempera/types.ts
/**
* Every composition Tempera can cut to. Shots are half-phrase sized by default, so the list
* has to be long enough that a paragraph rarely repeats one; `temperaShotProfiles.ts` carries
* the layout region / camera / mood for each, and `temperaCompositions.ts` the drawing.
*/
var TEMPERA_SHOT_KINDS = [
	"duo-split",
	"quad-split",
	"tri-column",
	"thirds-stack",
	"checker-quad",
	"corner-wedge",
	"diagonal-halves",
	"cross-axis",
	"offset-halves",
	"stair-blocks",
	"pillar-gap",
	"corner-quad",
	"sliver-stack",
	"band-strip",
	"horizon-band",
	"deep-dive",
	"tone-ramp",
	"double-band",
	"tilt-band",
	"edge-rails",
	"gradient-wall",
	"terrace",
	"frame-window",
	"double-frame",
	"circle-window",
	"ladder-frame",
	"corner-brackets",
	"inset-box",
	"bracket-pair",
	"arch-window",
	"grid-cells",
	"keyhole",
	"poster-panel",
	"diamond-stack",
	"slash-poster",
	"arrow-wedge",
	"edge-bleed",
	"triangle-mass",
	"ribbon-cross",
	"half-disc",
	"stacked-slabs",
	"wedge-pair",
	"quiet-line",
	"starfield-dots",
	"ripple-lines",
	"hair-grid",
	"margin-rule",
	"dot-drift",
	"arc-sweep",
	"blank-page",
	"cinema-scope",
	"cinema-wide",
	"cinema-academy",
	"cinema-square",
	"cinema-portrait",
	"cinema-tall",
	"cinema-twin",
	"bubble-drift",
	"cloud-window",
	"heart-burst",
	"sparkle-field",
	"petal-arc",
	"scallop-band",
	"ribbon-loop",
	"round-plate",
	"halo-burst",
	"iris-hole",
	"slot-rail",
	"punch-row",
	"film-gate",
	"cross-vent",
	"louvre-slats",
	"ring-eye",
	"notch-stack",
	"wedge-gap",
	"dot-sieve",
	"sight-mark",
	"dial-scale",
	"chevron-run",
	"tally-column",
	"grid-focus",
	"axis-caps",
	"strobe-slats",
	"offset-plate",
	"radial-comb",
	"bracket-target",
	"flow-channel",
	"twin-channel",
	"reed-run",
	"taper-channel",
	"chain-ports",
	"dash-channel",
	"window-run",
	"bridge-span",
	"braid-channel",
	"port-ladder",
	"apex-mass",
	"ziggurat",
	"slab-wall",
	"cantilever",
	"pylon-pair",
	"bunker-slit",
	"plinth-stack",
	"buttress-run",
	"void-core",
	"shear-block",
	"ridge-line",
	"chasm",
	"overhang",
	"step-well",
	"pier-row",
	"revetment",
	"tower-crop",
	"lintel",
	"rubble-fan",
	"gnomon",
	"monogatari-card",
	"monogatari-rule",
	"monogatari-edge",
	"monogatari-stack",
	"monogatari-flash"
];
/**
* Every transition is led by the large graphics or the camera; nothing dissolves or cuts
* hard, because a dissolve reads as an edit and Tempera's compositions should hand off.
*/
var TEMPERA_TRANSITION_KINDS = [
	"block-wipe",
	"camera-pan",
	"shape-carry"
];
var TEMPERA_DECOR_MOTIFS = [
	"diamonds",
	"hatch-twin",
	"band-cross",
	"poster-diamond",
	"doodle"
];
//#endregion
//#region src/components/visualizer/tempera/temperaShotProfiles.ts
var region = (cx, cy, w, h, options = {}) => ({
	cx,
	cy,
	w,
	h,
	align: options.align ?? "center",
	rotation: options.rotation ?? 0,
	fontScale: options.fontScale ?? 1
});
var TEMPERA_SHOT_PROFILES = {
	"duo-split": {
		region: region(.5, .52, .86, .46),
		enter: {
			x: 0,
			y: 1.3
		},
		camera: {
			travel: .11,
			zoomStart: 1.06,
			zoomEnd: 1.13
		},
		mood: "neutral"
	},
	"quad-split": {
		region: region(.5, .5, .82, .4),
		enter: {
			x: .9,
			y: .9
		},
		camera: {
			travel: .09,
			zoomStart: 1.08,
			zoomEnd: 1.16
		},
		mood: "loud"
	},
	"tri-column": {
		region: region(.5, .5, .7, .5, { fontScale: .95 }),
		enter: {
			x: -1.2,
			y: 0
		},
		camera: {
			travel: .12,
			zoomStart: 1.04,
			zoomEnd: 1.12
		},
		mood: "neutral"
	},
	"thirds-stack": {
		region: region(.5, .5, .8, .28),
		enter: {
			x: 0,
			y: 1.1
		},
		camera: {
			travel: .13,
			zoomStart: 1.03,
			zoomEnd: 1.11
		},
		mood: "neutral"
	},
	"checker-quad": {
		region: region(.5, .5, .76, .36),
		enter: {
			x: .8,
			y: -.8
		},
		camera: {
			travel: .1,
			zoomStart: 1.1,
			zoomEnd: 1.02
		},
		mood: "loud"
	},
	"corner-wedge": {
		region: region(.44, .56, .68, .4, {
			align: "left",
			rotation: -.03
		}),
		enter: {
			x: -1.4,
			y: .5
		},
		camera: {
			travel: .1,
			zoomStart: 1.05,
			zoomEnd: 1.14
		},
		mood: "loud"
	},
	"diagonal-halves": {
		region: region(.5, .5, .78, .4, { rotation: -.075 }),
		enter: {
			x: 1.1,
			y: 1.1
		},
		camera: {
			travel: .12,
			zoomStart: 1.06,
			zoomEnd: 1.14
		},
		mood: "neutral"
	},
	"cross-axis": {
		region: region(.5, .5, .66, .3),
		enter: {
			x: 0,
			y: 1.2
		},
		camera: {
			travel: .08,
			zoomStart: 1.12,
			zoomEnd: 1.03
		},
		mood: "loud"
	},
	"offset-halves": {
		region: region(.5, .5, .8, .4),
		enter: {
			x: .9,
			y: .6
		},
		camera: {
			travel: .11,
			zoomStart: 1.05,
			zoomEnd: 1.13
		},
		mood: "neutral"
	},
	"stair-blocks": {
		region: region(.5, .5, .72, .38, { rotation: -.03 }),
		enter: {
			x: -1,
			y: .8
		},
		camera: {
			travel: .12,
			zoomStart: 1.06,
			zoomEnd: 1.14
		},
		mood: "loud"
	},
	"pillar-gap": {
		region: region(.5, .5, .34, .62, { fontScale: .8 }),
		enter: {
			x: 0,
			y: 1.2
		},
		camera: {
			travel: .07,
			zoomStart: 1.1,
			zoomEnd: 1.02
		},
		mood: "loud"
	},
	"corner-quad": {
		region: region(.46, .46, .68, .36),
		enter: {
			x: -.9,
			y: -.9
		},
		camera: {
			travel: .1,
			zoomStart: 1.07,
			zoomEnd: 1.15
		},
		mood: "neutral"
	},
	"sliver-stack": {
		region: region(.5, .5, .76, .3),
		enter: {
			x: 1.2,
			y: 0
		},
		camera: {
			travel: .13,
			zoomStart: 1.04,
			zoomEnd: 1.12
		},
		mood: "neutral"
	},
	"band-strip": {
		region: region(.5, .52, .78, .26, { fontScale: .92 }),
		enter: {
			x: .5,
			y: 1.05
		},
		camera: {
			travel: .12,
			zoomStart: 1.03,
			zoomEnd: 1.1
		},
		mood: "neutral"
	},
	"horizon-band": {
		region: region(.5, .36, .8, .3),
		enter: {
			x: 0,
			y: -1.1
		},
		camera: {
			travel: .14,
			zoomStart: 1.02,
			zoomEnd: 1.1
		},
		mood: "neutral"
	},
	"deep-dive": {
		region: region(.5, .58, .76, .34),
		enter: {
			x: 0,
			y: 1.6
		},
		camera: {
			travel: .16,
			zoomStart: 1.04,
			zoomEnd: 1.14
		},
		mood: "neutral"
	},
	"tone-ramp": {
		region: region(.5, .5, .82, .38),
		enter: {
			x: 1.2,
			y: .4
		},
		camera: {
			travel: .11,
			zoomStart: 1.05,
			zoomEnd: 1.12
		},
		mood: "neutral"
	},
	"double-band": {
		region: region(.5, .5, .78, .22, { fontScale: .88 }),
		enter: {
			x: .8,
			y: 0
		},
		camera: {
			travel: .12,
			zoomStart: 1.03,
			zoomEnd: 1.11
		},
		mood: "neutral"
	},
	"tilt-band": {
		region: region(.5, .5, .8, .26, { rotation: -.1 }),
		enter: {
			x: -1.1,
			y: .5
		},
		camera: {
			travel: .13,
			zoomStart: 1.05,
			zoomEnd: 1.13
		},
		mood: "neutral"
	},
	"edge-rails": {
		region: region(.5, .5, .74, .4),
		enter: {
			x: 0,
			y: 1
		},
		camera: {
			travel: .09,
			zoomStart: 1.02,
			zoomEnd: 1.09
		},
		mood: "quiet"
	},
	"gradient-wall": {
		region: region(.5, .44, .82, .36),
		enter: {
			x: .5,
			y: -.9
		},
		camera: {
			travel: .15,
			zoomStart: 1.04,
			zoomEnd: 1.13
		},
		mood: "neutral"
	},
	"terrace": {
		region: region(.46, .52, .72, .34, { align: "left" }),
		enter: {
			x: -1.2,
			y: .4
		},
		camera: {
			travel: .14,
			zoomStart: 1.05,
			zoomEnd: 1.12
		},
		mood: "neutral"
	},
	"frame-window": {
		region: region(.5, .5, .64, .5, { fontScale: .95 }),
		enter: {
			x: 0,
			y: .95
		},
		camera: {
			travel: .05,
			zoomStart: 1.14,
			zoomEnd: 1.03
		},
		mood: "neutral"
	},
	"double-frame": {
		region: region(.5, .5, .58, .4, { fontScale: .9 }),
		enter: {
			x: .6,
			y: .6
		},
		camera: {
			travel: .06,
			zoomStart: 1.12,
			zoomEnd: 1.02
		},
		mood: "neutral"
	},
	"circle-window": {
		region: region(.5, .5, .5, .34, { fontScale: .88 }),
		enter: {
			x: 0,
			y: .8
		},
		camera: {
			travel: .05,
			zoomStart: 1.16,
			zoomEnd: 1.04
		},
		mood: "quiet"
	},
	"ladder-frame": {
		region: region(.52, .5, .6, .4, {
			align: "left",
			fontScale: .9
		}),
		enter: {
			x: -.9,
			y: .6
		},
		camera: {
			travel: .07,
			zoomStart: 1.1,
			zoomEnd: 1.02
		},
		mood: "quiet"
	},
	"corner-brackets": {
		region: region(.5, .5, .56, .3, { fontScale: .85 }),
		enter: {
			x: 0,
			y: .6
		},
		camera: {
			travel: .04,
			zoomStart: 1.06,
			zoomEnd: 1.01
		},
		mood: "quiet"
	},
	"inset-box": {
		region: region(.5, .5, .6, .42, { fontScale: .92 }),
		enter: {
			x: 0,
			y: .8
		},
		camera: {
			travel: .06,
			zoomStart: 1.1,
			zoomEnd: 1.02
		},
		mood: "quiet"
	},
	"bracket-pair": {
		region: region(.5, .5, .54, .34, { fontScale: .88 }),
		enter: {
			x: 1,
			y: 0
		},
		camera: {
			travel: .05,
			zoomStart: 1.08,
			zoomEnd: 1.01
		},
		mood: "quiet"
	},
	"arch-window": {
		region: region(.5, .54, .5, .34, { fontScale: .86 }),
		enter: {
			x: 0,
			y: .9
		},
		camera: {
			travel: .06,
			zoomStart: 1.14,
			zoomEnd: 1.03
		},
		mood: "quiet"
	},
	"grid-cells": {
		region: region(.5, .5, .72, .22, { fontScale: .8 }),
		enter: {
			x: .7,
			y: .7
		},
		camera: {
			travel: .07,
			zoomStart: 1.06,
			zoomEnd: 1.13
		},
		mood: "neutral"
	},
	"keyhole": {
		region: region(.5, .6, .42, .3, { fontScale: .78 }),
		enter: {
			x: 0,
			y: 1
		},
		camera: {
			travel: .05,
			zoomStart: 1.12,
			zoomEnd: 1.02
		},
		mood: "quiet"
	},
	"poster-panel": {
		region: region(.4, .5, .58, .62, {
			align: "left",
			rotation: -.045
		}),
		enter: {
			x: -1.5,
			y: .35
		},
		camera: {
			travel: .08,
			zoomStart: 1.05,
			zoomEnd: 1.12
		},
		mood: "loud"
	},
	"diamond-stack": {
		region: region(.54, .5, .6, .42, {
			align: "right",
			rotation: .035
		}),
		enter: {
			x: 1.3,
			y: -.5
		},
		camera: {
			travel: .09,
			zoomStart: 1.07,
			zoomEnd: 1.15
		},
		mood: "loud"
	},
	"slash-poster": {
		region: region(.46, .5, .66, .44, {
			align: "left",
			rotation: -.09
		}),
		enter: {
			x: -1.2,
			y: 1
		},
		camera: {
			travel: .11,
			zoomStart: 1.06,
			zoomEnd: 1.14
		},
		mood: "loud"
	},
	"arrow-wedge": {
		region: region(.5, .34, .72, .26),
		enter: {
			x: 0,
			y: -1.2
		},
		camera: {
			travel: .13,
			zoomStart: 1.04,
			zoomEnd: 1.13
		},
		mood: "loud"
	},
	"edge-bleed": {
		region: region(.56, .5, .6, .44, { align: "left" }),
		enter: {
			x: 1.4,
			y: .3
		},
		camera: {
			travel: .1,
			zoomStart: 1.05,
			zoomEnd: 1.13
		},
		mood: "neutral"
	},
	"triangle-mass": {
		region: region(.5, .42, .68, .3),
		enter: {
			x: .8,
			y: -1
		},
		camera: {
			travel: .12,
			zoomStart: 1.05,
			zoomEnd: 1.14
		},
		mood: "loud"
	},
	"ribbon-cross": {
		region: region(.5, .5, .62, .3, { rotation: .05 }),
		enter: {
			x: -1,
			y: -.8
		},
		camera: {
			travel: .11,
			zoomStart: 1.08,
			zoomEnd: 1.16
		},
		mood: "loud"
	},
	"half-disc": {
		region: region(.44, .44, .6, .34, { align: "left" }),
		enter: {
			x: -1.3,
			y: .4
		},
		camera: {
			travel: .1,
			zoomStart: 1.06,
			zoomEnd: 1.14
		},
		mood: "loud"
	},
	"stacked-slabs": {
		region: region(.52, .5, .62, .4, { rotation: -.05 }),
		enter: {
			x: 1.1,
			y: .6
		},
		camera: {
			travel: .1,
			zoomStart: 1.07,
			zoomEnd: 1.15
		},
		mood: "loud"
	},
	"wedge-pair": {
		region: region(.5, .5, .44, .44, { fontScale: .82 }),
		enter: {
			x: 0,
			y: 1.1
		},
		camera: {
			travel: .09,
			zoomStart: 1.1,
			zoomEnd: 1.02
		},
		mood: "loud"
	},
	"quiet-line": {
		region: region(.5, .5, .6, .28, { fontScale: .58 }),
		enter: {
			x: 0,
			y: .7
		},
		camera: {
			travel: .03,
			zoomStart: 1,
			zoomEnd: 1.04
		},
		mood: "quiet"
	},
	"starfield-dots": {
		region: region(.5, .5, .62, .26, { fontScale: .66 }),
		enter: {
			x: .4,
			y: .5
		},
		camera: {
			travel: .04,
			zoomStart: 1.02,
			zoomEnd: 1.08
		},
		mood: "quiet"
	},
	"ripple-lines": {
		region: region(.5, .46, .66, .28, { fontScale: .72 }),
		enter: {
			x: 0,
			y: .9
		},
		camera: {
			travel: .06,
			zoomStart: 1.03,
			zoomEnd: 1.1
		},
		mood: "quiet"
	},
	"hair-grid": {
		region: region(.5, .5, .64, .26, { fontScale: .62 }),
		enter: {
			x: .4,
			y: .6
		},
		camera: {
			travel: .04,
			zoomStart: 1.01,
			zoomEnd: 1.06
		},
		mood: "quiet"
	},
	"margin-rule": {
		region: region(.54, .5, .62, .26, {
			align: "left",
			fontScale: .66
		}),
		enter: {
			x: -.8,
			y: .3
		},
		camera: {
			travel: .05,
			zoomStart: 1.02,
			zoomEnd: 1.07
		},
		mood: "quiet"
	},
	"dot-drift": {
		region: region(.5, .48, .6, .26, { fontScale: .68 }),
		enter: {
			x: .6,
			y: .6
		},
		camera: {
			travel: .05,
			zoomStart: 1.03,
			zoomEnd: 1.09
		},
		mood: "quiet"
	},
	"arc-sweep": {
		region: region(.5, .5, .6, .26, { fontScale: .7 }),
		enter: {
			x: 0,
			y: .8
		},
		camera: {
			travel: .06,
			zoomStart: 1.04,
			zoomEnd: 1.1
		},
		mood: "quiet"
	},
	"blank-page": {
		region: region(.5, .5, .56, .24, { fontScale: .6 }),
		enter: {
			x: 0,
			y: .5
		},
		camera: {
			travel: .03,
			zoomStart: 1,
			zoomEnd: 1.03
		},
		mood: "quiet"
	},
	"cinema-scope": {
		region: region(.5, .5, .74, .22, { fontScale: .86 }),
		enter: {
			x: .9,
			y: 0
		},
		camera: {
			travel: .09,
			zoomStart: 1.04,
			zoomEnd: 1.11
		},
		mood: "neutral"
	},
	"cinema-wide": {
		region: region(.5, .5, .7, .3, { fontScale: .9 }),
		enter: {
			x: 0,
			y: .9
		},
		camera: {
			travel: .08,
			zoomStart: 1.06,
			zoomEnd: 1.13
		},
		mood: "neutral"
	},
	"cinema-academy": {
		region: region(.5, .5, .5, .4, { fontScale: .88 }),
		enter: {
			x: 0,
			y: .8
		},
		camera: {
			travel: .06,
			zoomStart: 1.1,
			zoomEnd: 1.02
		},
		mood: "quiet"
	},
	"cinema-square": {
		region: region(.5, .5, .42, .4, { fontScale: .84 }),
		enter: {
			x: .7,
			y: .7
		},
		camera: {
			travel: .05,
			zoomStart: 1.12,
			zoomEnd: 1.03
		},
		mood: "quiet"
	},
	"cinema-portrait": {
		region: region(.5, .5, .32, .46, { fontScale: .8 }),
		enter: {
			x: 0,
			y: 1
		},
		camera: {
			travel: .06,
			zoomStart: 1.08,
			zoomEnd: 1.16
		},
		mood: "neutral"
	},
	"cinema-tall": {
		region: region(.5, .5, .24, .5, { fontScale: .72 }),
		enter: {
			x: .8,
			y: .4
		},
		camera: {
			travel: .07,
			zoomStart: 1.05,
			zoomEnd: 1.14
		},
		mood: "neutral"
	},
	"cinema-twin": {
		region: region(.33, .5, .3, .32, { fontScale: .76 }),
		enter: {
			x: -.9,
			y: .3
		},
		camera: {
			travel: .08,
			zoomStart: 1.06,
			zoomEnd: 1.13
		},
		mood: "neutral"
	},
	"bubble-drift": {
		region: region(.5, .5, .72, .36, { fontScale: .92 }),
		enter: {
			x: .5,
			y: 1
		},
		camera: {
			travel: .09,
			zoomStart: 1.05,
			zoomEnd: 1.12
		},
		mood: "neutral"
	},
	"cloud-window": {
		region: region(.5, .52, .46, .3, { fontScale: .84 }),
		enter: {
			x: 0,
			y: .8
		},
		camera: {
			travel: .05,
			zoomStart: 1.14,
			zoomEnd: 1.03
		},
		mood: "quiet"
	},
	"heart-burst": {
		region: region(.5, .52, .5, .3, { fontScale: .95 }),
		enter: {
			x: .8,
			y: .8
		},
		camera: {
			travel: .1,
			zoomStart: 1.08,
			zoomEnd: 1.16
		},
		mood: "loud"
	},
	"sparkle-field": {
		region: region(.5, .48, .64, .26, { fontScale: .7 }),
		enter: {
			x: .4,
			y: .6
		},
		camera: {
			travel: .04,
			zoomStart: 1.02,
			zoomEnd: 1.08
		},
		mood: "quiet"
	},
	"petal-arc": {
		region: region(.5, .6, .7, .3, { fontScale: .9 }),
		enter: {
			x: 0,
			y: 1.1
		},
		camera: {
			travel: .1,
			zoomStart: 1.04,
			zoomEnd: 1.12
		},
		mood: "neutral"
	},
	"scallop-band": {
		region: region(.5, .5, .76, .24, { fontScale: .88 }),
		enter: {
			x: .7,
			y: 0
		},
		camera: {
			travel: .12,
			zoomStart: 1.03,
			zoomEnd: 1.1
		},
		mood: "neutral"
	},
	"ribbon-loop": {
		region: region(.5, .5, .68, .22, {
			rotation: .04,
			fontScale: .86
		}),
		enter: {
			x: -1.1,
			y: .6
		},
		camera: {
			travel: .11,
			zoomStart: 1.07,
			zoomEnd: 1.15
		},
		mood: "loud"
	},
	"round-plate": {
		region: region(.5, .5, .56, .36, { fontScale: .86 }),
		enter: {
			x: 0,
			y: .7
		},
		camera: {
			travel: .05,
			zoomStart: 1.1,
			zoomEnd: 1.02
		},
		mood: "quiet"
	},
	"halo-burst": {
		region: region(.5, .5, .46, .3, { fontScale: .95 }),
		enter: {
			x: 0,
			y: .9
		},
		camera: {
			travel: .08,
			zoomStart: 1.12,
			zoomEnd: 1.02
		},
		mood: "loud"
	},
	"iris-hole": {
		region: region(.28, .68, .44, .28, { fontScale: .78 }),
		enter: {
			x: -1,
			y: .6
		},
		camera: {
			travel: .09,
			zoomStart: 1.06,
			zoomEnd: 1.14
		},
		mood: "loud"
	},
	"slot-rail": {
		region: region(.5, .66, .72, .3, { fontScale: .9 }),
		enter: {
			x: .6,
			y: .9
		},
		camera: {
			travel: .12,
			zoomStart: 1.04,
			zoomEnd: 1.11
		},
		mood: "neutral"
	},
	"punch-row": {
		region: region(.5, .5, .76, .34, { fontScale: .92 }),
		enter: {
			x: 1.1,
			y: 0
		},
		camera: {
			travel: .13,
			zoomStart: 1.03,
			zoomEnd: 1.1
		},
		mood: "neutral"
	},
	"film-gate": {
		region: region(.5, .82, .66, .2, { fontScale: .8 }),
		enter: {
			x: 0,
			y: 1.1
		},
		camera: {
			travel: .08,
			zoomStart: 1.08,
			zoomEnd: 1.02
		},
		mood: "loud"
	},
	"cross-vent": {
		region: region(.5, .82, .66, .2, { fontScale: .8 }),
		enter: {
			x: 0,
			y: 1
		},
		camera: {
			travel: .07,
			zoomStart: 1.1,
			zoomEnd: 1.02
		},
		mood: "loud"
	},
	"louvre-slats": {
		region: region(.5, .8, .7, .22, { fontScale: .82 }),
		enter: {
			x: .8,
			y: .7
		},
		camera: {
			travel: .11,
			zoomStart: 1.05,
			zoomEnd: 1.13
		},
		mood: "neutral"
	},
	"ring-eye": {
		region: region(.5, .5, .26, .18, { fontScale: .62 }),
		enter: {
			x: 0,
			y: .7
		},
		camera: {
			travel: .05,
			zoomStart: 1.14,
			zoomEnd: 1.03
		},
		mood: "quiet"
	},
	"notch-stack": {
		region: region(.32, .5, .5, .34, { fontScale: .84 }),
		enter: {
			x: -1.1,
			y: .5
		},
		camera: {
			travel: .1,
			zoomStart: 1.05,
			zoomEnd: 1.13
		},
		mood: "neutral"
	},
	"wedge-gap": {
		region: region(.5, .78, .7, .24, { fontScale: .82 }),
		enter: {
			x: 0,
			y: 1.2
		},
		camera: {
			travel: .12,
			zoomStart: 1.06,
			zoomEnd: 1.14
		},
		mood: "loud"
	},
	"dot-sieve": {
		region: region(.75, .5, .38, .3, { fontScale: .78 }),
		enter: {
			x: .9,
			y: .4
		},
		camera: {
			travel: .06,
			zoomStart: 1.03,
			zoomEnd: 1.09
		},
		mood: "quiet"
	},
	"sight-mark": {
		region: region(.5, .5, .46, .2, { fontScale: .85 }),
		enter: {
			x: 0,
			y: .8
		},
		camera: {
			travel: .06,
			zoomStart: 1.12,
			zoomEnd: 1.02
		},
		mood: "loud"
	},
	"dial-scale": {
		region: region(.5, .5, .36, .2, { fontScale: .8 }),
		enter: {
			x: .7,
			y: .5
		},
		camera: {
			travel: .05,
			zoomStart: 1.1,
			zoomEnd: 1.02
		},
		mood: "neutral"
	},
	"chevron-run": {
		region: region(.5, .52, .72, .3, { fontScale: .9 }),
		enter: {
			x: 0,
			y: -1.1
		},
		camera: {
			travel: .14,
			zoomStart: 1.04,
			zoomEnd: 1.12
		},
		mood: "neutral"
	},
	"tally-column": {
		region: region(.38, .5, .6, .32, {
			align: "left",
			fontScale: .76
		}),
		enter: {
			x: -.9,
			y: .3
		},
		camera: {
			travel: .05,
			zoomStart: 1.02,
			zoomEnd: 1.08
		},
		mood: "quiet"
	},
	"grid-focus": {
		region: region(.5, .5, .62, .22, { fontScale: .85 }),
		enter: {
			x: .8,
			y: .6
		},
		camera: {
			travel: .09,
			zoomStart: 1.05,
			zoomEnd: 1.13
		},
		mood: "neutral"
	},
	"axis-caps": {
		region: region(.5, .72, .66, .24, { fontScale: .82 }),
		enter: {
			x: 0,
			y: 1.2
		},
		camera: {
			travel: .13,
			zoomStart: 1.06,
			zoomEnd: 1.15
		},
		mood: "loud"
	},
	"strobe-slats": {
		region: region(.5, .5, .3, .36, { fontScale: .8 }),
		enter: {
			x: 1,
			y: 0
		},
		camera: {
			travel: .1,
			zoomStart: 1.08,
			zoomEnd: 1.16
		},
		mood: "loud"
	},
	"offset-plate": {
		region: region(.48, .62, .4, .2, { fontScale: .85 }),
		enter: {
			x: -.9,
			y: -.6
		},
		camera: {
			travel: .09,
			zoomStart: 1.07,
			zoomEnd: 1.15
		},
		mood: "loud"
	},
	"radial-comb": {
		region: region(.42, .4, .62, .3, { fontScale: .88 }),
		enter: {
			x: -1.2,
			y: -.4
		},
		camera: {
			travel: .11,
			zoomStart: 1.05,
			zoomEnd: 1.13
		},
		mood: "neutral"
	},
	"bracket-target": {
		region: region(.5, .28, .66, .24, { fontScale: .85 }),
		enter: {
			x: 0,
			y: -.9
		},
		camera: {
			travel: .06,
			zoomStart: 1.04,
			zoomEnd: 1.1
		},
		mood: "quiet"
	},
	"flow-channel": {
		region: region(.32, .5, .5, .3, { fontScale: .85 }),
		enter: {
			x: -1,
			y: .5
		},
		camera: {
			travel: .13,
			zoomStart: 1.04,
			zoomEnd: 1.12
		},
		mood: "neutral"
	},
	"twin-channel": {
		region: region(.5, .5, .4, .3, { fontScale: .85 }),
		enter: {
			x: 0,
			y: 1.2
		},
		camera: {
			travel: .14,
			zoomStart: 1.03,
			zoomEnd: 1.11
		},
		mood: "neutral"
	},
	"reed-run": {
		region: region(.5, .5, .3, .3, { fontScale: .72 }),
		enter: {
			x: 0,
			y: .9
		},
		camera: {
			travel: .1,
			zoomStart: 1.02,
			zoomEnd: 1.09
		},
		mood: "quiet"
	},
	"taper-channel": {
		region: region(.28, .5, .42, .3, { fontScale: .82 }),
		enter: {
			x: -1.1,
			y: .6
		},
		camera: {
			travel: .12,
			zoomStart: 1.05,
			zoomEnd: 1.14
		},
		mood: "neutral"
	},
	"chain-ports": {
		region: region(.32, .5, .5, .32, { fontScale: .8 }),
		enter: {
			x: -.8,
			y: .7
		},
		camera: {
			travel: .11,
			zoomStart: 1.03,
			zoomEnd: 1.1
		},
		mood: "quiet"
	},
	"dash-channel": {
		region: region(.3, .5, .46, .3, { fontScale: .84 }),
		enter: {
			x: 0,
			y: 1.3
		},
		camera: {
			travel: .15,
			zoomStart: 1.04,
			zoomEnd: 1.13
		},
		mood: "neutral"
	},
	"window-run": {
		region: region(.28, .5, .42, .3, { fontScale: .82 }),
		enter: {
			x: 0,
			y: 1.2
		},
		camera: {
			travel: .14,
			zoomStart: 1.04,
			zoomEnd: 1.12
		},
		mood: "neutral"
	},
	"bridge-span": {
		region: region(.5, .5, .72, .16, { fontScale: .85 }),
		enter: {
			x: 1.2,
			y: 0
		},
		camera: {
			travel: .12,
			zoomStart: 1.08,
			zoomEnd: 1.16
		},
		mood: "loud"
	},
	"braid-channel": {
		region: region(.5, .5, .34, .3, { fontScale: .8 }),
		enter: {
			x: 0,
			y: 1.1
		},
		camera: {
			travel: .13,
			zoomStart: 1.06,
			zoomEnd: 1.15
		},
		mood: "loud"
	},
	"port-ladder": {
		region: region(.3, .5, .46, .3, { fontScale: .78 }),
		enter: {
			x: -.9,
			y: .4
		},
		camera: {
			travel: .09,
			zoomStart: 1.02,
			zoomEnd: 1.09
		},
		mood: "quiet"
	},
	"apex-mass": {
		region: region(.5, .3, .62, .2, { fontScale: .9 }),
		enter: {
			x: 0,
			y: -1
		},
		camera: {
			travel: .12,
			zoomStart: 1.04,
			zoomEnd: 1.13
		},
		mood: "loud"
	},
	"ziggurat": {
		region: region(.5, .32, .5, .18, { fontScale: .85 }),
		enter: {
			x: 0,
			y: -.9
		},
		camera: {
			travel: .1,
			zoomStart: 1.06,
			zoomEnd: 1.15
		},
		mood: "loud"
	},
	"slab-wall": {
		region: region(.36, .5, .5, .24, { fontScale: .88 }),
		enter: {
			x: 1.2,
			y: 0
		},
		camera: {
			travel: .11,
			zoomStart: 1.05,
			zoomEnd: 1.12
		},
		mood: "neutral"
	},
	"cantilever": {
		region: region(.42, .42, .6, .14, { fontScale: .8 }),
		enter: {
			x: -1.3,
			y: 0
		},
		camera: {
			travel: .13,
			zoomStart: 1.04,
			zoomEnd: 1.12
		},
		mood: "loud"
	},
	"pylon-pair": {
		region: region(.5, .22, .7, .12, { fontScale: .75 }),
		enter: {
			x: 0,
			y: -.8
		},
		camera: {
			travel: .09,
			zoomStart: 1.08,
			zoomEnd: 1.02
		},
		mood: "loud"
	},
	"bunker-slit": {
		region: region(.5, .48, .72, .2, { fontScale: .86 }),
		enter: {
			x: .9,
			y: .4
		},
		camera: {
			travel: .08,
			zoomStart: 1.06,
			zoomEnd: 1.13
		},
		mood: "neutral"
	},
	"plinth-stack": {
		region: region(.5, .32, .44, .16, { fontScale: .82 }),
		enter: {
			x: 0,
			y: -.8
		},
		camera: {
			travel: .1,
			zoomStart: 1.05,
			zoomEnd: 1.13
		},
		mood: "neutral"
	},
	"buttress-run": {
		region: region(.5, .26, .7, .2, { fontScale: .86 }),
		enter: {
			x: .8,
			y: -.8
		},
		camera: {
			travel: .12,
			zoomStart: 1.03,
			zoomEnd: 1.11
		},
		mood: "loud"
	},
	"void-core": {
		region: region(.5, .2, .66, .18, { fontScale: .84 }),
		enter: {
			x: 0,
			y: -1.1
		},
		camera: {
			travel: .11,
			zoomStart: 1.07,
			zoomEnd: 1.15
		},
		mood: "loud"
	},
	"shear-block": {
		region: region(.5, .5, .56, .2, { fontScale: .88 }),
		enter: {
			x: 1,
			y: .5
		},
		camera: {
			travel: .12,
			zoomStart: 1.06,
			zoomEnd: 1.14
		},
		mood: "neutral"
	},
	"ridge-line": {
		region: region(.5, .42, .72, .2, { fontScale: .9 }),
		enter: {
			x: 0,
			y: -1
		},
		camera: {
			travel: .14,
			zoomStart: 1.03,
			zoomEnd: 1.12
		},
		mood: "neutral"
	},
	"chasm": {
		region: region(.25, .5, .38, .24, { fontScale: .82 }),
		enter: {
			x: -1.2,
			y: .4
		},
		camera: {
			travel: .1,
			zoomStart: 1.06,
			zoomEnd: 1.14
		},
		mood: "loud"
	},
	"overhang": {
		region: region(.44, .58, .6, .22, { fontScale: .88 }),
		enter: {
			x: 0,
			y: 1.1
		},
		camera: {
			travel: .11,
			zoomStart: 1.08,
			zoomEnd: 1.02
		},
		mood: "loud"
	},
	"step-well": {
		region: region(.5, .26, .66, .2, { fontScale: .85 }),
		enter: {
			x: 0,
			y: -.9
		},
		camera: {
			travel: .09,
			zoomStart: 1.04,
			zoomEnd: 1.12
		},
		mood: "neutral"
	},
	"pier-row": {
		region: region(.5, .4, .76, .14, { fontScale: .82 }),
		enter: {
			x: 1.1,
			y: 0
		},
		camera: {
			travel: .13,
			zoomStart: 1.03,
			zoomEnd: 1.1
		},
		mood: "neutral"
	},
	"revetment": {
		region: region(.46, .3, .6, .2, { fontScale: .86 }),
		enter: {
			x: -1,
			y: -.6
		},
		camera: {
			travel: .12,
			zoomStart: 1.05,
			zoomEnd: 1.13
		},
		mood: "neutral"
	},
	"tower-crop": {
		region: region(.28, .5, .44, .24, {
			align: "left",
			fontScale: .74
		}),
		enter: {
			x: -.8,
			y: .3
		},
		camera: {
			travel: .06,
			zoomStart: 1.02,
			zoomEnd: 1.09
		},
		mood: "quiet"
	},
	"lintel": {
		region: region(.5, .5, .76, .16, { fontScale: .9 }),
		enter: {
			x: -1.1,
			y: 0
		},
		camera: {
			travel: .1,
			zoomStart: 1.02,
			zoomEnd: 1.08
		},
		mood: "quiet"
	},
	"rubble-fan": {
		region: region(.56, .4, .5, .22, { fontScale: .84 }),
		enter: {
			x: 1.2,
			y: -.5
		},
		camera: {
			travel: .13,
			zoomStart: 1.07,
			zoomEnd: 1.16
		},
		mood: "loud"
	},
	"gnomon": {
		region: region(.66, .34, .46, .2, { fontScale: .78 }),
		enter: {
			x: .9,
			y: -.4
		},
		camera: {
			travel: .07,
			zoomStart: 1.03,
			zoomEnd: 1.1
		},
		mood: "quiet"
	},
	"monogatari-card": {
		region: region(.5, .5, .78, .5, { fontScale: 1.15 }),
		enter: {
			x: 0,
			y: .7
		},
		camera: {
			travel: .03,
			zoomStart: 1.02,
			zoomEnd: 1.07
		},
		mood: "quiet",
		sharedDecor: false
	},
	"monogatari-rule": {
		region: region(.5, .46, .76, .4, { fontScale: 1.05 }),
		enter: {
			x: .6,
			y: 0
		},
		camera: {
			travel: .04,
			zoomStart: 1.03,
			zoomEnd: 1.09
		},
		mood: "quiet",
		sharedDecor: false
	},
	"monogatari-edge": {
		region: region(.52, .5, .72, .46, {
			align: "left",
			fontScale: 1.05
		}),
		enter: {
			x: -.8,
			y: 0
		},
		camera: {
			travel: .05,
			zoomStart: 1.02,
			zoomEnd: 1.08
		},
		mood: "neutral",
		sharedDecor: false
	},
	"monogatari-stack": {
		region: region(.5, .5, .44, .62, { fontScale: 1 }),
		enter: {
			x: 0,
			y: .9
		},
		camera: {
			travel: .04,
			zoomStart: 1.05,
			zoomEnd: 1.12
		},
		mood: "quiet",
		sharedDecor: false
	},
	"monogatari-flash": {
		region: region(.5, .5, .82, .44, { fontScale: 1.3 }),
		enter: {
			x: 0,
			y: .5
		},
		camera: {
			travel: .02,
			zoomStart: 1.08,
			zoomEnd: 1.01
		},
		mood: "loud",
		sharedDecor: false
	}
};
var resolveTemperaShotProfile = (kind) => TEMPERA_SHOT_PROFILES[kind] ?? TEMPERA_SHOT_PROFILES["duo-split"];
/** Compositions a paragraph of this character is allowed to cut to. */
var resolveTemperaShotCandidates = (moods) => {
	const candidates = TEMPERA_SHOT_KINDS.filter((kind) => moods.includes(resolveTemperaShotProfile(kind).mood));
	return candidates.length > 0 ? candidates : TEMPERA_SHOT_KINDS;
};
//#endregion
//#region src/components/visualizer/tempera/temperaProgram.ts
var clamp = (value, min, max) => Math.min(max, Math.max(min, value));
var median = (values) => {
	if (values.length === 0) return .5;
	const sorted = [...values].sort((a, b) => a - b);
	const middle = Math.floor(sorted.length / 2);
	return sorted.length % 2 === 0 ? ((sorted[middle - 1] ?? sorted[middle]) + sorted[middle]) / 2 : sorted[middle];
};
var resolveTemperaParagraphGapThreshold = (lines) => {
	return clamp(median(lines.slice(1).map((line, index) => line.startTime - Math.min(getLineRenderEndTime(lines[index]), line.startTime)).filter((gap) => gap > 0)) * 2.5, 1.25, 3.5);
};
var PUNCTUATION_ONLY = /^[\s\p{P}\p{S}]+$/u;
var metadataChanged = (previous, next) => previous.blockIndex !== void 0 && next.blockIndex !== void 0 && previous.blockIndex !== next.blockIndex || previous.songPart !== void 0 && next.songPart !== void 0 && previous.songPart !== next.songPart;
var buildTemperaSegments = (line) => {
	if (!line.fullText) return [];
	const timeline = buildLineGraphemeTimeline(line);
	let cursor = 0;
	const ranges = splitLyricGraphemes(line.fullText).map((grapheme) => {
		const range = {
			start: cursor,
			end: cursor + grapheme.length
		};
		cursor = range.end;
		return range;
	});
	const parts = segmentLyricWords(line);
	const segments = parts.map((part, index) => {
		const startOffset = part.index;
		const endOffset = parts[index + 1]?.index ?? line.fullText.length;
		const graphemes = ranges.flatMap((range, rangeIndex) => range.end > startOffset && range.start < endOffset ? [rangeIndex] : []).map((graphemeIndex) => timeline[graphemeIndex]).filter(Boolean);
		return {
			text: line.fullText.slice(startOffset, endOffset),
			startOffset,
			endOffset,
			graphemes,
			startTime: graphemes[0]?.startTime ?? line.startTime,
			endTime: graphemes[graphemes.length - 1]?.endTime ?? line.endTime,
			isWordLike: part.isWordLike
		};
	});
	const sticky = [];
	for (const segment of segments) {
		const previous = sticky[sticky.length - 1];
		if (previous && !segment.isWordLike && !/^\s+$/u.test(segment.text)) {
			previous.text += segment.text;
			previous.endOffset = segment.endOffset;
			const tail = previous.endTime;
			const merged = segment.graphemes.map((grapheme) => grapheme.endTime > grapheme.startTime ? grapheme : {
				...grapheme,
				startTime: tail,
				endTime: tail
			});
			previous.graphemes.push(...merged);
			previous.endTime = Math.max(previous.endTime, ...merged.map((grapheme) => grapheme.endTime));
		} else sticky.push({
			...segment,
			graphemes: [...segment.graphemes]
		});
	}
	return sticky;
};
var splitOversizedDraft = (draft) => {
	const output = [];
	let remaining = draft.lines;
	let boundary = draft.boundary;
	let loopGuard = 0;
	while (remaining.length > 6 || remaining.length > 1 && remaining.at(-1).renderEndTime - remaining[0].line.startTime > 18) {
		if (loopGuard++ > 1e3) {
			console.error("splitOversizedDraft: Infinite loop detected, breaking");
			break;
		}
		const rawSplitIndex = remaining.slice(2, -1).map((line, offset) => ({
			splitIndex: offset + 2,
			gap: line.line.startTime - remaining[offset + 1].renderEndTime
		})).filter((candidate) => !Number.isNaN(candidate.gap)).sort((a, b) => b.gap - a.gap)[0]?.splitIndex ?? Math.min(4, remaining.length - 1);
		const splitIndex = Math.max(1, rawSplitIndex);
		output.push({
			lines: remaining.slice(0, splitIndex),
			boundary
		});
		remaining = remaining.slice(splitIndex);
		boundary = output.at(-1).lines.length >= 6 ? "line-cap" : "duration-cap";
	}
	output.push({
		lines: remaining,
		boundary
	});
	return output;
};
var classifyParagraph = (lines, index, total) => {
	if (lines.some((item) => item.line.isChorus || /chorus|副歌/i.test(item.line.songPart ?? ""))) return "chorus";
	if (lines.some((item) => /bridge|break|間奏|ブリッジ/i.test(item.line.songPart ?? ""))) return "break";
	if (index === total - 1) return "outro";
	const duration = lines.at(-1).renderEndTime - lines[0].line.startTime;
	const segmentCount = lines.reduce((sum, line) => sum + line.segments.filter((segment) => segment.isWordLike).length, 0);
	const punctuationCount = lines.reduce((sum, line) => sum + (line.line.fullText.match(/[!?！？…]/g)?.length ?? 0), 0);
	if (duration <= 3.5 || segmentCount <= 3) return "breath";
	if (punctuationCount >= 2 || segmentCount / Math.max(duration, 1) > 2.5) return "lift";
	return "verse";
};
var isRenderableSegment = (segment) => segment.text.trim().length > 0 && segment.graphemes.length > 0;
var SINGLE_HAN = /^\p{Script=Han}$/u;
/** How long the single-character glue below may hold a chunk open (the usual close is 2.2s). */
var SINGLE_HAN_GLUE_MAX_SECONDS = 3.2;
/** A one-character Chinese word (我, 想, 再), the unit the chunker must not cut between. */
var isSingleHanWord = (segment) => segment.isWordLike && SINGLE_HAN.test(segment.text);
/**
* Builds the lyric chunks that become shots. The default closes a chunk once it holds a seeded
* 2..4 words or has run for ~2.2s; whole-line mode keeps every renderable segment in one chunk.
*/
var buildShotChunks = (lines, seed, paragraphIndex, wholeLineLyrics) => {
	const chunks = [];
	lines.forEach((line) => {
		const usable = line.segments.map((segment, index) => ({
			segment,
			index
		})).filter((entry) => isRenderableSegment(entry.segment));
		if (usable.length === 0) return;
		if (wholeLineLyrics) {
			const first = usable[0];
			const last = usable.at(-1);
			chunks.push({
				lineIndex: line.sourceIndex,
				segmentStart: first.index,
				segmentEnd: last.index + 1,
				startTime: first.segment.startTime,
				endTime: Math.max(last.segment.endTime, first.segment.startTime + .2),
				lyricEndTime: Math.max(last.segment.endTime, first.segment.startTime + .2)
			});
			return;
		}
		let segmentStart = usable[0].index;
		let startTime = usable[0].segment.startTime;
		let words = 0;
		usable.forEach((entry, order) => {
			words += 1;
			const chunkSeed = hashVisualizerSeed(`${seed}:${paragraphIndex}:${line.sourceIndex}:${chunks.length}`);
			const target = 2 + Math.floor(visualizerHash01(chunkSeed, 1, 179) * 3);
			const spent = entry.segment.endTime - startTime;
			const isLast = order === usable.length - 1;
			if (!isLast && words < target && spent < 2.2) return;
			const next = usable[order + 1];
			if (!isLast && spent < SINGLE_HAN_GLUE_MAX_SECONDS && next && isSingleHanWord(entry.segment) && isSingleHanWord(next.segment) && next.segment.startOffset === entry.segment.endOffset) return;
			chunks.push({
				lineIndex: line.sourceIndex,
				segmentStart,
				segmentEnd: entry.index + 1,
				startTime,
				endTime: Math.max(entry.segment.endTime, startTime + .2),
				lyricEndTime: Math.max(entry.segment.endTime, startTime + .2)
			});
			if (next) {
				segmentStart = next.index;
				startTime = next.segment.startTime;
				words = 0;
			}
		});
	});
	return chunks.map((chunk, index) => ({
		...chunk,
		endTime: Math.max(chunk.startTime + .2, chunks[index + 1]?.startTime ?? chunk.endTime)
	}));
};
var buildCameraKeys = (kind, seed, flowAngle) => {
	const jitterX = (visualizerHash01(seed, 1, 11) - .5) * .02;
	const jitterY = (visualizerHash01(seed, 2, 23) - .5) * .02;
	const jitterZoom = visualizerHash01(seed, 3, 37) * .025;
	const jitterRotation = (visualizerHash01(seed, 4, 51) - .5) * .012;
	const { camera } = resolveTemperaShotProfile(kind);
	const travelX = Math.cos(flowAngle) * camera.travel;
	const travelY = Math.sin(flowAngle) * camera.travel;
	return {
		start: {
			x: -travelX / 2 + jitterX,
			y: -travelY / 2 + jitterY,
			zoom: camera.zoomStart + jitterZoom,
			rotation: jitterRotation
		},
		end: {
			x: travelX / 2 + jitterX,
			y: travelY / 2 + jitterY,
			zoom: camera.zoomEnd + jitterZoom,
			rotation: -jitterRotation
		}
	};
};
var buildDecorFragments = (pool, count, seed) => {
	const chars = Array.from(pool).filter((char) => char.trim().length > 0 && !PUNCTUATION_ONLY.test(char));
	if (chars.length === 0 || count <= 0) return [];
	return Array.from({ length: count }, (_, index) => {
		const char = chars[Math.floor(visualizerHash01(seed, index, 13) * chars.length) % chars.length];
		const onLeft = visualizerHash01(seed, index, 29) > .5;
		const edge = .03 + visualizerHash01(seed, index, 41) * .13;
		return {
			char,
			x: onLeft ? edge : 1 - edge,
			y: .08 + visualizerHash01(seed, index, 53) * .84,
			rotation: (visualizerHash01(seed, index, 67) - .5) * .5,
			scale: .26 + visualizerHash01(seed, index, 71) * .2
		};
	});
};
/**
* Picks the oversized decorative word for a shot. It is drawn from the words this shot is
* *not* setting, so the watermark reads as the phrase around the line rather than as a
* duplicate of it. Loud compositions skip it: they already carry a dominant shape.
*/
var buildDecorWatermark = (pool, seed, allowed) => {
	const words = pool.map((word) => word.trim()).filter((word) => word.length > 0 && word.length <= 12);
	if (!allowed || words.length === 0 || visualizerHash01(seed, 4, 107) > .62) return null;
	return {
		text: words[Math.floor(visualizerHash01(seed, 5, 109) * words.length) % words.length],
		x: .28 + visualizerHash01(seed, 6, 113) * .44,
		y: .26 + visualizerHash01(seed, 7, 127) * .48,
		rotation: (visualizerHash01(seed, 8, 131) - .5) * .5,
		scale: 2.6 + visualizerHash01(seed, 9, 137) * 1.9
	};
};
var buildDecorSpec = (paragraphKind, shotKind, seedKey, fragmentPool, watermarkPool, previousMotif) => {
	const seed = hashVisualizerSeed(seedKey);
	const motif = chooseWithoutRepeat(TEMPERA_DECOR_MOTIFS, seedKey, previousMotif);
	const sparse = resolveTemperaShotProfile(shotKind).mood === "quiet" || paragraphKind === "break" || paragraphKind === "outro";
	return {
		motif,
		hatchAngle: (visualizerHash01(seed, 1, 83) - .5) * (Math.PI / 2),
		crossCount: 1 + Math.floor(visualizerHash01(seed, 2, 89) * 3),
		scribbleSeed: mixVisualizerSeed(seed, 97),
		fragments: sparse ? buildDecorFragments(fragmentPool, 3 + Math.floor(visualizerHash01(seed, 3, 101) * 3), seed) : [],
		watermark: buildDecorWatermark(watermarkPool, seed, resolveTemperaShotProfile(shotKind).mood !== "loud")
	};
};
var resolveFlowAngle = (previous, seed) => {
	if (previous === null) return (visualizerHash01(seed, 6, 71) > .5 ? 1 : -1) * Math.PI / 2 + (visualizerHash01(seed, 8, 79) - .5) * .4;
	return previous + ((Math.sin(previous) >= 0 ? 1 : -1) * Math.PI / 2 - previous) * .3 + (visualizerHash01(seed, 7, 73) - .5) * .5;
};
var buildShots = (lines, songLines, kind, paragraphIndex, seed, previousKind, previousMotif, previousFlow, wholeLineLyrics) => {
	let lastKind = previousKind;
	let lastMotif = previousMotif;
	let lastFlow = previousFlow;
	const paragraphEnd = lines.at(-1)?.renderEndTime ?? 0;
	const chunks = buildShotChunks(lines, seed, paragraphIndex, wholeLineLyrics);
	const byIndex = new Map(lines.map((line) => [line.sourceIndex, line]));
	return chunks.map((chunk, shotIndex) => {
		const sliceSegments = byIndex.get(chunk.lineIndex)?.segments.slice(chunk.segmentStart, chunk.segmentEnd) ?? [];
		const sliceText = sliceSegments.map((segment) => segment.text).join("");
		const wordCount = sliceSegments.filter((segment) => segment.isWordLike).length;
		const shotKind = chooseWithoutRepeat(resolveTemperaShotCandidates(kind === "breath" || kind !== "chorus" && wordCount <= 2 ? ["quiet"] : kind === "chorus" ? ["neutral", "loud"] : [
			"quiet",
			"neutral",
			"loud"
		]), `${seed}:${paragraphIndex}:${shotIndex}:${sliceText}`, lastKind);
		lastKind = shotKind;
		const cameraSeed = hashVisualizerSeed(`${seed}:${paragraphIndex}:${shotIndex}:camera`);
		const flowAngle = resolveFlowAngle(lastFlow, cameraSeed);
		lastFlow = flowAngle;
		const { start, end } = buildCameraKeys(shotKind, cameraSeed, flowAngle);
		const outsideSlice = lines.flatMap((item) => item.sourceIndex === chunk.lineIndex ? item.segments.filter((_, index) => index < chunk.segmentStart || index >= chunk.segmentEnd) : item.segments);
		const decorPool = outsideSlice.length > 0 ? outsideSlice : songLines.flatMap((item) => item.sourceIndex === chunk.lineIndex ? [] : item.segments);
		const fragmentPool = decorPool.map((segment) => segment.text).join("");
		const watermarkPool = decorPool.filter((segment) => segment.isWordLike).map((segment) => segment.text);
		const decor = buildDecorSpec(kind, shotKind, `${seed}:${paragraphIndex}:${shotIndex}:decor`, fragmentPool, watermarkPool, lastMotif);
		lastMotif = decor.motif;
		const slices = [{
			lineIndex: chunk.lineIndex,
			segmentStart: chunk.segmentStart,
			segmentEnd: chunk.segmentEnd
		}];
		return {
			id: `p${paragraphIndex}-s${shotIndex}`,
			kind: shotKind,
			startTime: chunk.startTime,
			endTime: shotIndex === chunks.length - 1 ? Math.max(chunk.endTime, paragraphEnd) : chunk.endTime,
			lyricEndTime: chunk.lyricEndTime,
			slices,
			isBridge: false,
			camera: start,
			cameraEnd: end,
			flowAngle,
			decor
		};
	});
};
/** Gaps shorter than this are already covered by the paragraph transition itself. */
var BRIDGE_MIN_GAP = 1.2;
var BRIDGE_MAX_LENGTH = 5;
/**
* Fills an instrumental gap with lyric-free shots. They run through the same hand-off, camera
* and decor machinery as any other shot, so a long gap keeps moving instead of holding the
* last sung composition - and the paragraph transition at the far end has something to carry.
*/
var buildBridgeShots = (paragraphKind, paragraphIndex, seed, fragmentPool, gapStart, gapEnd, previousKind, previousMotif, previousFlow) => {
	const gap = gapEnd - gapStart;
	if (gap < BRIDGE_MIN_GAP) return [];
	const count = Math.min(3, Math.max(1, Math.ceil(gap / BRIDGE_MAX_LENGTH)));
	const step = gap / count;
	let lastKind = previousKind;
	let lastMotif = previousMotif;
	let lastFlow = previousFlow;
	return Array.from({ length: count }, (_, index) => {
		const shotKind = chooseWithoutRepeat(resolveTemperaShotCandidates(["quiet", "neutral"]), `${seed}:${paragraphIndex}:bridge${index}`, lastKind);
		lastKind = shotKind;
		const cameraSeed = hashVisualizerSeed(`${seed}:${paragraphIndex}:bridge${index}:camera`);
		const flowAngle = resolveFlowAngle(lastFlow, cameraSeed);
		lastFlow = flowAngle;
		const { start, end } = buildCameraKeys(shotKind, cameraSeed, flowAngle);
		const decor = buildDecorSpec(paragraphKind, shotKind, `${seed}:${paragraphIndex}:bridge${index}:decor`, fragmentPool, [], lastMotif);
		lastMotif = decor.motif;
		return {
			id: `p${paragraphIndex}-b${index}`,
			kind: shotKind,
			startTime: gapStart + step * index,
			endTime: gapStart + step * (index + 1),
			lyricEndTime: gapStart + step * (index + 1),
			slices: [],
			isBridge: true,
			camera: start,
			cameraEnd: end,
			flowAngle,
			decor
		};
	});
};
var compileTemperaProgram = (lines, seed = "tempera", options = {}) => {
	const compiled = lines.map((line, sourceIndex) => ({
		sourceIndex,
		line,
		renderEndTime: Math.max(line.startTime, Math.min(getLineRenderEndTime(line), lines[sourceIndex + 1]?.startTime ?? Number.POSITIVE_INFINITY)),
		segments: buildTemperaSegments(line)
	}));
	const paragraphGapThreshold = resolveTemperaParagraphGapThreshold(lines);
	const drafts = [];
	let current = {
		lines: [],
		boundary: "song-start"
	};
	compiled.forEach((line, index) => {
		const previous = compiled[index - 1];
		const gap = previous ? line.line.startTime - previous.renderEndTime : 0;
		const boundary = previous && metadataChanged(previous.line, line.line) ? "metadata" : previous && gap >= paragraphGapThreshold ? "time-gap" : null;
		if (boundary && current.lines.length > 0) {
			drafts.push(...splitOversizedDraft(current));
			current = {
				lines: [],
				boundary
			};
		}
		current.lines.push(line);
	});
	if (current.lines.length > 0) drafts.push(...splitOversizedDraft(current));
	const resolvedSeed = String(seed);
	let previousShot = null;
	let previousMotif = null;
	let previousFlow = null;
	let previousTransition = null;
	const paragraphs = drafts.map((draft, index) => {
		const kind = classifyParagraph(draft.lines, index, drafts.length);
		const lyricShots = buildShots(draft.lines, compiled, kind, index, resolvedSeed, previousShot, previousMotif, previousFlow, options.wholeLineLyrics === true);
		previousShot = lyricShots.at(-1)?.kind ?? previousShot;
		previousMotif = lyricShots.at(-1)?.decor.motif ?? previousMotif;
		previousFlow = lyricShots.at(-1)?.flowAngle ?? previousFlow;
		const next = drafts[index + 1];
		const endTime = draft.lines.at(-1).renderEndTime;
		const gap = next ? next.lines[0].line.startTime - endTime : 0;
		const bridgeShots = next ? buildBridgeShots(kind, index, resolvedSeed, draft.lines.map((item) => item.line.fullText).join(""), endTime, next.lines[0].line.startTime, previousShot, previousMotif, previousFlow) : [];
		const shots = [...lyricShots, ...bridgeShots];
		previousShot = shots.at(-1)?.kind ?? previousShot;
		previousMotif = shots.at(-1)?.decor.motif ?? previousMotif;
		previousFlow = shots.at(-1)?.flowAngle ?? previousFlow;
		const transitionKind = next ? chooseWithoutRepeat(TEMPERA_TRANSITION_KINDS, `${resolvedSeed}:${index}:transition`, previousTransition) : null;
		if (transitionKind) previousTransition = transitionKind;
		const transitionDuration = next ? Math.min(1, Math.max(.35, Math.max(gap, 0) + .3)) : 0;
		const transitionEndTime = next?.lines[0].line.startTime ?? endTime;
		return {
			id: `tempera-p${index}`,
			kind,
			boundary: draft.boundary,
			startTime: draft.lines[0].line.startTime,
			endTime,
			lines: draft.lines,
			shots,
			transitionOut: transitionKind ? {
				kind: transitionKind,
				startTime: Math.max(draft.lines[0].line.startTime, transitionEndTime - transitionDuration),
				endTime: transitionEndTime
			} : null
		};
	});
	paragraphs.forEach((paragraph, index) => {
		const incoming = paragraph.shots[0];
		const transition = paragraphs[index - 1]?.transitionOut;
		if (!incoming || !transition || transition.kind === "block-wipe") return;
		incoming.startTime = Math.min(incoming.startTime, Math.max(transition.startTime, paragraphs[index - 1].endTime));
	});
	return {
		version: 1,
		seed: resolvedSeed,
		paragraphGapThreshold,
		paragraphs
	};
};
var findTemperaParagraphIndexAtTime = (program, time) => {
	for (let index = program.paragraphs.length - 1; index >= 0; index -= 1) if (time >= program.paragraphs[index].startTime) return index;
	return 0;
};
//#endregion
//#region src/components/visualizer/tempera/VisualizerTempera.tsx
var VisualizerTempera_exports = /* @__PURE__ */ __exportAll({ default: () => VisualizerTempera });
var import_jsx_runtime = require_jsx_runtime();
var EMPTY_TEMPERA_LINES = [];
var VisualizerTempera = (props) => {
	const { currentTime, currentLineIndex, lines, theme, audioPower, audioBands, showText = true, lyricsFontScale = 1, staticMode = false, paused = false, seed = "tempera", coverUrl, temperaLayerImageAssets, songTitle, songArtist, songAlbum, isPlayerChromeHidden = false, hideTranslationSubtitle = false, subtitleOverlayLayout, subtitleTheme, subtitleFontScale, subtitleOverlayOpacity, subtitleOverlayBackground, subtitleUpcomingLyricsBlur, isPreviewMode = false, temperaTuning = DEFAULT_TEMPERA_TUNING } = props;
	const { t } = useTranslation();
	const hostRef = (0, import_react.useRef)(null);
	const pausedRef = (0, import_react.useRef)(paused);
	pausedRef.current = paused;
	const temperaTuningRef = (0, import_react.useRef)(temperaTuning);
	temperaTuningRef.current = temperaTuning;
	const renderQuality = useLyricRenderQuality(temperaTuning.render);
	const renderScale = isPreviewMode ? 1 : renderQuality.scale;
	const antialias = resolveLyricAntialias(isPreviewMode ? "auto" : renderQuality.antialias, !temperaTuning.postProcessEnabled);
	const renderScaleRef = (0, import_react.useRef)(renderScale);
	renderScaleRef.current = renderScale;
	const latestSongMetadataRef = (0, import_react.useRef)({
		title: songTitle,
		artist: songArtist,
		album: songAlbum
	});
	latestSongMetadataRef.current = {
		title: songTitle,
		artist: songArtist,
		album: songAlbum
	};
	const [coverColors, setCoverColors] = (0, import_react.useState)([]);
	const [imageBlobs, setImageBlobs] = (0, import_react.useState)(() => /* @__PURE__ */ new Map());
	const [runtimeFailed, setRuntimeFailed] = (0, import_react.useState)(false);
	const committedSong = useVisualizerSongCommit({
		seed,
		lines,
		currentTime,
		readyGraceMs: 3e3
	});
	const committedSeed = committedSong.seed;
	const committedLines = committedSong.lines;
	const isInstrumental = committedSong.isInstrumental;
	const virtualLines = (0, import_react.useMemo)(() => {
		if (!isInstrumental) return EMPTY_TEMPERA_LINES;
		const generated = [];
		for (let i = 0; i < 60; i++) generated.push({
			id: `virtual-block-${i}`,
			startTime: i * 8,
			endTime: i * 8 + 6,
			fullText: "♪",
			words: [],
			isChorus: false
		});
		return generated;
	}, [isInstrumental]);
	const programLines = showText ? committedLines.length > 0 ? committedLines : virtualLines : EMPTY_TEMPERA_LINES;
	const wholeLineLyrics = temperaTuning.wholeLineLyrics;
	const program = (0, import_react.useMemo)(() => compileTemperaProgram(programLines, committedSeed, { wholeLineLyrics }), [
		programLines,
		committedSeed,
		wholeLineLyrics
	]);
	const { activeLine, recentCompletedLine, nextLines } = useVisualizerRuntime({
		currentTime,
		currentLineIndex,
		lines,
		getLineEndTime: getLineRenderEndTime
	});
	const needsCoverColors = temperaTuning.colorMode === "gradient";
	(0, import_react.useEffect)(() => {
		if (!needsCoverColors || !coverUrl) {
			setCoverColors([]);
			return;
		}
		let active = true;
		extractRepresentativeColors(coverUrl, 5).then((colors) => {
			if (active) setCoverColors(colors);
		}).catch(() => {
			if (active) setCoverColors([]);
		});
		return () => {
			active = false;
		};
	}, [coverUrl, needsCoverColors]);
	const layerImages = temperaTuning.layerImages;
	const layerImagesRef = (0, import_react.useRef)(layerImages);
	layerImagesRef.current = layerImages;
	const injectedAssetsRef = (0, import_react.useRef)(temperaLayerImageAssets);
	injectedAssetsRef.current = temperaLayerImageAssets;
	const layerImageIds = layerImages.map((image) => image.id).join("|");
	const injectedAssetIds = (temperaLayerImageAssets ?? []).map((asset) => asset.id).join("|");
	(0, import_react.useEffect)(() => {
		const placements = layerImagesRef.current;
		const injected = injectedAssetsRef.current;
		if (placements.length === 0) {
			setImageBlobs((blobs) => blobs.size === 0 ? blobs : /* @__PURE__ */ new Map());
			return;
		}
		let active = true;
		(injected && injected.length > 0 ? Promise.all(injected.map(async (asset) => [asset.id, await fetch(asset.url).then((response) => response.blob())])).then((entries) => new Map(entries)) : loadTemperaLayerImageBlobs(placements)).then((blobs) => {
			if (active) setImageBlobs(blobs);
		}).catch(() => {
			if (active) setImageBlobs(/* @__PURE__ */ new Map());
		});
		return () => {
			active = false;
		};
	}, [layerImageIds, injectedAssetIds]);
	const songContext = (0, import_react.useMemo)(() => ({
		seed: committedSeed,
		program,
		theme,
		coverColors
	}), [
		committedSeed,
		coverColors,
		program,
		theme
	]);
	const runtimeRef = useVisualizerPixiHost({
		hostRef,
		label: "Tempera",
		rebuildKey: [
			currentTime,
			imageBlobs,
			lyricsFontScale,
			staticMode,
			antialias
		],
		song: songContext,
		create: async (host, song, signal) => {
			const { TemperaPixiRuntime } = await __vitePreload(async () => {
				const { TemperaPixiRuntime } = await import("./createTemperaPixiRuntime-DDnOjHHA.js");
				return { TemperaPixiRuntime };
			}, __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63]));
			const metadata = latestSongMetadataRef.current;
			const runtime = await TemperaPixiRuntime.create({
				host,
				songSeed: song.seed,
				program: song.program,
				theme: song.theme,
				tuning: temperaTuningRef.current,
				renderScale: renderScaleRef.current,
				antialias,
				currentTime,
				lyricsFontScale,
				staticMode,
				coverColors: song.coverColors,
				imageBlobs,
				paused: pausedRef.current,
				songTitle: metadata.title,
				songArtist: metadata.artist,
				songAlbum: metadata.album,
				signal
			});
			runtime.setSongMetadata(latestSongMetadataRef.current);
			runtime.setTuning(temperaTuningRef.current);
			runtime.setRenderScale(renderScaleRef.current);
			runtime.setPaused(pausedRef.current);
			return runtime;
		},
		swap: (runtime, song, signal) => runtime.swapSong(song, signal),
		destroy: (runtime) => runtime.destroy(),
		onFailedChange: setRuntimeFailed
	});
	(0, import_react.useEffect)(() => {
		runtimeRef.current?.setTuning(temperaTuning);
	}, [temperaTuning, runtimeRef]);
	(0, import_react.useEffect)(() => {
		runtimeRef.current?.setRenderScale(renderScale);
	}, [renderScale, runtimeRef]);
	(0, import_react.useEffect)(() => {
		runtimeRef.current?.setSongMetadata(latestSongMetadataRef.current);
	}, [
		songAlbum,
		songArtist,
		songTitle
	]);
	(0, import_react.useEffect)(() => {
		runtimeRef.current?.setPaused(paused);
	}, [paused]);
	(0, import_react.useEffect)(() => currentTime.on("change", () => {
		if (paused) runtimeRef.current?.renderOnce();
	}), [currentTime, paused]);
	const fallbackFontFamily = resolveThemeFontStack(theme);
	const fallbackFontWeight = resolveThemeFontWeight(theme, 600);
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
			}), (runtimeFailed || program.paragraphs.length === 0) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute inset-0 flex items-center justify-center px-10 text-center transition-opacity duration-300",
				style: {
					color: theme.primaryColor,
					fontFamily: fallbackFontFamily,
					fontWeight: fallbackFontWeight,
					fontSize: `clamp(2rem, ${5.4 * lyricsFontScale}vw, 5.6rem)`
				},
				children: showText && !isInstrumental ? activeLine?.fullText || t("ui.waitingForMusic") : null
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VisualizerSubtitleOverlay, {
			showText,
			activeLine,
			recentCompletedLine: creditsRecentCompletedLine,
			nextLines,
			theme,
			subtitleTheme,
			translationFontSize: `clamp(${1.05 * lyricsFontScale}rem, ${2.2 * lyricsFontScale}vw, ${1.25 * lyricsFontScale}rem)`,
			upcomingFontSize: `clamp(${.9 * lyricsFontScale}rem, ${1.8 * lyricsFontScale}vw, ${1.05 * lyricsFontScale}rem)`,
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
export { VisualizerTempera as default, findTemperaParagraphIndexAtTime as n, resolveTemperaShotProfile as r, VisualizerTempera_exports as t };
