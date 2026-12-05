//#region src/types.ts
var DEFAULT_CLASSIC_TUNING = {
	enableWordRotation: true,
	breathingFloatMultiplier: 1,
	useLegacyLayout: false,
	wordSpacing: .7,
	avoidOverlap: false
};
var DEFAULT_CADENZA_TUNING = {
	render: {
		scale: "global",
		antialias: "global"
	},
	fontScale: 1.12,
	widthRatio: .72,
	motionAmount: 1,
	glowIntensity: 1,
	beamIntensity: 0
};
var DEFAULT_PARTITA_TUNING = {
	showGuideLines: true,
	useSemanticLayout: true,
	staggerMin: 20,
	staggerMax: 100,
	avoidOverlap: false
};
var DEFAULT_FUME_TUNING = {
	render: {
		scale: "global",
		antialias: "global"
	},
	hidePrintSymbols: false,
	disableGeometricBackground: true,
	backgroundObjectOpacity: .5,
	textHoldRatio: 1,
	cameraTrackingMode: "smooth",
	cameraSpeed: 1,
	glowIntensity: 1,
	heroScale: 1
};
var DEFAULT_CLADDAGH_TUNING = {
	focusScaleRatio: .65,
	radiusScale: 1,
	ellipseTiltDeg: 45,
	showAxisLine: true,
	letterSpacingOffset: 0,
	positionX: 0,
	positionY: 0,
	showTranslation: false,
	translationScale: 1,
	translationLetterSpacingOffset: 0
};
var DEFAULT_CAPPELLA_TUNING = {
	showEmoMessages: true,
	emojiPackSource: "builtin",
	avatarSource: "cover"
};
var DEFAULT_TILT_TUNING = {
	splitProbability: .75,
	tiltStyleProbability: .35,
	colorScheme: "default"
};
var DEFAULT_PENDOLO_TUNING = {
	render: {
		scale: "global",
		antialias: "global"
	},
	arcRadius: .42,
	arcAngleDeg: 100,
	wheelCenterX: 0,
	wheelCenterY: .5,
	tickSnappiness: 2,
	activeScale: 1.25,
	showGearDecor: "subtle",
	showCenterGradient: true,
	showCoverOnWatchFace: false,
	enableLineGlow: false,
	mirrorLayout: false,
	tiltDeg: 0,
	tiltAxisDeg: 0,
	parallaxDepth: 1,
	hubView: false,
	hubViewHeight: 1.4,
	hubViewBack: 1.2
};
var DEFAULT_SONNET_TUNING = {
	render: {
		scale: "global",
		antialias: "global"
	},
	cameraIntensity: 1,
	typographyMotion: 1,
	mgDensity: 1,
	showOnlyText: false,
	showGuide: true,
	showBackgroundMg: true,
	showFixedGeo: true,
	showGiantDecorativeText: true,
	showBackgroundDecor: true,
	enableTransitions: true,
	outerFrameMode: "full",
	textureResolution: 1.5,
	postProcessEnabled: false,
	postProcessGrain: .2,
	postProcessContrast: 0,
	postProcessRgbShift: 0,
	postProcessHalftone: 0,
	postProcessVignette: .85,
	postProcessLensDistortion: .3,
	postProcessLensDispersion: .6
};
var DEFAULT_SMART_BEAT_SETTINGS = {
	mode: "off",
	effects: {}
};
var DEFAULT_TEMPERA_LAYER_IMAGE = {
	align: "free",
	verticalAlign: "bottom",
	scale: .7,
	opacity: 1
};
var DEFAULT_TEMPERA_TUNING = {
	render: {
		scale: "global",
		antialias: "global"
	},
	cameraIntensity: 1,
	glyphMotion: 1,
	wholeLineLyrics: false,
	glyphSettleStretch: .5,
	depthOfField: 1,
	depthPan: 1,
	glyphDepth: 1,
	colorMode: "duo",
	showBlocks: true,
	showDecor: true,
	showCornerMarks: true,
	textInversion: true,
	layerImages: [],
	layerImageDepth: "back",
	layerImageFrequency: .6,
	enableTransitions: true,
	textureResolution: 1.5,
	postProcessEnabled: true,
	postProcessTextureCompression: false,
	postProcessGrain: .2,
	postProcessContrast: 0,
	postProcessRgbShift: 0,
	postProcessVignette: .85,
	postProcessLensDistortion: .3
};
var DEFAULT_LUMIERE_TUNING = {
	render: {
		scale: "global",
		antialias: "global"
	},
	lightIntensity: 1,
	audioResponse: 1,
	fogDensity: 1,
	darkField: .75,
	moteAmount: 1,
	bloom: 1,
	textBloom: 1,
	unlitOpacity: .22,
	windowNeighbors: 2,
	decay: 1,
	echo: 1,
	fogOctaves: 5,
	lineArt: true,
	frontBokeh: true,
	trails: true,
	hideTrails: false,
	seamlessTransitions: true,
	overlayFrame: true,
	textOnly: false,
	keywordColors: true,
	themeIcons: true,
	themeColorMix: .3,
	renderQuality: "full"
};
var DEFAULT_DIORAMA_GEOMETRY_VISIBILITY = {
	enabled: true,
	mode: "clouds",
	strands: true,
	blobs: true,
	ribbons: true,
	rings: true
};
var DIORAMA_PARTICLE_DENSITY_MAX = 1536;
var DIORAMA_PARTICLE_SCALE_MIN = .65;
var DIORAMA_PARTICLE_SCALE_MAX = 1.6;
var DIORAMA_PARTICLE_SCALE_STEP = .05;
var DIORAMA_PARTICLE_SIZE_MIN = DIORAMA_PARTICLE_SCALE_MIN;
var DIORAMA_PARTICLE_SIZE_MAX = DIORAMA_PARTICLE_SCALE_MAX;
var DIORAMA_PARTICLE_SIZE_STEP = DIORAMA_PARTICLE_SCALE_STEP;
var DIORAMA_PARTICLE_GLOW_INTENSITY_MIN = .1;
var DIORAMA_PARTICLE_GLOW_INTENSITY_MAX = 1.5;
var DIORAMA_PARTICLE_GLOW_INTENSITY_STEP = .05;
var DEFAULT_DIORAMA_TUNING = {
	render: {
		scale: "global",
		antialias: "global"
	},
	cameraSpeed: 1,
	motionAmount: 1,
	audioReactivity: 1,
	geometryVisibility: DEFAULT_DIORAMA_GEOMETRY_VISIBILITY,
	particleDensity: 576,
	particleScale: 1,
	particleGlowEnabled: true,
	particleGlowIntensity: .65,
	showParticles: true,
	backgroundParticleCircumference: 28,
	backgroundParticleRadial: 2,
	glowEnabled: true,
	glowIntensity: 1,
	soulEnabled: true,
	soulIntensity: 1,
	soulActiveEnabled: false,
	gradientEnabled: false,
	gradientIntensity: 1,
	keywordColoringEnabled: true
};
var MONET_CHROME_VISIBILITIES = [
	"auto",
	"always",
	"hidden"
];
var DEFAULT_MONET_BACKGROUND_TUNING = {
	backgroundSource: "cover-derived",
	backgroundLayout: "full-overlay",
	backgroundBlurPx: 6,
	backgroundOverlayOpacity: .74,
	backgroundGrayscale: 0,
	backgroundSaturation: 1.05,
	backgroundWash: .34,
	backgroundHalfPaneOffsetX: 0,
	backgroundWashColorMode: "theme",
	backgroundWashCustomColor: "#8fb7ff",
	backgroundDriftEnabled: true,
	backgroundDriftStrength: .5,
	backgroundStreaksEnabled: true
};
var DEFAULT_NOMAND_BACKGROUND_TUNING = {
	imageSource: "cover-derived",
	effect: "dithering",
	ditheringType: "8x8",
	size: 3,
	colorSteps: 4,
	originalColors: false,
	inverted: false,
	flutedGlassSize: .5,
	flutedGlassDistortion: .5,
	flutedGlassBlur: .08,
	paperTextureContrast: .32,
	paperTextureRoughness: .42,
	paperTextureFiber: .3,
	halftoneDotsSize: .5,
	halftoneDotsRadius: 1.25,
	halftoneDotsContrast: .4,
	halftoneDotsOriginalColors: false,
	halftoneDotsInverted: false,
	lensDistortionSpread: .45,
	lensDistortionBulge: .3,
	lensDistortionDispersion: .65,
	overlayEnabled: true,
	overlayOpacity: .35
};
var DEFAULT_LATENT_BACKGROUND_TUNING = {
	displayMode: "both",
	colorSource: "cover-theme",
	dynamicOnlyInPlayer: true,
	enhancedBeatResponse: true,
	ditheringSpeed: .1,
	ditheringAudioSpeed: 1.2,
	ditheringSize: 2.5,
	ditheringOpacity: .55,
	meshSpeed: .3,
	meshAudioSpeed: 2,
	meshDistortion: .8,
	meshSwirl: .1,
	overlayEnabled: true,
	overlayOpacity: .35
};
var DEFAULT_SORA_BACKGROUND_TUNING = { blank: false };
var DEFAULT_MONET_TUNING = {
	render: {
		scale: "global",
		antialias: "global"
	},
	keywordColoringEnabled: true,
	showDescription: true,
	descriptionVisibility: "auto",
	showAudioVisualization: true,
	audioStyle: "bar",
	fontScale: 1.2,
	portraitSource: "cover",
	portraitOffsetX: 0,
	portraitStyle: "square",
	showPortraitDragHanger: true,
	portraitHangerVisibility: "auto",
	mirrorLayout: false,
	customDescription: ""
};
var PlayerState = /* @__PURE__ */ function(PlayerState) {
	PlayerState["IDLE"] = "IDLE";
	PlayerState["PLAYING"] = "PLAYING";
	PlayerState["PAUSED"] = "PAUSED";
	return PlayerState;
}({});
//#endregion
//#region src/types/visualizerModes.ts
var BUILTIN_VISUALIZER_MODES = [
	"cadenza",
	"cappella",
	"claddagh",
	"classic",
	"diorama",
	"nebbia",
	"fume",
	"hanabi",
	"lumiere",
	"machi",
	"metaphor",
	"monet",
	"partita",
	"pendolo",
	"sonnet",
	"still",
	"tempera",
	"tilt"
];
var BUILTIN_VISUALIZER_BACKGROUND_MODES = [
	"common",
	"latent",
	"monet",
	"nomand",
	"sora",
	"url"
];
var DEFAULT_VISUALIZER_MODE = "classic";
var DEFAULT_VISUALIZER_BACKGROUND_MODE = "latent";
var VISUALIZER_MODE_SET = new Set(BUILTIN_VISUALIZER_MODES);
var VISUALIZER_BACKGROUND_MODE_SET = new Set(BUILTIN_VISUALIZER_BACKGROUND_MODES);
var isBuiltinVisualizerMode = (mode) => typeof mode === "string" && VISUALIZER_MODE_SET.has(mode);
var isBuiltinVisualizerBackgroundMode = (mode) => typeof mode === "string" && VISUALIZER_BACKGROUND_MODE_SET.has(mode);
var assertBuiltinModeList = (label, discovered, declared) => {
	const missing = discovered.filter((mode) => !declared.includes(mode));
	const stale = declared.filter((mode) => !discovered.includes(mode));
	if (missing.length === 0 && stale.length === 0) return;
	throw new Error(`[${label}] src/types/visualizerModes.ts 的清单与 entry 目录不一致：${missing.length > 0 ? ` 缺少 ${missing.join(", ")}；` : ""}${stale.length > 0 ? ` 多出 ${stale.join(", ")}；` : ""} 改完模式目录请同步这份清单。`);
};
//#endregion
export { DIORAMA_PARTICLE_GLOW_INTENSITY_STEP as A, DEFAULT_SORA_BACKGROUND_TUNING as C, DIORAMA_PARTICLE_DENSITY_MAX as D, DEFAULT_TILT_TUNING as E, PlayerState as F, DIORAMA_PARTICLE_SIZE_MIN as M, DIORAMA_PARTICLE_SIZE_STEP as N, DIORAMA_PARTICLE_GLOW_INTENSITY_MAX as O, MONET_CHROME_VISIBILITIES as P, DEFAULT_SONNET_TUNING as S, DEFAULT_TEMPERA_TUNING as T, DEFAULT_MONET_TUNING as _, assertBuiltinModeList as a, DEFAULT_PENDOLO_TUNING as b, DEFAULT_CADENZA_TUNING as c, DEFAULT_CLASSIC_TUNING as d, DEFAULT_DIORAMA_TUNING as f, DEFAULT_MONET_BACKGROUND_TUNING as g, DEFAULT_LUMIERE_TUNING as h, DEFAULT_VISUALIZER_MODE as i, DIORAMA_PARTICLE_SIZE_MAX as j, DIORAMA_PARTICLE_GLOW_INTENSITY_MIN as k, DEFAULT_CAPPELLA_TUNING as l, DEFAULT_LATENT_BACKGROUND_TUNING as m, BUILTIN_VISUALIZER_MODES as n, isBuiltinVisualizerBackgroundMode as o, DEFAULT_FUME_TUNING as p, DEFAULT_VISUALIZER_BACKGROUND_MODE as r, isBuiltinVisualizerMode as s, BUILTIN_VISUALIZER_BACKGROUND_MODES as t, DEFAULT_CLADDAGH_TUNING as u, DEFAULT_NOMAND_BACKGROUND_TUNING as v, DEFAULT_TEMPERA_LAYER_IMAGE as w, DEFAULT_SMART_BEAT_SETTINGS as x, DEFAULT_PARTITA_TUNING as y };
