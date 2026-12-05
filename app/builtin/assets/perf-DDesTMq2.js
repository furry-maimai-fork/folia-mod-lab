const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/stage-qS4oB2L9.js","assets/rolldown-runtime-DC62tzP2.js","assets/react-DGJh82ui.js","assets/react-dom-CXSXGzSp.js","assets/urlBackground-DWGA5EF_.js","assets/db-BxgqjJGa.js","assets/storagePrimitives-BVqCqepy.js","assets/playerBottomBarLayout-58U7Rkdx.js","assets/check-DGLiTBjh.js","assets/createLucideIcon-CIOTlMsf.js","assets/chevron-down-BCqrOXiB.js","assets/chevron-right-C3xAZ0-t.js","assets/info-CLhAkrCE.js","assets/colorMix-18bH04yK.js","assets/urlBackground-D9fnbuF4.css","assets/audio-waveform-swrWTkEK.js","assets/camera-BoiwZa4p.js","assets/contrast-DL-xUR5x.js","assets/disc-3-hfhNK-mo.js","assets/download-CzDGnfCp.js","assets/eye-off-Bvp476xw.js","assets/face-slightly-smiling-VVcq4WW-.js","assets/frame-BQUj7hzI.js","assets/ghost-P-JN5gWf.js","assets/highlighter-BAdSwUuv.js","assets/image-plus-CKRnHNkP.js","assets/loader-circle-B8AH6Dma.js","assets/move-D2wZykwP.js","assets/orbit-zZEcNOib.js","assets/plus-BQJWhTJ4.js","assets/replace-huzx640U.js","assets/rotate-cw-w8BFIImW.js","assets/scan-BwfNe3Re.js","assets/scissors-BHUbIVxj.js","assets/separator-vertical-CQ3kaPRc.js","assets/sparkles-DnulpmEL.js","assets/spline--5ltWkE-.js","assets/text-align-start-DovdTEbB.js","assets/trash-BSaaCBVb.js","assets/upload-DvOqxpkz.js","assets/wand-sparkles-U0ZwvdVo.js","assets/x-TrZXFPXm.js","assets/visualizerModes-4mwLQU-i.js","assets/appPlaybackHelpers-CpKfgjXr.js","assets/renderHints-Pal4_3Wz.js","assets/motionSignals-RTRVfzYW.js","assets/drumHits-DiJovKUM.js","assets/lyricRenderQuality-DBrYt9RT.js","assets/tuningDefinition-WdjLuKm6.js","assets/beatEffects-C9kXXtqz.js","assets/visualizerSeedHash-QUinXl6C.js","assets/graphemeTiming-IA4FA-oV.js","assets/estimatedLineTiming-B9rLgWda.js","assets/layout-XOiwsFxG.js","assets/rich-inline-D3f8ZuNR.js","assets/alternateText-DGBAkOyw.js","assets/subtitleTrackStyle-g20IPkUQ.js","assets/stage-bublVm5Q.css"])))=>i.map(i=>d[i]);
//#region \0vite/modulepreload-polyfill.js
(function polyfill() {
	const relList = document.createElement("link").relList;
	if (relList && relList.supports && relList.supports("modulepreload")) return;
	for (const link of document.querySelectorAll("link[rel=\"modulepreload\"]")) processPreload(link);
	new MutationObserver((mutations) => {
		for (const mutation of mutations) {
			if (mutation.type !== "childList") continue;
			for (const node of mutation.addedNodes) if (node.tagName === "LINK" && node.rel === "modulepreload") processPreload(node);
		}
	}).observe(document, {
		childList: true,
		subtree: true
	});
	function getFetchOpts(link) {
		const fetchOpts = {};
		if (link.integrity) fetchOpts.integrity = link.integrity;
		if (link.referrerPolicy) fetchOpts.referrerPolicy = link.referrerPolicy;
		if (link.crossOrigin === "use-credentials") fetchOpts.credentials = "include";
		else if (link.crossOrigin === "anonymous") fetchOpts.credentials = "omit";
		else fetchOpts.credentials = "same-origin";
		return fetchOpts;
	}
	function processPreload(link) {
		if (link.ep) return;
		link.ep = true;
		const fetchOpts = getFetchOpts(link);
		fetch(link.href, fetchOpts);
	}
})();
//#endregion
//#region src/utils/frameRateLimiter.ts
var VISUALIZER_FRAME_RATE_STORAGE_KEY = "visualizer_frame_rate";
var FRAME_INTERVAL_TOLERANCE_MS = 1;
var isVisualizerFrameRate = (value) => value === "off" || value === 120 || value === 90 || value === 60;
var parseVisualizerFrameRate = (value) => {
	if (value === "off" || value === "auto" || value === null) return "off";
	const parsed = Number(value);
	return isVisualizerFrameRate(parsed) ? parsed : "off";
};
var shouldProcessFrameAtRate = (timestampMs, lastProcessedTimestampMs, frameRate) => {
	if (frameRate === "off") return true;
	const intervalMs = 1e3 / frameRate - FRAME_INTERVAL_TOLERANCE_MS;
	return lastProcessedTimestampMs === 0 || timestampMs - lastProcessedTimestampMs >= intervalMs;
};
var reportAnimationFrameCallbackError = (error) => {
	console.error("Error in requestAnimationFrame callback:", error);
	setTimeout(() => {
		throw error;
	}, 0);
};
var createFrameRateLimitedRaf = (nativeRequestAnimationFrame, nativeCancelAnimationFrame, initialFrameRate = 60) => {
	let frameRate = initialFrameRate;
	let nextHandle = 1;
	let nativeFrameHandle = null;
	let lastProcessedTimestamp = 0;
	const callbacks = /* @__PURE__ */ new Map();
	const scheduleNativeFrame = () => {
		if (nativeFrameHandle !== null || callbacks.size === 0) return;
		nativeFrameHandle = nativeRequestAnimationFrame(processNativeFrame);
	};
	const processNativeFrame = (timestamp) => {
		nativeFrameHandle = null;
		if (!shouldProcessFrameAtRate(timestamp, lastProcessedTimestamp, frameRate)) {
			scheduleNativeFrame();
			return;
		}
		lastProcessedTimestamp = timestamp;
		const frameHandles = Array.from(callbacks.keys());
		for (const handle of frameHandles) {
			const callback = callbacks.get(handle);
			if (!callback) continue;
			callbacks.delete(handle);
			try {
				callback(timestamp);
			} catch (error) {
				reportAnimationFrameCallbackError(error);
			}
		}
		scheduleNativeFrame();
	};
	return {
		requestAnimationFrame: (callback) => {
			const handle = nextHandle;
			nextHandle += 1;
			callbacks.set(handle, callback);
			scheduleNativeFrame();
			return handle;
		},
		cancelAnimationFrame: (handle) => {
			callbacks.delete(handle);
			if (callbacks.size === 0 && nativeFrameHandle !== null) {
				nativeCancelAnimationFrame(nativeFrameHandle);
				nativeFrameHandle = null;
			}
		},
		setFrameRate: (nextFrameRate) => {
			frameRate = nextFrameRate;
			lastProcessedTimestamp = 0;
			if (nativeFrameHandle !== null) {
				nativeCancelAnimationFrame(nativeFrameHandle);
				nativeFrameHandle = null;
			}
			scheduleNativeFrame();
		},
		getFrameRate: () => frameRate
	};
};
var installedLimiter = null;
var setGlobalVisualizerFrameRate = (frameRate) => {
	if (typeof window === "undefined") return;
	if (frameRate === "off") {
		restoreGlobalVisualizerFrameRateLimiter();
		return;
	}
	if (!installedLimiter) {
		installGlobalVisualizerFrameRateLimiter(frameRate);
		return;
	}
	installedLimiter.setFrameRate(frameRate);
};
var requestUncappedAnimationFrame = (callback) => {
	return (window.__foliaNativeRequestAnimationFrame ?? window.requestAnimationFrame).call(window, callback);
};
var cancelUncappedAnimationFrame = (handle) => {
	(window.__foliaNativeCancelAnimationFrame ?? window.cancelAnimationFrame).call(window, handle);
};
var restoreGlobalVisualizerFrameRateLimiter = () => {
	if (typeof window === "undefined") return;
	const frameWindow = window;
	if (frameWindow.__foliaNativeRequestAnimationFrame) window.requestAnimationFrame = frameWindow.__foliaNativeRequestAnimationFrame;
	if (frameWindow.__foliaNativeCancelAnimationFrame) window.cancelAnimationFrame = frameWindow.__foliaNativeCancelAnimationFrame;
	installedLimiter = null;
};
var installGlobalVisualizerFrameRateLimiter = (overrideFrameRate) => {
	if (typeof window === "undefined") return;
	const initialFrameRate = overrideFrameRate ?? parseVisualizerFrameRate(window.localStorage.getItem("visualizer_frame_rate"));
	if (initialFrameRate === "off") {
		restoreGlobalVisualizerFrameRateLimiter();
		return;
	}
	if (installedLimiter) {
		installedLimiter.setFrameRate(initialFrameRate);
		return;
	}
	const frameWindow = window;
	frameWindow.__foliaNativeRequestAnimationFrame ??= window.requestAnimationFrame;
	frameWindow.__foliaNativeCancelAnimationFrame ??= window.cancelAnimationFrame;
	const nativeRequestAnimationFrame = (callback) => frameWindow.__foliaNativeRequestAnimationFrame?.call(window, callback) ?? 0;
	const nativeCancelAnimationFrame = (handle) => {
		frameWindow.__foliaNativeCancelAnimationFrame?.call(window, handle);
	};
	installedLimiter = createFrameRateLimitedRaf(nativeRequestAnimationFrame, nativeCancelAnimationFrame, initialFrameRate);
	window.requestAnimationFrame = installedLimiter.requestAnimationFrame;
	window.cancelAnimationFrame = installedLimiter.cancelAnimationFrame;
};
//#endregion
//#region \0vite/preload-helper.js
var scriptRel = "modulepreload";
var assetsURL = function(dep) {
	return "/builtin/" + dep;
};
var seen = {};
var __vitePreload = function preload(baseModule, deps, importerUrl) {
	let promise = Promise.resolve();
	if (deps && deps.length > 0) {
		const links = document.getElementsByTagName("link");
		const cspNonceMeta = document.querySelector("meta[property=csp-nonce]");
		const cspNonce = cspNonceMeta?.nonce || cspNonceMeta?.getAttribute("nonce");
		function allSettled(promises) {
			return Promise.all(promises.map((p) => Promise.resolve(p).then((value) => ({
				status: "fulfilled",
				value
			}), (reason) => ({
				status: "rejected",
				reason
			}))));
		}
		function importMetaResolve(specifier) {
			if (import.meta.resolve) return import.meta.resolve(specifier);
			return new URL(
				specifier,
				/** #__KEEP__ */
				import.meta.url
			).href;
		}
		promise = allSettled(deps.map((dep) => {
			dep = assetsURL(dep, importerUrl);
			dep = importMetaResolve(dep);
			if (dep in seen) return;
			seen[dep] = true;
			const isCss = dep.endsWith(".css");
			for (let i = links.length - 1; i >= 0; i--) {
				const link = links[i];
				if (link.href === dep && (!isCss || link.rel === "stylesheet")) return;
			}
			const link = document.createElement("link");
			link.rel = isCss ? "stylesheet" : scriptRel;
			if (!isCss) link.as = "script";
			link.crossOrigin = "";
			link.href = dep;
			if (cspNonce) link.setAttribute("nonce", cspNonce);
			document.head.appendChild(link);
			if (isCss) return new Promise((res, rej) => {
				link.addEventListener("load", res);
				link.addEventListener("error", () => rej(/* @__PURE__ */ new Error(`Unable to preload CSS for ${dep}`)));
			});
		}).filter((p) => p !== void 0));
	}
	function handlePreloadError(err) {
		const e = new Event("vite:preloadError", { cancelable: true });
		e.payload = err;
		window.dispatchEvent(e);
		if (!e.defaultPrevented) throw err;
	}
	return promise.then((res) => {
		for (const item of res || []) {
			if (item.status !== "rejected") continue;
			handlePreloadError(item.reason);
		}
		return baseModule().catch(handlePreloadError);
	});
};
//#endregion
//#region dev/perf/page.tsx
try {
	window.localStorage.clear();
} catch (error) {
	console.warn("[perf] localStorage could not be cleared", error);
}
installGlobalVisualizerFrameRateLimiter();
__vitePreload(() => import("./stage-qS4oB2L9.js").then((n) => n.t), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57]));
//#endregion
export { requestUncappedAnimationFrame as a, parseVisualizerFrameRate as i, VISUALIZER_FRAME_RATE_STORAGE_KEY as n, setGlobalVisualizerFrameRate as o, cancelUncappedAnimationFrame as r, __vitePreload as t };
