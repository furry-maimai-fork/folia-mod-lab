import { t as PIXI_FILTER_VERTEX } from "./pixiFilterVertex-CZzI9yZf.js";
//#region src/components/visualizer/sonnet/sonnetMotion.ts
var clamp01 = (value) => Math.min(1, Math.max(0, value));
var cubicCoordinate = (point1, point2, time) => {
	const inverse = 1 - time;
	return 3 * inverse * inverse * time * point1 + 3 * inverse * time * time * point2 + time * time * time;
};
var resolveCubicBezier = (x1, y1, x2, y2, value) => {
	const target = clamp01(value);
	if (target === 0 || target === 1) return target;
	let low = 0;
	let high = 1;
	let parameter = target;
	for (let iteration = 0; iteration < 12; iteration += 1) {
		if (cubicCoordinate(x1, x2, parameter) < target) low = parameter;
		else high = parameter;
		parameter = (low + high) / 2;
	}
	return cubicCoordinate(y1, y2, parameter);
};
var easeSonnetInOut = (value) => resolveCubicBezier(.65, 0, .35, 1, value);
var resolveSonnetAnimationScale = (theme) => theme.animationIntensity === "calm" ? .65 : theme.animationIntensity === "chaotic" ? 1.35 : 1;
var easeSonnetExpoOut = (value) => value === 1 ? 1 : 1 - Math.pow(2, -10 * value);
var easeSonnetElasticOut = (value) => {
	const p = .3;
	return Math.pow(2, -10 * value) * Math.sin((value - p / 4) * (2 * Math.PI) / p) + 1;
};
var resolveShotProgress = (shot, time) => clamp01((time - shot.startTime) / Math.max(shot.endTime - shot.startTime, .001));
var resolveSegmentProgress = (startTime, endTime, time) => easeSonnetExpoOut(clamp01((time - startTime) / Math.max(endTime - startTime, .08)));
var resolveSonnetSegmentDepth = (role, random = Math.random) => {
	if (role !== "decoration") return 0;
	return random() > .5 ? .5 + random() * .8 : -.5 - random() * .8;
};
var resolveSonnetSegmentNormalOffset = (role, layoutDirection, rotation, fontSize, randomValue) => {
	if (role !== "support") return {
		x: 0,
		y: 0
	};
	const distance = (Math.min(1, Math.max(0, randomValue)) * 2 - 1) * fontSize * .3;
	const normalAngle = rotation + (layoutDirection === "vertical" ? 0 : Math.PI / 2);
	return {
		x: Math.cos(normalAngle) * distance,
		y: Math.sin(normalAngle) * distance
	};
};
var SONNET_CAMERA_SMOOTHING_SAMPLES = [
	{
		offset: -1,
		weight: 1
	},
	{
		offset: -.5,
		weight: 4
	},
	{
		offset: 0,
		weight: 6
	},
	{
		offset: .5,
		weight: 4
	},
	{
		offset: 1,
		weight: 1
	}
];
var resolveSonnetSmoothedCameraFocus = (time, startTime, endTime, sampleFocus, smoothingWindow = .12, maxBlendDistance = 96) => {
	const safeStart = Math.min(startTime, endTime);
	const safeEnd = Math.max(startTime, endTime);
	const radius = Math.max(0, smoothingWindow);
	if (radius === 0 || safeStart === safeEnd) return sampleFocus(Math.min(safeEnd, Math.max(safeStart, time)));
	const samples = SONNET_CAMERA_SMOOTHING_SAMPLES.map(({ offset, weight }) => {
		return {
			point: sampleFocus(Math.min(safeEnd, Math.max(safeStart, time + offset * radius))),
			weight
		};
	});
	const center = samples[2].point;
	const maxDistanceSquared = Math.max(0, maxBlendDistance) ** 2;
	let x = 0;
	let y = 0;
	let totalWeight = 0;
	samples.forEach(({ point, weight }) => {
		if ((point.x - center.x) ** 2 + (point.y - center.y) ** 2 > maxDistanceSquared) return;
		x += point.x * weight;
		y += point.y * weight;
		totalWeight += weight;
	});
	return {
		x: x / totalWeight,
		y: y / totalWeight
	};
};
var resolveSonnetFocusWeights = (ranges, time, sigma = .35) => {
	if (ranges.length === 0) return [];
	const safeSigma = Math.max(.001, sigma);
	const logWeights = ranges.map((range) => {
		const startTime = Math.min(range.startTime, range.endTime);
		const endTime = Math.max(range.startTime, range.endTime);
		const distance = time < startTime ? startTime - time : time > endTime ? time - endTime : 0;
		return -(distance * distance) / (2 * safeSigma * safeSigma);
	});
	const maxLogWeight = Math.max(...logWeights);
	const weights = logWeights.map((weight) => Math.exp(weight - maxLogWeight));
	const totalWeight = weights.reduce((total, weight) => total + weight, 0);
	return weights.map((weight) => weight / totalWeight);
};
var resolveShotPathProgress = (kind, progress) => {
	const linear = clamp01(progress);
	if (kind === "tracking-ribbon" || kind === "fragment-collage" || kind === "quiet-tableau" || kind === "poster-blocks") return linear * .55 + easeSonnetInOut(linear) * .45;
	if (linear < .18) return easeSonnetExpoOut(linear / .18) * .22;
	if (linear < .78) return .22 + (linear - .18) / .6 * .56;
	const settle = (linear - .78) / .22;
	return .78 + (1 - (1 - settle) * (1 - settle)) * .22;
};
var resolveShotMotionFrame = (kind, progress) => {
	const linear = clamp01(progress);
	const eased = resolveShotPathProgress(kind, linear);
	return {
		"editorial-column": {
			x: -.055 + eased * .095,
			y: .025 - eased * .04,
			scale: .98 + eased * .07,
			rotation: -.006 + eased * .01
		},
		"type-impact": {
			x: -.035 + eased * .07,
			y: .018 - eased * .028,
			scale: 1 + (1 - easeSonnetExpoOut(Math.min(linear / .18, 1))) * .22 + eased * .08,
			rotation: -.01 + eased * .016
		},
		"fragment-collage": {
			x: -.045 + eased * .085,
			y: .028 - Math.sin(eased * Math.PI) * .055,
			scale: .97 + eased * .09,
			rotation: -.014 + eased * .028
		},
		"tracking-ribbon": {
			x: -.16 + eased * .28,
			y: .05 - eased * .085,
			scale: .98 + eased * .07,
			rotation: .008 - eased * .014
		},
		"mask-reveal": {
			x: .035 - eased * .065,
			y: .1 - eased * .135,
			scale: .96 + eased * .12,
			rotation: -.006 + eased * .009
		},
		"poster-blocks": {
			x: -.012 + eased * .024,
			y: .008 - eased * .016,
			scale: .99 + eased * .025,
			rotation: -.0015 + eased * .003
		},
		"quiet-tableau": {
			x: -.022 + eased * .04,
			y: .014 - eased * .025,
			scale: 1 + eased * .028,
			rotation: -.002 + eased * .003
		}
	}[kind];
};
var SONNET_CAMERA_BREATH_MAX_OFFSET = .006;
var SONNET_CAMERA_BREATH_MAX_SCALE = .002;
var SONNET_CAMERA_BREATH_MAX_ROTATION = .0015;
var resolveSonnetCameraBreath = (time, phase = 0) => {
	const tau = time * Math.PI * 2;
	return {
		x: (Math.sin(tau * .13 + phase) * .65 + Math.sin(tau * .31 + phase * 1.7) * .35) * SONNET_CAMERA_BREATH_MAX_OFFSET,
		y: (Math.cos(tau * .11 + phase * 2.3) * .65 + Math.sin(tau * .29 + phase * .9) * .35) * SONNET_CAMERA_BREATH_MAX_OFFSET,
		scale: Math.sin(tau * .09 + phase * 1.3) * SONNET_CAMERA_BREATH_MAX_SCALE,
		rotation: Math.sin(tau * .07 + phase * 2.9) * SONNET_CAMERA_BREATH_MAX_ROTATION
	};
};
var resolveSonnetBreathWeight = (time, revealDoneTime, rampDuration = 1.2) => {
	if (rampDuration <= 0) return time >= revealDoneTime ? 1 : 0;
	return easeSonnetInOut(clamp01((time - revealDoneTime) / rampDuration));
};
var resolveTimelineShake = (time, intensity) => {
	if (intensity <= 0) return {
		x: 0,
		y: 0,
		rotation: 0
	};
	const shakeX = Math.sin(time * 123.456) * Math.cos(time * 789.123);
	const shakeY = Math.cos(time * 345.678) * Math.sin(time * 901.234);
	const shakeRot = Math.sin(time * 567.89);
	return {
		x: shakeX * .02 * intensity,
		y: shakeY * .02 * intensity,
		rotation: shakeRot * .005 * intensity
	};
};
//#endregion
//#region src/components/visualizer/sonnet/sonnetLensFilter.ts
var fragment = `
in vec2 vTextureCoord;
out vec4 finalColor;

uniform sampler2D uTexture;
uniform highp vec4 uInputSize;
uniform vec4 uInputClamp;
uniform highp vec4 uOutputFrame;
uniform float uDistortion;
uniform float uDispersion;

vec2 screenToTextureUv(vec2 screenUv) {
    return screenUv * uOutputFrame.zw * uInputSize.zw;
}

vec4 sampleInside(vec2 uv) {
    if (uv.x < uInputClamp.x || uv.y < uInputClamp.y
        || uv.x > uInputClamp.z || uv.y > uInputClamp.w) {
        return vec4(0.0);
    }
    return texture(uTexture, uv);
}

void main(void) {
    vec2 screenUv = vTextureCoord * uInputSize.xy / max(uOutputFrame.zw, vec2(1.0));
    vec2 centered = screenUv - 0.5;
    float aspect = uOutputFrame.z / max(uOutputFrame.w, 1.0);
    centered.x *= aspect;

    float radiusSquared = dot(centered, centered);
    // Keep the low end subtle but leave enough headroom for the broad barrel warp in the
    // reference look; the UI/store expose this as a 0..2 amount.
    float curvature = uDistortion * 0.32;
    float radialScale = 1.0 - curvature * radiusSquared
        + curvature * 0.16 * radiusSquared * radiusSquared;
    vec2 lensCentered = centered * radialScale;
    lensCentered.x /= aspect;
    vec2 lensUv = lensCentered + 0.5;

    float radius = sqrt(radiusSquared);
    vec2 radialDirection = radius > 0.0001 ? centered / radius : vec2(0.0);
    float edgeWeight = smoothstep(0.12, 0.9, radius);
    vec2 dispersion = radialDirection * uDispersion * 0.012 * edgeWeight;
    dispersion.x /= aspect;

    vec4 center = sampleInside(screenToTextureUv(lensUv));
    vec4 redSample = sampleInside(screenToTextureUv(lensUv + dispersion));
    vec4 blueSample = sampleInside(screenToTextureUv(lensUv - dispersion));
    float alpha = max(center.a, max(redSample.a, blueSample.a));
    float coreWeight = 0.84 - clamp(uDispersion, 0.0, 1.0) * 0.18;
    vec3 core = center.rgb * coreWeight;
    vec3 separated = vec3(redSample.r, center.g, blueSample.b);
    // Keep a neutral core for thin MG strokes, then add the displaced channels as colored
    // fringes. Without this fallback, a one-pixel line can sample transparent red/blue texels
    // and become an unintended green-only stroke.
    vec3 color = max(core, separated);

    // Pixi render textures are premultiplied; the max channel values remain premultiplied.
    finalColor = vec4(color, alpha);
}
`;
var createSonnetLensFilter = (pixi, amounts) => {
	const uniforms = new pixi.UniformGroup({
		uDistortion: {
			value: amounts.distortion,
			type: "f32"
		},
		uDispersion: {
			value: amounts.dispersion,
			type: "f32"
		}
	});
	return new pixi.Filter({
		glProgram: pixi.GlProgram.from({
			vertex: PIXI_FILTER_VERTEX,
			fragment,
			name: "sonnet-lens-distortion"
		}),
		resources: { lensUniforms: uniforms },
		antialias: "on"
	});
};
//#endregion
//#region src/components/visualizer/sonnet/sonnetPrintFilters.ts
var rgbShiftFragment = `
in vec2 vTextureCoord;
out vec4 finalColor;

uniform sampler2D uTexture;
uniform highp vec4 uInputSize;
uniform vec4 uInputClamp;
uniform float uAmount;

vec4 sampleInside(vec2 uv) {
    if (uv.x < uInputClamp.x || uv.y < uInputClamp.y
        || uv.x > uInputClamp.z || uv.y > uInputClamp.w) {
        return vec4(0.0);
    }
    return texture(uTexture, uv);
}

void main(void) {
    vec2 offset = vec2(0.9063, 0.4226) * uAmount * 3.0 * uInputSize.zw;
    vec4 redSample = sampleInside(vTextureCoord + offset);
    vec4 center = sampleInside(vTextureCoord);
    vec4 blueSample = sampleInside(vTextureCoord - offset);
    float alpha = max(center.a, max(redSample.a, blueSample.a));
    float coreWeight = 0.84 - clamp(uAmount, 0.0, 1.0) * 0.18;
    vec3 core = center.rgb * coreWeight;
    vec3 separated = vec3(redSample.r, center.g, blueSample.b);
    // Preserve a neutral core for thin strokes so transparent red/blue offset samples cannot
    // collapse a white MG line into an unintended green-only result.
    finalColor = vec4(max(core, separated), alpha);
}
`;
var halftoneFragment = `
in vec2 vTextureCoord;
out vec4 finalColor;

uniform sampler2D uTexture;
uniform highp vec4 uInputSize;
uniform highp vec4 uInputPixel;
uniform float uAmount;

float dotScreen(vec2 fragCoord, float angle, float value, float cellSize, float edge) {
    float c = cos(angle);
    float s = sin(angle);
    vec2 rotated = mat2(c, s, -s, c) * fragCoord;
    float dist = length(fract(rotated / cellSize) - 0.5) * cellSize;
    float radius = sqrt(clamp(value, 0.0, 1.0)) * cellSize * 0.62;
    return 1.0 - smoothstep(radius - edge, radius + edge, dist);
}

void main(void) {
    vec4 color = texture(uTexture, vTextureCoord);
    if (color.a > 0.0) {
        color.rgb /= color.a;
    }
    // gl_FragCoord counts the pixels of the pass, which runs at the canvas resolution (a share
    // of it while a transition or outro blur is on): the screen is laid out in CSS pixels (cells
    // stay 5 wide whatever the resolution) and only the dot edge is kept at 1.2 pass pixels.
    float density = max(uInputPixel.x / uInputSize.x, 0.0001);
    vec2 cssCoord = gl_FragCoord.xy / density;
    float edge = 1.2 / density;
    float cellSize = 5.0;
    vec3 screened = vec3(
        dotScreen(cssCoord, radians(15.0), color.r, cellSize, edge),
        dotScreen(cssCoord, radians(75.0), color.g, cellSize, edge),
        dotScreen(cssCoord, radians(0.0), color.b, cellSize, edge)
    );
    color.rgb = mix(color.rgb, screened, uAmount);
    color.rgb *= color.a;
    finalColor = color;
}
`;
var vignetteFragment = `
in vec2 vTextureCoord;
out vec4 finalColor;

uniform sampler2D uTexture;
uniform highp vec4 uInputSize;
uniform highp vec4 uOutputFrame;
uniform float uAmount;

void main(void) {
    vec4 color = texture(uTexture, vTextureCoord);
    // The filtered container uses a viewport-sized filterArea, so this recovers stable
    // 0..1 viewport coordinates instead of coordinates derived from lyric bounds.
    vec2 screenUv = vTextureCoord * uInputSize.xy / uOutputFrame.zw;
    vec2 centered = screenUv - 0.5;
    centered.x *= uOutputFrame.z / uOutputFrame.w;
    float vignette = clamp(smoothstep(0.52, 1.08, length(centered)) * uAmount * 0.6, 0.0, 1.0);
    finalColor = mix(color, vec4(0.0, 0.0, 0.0, 1.0), vignette);
}
`;
var createPass = (pixi, name, fragment, amount) => new pixi.Filter({
	glProgram: pixi.GlProgram.from({
		vertex: PIXI_FILTER_VERTEX,
		fragment,
		name
	}),
	resources: { printUniforms: new pixi.UniformGroup({ uAmount: {
		value: amount,
		type: "f32"
	} }) },
	antialias: "on"
});
var createSonnetPrintFilters = (pixi, amounts) => {
	const filters = [];
	if (amounts.rgbShift > 0) filters.push(createPass(pixi, "sonnet-print-rgb-shift", rgbShiftFragment, amounts.rgbShift));
	if (amounts.halftone > 0) filters.push(createPass(pixi, "sonnet-print-halftone", halftoneFragment, amounts.halftone));
	if (amounts.vignette > 0) filters.push(createPass(pixi, "sonnet-print-vignette", vignetteFragment, amounts.vignette));
	return filters;
};
//#endregion
//#region src/components/visualizer/sonnet/sonnetPostProcess.ts
var NO_PRINT_EFFECTS = {
	rgbShift: 0,
	halftone: 0,
	vignette: 0
};
var resolveSonnetPostProcessProfile = (theme, tuning, staticMode) => {
	if (staticMode) return {
		glowStrength: 0,
		glowAlpha: 0,
		noise: 0,
		contrast: 0,
		glitchIntensity: 0,
		lensDistortion: 0,
		lensDispersion: 0,
		printEffects: NO_PRINT_EFFECTS
	};
	const motion = tuning.typographyMotion * resolveSonnetAnimationScale(theme);
	const postEnabled = tuning.postProcessEnabled;
	return {
		glowStrength: 2.8 + motion * 1.8,
		glowAlpha: Math.min(.62, .28 + motion * .12),
		noise: postEnabled ? tuning.postProcessGrain * .35 : 0,
		contrast: postEnabled ? tuning.postProcessContrast * .5 : 0,
		glitchIntensity: 1,
		lensDistortion: postEnabled ? tuning.postProcessLensDistortion : 0,
		lensDispersion: postEnabled ? tuning.postProcessLensDispersion : 0,
		printEffects: postEnabled ? {
			rgbShift: tuning.postProcessRgbShift,
			halftone: tuning.postProcessHalftone,
			vignette: tuning.postProcessVignette
		} : NO_PRINT_EFFECTS
	};
};
var createSonnetHaloLayer = (pixi, profile) => {
	const layer = new pixi.Container();
	const filters = [];
	if (profile.glowStrength > 0) {
		const blur = new pixi.BlurFilter({
			strength: profile.glowStrength,
			quality: 2,
			kernelSize: 5,
			resolution: .75
		});
		layer.filters = [blur];
		layer.alpha = profile.glowAlpha;
		layer.blendMode = "screen";
		filters.push(blur);
	}
	return {
		layer,
		filters
	};
};
/**
* Builds the scene post-process chain - lens, grain, contrast, then the print passes - and
* leaves attaching it to the caller. Shared with tempera, which sets its own pass resolution.
*/
var createSonnetPostProcessFilters = (pixi, amounts, seed) => {
	const filters = [];
	if (amounts.lensDistortion > 0 || amounts.lensDispersion > 0) filters.push(createSonnetLensFilter(pixi, {
		distortion: amounts.lensDistortion,
		dispersion: amounts.lensDispersion
	}));
	if (amounts.noise > 0) {
		const noise = new pixi.NoiseFilter({
			noise: amounts.noise,
			seed: seed % 1e4 / 1e4,
			antialias: "on"
		});
		filters.push(noise);
	}
	if (amounts.contrast > 0) {
		const colorMatrix = new pixi.ColorMatrixFilter();
		colorMatrix.contrast(amounts.contrast, false);
		colorMatrix.antialias = "on";
		filters.push(colorMatrix);
	}
	const printFilters = createSonnetPrintFilters(pixi, amounts.printEffects);
	if (printFilters.length > 0) filters.push(...printFilters);
	return filters;
};
var applySonnetScenePostProcess = (pixi, container, profile, seed) => {
	const filters = createSonnetPostProcessFilters(pixi, profile, seed);
	if (filters.length > 0) container.filters = filters;
	return filters;
};
//#endregion
export { resolveSonnetSegmentNormalOffset as _, clamp01 as a, easeSonnetInOut as c, resolveShotProgress as d, resolveSonnetAnimationScale as f, resolveSonnetSegmentDepth as g, resolveSonnetFocusWeights as h, resolveSonnetPostProcessProfile as i, resolveSegmentProgress as l, resolveSonnetCameraBreath as m, createSonnetHaloLayer as n, easeSonnetElasticOut as o, resolveSonnetBreathWeight as p, createSonnetPostProcessFilters as r, easeSonnetExpoOut as s, applySonnetScenePostProcess as t, resolveShotMotionFrame as u, resolveSonnetSmoothedCameraFocus as v, resolveTimelineShake as y };
