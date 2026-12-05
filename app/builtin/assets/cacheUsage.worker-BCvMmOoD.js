//#region src/services/analysis/beatGridKeys.ts
/** final0's lists, which automix and the beat FX share; the prefix they always had. */
const BEAT_GRID_PREFIX = "beat_this_grid_";
/**
* small0's lists, from when the beat FX ran it: nothing reads them now, but "clear analysis cache"
* still clears them with the rest.
*/
const LEGACY_BEAT_GRID_PREFIXES = ["beat_this_small_grid_"];
/** Whether `key` is a stored beat list, this version's or a legacy one. */
const isBeatGridKey = (key) => [BEAT_GRID_PREFIX, ...LEGACY_BEAT_GRID_PREFIXES].some((prefix) => key.startsWith(prefix));
/** A track's drum hits off htdemucs' drum stem (drumHits.ts); the version is part of the prefix. */
const DRUM_HITS_PREFIX = "drum_hits_v1_";
/** Whether `key` is a track's stored drum hits. */
const isDrumHitsKey = (key) => key.startsWith(DRUM_HITS_PREFIX);
/** A track's vocal envelope off htdemucs' vocal stem (vocalEnvelope.ts), for 雾笺; versioned likewise. */
const VOCAL_ENVELOPE_PREFIX = "vocal_envelope_v1_";
/** Whether `key` is a track's stored vocal envelope. */
const isVocalEnvelopeKey = (key) => key.startsWith(VOCAL_ENVELOPE_PREFIX);
//#endregion
//#region src/services/repositories/cacheUsage.ts
const USER_CACHE_KEYS = /* @__PURE__ */ new Set([
	"user_profile",
	"user_playlists",
	"user_liked_songs",
	"user_cloud_playlist"
]);
const getEntrySize = (entry) => {
	if (typeof Blob !== "undefined" && entry.data instanceof Blob) return entry.data.size;
	try {
		return JSON.stringify(entry.data)?.length ?? 0;
	} catch {
		return 0;
	}
};
const matchesCategory = (key, category) => {
	if (category === "playlist") return key === "user_playlists" || key.startsWith("playlist_") || key.startsWith("online_provider_") && key.includes("_playlist");
	if (category === "lyrics") return key.startsWith("lyric_");
	if (category === "cover") return key.startsWith("cover_");
	if (category === "analysis") return key.startsWith("automix_profile_") || isBeatGridKey(key) || isDrumHitsKey(key) || isVocalEnvelopeKey(key);
	if (category === "volumeBalance") return key.startsWith("volume_balance_");
	return key.startsWith("audio_") || key.startsWith("replayGain_") || key.startsWith("audioLevel_");
};
const emptyCacheUsage = () => ({
	playlist: 0,
	lyrics: 0,
	cover: 0,
	media: 0,
	analysis: 0,
	volumeBalance: 0,
	mediaCount: 0
});
const countCacheEntry = (usage, entry) => {
	const size = getEntrySize(entry);
	if (matchesCategory(entry.key, "playlist") || USER_CACHE_KEYS.has(entry.key)) usage.playlist += size;
	else if (matchesCategory(entry.key, "lyrics")) usage.lyrics += size;
	else if (matchesCategory(entry.key, "cover")) usage.cover += size;
	else if (matchesCategory(entry.key, "analysis")) usage.analysis += size;
	else if (matchesCategory(entry.key, "volumeBalance")) usage.volumeBalance += size;
	else if (matchesCategory(entry.key, "media")) {
		usage.media += size;
		if (entry.key.startsWith("audio_")) usage.mediaCount += 1;
	}
};
//#endregion
//#region src/workers/cacheUsage.worker.ts
/**
* Cache Usage Web Worker
*
* Counts how much of the cache each category holds, the same count
* getBrowserCacheUsageByCategory makes on the page (src/services/repositories/cacheRepository.ts), so that reading every row back
* and measuring it does not hold the page.
*
* Message API:
* Request: { databaseName: string, tableNames: string[] }
* Response: { usage: CacheUsage } | { error: string }
*/
const openExisting = (name) => new Promise((resolve, reject) => {
	const request = indexedDB.open(name);
	request.onupgradeneeded = () => request.transaction?.abort();
	request.onsuccess = () => resolve(request.result);
	request.onerror = () => request.error?.name === "AbortError" ? resolve(null) : reject(request.error);
});
const countStore = (db, name, usage) => new Promise((resolve, reject) => {
	const transaction = db.transaction(name, "readonly");
	const request = transaction.objectStore(name).openCursor();
	request.onsuccess = () => {
		const cursor = request.result;
		if (!cursor) return;
		countCacheEntry(usage, cursor.value);
		cursor.continue();
	};
	transaction.oncomplete = () => resolve();
	transaction.onabort = () => reject(transaction.error ?? /* @__PURE__ */ new Error(`counting ${name} was aborted`));
});
/** The usage, or null when there is no such database (the page then counts it itself). */
const countCacheUsageIn = async (databaseName, tableNames) => {
	const db = await openExisting(databaseName);
	if (!db) return null;
	db.onversionchange = () => db.close();
	const usage = emptyCacheUsage();
	try {
		await Promise.all(tableNames.filter((name) => db.objectStoreNames.contains(name)).map((name) => countStore(db, name, usage)));
	} finally {
		db.close();
	}
	return usage;
};
if (typeof self !== "undefined") self.onmessage = async (event) => {
	try {
		const usage = await countCacheUsageIn(event.data.databaseName, event.data.tableNames);
		self.postMessage(usage ? { usage } : { error: `no database ${event.data.databaseName} seen from the worker` });
	} catch (error) {
		self.postMessage({ error: String(error) });
	}
};
//#endregion
