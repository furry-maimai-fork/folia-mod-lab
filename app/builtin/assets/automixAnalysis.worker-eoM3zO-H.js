//#region src/services/analysis/gpuActivity.ts
let running = 0;
/** Called by the scheduler when a unit starts (true) and ends (false). */
const noteGpuAnalysisUnit = (active, at = performance.now()) => {
	running = Math.max(0, running + (active ? 1 : -1));
	if (!active);
};
//#endregion
//#region src/services/analysis/scheduler.ts
/** A unit's or a load's time, before any has been measured: rough M4 figures, replaced by the first measurement. */
const FIRST_GUESS_MS = {
	htdemucs: 190,
	beat_this: 500,
	percussive: 50,
	load: 1500
};
/** Weight of the newest measurement in the moving average. Automix's CPU estimate weighs its runs the same (automix/stems.ts). */
const EWMA = .2;
const URGENCY_RANK = {
	transition: 0,
	onScreen: 1,
	background: 2
};
/**
* A background unit that has waited this long ranks with what is on screen (first come first served
* there). Without it a whole track's separation (时计, a unit every segment, some 16 s for four
* minutes) held automix's beats back for all of it, where the old FIFO let one in between segments.
*/
const BACKGROUND_AGE_MS = 1e3;
/** The most frames waited between two units while the picture drops frames (2c). */
const MAX_YIELD_FRAMES = 8;
const hasDeadline = (request) => request.deadline !== void 0 && Number.isFinite(request.deadline);
const createScheduler = ({ now = () => performance.now(), isLoaded = () => true, frames = null, log = (line) => console.info(line), onUnit } = {}) => {
	const queue = [];
	const averages = /* @__PURE__ */ new Map();
	const loads = /* @__PURE__ */ new Map();
	let busy = false;
	let order = 0;
	/** The unit running: its kind and start, for an estimate's "what is left of it". */
	let running = null;
	/** Load time noted while the running unit ran, taken off its own time. */
	let loadedDuringUnit = 0;
	/** Frames to wait before the next unit, while the picture drops frames under them (2c). */
	let yieldFrames = 0;
	/** Waiting those frames: nothing is handed out meanwhile. */
	let yielding = false;
	/** Waited already for the unit about to be handed out: it goes without waiting again. */
	let yielded = false;
	/** The frames the last wait was for, for the unit's log line. */
	let lastWaitFrames = 0;
	const setYield = (next, why) => {
		if (next === yieldFrames) return;
		log(`[Scheduler] ${next ? `${next} frame${next > 1 ? "s" : ""} between units` : "units back to back"} (was ${yieldFrames}): ${why}`);
		yieldFrames = next;
	};
	/** What waiting costs a unit now, for the estimate. */
	const yieldMs = () => yieldFrames && frames ? yieldFrames * frames.frameMs() : 0;
	const unitMs = (kind) => averages.get(kind) ?? FIRST_GUESS_MS[kind] ?? 100;
	const loadMs = (kind) => loads.get(kind) ?? FIRST_GUESS_MS.load;
	const slackOf = (request, at) => hasDeadline(request) ? request.deadline - (at + (request.unitsLeft ?? 1) * unitMs(request.kind)) : Infinity;
	const rankOf = (entry, at) => entry.request.urgency === "background" && at - entry.queuedAt >= BACKGROUND_AGE_MS ? URGENCY_RANK.onScreen : URGENCY_RANK[entry.request.urgency];
	/** A deadline close enough to go first: within DEADLINE_HORIZON_MS of slack. */
	const pressing = (request, at) => hasDeadline(request) && slackOf(request, at) < 6e4;
	/** Negative when `a` goes before `b`. */
	const compare = (a, b, at) => {
		const deadlineA = pressing(a.request, at);
		const deadlineB = pressing(b.request, at);
		if (deadlineA !== deadlineB) return deadlineA ? -1 : 1;
		if (deadlineA && deadlineB) {
			const bySlack = slackOf(a.request, at) - slackOf(b.request, at);
			if (bySlack !== 0) return bySlack;
		}
		const byUrgency = rankOf(a, at) - rankOf(b, at);
		return byUrgency !== 0 ? byUrgency : a.order - b.order;
	};
	/** The unit to run next, dropping those no longer wanted; taken off the queue only with `take`. */
	const pick = (take = true) => {
		const at = now();
		let best = null;
		for (let index = 0; index < queue.length;) {
			const entry = queue[index];
			if (entry.request.stillWanted && !entry.request.stillWanted()) {
				queue.splice(index, 1);
				entry.settle(null);
				continue;
			}
			index += 1;
			if (entry.request.paused?.()) continue;
			if (!best || compare(entry, best, at) < 0) best = entry;
		}
		if (best && take) queue.splice(queue.indexOf(best), 1);
		return best;
	};
	/** Whether the next unit waits for the picture first: not one whose deadline is close (2c). */
	const shouldYield = () => {
		if (yieldFrames === 0 || !frames) return false;
		const next = pick(false);
		return next !== null && !(hasDeadline(next.request) && slackOf(next.request, now()) < 5e3);
	};
	const pump = () => {
		if (busy || yielding) return;
		if (!yielded && shouldYield()) {
			yielding = true;
			const asked = yieldFrames;
			lastWaitFrames = asked;
			frames.wait(asked).then((waited) => {
				if (!waited.drawn || waited.over > 0) setYield(0, waited.drawn ? `the picture drops frames between units too (${waited.over} of ${asked})` : "no frames drawn");
			}, () => void 0).finally(() => {
				yielding = false;
				yielded = true;
				pump();
			});
			return;
		}
		const entry = pick();
		if (!entry) {
			yielded = false;
			return;
		}
		const waitedFrames = yielded ? lastWaitFrames : 0;
		yielded = false;
		busy = true;
		const { request } = entry;
		const started = now();
		const waited = started - entry.queuedAt;
		running = {
			kind: request.kind,
			started
		};
		loadedDuringUnit = 0;
		frames?.begin();
		onUnit?.(true);
		const finish = (answered) => {
			const took = now() - started - loadedDuringUnit;
			if (answered) {
				const previous = averages.get(request.kind);
				averages.set(request.kind, previous === void 0 ? took : previous + EWMA * (took - previous));
			}
			const seen = frames?.end() ?? null;
			if (seen) {
				if (seen.over > 0) setYield(Math.min(MAX_YIELD_FRAMES, Math.max(1, yieldFrames * 2)), `the picture dropped ${seen.over} frames under ${request.kind}`);
				else setYield(Math.floor(yieldFrames / 2), `the picture kept up under ${request.kind}`);
			} else if (frames) setYield(Math.floor(yieldFrames / 2), `no frames drawn under ${request.kind}`);
			if (waited > 200 || seen && seen.over > 0) log(`[Scheduler] ${request.kind} ${took.toFixed(0)}ms (${request.urgency}, waited ${waited.toFixed(0)}ms${waitedFrames ? ` of it ${waitedFrames} frames for the picture` : ""}, ${queue.length} queued${request.key ? `, ${request.key}` : ""})` + (seen ? ` | frames: worst ${seen.worst.toFixed(1)}ms over ${seen.refresh.toFixed(1)}ms refresh, ${seen.over} over 1.5x` : ""));
			running = null;
			busy = false;
			onUnit?.(false);
		};
		let pending;
		try {
			pending = request.run();
		} catch (error) {
			pending = Promise.reject(error);
		}
		pending.then((value) => {
			finish(value !== null && value !== void 0);
			entry.settle(value);
		}, (error) => {
			finish(false);
			entry.fail(error);
		}).finally(() => {
			setTimeout(pump, 0);
		});
	};
	return {
		submit(request) {
			return new Promise((settle, fail) => {
				queue.push({
					request,
					order: order += 1,
					queuedAt: now(),
					settle,
					fail
				});
				pump();
			});
		},
		raise(key, urgency) {
			for (const entry of queue) if (entry.request.key === key && URGENCY_RANK[urgency] < URGENCY_RANK[entry.request.urgency]) entry.request = {
				...entry.request,
				urgency
			};
		},
		wake: pump,
		unitMs,
		noteLoad(kind, ms) {
			const previous = loads.get(kind);
			loads.set(kind, previous === void 0 ? ms : previous + EWMA * (ms - previous));
			if (running) loadedDuringUnit += ms;
		},
		estimateFinish(kind, units, urgency, deadline) {
			const at = now();
			const probe = {
				request: {
					kind,
					urgency,
					deadline,
					unitsLeft: units,
					run: async () => null
				},
				order: order + 1,
				queuedAt: at,
				settle: () => void 0,
				fail: () => void 0
			};
			const current = running ? Math.max(0, unitMs(running.kind) - (at - running.started)) : 0;
			const each = (unitKind) => unitMs(unitKind) + yieldMs();
			const ahead = queue.filter((entry) => !entry.request.paused?.() && compare(entry, probe, at) < 0).reduce((sum, entry) => sum + (entry.request.unitsLeft ?? 1) * each(entry.request.kind), 0);
			return at + current + ahead + units * each(kind) + (isLoaded(kind) ? 0 : loadMs(kind));
		},
		queued: () => queue.length
	};
};
/**
* Watches the gaps between frames while a unit runs: the worst one, and how many were over 1.5x the
* refresh (the shortest of the recent gaps). A hidden page has no frames to drop and is not
* watched. Null off a renderer.
*/
const watchFrames = () => {
	if (typeof window === "undefined" || typeof window.requestAnimationFrame !== "function") return null;
	const REFRESH_GAPS = 120;
	const recent = [];
	let handle = 0;
	let last = 0;
	let worst = 0;
	let over = 0;
	let watching = false;
	const refresh = () => recent.length ? Math.min(...recent) : Infinity;
	const step = (at) => {
		if (!watching) return;
		if (last) {
			const gap = at - last;
			recent.push(gap);
			if (recent.length > REFRESH_GAPS) recent.shift();
			worst = Math.max(worst, gap);
			if (gap > refresh() * 1.5) over += 1;
		}
		last = at;
		handle = window.requestAnimationFrame(step);
	};
	if (typeof document !== "undefined") document.addEventListener("visibilitychange", () => {
		last = 0;
	});
	return {
		begin() {
			if (typeof document !== "undefined" && document.hidden) return;
			watching = true;
			last = 0;
			worst = 0;
			over = 0;
			handle = window.requestAnimationFrame(step);
		},
		end() {
			if (!watching) return null;
			watching = false;
			window.cancelAnimationFrame(handle);
			const shortest = refresh();
			return Number.isFinite(shortest) && worst > 0 ? {
				worst,
				refresh: shortest,
				over
			} : null;
		},
		wait(count) {
			return new Promise((resolve) => {
				let left = count;
				let frame = 0;
				let previous = 0;
				let waitOver = 0;
				const timer = setTimeout(() => {
					window.cancelAnimationFrame(frame);
					resolve({
						drawn: false,
						over: waitOver
					});
				}, (count + 1) * 100);
				const tick = (at) => {
					if (previous && at - previous > refresh() * 1.5) waitOver += 1;
					previous = at;
					left -= 1;
					if (left >= 0) {
						frame = window.requestAnimationFrame(tick);
						return;
					}
					clearTimeout(timer);
					resolve({
						drawn: true,
						over: waitOver
					});
				};
				frame = window.requestAnimationFrame(tick);
			});
		},
		frameMs() {
			const shortest = refresh();
			return Number.isFinite(shortest) ? shortest : 1e3 / 60;
		}
	};
};
//#endregion
//#region src/services/analysis/beatThisGpu.ts
/**
* The samples per channel of one htdemucs segment (HTDEMUCS_SEGMENT in htdemucsWgsl/runtime.ts),
* written out for the same reason as CHUNK_FRAMES.
*/
const HTDEMUCS_GPU_SEGMENT = 172032;
/** Per model: resolves once the worker has it built; absent when it must be asked for again. */
const ready = /* @__PURE__ */ new Map();
createScheduler({
	isLoaded: (kind) => kind === "percussive" ? false : ready.has(kind),
	frames: watchFrames(),
	onUnit: (active) => noteGpuAnalysisUnit(active)
});
(HTDEMUCS_GPU_SEGMENT - Math.floor(HTDEMUCS_GPU_SEGMENT / 4)) / 44100 * 1e3;
//#endregion
//#region src/services/analysis/modelAvailability.ts
let present = Object.freeze({
	beat_this: false,
	htdemucs: false,
	htdemucs_gpu: false
});
const listeners = /* @__PURE__ */ new Set();
/**
* Re-asks the main process. Safe to call at any time and from anywhere; failures leave the last
* answer in place rather than downgrading a working build on one bad round trip.
*/
const refreshModelAvailability = async () => {
	const ask = typeof window !== "undefined" ? window.electron?.getAutomixModelsPresent : void 0;
	if (typeof ask !== "function") return present;
	let answer = null;
	try {
		answer = await ask();
	} catch (error) {
		console.warn("[Analysis] could not check which models are installed", error);
		return present;
	}
	if (!answer) return present;
	const next = {
		beat_this: answer.beat_this === true,
		htdemucs: answer.htdemucs === true,
		htdemucs_gpu: answer.htdemucs_gpu === true
	};
	if (next.beat_this === present.beat_this && next.htdemucs === present.htdemucs && next.htdemucs_gpu === present.htdemucs_gpu) return present;
	present = Object.freeze(next);
	for (const listener of listeners) listener();
	return present;
};
refreshModelAvailability();
//#endregion
//#region src/services/automix/signalAnalysis.ts
/** Slowest and fastest tempo worth looking for; outside this a "beat" is an artefact. */
const MIN_BPM = 60;
const MAX_BPM = 180;
/**
* How many bars of evidence a bar-line vote is allowed to stand on.
*
* Long enough for a median to mean something, short enough that the grid has not walked off the
* music by the far end of it. See the extrapolation note in `votePhase` for why both halves bind.
*/
const DOWNBEAT_WINDOW_BARS = 24;
const clamp = (value, low, high) => Math.min(high, Math.max(low, value));
/** RMS of one analyser frame, in dBFS. */
const rmsDb = (samples) => {
	if (!samples.length) return -90;
	let sum = 0;
	for (let index = 0; index < samples.length; index += 1) sum += samples[index] * samples[index];
	const rms = Math.sqrt(sum / samples.length);
	return rms > 0 ? Math.max(-90, 20 * Math.log10(rms)) : -90;
};
/**
* Iterative radix-2 FFT, in place, real input.
*
* Hand-rolled rather than pulled in: it is thirty lines, it runs once per track in the background,
* and the alternative is a dependency in the bundle of a music player that already ships an FFT in
* the browser it runs on - just not one reachable from a decoded buffer.
*/
/** The bit-reversal permutation per transform size: the same few sizes, thousands of frames each. */
const bitReversal = /* @__PURE__ */ new Map();
const bitReversalOf = (n) => {
	let table = bitReversal.get(n);
	if (table) return table;
	table = new Int32Array(n);
	for (let i = 1, j = 0; i < n; i += 1) {
		let bit = n >> 1;
		for (; j & bit; bit >>= 1) j ^= bit;
		j ^= bit;
		table[i] = j;
	}
	bitReversal.set(n, table);
	return table;
};
const fft = (real, imag) => {
	const n = real.length;
	const reversed = bitReversalOf(n);
	for (let i = 1; i < n; i += 1) {
		const j = reversed[i];
		if (i < j) {
			let swap = real[i];
			real[i] = real[j];
			real[j] = swap;
			swap = imag[i];
			imag[i] = imag[j];
			imag[j] = swap;
		}
	}
	for (let len = 2; len <= n; len <<= 1) {
		const angle = -2 * Math.PI / len;
		const wReal = Math.cos(angle);
		const wImag = Math.sin(angle);
		for (let i = 0; i < n; i += len) {
			let curReal = 1;
			let curImag = 0;
			for (let k = 0; k < len / 2; k += 1) {
				const aReal = real[i + k];
				const aImag = imag[i + k];
				const bReal = real[i + k + len / 2] * curReal - imag[i + k + len / 2] * curImag;
				const bImag = real[i + k + len / 2] * curImag + imag[i + k + len / 2] * curReal;
				real[i + k] = aReal + bReal;
				imag[i + k] = aImag + bImag;
				real[i + k + len / 2] = aReal - bReal;
				imag[i + k + len / 2] = aImag - bImag;
				const nextReal = curReal * wReal - curImag * wImag;
				curImag = curReal * wImag + curImag * wReal;
				curReal = nextReal;
			}
		}
	}
};
/**
* Spectral flux: how much energy appeared since the previous frame.
*
* Only rises count. A note or drum hit starts as energy arriving across many bins at once, while energy
* leaving is just the previous sound decaying - counting decay too would smear every onset into the
* sustain that follows it and leave nothing periodic to find.
*/
const spectralFlux = (current, previous, bins) => {
	const limit = Math.min(bins, current.length, previous.length);
	let flux = 0;
	for (let index = 0; index < limit; index += 1) {
		const now = Number.isFinite(current[index]) ? current[index] : -90;
		const before = Number.isFinite(previous[index]) ? previous[index] : -90;
		if (now > before) flux += now - before;
	}
	return flux;
};
/**
* Weight on a candidate tempo before its correlation is judged.
*
* Autocorrelation cannot tell a tempo from half or double of it - both are genuinely periodic -
* and picking the raw peak lands on the wrong octave often enough to be useless. A bump centred
* on 120 BPM is the standard tie-breaker and costs one exponential per lag.
*/
const tempoPrior = (bpm) => Math.exp(-.5 * (Math.log2(bpm / 120) / .55) ** 2);
/**
* How many multiples of a candidate period have to agree with it before it is believed.
*
* The prior above handles the octave, and `foldRatio` downstream forgives what is left of it. What
* neither touches is the 3:2 and the 4:3, which were actually costing us the tempo: a tresillo - 3+3+2
* sixteenths, most of what modern pop is built on - is genuinely periodic at three quarters of the
* beat, so the single strongest lag has no reason to prefer the beat over it. Real logs carried "92
* BPM, 123 at the end", 4:3 to within a rounding error, and `settledBpm` then correctly threw BOTH
* readings away. One window locking onto a subdivision is why so many tracks ended up with no tempo at
* all - and with no tempo there is no bend, no grid, no bar line and no entry alignment.
*
* What separates them: a true beat period repeats at every multiple of itself, so its 2x, 3x and 4x
* lags sit on real peaks too; three quarters of a beat has exactly one of its first four multiples on a
* peak. Summing the multiples is the entire discrimination, and it reuses correlations this pass
* already computes.
*/
const TEMPO_HARMONICS = 4;
/**
* How many beats back from the anchor the beat phase is measured over.
*
* Same bound and same reason as `DOWNBEAT_WINDOW_BARS`, one layer earlier: a phase is only as good
* as the grid it was summed along, and that grid is straight while the music is not.
*/
const PHASE_BEATS = 96;
/**
* Tempo and beat phase from an onset-strength envelope.
*
* Autocorrelation rather than a comb filter bank: one pass over a few hundred samples, no
* dependency, and the by-product we actually need - the lag of the strongest self-similarity - is
* the beat period directly. Returns null rather than a guess when the envelope is too short or
* carries no periodicity at all, because a wrong grid is worse than no grid.
*/
const estimateTempo = (envelope, hopSec) => {
	if (!(hopSec > 0)) return null;
	const count = envelope.length;
	const minLag = Math.max(2, Math.round(60 / (MAX_BPM * hopSec)));
	const maxLag = Math.round(60 / (MIN_BPM * hopSec));
	if (count < maxLag * 3) return null;
	let mean = 0;
	for (const value of envelope) mean += value;
	mean /= count;
	const centred = new Float64Array(count);
	let energy = 0;
	for (let index = 0; index < count; index += 1) {
		const value = Math.max(0, envelope[index] - mean);
		centred[index] = value;
		energy += value * value;
	}
	if (energy <= 0) return null;
	const topLag = Math.min(Math.floor(count / 3), maxLag * TEMPO_HARMONICS);
	const correlation = new Float64Array(topLag + 1);
	for (let lag = minLag; lag <= topLag; lag += 1) {
		let sum = 0;
		for (let index = lag; index < count; index += 1) sum += centred[index] * centred[index - lag];
		correlation[lag] = sum / (count - lag);
	}
	let bestLag = 0;
	let bestScore = 0;
	let scoreSum = 0;
	let scored = 0;
	for (let lag = minLag; lag <= maxLag; lag += 1) {
		let sum = 0;
		for (let harmonic = 1; harmonic <= TEMPO_HARMONICS; harmonic += 1) {
			const at = lag * harmonic;
			if (at > topLag) break;
			sum += correlation[at] / harmonic;
		}
		const score = sum * tempoPrior(60 / (lag * hopSec));
		scoreSum += score;
		scored += 1;
		if (score > bestScore) {
			bestScore = score;
			bestLag = lag;
		}
	}
	const average = scored ? scoreSum / scored : 0;
	if (!bestLag || bestScore <= 0 || average <= 0) return null;
	const refinePeriod = (lag) => {
		for (let harmonic = TEMPO_HARMONICS; harmonic >= 1; harmonic -= 1) {
			const centre = lag * harmonic;
			if (centre + 1 > topLag) continue;
			let peak = centre;
			const from = Math.max(minLag + 1, centre - harmonic);
			const to = Math.min(topLag - 1, centre + harmonic);
			for (let at = from; at <= to; at += 1) if (correlation[at] > correlation[peak]) peak = at;
			if (peak <= minLag || peak >= topLag) continue;
			const before = correlation[peak - 1];
			const after = correlation[peak + 1];
			const curve = before - 2 * correlation[peak] + after;
			if (!(curve < 0)) continue;
			const period = (peak + (before - after) / (2 * curve)) / harmonic;
			if (Math.abs(period - lag) <= .5) return period;
		}
		return lag;
	};
	const period = refinePeriod(bestLag);
	let beatOffsetHops = 0;
	let bestPhase = -1;
	for (let offset = 0; offset < bestLag; offset += 1) {
		let sum = 0;
		for (let beat = 0; beat < PHASE_BEATS; beat += 1) {
			const index = Math.round(count - 1 - offset - beat * period);
			if (index < 0) break;
			sum += centred[index];
		}
		if (sum > bestPhase) {
			bestPhase = sum;
			beatOffsetHops = offset;
		}
	}
	return {
		bpm: 60 / (period * hopSec),
		periodSec: period * hopSec,
		confidence: clamp((bestScore / average - 1) / 2, 0, 1),
		beatOffsetHops
	};
};
/**
* Where the spectrum is cut into the three regions a blend treats differently.
*
* One number per region rather than a filter bank: these same two edges define what the offline
* analysis measures a track's tone as, and what the deck chain's three filters act on, so a single
* pair keeps the measurement and the actuator describing the same thing.
*/
const TONE_EDGE_HZ = [250, 4e3];
Math.round(Math.sqrt(TONE_EDGE_HZ[0] * TONE_EDGE_HZ[1]));
/**
* The offset that turns mean K-weighted power into LUFS, from ITU-R BS.1770.
*
* Exposed rather than folded in because the same weighting is applied twice - once in software over
* a decoded file, once as two biquads in front of the live tap - and the two have to land in the
* same unit or every level comparison between an offline profile and a playing deck is nonsense.
*/
const LUFS_OFFSET_DB = -.691;
/**
* K-weighting, as two biquad sections. The filter every loudness number in broadcasting goes
* through.
*
* RMS answers "how much energy is there", which is not the question. Two tracks at the same RMS differ
* by several decibels of perceived loudness if one is bass-heavy, because the ear is far less sensitive
* down there - so an RMS-matched blend leaves the denser master sounding louder, exactly the "old song
* sitting on top of the new one" the balance correction exists to remove. K-weighting is a shelf
* lifting everything above ~1.7kHz by 4dB and a high-pass at ~38Hz that discards rumble; what comes out
* correlates with loudness well enough that the entire streaming industry normalises to it.
*
* Coefficients derived from the analog prototype at the caller's sample rate rather than copied from the
* 48kHz table in the standard: the analysis runs at 22.05kHz, where the tabulated numbers are a
* different filter.
*/
const kWeight = (samples, sampleRate) => {
	const out = new Float32Array(samples.length);
	if (!(sampleRate > 0) || !samples.length) return out;
	const step = kWeightStep(sampleRate);
	for (let index = 0; index < samples.length; index += 1) out[index] = step(samples[index]);
	return out;
};
/** The same filter, running: each call takes the next sample and gives the weighted one. */
const kWeightStep = (sampleRate) => {
	const shelfHz = 1681.974450955533;
	const shelfGainDb = 3.999843853973347;
	const shelfQ = .7071752369554196;
	const k1 = Math.tan(Math.PI * shelfHz / sampleRate);
	const vh = 10 ** (shelfGainDb / 20);
	const vb = vh ** .4996667741545416;
	const d0 = 1 + k1 / shelfQ + k1 * k1;
	const b = [
		(vh + vb * k1 / shelfQ + k1 * k1) / d0,
		2 * (k1 * k1 - vh) / d0,
		(vh - vb * k1 / shelfQ + k1 * k1) / d0
	];
	const a = [2 * (k1 * k1 - 1) / d0, (1 - k1 / shelfQ + k1 * k1) / d0];
	const hpHz = 38.13547087602444;
	const hpQ = .5003270373238773;
	const k2 = Math.tan(Math.PI * hpHz / sampleRate);
	const d1 = 1 + k2 / hpQ + k2 * k2;
	const c = [2 * (k2 * k2 - 1) / d1, (1 - k2 / hpQ + k2 * k2) / d1];
	let x1 = 0;
	let x2 = 0;
	let y1 = 0;
	let y2 = 0;
	let p1 = 0;
	let p2 = 0;
	let q1 = 0;
	let q2 = 0;
	return (x) => {
		const y = b[0] * x + b[1] * x1 + b[2] * x2 - a[0] * y1 - a[1] * y2;
		x2 = x1;
		x1 = x;
		y2 = y1;
		y1 = y;
		const z = y - 2 * p1 + p2 - c[0] * q1 - c[1] * q2;
		p2 = p1;
		p1 = y;
		q2 = q1;
		q1 = z;
		return z;
	};
};
const RELATIVE_GATE_LU = 10;
/**
* A track's integrated loudness after ITU-R BS.1770-4, and the loudest sample of either channel.
*
* Unlike the level series above, both channels count (a wide mix is not a quieter one) and the gates
* leave out silence and quiet passages (a long intro does not make a master read quieter). 400 ms blocks
* every 100 ms. The channels come as mid and side, as the analysis decodes them: left = mid + side,
* right = mid - side; without a side channel the mid counts as both.
*/
const measureProgramLoudness = (mid, side, sampleRate) => {
	const stepLength = Math.round(sampleRate / 10);
	if (!(stepLength > 0) || mid.length < stepLength * 4) return null;
	const left = kWeightStep(sampleRate);
	const right = kWeightStep(sampleRate);
	const steps = [];
	let power = 0;
	let filled = 0;
	let peak = 0;
	for (let index = 0; index < mid.length; index += 1) {
		const offset = side ? side[index] : 0;
		const l = mid[index] + offset;
		const r = mid[index] - offset;
		peak = Math.max(peak, Math.abs(l), Math.abs(r));
		const wl = left(l);
		const wr = right(r);
		power += wl * wl + wr * wr;
		filled += 1;
		if (filled === stepLength) {
			steps.push(power / stepLength);
			power = 0;
			filled = 0;
		}
	}
	return {
		loudness: gatedLoudness(steps),
		peak
	};
};
/**
* BS.1770's integrated loudness from mean K-weighted power per 100 ms, both channels summed: 400 ms
* blocks every 100 ms, then the absolute and relative gates. SILENCE_DB when no block is audible. Shared
* by the file measurement above and the volume balance's live meter, so the two read the same unit.
*/
const gatedLoudness = (steps) => {
	const blocks = [];
	for (let index = 3; index < steps.length; index += 1) blocks.push((steps[index - 3] + steps[index - 2] + steps[index - 1] + steps[index]) / 4);
	const lufs = (blockPower) => LUFS_OFFSET_DB + 10 * Math.log10(blockPower);
	const meanAbove = (gate) => {
		let sum = 0;
		let count = 0;
		for (const block of blocks) if (block > 0 && lufs(block) > gate) {
			sum += block;
			count += 1;
		}
		return count ? sum / count : 0;
	};
	const audible = meanAbove(-70);
	if (!(audible > 0)) return -90;
	return lufs(meanAbove(Math.max(-70, lufs(audible) - RELATIVE_GATE_LU)));
};
/**
* Which phase of the bar an evidence envelope puts its weight on.
*
* Shared by the two kinds of evidence below, because the question and the guards are identical for
* both and only the array differs. Returns null when the phases are indistinguishable, which is
* what "this envelope has no opinion" must look like for the caller to prefer the other one.
*/
const votePhase = (envelope, hopSec, periodSec, beatOffsetSec, beatsPerBar) => {
	const radius = Math.max(1, Math.round(periodSec / hopSec / 8));
	const at = (seconds) => {
		const centre = Math.round(seconds / hopSec);
		if (centre < 0 || centre >= envelope.length) return null;
		let peak = envelope[centre];
		for (let index = centre - radius; index <= centre + radius; index += 1) if (index >= 0 && index < envelope.length && envelope[index] > peak) peak = envelope[index];
		return peak;
	};
	const middle = (values) => {
		if (!values.length) return 0;
		values.sort((a, b) => a - b);
		return values[values.length >> 1];
	};
	const scores = [];
	const span = envelope.length * hopSec;
	const barSec = periodSec * beatsPerBar;
	for (let phase = 0; phase < beatsPerBar; phase += 1) {
		const hits = [];
		const first = beatOffsetSec + phase * periodSec;
		const bars = Math.floor((span - first) / barSec) + 1;
		for (let bar = Math.max(0, bars - DOWNBEAT_WINDOW_BARS); bar < bars; bar += 1) {
			const value = at(first + bar * barSec);
			if (value !== null) hits.push(value);
		}
		scores.push(middle(hits));
	}
	let best = 0;
	for (let phase = 1; phase < beatsPerBar; phase += 1) if (scores[phase] > scores[best]) best = phase;
	const mean = scores.reduce((sum, value) => sum + value, 0) / scores.length;
	const windowStart = Math.min(envelope.length - 1, Math.max(0, Math.round((span - DOWNBEAT_WINDOW_BARS * barSec) / hopSec)));
	let floor = 0;
	for (let index = windowStart; index < envelope.length; index += 1) floor += envelope[index];
	floor /= envelope.length - windowStart;
	if (!(mean > 0) || scores[best] < mean * 1.25 || scores[best] < floor * 1.5) return null;
	return {
		phase: best,
		contrast: scores[best] / mean
	};
};
/**
* Which beat of the bar is the "one".
*
* A beat grid says when the pulses are; it does not say which of them a bar starts on, and that is the
* difference between a transition that lands and one that is a quarter note out for its whole length. A
* null here is not one missing feature but four: no bar-line snap for the handover, no phrase alignment,
* no bar grid for the live tap, and an incoming track that can only ever be entered at 0.00s. The cost
* of answering "I do not know" is much higher than it looks from here.
*
* TWO kinds of evidence, because the first has a blind spot that covers most of a real library.
*
* The kick drum is the obvious one, and it was here alone: the bass drum marks the downbeat and the
* snare the backbeat, so the bottom of the spectrum votes. But on four-on-the-floor - house, disco,
* most dance pop, a lot of anything with a mastered bottom end - there is a kick on EVERY beat. All four
* phases score the same, the contrast guard fires, and the answer is null. Correct on that evidence and
* useless in effect: the tracks it fails on are precisely the ones whose grids are strongest and most
* worth aligning to.
*
* Harmony is the second, and it sees exactly where the first is blind. Chords change on bar lines and
* not with the kick pattern - so a four-on-the-floor track with a chord per bar answers clearly on
* evidence the low band cannot carry. It reads per-frame chroma flux, from a spectrum the profiler was
* computing anyway.
*
* Whichever votes with more contrast wins. Deliberately not an average of the two: they disagree by
* whole beats when they disagree at all, and the mean of two phases is a third phase neither proposed.
*
* A trained classifier does this better. This does not have to be better, it has to beat picking a
* phase at random, which is the alternative.
*
* Returns seconds from the start of the envelope to a downbeat, or null when neither kind of evidence
* can tell the phases apart.
*/
const estimateDownbeat = (lowEnvelope, hopSec, periodSec, beatOffsetSec, beatsPerBar = 4, harmonicEnvelope) => {
	if (!(hopSec > 0) || !(periodSec > 0) || lowEnvelope.length < beatsPerBar * 4) return null;
	const kick = votePhase(lowEnvelope, hopSec, periodSec, beatOffsetSec, beatsPerBar);
	const harmony = harmonicEnvelope && harmonicEnvelope.length >= beatsPerBar * 4 ? votePhase(harmonicEnvelope, hopSec, periodSec, beatOffsetSec, beatsPerBar) : null;
	const winner = kick === null ? harmony : harmony === null ? kick : harmony.contrast > kick.contrast ? harmony : kick;
	if (winner === null) return null;
	const barSec = periodSec * beatsPerBar;
	return ((beatOffsetSec + winner.phase * periodSec) % barSec + barSec) % barSec;
};
//#endregion
//#region src/services/automix/uiYield.ts
/**
* Whether this thread has a picture on it.
*
* Both scans normally run in a worker now (see analysisOffThread), where every yield is pure cost:
* nested `setTimeout(0)` clamps to ~4ms, so a four-minute track's hundreds of yields add a
* second-plus of sleeping to a job no frame waits on. On the main thread - the fallback, and any
* environment without workers - they are still the whole reason those functions are async. Read once
* at module load; the answer cannot change for the life of a thread.
*/
const paints = typeof document !== "undefined";
/** Hands the thread back for one turn, or does nothing at all where there is nothing to hand it to. */
const yieldToUi = () => paints ? new Promise((resolve) => {
	setTimeout(resolve, 0);
}) : Promise.resolve();
//#endregion
//#region src/services/analysis/beatThis.ts
/** Beat This! runs at 22.05kHz mono, which is also the rate the offline profile decodes at. */
const BEAT_THIS_SAMPLE_RATE = 22050;
const N_FFT = 1024;
const HOP$1 = 441;
const N_MELS = 128;
const F_MIN = 30;
const F_MAX = 11e3;
/** Inside log1p, so the compressed scale matches what the checkpoint saw. */
const LOG_MULTIPLIER = 1e3;
const AMIN = 1e-10;
/** Slaney mel, the torchaudio default - linear to 1kHz, logarithmic above it. */
const hzToMel = (hz) => {
	const fSp = 200 / 3;
	if (hz < 1e3) return hz / fSp;
	return 1e3 / fSp + Math.log(hz / 1e3) / (Math.log(6.4) / 27);
};
const melToHz = (mel) => {
	const fSp = 200 / 3;
	const minLogMel = 1e3 / fSp;
	if (mel < minLogMel) return fSp * mel;
	return 1e3 * Math.exp(Math.log(6.4) / 27 * (mel - minLogMel));
};
/**
* Triangular filterbank, built once and reused for every track.
*
* The triangles are laid out in HERTZ between mel-spaced corners, which is what torchaudio does -
* not in the mel domain, where they would be symmetric. Same corners, different slopes.
*
* Each band also carries the bins it covers. A triangle is a few to a few dozen bins wide - 1004
* non-zero weights in the whole 128 x 513 matrix - and summing only those was most of the transform's
* time saved (710 -> 155 ms on a four-minute track, M4 Pro). The skipped terms are exact zeros, so
* the result is bit for bit what the full sum gave.
*/
const buildFilterbank = () => {
	const bins = 513;
	const melMin = hzToMel(F_MIN);
	const melMax = hzToMel(F_MAX);
	const corners = Array.from({ length: 130 }, (_, index) => melToHz(melMin + (melMax - melMin) * index / 129));
	return Array.from({ length: N_MELS }, (_, band) => {
		const row = new Float64Array(bins);
		const [left, centre, right] = [
			corners[band],
			corners[band + 1],
			corners[band + 2]
		];
		for (let bin = 0; bin < bins; bin += 1) {
			const hz = bin * BEAT_THIS_SAMPLE_RATE / N_FFT;
			const rising = centre === left ? 0 : (hz - left) / (centre - left);
			const falling = right === centre ? 0 : (right - hz) / (right - centre);
			row[bin] = Math.max(0, Math.min(rising, falling));
		}
		let start = 0;
		while (start < bins && row[start] === 0) start += 1;
		let end = bins;
		while (end > start && row[end - 1] === 0) end -= 1;
		return {
			weights: row,
			start,
			end
		};
	});
};
let filterbank = null;
/**
* Periodic Hann, the STFT convention - `size`, not `size - 1`, in the denominator.
*
* Not called `window`: that shadows the global one, and the only symptom is that the model call
* further down silently stops finding the bridge.
*/
let hann = null;
/**
* The log-mel spectrogram Beat This! was trained on.
*
* Centred like `torch.stft(center=True, pad_mode='reflect')`: the signal is reflected by half a
* window at each end so frame `i` is centred on sample `i * HOP` rather than starting there. Load-
* bearing, not cosmetic - without it every beat returns half a window (23ms) late, which is most of
* the tolerance the whole grid is judged on.
*
* Async for the same reason `analyseTrack` is, and not optional: in the renderer this is 682ms in ONE
* block on a four-minute track, 1017ms on a six-minute one - not a slow function but a frozen window
* (lyrics stop, visualiser stops) once per analysed track. `analyseTrack` had been through this and
* carries the fix; this arrived later without it, which is how a closed stutter came back.
*/
const melSpectrogram = async (mono) => {
	if (!filterbank) filterbank = buildFilterbank();
	if (!hann) {
		hann = new Float64Array(N_FFT);
		for (let index = 0; index < N_FFT; index += 1) hann[index] = .5 * (1 - Math.cos(2 * Math.PI * index / N_FFT));
	}
	const pad = N_FFT / 2;
	const padded = new Float64Array(mono.length + 2 * pad);
	for (let index = 0; index < pad; index += 1) {
		padded[index] = mono[Math.min(pad - index, mono.length - 1)];
		padded[padded.length - 1 - index] = mono[Math.max(0, mono.length - 1 - (pad - index))];
	}
	padded.set(mono, pad);
	const frames = Math.floor((padded.length - N_FFT) / HOP$1) + 1;
	if (frames <= 0) return {
		data: /* @__PURE__ */ new Float32Array(0),
		frames: 0
	};
	const data = new Float32Array(frames * N_MELS);
	const real = new Float64Array(N_FFT);
	const imag = new Float64Array(N_FFT);
	const magnitude = /* @__PURE__ */ new Float64Array(513);
	const scale = 1 / Math.sqrt(N_FFT);
	let yieldBy = performance.now() + 8;
	for (let frame = 0; frame < frames; frame += 1) {
		if (performance.now() >= yieldBy) {
			await yieldToUi();
			yieldBy = performance.now() + 8;
		}
		const start = frame * HOP$1;
		for (let index = 0; index < N_FFT; index += 1) {
			real[index] = padded[start + index] * hann[index];
			imag[index] = 0;
		}
		fft(real, imag);
		for (let bin = 0; bin < magnitude.length; bin += 1) magnitude[bin] = Math.sqrt(real[bin] * real[bin] + imag[bin] * imag[bin]) * scale;
		for (let band = 0; band < N_MELS; band += 1) {
			const { weights, start: from, end: to } = filterbank[band];
			let energy = 0;
			for (let bin = from; bin < to; bin += 1) energy += magnitude[bin] * weights[bin];
			data[frame * N_MELS + band] = Math.log1p(LOG_MULTIPLIER * Math.max(energy, AMIN));
		}
	}
	return {
		data,
		frames
	};
};
/** Seconds of the tail the outgoing tempo is read over. Matches the profile's own window. */
const OUTRO_WINDOW_SEC = 30;
/** Fewest beats worth fitting a grid to. Below this a median interval is one number, not a tempo. */
const MIN_BEATS = 8;
const modulo$1 = (value, span) => (value % span + span) % span;
const median = (values) => {
	if (!values.length) return NaN;
	const sorted = [...values].sort((a, b) => a - b);
	const middle = sorted.length >> 1;
	return sorted.length % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2;
};
const intervals = (times) => {
	const out = [];
	for (let index = 1; index < times.length; index += 1) out.push(times[index] - times[index - 1]);
	return out;
};
/**
* Folds a list of real beat times into the uniform `{offset, period}` grid everything downstream
* speaks.
*
* Some accuracy is given up, worth naming: the model returns where each beat ACTUALLY is, and a track
* that drifts has no single period. But `barGrid`, `snapToGrid` and `alignEntry` all take an offset
* and a period, and measured bar jitter on a real library is under one percent of a bar - so a
* uniform fit costs a couple of milliseconds while a representation change would touch every consumer.
* Revisit only if something downstream starts caring about drift.
*
* The MEDIAN interval, not the mean: a missed beat produces one interval of twice the period, which a
* mean would spread across the whole track and the median does not notice.
*
* Anchored on the LAST beat for the same reason the estimator it replaces is - the outgoing track is
* what a handover is scheduled against, and that is its end. `headDownbeatOffset` is the same bar line
* measured at the other end, for the incoming side.
*/
const gridFromBeats = (grid, options = {}) => {
	if (grid.beats.length < MIN_BEATS) return null;
	const period = median(intervals(grid.beats));
	if (!Number.isFinite(period) || period <= 0) return null;
	const last = grid.beats[grid.beats.length - 1];
	const beatOffset = modulo$1(last, period);
	const spans = intervals(grid.downbeats).map((span) => Math.round(span / period));
	const perBar = Math.round(median(spans.filter((span) => span >= 2 && span <= 12)));
	const beatsPerBar = Number.isFinite(perBar) && perBar >= 2 ? perBar : 4;
	const barSec = period * beatsPerBar;
	const outroFrom = last - OUTRO_WINDOW_SEC;
	const outroBeats = grid.beats.filter((beat) => beat >= outroFrom);
	const outroPeriod = outroBeats.length >= MIN_BEATS ? median(intervals(outroBeats)) : NaN;
	return {
		bpm: 60 / period,
		outroBpm: options.partial || !Number.isFinite(outroPeriod) || outroPeriod <= 0 ? null : 60 / outroPeriod,
		beatOffset,
		downbeatOffset: grid.downbeats.length ? modulo$1(grid.downbeats[grid.downbeats.length - 1], barSec) : null,
		headDownbeatOffset: grid.downbeats.length ? modulo$1(grid.downbeats[0], barSec) : null,
		beatsPerBar
	};
};
const FFT_SIZE = 2048;
const HOP = 512;
/** Onsets live below ~5kHz; above it is mostly cymbal wash, which blurs the beat. */
const FLUX_CEILING_HZ = 5e3;
/** Chroma from C2 up: below it the bins are too wide to tell one semitone from the next. */
const CHROMA_MIN_HZ = 65;
/** Above this it is mostly harmonics and noise, which flatten the profile. */
const CHROMA_MAX_HZ = 2e3;
/** Relative to the track's own loudest frame - a threshold in absolute dBFS would be a guess. */
const SILENCE_BELOW_PEAK_DB = 40;
/** How much of each end the slope is measured over. Long enough to see a fade develop. */
const EDGE_WINDOW_SEC = 10;
/**
* How much of each end decides whether it is "hot".
*
* Deliberately much shorter than the slope window: the question is whether the track is at full
* level *at the moment it stops*, and averaging that over ten seconds of a twelve-second track
* compares the edge against itself and answers yes every time.
*/
const HOT_WINDOW_SEC = 1.5;
/** Within this of the track's own average level, an edge counts as being at full level. */
const HOT_EDGE_DB = 6;
/**
* The band a lead vocal lives in.
*
* Bottom end above the kick and the bass fundamental, top end at the edge of speech - the same
* range a telephone was built around, for the same reason. Everything outside it is mostly other
* instruments, and including it only makes them louder in the answer.
*/
const VOCAL_LOW_HZ = 300;
const VOCAL_HIGH_HZ = 3400;
/** A voice holds. A centred snare or a stab does not, and this is what tells them apart. */
const VOCAL_MIN_SEC = .8;
/** The centre-ness curve is a ratio of two noisy sums; unsmoothed it never holds a threshold. */
const VOCAL_SMOOTH_SEC = .5;
/**
* How far up the track's own range of centre-ness counts as a voice arriving.
*
* A fixed ratio would be a guess about mastering width, which varies more than the thing being
* measured. Halfway between the track's quietest-centred and most-centred moment is a statement
* about THIS mix and needs no such guess.
*/
const VOCAL_RISE = .5;
/**
* Ceiling for the onset envelope the downbeat is read off.
*
* The bar line is marked by the kick drum on essentially all of this music, and the kick is the only
* thing down here. Including anything above it lets the snare - which marks the BACKbeat, the exact
* phase we are trying to rule out - vote on where the "one" is.
*/
const DOWNBEAT_CEILING_HZ = 150;
/** How much of each end gets its own key. Long enough to be a section, short enough to be an end. */
const ENDPOINT_CHROMA_SEC = 20;
/**
* How much of the tail is re-measured for its own tempo.
*
* Mandarin and Cantonese pop routinely ritardando into the last chorus, and a whole-track average
* then puts the grid systematically late exactly where a transition needs it. Thirty seconds is
* three periods of the slowest tempo the estimator will look for, which is its own floor.
*/
const OUTRO_TEMPO_SEC = 30;
/**
* How far the head's own pulse may sit from the track's before its bar line is thrown away.
*
* Not a drift tolerance, and setting it as one would defeat the reading: a song that slows into its
* last chorus is exactly the case the head pass exists for, so a head that disagrees by a few percent
* is the answer, not the error. What has to be caught is a head window that locked onto a subdivision
* instead of the beat, and those land a third or a half away. Ten percent sits in the wide gap between
* the two, well past any performance and well short of a 4:3.
*/
const HEAD_TEMPO_TOLERANCE = .1;
/**
* Frames whose spectrum is this flat are noise, and noise is not a chord.
*
* A kick and a snare are broadband: they pour energy into all twelve chroma bins evenly, dragging every
* key template's correlation towards the same middling number. Dropping the flattest frames is the
* cheapest thing that can be done about the low confidences the key estimate reports.
*/
const CHROMA_MAX_FLATNESS = .28;
/** Positive remainder. `%` is not it for negatives, and every phase folded here can be one. */
const modulo = (value, span) => (value % span + span) % span;
/** Feature rate for the structural analysis. Sections are tens of seconds; frames are wasted here. */
const NOVELTY_BIN_SEC = 1;
/** Half the checkerboard kernel, in bins. Eight seconds total is about two bars either side. */
const NOVELTY_HALF_KERNEL = 4;
/** How far the kernel is allowed to shrink at the ends. Below a bar either side it is guessing. */
const NOVELTY_MIN_KERNEL = 2;
/** A boundary earlier than this is a count-in or a fade-in, not the end of a section. */
const NOVELTY_MIN_SEC = 2;
/** How far above the novelty curve's own mean a peak has to stand to count as a boundary. */
const NOVELTY_SIGMAS = 1;
/** Krumhansl-Schmuckler key profiles: how much each scale degree is used in major and minor. */
const MAJOR_PROFILE = [
	6.35,
	2.23,
	3.48,
	2.33,
	4.38,
	4.09,
	2.52,
	5.19,
	2.39,
	3.66,
	2.29,
	2.88
];
const MINOR_PROFILE = [
	6.33,
	2.68,
	3.52,
	5.38,
	2.6,
	3.53,
	2.54,
	4.75,
	3.98,
	2.69,
	3.34,
	3.17
];
const correlate = (a, b) => {
	const meanA = a.reduce((sum, value) => sum + value, 0) / a.length;
	const meanB = b.reduce((sum, value) => sum + value, 0) / b.length;
	let top = 0;
	let leftSq = 0;
	let rightSq = 0;
	for (let index = 0; index < a.length; index += 1) {
		const left = a[index] - meanA;
		const right = b[index] - meanB;
		top += left * right;
		leftSq += left * left;
		rightSq += right * right;
	}
	return leftSq > 0 && rightSq > 0 ? top / Math.sqrt(leftSq * rightSq) : 0;
};
/**
* Best-correlating key for a 12-bin chroma vector, and how clearly it won.
*
* Correlation against both templates at all twelve rotations is the standard method and is right
* roughly three times in four on real pop - good enough to *choose between transitions*, which is
* the only thing the answer is ever used for. It is nowhere near good enough to act on, and the
* confidence is reported so a caller can decline rather than trust a coin flip.
*/
const keyFromChroma = (chroma) => {
	let best = {
		key: -1,
		major: true,
		score: -Infinity
	};
	let runnerUp = -Infinity;
	for (let rotation = 0; rotation < 12; rotation += 1) {
		const rotated = chroma.map((_, index) => chroma[(index + rotation) % 12]);
		for (const major of [true, false]) {
			const score = correlate(rotated, major ? MAJOR_PROFILE : MINOR_PROFILE);
			if (score > best.score) {
				runnerUp = best.score;
				best = {
					key: rotation,
					major,
					score
				};
			} else if (score > runnerUp) runnerUp = score;
		}
	}
	if (best.key < 0 || !Number.isFinite(best.score) || best.score <= 0) return {
		key: -1,
		major: true,
		confidence: 0
	};
	const margin = Number.isFinite(runnerUp) ? Math.max(0, best.score - runnerUp) : 0;
	return {
		key: best.key,
		major: best.major,
		confidence: Math.min(1, Math.max(0, best.score) * Math.min(1, margin / .15))
	};
};
/** Boxcar smoothing, off a prefix sum. The curve below is a ratio of noisy sums and holds no
*  threshold raw - a voice reads as a hundred frames straddling it rather than a run above it. */
const smooth = (values, window) => {
	const half = Math.max(0, Math.floor(window / 2));
	if (!half) return [...values];
	const prefix = new Float64Array(values.length + 1);
	for (let index = 0; index < values.length; index += 1) prefix[index + 1] = prefix[index] + values[index];
	return values.map((_, index) => {
		const from = Math.max(0, index - half);
		const to = Math.min(values.length, index + half + 1);
		return (prefix[to] - prefix[from]) / (to - from);
	});
};
/**
* Where a voice first arrives, from a per-frame "how centred is this track right now" curve.
*
* The curve is a RATIO - centred energy against total energy in the vocal band - and that is the whole
* of why it works. Measuring centred energy on its own tracks the track's volume, so a loud
* instrumental section reads as more centred than a quiet sung one and the answer is whatever the
* arrangement is doing rather than where the voice is.
*
* Thresholded halfway up the track's own range for the same reason the silence floor is relative:
* mastering width varies more than the thing being measured. The sustain requirement separates a voice
* from the other things that sit in the middle of a mix - a snare, a stab - there for a frame or two
* and gone.
*/
const firstSustained = (centre, hopSec) => {
	if (!centre.length) return null;
	const curve = smooth(centre, Math.round(VOCAL_SMOOTH_SEC / hopSec));
	let low = Infinity;
	let high = -Infinity;
	for (const value of curve) {
		if (value < low) low = value;
		if (value > high) high = value;
	}
	if (!(high - low > .02)) return null;
	const threshold = low + (high - low) * VOCAL_RISE;
	const needed = Math.max(1, Math.round(VOCAL_MIN_SEC / hopSec));
	let run = 0;
	for (let index = 0; index < curve.length; index += 1) {
		if (curve[index] <= threshold) {
			run = 0;
			continue;
		}
		run += 1;
		if (run >= needed) return (index - run + 1) * hopSec;
	}
	return null;
};
/**
* First structural boundary, by Foote novelty over a self-similarity matrix.
*
* Every bin is compared with every other (cosine distance between their chroma), making a matrix whose
* block structure IS the song's structure - a section looks like a bright square, and the corner where
* one square meets the next is a section change. Sliding a checkerboard kernel down the diagonal scores
* exactly that corner shape: high where the music before and after are each self-similar but unlike
* each other.
*
* Published by Foote in 2000 and still the standard non-neural method; librosa and msaf ship it. It
* matters here because it answers a question that can be answered from a finished mix - "did this just
* become a different piece of music" - rather than "is that a human", which needs a separated stem.
*/
const findBoundaries = (bins, binSec) => {
	const half = NOVELTY_HALF_KERNEL;
	if (bins.length < 11) return [];
	const unit = bins.map((bin) => {
		let energy = 0;
		for (const value of bin) energy += value * value;
		const scale = energy > 0 ? 1 / Math.sqrt(energy) : 0;
		return bin.map((value) => value * scale);
	});
	const similarity = (a, b) => {
		let dot = 0;
		for (let index = 0; index < 12; index += 1) dot += unit[a][index] * unit[b][index];
		return dot;
	};
	const novelty = new Array(bins.length).fill(0);
	const first = NOVELTY_MIN_KERNEL;
	const last = bins.length - 1 - NOVELTY_MIN_KERNEL;
	for (let centre = first; centre <= last; centre += 1) {
		const reach = Math.min(half, centre, bins.length - 1 - centre);
		let score = 0;
		let mass = 0;
		for (let a = -reach; a < reach; a += 1) for (let b = -reach; b < reach; b += 1) {
			const sign = a < 0 === b < 0 ? 1 : -1;
			const taper = Math.exp(-(a * a + b * b) / (2 * (half / 2) ** 2));
			score += sign * taper * similarity(centre + a, centre + b);
			mass += taper;
		}
		novelty[centre] = mass > 0 ? score / mass : 0;
	}
	const scored = novelty.slice(half, bins.length - half);
	if (Math.max(...scored) - Math.min(...scored) < 1e-6) return [];
	const mean = scored.reduce((sum, value) => sum + value, 0) / scored.length;
	const variance = scored.reduce((sum, value) => sum + (value - mean) ** 2, 0) / scored.length;
	const threshold = mean + NOVELTY_SIGMAS * Math.sqrt(variance);
	const lean = (index) => {
		const left = novelty[index - 1];
		const right = novelty[index + 1];
		const curve = left - 2 * novelty[index] + right;
		if (!(Math.abs(curve) > 1e-12)) return 0;
		return Math.max(-.5, Math.min(.5, (left - right) / (2 * curve)));
	};
	const earliest = Math.max(3, Math.ceil(NOVELTY_MIN_SEC / binSec));
	const boundaries = [];
	for (let index = earliest; index < last; index += 1) if (novelty[index] > novelty[index - 1] && novelty[index] >= novelty[index + 1] && novelty[index] > threshold) boundaries.push((index + lean(index)) * binSec);
	return boundaries;
};
/** Least-squares slope of a dB series, per second. */
const slopePerSec = (values, hopSec) => {
	const count = values.length;
	if (count < 2) return 0;
	const meanX = (count - 1) / 2;
	const meanY = values.reduce((sum, value) => sum + value, 0) / count;
	let top = 0;
	let bottom = 0;
	for (let index = 0; index < count; index += 1) {
		const dx = index - meanX;
		top += dx * (values[index] - meanY);
		bottom += dx * dx;
	}
	return bottom > 0 ? top / bottom / hopSec : 0;
};
/**
* Everything about a track's two ends, from a series of frame levels in dBFS.
*
* Split out of the analysis because these same questions get asked of two sources: a decoded file
* offline, and the deck analyser's own readings as a track plays out. The tail of an uncached track
* cannot be downloaded - strip a file's header and nothing decodes what is left - but it does not have
* to be, because those bytes go past the deck to the speakers anyway. Two definitions of "still at full
* level when it stops" would drift apart the first time either was touched, so there is one.
*
* `frameSec` is the length of a single measurement frame, which the file path knows and the live
* path does not; it only affects where the last sounding frame is considered to end.
*/
const measureEdges = (levels, hopSec, frameSec = 0) => {
	if (!levels.length || !(hopSec > 0)) return null;
	let peak = -90;
	for (const level of levels) if (level > peak) peak = level;
	if (peak <= -90) return null;
	const floor = peak - SILENCE_BELOW_PEAK_DB;
	const first = levels.findIndex((level) => level > floor);
	let last = -1;
	for (let index = levels.length - 1; index >= 0; index -= 1) if (levels[index] > floor) {
		last = index;
		break;
	}
	if (first < 0 || last < first) return null;
	const sounding = levels.slice(first, last + 1);
	const mean = (values) => values.reduce((sum, value) => sum + value, 0) / values.length;
	const edgeFrames = Math.max(2, Math.round(EDGE_WINDOW_SEC / hopSec));
	const hotFrames = Math.max(2, Math.round(HOT_WINDOW_SEC / hopSec));
	const average = mean(sounding);
	const head = (frames) => sounding.slice(0, Math.min(frames, sounding.length));
	const tail = (frames) => sounding.slice(Math.max(0, sounding.length - frames));
	const prefix = new Float64Array(sounding.length + 1);
	for (let index = 0; index < sounding.length; index += 1) prefix[index + 1] = prefix[index] + sounding[index];
	const holdsLevelAt = (endExclusive) => {
		const from = Math.max(0, endExclusive - hotFrames);
		return (prefix[endExclusive] - prefix[from]) / (endExclusive - from) > average - HOT_EDGE_DB;
	};
	let body = sounding.length;
	while (body > 1 && !holdsLevelAt(body)) body -= 1;
	let energy = 0;
	let counted = 0;
	for (const level of levels) {
		if (level <= -90) continue;
		energy += 10 ** (level / 10);
		counted += 1;
	}
	const integrated = (values) => {
		if (!values.length) return -90;
		let sum = 0;
		for (const value of values) sum += 10 ** (value / 10);
		return Math.max(-90, 10 * Math.log10(sum / values.length) + LUFS_OFFSET_DB);
	};
	return {
		leadIn: first * hopSec,
		soundingEnd: last * hopSec + frameSec,
		bodyEnd: Math.max(0, (first + body - 1) * hopSec + frameSec),
		startsHot: mean(head(hotFrames)) > average - HOT_EDGE_DB,
		endsHot: mean(tail(hotFrames)) > average - HOT_EDGE_DB,
		introSlope: slopePerSec(head(edgeFrames), hopSec),
		outroSlope: slopePerSec(tail(edgeFrames), hopSec),
		loudness: counted ? 10 * Math.log10(energy / counted) + LUFS_OFFSET_DB : -90,
		headDb: integrated(head(edgeFrames)),
		tailDb: integrated(tail(edgeFrames))
	};
};
/**
* Measures one decoded track.
*
* Async because of where it USED to run. A four-minute track is about ten thousand transforms,
* which is a second or two of work and an obvious stutter if it happens in one block while lyrics
* are animating - so the scan lets go of the thread every YIELD_BUDGET_MS. It normally runs in a
* worker now, where `yieldToUi` is a no-op and this is one long synchronous block, but the main
* thread is still where every environment without workers puts it.
*/
const analyseTrack = async (mono, sampleRate, options = {}) => {
	const duration = mono.length / sampleRate;
	if (!(duration > 1) || !(sampleRate > 0)) return null;
	const hopSec = HOP / sampleRate;
	const bins = FFT_SIZE / 2;
	const binHz = sampleRate / FFT_SIZE;
	const fluxBins = Math.max(8, Math.round(FLUX_CEILING_HZ / binHz));
	const lowFluxBins = Math.max(4, Math.round(DOWNBEAT_CEILING_HZ / binHz));
	const toneEdgeBins = TONE_EDGE_HZ.map((hz) => Math.min(bins, Math.round(hz / binHz)));
	const weighted = kWeight(mono, sampleRate);
	const real = new Float64Array(FFT_SIZE);
	const imag = new Float64Array(FFT_SIZE);
	const spectrum = new Float32Array(bins);
	const previous = new Float32Array(bins);
	const frame = new Float32Array(FFT_SIZE);
	const window = new Float64Array(FFT_SIZE);
	for (let index = 0; index < FFT_SIZE; index += 1) window[index] = .5 - .5 * Math.cos(2 * Math.PI * index / 2047);
	const binPitchClass = new Int8Array(bins);
	for (let index = 0; index < bins; index += 1) {
		const hz = index * binHz;
		binPitchClass[index] = hz >= CHROMA_MIN_HZ && hz <= CHROMA_MAX_HZ ? (Math.round(12 * Math.log2(hz / 440) + 69) % 12 + 12) % 12 : -1;
	}
	const chromaBinList = [];
	for (let index = 0; index < bins; index += 1) if (binPitchClass[index] >= 0) chromaBinList.push(index);
	const magnitudes = new Float64Array(bins);
	const side = options.side && options.side.length >= mono.length ? options.side : null;
	const program = measureProgramLoudness(mono, side, sampleRate);
	const vocalLowBin = Math.max(1, Math.floor(VOCAL_LOW_HZ / binHz));
	const vocalHighBin = Math.min(1023, Math.ceil(VOCAL_HIGH_HZ / binHz));
	const sideReal = new Float64Array(side ? FFT_SIZE : 0);
	const sideImag = new Float64Array(side ? FFT_SIZE : 0);
	const levels = [];
	const envelope = [];
	const lowEnvelope = [];
	const centre = [];
	const chroma = new Array(12).fill(0);
	const binCount = Math.max(1, Math.ceil(duration / NOVELTY_BIN_SEC));
	const sectionBins = Array.from({ length: binCount }, () => /* @__PURE__ */ new Float64Array(12));
	/** Energy in each of the three regions, per second. Summed over an end, that end's tone. */
	const toneBins = Array.from({ length: binCount }, () => /* @__PURE__ */ new Float64Array(3));
	const frameChroma = /* @__PURE__ */ new Float64Array(12);
	const previousChroma = /* @__PURE__ */ new Float64Array(12);
	const chromaEnvelope = [];
	let frames = 0;
	let yieldBy = performance.now() + 8;
	for (let start = 0; start + FFT_SIZE <= mono.length; start += HOP) {
		frame.set(mono.subarray(start, start + FFT_SIZE));
		levels.push(rmsDb(weighted.subarray(start, start + FFT_SIZE)));
		for (let index = 0; index < FFT_SIZE; index += 1) {
			real[index] = frame[index] * window[index];
			imag[index] = 0;
		}
		fft(real, imag);
		const binIndex = Math.min(binCount - 1, Math.floor(start / sampleRate / NOVELTY_BIN_SEC));
		const sectionBin = sectionBins[binIndex];
		const toneBin = toneBins[binIndex];
		let midBand = 0;
		let peak = 0;
		for (let index = 0; index < bins; index += 1) {
			const magnitude = Math.hypot(real[index], imag[index]);
			magnitudes[index] = magnitude;
			spectrum[index] = magnitude > 0 ? Math.max(-90, 20 * Math.log10(magnitude)) : -90;
			const power = magnitude * magnitude;
			if (index < toneEdgeBins[0]) toneBin[0] += power;
			else if (index < toneEdgeBins[1]) toneBin[1] += power;
			else toneBin[2] += power;
			if (index >= vocalLowBin && index <= vocalHighBin) midBand += power;
			if (binPitchClass[index] >= 0 && magnitude > peak) peak = magnitude;
		}
		const floor = peak * .001;
		let arithmetic = 0;
		let logSum = 0;
		for (const index of chromaBinList) {
			const magnitude = Math.max(magnitudes[index], floor);
			arithmetic += magnitude;
			logSum += Math.log(magnitude);
		}
		const flatness = arithmetic > 0 && chromaBinList.length ? Math.exp(logSum / chromaBinList.length) / (arithmetic / chromaBinList.length) : 1;
		const tonality = Math.max(0, 1 - flatness / CHROMA_MAX_FLATNESS);
		frameChroma.fill(0);
		if (tonality > 0) for (const index of chromaBinList) {
			const contribution = magnitudes[index] * tonality;
			chroma[binPitchClass[index]] += contribution;
			sectionBin[binPitchClass[index]] += contribution;
			frameChroma[binPitchClass[index]] += contribution;
		}
		let harmonicChange = 0;
		let chromaSum = 0;
		for (let pitchClass = 0; pitchClass < 12; pitchClass += 1) chromaSum += frameChroma[pitchClass];
		if (chromaSum > 0) {
			for (let pitchClass = 0; pitchClass < 12; pitchClass += 1) {
				const share = frameChroma[pitchClass] / chromaSum;
				harmonicChange += Math.max(0, share - previousChroma[pitchClass]);
				frameChroma[pitchClass] = share;
			}
			previousChroma.set(frameChroma);
		}
		if (side) {
			for (let index = 0; index < FFT_SIZE; index += 1) {
				sideReal[index] = side[start + index] * window[index];
				sideImag[index] = 0;
			}
			fft(sideReal, sideImag);
			let sideBand = 0;
			for (let index = vocalLowBin; index <= vocalHighBin; index += 1) sideBand += sideReal[index] * sideReal[index] + sideImag[index] * sideImag[index];
			const total = midBand + sideBand;
			centre.push(total > 0 ? midBand / total : .5);
		}
		if (frames > 0) {
			envelope.push(spectralFlux(spectrum, previous, fluxBins));
			lowEnvelope.push(spectralFlux(spectrum, previous, lowFluxBins));
			chromaEnvelope.push(harmonicChange);
		}
		previous.set(spectrum);
		frames += 1;
		if (performance.now() >= yieldBy) {
			await yieldToUi();
			yieldBy = performance.now() + 8;
		}
	}
	const edges = measureEdges(levels, hopSec, FFT_SIZE / sampleRate);
	if (!edges) return null;
	const measured = options.grid ? gridFromBeats(options.grid, { partial: options.partial }) : null;
	const tempo = estimateTempo(envelope, hopSec);
	const lastBeatSec = tempo ? (envelope.length - 1 - tempo.beatOffsetHops) * hopSec + FFT_SIZE / (2 * sampleRate) : 0;
	const beatOffset = tempo && tempo.periodSec > 0 ? (lastBeatSec % tempo.periodSec + tempo.periodSec) % tempo.periodSec : 0;
	const key = keyFromChroma(chroma);
	const partial = options.partial === true;
	const envelopeStartSec = FFT_SIZE / (2 * sampleRate);
	const barSec = tempo && tempo.periodSec > 0 ? tempo.periodSec * 4 : 0;
	const downbeat = !measured && tempo && barSec > 0 ? estimateDownbeat(lowEnvelope, hopSec, tempo.periodSec, ((beatOffset - envelopeStartSec) % tempo.periodSec + tempo.periodSec) % tempo.periodSec, 4, chromaEnvelope) : null;
	const tempoFrames = Math.round(OUTRO_TEMPO_SEC / hopSec);
	const outroTempo = partial || envelope.length <= tempoFrames ? null : estimateTempo(envelope.slice(-tempoFrames), hopSec);
	const headTempo = tempo && envelope.length > tempoFrames ? estimateTempo(envelope.slice(0, tempoFrames), hopSec) : null;
	const headDownbeat = !measured && tempo && headTempo && Math.abs(headTempo.periodSec / tempo.periodSec - 1) <= HEAD_TEMPO_TOLERANCE ? estimateDownbeat(lowEnvelope.slice(0, tempoFrames), hopSec, headTempo.periodSec, modulo((tempoFrames - 1 - headTempo.beatOffsetHops) * hopSec, headTempo.periodSec), 4, chromaEnvelope.slice(0, tempoFrames)) : null;
	const firstBin = Math.max(0, Math.floor(edges.leadIn / NOVELTY_BIN_SEC));
	const lastBin = Math.min(binCount, Math.ceil(edges.soundingEnd / NOVELTY_BIN_SEC));
	const overBins = (from, to, read) => {
		for (let index = Math.max(0, from); index < Math.min(binCount, to); index += 1) read(index);
	};
	const chromaOver = (from, to) => {
		const total = new Array(12).fill(0);
		overBins(from, to, (bin) => {
			for (let pitchClass = 0; pitchClass < 12; pitchClass += 1) total[pitchClass] += sectionBins[bin][pitchClass];
		});
		return keyFromChroma(total);
	};
	const toneOver = (from, to) => {
		const total = [
			0,
			0,
			0
		];
		overBins(from, to, (bin) => {
			for (let band = 0; band < 3; band += 1) total[band] += toneBins[bin][band];
		});
		const all = total[0] + total[1] + total[2];
		return all > 0 ? total.map((value) => value / all) : [
			1 / 3,
			1 / 3,
			1 / 3
		];
	};
	const endpointBins = ENDPOINT_CHROMA_SEC / NOVELTY_BIN_SEC;
	const toneWindow = EDGE_WINDOW_SEC / NOVELTY_BIN_SEC;
	const sections = findBoundaries(sectionBins, NOVELTY_BIN_SEC);
	return {
		version: 10,
		partial,
		gridless: options.gridless === true,
		duration,
		leadIn: edges.leadIn,
		vocalStart: side ? firstSustained(centre, hopSec) : null,
		sectionStart: sections[0] ?? null,
		sections,
		leadOut: partial ? null : Math.max(0, duration - edges.soundingEnd),
		bodyOut: partial ? null : Math.max(0, duration - edges.bodyEnd),
		startsHot: edges.startsHot,
		endsHot: partial ? null : edges.endsHot,
		introSlope: edges.introSlope,
		outroSlope: partial ? null : edges.outroSlope,
		loudness: edges.loudness,
		programLoudness: program?.loudness ?? null,
		peak: program?.peak ?? null,
		headDb: edges.headDb,
		tailDb: partial ? null : edges.tailDb,
		introTone: toneOver(firstBin, firstBin + toneWindow),
		outroTone: partial ? null : toneOver(lastBin - toneWindow, lastBin),
		bpm: measured?.bpm ?? tempo?.bpm ?? null,
		outroBpm: measured ? measured.outroBpm : outroTempo?.bpm ?? null,
		beatOffset: measured?.beatOffset ?? beatOffset,
		downbeatOffset: measured ? measured.downbeatOffset : downbeat === null ? null : modulo(downbeat + envelopeStartSec, barSec),
		headDownbeatOffset: measured ? measured.headDownbeatOffset : headDownbeat === null ? null : modulo(headDownbeat + envelopeStartSec, barSec),
		beatsPerBar: measured?.beatsPerBar ?? 4,
		key: key.key,
		major: key.major,
		keyConfidence: key.confidence,
		introKey: chromaOver(firstBin, firstBin + endpointBins),
		outroKey: partial ? null : chromaOver(lastBin - endpointBins, lastBin)
	};
};
//#endregion
//#region src/workers/automixAnalysis.worker.ts
self.onmessage = async (event) => {
	const request = event.data;
	try {
		if (request.kind === "mel") {
			const mel = await melSpectrogram(request.mono);
			self.postMessage({
				id: request.id,
				result: mel
			}, { transfer: [mel.data.buffer] });
			return;
		}
		if (request.kind === "loudness") {
			self.postMessage({
				id: request.id,
				result: measureProgramLoudness(request.mid, request.side, request.sampleRate)
			});
			return;
		}
		const profile = await analyseTrack(request.mono, request.sampleRate, request.options);
		self.postMessage({
			id: request.id,
			result: profile
		});
	} catch (error) {
		self.postMessage({
			id: request.id,
			error: String(error)
		});
	}
};
//#endregion
