import { r as __toESM } from "./rolldown-runtime-DC62tzP2.js";
import { t as require_react } from "./react-DGJh82ui.js";
import { nt as useFirstFrameDrawn } from "./stage-qS4oB2L9.js";
//#region src/components/visualizer/pixi/pixiRuntimeHost.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var isAbort = (error) => error instanceof DOMException && error.name === "AbortError";
/**
* Returns a ref to the live runtime, for the mode's own live-update effects
* (`setTuning`, `setPaused`, `setSongMetadata`, ...). It is null before the first
* `create` resolves and after teardown.
*/
var useVisualizerPixiHost = ({ hostRef, label, rebuildKey, song, create, swap, destroy, onFailedChange }) => {
	const runtimeRef = (0, import_react.useRef)(null);
	const songRef = (0, import_react.useRef)(song);
	songRef.current = song;
	/** The song the live runtime is actually rendering; null while there is no runtime. */
	const appliedSongRef = (0, import_react.useRef)(null);
	const signalRef = (0, import_react.useRef)(null);
	const drainingRef = (0, import_react.useRef)(false);
	const createRef = (0, import_react.useRef)(create);
	createRef.current = create;
	const swapRef = (0, import_react.useRef)(swap);
	swapRef.current = swap;
	const destroyRef = (0, import_react.useRef)(destroy);
	destroyRef.current = destroy;
	const onFailedRef = (0, import_react.useRef)(onFailedChange);
	onFailedRef.current = onFailedChange;
	const firstFrameDrawn = useFirstFrameDrawn();
	const firstFrameDrawnRef = (0, import_react.useRef)(firstFrameDrawn);
	firstFrameDrawnRef.current = firstFrameDrawn;
	/**
	* Drains towards the newest song rather than queueing one handover per skip. Skipping faster
	* than a handover can finish is ordinary; running all of them back to back would leave the
	* screen wiping for seconds after the user stopped, so the in-flight one finishes and the
	* next hop goes straight to whatever is current by then.
	*/
	const drainSong = (0, import_react.useCallback)(async () => {
		if (drainingRef.current) return;
		drainingRef.current = true;
		try {
			for (;;) {
				const runtime = runtimeRef.current;
				const signal = signalRef.current;
				const next = songRef.current;
				if (!runtime || !signal || signal.aborted || next === appliedSongRef.current) break;
				await swapRef.current(runtime, next, signal);
				if (runtimeRef.current !== runtime || signal.aborted) break;
				appliedSongRef.current = next;
			}
		} catch (error) {
			if (!isAbort(error)) console.error(`[${label}] song handover failed`, error);
		} finally {
			drainingRef.current = false;
		}
	}, [label]);
	(0, import_react.useEffect)(() => {
		const host = hostRef.current;
		if (!host) return void 0;
		let disposed = false;
		let createdRuntime = null;
		let firstTick = 0;
		const abortController = new AbortController();
		signalRef.current = abortController.signal;
		onFailedRef.current?.(false);
		const initialSong = songRef.current;
		createRef.current(host, initialSong, abortController.signal).then((runtime) => {
			if (disposed) {
				destroyRef.current(runtime);
				return;
			}
			createdRuntime = runtime;
			runtimeRef.current = runtime;
			appliedSongRef.current = initialSong;
			firstTick = requestAnimationFrame(() => firstFrameDrawnRef.current());
			drainSong();
		}).catch((error) => {
			if (isAbort(error)) return;
			console.error(`[${label}] Pixi runtime initialization failed`, error);
			if (disposed) return;
			onFailedRef.current?.(true);
			firstFrameDrawnRef.current();
		});
		return () => {
			disposed = true;
			cancelAnimationFrame(firstTick);
			abortController.abort();
			if (signalRef.current === abortController.signal) signalRef.current = null;
			appliedSongRef.current = null;
			const runtime = createdRuntime ?? runtimeRef.current;
			if (runtime) destroyRef.current(runtime);
			runtimeRef.current = null;
			host.replaceChildren();
		};
	}, [
		drainSong,
		hostRef,
		label,
		...rebuildKey
	]);
	(0, import_react.useEffect)(() => {
		drainSong();
	}, [drainSong, song]);
	return runtimeRef;
};
//#endregion
export { useVisualizerPixiHost as t };
