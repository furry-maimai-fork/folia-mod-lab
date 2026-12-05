import { a as DRUM_HITS_PREFIX, n as removeFromCache, r as saveToCache, t as getFromCache, u as create } from "./db-BxgqjJGa.js";
import { o as setStoredString, r as readStoredString } from "./storagePrimitives-BVqCqepy.js";
import { C as OnlineProviderError, T as getPlaybackSourceRef, _ as getCachedAudioBlob, a as getOnlineMusicProvider, d as listOnlineMusicProviders, f as playsSongOnSurface, g as subscribeOnlineMusicProviderRegistry, h as sortOnlineMusicSourceIds, i as canPlaySongExternally, m as requireOnlineMusicProvider, n as toSafePlaybackUrl, o as getOnlineMusicProviderForSong, p as providerSupports, s as getOnlineMusicProviderRegistryVersion, v as hasCachedAudio, w as getPlaybackSongKey, x as saveAudioBlob } from "./appPlaybackHelpers-CpKfgjXr.js";
//#region packages/folium-source-kit/src/errorText.ts
/**
* 抛出来的东西的那句话。一个错自己没有话（AggregateError）：是它里面第一个错的话，或者 cause 的话。
* 抛的不是错而是一个对象（一个 adapter 把平台的回答原样抛了）：是它的 JSON。
*/
var errorMessage = (thrown) => {
	if (thrown instanceof Error) {
		if (thrown.message) return thrown.message;
		const { errors, cause } = thrown;
		const inside = Array.isArray(errors) ? errors[0] : cause;
		return inside instanceof Error ? inside.message : "";
	}
	if (typeof thrown !== "object" || thrown === null) return String(thrown);
	try {
		return JSON.stringify(thrown) ?? Object.prototype.toString.call(thrown);
	} catch {
		return Object.prototype.toString.call(thrown);
	}
};
/** 一个代号或者状态码：字符串原样，数转成字符串，别的没有。 */
var codeText = (value) => typeof value === "string" ? value : typeof value === "number" && Number.isFinite(value) ? String(value) : void 0;
/**
* 一个抛出的错拆成字段：名字、那句话、代号和调用栈（后两样有才带）。放进一个对象里打日志时用它：
* 对象里的 Error 本身在会话日志里会被 JSON 化成 {}。
*/
var errorFields = (thrown) => {
	const { name, code, stack } = thrown instanceof Error ? thrown : {};
	const held = codeText(code);
	return {
		name: typeof name === "string" && name ? name : "Error",
		message: errorMessage(thrown),
		...held !== void 0 ? { code: held } : {},
		...typeof stack === "string" && stack ? { stack } : {}
	};
};
//#endregion
//#region packages/folium-source-kit/src/fmModes.ts
var mode = (id, labelFallback, ...keywords) => Object.freeze({
	id,
	labelFallback,
	keywords: Object.freeze(keywords)
});
Object.freeze([
	mode("DEFAULT", "Default", "moren", "mr"),
	mode("FAMILIAR", "Familiar", "shuxi", "sx"),
	mode("EXPLORE", "Explore", "tansuo", "ts"),
	mode("PUZZLE_MODE_RCMD", "Puzzle", "pintu", "pt"),
	mode("SCENE_RCMD", "Scene", "changjing", "cj")
]).map((info) => ({
	id: info.id,
	labelKey: `personalFmMode.mode.${info.id}`,
	labelFallback: info.labelFallback,
	keywords: [...info.keywords]
}));
var scene = (id, category, labelFallback, ...keywords) => ({
	id,
	category,
	labelKey: `personalFmMode.scene.${id}`,
	labelFallback,
	keywords
});
scene("NIGHT_EMO", "mood", "Melancholy", "shanggan", "sg"), scene("CURE", "mood", "Healing", "zhiyu", "zy"), scene("CHEERFUL", "mood", "Cheerful", "huankuai", "hk"), scene("LYRICAL", "mood", "Lyrical", "shuqing", "sq"), scene("INSPIRATIONAL", "mood", "Inspirational", "lizhi", "lz"), scene("RELAX", "mood", "Relax", "fangsong", "fs"), scene("SWEET", "mood", "Love Songs", "qingge", "qg"), scene("EXERCISE", "activity", "Workout", "yundong", "yd"), scene("FOCUS", "activity", "Focus", "zhuanzhu", "zz"), scene("SLEEP_HELP", "activity", "Sleep", "zhumian", "zm"), scene("TAKE_SHOWER", "activity", "Shower", "xizao", "xz"), scene("COMMUTE", "activity", "Commute", "chuxing", "cx"), scene("COFFEE_SHOP", "activity", "Coffee Shop", "kafeiguan", "kfg"), scene("GAMES", "activity", "Gaming", "youxi", "yx"), scene("DANCE", "activity", "Dance", "wudao", "wd"), scene("RAINY", "activity", "Rainy Day", "yutian", "yt"), scene("RHYTHM_BLUES", "genre", "R&B", "rb", "randb"), scene("RAP", "genre", "Rap", "shuochang", "sc"), scene("K_POP", "genre", "K-Pop", "kpop"), scene("ELECTRONIC", "genre", "Electronic", "dianyin", "dy"), scene("ROCK", "genre", "Rock", "yaogun", "yg"), scene("FOLK", "genre", "Folk", "minyao", "my"), scene("GUDIAN", "genre", "Classical", "gudian", "gd"), scene("JAZZ", "genre", "Jazz", "jueshi", "js"), scene("BLUE", "genre", "Blues", "landiao", "ld"), scene("PUNK", "genre", "Funk", "fangke", "fk"), scene("COUNTRY", "genre", "Country", "xiangcunyue", "xcy"), scene("LIGHT", "genre", "Light Music", "qingyinyue", "qyy"), scene("GUOFENG", "genre", "Guofeng", "guofeng", "gf"), scene("MANYAO", "genre", "Slow DJ", "manyao", "manyaodj", "my"), scene("MUSICAL", "genre", "Musical", "yinyueju", "yyj"), scene("ACG", "genre", "ACG", "erciyuan", "ecy"), scene("JINGDIAN", "genre", "Classics", "jingdian", "jd"), scene("ORIGINAL_MUSICIAL", "genre", "Indie Original", "baozangyuanchuang", "bzyc"), scene("YINGSHI", "genre", "Soundtrack", "yingshi", "ys"), scene("CHINESE", "language", "Mandarin", "huayu", "hy"), scene("ENGLISH", "language", "Western", "oumei", "om"), scene("YUEYU", "language", "Cantonese", "yueyu", "yy"), scene("JAPANESE", "language", "Japanese", "riyu", "ry"), scene("FRANCH", "language", "French", "fayu", "fy"), scene("LATIN", "language", "Latin", "lading", "ld"), scene("GLOBAL", "language", "Global", "quanqiu", "qq");
/**
* What a platform without a catalogue of its own offers: no modes, no scenes. omni answers with it for such a
* platform (Folium 2.0 S1); before, it answered with the full table above for every platform.
*/
var EMPTY_PERSONAL_FM_CATALOG = Object.freeze({
	modes: [],
	scenes: [],
	categories: []
});
//#endregion
//#region src/utils/chorusDetector.ts
/**
* Detects chorus lines from LRC content based on frequency analysis.
* Returns a Set of strings representing the chorus lines.
*/
var detectChorusLines = (lrcString) => {
	const lines = lrcString.split("\n");
	const lineCounts = /* @__PURE__ */ new Map();
	const timeRegex = /\[(\d{2,3}):(\d{2})[.:](\d{2,3})\]/g;
	lines.forEach((line) => {
		const text = line.replace(timeRegex, "").trim();
		if (!text || text === "......") return;
		if (text.length < 2) return;
		const count = lineCounts.get(text) || 0;
		lineCounts.set(text, count + 1);
	});
	let maxCount = 0;
	lineCounts.forEach((count) => {
		if (count > maxCount) maxCount = count;
	});
	const chorusLines = /* @__PURE__ */ new Set();
	if (maxCount <= 1) return chorusLines;
	lineCounts.forEach((count, text) => {
		if (count === maxCount) chorusLines.add(text);
	});
	console.log("[ChorusDetector] Chorus lines detected:", chorusLines);
	return chorusLines;
};
//#endregion
//#region src/utils/lyrics/chorusEffects.ts
var CHORUS_EFFECTS = [
	"bars",
	"circles",
	"beams"
];
var applyDetectedChorusEffects = (lyrics, mainLrc, random = Math.random) => {
	const chorusLines = detectChorusLines(mainLrc);
	if (chorusLines.size === 0) return lyrics;
	const effectMap = /* @__PURE__ */ new Map();
	chorusLines.forEach((text) => {
		const index = Math.floor(random() * CHORUS_EFFECTS.length) % CHORUS_EFFECTS.length;
		effectMap.set(text, CHORUS_EFFECTS[index]);
	});
	return {
		...lyrics,
		lines: lyrics.lines.map((line) => {
			const text = line.fullText.trim();
			if (!chorusLines.has(text)) return line;
			return {
				...line,
				isChorus: true,
				chorusEffect: effectMap.get(text),
				chorusOrigin: "text"
			};
		})
	};
};
/**
* Apply chorus effects to lyrics using precise timestamp ranges a lyric source gave.
* Any lyric line overlapping with a chorus range will be decorated with chorus status and a visual effect.
* `origin` is where the ranges came from: a source's own ranges unless they were read back off lines
* the host had marked from repeated text.
*/
var applyChorusRangesByTime = (lyrics, chorusRanges, random = Math.random, origin = "source") => {
	if (!chorusRanges || chorusRanges.length === 0) return lyrics;
	const rangeEffects = chorusRanges.map(() => {
		return CHORUS_EFFECTS[Math.floor(random() * CHORUS_EFFECTS.length) % CHORUS_EFFECTS.length];
	});
	const lines = lyrics.lines.map((line) => {
		const lineStart = line.startTime;
		const lineEnd = line.endTime;
		if (typeof lineStart !== "number" || typeof lineEnd !== "number") return line;
		let matchedRangeIndex = -1;
		for (let i = 0; i < chorusRanges.length; i++) {
			const range = chorusRanges[i];
			const rangeStart = range.startTime;
			if (lineStart < range.endTime && lineEnd > rangeStart) {
				matchedRangeIndex = i;
				break;
			}
		}
		if (matchedRangeIndex === -1) return line;
		return {
			...line,
			isChorus: true,
			chorusEffect: rangeEffects[matchedRangeIndex],
			chorusOrigin: origin
		};
	});
	const marked = lines.some((line, index) => line !== lyrics.lines[index]);
	return {
		...lyrics,
		lines,
		...marked && origin === "source" ? { sourceChorusRanges: chorusRanges.map((range) => ({
			startTime: range.startTime,
			endTime: range.endTime
		})) } : {}
	};
};
//#endregion
//#region src/utils/lyrics/chorusResolver.ts
/**
* The host's last chorus rule: repeated lines of the parsed lyrics, read as text one line each. The resolver below
* falls back to it where the provider hands no raw text; a Folium 2.0 source's lyrics go through it where their
* raw text is not one the detector reads (src/mods/folium/lyricsSource.ts).
*/
var applyLineTextChorus = (lyrics) => applyDetectedChorusEffects(lyrics, lyrics.lines.map((line) => `[00:00.00]${line.fullText}`).join("\n"));
var resolveProviderLyricsChorus = async (providerResult, options) => {
	const lyrics = providerResult.lyrics;
	if (!lyrics) return {
		result: providerResult,
		mode: "none"
	};
	const hasMarks = lyrics.lines.some((line) => line.isChorus);
	const keepExisting = () => {
		console.log(`[ChorusResolver] provider=${options.providerId} song=${options.songId} using existing chorus markers`);
		return {
			result: lyrics.lines.some((line) => line.isChorus && line.chorusOrigin === void 0) ? {
				...providerResult,
				lyrics: {
					...lyrics,
					lines: lyrics.lines.map((line) => line.isChorus && line.chorusOrigin === void 0 ? {
						...line,
						chorusOrigin: "text"
					} : line)
				}
			} : providerResult,
			mode: "existing"
		};
	};
	const vouched = lyrics.lines.some((line) => line.isChorus && line.chorusOrigin === "source");
	const nativeAvailable = (providerResult.chorusRanges?.length ?? 0) > 0 || Boolean(options.fetchChorusRanges);
	if (hasMarks && (vouched || !nativeAvailable)) return keepExisting();
	let chorusRanges = providerResult.chorusRanges ?? [];
	if (chorusRanges.length === 0 && options.fetchChorusRanges) try {
		chorusRanges = await options.fetchChorusRanges();
	} catch (error) {
		console.warn(`[ChorusResolver] provider=${options.providerId} song=${options.songId} native chorus request failed; falling back to text detection`, error);
	}
	if (chorusRanges.length > 0) {
		const applied = applyChorusRangesByTime(hasMarks ? (() => {
			const { sourceChorusRanges: _kept, ...rest } = lyrics;
			return {
				...rest,
				lines: lyrics.lines.map((line) => {
					if (!line.isChorus) return line;
					const { isChorus: _isChorus, chorusEffect: _chorusEffect, chorusOrigin: _chorusOrigin, ...lineRest } = line;
					return lineRest;
				})
			};
		})() : lyrics, chorusRanges);
		if (hasMarks && !applied.sourceChorusRanges) {
			console.log(`[ChorusResolver] provider=${options.providerId} song=${options.songId} ${chorusRanges.length} native chorus range(s) reach no line; keeping the guessed markers`);
			return keepExisting();
		}
		console.log(`[ChorusResolver] provider=${options.providerId} song=${options.songId} applied ${chorusRanges.length} native chorus range(s)${hasMarks ? " over guessed markers" : ""}`);
		return {
			result: {
				...providerResult,
				lyrics: applied,
				chorusRanges
			},
			mode: "native"
		};
	}
	if (hasMarks) return keepExisting();
	const sourceText = providerResult.mainText?.trim() || providerResult.wordByWordText?.trim();
	console.log(`[ChorusResolver] provider=${options.providerId} song=${options.songId} native chorus unavailable or empty; applied text fallback`);
	return {
		result: {
			...providerResult,
			lyrics: sourceText ? applyDetectedChorusEffects(lyrics, sourceText) : applyLineTextChorus(lyrics),
			chorusRanges: []
		},
		mode: "text"
	};
};
//#endregion
//#region src/stores/useOnlineProviderAccountStore.ts
var ACTIVE_PROVIDER_KEY = "active_online_provider_id";
var getInitialProviderId = () => {
	if (typeof localStorage === "undefined" || typeof localStorage.getItem !== "function") return "";
	return localStorage.getItem(ACTIVE_PROVIDER_KEY) || "";
};
/**
* The platform in effect: the chosen one while it is registered; else the one in effect so far while it is
* still registered (a platform coming or going elsewhere does not move it); else the first registered one; the
* chosen one itself when none is registered (no platform at all: every reader finds it missing and shows its
* empty state).
*/
var resolveEffectiveProviderId = (chosenProviderId, registeredIds, currentProviderId = chosenProviderId) => {
	if (registeredIds.includes(chosenProviderId)) return chosenProviderId;
	if (registeredIds.includes(currentProviderId)) return currentProviderId;
	return registeredIds[0] ?? chosenProviderId;
};
var emptyAccount = () => ({
	status: "unknown",
	user: null,
	collections: [],
	likedSongIds: [],
	wantedLikes: {},
	hydration: "loading",
	freshness: "stale"
});
var collectionKey = (collection) => `${collection.providerId}:${collection.type}:${String(collection.id)}`;
var areCollectionSnapshotsEqual = (left, right) => {
	const leftKeys = Object.keys(left);
	const rightKeys = Object.keys(right);
	return leftKeys.length === rightKeys.length && leftKeys.every((key) => {
		const leftValue = left[key];
		const rightValue = right[key];
		if (Object.is(leftValue, rightValue)) return true;
		if (leftValue && rightValue && typeof leftValue === "object" && typeof rightValue === "object") return JSON.stringify(leftValue) === JSON.stringify(rightValue);
		return false;
	});
};
var reconcileProviderCollections = (previous, incoming) => {
	const previousByKey = new Map(previous.map((collection) => [collectionKey(collection), collection]));
	const reconciled = incoming.map((collection) => {
		const existing = previousByKey.get(collectionKey(collection));
		return existing && areCollectionSnapshotsEqual(existing, collection) ? existing : collection;
	});
	return reconciled.length === previous.length && reconciled.every((collection, index) => collection === previous[index]) ? previous : reconciled;
};
var placeAccountEntriesSecond = (collections) => {
	const cloud = collections.find((collection) => collection.type === "cloud");
	const ranks = collections.filter((collection) => collection.type === "listening_rank");
	if (!cloud && ranks.length === 0) return collections;
	const entries = [...cloud ? [cloud] : [], ...ranks];
	const rest = collections.filter((collection) => collection !== cloud && collection.type !== "listening_rank");
	return rest.length > 0 ? [
		rest[0],
		...entries,
		...rest.slice(1)
	] : entries;
};
var initialProviderId = getInitialProviderId();
var useOnlineProviderAccountStore = create((set, get) => ({
	accounts: {},
	activeProviderId: initialProviderId,
	chosenProviderId: initialProviderId,
	setActiveProviderId: (providerId) => {
		if (typeof localStorage !== "undefined" && typeof localStorage.setItem === "function") localStorage.setItem(ACTIVE_PROVIDER_KEY, providerId);
		set({
			activeProviderId: providerId,
			chosenProviderId: providerId
		});
	},
	settleActiveProvider: (registeredIds) => {
		const next = resolveEffectiveProviderId(get().chosenProviderId, registeredIds, get().activeProviderId);
		if (next !== get().activeProviderId) set({ activeProviderId: next });
	},
	updateAccount: (providerId, patch) => set((state) => {
		const previous = state.accounts[providerId] || emptyAccount();
		const nextPatch = patch.collections === void 0 ? patch : {
			...patch,
			collections: reconcileProviderCollections(previous.collections, placeAccountEntriesSecond(patch.collections))
		};
		return { accounts: {
			...state.accounts,
			[providerId]: {
				...previous,
				...nextPatch
			}
		} };
	}),
	clearAccount: (providerId, error) => set((state) => ({ accounts: {
		...state.accounts,
		[providerId]: {
			...emptyAccount(),
			status: "anonymous",
			hydration: "ready",
			freshness: "fresh",
			error
		}
	} }))
}));
//#endregion
//#region src/services/onlineMusic/resourceKeys.ts
var getSongResourceCacheKey = (kind, song) => {
	const sourceRef = getPlaybackSourceRef(song);
	return `${kind === "cover" && sourceRef.kind === "online" && sourceRef.providerId === "kugou" ? "cover_v2" : kind}_${getPlaybackSongKey(song)}`;
};
var getLegacySongResourceCacheKeys = (kind, song) => {
	const sourceRef = getPlaybackSourceRef(song);
	if (sourceRef.kind !== "online" || sourceRef.providerId !== "netease") return [];
	return [...sourceRef.variant === "cloud" ? [`${kind}_cloud_${sourceRef.mediaId}`] : [], `${kind}_${sourceRef.mediaId}`];
};
//#endregion
//#region src/services/onlineMusic/resourceCache.ts
/**
* The quality level a song's cached audio was fetched at, kept beside it like the ReplayGain below.
*
* The audio key names the song and no level, so a copy fetched at one level used to answer for all
* of them: a song played to its end at 'standard' went on playing that copy after the quality
* option was moved to 'high'. A reader that passes the level it wants (playback, the prefetch pass,
* the end-of-song writer) now gets a miss for a copy of another one. A reader that passes none (the
* automix analysis and the stems, whose results are kept per song) takes any copy. So does a copy
* with no level saved - every copy older than this record, and the legacy NetEase ones: its level
* is unknown and it answers for any, as before.
*/
var getSongAudioLevelKey = (song) => `audioLevel_${getPlaybackSongKey(song)}`;
/**
* Called after a song's audio is written from a URL (the end-of-song writer, the automix analysis
* read), with the level that URL was fetched at. Without one the level saved for an earlier copy
* is removed: it does not describe the new copy, which is then of an unknown level.
*/
var saveSongAudioLevel = async (song, level) => {
	if (level) await saveToCache(getSongAudioLevelKey(song), level);
	else await removeFromCache(getSongAudioLevelKey(song));
};
var isCopyOfAnotherLevel = async (song, cacheKey, level) => {
	if (!level) return false;
	const saved = await getFromCache(getSongAudioLevelKey(song));
	if (!saved || saved === level || !await hasCachedAudio(cacheKey)) return false;
	console.log(`[Cache] Copy of ${getPlaybackSongKey(song)} passed over: fetched at ${saved}, asked for ${level}`);
	return true;
};
var getCachedSongAudioBlob = async (song, level) => {
	const cacheKey = getSongResourceCacheKey("audio", song);
	if (await isCopyOfAnotherLevel(song, cacheKey, level)) return null;
	const current = await getCachedAudioBlob(cacheKey);
	if (current) return current;
	for (const legacyKey of getLegacySongResourceCacheKeys("audio", song)) {
		const legacy = await getCachedAudioBlob(legacyKey);
		if (!legacy) continue;
		await saveAudioBlob(cacheKey, legacy);
		return legacy;
	}
	return null;
};
var hasCachedSongAudio = async (song, level) => {
	const cacheKey = getSongResourceCacheKey("audio", song);
	if (await isCopyOfAnotherLevel(song, cacheKey, level)) return false;
	if (await hasCachedAudio(cacheKey)) return true;
	for (const legacyKey of getLegacySongResourceCacheKeys("audio", song)) if (await hasCachedAudio(legacyKey)) return true;
	return false;
};
var saveSongReplayGain = async (song, replayGain) => {
	await saveToCache(getSongResourceCacheKey("replayGain", song), replayGain);
};
//#endregion
//#region src/utils/lyrics/lyricSources.ts
var BUILT_IN_ENTRIES = [{
	id: "amll",
	labelKey: "lyricProvider.amll",
	platform: false
}];
var BUILT_IN_ORDER = [
	"netease",
	"amll",
	"qq",
	"kugou",
	"qishui",
	"spotify",
	"appleMusic"
];
var sources = [];
var sourcesById = /* @__PURE__ */ new Map();
var registeredAt = /* @__PURE__ */ new Map();
var registrationCount = 0;
var rankOf = (id) => {
	const builtIn = BUILT_IN_ORDER.indexOf(id);
	if (builtIn >= 0) return builtIn;
	if (!registeredAt.has(id)) registeredAt.set(id, registrationCount += 1);
	return BUILT_IN_ORDER.length + (registeredAt.get(id) ?? 0);
};
var registryVersion = 0;
/**
* Adds a lyric source at its place in the order (a built-in one where BUILT_IN_ORDER puts it, any other after
* them, in the order it registered), or replaces the entry of the same id where it stands.
* Returns the function that takes it out again.
*/
var registerLyricSource = (entry) => {
	const source = Object.freeze({ ...entry });
	const at = sources.findIndex((known) => known.id === source.id);
	if (at >= 0) sources[at] = source;
	else {
		const rank = rankOf(source.id);
		const before = sources.findIndex((known) => rankOf(known.id) > rank);
		if (before >= 0) sources.splice(before, 0, source);
		else sources.push(source);
	}
	sourcesById.set(source.id, source);
	registryVersion += 1;
	return () => {
		if (sourcesById.get(source.id) !== source) return;
		sources.splice(sources.indexOf(source), 1);
		sourcesById.delete(source.id);
		registryVersion += 1;
	};
};
BUILT_IN_ENTRIES.forEach((entry) => registerLyricSource(entry));
/** Whether `value` names a registered source. A stored id that is not registered is a missing entry, not an error. */
var isLyricProviderSource = (value) => sourcesById.has(value);
/** Whether `value` can be a source's id at all: a stored choice of one is kept, registered now or not. */
var isLyricSourceId = (value) => typeof value === "string" && /^[A-Za-z][A-Za-z0-9_.-]{0,127}$/.test(value);
/** The registered entry of `id`; undefined for a missing one (its platform not there, a mod not loaded yet). */
var getLyricSource = (id) => sourcesById.get(id);
//#endregion
//#region src/services/onlineMusic/sourceDeclarations.ts
var declarations = /* @__PURE__ */ new Map();
var listeners$2 = /* @__PURE__ */ new Set();
/** The sources that declared, in the order they first did. */
var listSourceDeclarations = () => Array.from(declarations.entries());
/** Calls `listener` after every change; returns the function that stops it. */
var subscribeSourceDeclarations = (listener) => {
	listeners$2.add(listener);
	return () => {
		listeners$2.delete(listener);
	};
};
//#endregion
//#region src/services/onlineMusic/sourceStates.ts
var states = Object.freeze({});
var statesVersion = 0;
var listeners$1 = /* @__PURE__ */ new Set();
/** The state of `sourceId`: its record, or 'enabled' without one. */
var getSourceState = (sourceId) => states[sourceId] ?? "enabled";
/** The whole table as last handed in (only the sources that have a record, or that the main process listed). */
var getSourceStates = () => states;
/** Bumped by every real change of the table. */
var getSourceStatesVersion = () => statesVersion;
/** Calls `listener` whenever the table changes; returns the function that stops it. */
var subscribeSourceStates = (listener) => {
	listeners$1.add(listener);
	return () => {
		listeners$1.delete(listener);
	};
};
var declaresMatchOnly = (declaration) => Boolean(declaration.lyrics?.crossSource && declaration.lyrics.access === "anonymous") || Boolean(declaration.songs?.metadataMatch && declaration.songs.access === "anonymous");
var MATCH_ONLY_KEY = "folia.sources.matchOnly";
var readRememberedMatchOnly = () => {
	try {
		const parsed = JSON.parse(readStoredString(MATCH_ONLY_KEY) ?? "{}");
		if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
		return Object.fromEntries(Object.entries(parsed).filter((entry) => typeof entry[1] === "boolean"));
	} catch {
		return {};
	}
};
var rememberDeclaredMatchOnly = () => {
	const remembered = readRememberedMatchOnly();
	if (listSourceDeclarations().filter(([sourceId, declaration]) => {
		const value = declaresMatchOnly(declaration);
		if (Object.hasOwn(remembered, sourceId) && remembered[sourceId] === value) return false;
		remembered[sourceId] = value;
		return true;
	}).length === 0) return;
	try {
		setStoredString(MATCH_ONLY_KEY, JSON.stringify(remembered));
	} catch {}
};
rememberDeclaredMatchOnly();
subscribeSourceDeclarations(rememberDeclaredMatchOnly);
//#endregion
//#region src/services/onlineMusic/itemTraits.ts
var SONG_KIND = "song";
var songTraits = (route) => Object.freeze({
	kind: SONG_KIND,
	lyrics: "match",
	likable: true,
	reported: true,
	route
});
var SONG_TRAITS = Object.freeze({
	audio: songTraits("audio"),
	external: songTraits("external"),
	surface: songTraits("surface")
});
var keptKinds = /* @__PURE__ */ new WeakMap();
var kindTraits = (kind, declared, route) => {
	let byRoute = keptKinds.get(declared);
	if (!byRoute) {
		byRoute = /* @__PURE__ */ new Map();
		keptKinds.set(declared, byRoute);
	}
	const key = `${kind}\u0000${route}`;
	const known = byRoute.get(key);
	if (known) return known;
	const traits = Object.freeze({
		kind,
		lyrics: declared.lyrics ?? "match",
		likable: declared.likable ?? true,
		reported: declared.reported ?? true,
		route
	});
	byRoute.set(key, traits);
	return traits;
};
/** The way `song` sounds now; a song of a source that is not shown has no player here, as omni.canPlayExternally says. */
var routeOf = (song, providerId) => {
	if (getSourceState(providerId) !== "enabled" || !canPlaySongExternally(song)) return "audio";
	return playsSongOnSurface(song) ? "surface" : "external";
};
/** What the host does with `song`. Synchronous and cheap: queue rows and the transport ask it as they draw. */
var itemTraits = (song) => {
	const source = getPlaybackSourceRef(song);
	if (source.kind !== "online") return SONG_TRAITS.audio;
	const route = routeOf(song, source.providerId);
	const kind = typeof song.itemKind === "string" && song.itemKind ? song.itemKind : SONG_KIND;
	if (kind === SONG_KIND) return SONG_TRAITS[route];
	const declared = getOnlineMusicProvider(source.providerId)?.itemKinds?.[kind];
	return declared ? kindTraits(kind, declared, route) : SONG_TRAITS[route];
};
//#endregion
//#region src/services/onlineMusic/providerStorage.ts
var getProviderCacheKey = (providerId, key) => `online_provider_${providerId}_${key}`;
//#endregion
//#region src/services/onlineMusic/providerAccountCache.ts
var SNAPSHOT_VERSION = 1;
var SNAPSHOT_CACHE_NAME = "user_home_snapshot";
var isUsableMediaId = (value) => typeof value === "string" && value.length > 0 || typeof value === "number" && Number.isFinite(value);
var getProviderAccountSnapshotCacheKey = (providerId) => getProviderCacheKey(providerId, SNAPSHOT_CACHE_NAME);
var loadProviderAccountSnapshot = async (providerId) => {
	const cached = await getFromCache(getProviderAccountSnapshotCacheKey(providerId));
	if (!cached || cached.version !== SNAPSHOT_VERSION || !cached.user) return null;
	if (!Array.isArray(cached.collections) || !Array.isArray(cached.likedSongIds)) return null;
	const { likedSongFileIds: _sessionScopedRowIds, ...snapshot } = cached;
	return {
		...snapshot,
		likedSongIds: snapshot.likedSongIds.filter(isUsableMediaId)
	};
};
var saveProviderAccountSnapshot = async (providerId, snapshot) => {
	const value = {
		version: SNAPSHOT_VERSION,
		savedAt: Date.now(),
		...snapshot
	};
	await saveToCache(getProviderAccountSnapshotCacheKey(providerId), value);
	return value;
};
var clearProviderAccountSnapshot = async (providerId) => {
	await removeFromCache(getProviderAccountSnapshotCacheKey(providerId));
};
//#endregion
//#region src/services/onlineMusic/recommendationPreferences.ts
/** 界面认得的入口，按这个顺序。 */
var RECOMMENDATION_PREFERENCE_ENTRIES = [
	"explore",
	"personal-fm",
	"daily"
];
var isRecord = (value) => typeof value === "object" && value !== null && !Array.isArray(value);
var labelOf = (value) => {
	if (!isRecord(value) || typeof value.labelFallback !== "string") return null;
	return typeof value.labelKey === "string" && value.labelKey ? {
		labelKey: value.labelKey,
		labelFallback: value.labelFallback
	} : { labelFallback: value.labelFallback };
};
var choiceOf = (raw, key, label) => {
	if (!Array.isArray(raw.options)) return null;
	const options = [];
	for (const option of raw.options) {
		if (!isRecord(option) || typeof option.value !== "string") continue;
		const optionLabel = labelOf(option.label);
		if (!optionLabel || options.some((kept) => kept.value === option.value)) continue;
		options.push({
			value: option.value,
			label: optionLabel
		});
	}
	if (options.length < 2) return null;
	const has = (value) => typeof value === "string" && options.some((option) => option.value === value);
	if (!has(raw.defaultValue)) return null;
	return {
		kind: "choice",
		key,
		label,
		options,
		value: has(raw.value) ? raw.value : raw.defaultValue,
		defaultValue: raw.defaultValue
	};
};
var ratioOf = (raw, key, label) => {
	const { min, max, defaultValue } = raw;
	if (!Number.isFinite(min) || !Number.isFinite(max) || !Number.isFinite(defaultValue)) return null;
	const low = min;
	const high = max;
	const middle = defaultValue;
	if (!(low < high) || middle < low || middle > high) return null;
	const value = Number.isFinite(raw.value) ? Math.min(high, Math.max(low, raw.value)) : middle;
	const snapWithin = Number.isFinite(raw.snapWithin) && raw.snapWithin > 0 ? raw.snapWithin : void 0;
	return {
		kind: "ratio",
		key,
		label,
		min: low,
		max: high,
		defaultValue: middle,
		...snapWithin === void 0 ? {} : { snapWithin },
		value
	};
};
/** 平台交来的偏好：留下认得、完整的项（同一个 key 只留第一项），没有说明行就不带。 */
var normalizeRecommendationPreferences = (answer) => {
	const items = [];
	const rawItems = isRecord(answer) && Array.isArray(answer.items) ? answer.items : [];
	for (const raw of rawItems) {
		if (!isRecord(raw) || typeof raw.key !== "string" || !raw.key) continue;
		if (items.some((item) => item.key === raw.key)) continue;
		const label = labelOf(raw.label);
		if (!label) continue;
		const item = raw.kind === "choice" ? choiceOf(raw, raw.key, label) : raw.kind === "ratio" ? ratioOf(raw, raw.key, label) : null;
		if (item) items.push(item);
	}
	const note = isRecord(answer) ? labelOf(answer.note) : null;
	return note ? {
		items,
		note
	} : { items };
};
/** 平台声明的入口：只留认得的，去重，按固定顺序。 */
var readRecommendationPreferenceEntries = (declared) => {
	const list = Array.isArray(declared) ? declared : [];
	return RECOMMENDATION_PREFERENCE_ENTRIES.filter((entry) => list.includes(entry));
};
/** 要保存的改动：key 不能空，值是字符串或有限的数，否则是调用方写错了。 */
var checkRecommendationPreferenceChanges = (changes) => {
	if (!isRecord(changes)) throw new TypeError("Recommendation preference changes must be an object");
	const entries = Object.entries(changes);
	for (const [key, value] of entries) {
		if (!key) throw new TypeError("A recommendation preference change has no key");
		if (typeof value !== "string" && (typeof value !== "number" || !Number.isFinite(value))) throw new TypeError(`Recommendation preference change ${key} is neither a string nor a finite number`);
	}
	return Object.fromEntries(entries);
};
//#endregion
//#region src/services/hostExtensionHooks.ts
var lyricsTransformHook = null;
var transformSources = /* @__PURE__ */ new WeakMap();
/** The lyrics a transformed output was made from; anything else is returned as is. */
var untransformedLyrics = (lyrics) => lyrics ? transformSources.get(lyrics) ?? lyrics : lyrics;
var applyLyricsTransform = (lyrics) => {
	const source = untransformedLyrics(lyrics);
	if (!source || !lyricsTransformHook) return source;
	try {
		const next = lyricsTransformHook(source);
		if (next !== source) transformSources.set(next, source);
		return next;
	} catch (error) {
		console.warn("[HostHooks] lyrics transform failed; using the original lyrics", error);
		return source;
	}
};
var omniHooks = null;
var applyOmniLyricsHook = async (song, result) => {
	if (!omniHooks?.lyrics || omniHooks.isActive?.("lyrics") === false) return result;
	try {
		return await omniHooks.lyrics(song, result);
	} catch (error) {
		console.warn("[HostHooks] omni lyrics hook failed; using the provider result", error);
		return result;
	}
};
var applyOmniAudioHook = async (song, source) => {
	if (!omniHooks?.audio || omniHooks.isActive?.("audio") === false) return source;
	try {
		return await omniHooks.audio(song, source);
	} catch (error) {
		console.warn("[HostHooks] omni audio hook failed; using the provider source", error);
		return source;
	}
};
//#endregion
//#region src/utils/likePresses.ts
var REQUEST_LIMIT_MS = 2e4;
var wordOf = (liked) => liked ? "liked" : "not liked";
var answerInTime = (send, liked) => {
	const waiting = new AbortController();
	return new Promise((resolve, reject) => {
		const limit = setTimeout(() => {
			waiting.abort();
			reject(/* @__PURE__ */ new Error(`no answer in ${REQUEST_LIMIT_MS / 1e3} s`));
		}, REQUEST_LIMIT_MS);
		(async () => send(liked, waiting.signal))().then(resolve, reject).finally(() => clearTimeout(limit));
	});
};
var createLikePresses = ({ name, onChange, now = () => Date.now() }) => {
	const runs = /* @__PURE__ */ new Map();
	const takenAt = /* @__PURE__ */ new Map();
	const wanted = () => Object.fromEntries([...runs].map(([key, run]) => [key, run.wanted]));
	const changed = () => onChange?.(wanted());
	const settle = async (key, run) => {
		let outcome;
		try {
			let sent;
			do {
				sent = run.wanted;
				await answerInTime(run.send, sent);
				run.confirmed = sent;
				if (runs.get(key) === run) takenAt.set(key, now());
				console.log(`[Like] ${name}:${key} request taken: ${wordOf(sent)}`);
			} while (runs.get(key) === run && run.wanted !== sent);
			outcome = {
				ok: true,
				liked: sent
			};
		} catch (error) {
			console.warn(`[Like] ${name}:${key} request failed: ${errorMessage(error)}`);
			outcome = run.confirmed === void 0 ? {
				ok: false,
				error
			} : {
				ok: false,
				error,
				confirmed: run.confirmed
			};
		}
		if (runs.get(key) === run) runs.delete(key);
		changed();
		return outcome;
	};
	return {
		/**
		* A press on the heart of `key`: `liked` is wanted from now on. A run keeps the `send` of
		* the press that began it.
		*/
		press(key, liked, send) {
			const running = runs.get(key);
			if (running) {
				running.wanted = liked;
				console.log(`[Like] ${name}:${key} pressed: ${wordOf(liked)} wanted, after the request under way`);
				changed();
				return {
					wanted: liked,
					joined: true,
					settled: running.settled
				};
			}
			const run = {
				wanted: liked,
				send
			};
			runs.set(key, run);
			console.log(`[Like] ${name}:${key} pressed: ${wordOf(liked)} wanted`);
			changed();
			run.settled = settle(key, run);
			return {
				wanted: liked,
				joined: false,
				settled: run.settled
			};
		},
		/** What is wanted for every song with an unsettled press. */
		wanted,
		/** Whether the song has an unsettled press, or the service took a request for it at `time` or later. */
		touchedSince(key, time) {
			const at = takenAt.get(key);
			return runs.has(key) || at !== void 0 && at >= time;
		},
		/** Forgets every press made so far (see the rules at the top). */
		forget() {
			takenAt.clear();
			if (runs.size === 0) return;
			runs.clear();
			changed();
		}
	};
};
var describedErrors$1 = /* @__PURE__ */ new WeakMap();
var noteLoginFailure = (error, detail) => {
	if (detail && typeof error === "object" && error !== null) describedErrors$1.set(error, detail);
};
var describedErrors = /* @__PURE__ */ new WeakMap();
var noteOnlineFailure = (error, detail) => {
	if (detail && typeof error === "object" && error !== null) describedErrors.set(error, detail);
};
//#endregion
//#region src/services/onlineMusic/login/loginDiagnosticReport.ts
var builtLines = /* @__PURE__ */ new WeakMap();
var asText = (value) => {
	try {
		return String(value);
	} catch {
		return Object.prototype.toString.call(value);
	}
};
var onOneLine = (text) => (text ?? "").replace(/\s*\n\s*/g, " / ");
var diagnosticValue = (value) => {
	if (typeof value === "number" || typeof value === "boolean") return String(value);
	if (value == null) return "-";
	if (typeof value === "object") return builtLines.get(value) ?? onOneLine(asText(value));
	return onOneLine(value);
};
var isTemplate = (fixed) => Array.isArray(fixed) && Object.isFrozen(fixed) && Array.isArray(fixed.raw);
/**
* provider 写诊断报告里自己的一行，只有这一条路。模板里写死的字和放进去的值按顺序接起来；
* 一段文字里的换行折成 /，报告的一行还是一行。当成普通的函数来叫的，几段字按顺序接成一句。
*/
var diagnosticLine = (fixed, ...values) => {
	const text = isTemplate(fixed) ? fixed.reduce((text, part, index) => text + diagnosticValue(values[index - 1]) + part) : onOneLine([fixed].flat().map((part, index) => (index > 0 ? asText(values[index - 1]) : "") + asText(part)).join(""));
	const line = Object.freeze({ text });
	builtLines.set(line, text);
	return line;
};
//#endregion
//#region src/services/onlineMusic/account/keptAfterRead.ts
var PRESS_GRACE_MS = 5e3;
var keptAfterRead = ({ read, answer, notKept = [], held, signedInUserId, newestApplied, touchedSince }) => {
	if (read.order < newestApplied) return { refused: "a whole read begun after it was applied before it" };
	if (signedInUserId === void 0 || signedInUserId === null || String(signedInUserId) !== String(read.userId)) return { refused: "its user is no longer the one signed in" };
	if (answer.whole && answer.ids.length === 0 && held.length > 0 && !read.countedEmpty) return { refused: "it is empty while items are held" };
	const since = read.beganAt - PRESS_GRACE_MS;
	const pressed = /* @__PURE__ */ new Set();
	const isPressed = (id) => {
		const touched = touchedSince(String(id), since);
		if (touched) pressed.add(String(id));
		return touched;
	};
	const ids = [];
	const keys = /* @__PURE__ */ new Set();
	const take = (id) => {
		if (keys.has(String(id))) return;
		keys.add(String(id));
		ids.push(id);
	};
	if (!answer.whole) {
		const taken = new Set(notKept.filter((id) => !isPressed(id)).map(String));
		held.filter((id) => !taken.has(String(id))).forEach(take);
	}
	for (const id of answer.ids) if (!isPressed(id)) take(id);
	if (answer.whole) {
		for (const id of held) if (isPressed(id)) take(id);
	}
	const heldKeys = new Set(held.map(String));
	return {
		ids,
		added: [...keys].filter((key) => !heldKeys.has(key)).length,
		removed: [...heldKeys].filter((key) => !keys.has(key)).length,
		pressed
	};
};
var createLikedChecks = (deps) => {
	const partial = /* @__PURE__ */ new Map();
	const draining = /* @__PURE__ */ new Set();
	let inPlay = [];
	const notAsked = (providerId, platform, limit = Infinity) => {
		const ids = [];
		const keys = /* @__PURE__ */ new Set();
		for (const song of inPlay) {
			if (ids.length >= limit) break;
			const key = String(song.mediaId);
			if (song.providerId !== providerId || platform.asked.has(key) || keys.has(key)) continue;
			keys.add(key);
			ids.push(song.mediaId);
		}
		return ids;
	};
	const asking = (providerId) => {
		const platform = partial.get(providerId);
		const userId = deps.signedIn(providerId);
		if (!platform || platform.stopped || userId === null || String(userId) !== String(platform.userId)) return null;
		const asker = deps.asker(providerId);
		return asker ? {
			platform,
			asker
		} : null;
	};
	const drain = async (providerId) => {
		draining.add(providerId);
		try {
			for (let now = asking(providerId); now; now = asking(providerId)) {
				const { platform, asker } = now;
				const slice = notAsked(providerId, platform, 50);
				if (slice.length === 0) return;
				slice.forEach((id) => platform.asked.add(String(id)));
				const read = deps.beginLikedRead(providerId, platform.userId);
				let states;
				try {
					states = await asker(slice);
				} catch (error) {
					platform.stopped = true;
					const left = slice.length + notAsked(providerId, platform).length;
					console.warn(`[Like] ${providerId}: the hearts of ${left} songs in play could not be checked, they stay as they were until the next read of the liked songs: ${errorMessage(error)}`);
					continue;
				}
				if (partial.get(providerId) !== platform) continue;
				deps.applyLikedCheck(read, slice.filter((id) => states[String(id)] === true), slice.filter((id) => states[String(id)] === false));
			}
		} finally {
			draining.delete(providerId);
		}
	};
	const check = (providerId) => {
		if (!draining.has(providerId)) drain(providerId);
	};
	return {
		/** The songs being played and queued now, the one playing first. */
		songsInPlay(songs) {
			inPlay = songs;
			for (const providerId of partial.keys()) check(providerId);
		},
		/** A read of the platform's liked ids was applied for `userId`. */
		likedRead(providerId, userId, whole) {
			if (whole) {
				partial.delete(providerId);
				return;
			}
			partial.set(providerId, {
				userId,
				asked: /* @__PURE__ */ new Set(),
				stopped: false
			});
			check(providerId);
		}
	};
};
//#endregion
//#region src/services/onlineMusic/account/answeredWithin.ts
/**
* What `request` answers, or a failure once `ms` have passed without an answer. An answer that
* comes after that reaches nobody.
*/
var answeredWithin = (request, ms) => new Promise((resolve, reject) => {
	const timer = setTimeout(() => reject(/* @__PURE__ */ new Error(`no answer in ${ms / 1e3} s`)), ms);
	request.then(resolve, reject).finally(() => clearTimeout(timer));
});
var ANSWER_LIMIT_MS = 2e4;
var decideLikedRead = (known) => {
	if (!known.signedIn) return "do nothing";
	if (!known.count) {
		if (known.underWay) return "do nothing";
		if (known.sinceLastCheck !== null && known.sinceLastCheck < 5e3) return "do nothing";
		return "ask for the count";
	}
	if (known.count.read === null) return "do nothing";
	return known.count.read === known.count.held ? "do nothing" : "read whole";
};
var createAccountMoments = (deps) => {
	const checks = /* @__PURE__ */ new Map();
	return async (moment, providerId) => {
		let platform = checks.get(providerId);
		if (!platform) {
			platform = {
				underWay: false,
				lastCheckAt: null,
				ahead: null
			};
			checks.set(providerId, platform);
		}
		const account = deps.account(providerId);
		const known = {
			signedIn: account !== null,
			underWay: platform.underWay,
			sinceLastCheck: platform.lastCheckAt === null ? null : deps.now() - platform.lastCheckAt
		};
		if (!account || decideLikedRead(known) !== "ask for the count") return;
		const userKey = String(account.userId);
		const line = `[Like] ${providerId}: ${moment}`;
		platform.underWay = true;
		platform.lastCheckAt = deps.now();
		let failed = "the count of the liked list could not be asked for";
		try {
			const asked = deps.likedCount(providerId, account.userId);
			const read = asked === void 0 ? null : await answeredWithin(asked, ANSWER_LIMIT_MS);
			const now = deps.account(providerId);
			const signedIn = now !== null && String(now.userId) === userKey;
			const ahead = platform.ahead?.userId === userKey ? platform.ahead.by : 0;
			const held = (now?.likedHeld ?? 0) + ahead;
			const heldSaid = `${now?.likedHeld ?? 0} held${ahead === 0 ? "" : ` and ${ahead} ahead at the last read`}`;
			if (decideLikedRead({
				...known,
				signedIn,
				count: {
					held,
					read
				}
			}) !== "read whole" || read === null) {
				const why = !signedIn ? "its account left while the count was asked for" : asked === void 0 ? "its adapter has no count of the liked list short of reading it" : read === null ? "the platform gave no count of the liked list" : `the liked list counts ${read}, ${heldSaid}`;
				console.log(`${line}: ${why}: the liked songs are not read`);
				return;
			}
			console.log(`${line}: the liked list counts ${read}, ${heldSaid}: the liked songs are read whole`);
			failed = "the liked songs could not be read";
			const alike = await answeredWithin(deps.readLikedWhole(providerId, account.userId, read === 0), ANSWER_LIMIT_MS);
			const after = deps.account(providerId);
			if (after !== null && String(after.userId) === userKey && alike) platform.ahead = {
				userId: userKey,
				by: read - after.likedHeld
			};
		} catch (error) {
			console.warn(`${line}: ${failed}, they stay as they were: ${errorMessage(error)}`);
		} finally {
			platform.underWay = false;
		}
	};
};
//#endregion
//#region src/services/onlineMusic/account/accountRead.ts
var HOME_WAIT_MS = 5e3;
var WHO_WAIT_MS = 6e4;
var WHO_RETRY_MAX_MS = 6e4;
var PLAYLIST_PAGE_SIZE = 50;
var PLAYLIST_OFFSET_LIMIT = 1e3;
var isAuthRequired = (error) => error instanceof OnlineProviderError && error.code === "auth-required";
var messageOf = (error) => errorMessage(error);
var playlistsOf = async (provider, userId, goOn) => {
	const collections = [];
	if (!provider.library?.getUserPlaylists) return collections;
	let offset = 0;
	let hasMore = true;
	while (hasMore && offset < PLAYLIST_OFFSET_LIMIT && goOn()) {
		const page = await provider.library.getUserPlaylists(userId, PLAYLIST_PAGE_SIZE, offset);
		collections.push(...page.items);
		hasMore = page.hasMore && page.nextOffset > offset;
		offset = page.nextOffset;
	}
	return collections;
};
var createAccountReads = (deps) => {
	const platforms = /* @__PURE__ */ new Map();
	const readsOf = (providerId) => {
		let reads = platforms.get(providerId);
		if (!reads) {
			reads = {
				generation: 0,
				whole: null,
				playlistsAlone: 0,
				playlistsBeganAt: null,
				saving: Promise.resolve(),
				whoUnknownAt: null,
				whoUnknownTimes: 0
			};
			platforms.set(providerId, reads);
		}
		return reads;
	};
	const store = () => useOnlineProviderAccountStore.getState();
	const shownUser = (providerId) => store().accounts[providerId]?.user ?? null;
	const keptAccount = async (provider) => {
		let kept = await loadProviderAccountSnapshot(provider.id).catch(() => null);
		const auth = provider.auth;
		if (!kept && auth?.oldKeptAccount) kept = await auth.oldKeptAccount().then(async (old) => {
			if (!old) return null;
			const saved = await saveProviderAccountSnapshot(provider.id, old);
			await auth.forgetOldKeptAccount?.();
			return saved;
		}).catch(() => null);
		if (!kept) return null;
		const user = provider.normalizeUser ? provider.normalizeUser(kept.user) : kept.user;
		if (!user) return null;
		const collections = provider.normalizeCollection ? kept.collections.map((collection) => collection.type === "listening_rank" ? collection : provider.normalizeCollection(collection, collection.type)).filter(Boolean) : kept.collections;
		return {
			...kept,
			user,
			collections
		};
	};
	const save = (providerId, reads, generation, collections) => {
		const saved = reads.saving.catch(() => {}).then(() => {
			const account = store().accounts[providerId];
			if (reads.generation !== generation || !account?.user) return null;
			return saveProviderAccountSnapshot(providerId, {
				user: account.user,
				collections,
				likedSongIds: account.likedSongIds
			});
		});
		reads.saving = saved;
		return saved;
	};
	const markFailed = (providerId, error) => {
		store().updateAccount(providerId, {
			status: shownUser(providerId) ? "authenticated" : "error",
			error: messageOf(error),
			hydration: "ready",
			freshness: "error"
		});
	};
	const drop = async (providerId, reads, error, tell) => {
		reads.generation += 1;
		reads.whoUnknownAt = null;
		reads.whoUnknownTimes = 0;
		let told;
		try {
			told = Promise.resolve(tell()).then(() => null, messageOf);
		} catch (failure) {
			told = Promise.resolve(messageOf(failure));
		}
		store().clearAccount(providerId, error);
		deps.forgetLikePresses(providerId);
		await reads.saving.catch(() => {});
		const [adapterFailure, removalFailure] = await Promise.all([told, clearProviderAccountSnapshot(providerId).then(() => null, messageOf)]);
		if (adapterFailure !== null) console.warn(`[Account] ${providerId}: its adapter could not be told that the account left: ${adapterFailure}`);
		if (removalFailure !== null) console.warn(`[Account] ${providerId}: the kept account could not be removed: ${removalFailure}`);
	};
	const askWho = async (provider, reads, generation, said) => {
		const had = shownUser(provider.id);
		let user;
		try {
			user = await answeredWithin(provider.auth.getLoginStatus(), WHO_WAIT_MS);
		} catch (error) {
			if (reads.generation !== generation) return "unknown";
			if (!isAuthRequired(error)) {
				reads.whoUnknownAt = deps.now();
				reads.whoUnknownTimes += 1;
				markFailed(provider.id, error);
				console.warn(`[Account] ${said}: who is signed in could not be asked, the account stays as it is shown: ${messageOf(error)}`);
				return "unknown";
			}
			user = null;
		}
		if (reads.generation !== generation) return "unknown";
		reads.whoUnknownAt = null;
		reads.whoUnknownTimes = 0;
		if (user) return user;
		await drop(provider.id, reads, had ? "auth-required" : void 0, () => provider.auth?.signInRanOut?.());
		console.log(`[Account] ${said}: ${had ? "the sign-in is no longer valid, the account left" : "nobody is signed in"}`);
		return had ? "ran out" : "nobody";
	};
	const failed = async (provider, reads, generation, said, error) => {
		if (reads.generation !== generation) return "unknown";
		if (isAuthRequired(error)) {
			const who = await askWho(provider, reads, generation, said);
			if (typeof who === "string") return who;
		}
		markFailed(provider.id, error);
		console.warn(`[Account] ${said}: the account could not be read, it stays as it is shown: ${messageOf(error)}`);
		return "not read";
	};
	const readWhole = async (provider, reason, reads, whole, likedEnded) => {
		const providerId = provider.id;
		const said = `${providerId}: ${reason}`;
		const availability = provider.getAvailability?.() ?? { configured: true };
		if (!availability.configured || !provider.auth) {
			store().clearAccount(providerId, availability.reason);
			return "nobody";
		}
		const generation = reads.generation;
		const current = () => reads.generation === generation;
		const showsKept = provider.auth.showsKeptAccountAtStart === true;
		if (reason === "start") {
			if (showsKept) {
				const kept = await keptAccount(provider);
				if (!current()) return "unknown";
				if (kept) store().updateAccount(providerId, {
					status: "authenticated",
					user: kept.user,
					collections: kept.collections,
					likedSongIds: kept.likedSongIds,
					hydration: "ready",
					freshness: "stale",
					lastUpdatedAt: kept.savedAt
				});
			} else store().clearAccount(providerId);
		}
		store().updateAccount(providerId, {
			...!shownUser(providerId) ? {
				status: "unknown",
				hydration: "loading"
			} : {},
			freshness: "refreshing",
			error: void 0
		});
		const who = await askWho(provider, reads, generation, said);
		if (typeof who === "string") return who;
		const user = who;
		try {
			const shown = shownUser(providerId);
			if (shown && String(shown.id) === String(user.id)) store().updateAccount(providerId, {
				status: "authenticated",
				user,
				hydration: "ready",
				error: void 0
			});
			else {
				if (shown) {
					store().clearAccount(providerId);
					deps.forgetLikePresses(providerId);
				}
				const kept = await keptAccount(provider);
				if (!current()) return "unknown";
				const matching = kept && String(kept.user.id) === String(user.id) ? kept : null;
				store().updateAccount(providerId, {
					status: "authenticated",
					user,
					collections: matching?.collections ?? [],
					likedSongIds: matching?.likedSongIds ?? [],
					hydration: "ready",
					freshness: "refreshing",
					lastUpdatedAt: matching?.savedAt,
					error: void 0
				});
			}
			reads.playlistsBeganAt = deps.now();
			const collections = await playlistsOf(provider, user.id, current);
			if (!current()) return "unknown";
			if (provider.library?.getCloudCollection) {
				let cloud = store().accounts[providerId]?.collections.find((collection) => collection.type === "cloud") ?? null;
				try {
					cloud = await provider.library.getCloudCollection(user);
				} catch (error) {
					console.warn(`[Account] ${said}: the cloud entry could not be read, the one held stays: ${messageOf(error)}`);
				}
				if (!current()) return "unknown";
				if (cloud) collections.push(cloud);
			}
			if (provider.library?.getListeningRankCollections) {
				let ranks = store().accounts[providerId]?.collections.filter((collection) => collection.type === "listening_rank") ?? [];
				try {
					ranks = await provider.library.getListeningRankCollections(user);
				} catch (error) {
					console.warn(`[Account] ${said}: the listening ranking could not be read, the entries held stay: ${messageOf(error)}`, error);
				}
				if (!current()) return "unknown";
				collections.push(...ranks);
			}
			store().updateAccount(providerId, {
				status: "authenticated",
				user,
				collections,
				hydration: "ready",
				error: void 0
			});
			let likedSaid = "its liked songs are not read on this platform";
			if (provider.library?.getLikedSongIds) {
				whole.likedBegun = true;
				try {
					const likedRead = deps.beginLikedRead(providerId, user.id);
					const answer = await provider.library.getLikedSongIds(user.id);
					if (!current()) return "unknown";
					likedEnded(deps.applyLikedRead(likedRead, answer).alike);
					likedSaid = `${answer.ids.length} liked songs read${answer.whole ? "" : ", not to the end"}`;
				} catch (error) {
					if (!current()) return "unknown";
					console.warn(`[Account] ${said}: the liked songs could not be read, the hearts stay as they were: ${messageOf(error)}`);
					likedSaid = "the liked songs were not read";
				}
			}
			const saved = await save(providerId, reads, generation, collections);
			if (!current() || !saved) return "unknown";
			store().updateAccount(providerId, {
				freshness: "fresh",
				lastUpdatedAt: saved.savedAt
			});
			console.log(`[Account] ${said}: read: ${collections.length} playlists, ${collections.filter((collection) => collection.isOwned).length} of them the account's own; ${likedSaid}`);
			return "read";
		} catch (error) {
			return failed(provider, reads, generation, said, error);
		}
	};
	const readPlaylists = async (providerId) => {
		const provider = getOnlineMusicProvider(providerId);
		const account = store().accounts[providerId];
		const userId = account?.user?.id;
		if (!provider || userId === void 0 || userId === null) return [];
		const reads = readsOf(providerId);
		const generation = reads.generation;
		const current = () => {
			const shown = shownUser(providerId);
			return reads.generation === generation && !!shown && String(shown.id) === String(userId);
		};
		store().updateAccount(providerId, {
			freshness: "refreshing",
			error: void 0
		});
		reads.playlistsAlone += 1;
		reads.playlistsBeganAt = deps.now();
		try {
			const playlists = (await playlistsOf(provider, userId, current)).filter((collection) => collection.type === "playlist");
			if (!current()) return playlists;
			const collections = [...(account.collections || []).filter((collection) => collection.type !== "playlist"), ...playlists];
			const saved = await save(providerId, reads, generation, collections);
			if (!current() || !saved) return playlists;
			store().updateAccount(providerId, {
				collections,
				freshness: "fresh",
				lastUpdatedAt: saved.savedAt
			});
			return playlists;
		} catch (error) {
			if (current()) store().updateAccount(providerId, {
				freshness: "error",
				error: error instanceof Error ? error.message : "provider_playlist_refresh_failed"
			});
			throw error;
		} finally {
			reads.playlistsAlone -= 1;
		}
	};
	const accountReads = {
		readPlaylists,
		read(providerId, reason) {
			const provider = getOnlineMusicProvider(providerId);
			if (!provider) return Promise.resolve("nobody");
			const reads = readsOf(providerId);
			if (reads.whole && reason !== "sign-in") return reads.whole.outcome;
			if (reason === "sign-in") reads.generation += 1;
			let likedEnded;
			let likedNotRead;
			const liked = new Promise((resolve, reject) => {
				likedEnded = resolve;
				likedNotRead = reject;
			});
			liked.catch(() => {});
			const whole = {
				outcome: Promise.resolve("unknown"),
				likedBegun: false,
				liked
			};
			reads.whole = whole;
			whole.outcome = readWhole(provider, reason, reads, whole, likedEnded).catch((error) => {
				console.warn(`[Account] ${providerId}: ${reason}: the read ended on a fault: ${messageOf(error)}`);
				return "unknown";
			}).finally(() => {
				likedNotRead(/* @__PURE__ */ new Error("the liked songs were not read"));
				if (reads.whole === whole) reads.whole = null;
			});
			return whole.outcome;
		},
		async readAtHome(providerId) {
			const provider = getOnlineMusicProvider(providerId);
			const reads = readsOf(providerId);
			if (provider?.auth && !shownUser(providerId) && reads.whoUnknownAt !== null) {
				const wait = Math.min(HOME_WAIT_MS * 2 ** Math.max(0, reads.whoUnknownTimes - 1), WHO_RETRY_MAX_MS);
				if (!reads.whole && deps.now() - reads.whoUnknownAt <= wait) return "not asked";
				return accountReads.read(providerId, "sync");
			}
			if (!provider?.auth || !shownUser(providerId) || reads.whole || reads.playlistsAlone > 0) return "not asked";
			if (reads.playlistsBeganAt !== null && deps.now() - reads.playlistsBeganAt <= 5e3) return "not asked";
			const generation = reads.generation;
			try {
				await readPlaylists(providerId);
				return "read";
			} catch (error) {
				reads.playlistsBeganAt = null;
				if (reads.generation !== generation) return "unknown";
				if (isAuthRequired(error)) {
					const who = await askWho(provider, reads, generation, `${providerId}: home`);
					if (typeof who === "string") return who;
				}
				console.warn(`[Account] ${providerId}: home: the playlists could not be read, they stay as they are shown: ${messageOf(error)}`);
				return "not read";
			}
		},
		async signOut(providerId) {
			await drop(providerId, readsOf(providerId), void 0, () => getOnlineMusicProvider(providerId)?.auth?.logout());
			console.log(`[Account] ${providerId}: signed out`);
		},
		likedOfReadUnderWay(providerId) {
			const whole = platforms.get(providerId)?.whole;
			if (!whole) return null;
			const begunBefore = whole.likedBegun;
			return whole.liked.then((alike) => alike && !begunBefore);
		}
	};
	return accountReads;
};
//#endregion
//#region src/services/onlineMusic/rawResponse.ts
var CREDENTIAL_FIELD = /cookie|token|passw(?:or)?d|secret|csrf|credential/i;
var MAX_DEPTH = 64;
var strip = (value, depth, isCredential) => {
	if (value === null || typeof value === "string" || typeof value === "boolean") return value;
	if (typeof value === "number") return Number.isFinite(value) ? value : null;
	if (typeof value !== "object" || depth >= MAX_DEPTH) return void 0;
	if (Array.isArray(value)) return value.map((item) => strip(item, depth + 1, isCredential) ?? null);
	const result = {};
	for (const [key, field] of Object.entries(value)) {
		if (isCredential(key)) continue;
		const kept = strip(field, depth + 1, isCredential);
		if (kept !== void 0) result[key] = kept;
	}
	return result;
};
/**
* A copy of a raw answer as plain JSON without its credential fields: the shared names in the header,
* and `platformFields` (compared without case). Values JSON has no place for (functions, undefined) are
* left out, as JSON.stringify would.
*/
var withoutCredentials = (answer, platformFields = []) => {
	const own = new Set(platformFields.map((name) => name.toLowerCase()));
	return strip(answer, 0, (name) => CREDENTIAL_FIELD.test(name) || own.has(name.toLowerCase())) ?? null;
};
//#endregion
//#region src/services/onlineMusic/catalogRefs.ts
var isMatchingRef = (ref, providerId, kind) => Boolean(ref && ref.providerId === providerId && ref.kind === kind && ref.id !== "");
var canResolveSongCatalogRef = (song, kind, requested) => {
	if (!requested) return false;
	const sourceRef = song.sourceRef;
	if (sourceRef?.kind !== "online") return false;
	if (isMatchingRef(requested.catalogRef, sourceRef.providerId, kind)) return true;
	const catalog = getOnlineMusicProvider(sourceRef.providerId)?.catalog;
	if (catalog?.canResolveSongCatalogRefs) return catalog.canResolveSongCatalogRefs(song);
	if (catalog?.resolveSongCatalogRefs) return true;
	return requested.id !== "";
};
var findResolvedTarget = (song, kind, requested, originalArtistIndex) => {
	if (kind === "album") return song.album;
	const requestedName = requested.name.trim().toLocaleLowerCase();
	return song.artists.find((artist) => requestedName && artist.name.trim().toLocaleLowerCase() === requestedName) ?? song.artists.find((artist) => artist.id === requested.id) ?? (originalArtistIndex >= 0 ? song.artists[originalArtistIndex] : void 0);
};
var originalArtistIndexOf = (song, kind, requested) => kind === "artist" ? song.artists.findIndex((artist) => artist === requested || artist.id === requested.id || artist.name === requested.name) : -1;
var catalogRefOf = (song, resolvedSong, kind, requested, originalArtistIndex) => {
	const sourceRef = song.sourceRef;
	if (sourceRef?.kind !== "online") return null;
	if (resolvedSong) {
		const resolvedTarget = findResolvedTarget(resolvedSong, kind, requested, originalArtistIndex);
		return isMatchingRef(resolvedTarget?.catalogRef, sourceRef.providerId, kind) ? {
			ref: resolvedTarget.catalogRef,
			target: resolvedTarget
		} : null;
	}
	if (isMatchingRef(requested.catalogRef, sourceRef.providerId, kind)) return {
		ref: requested.catalogRef,
		target: requested
	};
	if (requested.id === "") return null;
	return {
		ref: {
			providerId: sourceRef.providerId,
			kind,
			id: requested.id
		},
		target: requested
	};
};
var resolveSongCatalogRefSet = async (song, kinds) => {
	const none = {
		album: null,
		artists: []
	};
	const sourceRef = song.sourceRef;
	if (sourceRef?.kind !== "online") return none;
	const album = kinds.album && canResolveSongCatalogRef(song, "album", song.album) ? song.album : null;
	const artists = kinds.artists ? (song.artists ?? []).filter((artist) => canResolveSongCatalogRef(song, "artist", artist)) : [];
	if (!album && artists.length === 0) return none;
	const resolver = getOnlineMusicProvider(sourceRef.providerId)?.catalog?.resolveSongCatalogRefs;
	const artistIndexes = artists.map((artist) => originalArtistIndexOf(song, "artist", artist));
	const resolvedSong = resolver ? await resolver(song) : null;
	const named = (found, requested) => found ? {
		providerId: found.ref.providerId,
		kind: found.ref.kind,
		id: found.ref.id,
		name: found.target.name.trim() || requested.name.trim()
	} : null;
	const artistRefs = [];
	const seen = /* @__PURE__ */ new Set();
	artists.forEach((artist, index) => {
		const ref = named(catalogRefOf(song, resolvedSong, "artist", artist, artistIndexes[index]), artist);
		if (!ref || seen.has(String(ref.id))) return;
		seen.add(String(ref.id));
		artistRefs.push(ref);
	});
	if (kinds.artists && artists.length > 0 && resolvedSong) for (const artist of resolvedSong.artists) {
		const ref = artist.catalogRef;
		if (!isMatchingRef(ref, sourceRef.providerId, "artist") || !artist.name.trim() || seen.has(String(ref.id))) continue;
		seen.add(String(ref.id));
		artistRefs.push({
			...ref,
			name: artist.name.trim()
		});
	}
	return {
		album: album ? named(catalogRefOf(song, resolvedSong, "album", album, -1), album) : null,
		artists: artistRefs
	};
};
/**
* 歌手「全部歌曲」最多读多少首（与歌手页专辑分页的 offset 上限同一个数）：古典作曲家、「群星」这类歌手动辄几万首，
* 一路补到底要几百个串行请求、整份列表还要装进内存。到这里就当读完了，总数也按它截。
*/
var ARTIST_SONGS_CAP = 1e4;
/**
* 读 [offset, offset + limit) 这一段：每次向 read 要 ALIGNED_PAGE_SIZE 条，读够这一段、平台说没有了、或者读到空页时停。
* - 平台说还有时游标按整页前进（不照它少给的条数走）：按页码翻页的平台少给了一页，照条数走会落回同一页、把它重读一遍；
*   按整页走不会重复，代价是单页上限比页大小还小的平台会跳过每页的零头。平台说没有了时停在它给的最后一条之后。
* - 回给调用方的 hasMore 取最后一页的；total 取最后一页给的，但比已经读到的位置还小、平台又说还有时不可信（有的平台
*   不给总数时拿本页条数充数），这时不回 total。
* - 不截断最后一页：limit 不是页大小的倍数时可能多回不到一页的条目，换来下一次读取的 offset 仍然对齐。
* - limit 不超过一页时原样读一次，与不拆页时一样。
*/
var readAlignedPages = async (read, page, pageSize = 50) => {
	const start = Math.max(0, Math.floor(page.offset));
	const limit = Math.max(1, Math.floor(page.limit));
	if (limit <= pageSize) return read(limit, start);
	const end = start + limit;
	const items = [];
	let cursor = start;
	let hasMore = true;
	let total;
	while (hasMore && cursor < end) {
		const chunk = await read(pageSize, cursor);
		items.push(...chunk.items);
		if (chunk.total !== void 0) total = chunk.total;
		hasMore = chunk.hasMore;
		if (chunk.items.length === 0) break;
		cursor = hasMore ? cursor + pageSize : cursor + chunk.items.length;
	}
	if (total !== void 0 && hasMore && total <= cursor) total = void 0;
	return {
		items,
		...total !== void 0 ? { total } : {},
		hasMore,
		nextOffset: cursor
	};
};
//#endregion
//#region src/services/onlineMusic/omni.ts
var AUDIO_QUALITY_LEVELS = [
	"standard",
	"high",
	"ultra",
	"lossless",
	"hires"
];
var UNLISTED_AUDIO_QUALITY_LEVELS = [
	"standard",
	"high",
	"lossless",
	"hires"
];
var audioQualityLevelsOf = (providerId) => {
	const listed = getOnlineMusicProvider(providerId)?.playback?.audioQualityLevels;
	return listed?.length ? AUDIO_QUALITY_LEVELS.filter((level) => listed.includes(level)) : UNLISTED_AUDIO_QUALITY_LEVELS;
};
var audioQualityFor = (providerId, preference) => {
	const levels = audioQualityLevelsOf(providerId);
	const rank = AUDIO_QUALITY_LEVELS.indexOf(preference);
	return [...levels].reverse().find((level) => AUDIO_QUALITY_LEVELS.indexOf(level) <= rank) ?? levels[0];
};
var AUDIO_SOURCE_LEVEL_LIMIT = 200;
var audioSourceLevels = /* @__PURE__ */ new Map();
var audioSourceMetadataVersion = 0;
var audioSourceLevelKey = (url) => {
	const playbackUrl = toSafePlaybackUrl(url) ?? url;
	try {
		return new URL(playbackUrl).href;
	} catch {
		return playbackUrl;
	}
};
var noteAudioSourceLevel = (url, handedOut) => {
	const key = audioSourceLevelKey(url);
	audioSourceLevels.delete(key);
	audioSourceLevels.set(key, handedOut);
	if (audioSourceLevels.size > AUDIO_SOURCE_LEVEL_LIMIT) {
		const oldestKey = audioSourceLevels.keys().next().value;
		if (oldestKey !== void 0) audioSourceLevels.delete(oldestKey);
	}
	audioSourceMetadataVersion++;
};
var isSourceShown = (providerId) => getSourceState(providerId) === "enabled";
/** The registered sources the interface shows: the enabled ones, in the order they registered. */
var listShownProviders = () => listOnlineMusicProviders().filter((provider) => isSourceShown(provider.id));
/** The registered sources that may be asked to match: the shown ones and the ones used only for matching. */
var listMatchingProviders = () => listOnlineMusicProviders().filter((provider) => getSourceState(provider.id) !== "disabled");
/** Calls `listener` whenever the lists above may have changed: a source registered or removed, a state switched. */
var subscribeProviderLists = (listener) => {
	const offRegistry = subscribeOnlineMusicProviderRegistry(listener);
	const offStates = subscribeSourceStates(listener);
	return () => {
		offRegistry();
		offStates();
	};
};
var settleActiveProvider = () => {
	const shownIds = listShownProviders().map((provider) => provider.id);
	const { chosenProviderId, activeProviderId: current } = useOnlineProviderAccountStore.getState();
	const next = resolveEffectiveProviderId(chosenProviderId, shownIds, current);
	const settled = shownIds.includes(next) || !getOnlineMusicProvider(next) ? next : "";
	if (settled !== current) useOnlineProviderAccountStore.setState({ activeProviderId: settled });
};
settleActiveProvider();
subscribeProviderLists(settleActiveProvider);
useOnlineProviderAccountStore.subscribe((state, previous) => {
	if (state.chosenProviderId !== previous.chosenProviderId) settleActiveProvider();
});
var activeProviderId = () => useOnlineProviderAccountStore.getState().activeProviderId;
/** How a source used only for matching is summed up: nobody signed in, nothing being read. */
var SIGNED_OUT = Object.freeze({
	status: "anonymous",
	user: null,
	collections: [],
	likedSongIds: [],
	wantedLikes: {},
	hydration: "ready",
	freshness: "fresh"
});
/** One source's summary: what it is, and its account as held. */
var summaryOf = (provider, account) => ({
	providerId: provider.id,
	displayName: provider.displayName,
	shortName: provider.shortName || provider.displayName,
	shortNameKey: provider.shortNameKey,
	availability: provider.getAvailability?.() ?? { configured: true },
	requiresAccount: provider.capabilities.auth,
	status: account?.status || "unknown",
	user: account?.user || null,
	collections: account?.collections || [],
	error: account?.error,
	hydration: account?.hydration || "loading",
	freshness: account?.freshness || "stale",
	lastUpdatedAt: account?.lastUpdatedAt
});
/** What a platform that is not there supports: nothing (no platform at all is an empty state, not an error). */
var NO_CAPABILITIES = Object.freeze({
	search: false,
	playback: false,
	lyrics: false,
	auth: false,
	userLibrary: false,
	playlists: false,
	albums: false,
	artists: false,
	recommendations: false,
	mutations: false,
	wordByWordLyrics: false
});
/** A provider has recommendation preferences when it declares the capability and can both read and save them. */
var hasRecommendationPreferences = (provider) => providerSupports(provider, "recommendationPreferences") && typeof provider?.recommendations?.getRecommendationPreferences === "function" && typeof provider.recommendations.saveRecommendationPreferences === "function";
var unsupportedPreferences = (provider) => new OnlineProviderError("unsupported", `Recommendation preferences are not supported by ${provider.id}`, provider.id);
/** Told which provider's account preferences were written, confirmed or not: what it recommends may differ now. */
var preferenceSaveListeners = /* @__PURE__ */ new Set();
var tellPreferencesSaved = (providerId) => {
	for (const listener of preferenceSaveListeners) try {
		listener(providerId);
	} catch (error) {
		console.warn("[Omni] recommendation preference save listener failed", error);
	}
};
var providerForSong = (song) => {
	const provider = getOnlineMusicProviderForSong(song);
	if (!provider) throw new OnlineProviderError("unsupported", "Song is not owned by an online provider");
	return provider;
};
var playbackProviderForSong = (song) => {
	const provider = providerForSong(song);
	if (!isSourceShown(provider.id)) throw new OnlineProviderError("unavailable", `The source ${provider.id} is not enabled; its songs do not play`, provider.id);
	return provider;
};
var likeSourceOf = (song) => {
	const source = getPlaybackSourceRef(song);
	if (source.kind !== "online") return source;
	const mediaId = getOnlineMusicProvider(source.providerId)?.library?.getSongLikeId?.(song) ?? source.mediaId;
	return {
		...source,
		mediaId
	};
};
var providerForCollection = (collection) => requireOnlineMusicProvider(collection.providerId);
var unsupported$1 = (providerId, capability) => {
	throw new OnlineProviderError("unsupported", `${capability} is not supported by ${providerId}`, providerId);
};
var runLoginStep = async (auth, step, run) => {
	try {
		return await run();
	} catch (error) {
		try {
			noteLoginFailure(error, auth.describeLoginFailure?.(step, error));
		} catch (describeError) {
			console.warn("[Omni] describeLoginFailure threw; the sign-in error goes on without a note", { step }, describeError);
		}
		throw error;
	}
};
var runRequest = async (provider, operation, run) => {
	try {
		return await run();
	} catch (error) {
		try {
			noteOnlineFailure(error, provider.describeFailure?.(operation, error));
		} catch (describeError) {
			console.warn("[Omni] describeFailure threw; the error goes on without a note", { operation }, describeError);
		}
		throw error;
	}
};
var emptyPage = (offset) => ({
	items: [],
	hasMore: false,
	nextOffset: offset
});
var isReadOnlyListType = (type) => type === "listening_rank" || type === "artist_songs";
var searchWith = (search, query, page, context) => context ? search.searchSongs(query, page.limit, page.offset, context) : search.searchSongs(query, page.limit, page.offset);
var runDirectly = (work) => work();
var runThrough = async (run, work) => {
	const own = {
		failed: false,
		error: void 0
	};
	try {
		return {
			kind: "answered",
			value: await run(async () => {
				try {
					return await work();
				} catch (error) {
					own.failed = true;
					own.error = error;
					throw error;
				}
			})
		};
	} catch (error) {
		return own.failed ? {
			kind: "failed",
			error: own.error
		} : {
			kind: "refused",
			error
		};
	}
};
var songDetailOf = (song) => song ? {
	status: "found",
	song
} : { status: "missing" };
var persistProviderLikedSongIds = async (providerId) => {
	const account = useOnlineProviderAccountStore.getState().accounts[providerId];
	if (!account?.user) return;
	try {
		await saveProviderAccountSnapshot(providerId, {
			user: account.user,
			collections: account.collections || [],
			likedSongIds: account.likedSongIds || []
		});
	} catch (error) {
		console.warn("[Omni] Failed to persist liked songs after a like mutation", { providerId }, error);
	}
};
var likePressesByProvider = /* @__PURE__ */ new Map();
var likePressesOf = (providerId) => {
	let presses = likePressesByProvider.get(providerId);
	if (!presses) {
		presses = createLikePresses({
			name: providerId,
			onChange: (wantedLikes) => useOnlineProviderAccountStore.getState().updateAccount(providerId, { wantedLikes })
		});
		likePressesByProvider.set(providerId, presses);
	}
	return presses;
};
var sendSongLike = async (provider, song, source, liked, signal) => {
	if (!provider.mutations?.likeSong) return unsupported$1(provider.id, "likes");
	const songKey = String(source.mediaId);
	const sentAs = useOnlineProviderAccountStore.getState().accounts[source.providerId]?.user?.id;
	const isSameAccount = () => sentAs === void 0 || sentAs === null || String(useOnlineProviderAccountStore.getState().accounts[source.providerId]?.user?.id) === String(sentAs);
	await provider.mutations.likeSong(song, liked);
	if (signal.aborted) {
		console.log(`[Like] ${source.providerId}:${songKey} answered after the request was given up; nothing is written`);
		return;
	}
	if (!isSameAccount()) {
		console.log(`[Like] ${source.providerId}:${songKey} answered after its account left; nothing is written`);
		return;
	}
	const likedSongIds = (useOnlineProviderAccountStore.getState().accounts[source.providerId]?.likedSongIds || []).filter((id) => String(id) !== songKey);
	useOnlineProviderAccountStore.getState().updateAccount(source.providerId, { likedSongIds: liked ? [...likedSongIds, source.mediaId] : likedSongIds });
	await persistProviderLikedSongIds(source.providerId);
};
var likedReadsBegun = /* @__PURE__ */ new Map();
var likedReadsApplied = /* @__PURE__ */ new Map();
var beginLikedRead = (providerId, userId) => {
	const order = (likedReadsBegun.get(providerId) ?? 0) + 1;
	likedReadsBegun.set(providerId, order);
	return {
		providerId,
		userId,
		beganAt: Date.now(),
		order
	};
};
var applyLikedRead = (read, answer, notLiked) => {
	const account = useOnlineProviderAccountStore.getState().accounts[read.providerId];
	const held = account?.likedSongIds || [];
	const what = notLiked ? `hearts of ${answer.ids.length + notLiked.length} songs in play checked (${answer.ids.length} liked)` : `liked songs read (${answer.whole ? "whole" : "not whole"}, ${answer.ids.length} ids)`;
	const kept = keptAfterRead({
		read,
		answer,
		notKept: notLiked,
		held,
		signedInUserId: account?.user?.id,
		newestApplied: likedReadsApplied.get(read.providerId) ?? 0,
		touchedSince: likePressesOf(read.providerId).touchedSince
	});
	if ("refused" in kept) {
		console.log(`[Like] ${read.providerId}: ${what} not applied: ${kept.refused}; the liked songs stay as they were`);
		return {
			applied: false,
			changed: false,
			alike: false
		};
	}
	if (answer.whole) likedReadsApplied.set(read.providerId, read.order);
	console.log(`[Like] ${read.providerId}: ${what} applied: ${kept.added} added, ${kept.removed} removed, ${kept.pressed.size} kept because pressed`);
	const changed = kept.added > 0 || kept.removed > 0;
	const alike = kept.pressed.size === 0;
	if (changed) useOnlineProviderAccountStore.getState().updateAccount(read.providerId, { likedSongIds: kept.ids });
	return {
		applied: true,
		changed,
		alike
	};
};
var likedChecks = createLikedChecks({
	signedIn: (providerId) => useOnlineProviderAccountStore.getState().accounts[providerId]?.user?.id ?? null,
	asker: (providerId) => {
		const library = getOnlineMusicProvider(providerId)?.library;
		return library?.areSongsLiked ? (ids) => library.areSongsLiked(ids) : null;
	},
	beginLikedRead,
	applyLikedCheck: (read, liked, notLiked) => {
		if (applyLikedRead(read, {
			ids: liked,
			whole: false
		}, notLiked).changed) persistProviderLikedSongIds(read.providerId);
	}
});
var applyLikedIdsRead = (read, answer) => {
	const ended = applyLikedRead(read, answer);
	if (ended.applied) likedChecks.likedRead(read.providerId, read.userId, answer.whole);
	return ended;
};
var readLikedSongIds = async (providerId, userId, countedEmpty = false) => {
	const { changed, alike } = applyLikedIdsRead({
		...beginLikedRead(providerId, userId),
		countedEmpty
	}, await omni.getProviderLikedSongIds(providerId, userId));
	if (changed) await persistProviderLikedSongIds(providerId);
	return alike;
};
var accountReads = createAccountReads({
	beginLikedRead,
	applyLikedRead: applyLikedIdsRead,
	forgetLikePresses: (providerId) => likePressesByProvider.get(providerId)?.forget(),
	now: () => performance.now()
});
var accountMoments = createAccountMoments({
	account: (providerId) => {
		const account = useOnlineProviderAccountStore.getState().accounts[providerId];
		const userId = account?.user?.id;
		if (!account || userId === void 0 || userId === null) return null;
		return {
			userId,
			likedHeld: (account.likedSongIds || []).length
		};
	},
	likedCount: (providerId, userId) => getOnlineMusicProvider(providerId)?.library?.getLikedSongCount?.(userId),
	readLikedWhole: (providerId, userId, countedEmpty) => accountReads.likedOfReadUnderWay(providerId) ?? readLikedSongIds(providerId, userId, countedEmpty),
	now: () => performance.now()
});
var activeRequestGeneration = 0;
var withActiveProvider = async (run) => {
	const providerId = activeProviderId();
	const generation = activeRequestGeneration;
	const result = await run(requireOnlineMusicProvider(providerId));
	if (generation !== activeRequestGeneration || providerId !== activeProviderId()) throw new DOMException("Active online provider changed", "AbortError");
	return result;
};
var omni = {
	invalidateActiveRequests() {
		activeRequestGeneration += 1;
	},
	getActiveRequestGeneration() {
		return activeRequestGeneration;
	},
	subscribeProviders(listener) {
		return subscribeProviderLists(listener);
	},
	getProviderRegistryVersion() {
		return getOnlineMusicProviderRegistryVersion() + getSourceStatesVersion();
	},
	getProviderSummaries() {
		const accounts = useOnlineProviderAccountStore.getState().accounts;
		return listShownProviders().map((provider) => summaryOf(provider, accounts[provider.id]));
	},
	getMatchingProviderSummaries() {
		const accounts = useOnlineProviderAccountStore.getState().accounts;
		return listMatchingProviders().map((provider) => summaryOf(provider, isSourceShown(provider.id) ? accounts[provider.id] : SIGNED_OUT));
	},
	getSourcesNotShown() {
		const ids = new Set(listOnlineMusicProviders().map((provider) => provider.id).filter((id) => !isSourceShown(id)));
		Object.entries(getSourceStates()).forEach(([id, state]) => {
			if (state !== "enabled") ids.add(id);
		});
		return [...ids];
	},
	isProviderShown(providerId) {
		return Boolean(getOnlineMusicProvider(providerId)) && isSourceShown(providerId);
	},
	isSourceSwitchedOn(providerId) {
		return isSourceShown(providerId);
	},
	getActiveProviderSummary() {
		const providerId = activeProviderId();
		return this.getProviderSummaries().find((provider) => provider.providerId === providerId);
	},
	isSongLiked(song) {
		const source = likeSourceOf(song);
		if (source.kind !== "online" || !isSourceShown(source.providerId)) return false;
		const account = useOnlineProviderAccountStore.getState().accounts[source.providerId];
		const songKey = String(source.mediaId);
		const wanted = account?.wantedLikes?.[songKey];
		if (wanted !== void 0) return wanted;
		for (const id of account?.likedSongIds || []) if (String(id) === songKey) return true;
		return false;
	},
	async toggleSongLike(song) {
		const nextLiked = !this.isSongLiked(song);
		await this.likeSong(song, nextLiked);
		return nextLiked;
	},
	getActiveCapabilities() {
		return getOnlineMusicProvider(activeProviderId())?.capabilities ?? NO_CAPABILITIES;
	},
	getProviderCapabilities(providerId) {
		return requireOnlineMusicProvider(providerId).capabilities;
	},
	supportsDailySongs(providerId) {
		return typeof requireOnlineMusicProvider(providerId).recommendations?.getDailySongs === "function";
	},
	getProviderNaming(providerId) {
		const provider = getOnlineMusicProvider(providerId);
		return provider ? {
			displayName: provider.displayName,
			shortName: provider.shortName ?? "",
			shortNameKey: provider.shortNameKey
		} : null;
	},
	sortSourceIds(ids) {
		return sortOnlineMusicSourceIds(ids);
	},
	getProviderLabel(providerId) {
		const provider = getOnlineMusicProvider(providerId);
		return provider?.shortName || provider?.displayName || providerId;
	},
	async searchSongs(query, page, context) {
		return withActiveProvider(async (provider) => {
			if (!providerSupports(provider, "search") || !provider.search) return emptyPage(page.offset);
			return searchWith(provider.search, query, page, context);
		});
	},
	async searchProviderSongs(providerId, query, page, context) {
		const provider = requireOnlineMusicProvider(providerId);
		if (!providerSupports(provider, "search") || !provider.search) return emptyPage(page.offset);
		return searchWith(provider.search, query, page, context);
	},
	getProviderSearchKinds(providerId) {
		const provider = getOnlineMusicProvider(providerId);
		if (!provider || !providerSupports(provider, "search") || !provider.search) return [];
		const search = provider.search;
		return [
			"song",
			...search.searchAlbums && providerSupports(provider, "albums") ? ["album"] : [],
			...search.searchPlaylists && providerSupports(provider, "playlists") ? ["playlist"] : []
		];
	},
	async searchProviderCollections(providerId, kind, query, page) {
		if (!omni.getProviderSearchKinds(providerId).includes(kind)) return emptyPage(page.offset);
		const search = requireOnlineMusicProvider(providerId).search;
		const found = kind === "album" ? await search.searchAlbums(query, page.limit, page.offset) : await search.searchPlaylists(query, page.limit, page.offset);
		return {
			...found,
			items: found.items.filter((collection) => collection.providerId === providerId)
		};
	},
	getProviderMark(providerId) {
		return getOnlineMusicProvider(providerId)?.mark ?? null;
	},
	getLoginTexts(providerId) {
		return getOnlineMusicProvider(providerId)?.auth?.getLoginTexts?.() ?? null;
	},
	watchProviders(tell) {
		const watched = /* @__PURE__ */ new Map();
		const settle = () => {
			const present = new Set(listOnlineMusicProviders());
			watched.forEach((stop, provider) => {
				if (present.has(provider)) return;
				watched.delete(provider);
				stop();
			});
			present.forEach((provider) => {
				if (provider.watch && !watched.has(provider)) watched.set(provider, provider.watch(tell));
			});
		};
		settle();
		const off = subscribeOnlineMusicProviderRegistry(settle);
		return () => {
			off();
			watched.forEach((stop) => stop());
			watched.clear();
		};
	},
	getLoginLocalService(providerId) {
		return getOnlineMusicProvider(providerId)?.auth?.localService ?? null;
	},
	getLoginMethods(providerId) {
		return requireOnlineMusicProvider(providerId).auth?.getLoginMethods?.() ?? [];
	},
	async resolveLoginMethods(providerId) {
		const auth = requireOnlineMusicProvider(providerId).auth;
		if (!auth) return [];
		return auth.resolveLoginMethods?.() ?? auth.getLoginMethods?.() ?? [];
	},
	getLoginForm(providerId) {
		return getOnlineMusicProvider(providerId)?.auth?.getLoginForm?.() ?? null;
	},
	async submitLoginForm(providerId, values) {
		const auth = requireOnlineMusicProvider(providerId).auth;
		if (!auth?.submitLoginForm) return unsupported$1(providerId, "form-login");
		return runLoginStep(auth, "form", () => auth.submitLoginForm(values));
	},
	async startLogin(providerId, methodId) {
		const auth = requireOnlineMusicProvider(providerId).auth;
		if (!auth?.startLogin || !auth.createQr && !auth.openLoginPage) return unsupported$1(providerId, "qr-login");
		return runLoginStep(auth, "start", async () => {
			const key = await auth.startLogin(methodId);
			return {
				key,
				imageUrl: auth.createQr ? await auth.createQr(key) : ""
			};
		});
	},
	confirmsLoginInBrowser(providerId) {
		const auth = requireOnlineMusicProvider(providerId).auth;
		return Boolean(auth?.openLoginPage && !auth.createQr);
	},
	opensLoginPageItself(providerId, key) {
		return requireOnlineMusicProvider(providerId).auth?.opensLoginPageItself?.(key) === true;
	},
	async openLoginPage(providerId, key) {
		const auth = requireOnlineMusicProvider(providerId).auth;
		if (!auth?.openLoginPage) return unsupported$1(providerId, "qr-login-page");
		await runLoginStep(auth, "open", () => auth.openLoginPage(key));
	},
	async checkLogin(providerId, key) {
		const auth = requireOnlineMusicProvider(providerId).auth;
		if (!auth?.checkLogin) return unsupported$1(providerId, "qr-login");
		return runLoginStep(auth, "check", () => auth.checkLogin(key));
	},
	async cancelLogin(providerId, key) {
		await requireOnlineMusicProvider(providerId).auth?.cancelLogin?.(key);
	},
	async getLoginDiagnostics(providerId) {
		try {
			return await requireOnlineMusicProvider(providerId).auth?.getLoginDiagnostics?.() ?? [];
		} catch (error) {
			return [diagnosticLine`provider diagnostics unavailable: ${errorMessage(error)}`];
		}
	},
	canRunLoginSelfCheck(providerId) {
		return Boolean(requireOnlineMusicProvider(providerId).auth?.canRunLoginSelfCheck?.());
	},
	async runLoginSelfCheck(providerId) {
		return await requireOnlineMusicProvider(providerId).auth?.runLoginSelfCheck?.() ?? null;
	},
	checksAfterLogin(providerId) {
		return Boolean(getOnlineMusicProvider(providerId)?.auth?.checkAfterLogin);
	},
	async checkAfterLogin(providerId, methodId) {
		return await requireOnlineMusicProvider(providerId).auth?.checkAfterLogin?.(methodId) ?? null;
	},
	hasSetup(providerId) {
		return Boolean(getOnlineMusicProvider(providerId)?.auth?.getSetup);
	},
	async getSetup(providerId) {
		return await requireOnlineMusicProvider(providerId).auth?.getSetup?.() ?? null;
	},
	async runSetupAction(providerId, stepId, actionId, value) {
		const auth = requireOnlineMusicProvider(providerId).auth;
		if (!auth?.runSetupAction) return unsupported$1(providerId, "setup");
		return auth.runSetupAction(stepId, actionId, value);
	},
	getLoginTtlMs(providerId) {
		const ttlMs = requireOnlineMusicProvider(providerId).auth?.getLoginTtlMs?.();
		return typeof ttlMs === "number" && ttlMs > 0 ? ttlMs : null;
	},
	async getUserPlaylists(userId, page) {
		return withActiveProvider(async (provider) => provider.library?.getUserPlaylists?.(userId, page.limit, page.offset) ?? emptyPage(page.offset));
	},
	readAccount(providerId, reason) {
		if (!isSourceShown(providerId)) {
			console.info(`[Omni] the account of ${providerId} is not read (${reason}): the source is not enabled`);
			return Promise.resolve("not asked");
		}
		return accountReads.read(providerId, reason);
	},
	signOutAccount(providerId) {
		return accountReads.signOut(providerId);
	},
	refreshProviderPlaylists(providerId) {
		return accountReads.readPlaylists(providerId);
	},
	getPlaylistsForSong(song) {
		const source = getPlaybackSourceRef(song);
		if (source.kind !== "online" || !isSourceShown(source.providerId)) return [];
		const provider = getOnlineMusicProvider(source.providerId);
		if (!providerSupports(provider, "mutations") || !providerSupports(provider, "playlistTrackMutations") || !provider?.mutations?.updatePlaylistTracks) return [];
		return (useOnlineProviderAccountStore.getState().accounts[source.providerId]?.collections || []).filter((collection) => collection.type === "playlist" && (provider.mutations?.canAddToPlaylist?.(collection) ?? true));
	},
	canAddSongToPlaylist(song) {
		const source = getPlaybackSourceRef(song);
		if (source.kind !== "online" || !isSourceShown(source.providerId)) return false;
		const provider = getOnlineMusicProvider(source.providerId);
		return providerSupports(provider, "mutations") && providerSupports(provider, "playlistTrackMutations") && Boolean(provider?.mutations?.updatePlaylistTracks);
	},
	canCreatePlaylistForSong(song) {
		const source = getPlaybackSourceRef(song);
		return source.kind === "online" && this.canAddSongToPlaylist(song) && Boolean(getOnlineMusicProvider(source.providerId)?.mutations?.createPlaylist);
	},
	sourceHasLikes(providerId) {
		const provider = getOnlineMusicProvider(providerId);
		return providerSupports(provider, "mutations") && providerSupports(provider, "likes") && Boolean(provider?.mutations?.likeSong);
	},
	canLikeSong(song) {
		const source = getPlaybackSourceRef(song);
		if (source.kind !== "online" || !isSourceShown(source.providerId)) return false;
		return this.sourceHasLikes(source.providerId) && itemTraits(song).likable;
	},
	canEditCollectionTracks(collection) {
		const provider = getOnlineMusicProvider(collection.providerId);
		if (isReadOnlyListType(collection.type) || !providerSupports(provider, "mutations")) return false;
		if (collection.isLiked === true) return providerSupports(provider, "likes") && Boolean(provider?.mutations?.likeSong);
		return providerSupports(provider, "playlistTrackMutations") && Boolean(provider?.mutations?.updatePlaylistTracks) && (provider?.mutations?.canEditPlaylistTracks?.(collection) ?? true);
	},
	canDislikeSong(song) {
		const source = getPlaybackSourceRef(song);
		if (source.kind !== "online" || !isSourceShown(source.providerId)) return false;
		const provider = getOnlineMusicProvider(source.providerId);
		return providerSupports(provider, "recommendations") && Boolean(provider?.recommendations?.dislikeSong);
	},
	/** 每日推荐里「不喜欢并换一首」：集合所属 provider 有 dislikeSong 才能管理推荐（有日推不等于能不喜欢）。 */
	canDislikeCollectionSongs(collection) {
		const provider = getOnlineMusicProvider(collection.providerId);
		return providerSupports(provider, "recommendations") && Boolean(provider?.recommendations?.dislikeSong);
	},
	canSubscribeCollection(collection) {
		const provider = getOnlineMusicProvider(collection.providerId);
		if (isReadOnlyListType(collection.type) || !providerSupports(provider, "mutations") || !providerSupports(provider, "playlistSubscription") || provider?.mutations?.canSubscribe?.(collection) === false) return false;
		if (collection.type === "album") return Boolean(provider?.mutations?.subscribeAlbum);
		if (collection.isOwned === true || collection.isLiked === true) return false;
		return Boolean(provider?.mutations?.subscribePlaylist);
	},
	async getUserAlbums(userId, page) {
		return withActiveProvider(async (provider) => provider.library?.getUserAlbums?.(userId, page.limit, page.offset) ?? emptyPage(page.offset));
	},
	async getLikedSongIds(userId) {
		return withActiveProvider(async (provider) => provider.library?.getLikedSongIds?.(userId) ?? {
			ids: [],
			whole: false
		});
	},
	async getProviderLikedSongIds(providerId, userId) {
		return requireOnlineMusicProvider(providerId).library?.getLikedSongIds?.(userId) ?? {
			ids: [],
			whole: false
		};
	},
	async getCloudCollection(user) {
		return withActiveProvider(async (provider) => provider.library?.getCloudCollection?.(user) ?? null);
	},
	async getHomeFeed(limit = 35) {
		return withActiveProvider(async (provider) => {
			const recommendations = provider.recommendations;
			const [personalFm, dailySongs, recommendedCollections] = await Promise.allSettled([
				recommendations?.getPersonalFm?.() ?? [],
				recommendations?.getDailySongs?.() ?? [],
				recommendations?.getRecommendedCollections?.(limit) ?? []
			]);
			const settled = [
				personalFm,
				dailySongs,
				recommendedCollections
			];
			const failures = settled.filter((result) => result.status === "rejected");
			const aborted = failures.find((failure) => failure.reason?.name === "AbortError");
			if (aborted) throw aborted.reason;
			if (failures.length === settled.length) throw failures[0].reason;
			failures.forEach((failure) => console.warn("[Omni] Home feed section failed", {
				providerId: provider.id,
				...errorFields(failure.reason)
			}));
			const valueOf = (result) => result.status === "fulfilled" ? result.value : [];
			return {
				personalFm: valueOf(personalFm),
				dailySongs: valueOf(dailySongs),
				recommendedCollections: valueOf(recommendedCollections),
				...failures.length > 0 ? { partial: true } : {}
			};
		});
	},
	async getPersonalFmCatalog(providerId) {
		return await getOnlineMusicProvider(providerId)?.recommendations?.getPersonalFmCatalog?.() ?? EMPTY_PERSONAL_FM_CATALOG;
	},
	/** The mode choices of one of the provider's extra radios; null where the provider has no such radio. */
	async getPersonalFmStationCatalog(providerId, station) {
		return await requireOnlineMusicProvider(providerId).recommendations?.getPersonalFmCatalog?.(station) ?? null;
	},
	async getPersonalFm(options) {
		return withActiveProvider(async (provider) => provider.recommendations?.getPersonalFm?.(options) ?? []);
	},
	async getDailySongs(refresh) {
		return withActiveProvider(async (provider) => provider.recommendations?.getDailySongs?.(refresh) ?? []);
	},
	async getRecommendationHistory() {
		return withActiveProvider(async (provider) => provider.recommendations?.getHistoryEntries?.() ?? []);
	},
	async getRecommendationHistoryDates() {
		return withActiveProvider(async (provider) => provider.recommendations?.getHistoryDates?.() ?? []);
	},
	async getRecommendationHistorySongs(entry) {
		return withActiveProvider(async (provider) => provider.recommendations?.getHistorySongs?.(entry) ?? []);
	},
	async getDailyStyleGroups() {
		return withActiveProvider(async (provider) => provider.recommendations?.getDailyStyleGroups?.() ?? []);
	},
	async getDailyStyleSongs() {
		return withActiveProvider(async (provider) => provider.recommendations?.getDailyStyleSongs?.() ?? {
			songs: [],
			selection: null
		});
	},
	async setDailyStyle(selection) {
		return withActiveProvider(async (provider) => {
			const setStyle = provider.recommendations?.setDailyStyle;
			if (!setStyle) throw new OnlineProviderError("unsupported", `Daily styles are not supported by ${provider.id}`, provider.id);
			await setStyle.call(provider.recommendations, selection);
		});
	},
	supportsRecommendationPreferences() {
		return hasRecommendationPreferences(getOnlineMusicProvider(activeProviderId()));
	},
	getRecommendationPreferenceEntries() {
		const provider = getOnlineMusicProvider(activeProviderId());
		return hasRecommendationPreferences(provider) ? readRecommendationPreferenceEntries(provider?.recommendations?.preferenceEntries) : [];
	},
	async getRecommendationPreferences() {
		return withActiveProvider(async (provider) => {
			if (!hasRecommendationPreferences(provider)) throw unsupportedPreferences(provider);
			const recommendations = provider.recommendations;
			return normalizeRecommendationPreferences(await recommendations.getRecommendationPreferences.call(recommendations));
		});
	},
	async saveRecommendationPreferences(changes) {
		const checked = checkRecommendationPreferenceChanges(changes);
		return withActiveProvider(async (provider) => {
			if (!hasRecommendationPreferences(provider)) throw unsupportedPreferences(provider);
			if (!Object.keys(checked).length) return { confirmed: true };
			const recommendations = provider.recommendations;
			const result = await recommendations.saveRecommendationPreferences.call(recommendations, checked);
			tellPreferencesSaved(provider.id);
			return { confirmed: result?.confirmed === true };
		});
	},
	/** Hears which provider's account preferences were written; a provider that fails to save is not told of. */
	subscribeRecommendationPreferenceSaves(listener) {
		preferenceSaveListeners.add(listener);
		return () => {
			preferenceSaveListeners.delete(listener);
		};
	},
	supportsExplore(providerId) {
		const provider = getOnlineMusicProvider(providerId);
		return providerSupports(provider, "explore") && Boolean(provider?.explore);
	},
	async getExploreFeed(cursor, listened) {
		return withActiveProvider(async (provider) => provider.explore?.getFeed(cursor, listened) ?? { sections: [] });
	},
	async getExploreSectionItems(cursor) {
		return withActiveProvider(async (provider) => provider.explore?.getSectionItems?.(cursor) ?? { items: [] });
	},
	exploreSongsShownAs(providerId) {
		const explore = getOnlineMusicProvider(providerId)?.explore;
		return explore?.songsShownAs ? (songs) => explore.songsShownAs(songs) : null;
	},
	async getSongDetail(providerId, id) {
		return requireOnlineMusicProvider(providerId).playback?.getSongDetail(id) ?? null;
	},
	async getSongDetails(providerId, ids, options) {
		const playback = requireOnlineMusicProvider(providerId).playback;
		if (!playback || ids.length === 0) return ids.map(() => ({ status: "missing" }));
		const run = options?.run ?? runDirectly;
		const lookUpMany = playback.getSongDetails?.bind(playback);
		if (lookUpMany) {
			const per = playback.songDetailsPerRequest;
			const size = typeof per === "number" && Number.isSafeInteger(per) && per > 0 ? per : ids.length;
			const details = [];
			for (let start = 0; start < ids.length; start += size) {
				const group = ids.slice(start, start + size);
				const outcome = await runThrough(run, () => lookUpMany(group));
				if (outcome.kind === "refused") {
					while (details.length < ids.length) details.push({
						status: "skipped",
						error: outcome.error
					});
					break;
				}
				if (outcome.kind === "failed") group.forEach(() => details.push({
					status: "failed",
					error: outcome.error
				}));
				else group.forEach((_, index) => details.push(songDetailOf(outcome.value[index])));
			}
			return details;
		}
		const details = [];
		for (const id of ids) {
			const outcome = await runThrough(run, () => playback.getSongDetail(id));
			if (outcome.kind === "refused") {
				while (details.length < ids.length) details.push({
					status: "skipped",
					error: outcome.error
				});
				break;
			}
			details.push(outcome.kind === "failed" ? {
				status: "failed",
				error: outcome.error
			} : songDetailOf(outcome.value));
		}
		return details;
	},
	canPlaySong(song) {
		const provider = getOnlineMusicProviderForSong(song);
		if (provider && !isSourceShown(provider.id)) return false;
		return providerSupports(provider, "playback") && Boolean(provider?.playback) || canPlaySongExternally(song) && provider?.externalPlayback?.canPlay?.(song) !== false;
	},
	canPlayExternally(song) {
		const provider = getOnlineMusicProviderForSong(song);
		return (!provider || isSourceShown(provider.id)) && canPlaySongExternally(song);
	},
	async playSongExternally(song, startSec = 0) {
		const provider = playbackProviderForSong(song);
		if (!providerSupports(provider, "externalPlayback") || !provider.externalPlayback) return unsupported$1(provider.id, "externalPlayback");
		await runRequest(provider, "audio", () => provider.externalPlayback.play(song, startSec));
	},
	adoptExternalPlayback(song) {
		getOnlineMusicProviderForSong(song)?.externalPlayback?.adopt?.(song);
	},
	playsOnSurface(song) {
		return omni.canPlayExternally(song) && playsSongOnSurface(song);
	},
	mountSurface(song, container) {
		const provider = getOnlineMusicProviderForSong(song);
		if (!provider?.externalPlayback?.mount || !omni.playsOnSurface(song)) return null;
		return provider.externalPlayback.mount(container, song);
	},
	isExternalPlaybackPrepared(song) {
		return getOnlineMusicProviderForSong(song)?.externalPlayback?.isPrepared?.(song) === true;
	},
	async prepareExternalPlaybackQueue(song, upcoming) {
		const provider = providerForSong(song);
		if (!provider.externalPlayback?.prepareNext) return;
		await runRequest(provider, "audio", () => provider.externalPlayback.prepareNext(song, upcoming));
	},
	async pauseExternalPlayback(song) {
		const provider = providerForSong(song);
		if (!provider.externalPlayback) return unsupported$1(provider.id, "externalPlayback");
		await runRequest(provider, "audio", () => provider.externalPlayback.pause(song));
	},
	async resumeExternalPlayback(song) {
		const provider = providerForSong(song);
		if (!provider.externalPlayback) return unsupported$1(provider.id, "externalPlayback");
		await runRequest(provider, "audio", () => provider.externalPlayback.resume(song));
	},
	async seekExternalPlayback(song, seconds) {
		const provider = providerForSong(song);
		if (!provider.externalPlayback) return unsupported$1(provider.id, "externalPlayback");
		await runRequest(provider, "audio", () => provider.externalPlayback.seek(seconds, song));
	},
	async setExternalPlaybackVolume(song, volume) {
		const provider = providerForSong(song);
		if (!provider.externalPlayback?.setVolume) return;
		await runRequest(provider, "audio", () => provider.externalPlayback.setVolume(volume, song));
	},
	async setExternalPlaybackRepeatOne(song, enabled) {
		const provider = providerForSong(song);
		const player = provider.externalPlayback;
		if (!player?.setRepeatOne) return;
		await runRequest(provider, "audio", () => player.setRepeatOne?.(enabled, song) ?? Promise.resolve());
	},
	async getExternalPlaybackStatus(song) {
		const provider = providerForSong(song);
		if (!provider.externalPlayback) return unsupported$1(provider.id, "externalPlayback");
		return await runRequest(provider, "audio", () => provider.externalPlayback.getStatus(song));
	},
	isExternalPlaybackStatusForSong(song, status) {
		return getOnlineMusicProviderForSong(song)?.externalPlayback?.isStatusForSong(song, status) === true;
	},
	getAudioQualityLevels(providerId) {
		return audioQualityLevelsOf(providerId);
	},
	audioQualityNoticeKey(providerId) {
		return getOnlineMusicProvider(providerId)?.playback?.audioQualityNoticeKey || void 0;
	},
	resolveAudioQuality(providerId, preference) {
		return audioQualityFor(providerId, preference);
	},
	async getAudioSource(song, quality) {
		const provider = playbackProviderForSong(song);
		const level = audioQualityFor(provider.id, quality);
		let source;
		try {
			source = await runRequest(provider, "audio", async () => await (provider.playback?.getAudioSource(song, level) ?? null));
		} catch (error) {
			const fromHook = await applyOmniAudioHook(song, null);
			if (fromHook?.url) return fromHook;
			throw error;
		}
		if (source?.replayGain) saveSongReplayGain(song, source.replayGain);
		const listed = provider.playback?.audioQualityLevels;
		if (source?.url) noteAudioSourceLevel(source.url, {
			level: listed?.includes(source.quality) ? source.quality : level,
			preview: Boolean(source.preview),
			...source.preview && Number.isFinite(source.clipStartMs) && source.clipStartMs > 0 ? { clipStartMs: source.clipStartMs } : {}
		});
		return applyOmniAudioHook(song, source);
	},
	levelOfAudioSource(url) {
		return audioSourceLevels.get(audioSourceLevelKey(url))?.level;
	},
	isPreviewAudioSource(url) {
		return audioSourceLevels.get(audioSourceLevelKey(url))?.preview === true;
	},
	previewNoticeKey(providerId) {
		return getOnlineMusicProvider(providerId)?.playback?.previewNoticeKey ?? "status.songPreviewOnly";
	},
	audioSourceMetadataVersion() {
		return audioSourceMetadataVersion;
	},
	previewClipStartMsOfAudioSource(url) {
		return Math.max(0, audioSourceLevels.get(audioSourceLevelKey(url))?.clipStartMs ?? 0);
	},
	canReportPlayback(song) {
		const provider = getOnlineMusicProviderForSong(song);
		if (!providerSupports(provider, "playbackReports") || !provider?.playbackReports || !isSourceShown(provider.id)) return false;
		if (!itemTraits(song).reported) return false;
		return provider.playbackReports.canReport?.(song) ?? true;
	},
	async reportPlayback(song, report) {
		const provider = playbackProviderForSong(song);
		if (!provider.playbackReports) return unsupported$1(provider.id, "playbackReports");
		await provider.playbackReports.reportPlayback(song, report);
	},
	async getLyrics(song, context) {
		const provider = providerForSong(song);
		if (!provider.lyrics) return unsupported$1(provider.id, "lyrics");
		const { extensionHooks = true, ...providerContext } = context ?? {};
		const accounts = useOnlineProviderAccountStore.getState().accounts;
		const providerUserId = isSourceShown(provider.id) ? accounts[provider.id]?.user?.id ?? providerContext.userId : null;
		const resolved = (await resolveProviderLyricsChorus(await provider.lyrics.getLyrics(song, {
			...providerContext,
			userId: providerUserId
		}), {
			providerId: provider.id,
			songId: song.id
		})).result;
		if (!extensionHooks) return resolved;
		return applyOmniLyricsHook(song, resolved);
	},
	async getChorusRanges(song) {
		return providerForSong(song).lyrics?.getChorusRanges?.(song.id) ?? [];
	},
	prefersOwnWordByWordLyrics(song) {
		return getOnlineMusicProviderForSong(song)?.lyrics?.prefersOwnWordByWord === true;
	},
	async getLyricSearchAlias(song) {
		return await getOnlineMusicProviderForSong(song)?.lyrics?.getSearchAlias?.(song) ?? null;
	},
	async getAlternateArtistName(song) {
		return await getOnlineMusicProviderForSong(song)?.lyrics?.getAlternateArtistName?.(song) ?? null;
	},
	getSongAvailability(song) {
		return providerForSong(song).playback?.getAvailability?.(song) ?? { state: "unknown" };
	},
	async getSongReplacement(song) {
		const provider = providerForSong(song);
		return runRequest(provider, "audio", async () => await (provider.playback?.getReplacement?.(song) ?? null));
	},
	async getCollectionTracks(collection, page) {
		const provider = providerForCollection(collection);
		return runRequest(provider, "collection", async () => {
			if (collection.type === "album") return await (provider.catalog?.getAlbumTracks?.(collection.id, page.limit, page.offset, collection) ?? emptyPage(page.offset));
			if (collection.type === "cloud") return await (provider.catalog?.getCloudTracks?.(page.limit, page.offset, collection) ?? emptyPage(page.offset));
			if (collection.type === "listening_rank") {
				if (!collection.listeningRank) return emptyPage(page.offset);
				return await (provider.catalog?.getListeningRankTracks?.(collection.listeningRank, page.limit, page.offset, collection) ?? emptyPage(page.offset));
			}
			if (collection.type === "artist_songs") {
				const getArtistSongs = provider.catalog?.getArtistSongs?.bind(provider.catalog);
				if (!getArtistSongs || page.offset >= 1e4) return emptyPage(page.offset);
				const read = await readAlignedPages((limit, offset) => getArtistSongs(collection.id, limit, offset), {
					limit: Math.min(page.limit, ARTIST_SONGS_CAP - page.offset),
					offset: page.offset
				});
				return {
					...read,
					...read.total !== void 0 ? { total: Math.min(read.total, ARTIST_SONGS_CAP) } : {},
					hasMore: read.hasMore && read.nextOffset < 1e4
				};
			}
			return await (provider.catalog?.getPlaylistTracks?.(collection.id, page.limit, page.offset, collection) ?? emptyPage(page.offset));
		});
	},
	async getAlbumDetail(collection) {
		return providerForCollection(collection).catalog?.getAlbumDetail?.(collection.id, collection) ?? null;
	},
	async getCollectionDetail(collection) {
		const catalog = providerForCollection(collection).catalog;
		if (collection.type === "album") return catalog?.getAlbumDetail?.(collection.id, collection) ?? collection;
		if (collection.type === "playlist") return catalog?.getPlaylistDetail?.(collection.id, collection) ?? collection;
		return collection;
	},
	async getArtistDetail(collection) {
		return providerForCollection(collection).catalog?.getArtistDetail?.(collection.id) ?? null;
	},
	async getArtistSongs(collection, page) {
		return providerForCollection(collection).catalog?.getArtistSongs?.(collection.id, page.limit, page.offset) ?? emptyPage(page.offset);
	},
	async getArtistAlbums(collection, page) {
		return providerForCollection(collection).catalog?.getArtistAlbums?.(collection.id, page.limit, page.offset) ?? emptyPage(page.offset);
	},
	async getSubscriptionStatus(collection) {
		if (isReadOnlyListType(collection.type)) return false;
		const type = collection.type === "album" ? "album" : "playlist";
		return providerForCollection(collection).catalog?.getSubscriptionStatus?.(type, collection.id, collection) ?? false;
	},
	async subscribe(collection, subscribed) {
		const mutations = providerForCollection(collection).mutations;
		if (!this.canSubscribeCollection(collection)) return unsupported$1(collection.providerId, "collection-subscription");
		if (collection.type === "album") {
			if (!mutations?.subscribeAlbum) return unsupported$1(collection.providerId, "album-subscription");
			return mutations.subscribeAlbum(collection.id, subscribed);
		}
		if (!mutations?.subscribePlaylist) return unsupported$1(collection.providerId, "playlist-subscription");
		return mutations.subscribePlaylist(collection, subscribed);
	},
	async updateCollectionTracks(collection, operation, tracks) {
		const provider = providerForCollection(collection);
		const mutations = provider.mutations;
		if (isReadOnlyListType(collection.type) || !providerSupports(provider, "mutations") || !providerSupports(provider, "playlistTrackMutations") || !mutations?.updatePlaylistTracks) return unsupported$1(collection.providerId, "playlist-track-mutations");
		return mutations.updatePlaylistTracks(operation, collection, tracks);
	},
	async createPlaylistWithSong(song, name) {
		return this.createPlaylistWithSongs([song], name);
	},
	async createPlaylistWithSongs(songs, name) {
		const [song] = songs;
		const source = song ? getPlaybackSourceRef(song) : null;
		const mutations = source?.kind === "online" ? getOnlineMusicProvider(source.providerId)?.mutations : void 0;
		if (!song || source?.kind !== "online" || !this.canCreatePlaylistForSong(song) || !mutations?.createPlaylist) throw new OnlineProviderError("unsupported", "Song provider does not make playlists", source?.kind === "online" ? source.providerId : void 0);
		const playlist = await mutations.createPlaylist(name);
		try {
			await this.addSongsToPlaylist(songs, playlist);
		} catch (error) {
			this.refreshProviderPlaylists(playlist.providerId).catch(() => void 0);
			throw error;
		}
	},
	async addSongToPlaylist(song, playlist) {
		return this.addSongsToPlaylist([song], playlist);
	},
	async addSongsToPlaylist(songs, playlist) {
		if (songs.length === 0) return;
		for (const song of songs) {
			const source = getPlaybackSourceRef(song);
			if (source.kind !== "online") throw new OnlineProviderError("unsupported", "Only online songs can be added to online playlists");
			if (playlist.providerId !== source.providerId || playlist.type !== "playlist") throw new OnlineProviderError("unsupported", "Playlist does not belong to the song provider", source.providerId);
			if (!this.canAddSongToPlaylist(song)) throw new OnlineProviderError("unsupported", "Song provider does not support playlist track mutations", source.providerId);
		}
		const provider = providerForCollection(playlist);
		if (provider.mutations?.canAddToPlaylist && !provider.mutations.canAddToPlaylist(playlist)) throw new OnlineProviderError("unsupported", "Playlist does not accept track mutations", playlist.providerId);
		let sent = 0;
		try {
			for (; sent < songs.length; sent += 50) await this.updateCollectionTracks(playlist, "add", songs.slice(sent, sent + 50));
		} catch (error) {
			if (sent > 0) {
				console.warn("[Omni] Playlist add stopped part way", {
					providerId: playlist.providerId,
					added: sent,
					of: songs.length
				});
				this.refreshProviderPlaylists(playlist.providerId).catch(() => void 0);
			}
			throw error;
		}
		try {
			await this.refreshProviderPlaylists(playlist.providerId);
			if (playlist.isLiked === true && providerSupports(provider, "likes")) {
				const userId = useOnlineProviderAccountStore.getState().accounts[playlist.providerId]?.user?.id;
				if (userId !== void 0 && userId !== null) readLikedSongIds(playlist.providerId, userId).catch((error) => {
					console.warn("[Omni] Failed to refresh liked songs after playlist mutation", { providerId: playlist.providerId }, error);
				});
			}
		} catch (error) {
			console.warn("[Omni] Failed to refresh provider playlists after mutation", { providerId: playlist.providerId }, error);
		}
	},
	pressSongLike(song, liked) {
		const provider = providerForSong(song);
		if (!this.canLikeSong(song) || !provider.mutations?.likeSong) return unsupported$1(provider.id, "likes");
		const source = likeSourceOf(song);
		if (source.kind !== "online") return unsupported$1(provider.id, "likes");
		const press = likePressesOf(source.providerId).press(String(source.mediaId), liked ?? !this.isSongLiked(song), (sent, signal) => sendSongLike(provider, song, source, sent, signal));
		if (!press.joined) press.settled.then((outcome) => {
			if (outcome.ok) return;
			console.warn(`[Like] ${source.providerId}:${String(source.mediaId)} put back: it shows ${this.isSongLiked(song) ? "liked" : "not liked"} again, which is what the account holds`);
		});
		return press;
	},
	async likeSong(song, liked) {
		const outcome = await this.pressSongLike(song, liked).settled;
		if (!outcome.ok) throw outcome.error;
		if (outcome.liked !== liked) throw new Error(`The song ended ${outcome.liked ? "liked" : "not liked"}: its heart was pressed again meanwhile`);
	},
	beginLikedListRead(collection) {
		if (collection.isLiked !== true) return null;
		const account = useOnlineProviderAccountStore.getState().accounts[collection.providerId];
		const userId = account?.user?.id;
		if (userId === void 0 || userId === null || !providerSupports(getOnlineMusicProvider(collection.providerId), "likes")) return null;
		return (account?.collections || []).some((own) => own.isLiked === true && own.type === collection.type && String(own.id) === String(collection.id)) ? beginLikedRead(collection.providerId, userId) : null;
	},
	endLikedListRead(read, songs, whole) {
		const ids = [];
		for (const song of songs) {
			const source = likeSourceOf(song);
			if (source.kind === "online" && source.providerId === read.providerId) ids.push(source.mediaId);
		}
		if (applyLikedIdsRead(read, {
			ids,
			whole
		}).changed) persistProviderLikedSongIds(read.providerId);
	},
	accountMoment(moment) {
		const providerId = activeProviderId();
		const playlists = moment === "home-entered" ? accountReads.readAtHome(providerId) : Promise.resolve("not asked");
		accountMoments(moment, providerId);
		return playlists;
	},
	songsInPlay(songs) {
		const inPlay = [];
		for (const song of songs) {
			const source = likeSourceOf(song);
			if (source.kind === "online" && isSourceShown(source.providerId)) inPlay.push({
				providerId: source.providerId,
				mediaId: source.mediaId
			});
		}
		likedChecks.songsInPlay(inPlay);
	},
	async dislikeSong(song) {
		const provider = providerForSong(song);
		if (!this.canDislikeSong(song) || !provider.recommendations?.dislikeSong) return unsupported$1(provider.id, "recommendation-dislike");
		return provider.recommendations.dislikeSong(song.id);
	},
	canResolveCatalogRef(song, _kind) {
		const source = getPlaybackSourceRef(song);
		if (source.kind !== "online") return false;
		const catalog = getOnlineMusicProvider(source.providerId)?.catalog;
		return Boolean(catalog?.resolveSongCatalogRefs || catalog?.canResolveSongCatalogRefs?.(song));
	},
	async resolveCatalogRefs(song) {
		const source = getPlaybackSourceRef(song);
		if (source.kind !== "online") return song;
		return getOnlineMusicProvider(source.providerId)?.catalog?.resolveSongCatalogRefs?.(song) ?? song;
	},
	async getSongCatalogRefs(song) {
		const source = getPlaybackSourceRef(song);
		if (source.kind !== "online") return {
			album: null,
			artists: []
		};
		const provider = getOnlineMusicProvider(source.providerId);
		return resolveSongCatalogRefSet(song, {
			album: providerSupports(provider, "albums"),
			artists: providerSupports(provider, "artists")
		});
	},
	getSongPageUrl(song) {
		return providerForSong(song).getSongPageUrl?.(song) ?? null;
	},
	getRawRequestInfo(providerId) {
		const raw = getOnlineMusicProvider(providerId)?.raw;
		return raw ? {
			backend: {
				name: raw.backend.name,
				version: raw.backend.version
			},
			reservedParams: raw.reservedParams
		} : null;
	},
	describeRawEndpoint(providerId, endpoint) {
		return getOnlineMusicProvider(providerId)?.raw?.describeEndpoint(endpoint) ?? null;
	},
	checkRawParams(providerId, endpoint, params) {
		return getOnlineMusicProvider(providerId)?.raw?.checkParams?.(endpoint, params) ?? null;
	},
	async requestProviderRaw(providerId, endpoint, params, signal) {
		const raw = getOnlineMusicProvider(providerId)?.raw;
		if (!raw) return unsupported$1(providerId, "raw-requests");
		const rule = raw.describeEndpoint(endpoint);
		if (!rule || rule.access === "denied") throw new OnlineProviderError("unsupported", `${endpoint} is not open to raw requests`, providerId);
		const reserved = Object.keys(params).find((name) => raw.reservedParams.includes(name));
		if (reserved !== void 0) throw new OnlineProviderError("unsupported", `The parameter ${reserved} is set by the host`, providerId);
		const problem = raw.checkParams?.(endpoint, params) ?? null;
		if (problem !== null) throw new OnlineProviderError("unsupported", `Refused parameters for ${endpoint}: ${problem}`, providerId);
		let sent = params;
		if (rule.selfParam && params[rule.selfParam] === void 0) {
			const userId = useOnlineProviderAccountStore.getState().accounts[providerId]?.user?.id;
			if (userId === void 0 || userId === null) throw new OnlineProviderError("auth-required", `${endpoint} is about the signed-in account, and nobody is signed in`, providerId);
			sent = {
				...params,
				[rule.selfParam]: userId
			};
		}
		return withoutCredentials(await raw.request(endpoint, sent, signal), raw.credentialFields);
	}
};
//#endregion
//#region src/services/analysis/gpuActivity.ts
var running = 0;
var lastEnd = Number.NEGATIVE_INFINITY;
/** Called by the scheduler when a unit starts (true) and ends (false). */
var noteGpuAnalysisUnit = (active, at = performance.now()) => {
	running = Math.max(0, running + (active ? 1 : -1));
	if (!active) lastEnd = at;
};
/** A unit is running, or one ended less than `settleMs` ago (the next is usually handed out right after). */
var isGpuAnalysisActive = (now = performance.now(), settleMs = 1e3) => running > 0 || now - lastEnd < settleMs;
//#endregion
//#region src/services/analysis/scheduler.ts
/** A unit's or a load's time, before any has been measured: rough M4 figures, replaced by the first measurement. */
var FIRST_GUESS_MS = {
	htdemucs: 190,
	beat_this: 500,
	percussive: 50,
	load: 1500
};
/** Weight of the newest measurement in the moving average. Automix's CPU estimate weighs its runs the same (automix/stems.ts). */
var EWMA = .2;
var URGENCY_RANK = {
	transition: 0,
	onScreen: 1,
	background: 2
};
/**
* A background unit that has waited this long ranks with what is on screen (first come first served
* there). Without it a whole track's separation (时计, a unit every segment, some 16 s for four
* minutes) held automix's beats back for all of it, where the old FIFO let one in between segments.
*/
var BACKGROUND_AGE_MS = 1e3;
/** The most frames waited between two units while the picture drops frames (2c). */
var MAX_YIELD_FRAMES = 8;
var hasDeadline = (request) => request.deadline !== void 0 && Number.isFinite(request.deadline);
var createScheduler = ({ now = () => performance.now(), isLoaded = () => true, frames = null, log = (line) => console.info(line), onUnit } = {}) => {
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
var watchFrames = () => {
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
var IDLE_MS$1 = 12e4;
/**
* The longest chunk the runtime takes (BEAT_THIS_WGSL_FRAMES, MODEL_CHUNK_FRAMES); shorter ones -
* the single chunk of a track under 30 s - get a graph of their own. Written out rather than
* imported: this module is reachable from the analysis worker through beatThis.ts, and importing
* the runtime would put every kernel source into that bundle too.
*/
var CHUNK_FRAMES = 1500;
/**
* The samples per channel of one htdemucs segment (HTDEMUCS_SEGMENT in htdemucsWgsl/runtime.ts),
* written out for the same reason as CHUNK_FRAMES.
*/
var HTDEMUCS_GPU_SEGMENT = 172032;
var worker$1 = null;
/** Per model: resolves once the worker has it built; absent when it must be asked for again. */
var ready = /* @__PURE__ */ new Map();
/** Set when this machine cannot run the WebGPU path at all - no worker, adapter or device - for the session. */
var unsupported = false;
/**
* Models whose pipelines this device would not build, for the session. Kept per model so one export
* failing does not take the GPU from the other: htdemucs failing must not send Beat This! to the CPU.
*/
var failedModels = /* @__PURE__ */ new Set();
var idleTimer$1 = null;
var nextId$1 = 0;
/** What the GPU models may hold together (phase 4); both fit, with room for a short chunk's graph. */
var GPU_BUDGET_BYTES = 536870912;
/** A model's GPU memory before it has been measured here (M4, f32 htdemucs with four sources). */
var FIRST_GUESS_BYTES = {
	beat_this: 111149056,
	htdemucs: 367001600
};
/** How long a model stays loaded after its last run. */
var MODEL_IDLE_MS = {
	beat_this: 6e4,
	htdemucs: 3e4
};
/** The models loaded: their measured bytes, last use and release timer. */
var resident = /* @__PURE__ */ new Map();
/** Each model's bytes as last measured, for the budget before a load. */
var measuredBytes = /* @__PURE__ */ new Map();
/** The model a run is using now: never released under it. */
var inUse = null;
var megabytes = (bytes) => `${(bytes / 1048576).toFixed(0)} MB`;
/** Releases `model` in the worker (its device stays); the next run loads it again. */
var unload = (model, why) => {
	const entry = resident.get(model);
	if (!entry) return;
	if (entry.timer) clearTimeout(entry.timer);
	resident.delete(model);
	ready.delete(model);
	pacingLogged.delete(model);
	console.log(`[beat-this-gpu] ${model} released (${why}), ${megabytes(entry.bytes)} back`);
	if (worker$1) ask({
		kind: "unload",
		model
	});
};
/** Marks `model` just used, and arms its release. */
var used = (model) => {
	const entry = resident.get(model);
	if (!entry) return;
	entry.usedAt = performance.now();
	if (entry.timer) clearTimeout(entry.timer);
	const arm = () => {
		entry.timer = setTimeout(() => {
			if (inUse === model) arm();
			else unload(model, `idle ${MODEL_IDLE_MS[model] / 1e3}s`);
		}, MODEL_IDLE_MS[model]);
	};
	arm();
};
/**
* A model used this recently is not released for room (found by review): where the two do not fit
* (beat_this unpacked to f32 without shader-f16 is about twice the M4's 106 MB), a track start that
* interleaves their units would otherwise reload one for every unit of the other. They are then
* over the budget together for those seconds, and the idle release brings them back under it.
*/
var BUDGET_SPARES_MS = 15e3;
/** Before loading `model`: the least recently used others released until it fits the budget. */
var makeRoom = (model) => {
	const need = measuredBytes.get(model) ?? FIRST_GUESS_BYTES[model];
	for (;;) {
		const now = performance.now();
		const others = [...resident.entries()].filter(([name, entry]) => name !== model && name !== inUse && now - entry.usedAt >= BUDGET_SPARES_MS);
		if ([...resident.entries()].filter(([name]) => name !== model).reduce((sum, [, entry]) => sum + entry.bytes, 0) + need <= GPU_BUDGET_BYTES || others.length === 0) return;
		const [oldest] = others.sort((a, b) => a[1].usedAt - b[1].usedAt)[0];
		unload(oldest, `room for ${model} within ${megabytes(GPU_BUDGET_BYTES)}`);
	}
};
/**
* Requests, one at a time and in the scheduler's order. The model has one set of activation buffers,
* so two runs interleaving in the worker would read each other's halves; profileService already
* serialises analysis, and this makes it true here regardless.
*/
var scheduler = createScheduler({
	isLoaded: (kind) => kind === "percussive" ? worker$1 !== null : ready.has(kind),
	frames: watchFrames(),
	onUnit: (active) => noteGpuAnalysisUnit(active)
});
/**
* Whether the GPU htdemucs is worth asking: false once this machine turned out to have no usable
* WebGPU (no worker, adapter or device) or htdemucs would not build on it - for the session, as
* runHtdemucsGpu itself decides. automix reads it to tell a GPU machine from one that only has the
* API (automix/stems.ts).
*/
var gpuStemsUsable = () => !unsupported && !failedModels.has("htdemucs");
/** Set while the performance check runs in its own window: this window's units wait (components/perfCheck/). */
var heldForPerfCheck = false;
/** A request's options with the hold above added to its own `paused`. */
var withPerfCheckHold = (options) => ({
	...options,
	paused: () => heldForPerfCheck && options.deadline === void 0 && options.urgency !== "transition" || (options.paused?.() ?? false)
});
/**
* The audio one htdemucs segment moves a track's separation on, ms: segments overlap by a quarter
* (stemRange.ts stemSegmentStarts), so three quarters of the 3.9 s. A segment that takes longer than
* this runs behind the track.
*/
var SEGMENT_ADVANCE_MS = (HTDEMUCS_GPU_SEGMENT - Math.floor(HTDEMUCS_GPU_SEGMENT / 4)) / 44100 * 1e3;
/** On-screen segments in a row slower than real time that stop the separation on screen. */
var SLOW_SEGMENTS = 3;
/** On-screen segments in a row so far that took longer than the audio they move the track on. */
var slowInARow = 0;
/** Set once this machine separated too slowly for the picture: on-screen separation stops for the session. */
var tooSlowOnScreen = false;
/**
* Whether the GPU htdemucs may still separate for the picture (the drum hits, the voice): false
* once it ran slower than real time SLOW_SEGMENTS segments in a row on screen. Such a machine
* never catches up with the track, and the separation holds the GPU from the visualizer for all of
* it (a user's 2026-11-14 log: 3-10 s a 3.9 s segment, minutes a track). automix's background stems
* are not stopped by it.
*/
var gpuStemsOnScreenUsable = () => gpuStemsUsable() && !tooSlowOnScreen;
/** Counts an on-screen segment's time toward the stop above, and logs the stop once. */
var noteOnScreenSegment = (ms) => {
	slowInARow = ms > SEGMENT_ADVANCE_MS ? slowInARow + 1 : 0;
	if (slowInARow < SLOW_SEGMENTS || tooSlowOnScreen) return;
	tooSlowOnScreen = true;
	console.warn(`[beat-this-gpu] htdemucs slower than the track here: ${SLOW_SEGMENTS} segments in a row over ${(SEGMENT_ADVANCE_MS / 1e3).toFixed(1)} s each, the audio a segment moves on (the last ${(ms / 1e3).toFixed(1)} s); the drum hits and the voice on screen stop for this session`);
};
/** Models whose pacing has been logged since they were loaded: one line a load. */
var pacingLogged = /* @__PURE__ */ new Set();
/**
* Logs how a model's runs are paced on this machine, once a load: the GPU time its dispatches
* measured (the cost table, gpuSlices.ts), the slices that cuts it into, how many are queued, and
* how long a submit takes to come back - the numbers that tell a slow GPU from late completions.
*/
var notePacing = (model, paced) => {
	if (!paced || pacingLogged.has(model)) return;
	const roundTrip = `submit to done ${paced.roundTripMs.toFixed(1)} ms (median)`;
	if (paced.costs) {
		pacingLogged.add(model);
		const { dispatches, totalMs, longestMs, slices } = paced.costs;
		console.log(`[beat-this-gpu] ${model} measured: ${dispatches} dispatches, ${totalMs.toFixed(1)} ms of GPU a run (longest ${longestMs.toFixed(2)} ms); cut into ${slices} slices of up to ${paced.sliceMs.toFixed(1)} ms, ${paced.pacedInFlight} in flight; ${roundTrip}`);
	} else if (paced.noTimestamps) {
		pacingLogged.add(model);
		console.log(`[beat-this-gpu] ${model}: no GPU timestamps on this device, cut at its stage boundaries (${paced.slices} slices a run), ${paced.inFlight} in flight; ${roundTrip}`);
	}
};
/** Raises a track's queued runs: a caller on screen joined a run asked in the background. */
var raiseGpuUrgency = (key, urgency) => scheduler.raise(key, urgency);
var pending$1 = /* @__PURE__ */ new Map();
var drop$1 = () => {
	const dying = worker$1;
	worker$1 = null;
	ready.clear();
	for (const entry of resident.values()) if (entry.timer) clearTimeout(entry.timer);
	resident.clear();
	pacingLogged.clear();
	if (idleTimer$1) clearTimeout(idleTimer$1);
	idleTimer$1 = null;
	for (const settle of pending$1.values()) settle({
		id: -1,
		error: "worker dropped"
	});
	pending$1.clear();
	if (!dying) return;
	const id = nextId$1 += 1;
	const kill = setTimeout(() => dying.terminate(), 1e3);
	dying.onmessage = (event) => {
		if (event.data.id !== id) return;
		clearTimeout(kill);
		dying.terminate();
	};
	dying.postMessage({
		id,
		kind: "dispose"
	});
};
var ask = (message, transfer = []) => {
	const active = worker$1;
	if (!active) return Promise.resolve({
		id: -1,
		error: "no worker"
	});
	const id = nextId$1 += 1;
	return new Promise((resolve) => {
		pending$1.set(id, resolve);
		active.postMessage({
			...message,
			id
		}, transfer);
	});
};
/** The worker, started if there is none; null (and `unsupported`) when this renderer cannot start one. */
var spawn = () => {
	if (worker$1) return worker$1;
	try {
		worker$1 = new Worker(new URL(
			/* @vite-ignore */
			new URL("beatThisGpu.worker-BxwUre6g.js", import.meta.url).href,
			"" + import.meta.url
		), { type: "module" });
	} catch (error) {
		console.warn(`[beat-this-gpu] no worker: ${error}`);
		unsupported = true;
		return null;
	}
	worker$1.onmessage = (event) => {
		const settle = pending$1.get(event.data.id);
		if (!settle) return;
		pending$1.delete(event.data.id);
		settle(event.data);
	};
	worker$1.onerror = (event) => {
		console.warn(`[beat-this-gpu] worker error: ${event.message}`);
		drop$1();
	};
	return worker$1;
};
var start = async (model) => {
	const fetchWeights = model === "htdemucs" ? window.electron?.getHtdemucsGpuWeights : window.electron?.getBeatThisGpuWeights && (() => window.electron.getBeatThisGpuWeights(model));
	if (typeof fetchWeights !== "function") return false;
	makeRoom(model);
	const started = performance.now();
	const found = await fetchWeights();
	if (!found || !spawn()) return false;
	const reply = await ask({
		kind: "load",
		model,
		weights: found.weights,
		manifest: found.manifest
	}, [found.weights.buffer]);
	if (!reply.error) scheduler.noteLoad(model, performance.now() - started);
	if (reply.error) {
		console.warn(`[beat-this-gpu] ${model} unavailable: ${reply.error}`);
		if (reply.scope === "model") {
			failedModels.add(model);
			ready.delete(model);
		} else {
			unsupported = true;
			drop$1();
		}
		return false;
	}
	const bytes = typeof reply.bytes === "number" ? reply.bytes : FIRST_GUESS_BYTES[model];
	measuredBytes.set(model, bytes);
	resident.set(model, {
		bytes,
		usedAt: performance.now(),
		timer: null
	});
	used(model);
	console.log(`[beat-this-gpu] ${model} loaded on ${reply.result}, ${megabytes(bytes)} on the GPU`);
	return true;
};
/**
* Logits for these chunks from the WebGPU runtime, or null to have them run on the CPU.
*
* Null without trying when there is no WebGPU export on disk, and when this machine has already
* failed to run it. With `percussiveOf` (the whole spectrogram the chunks were cut from), its
* per-frame percussive energy is computed in the same run and comes back with the logits.
*/
var runBeatThisGpu = (chunks, model = "beat_this", percussiveOf, options = { urgency: "background" }) => {
	if (unsupported || failedModels.has(model) || typeof window === "undefined" || typeof Worker === "undefined") return Promise.resolve(null);
	if (!chunks.length || chunks.some((chunk) => chunk.frames < 1 || chunk.frames > CHUNK_FRAMES)) return Promise.resolve(null);
	return scheduler.submit({
		...withPerfCheckHold(options),
		kind: model,
		run: () => runNow(chunks, model, percussiveOf)
	});
};
/**
* The per-frame percussive energy of a whole spectrogram on its own, for a track whose beats are
* already stored (the accents filled in later). Needs only the device, no model. Null when this
* machine has no usable WebGPU or the run failed.
*/
var runPercussiveEnergyGpu = (mel, options = { urgency: "onScreen" }) => {
	if (unsupported || typeof window === "undefined" || typeof Worker === "undefined" || mel.frames < 1) return Promise.resolve(null);
	return scheduler.submit({
		...withPerfCheckHold(options),
		kind: "percussive",
		run: async () => {
			if (unsupported || !spawn()) return null;
			if (idleTimer$1) clearTimeout(idleTimer$1);
			idleTimer$1 = null;
			const data = Float32Array.from(mel.data.subarray(0, mel.frames * 128));
			const reply = await ask({
				kind: "percussive",
				mel: data,
				frames: mel.frames
			}, [data.buffer]);
			if (worker$1) idleTimer$1 = setTimeout(drop$1, IDLE_MS$1);
			if (reply.error) {
				console.warn(`[beat-this-gpu] percussive energy unavailable: ${reply.error}`);
				if (reply.scope === "device") {
					unsupported = true;
					drop$1();
				}
				return null;
			}
			return reply.result;
		}
	});
};
/** The worker with `model` built on it, loading it first if need be; false when it cannot be had now. */
var ensureLoaded = async (model) => {
	if (idleTimer$1) clearTimeout(idleTimer$1);
	idleTimer$1 = null;
	let loading = ready.get(model);
	if (!loading) {
		loading = start(model);
		ready.set(model, loading);
	}
	if (!await loading.catch(() => false)) {
		if (ready.get(model) === loading) ready.delete(model);
		return false;
	}
	return true;
};
/**
* One htdemucs segment's drum stem from the WebGPU runtime: `left` and `right` of exactly
* HTDEMUCS_GPU_SEGMENT samples at 44.1 kHz in, the drums' two channels out. Null when htdemucs_gpu is
* not installed, this machine cannot run it, or the run failed - there is no CPU path behind this.
* Since the analysis service's phase 3 all four stems come back (`stems`), for automix.
*/
var runHtdemucsGpu = (left, right, options = { urgency: "onScreen" }) => {
	if (unsupported || failedModels.has("htdemucs") || typeof window === "undefined" || typeof Worker === "undefined") return Promise.resolve(null);
	if (tooSlowOnScreen && options.urgency === "onScreen") return Promise.resolve(null);
	if (left.length !== 172032 || right.length !== 172032) return Promise.resolve(null);
	return scheduler.submit({
		...withPerfCheckHold(options),
		kind: "htdemucs",
		run: async () => {
			if (unsupported || failedModels.has("htdemucs") || !await ensureLoaded("htdemucs")) return null;
			const l = Float32Array.from(left);
			const r = Float32Array.from(right);
			inUse = "htdemucs";
			const started = performance.now();
			const reply = await ask({
				kind: "separate",
				left: l,
				right: r
			}, [l.buffer, r.buffer]).finally(() => {
				inUse = null;
			});
			const took = performance.now() - started;
			used("htdemucs");
			if (reply.error) {
				console.warn(`[beat-this-gpu] htdemucs run failed: ${reply.error}`);
				drop$1();
				return null;
			}
			if (worker$1) idleTimer$1 = setTimeout(drop$1, IDLE_MS$1);
			const { stems, paced } = reply.result;
			notePacing("htdemucs", paced);
			if (options.urgency === "onScreen") noteOnScreenSegment(took);
			return {
				left: stems[0].left,
				right: stems[0].right,
				stems
			};
		}
	});
};
var runNow = async (chunks, model, percussiveOf) => {
	if (unsupported || failedModels.has(model)) return null;
	if (!await ensureLoaded(model)) return null;
	const data = chunks.map((chunk) => Float32Array.from(chunk.data.subarray(0, chunk.frames * 128)));
	const percussive = percussiveOf ? {
		mel: Float32Array.from(percussiveOf.data.subarray(0, percussiveOf.frames * 128)),
		frames: percussiveOf.frames
	} : void 0;
	inUse = model;
	const reply = await ask({
		kind: "run",
		model,
		chunks: data,
		percussive
	}, [...data.map((chunk) => chunk.buffer), ...percussive ? [percussive.mel.buffer] : []]).finally(() => {
		inUse = null;
	});
	used(model);
	if (reply.error) {
		console.warn(`[beat-this-gpu] run failed, falling back to the CPU for this track: ${reply.error}`);
		drop$1();
		return null;
	}
	if (worker$1) idleTimer$1 = setTimeout(drop$1, IDLE_MS$1);
	const logits = reply.result;
	notePacing(model, logits.paced);
	return logits.beat.length === chunks.length ? logits : null;
};
//#endregion
//#region src/services/analysis/modelAvailability.ts
var present = Object.freeze({
	beat_this: false,
	htdemucs: false,
	htdemucs_gpu: false
});
var listeners = /* @__PURE__ */ new Set();
/** Subscribe/getSnapshot in the shape `useSyncExternalStore` wants. */
var subscribeModelAvailability = (listener) => {
	listeners.add(listener);
	return () => {
		listeners.delete(listener);
	};
};
/**
* The current answer. Never null and never throws, so callers stay one boolean rather than a state.
*
* The returned object is only replaced when a value actually changed, which is what lets it be a
* `useSyncExternalStore` snapshot without re-rendering on every refresh.
*/
var modelsPresent = () => present;
/**
* Whether this model can run right now. Its weights being on disk is the whole of the question.
*
* There is deliberately no "this runtime refused, give up for the session" latch on top of this.
* That latch was safe only while the weights shipped inside the installer: a run that came back
* empty with the files present had no explanation left but a runtime that would not start. Once the
* weights became an optional download the same empty answer started arriving for an ordinary reason
* - the host restarts the worker on every folder switch and every finished download, and an
* in-flight request cut off by one of those comes back with nothing. Telling the two apart after the
* fact meant re-statting disk, which reads wherever the directory points NOW; switch folders or
* re-download in that window and a transient empty answer latched the model off for good, curable
* only by relaunching. The worker keeps its own per-process guard against re-initialising a runtime
* that genuinely failed, which is that same protection without the false positive - so this stays a
* single question about the files.
*/
var modelCanRun = (name) => present[name];
/**
* Re-asks the main process. Safe to call at any time and from anywhere; failures leave the last
* answer in place rather than downgrading a working build on one bad round trip.
*/
var refreshModelAvailability = async () => {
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
/**
* Re-checks disk after a run came back with nothing, so the rest of the app stops believing in an
* engine whose weights just vanished. The engine badge and the 表现模式 switch are drawn from this.
*
* It does NOT disable the model for the session - see `modelCanRun` for why that latch was removed.
* An empty answer is not evidence the runtime is broken: the worker returns the same nothing when
* the weights are missing and when an in-flight request was cut off by the worker restarting under
* it, and both of those heal on their own. So the only thing to do here is make the on-disk answer
* current again, and say so on the one branch that is actionable - the weights are gone.
*/
var noteModelFailed = async (name) => {
	if (!(await refreshModelAvailability())[name]) console.warn(`[Analysis] ${name} produced nothing and its weights are gone; will use it again if they come back`);
};
refreshModelAvailability();
//#endregion
//#region src/services/automix/signalAnalysis.ts
/** Slowest and fastest tempo worth looking for; outside this a "beat" is an artefact. */
var MIN_BPM = 60;
var MAX_BPM = 180;
/**
* How many bars of evidence a bar-line vote is allowed to stand on.
*
* Long enough for a median to mean something, short enough that the grid has not walked off the
* music by the far end of it. See the extrapolation note in `votePhase` for why both halves bind.
*/
var DOWNBEAT_WINDOW_BARS = 24;
var clamp = (value, low, high) => Math.min(high, Math.max(low, value));
/** RMS of one analyser frame, in dBFS. */
var rmsDb = (samples) => {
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
var bitReversal = /* @__PURE__ */ new Map();
var bitReversalOf = (n) => {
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
var fft = (real, imag) => {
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
var spectralFlux = (current, previous, bins) => {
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
var tempoPrior = (bpm) => Math.exp(-.5 * (Math.log2(bpm / 120) / .55) ** 2);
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
var TEMPO_HARMONICS = 4;
/**
* How many beats back from the anchor the beat phase is measured over.
*
* Same bound and same reason as `DOWNBEAT_WINDOW_BARS`, one layer earlier: a phase is only as good
* as the grid it was summed along, and that grid is straight while the music is not.
*/
var PHASE_BEATS = 96;
/**
* Tempo and beat phase from an onset-strength envelope.
*
* Autocorrelation rather than a comb filter bank: one pass over a few hundred samples, no
* dependency, and the by-product we actually need - the lag of the strongest self-similarity - is
* the beat period directly. Returns null rather than a guess when the envelope is too short or
* carries no periodicity at all, because a wrong grid is worse than no grid.
*/
var estimateTempo = (envelope, hopSec) => {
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
var TONE_EDGE_HZ = [250, 4e3];
Math.round(Math.sqrt(TONE_EDGE_HZ[0] * TONE_EDGE_HZ[1]));
/**
* The offset that turns mean K-weighted power into LUFS, from ITU-R BS.1770.
*
* Exposed rather than folded in because the same weighting is applied twice - once in software over
* a decoded file, once as two biquads in front of the live tap - and the two have to land in the
* same unit or every level comparison between an offline profile and a playing deck is nonsense.
*/
var LUFS_OFFSET_DB = -.691;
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
var kWeight = (samples, sampleRate) => {
	const out = new Float32Array(samples.length);
	if (!(sampleRate > 0) || !samples.length) return out;
	const step = kWeightStep(sampleRate);
	for (let index = 0; index < samples.length; index += 1) out[index] = step(samples[index]);
	return out;
};
/** The same filter, running: each call takes the next sample and gives the weighted one. */
var kWeightStep = (sampleRate) => {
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
var RELATIVE_GATE_LU = 10;
/**
* A track's integrated loudness after ITU-R BS.1770-4, and the loudest sample of either channel.
*
* Unlike the level series above, both channels count (a wide mix is not a quieter one) and the gates
* leave out silence and quiet passages (a long intro does not make a master read quieter). 400 ms blocks
* every 100 ms. The channels come as mid and side, as the analysis decodes them: left = mid + side,
* right = mid - side; without a side channel the mid counts as both.
*/
var measureProgramLoudness = (mid, side, sampleRate) => {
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
var gatedLoudness = (steps) => {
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
var votePhase = (envelope, hopSec, periodSec, beatOffsetSec, beatsPerBar) => {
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
var estimateDownbeat = (lowEnvelope, hopSec, periodSec, beatOffsetSec, beatsPerBar = 4, harmonicEnvelope) => {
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
var paints = typeof document !== "undefined";
/** Hands the thread back for one turn, or does nothing at all where there is nothing to hand it to. */
var yieldToUi = () => paints ? new Promise((resolve) => {
	setTimeout(resolve, 0);
}) : Promise.resolve();
//#endregion
//#region src/services/analysis/beatThis.ts
/** Beat This! runs at 22.05kHz mono, which is also the rate the offline profile decodes at. */
var BEAT_THIS_SAMPLE_RATE = 22050;
var N_FFT = 1024;
var HOP$1 = 441;
BEAT_THIS_SAMPLE_RATE / HOP$1;
var N_MELS = 128;
var F_MIN = 30;
var F_MAX = 11e3;
/** Inside log1p, so the compressed scale matches what the checkpoint saw. */
var LOG_MULTIPLIER = 1e3;
var AMIN = 1e-10;
/** Slaney mel, the torchaudio default - linear to 1kHz, logarithmic above it. */
var hzToMel = (hz) => {
	const fSp = 200 / 3;
	if (hz < 1e3) return hz / fSp;
	return 1e3 / fSp + Math.log(hz / 1e3) / (Math.log(6.4) / 27);
};
var melToHz = (mel) => {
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
var buildFilterbank = () => {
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
/**
* Centre frequency of each of the 128 mel bands, in Hz - where its triangle peaks. Read by the
* beat accents (beatAccents.ts) to split the spectrogram into low / mid / high; the model never sees it.
*/
var melBandCentresHz = () => {
	const melMin = hzToMel(F_MIN);
	const melMax = hzToMel(F_MAX);
	return Array.from({ length: N_MELS }, (_, band) => melToHz(melMin + (melMax - melMin) * (band + 1) / 129));
};
var filterbank = null;
/**
* Periodic Hann, the STFT convention - `size`, not `size - 1`, in the denominator.
*
* Not called `window`: that shadows the global one, and the only symptom is that the model call
* further down silently stops finding the bridge.
*/
var hann = null;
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
var melSpectrogram = async (mono) => {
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
/**
* Merges peaks that landed within `width` frames of each other, keeping their running mean.
*
* The model can fire on two adjacent frames for one beat; taking both would put a phantom beat 20ms
* from a real one, and taking the first would bias every such beat early.
*/
var deduplicate = (peaks, width) => {
	if (!peaks.length) return [];
	const merged = [];
	let mean = peaks[0];
	let count = 1;
	for (let index = 1; index < peaks.length; index += 1) {
		const peak = peaks[index];
		if (peak - mean <= width) {
			count += 1;
			mean += (peak - mean) / count;
		} else {
			merged.push(Math.round(mean));
			mean = peak;
			count = 1;
		}
	}
	merged.push(Math.round(mean));
	return merged;
};
/**
* Beat This!'s own post-processing, which is the point of the paper: no DBN.
*
* A dynamic Bayesian network is what every previous tracker used to turn frame scores into beats,
* and it works by imposing a tempo and a metre - exactly the assumptions our own `estimateDownbeat`
* dies on. Here a beat is simply a local maximum over seven frames that is also positive, which
* imposes nothing at all. Keep it that way: any smoothing added here reintroduces the assumption
* the model was built to avoid.
*/
var beatsFromLogits = (beatLogits, downbeatLogits, fps = 50) => {
	const pick = (logits) => {
		const peaks = [];
		for (let index = 0; index < logits.length; index += 1) {
			const value = logits[index];
			if (!(value > 0)) continue;
			let isPeak = true;
			for (let offset = -3; offset <= 3 && isPeak; offset += 1) {
				const other = index + offset;
				if (other >= 0 && other < logits.length && logits[other] > value) isPeak = false;
			}
			if (isPeak) peaks.push(index);
		}
		return deduplicate(peaks, 1);
	};
	const beats = pick(beatLogits).map((frame) => frame / fps);
	const downbeats = pick(downbeatLogits).map((frame) => frame / fps);
	if (!beats.length) return {
		beats,
		downbeats: []
	};
	const snapped = downbeats.map((time) => {
		let best = beats[0];
		for (const beat of beats) if (Math.abs(beat - time) < Math.abs(best - time)) best = beat;
		return best;
	});
	return {
		beats,
		downbeats: [...new Set(snapped)].sort((a, b) => a - b)
	};
};
/**
* Frames the model will accept in one call. Thirty seconds at 50fps.
*
* Not a batching convenience - the export refuses anything longer, which is how this was found:
* a whole four-minute track returns `invalid expand shape` from inside the attention block, not a
* wrong answer. Chunking is also what the official Python inference does, so it is the only way to
* reproduce the reference output at all.
*/
var MODEL_CHUNK_FRAMES = 1500;
/**
* Frames discarded from each end of every chunk's prediction.
*
* A frame near a chunk edge has only half its context, and the model is a transformer over the
* whole window - so its answer there is worse than the same frame's answer from the neighbouring
* chunk, where it sits in the middle. The chunks overlap by twice this and each keeps only its
* confident middle.
*/
var BORDER_FRAMES = 6;
/** Where each chunk begins, following the reference implementation exactly. */
var chunkStarts = (frames) => {
	const stride = 1488;
	const starts = [];
	for (let start = -6; start < frames - BORDER_FRAMES; start += stride) starts.push(start);
	if (!starts.length) return [-6];
	if (frames > stride) starts[starts.length - 1] = frames - 1494;
	return starts;
};
var splitForModel = (mel) => {
	if (!mel.frames) return [];
	return chunkStarts(mel.frames).map((start) => {
		const from = Math.max(0, start);
		const to = Math.min(start + MODEL_CHUNK_FRAMES, mel.frames);
		const leftPad = Math.max(0, -start);
		const rightPad = Math.max(0, Math.min(BORDER_FRAMES, start + MODEL_CHUNK_FRAMES - mel.frames));
		const frames = leftPad + Math.max(0, to - from) + rightPad;
		const data = new Float32Array(frames * 128);
		if (to > from) data.set(mel.data.subarray(from * 128, to * 128), leftPad * 128);
		return {
			data,
			frames,
			start
		};
	});
};
/**
* Stitches the chunks back into one prediction per frame of the piece.
*
* Earlier chunks win where two overlap, which is the reference's "keep_first". The order matters
* only for the pulled-back last chunk, whose overlap is larger than the border.
*/
var aggregateChunks = (predictions, frames) => {
	const beat = new Float32Array(frames).fill(-1e3);
	const downbeat = new Float32Array(frames).fill(-1e3);
	for (let index = predictions.length - 1; index >= 0; index -= 1) {
		const chunk = predictions[index];
		const wide = chunk.frames >= 12;
		const from = wide ? BORDER_FRAMES : 0;
		const to = wide ? chunk.frames - BORDER_FRAMES : chunk.frames;
		for (let offset = from; offset < to; offset += 1) {
			const target = chunk.start + offset;
			if (target < 0 || target >= frames) continue;
			beat[target] = chunk.beat[offset];
			downbeat[target] = chunk.downbeat[offset];
		}
	}
	return {
		beat,
		downbeat
	};
};
/** Seconds of the tail the outgoing tempo is read over. Matches the profile's own window. */
var OUTRO_WINDOW_SEC = 30;
/** Fewest beats worth fitting a grid to. Below this a median interval is one number, not a tempo. */
var MIN_BEATS = 8;
var modulo$1 = (value, span) => (value % span + span) % span;
var median = (values) => {
	if (!values.length) return NaN;
	const sorted = [...values].sort((a, b) => a - b);
	const middle = sorted.length >> 1;
	return sorted.length % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2;
};
var intervals = (times) => {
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
var gridFromBeats = (grid, options = {}) => {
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
/**
* Whether this build can run the model right now.
*
* Two questions, and answering fewer than both is how a settings page promises something it cannot
* do: the bridge only exists in Electron (a web build is permanently on the built-in estimator and
* should say so rather than appear broken), and the model's weights have to be on disk, which
* `modelCanRun` answers.
*/
var canRunBeatThis = () => {
	if (typeof window === "undefined") return false;
	return typeof window.electron?.runBeatThis === "function" && modelCanRun("beat_this");
};
/**
* The whole Beat This! pass: spectrogram in, beat grid out.
*
* Takes the spectrogram rather than the samples because making one is a second and a half of FFT and
* belongs off this thread, while the line below is an IPC call that cannot leave it. So the caller
* must check `canRunBeatThis` BEFORE paying for a spectrogram - the guard here is a backstop now, not
* the thing that saves the work.
*
* Null whenever the model is not there, which is not an error - the browser build, and any desktop
* install whose weights are missing. Every caller must treat null as "use the estimator you already
* had", the only answer in those environments.
*
* Verified against the official Python inference on thirty tracks from the user's own library:
* beat and downbeat F-measure 1.0000, mean offset 0.00 ms, identical beat counts on every track.
* If that ever stops being true, the cause is in the spectrogram or the chunking above, not here.
*
* `cpuFallback` says whether the CPU may take what the GPU could not, and it is off unless asked for.
* The CPU run (the analysis worker, MNN) is ~0.4-0.7 s a chunk against the GPU's ~0.06: fine for
* automix, which analyses a track minutes before its transition, and far too slow for anything that
* needs the grid while the track is already playing. Such a caller gets null and keeps its estimator.
*/
var analyseBeatGrid = async (mel, { cpuFallback = false, percussive = false, urgency = "background", key } = {}) => {
	if (!canRunBeatThis()) return null;
	const run = cpuFallback && typeof window !== "undefined" ? window.electron?.runBeatThis : void 0;
	if (cpuFallback && typeof run !== "function") return null;
	const chunks = splitForModel(mel);
	if (!chunks.length) return null;
	const request = chunks.map(({ data, frames }) => ({
		data,
		frames
	}));
	const logits = await runBeatThisGpu(request, "beat_this", percussive ? mel : void 0, {
		urgency,
		key
	}) ?? (run ? await run(request) : null);
	if (!logits || logits.beat.length !== chunks.length) {
		await noteModelFailed("beat_this");
		return null;
	}
	const track = aggregateChunks(chunks.map((chunk, index) => ({
		start: chunk.start,
		frames: chunk.frames,
		beat: logits.beat[index],
		downbeat: logits.downbeat[index]
	})), mel.frames);
	const grid = beatsFromLogits(track.beat, track.downbeat);
	grid.beatLogits = track.beat;
	const energy = logits.percussive;
	if (energy) grid.percussive = energy;
	return grid;
};
/**
* What the analysis runs at.
*
* Everything measured here lives well under 11kHz, and decodeAudioData resamples to whatever rate
* the context was created at, so asking for 22.05kHz turns a four-minute track from ~80MB of
* float samples into ~10MB for free - no second render pass, no resampler of our own.
*/
var PROFILE_SAMPLE_RATE = 22050;
var FFT_SIZE = 2048;
var HOP = 512;
/** Onsets live below ~5kHz; above it is mostly cymbal wash, which blurs the beat. */
var FLUX_CEILING_HZ = 5e3;
/** Chroma from C2 up: below it the bins are too wide to tell one semitone from the next. */
var CHROMA_MIN_HZ = 65;
/** Above this it is mostly harmonics and noise, which flatten the profile. */
var CHROMA_MAX_HZ = 2e3;
/** Relative to the track's own loudest frame - a threshold in absolute dBFS would be a guess. */
var SILENCE_BELOW_PEAK_DB = 40;
/** How much of each end the slope is measured over. Long enough to see a fade develop. */
var EDGE_WINDOW_SEC = 10;
/**
* How much of each end decides whether it is "hot".
*
* Deliberately much shorter than the slope window: the question is whether the track is at full
* level *at the moment it stops*, and averaging that over ten seconds of a twelve-second track
* compares the edge against itself and answers yes every time.
*/
var HOT_WINDOW_SEC = 1.5;
/** Within this of the track's own average level, an edge counts as being at full level. */
var HOT_EDGE_DB = 6;
/**
* The band a lead vocal lives in.
*
* Bottom end above the kick and the bass fundamental, top end at the edge of speech - the same
* range a telephone was built around, for the same reason. Everything outside it is mostly other
* instruments, and including it only makes them louder in the answer.
*/
var VOCAL_LOW_HZ = 300;
var VOCAL_HIGH_HZ = 3400;
/** A voice holds. A centred snare or a stab does not, and this is what tells them apart. */
var VOCAL_MIN_SEC = .8;
/** The centre-ness curve is a ratio of two noisy sums; unsmoothed it never holds a threshold. */
var VOCAL_SMOOTH_SEC = .5;
/**
* How far up the track's own range of centre-ness counts as a voice arriving.
*
* A fixed ratio would be a guess about mastering width, which varies more than the thing being
* measured. Halfway between the track's quietest-centred and most-centred moment is a statement
* about THIS mix and needs no such guess.
*/
var VOCAL_RISE = .5;
/**
* Ceiling for the onset envelope the downbeat is read off.
*
* The bar line is marked by the kick drum on essentially all of this music, and the kick is the only
* thing down here. Including anything above it lets the snare - which marks the BACKbeat, the exact
* phase we are trying to rule out - vote on where the "one" is.
*/
var DOWNBEAT_CEILING_HZ = 150;
/** How much of each end gets its own key. Long enough to be a section, short enough to be an end. */
var ENDPOINT_CHROMA_SEC = 20;
/**
* How much of the tail is re-measured for its own tempo.
*
* Mandarin and Cantonese pop routinely ritardando into the last chorus, and a whole-track average
* then puts the grid systematically late exactly where a transition needs it. Thirty seconds is
* three periods of the slowest tempo the estimator will look for, which is its own floor.
*/
var OUTRO_TEMPO_SEC = 30;
/**
* How far the head's own pulse may sit from the track's before its bar line is thrown away.
*
* Not a drift tolerance, and setting it as one would defeat the reading: a song that slows into its
* last chorus is exactly the case the head pass exists for, so a head that disagrees by a few percent
* is the answer, not the error. What has to be caught is a head window that locked onto a subdivision
* instead of the beat, and those land a third or a half away. Ten percent sits in the wide gap between
* the two, well past any performance and well short of a 4:3.
*/
var HEAD_TEMPO_TOLERANCE = .1;
/**
* Frames whose spectrum is this flat are noise, and noise is not a chord.
*
* A kick and a snare are broadband: they pour energy into all twelve chroma bins evenly, dragging every
* key template's correlation towards the same middling number. Dropping the flattest frames is the
* cheapest thing that can be done about the low confidences the key estimate reports.
*/
var CHROMA_MAX_FLATNESS = .28;
/** Positive remainder. `%` is not it for negatives, and every phase folded here can be one. */
var modulo = (value, span) => (value % span + span) % span;
/** Feature rate for the structural analysis. Sections are tens of seconds; frames are wasted here. */
var NOVELTY_BIN_SEC = 1;
/** Half the checkerboard kernel, in bins. Eight seconds total is about two bars either side. */
var NOVELTY_HALF_KERNEL = 4;
/** How far the kernel is allowed to shrink at the ends. Below a bar either side it is guessing. */
var NOVELTY_MIN_KERNEL = 2;
/** A boundary earlier than this is a count-in or a fade-in, not the end of a section. */
var NOVELTY_MIN_SEC = 2;
/** How far above the novelty curve's own mean a peak has to stand to count as a boundary. */
var NOVELTY_SIGMAS = 1;
/**
* Whether `programLoudness` and `peak` were read over the whole track. A head's peak says nothing
* of a louder chorus later, so a song lifted by it can clip.
*/
var programIsWholeTrack = (profile) => !!profile && !profile.partial && !profile.programFromHead;
/** Krumhansl-Schmuckler key profiles: how much each scale degree is used in major and minor. */
var MAJOR_PROFILE = [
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
var MINOR_PROFILE = [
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
var correlate = (a, b) => {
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
var keyFromChroma = (chroma) => {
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
var smooth = (values, window) => {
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
var firstSustained = (centre, hopSec) => {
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
var findBoundaries = (bins, binSec) => {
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
var slopePerSec = (values, hopSec) => {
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
var measureEdges = (levels, hopSec, frameSec = 0) => {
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
var analyseTrack = async (mono, sampleRate, options = {}) => {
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
//#region src/services/automix/analysisOffThread.ts
var worker = null;
/** Set once the worker cannot be had or has failed; from then on everything runs in place. */
var offThreadDeclined = false;
var nextId = 0;
var pending = /* @__PURE__ */ new Map();
/**
* Gives up on the worker for the rest of the session.
*
* All three ways here are permanent for the life of the page - no `Worker` constructor, a module the
* bundler could not give the worker, a runtime error inside it - so retrying only pays the
* construction cost again per track to reach the same place.
*/
var decline = (why) => {
	if (!offThreadDeclined) console.warn(`[Automix] analysing on the main thread instead: ${why}`);
	offThreadDeclined = true;
	worker?.terminate();
	worker = null;
	for (const settle of pending.values()) settle({
		id: -1,
		error: why
	});
	pending.clear();
};
var ensureWorker = () => {
	if (offThreadDeclined) return null;
	if (worker) return worker;
	if (typeof Worker === "undefined") {
		offThreadDeclined = true;
		return null;
	}
	try {
		worker = new Worker(new URL(
			/* @vite-ignore */
			new URL("automixAnalysis.worker-eoM3zO-H.js", import.meta.url).href,
			"" + import.meta.url
		), { type: "module" });
	} catch (error) {
		decline(String(error));
		return null;
	}
	worker.onmessage = (event) => {
		const settle = pending.get(event.data.id);
		if (!settle) return;
		pending.delete(event.data.id);
		settle(event.data);
	};
	worker.onerror = (event) => decline(event.message || "worker error");
	return worker;
};
var send = (message) => {
	const active = ensureWorker();
	if (!active) return null;
	const id = nextId += 1;
	return new Promise((resolve) => {
		pending.set(id, resolve);
		try {
			active.postMessage({
				...message,
				id
			});
		} catch (error) {
			pending.delete(id);
			decline(String(error));
			resolve({
				id,
				error: String(error)
			});
		}
	});
};
/** The spectrogram Beat This! is fed. Identical to `melSpectrogram`, computed elsewhere. */
var melSpectrogramOffThread = async (mono) => {
	const reply = await send({
		kind: "mel",
		mono
	});
	if (reply && !reply.error) return reply.result;
	return melSpectrogram(mono);
};
/** One track measured. Identical to `analyseTrack`, computed elsewhere. */
var analyseTrackOffThread = async (mono, sampleRate, options = {}) => {
	const reply = await send({
		kind: "profile",
		mono,
		sampleRate,
		options
	});
	if (reply && !reply.error) return reply.result;
	return analyseTrack(mono, sampleRate, options);
};
/**
* A whole track's BS.1770 loudness and peak. Identical to `measureProgramLoudness`, computed elsewhere:
* on a four-minute track at the analysis rate it is about 350 ms, too long for the thread that paints.
*/
var measureProgramLoudnessOffThread = async (mid, side, sampleRate) => {
	const reply = await send({
		kind: "loudness",
		mid,
		side,
		sampleRate
	});
	if (reply && !reply.error) return reply.result;
	return measureProgramLoudness(mid, side, sampleRate);
};
//#endregion
//#region src/services/analysis/drumHitPicking.ts
/** The rise window around a frame, at 50 fps - the same as beatAccents.ts. */
var PEAK_BEFORE = 1;
var PEAK_AFTER = 2;
var BASE_FROM = 6;
var BASE_TO = 2;
var HIT_TOP = .99;
var HIT_ONSET_FLOOR = .15;
var PEAK_HALF = 3;
var MIN_HIT_GAP = .09;
var KICK_MAX_HZ = 150;
var SNARE_MAX_HZ = 4e3;
var HAT_MIN_HZ = 6e3;
/** ...where the mix is louder than this share of its median window (silence and fades left out)... */
var SHARE_AUDIBLE = .05;
/** ...a window having drums when the stem holds at least this share of its energy (about -15 dB). */
var DRUMS_PLAYING_SHARE = .03;
/** A track whose drums play in less than this share of its audible windows is drumless. */
var DRUMLESS_COVERAGE = .08;
/**
* The last frames of the head are left out of a pick: a peak there may be beaten by one just after it
* (PEAK_HALF, MIN_HIT_GAP), and a rise needs PEAK_AFTER frames past it.
*/
var liveTailFrames = () => 5 + Math.ceil(MIN_HIT_GAP * 50);
var quantile = (values, q) => {
	if (!values.length) return 0;
	const sorted = [...values].sort((a, b) => a - b);
	return sorted[Math.min(sorted.length - 1, Math.floor(q * sorted.length))];
};
/** Per frame, the mean of the drum mel's bands centred in [fromHz, toHz). */
var bandTrack = (mel, fromHz, toHz) => {
	const bands = melBandCentresHz().map((hz, band) => hz >= fromHz && hz < toHz ? band : -1).filter((band) => band >= 0);
	const out = new Float32Array(mel.frames);
	for (let frame = 0; frame < mel.frames; frame += 1) {
		let sum = 0;
		for (const band of bands) sum += mel.data[frame * 128 + band];
		out[frame] = bands.length ? sum / bands.length : 0;
	}
	return out;
};
var riseAt = (track, frame) => {
	let peak = 0;
	for (let at = frame - PEAK_BEFORE; at <= frame + PEAK_AFTER; at += 1) if (at >= 0 && at < track.length) peak = Math.max(peak, track[at]);
	let base = 0;
	let count = 0;
	for (let at = frame - BASE_FROM; at <= frame - BASE_TO; at += 1) if (at >= 0 && at < track.length) {
		base += track[at];
		count += 1;
	}
	return Math.max(0, peak - (count ? base / count : 0));
};
/** A band's rise per frame as a share of its loud hits, capped at 1. */
var riseShares = (track) => {
	const rise = new Float32Array(track.length);
	for (let frame = 0; frame < track.length; frame += 1) rise[frame] = riseAt(track, frame);
	const loud = rise.filter((value) => value > 0).sort();
	const top = (loud.length ? loud[Math.min(loud.length - 1, Math.floor(HIT_TOP * loud.length))] : 0) || 1;
	return rise.map((value) => Math.min(1, value / top));
};
/** A drum stem spectrogram's kick, snare and hat bands per frame. */
var drumBandTracks = (mel) => [
	bandTrack(mel, 0, KICK_MAX_HZ),
	bandTrack(mel, KICK_MAX_HZ, SNARE_MAX_HZ),
	bandTrack(mel, HAT_MIN_HZ, Infinity)
];
/** The hits of the first `frames` frames of a drum stem's three bands. */
var pickBandHits = (tracks, frames) => {
	const bands = tracks.map((track) => riseShares(track.subarray(0, frames)));
	const top = new Float32Array(frames);
	const kindOf = new Uint8Array(frames);
	for (let frame = 0; frame < frames; frame += 1) for (let kind = 0; kind < bands.length; kind += 1) if (bands[kind][frame] > top[frame]) {
		top[frame] = bands[kind][frame];
		kindOf[frame] = kind;
	}
	const times = [];
	const strengths = [];
	const kinds = [];
	for (let frame = 0; frame < frames; frame += 1) {
		const share = top[frame];
		if (share < HIT_ONSET_FLOOR) continue;
		let peak = true;
		for (let at = Math.max(0, frame - PEAK_HALF); at <= Math.min(frames - 1, frame + PEAK_HALF) && peak; at += 1) if (top[at] > share || top[at] === share && at < frame) peak = false;
		if (!peak) continue;
		const time = frame / 50;
		const last = times.length - 1;
		if (last >= 0 && time - times[last] < MIN_HIT_GAP) {
			if (share > strengths[last]) {
				times[last] = time;
				strengths[last] = share;
				kinds[last] = kindOf[frame];
			}
			continue;
		}
		times.push(time);
		strengths.push(share);
		kinds.push(kindOf[frame]);
	}
	return {
		times: Float64Array.from(times),
		strengths: Float32Array.from(strengths),
		kinds: Uint8Array.from(kinds)
	};
};
var energyFrames = (signal) => {
	const out = new Float32Array(Math.ceil(signal.length / 441));
	for (let at = 0; at < signal.length; at += 1) out[Math.floor(at / 441)] += signal[at] * signal[at];
	return out;
};
/**
* How much of the track the drums play in: of the SHARE_WINDOW windows where the mix is audible, the
* share whose stem holds DRUMS_PLAYING_SHARE of the energy. 0 for a silent track.
*/
var drumCoverage = (drumEnergy, mixEnergy) => {
	const windows = [];
	for (let from = 0; from < mixEnergy.length; from += 25) {
		let drum = 0;
		let mix = 0;
		for (let at = from; at < Math.min(mixEnergy.length, from + 25); at += 1) {
			drum += drumEnergy[at] ?? 0;
			mix += mixEnergy[at];
		}
		windows.push({
			drum,
			mix
		});
	}
	const floor = quantile(windows.map((window) => window.mix), .5) * SHARE_AUDIBLE;
	const audible = windows.filter((window) => window.mix > floor && window.mix > 0);
	if (!audible.length) return 0;
	return audible.filter((window) => window.drum >= DRUMS_PLAYING_SHARE * window.mix).length / audible.length;
};
var isDrumAnalysis = (value) => {
	const entry = value;
	return Boolean(entry?.hits?.times instanceof Float64Array && entry.hits.strengths instanceof Float32Array && entry.hits.kinds instanceof Uint8Array && entry.drumEnergy instanceof Float32Array && entry.mixEnergy instanceof Float32Array);
};
//#endregion
//#region src/services/analysis/drumHitStream.ts
/** The stem's rate: a spectrogram frame every STEM_RATE / BEAT_THIS_FPS (882) of its samples. */
var STEM_RATE$2 = 44100;
/**
* Frames read and thrown away on either side of a stretch (80 ms): more than the STFT's half window
* (512 samples at 22.05 kHz, 23 ms) plus the resampler's filter.
*/
var MARGIN_FRAMES = 4;
/** The first stem sample a stream with `done` final frames reads again on its next stretch. */
var streamNeedsFrom = (done) => Math.max(0, done - MARGIN_FRAMES) * (STEM_RATE$2 / 50);
var createDrumBandStream = (total, steps, from) => {
	const frameSamples = STEM_RATE$2 / 50;
	const frames = Math.floor(Math.ceil(total / 2) / (frameSamples / 2)) + 1;
	const bands = [
		new Float32Array(frames),
		new Float32Array(frames),
		new Float32Array(frames)
	];
	let done = 0;
	if (from) {
		if (from.done > frames || from.bands.some((band) => band.length < from.done || band.length > frames)) throw new Error(`drum band stream: cannot carry on from ${from.done} frames of ${from.bands.map((band) => band.length).join("/")} into ${frames}`);
		from.bands.forEach((band, index) => bands[index].set(band));
		done = from.done;
	}
	return {
		frames,
		bands,
		get done() {
			return done;
		},
		advance: async (drums, final, end) => {
			const target = end ? frames : Math.min(frames, Math.floor(final / frameSamples) - MARGIN_FRAMES + 1);
			if (target <= done) return;
			const first = Math.max(0, done - MARGIN_FRAMES);
			const from = first * frameSamples;
			const to = end ? total : (target - 1 + MARGIN_FRAMES) * frameSamples;
			const read = steps.bands(await steps.mel(await steps.resample(drums.subarray(from, to))));
			for (let frame = done; frame < target; frame += 1) {
				const at = frame - first;
				for (let band = 0; band < 3; band += 1) bands[band][frame] = read[band][at] ?? 0;
			}
			done = target;
		}
	};
};
//#endregion
//#region src/services/analysis/stemRange.ts
/** htdemucs' sources in its order, as the stems come back. */
var STEM_SOURCES = [
	"drums",
	"bass",
	"other",
	"vocals"
];
/** Where each segment starts, for a track of `total` samples: a step of three quarters of a segment. */
var stemSegmentStarts = (total, segment = HTDEMUCS_GPU_SEGMENT) => {
	const stride = segment - Math.floor(segment / 4);
	const count = Math.max(1, Math.ceil(total / stride));
	const starts = [];
	for (let c = 0; c < count; c += 1) {
		const start = c * stride;
		if (start >= total && c > 0) break;
		starts.push(start);
	}
	return starts;
};
/** The triangular overlap-add window of htdemucs.cjs `buildWindow`, for one segment. */
var stemSegmentWindow = (segment) => {
	const overlap = Math.floor(segment / 4);
	const win = new Float32Array(segment).fill(1);
	for (let i = 0; i < overlap; i += 1) {
		const ramp = i / (overlap - 1);
		win[i] = ramp;
		win[segment - 1 - i] = ramp;
	}
	return win;
};
/** The indices of the segments that reach into [from, to). */
var segmentsOver = (total, from, to, segment = HTDEMUCS_GPU_SEGMENT) => {
	const starts = stemSegmentStarts(total, segment);
	const out = [];
	starts.forEach((start, index) => {
		if (start < to && start + segment > from) out.push(index);
	});
	return out;
};
/** The segments kept, across tracks: some 17 segments' four stems. */
var MAX_BYTES$1 = 100663296;
var kept$1 = /* @__PURE__ */ new Map();
var keptBytes$1 = 0;
/** Segments being separated, by segment key: a second caller joins rather than runs it again. */
var separating = /* @__PURE__ */ new Map();
/** The stretches automix wants, by key: [from, to) in samples. */
var wanted = /* @__PURE__ */ new Map();
var segmentKey = (key, index) => `${key}#${index}`;
var bytesOf = (stems) => {
	const buffers = /* @__PURE__ */ new Set();
	stems.forEach((stem) => {
		buffers.add(stem.left.buffer);
		buffers.add(stem.right.buffer);
	});
	let bytes = 0;
	buffers.forEach((buffer) => {
		bytes += buffer.byteLength;
	});
	return bytes;
};
/**
* The drums alone, in buffers of their own. A view of the readback kept the other three stems alive
* with it: found in the app (2026-10-18), 68 drums-only segments counted as 94 MB held 374 MB.
*/
var drumsOnly = (stems) => [{
	left: stems[0].left.slice(),
	right: stems[0].right.slice()
}];
var keep$2 = (id, stems, total) => {
	const previous = kept$1.get(id);
	if (previous) {
		keptBytes$1 -= previous.bytes;
		kept$1.delete(id);
	}
	const entry = {
		stems,
		bytes: bytesOf(stems),
		total
	};
	kept$1.set(id, entry);
	keptBytes$1 += entry.bytes;
	while (keptBytes$1 > MAX_BYTES$1) {
		const oldest = kept$1.keys().next().value;
		if (oldest === void 0) break;
		keptBytes$1 -= kept$1.get(oldest).bytes;
		kept$1.delete(oldest);
	}
};
var drop = (id) => {
	const found = kept$1.get(id);
	if (!found) return;
	keptBytes$1 -= found.bytes;
	kept$1.delete(id);
};
/** Whether the drum hits of a key may still be separated, so its drums are worth keeping. */
var drumsWanted = () => true;
/** Told the first time drums are kept for a key, so the drum hits can see whether they are stored. */
var drumsKept = () => void 0;
var setStemDrumsKeptListener = (listener) => {
	drumsKept = listener;
};
/**
* Says for which keys the drum hits may still run (see the header); the drums kept for a key it now
* says no to are dropped at once.
*/
var setStemDrumsWanted = (test) => {
	drumsWanted = test;
	for (const [id, entry] of [...kept$1]) if (entry.stems.length === 1 && !drumsWanted(id.slice(0, id.lastIndexOf("#")))) drop(id);
};
/** Drops the drums kept for `key` (its drum hits are in: nothing will read them). */
var dropStemDrums = (key) => {
	for (const [id, entry] of [...kept$1]) if (entry.stems.length === 1 && id.slice(0, id.lastIndexOf("#")) === key) drop(id);
};
/** A kept segment's stems (all four, or the drums alone), marked as just used; null when not kept. */
var peekStemSegment = (key, index, total) => {
	const id = segmentKey(key, index);
	const found = kept$1.get(id);
	if (!found || total !== void 0 && found.total !== total) return null;
	kept$1.delete(id);
	kept$1.set(id, found);
	return found.stems;
};
/** Whether a wanted stretch takes in segment `index`, leaving out one want of `except` (the caller's own). */
var inWantedRange = (key, index, total, except) => {
	let skipped = false;
	return (wanted.get(key) ?? []).some((range) => {
		if (except && !skipped && range.from === except.from && range.to === except.to && range.total === total) {
			skipped = true;
			return false;
		}
		return range.total === total && segmentsOver(total, range.from, range.to).includes(index);
	});
};
/**
* One segment of `key` (a track of `total` samples): from the cache, or separated now on the GPU
* from `inLeft`/`inRight` (the segment's input, zero-padded past the end, exactly
* HTDEMUCS_GPU_SEGMENT long). Kept for the others as the header says. Null when the GPU cannot.
*/
var separateStemSegment = async (key, index, total, inLeft, inRight, by, options, own) => {
	const cached = key ? peekStemSegment(key, index, total) : null;
	if (cached && (by === "drums" || cached.length === STEM_SOURCES.length)) return cached;
	const id = key ? segmentKey(key, index) : null;
	const running = id ? separating.get(id) : void 0;
	if (running) {
		const joined = await running;
		if (joined && (by === "drums" || joined.length === STEM_SOURCES.length)) return joined;
	}
	const run = (async () => {
		const result = await runHtdemucsGpu(inLeft, inRight, {
			...options,
			key: options.key ?? key
		});
		if (!result) return null;
		return result.stems ?? [{
			left: result.left,
			right: result.right
		}];
	})();
	if (id) separating.set(id, run);
	let stems;
	try {
		stems = await run;
	} finally {
		if (id && separating.get(id) === run) separating.delete(id);
	}
	if (!stems) return null;
	if (key && id) {
		if (inWantedRange(key, index, total, own) && stems.length === STEM_SOURCES.length) keep$2(id, stems, total);
		else if (by === "stems" && drumsWanted(key) && gpuStemsOnScreenUsable()) {
			keep$2(id, drumsOnly(stems), total);
			drumsKept(key);
		}
	}
	return stems;
};
//#endregion
//#region src/services/analysis/stemPass.ts
/** How often a pass whose readers are all held asks again. */
var HELD_POLL_MS = 200;
/** The first sample of a stem whole for a reader starting at segment `from`: where the segment before it ends. */
var stemWholeFrom = (total, from, segment = HTDEMUCS_GPU_SEGMENT) => {
	if (from <= 0) return 0;
	const starts = stemSegmentStarts(total, segment);
	return Math.min(total, starts[Math.min(from, starts.length) - 1] + segment);
};
/** A window for a reader from segment `from` on that reads `keepBefore` samples behind what is final again. */
var movingStemWindow = (total, from, keepBefore, segment = HTDEMUCS_GPU_SEGMENT) => {
	const starts = stemSegmentStarts(total, segment);
	return {
		samples: new Float32Array(segment + keepBefore),
		base: starts[Math.min(from, starts.length - 1)]
	};
};
/** A fresh reader's state from segment `from` on: its stem is divided from where it is whole. */
var startStemReader = (total, from = 0, segment = HTDEMUCS_GPU_SEGMENT) => ({
	next: from,
	divided: stemWholeFrom(total, from, segment)
});
/**
* The overlap-add weight at sample `at` of segment `index`, for `at` before the next segment starts:
* the window of the segment before (while it still reaches), then this one's (see the header).
*/
var weightAt = (at, index, starts, win, segment) => {
	const before = index > 0 && at < starts[index - 1] + segment ? win[at - starts[index - 1]] : 0;
	return Math.fround(before + win[at - starts[index]]);
};
/** Moves a window on to start at `keep`: what is before it is let go. */
var moveWindow = (window, keep) => {
	const by = keep - window.base;
	if (by <= 0) return;
	window.samples.copyWithin(0, by);
	window.samples.fill(0, window.samples.length - by);
	window.base = keep;
};
/** Lays segment `index`'s stem into a reader's window and divides what is now final; answers `final`. */
var layInto = (reader, stem, index, n, starts, win, segment, total) => {
	const start = starts[index];
	const { samples, base } = reader.window;
	if (start < base || start + n - base > samples.length) throw new Error(`stem window: segment ${index} at ${start} outside ${base}+${samples.length}`);
	if (reader.channel) {
		const from = reader.channel === "left" ? stem.left : stem.right;
		for (let i = 0; i < n; i += 1) samples[start - base + i] += from[i] * win[i];
	} else for (let i = 0; i < n; i += 1) samples[start - base + i] += (stem.left[i] + stem.right[i]) / 2 * win[i];
	if (reader.divided > start) samples.fill(0, 0, Math.min(samples.length, reader.divided - base));
	const final = index + 1 < starts.length ? starts[index + 1] : total;
	for (let i = Math.max(reader.divided, start); i < final; i += 1) samples[i - base] /= Math.max(weightAt(i, index, starts, win, segment), 1e-8);
	reader.divided = Math.max(reader.divided, final);
	reader.next = index + 1;
	return final;
};
/**
* Runs the segments `readers()` need over a stereo 44.1 kHz track (see the header): true once none is
* left, false as soon as `keepGoing` says no (asked before each) or a segment cannot be separated.
* With the track's analysis `key`, segments are shared with automix through stemRange.ts.
* `stillFed`, asked just before each reader is fed (another's `read` may have let it go meanwhile),
* keeps a reader let go from being fed after its owner answered; unlike `readers()` it has no effects.
*/
var runStemPass = async ({ left, right, readers, keepGoing = () => true, stillFed = () => true, key, urgency = "onScreen" }) => {
	const segment = HTDEMUCS_GPU_SEGMENT;
	const total = left.length;
	const win = stemSegmentWindow(segment);
	const starts = stemSegmentStarts(total, segment);
	const inLeft = new Float32Array(segment);
	const inRight = new Float32Array(segment);
	for (;;) {
		const unfinished = readers().filter((reader) => reader.next < starts.length);
		if (!unfinished.length) return true;
		if (!keepGoing()) return false;
		const held = new Set(unfinished.filter((reader) => reader.held?.()));
		const leads = unfinished.filter((reader) => reader.paces);
		const limit = leads.length ? Math.min(...leads.map((reader) => held.has(reader) ? reader.next - 1 : reader.next)) : Infinity;
		const waiting = unfinished.filter((reader) => !held.has(reader) && (reader.paces || reader.next <= limit));
		if (!waiting.length) {
			await new Promise((resolve) => setTimeout(resolve, HELD_POLL_MS));
			continue;
		}
		const urgent = waiting.filter((reader) => reader.urgent?.());
		const first = urgent.length ? urgent : waiting;
		const index = Math.min(...first.map((reader) => reader.next));
		const start = starts[index];
		const n = Math.min(segment, total - start);
		inLeft.fill(0);
		inRight.fill(0);
		inLeft.set(left.subarray(start, start + n));
		inRight.set(right.subarray(start, start + n));
		const group = waiting.filter((reader) => reader.next === index);
		const stems = await separateStemSegment(key, index, total, inLeft, inRight, group.every((reader) => reader.source === "drums") ? "drums" : "pass", {
			urgency,
			stillWanted: keepGoing,
			unitsLeft: starts.length - index
		});
		if (!stems) return false;
		const now = readers();
		for (const reader of group) {
			if (!now.includes(reader) || !stillFed(reader)) continue;
			const stem = stems[STEM_SOURCES.indexOf(reader.source)];
			if (!stem) return false;
			const final = layInto(reader, stem, index, n, starts, win, segment, total);
			const needed = await reader.read(final, final >= total);
			moveWindow(reader.window, Math.min(final, typeof needed === "number" ? needed : final));
		}
	}
};
//#endregion
//#region src/services/analysis/drumStem.ts
/** Where each segment starts, for a track of `total` samples: a step of three quarters of a segment. */
var drumStemSegments = (total, segment = HTDEMUCS_GPU_SEGMENT) => stemSegmentStarts(total, segment);
/** A fresh progress for a track of `total` samples. */
var startDrumStem = (total) => ({
	drums: new Float32Array(total),
	next: 0,
	divided: 0
});
//#endregion
//#region src/services/playbackRecovery/mediaCacheGuard.ts
var MIN_CACHEABLE_AUDIO_BYTES = 16384;
var NON_AUDIO_CONTENT_TYPE = /^(text\/|application\/(json|xml|xhtml))|html/i;
/** 下载结果是否像一段可以缓存的音频：HTTP 成功、不是文本 / JSON / HTML、且不小于 16 KiB。 */
var isCacheableAudioResponse = (response, blob) => {
	if (!response.ok) return false;
	const contentType = response.headers?.get("content-type") || blob.type || "";
	if (NON_AUDIO_CONTENT_TYPE.test(contentType)) return false;
	return blob.size >= MIN_CACHEABLE_AUDIO_BYTES;
};
//#endregion
//#region src/services/wholeSongCheck.ts
var NOT_THE_SONG_SHARE = .5;
var WHOLE_SONG_SHARE = .9;
var STORE_CEILING_MS = 5e3;
var PREVIEW_CLIP = "a preview clip, as its provider said";
/**
* The play length of an audio file in seconds, read from its header by an element that never
* sounds. Null where it cannot be told: no Audio here, a file the element cannot read, a header
* that names no length, no answer within `ceilingMs`.
*/
var readPlayLength = (blob, ceilingMs) => {
	if (typeof Audio === "undefined") return Promise.resolve(null);
	return new Promise((resolve) => {
		const audio = new Audio();
		const url = URL.createObjectURL(blob);
		const finish = (seconds) => {
			clearTimeout(ceiling);
			audio.onloadedmetadata = null;
			audio.onerror = null;
			audio.removeAttribute("src");
			audio.load();
			URL.revokeObjectURL(url);
			resolve(seconds);
		};
		const ceiling = setTimeout(() => finish(null), ceilingMs);
		audio.onloadedmetadata = () => finish(Number.isFinite(audio.duration) ? audio.duration : null);
		audio.onerror = () => finish(null);
		audio.preload = "metadata";
		audio.src = url;
	});
};
var statedLengthOf = (song) => song.durationMs > 0 ? song.durationMs / 1e3 : null;
/** Holds a play length already known (a media element's, an analysis's) against `song`. */
var holdPlayLength = (song, playLength) => {
	const statedLength = statedLengthOf(song);
	const known = playLength !== null && Number.isFinite(playLength) && playLength > 0 ? playLength : null;
	return {
		verdict: known === null || statedLength === null ? "unproven" : known >= statedLength * WHOLE_SONG_SHARE ? "whole" : known < statedLength * NOT_THE_SONG_SHARE ? "clip" : "unproven",
		playLength: known,
		statedLength
	};
};
/** Holds `blob` against `song`. A song that states no length has nothing to be held against: its file's header is not read. */
var measureSongAudio = async (song, blob, ceilingMs) => holdPlayLength(song, statedLengthOf(song) === null ? null : await readPlayLength(blob, ceilingMs));
var inSeconds = (seconds) => seconds === null ? "unknown" : `${seconds.toFixed(1)}s`;
/** The two lengths, as a log line gives them. */
var describeSongAudioLength = ({ playLength, statedLength }) => `play length ${inSeconds(playLength)}, stated length ${inSeconds(statedLength)}`;
/**
* The half of the rule that needs no file: a URL its provider handed out as a preview clip. Asked
* before a download, so that a clip is not fetched only to be refused.
*/
var whyPreviewClip = (src) => src && omni.isPreviewAudioSource(src) ? PREVIEW_CLIP : null;
/** Why a file of this length is not the song, for a log line. */
var notTheSongWhy = (length) => `shorter than half the song: ${describeSongAudioLength(length)}`;
/**
* Whether `blob`, fetched from `src`, may be stored as `song`'s audio. `writesOver`: a copy of the
* song is on disk, and the file would take its place.
* - A URL its provider handed out as a preview clip: never.
* - A file proven not to be the song (under half its length): never, also where there is no copy.
* - Any other file: where there is no copy, yes, as always. Over a copy, only one proven to be the
*   whole song: nothing less proves it better than what is there.
*/
var mayStoreSongAudio = async (song, src, blob, writesOver) => {
	const preview = whyPreviewClip(src);
	if (preview) return {
		store: false,
		why: preview
	};
	const length = await measureSongAudio(song, blob, STORE_CEILING_MS);
	if (length.verdict === "whole" || length.verdict === "unproven" && !writesOver) return { store: true };
	return {
		store: false,
		why: length.verdict === "clip" ? notTheSongWhy(length) : `not proven to be the whole song: ${describeSongAudioLength(length)}`
	};
};
/**
* Why a result measured from `blob` (fetched from `src`, or read from the media cache: null) may not
* be kept as `song`'s, or null where it may. The same rule as storing the file where there is no
* copy: a URL marked as a preview clip, or a file under half the song's length, is not the song;
* any other file is taken for it.
*/
var whyNotTheSong = async (song, src, blob) => {
	const preview = whyPreviewClip(src);
	if (preview) return preview;
	const length = await measureSongAudio(song, blob, STORE_CEILING_MS);
	return length.verdict === "clip" ? notTheSongWhy(length) : null;
};
/** `whyNotTheSong` for audio whose play length is known already: what a deck played from `src`, or a stored analysis (`src` null). */
var whyNotTheSongPlayed = (song, src, playLength) => {
	const preview = whyPreviewClip(src);
	if (preview) return preview;
	const length = holdPlayLength(song, playLength);
	return length.verdict === "clip" ? notTheSongWhy(length) : null;
};
//#endregion
//#region src/services/analysis/trackAudio.ts
var localFileReader = null;
/** A blob: or file: URL, or any non-online source, is already on this machine: reading it is free. */
var isLocalAudioUrl = (song, audioUrl) => audioUrl.startsWith("blob:") || audioUrl.startsWith("file:") || getPlaybackSourceRef(song).kind !== "online";
/**
* Reads a track's bytes from what is already here: the playback representation, the media cache,
* a local URL, the local file's handle. Never an online track's download.
*/
var readLocalTrackBytes = async (song, { representation, audioUrl, readLocalFile, mayReadOnlineUrl }) => {
	if (representation) try {
		const response = await fetch(representation.url);
		if (!response.ok) throw new Error(`representation responded ${response.status}`);
		return { bytes: await response.arrayBuffer() };
	} catch (error) {
		console.warn("[Analysis] could not read the playback representation", error);
		return { skipped: "the playback representation could not be read" };
	}
	const cached = await getCachedSongAudioBlob(song);
	if (cached) {
		const notTheSong = await whyNotTheSong(song, null, cached);
		if (notTheSong) return { skipped: `the copy in the media cache is ${notTheSong}` };
		return { bytes: await cached.arrayBuffer() };
	}
	if (audioUrl && isLocalAudioUrl(song, audioUrl)) try {
		const response = await fetch(audioUrl);
		if (!response.ok) throw new Error(`local source responded ${response.status}`);
		if (!audioUrl.startsWith("blob:") && !audioUrl.startsWith("file:")) {
			const blob = await response.blob();
			if (!isCacheableAudioResponse(response, blob)) return { skipped: "the library server did not answer with audio" };
			return { bytes: await blob.arrayBuffer() };
		}
		return { bytes: await response.arrayBuffer() };
	} catch (error) {
		console.warn("[Analysis] could not read a local track", error);
		return { skipped: "the local file could not be read" };
	}
	if (audioUrl && mayReadOnlineUrl && await mayReadOnlineUrl(audioUrl)) try {
		const response = await fetch(audioUrl);
		if (!response.ok) throw new Error(`kept file responded ${response.status}`);
		const blob = await response.blob();
		const notTheSong = await whyNotTheSong(song, audioUrl, blob);
		if (notTheSong) return { skipped: `the file its provider keeps is ${notTheSong}` };
		return { bytes: await blob.arrayBuffer() };
	} catch (error) {
		console.warn("[Analysis] could not read a file its provider keeps", error);
		return { skipped: "the file its provider keeps could not be read" };
	}
	const read = readLocalFile ?? (() => readLocalTrackFile(song));
	if (!readLocalFile && !canReadLocalTrackFile(song)) return null;
	const bytes = await read();
	return bytes ? { bytes } : { skipped: "not cached, and no file or URL to read it from" };
};
var canReadLocalTrackFile = (song) => Boolean(localFileReader) && getPlaybackSourceRef(song).kind === "local";
/** A local track's file, read off its own handle (the registered reader); null for any other song. */
var readLocalTrackFile = async (song) => canReadLocalTrackFile(song) ? localFileReader(song) : null;
/**
* Decodes straight to an analysis rate.
*
* decodeAudioData resamples to the context's own sample rate, so a context created at 22.05kHz
* does the downsampling in the decoder - no render pass, no resampler here, and a four-minute
* track lands as ~10MB of floats instead of ~80MB.
*/
var decodeAtRate = async (bytes, sampleRate) => {
	if (typeof window === "undefined") return null;
	const OfflineContext = window.OfflineAudioContext || window.webkitOfflineAudioContext;
	if (!OfflineContext) return null;
	try {
		return await new OfflineContext(1, 1, sampleRate).decodeAudioData(bytes);
	} catch (error) {
		console.warn("[Analysis] could not decode a track", error);
		return null;
	}
};
/**
* Splits a decode into mid and side.
*
* Mid - (L+R)/2 - is the mono sum every other measurement wants. Side - (L-R)/2 - is what is left
* when the two channels cancel: everything the mix placed off-centre. Keeping it is what makes a voice
* findable - lead vocals are panned dead centre on essentially every commercial master, so they live
* almost entirely in mid and almost not at all in side. Cancelling one against the other is the same
* arithmetic karaoke machines have used to drop the lead vocal for decades.
*
* Null side for a mono file: no two channels to cancel, so the question cannot be asked.
*/
var toMidSide = (buffer) => {
	const left = buffer.getChannelData(0);
	if (buffer.numberOfChannels < 2) return {
		mid: Float32Array.from(left),
		side: null
	};
	const right = buffer.getChannelData(1);
	const mid = new Float32Array(buffer.length);
	const side = new Float32Array(buffer.length);
	for (let index = 0; index < mid.length; index += 1) {
		mid[index] = (left[index] + right[index]) / 2;
		side[index] = (left[index] - right[index]) / 2;
	}
	return {
		mid,
		side
	};
};
//#endregion
//#region src/services/analysis/trackBytes.ts
/** The bytes kept, across tracks. A few tracks' files: enough for the current and the next. */
var MAX_BYTES = 67108864;
/** Untouched this long (nothing kept or read), the bytes go: no analyser has asked for a while. */
var IDLE_MS = 9e5;
var kept = /* @__PURE__ */ new Map();
var keptBytes = 0;
var idleTimer = null;
/** Pushes the idle release back; called on every keep and read. */
var touch = () => {
	if (idleTimer) clearTimeout(idleTimer);
	idleTimer = setTimeout(() => {
		idleTimer = null;
		if (kept.size) console.info(`[TrackAudio] shared bytes released (idle ${IDLE_MS / 6e4} min), ${(keptBytes / 1048576).toFixed(1)} MB back`);
		kept.clear();
		keptBytes = 0;
	}, IDLE_MS);
};
var reading = /* @__PURE__ */ new Map();
var decoding = /* @__PURE__ */ new Map();
/** When each key was last decoded, for the log line: how far apart the analysers ask. */
var lastDecodedAt = /* @__PURE__ */ new Map();
var MAX_DECODE_TIMES = 64;
/** Whether bytes this long would be kept at all. */
var trackBytesFit = (byteLength) => byteLength > 0 && byteLength <= MAX_BYTES;
var keep$1 = (key, bytes) => {
	if (!trackBytesFit(bytes.byteLength)) return;
	touch();
	const previous = kept.get(key);
	if (previous) {
		keptBytes -= previous.byteLength;
		kept.delete(key);
	}
	kept.set(key, bytes);
	keptBytes += bytes.byteLength;
	while (keptBytes > MAX_BYTES) {
		const oldest = kept.keys().next().value;
		if (oldest === void 0) break;
		keptBytes -= kept.get(oldest).byteLength;
		kept.delete(oldest);
	}
};
/** A copy of the kept bytes of `key`, or null; marks them as just used. */
var peekTrackBytes = (key) => {
	const found = kept.get(key);
	if (!found) return null;
	touch();
	kept.delete(key);
	kept.set(key, found);
	return found.slice(0);
};
/** As `putTrackBytes`, for a copy the caller made for this and no longer touches: kept as it is. */
var giveTrackBytes = (key, bytes) => {
	keep$1(key, bytes);
};
/**
* The bytes of `key`: the kept ones, the run in flight joined, or `read` now - kept when it answers.
* A null answer is not remembered: a later caller reads again. Each caller gets its own copy.
*
* The analysers read by different rules (stem separation reads a file its provider keeps, 智能动感模式
* reads the stream playback resolved), so a run joined that answers null is not this caller's
* answer: its own `read` runs then. Found by review: the stems joined a beat FX stream read that
* failed, parked, and missed the provider's wake-up that had already fired.
*/
var loadTrackBytes = async (key, read) => {
	const found = peekTrackBytes(key);
	if (found) return {
		bytes: found,
		source: "kept"
	};
	const running = reading.get(key);
	if (running) {
		const bytes = await running;
		if (bytes) return {
			bytes: bytes.slice(0),
			source: "joined"
		};
		const own = await read();
		if (own) keep$1(key, own.slice(0));
		return {
			bytes: own,
			source: "read"
		};
	}
	const run = read().then((bytes) => {
		if (bytes) keep$1(key, bytes.slice(0));
		return bytes;
	});
	reading.set(key, run);
	try {
		return {
			bytes: await run,
			source: "read"
		};
	} finally {
		if (reading.get(key) === run) reading.delete(key);
	}
};
/**
* Decodes `bytes` at `sampleRate`, joining a decode of the same key and rate already running. The
* AudioBuffer is shared by the joiners, so it is read only - every caller here copies what it keeps.
* Nothing is kept once it answers. `who` and `source` are for the log line only.
*/
var decodeTrackAtRate = (key, sampleRate, bytes, decode, who, source) => {
	const decodeKey = `${sampleRate} ${key}`;
	const running = decoding.get(decodeKey);
	if (running) {
		console.info(`[TrackAudio] ${who} joined the ${sampleRate} Hz decode of ${key}`);
		return running;
	}
	const now = performance.now();
	const last = lastDecodedAt.get(decodeKey);
	lastDecodedAt.delete(decodeKey);
	lastDecodedAt.set(decodeKey, now);
	while (lastDecodedAt.size > MAX_DECODE_TIMES) {
		const oldest = lastDecodedAt.keys().next().value;
		if (oldest === void 0) break;
		lastDecodedAt.delete(oldest);
	}
	console.info(`[TrackAudio] ${who} decodes ${key} at ${sampleRate} Hz, bytes ${source}${last === void 0 ? "" : `, ${((now - last) / 1e3).toFixed(0)}s after the last decode at this rate`}`);
	const run = decode(bytes, sampleRate);
	decoding.set(decodeKey, run);
	run.finally(() => {
		if (decoding.get(decodeKey) === run) decoding.delete(decodeKey);
	}).catch(() => void 0);
	return run;
};
//#endregion
//#region src/services/analysis/trackStemRun.ts
var STEM_RATE$1 = 44100;
var runs$1 = /* @__PURE__ */ new Map();
/** Whether a run on `key` is going now: a task asked for now joins it and reads through its bytes, not its own. */
var stemRunGoing = (key) => runs$1.has(key);
/** The track each claimant wants separated now. */
var claims = /* @__PURE__ */ new Map();
/** Whether `key` is wanted now: by `claimant`, or with none named by anyone. */
var stemTrackWanted = (key, claimant) => claimant ? claims.get(claimant) === key : [...claims.values()].includes(key);
/** Answers a task from `how` (its finish or its stop); a task that throws answers null. */
var answer = (run, entry, how) => {
	entry.state = "answering";
	run.pending.push(how().catch((error) => {
		console.warn(`[StemRun] ${run.key}: ${entry.task.kind} failed`, error);
		return null;
	}).then(entry.settle));
};
/** Whether every reader of a reading task is through: it answers from its finish at the pass' next turn. */
var through = (run, entry) => entry.state === "reading" && run.count !== null && (entry.opened?.readers.every((reader) => reader.next >= (run.count ?? Infinity)) ?? false);
/**
* Stops one task now: a waiting one answers null, a reading one from its stop; the pass feeds it no
* more (`stillFed`). One already through is left to answer from its finish: its work is whole.
*/
var letGo = (run, entry) => {
	if (entry.state === "waiting") {
		entry.state = "answering";
		entry.settle(null);
		return;
	}
	if (entry.state === "reading" && entry.opened && !through(run, entry)) answer(run, entry, entry.opened.stop);
};
/**
* Names the track `claimant` wants separated now, or null for none. The track it wanted before stops
* at its next segment if no one else wants it; if someone does, the run carries on and only this
* claimant's tasks on it are let go.
*/
var claimStemTrack = (claimant, key) => {
	const before = claims.get(claimant);
	if (key === null) claims.delete(claimant);
	else claims.set(claimant, key);
	if (before === void 0 || before === key || !stemTrackWanted(before)) return;
	const run = runs$1.get(before);
	for (const entry of run?.entries ?? []) if (run && entry.task.claimant === claimant) letGo(run, entry);
};
/** Opens the tasks asked for since the last turn on the decoded `track`. */
var openWaiting = (run, track) => {
	for (const entry of run.entries) {
		if (entry.state !== "waiting") continue;
		try {
			entry.opened = entry.task.open(track);
			entry.state = "reading";
		} catch (error) {
			console.warn(`[StemRun] ${run.key}: ${entry.task.kind} could not start`, error);
			entry.state = "answering";
			entry.settle(null);
		}
	}
};
/**
* The readers of the tasks still reading; a task whose readers are all through answers from its finish.
* While the run goes on, a task whose claimant no longer wants the track is let go here - however the
* claims moved (its claimant left first and another came to the track later, say).
*/
var readersNow = (run, track, count) => {
	openWaiting(run, track);
	for (const entry of run.entries) if (entry.state === "reading" && entry.opened.readers.every((reader) => reader.next >= count)) answer(run, entry, entry.opened.finish);
	if (stemTrackWanted(run.key)) {
		for (const entry of run.entries) if (!stemTrackWanted(run.key, entry.task.claimant)) letGo(run, entry);
	}
	return run.entries.flatMap((entry) => entry.state === "reading" ? entry.opened.readers : []);
};
/** Decodes the track and runs its pass until every task has answered (see the header). */
var drive = async (run, readBytes) => {
	const bytes = await readBytes().catch(() => null);
	const buffer = bytes ? await decodeTrackAtRate(run.key, STEM_RATE$1, bytes, decodeAtRate, "stems", "own") : null;
	if (!buffer) {
		runs$1.delete(run.key);
		for (const entry of run.entries) if (entry.state === "waiting") entry.settle(null);
		return;
	}
	const left = buffer.getChannelData(0);
	const track = {
		key: run.key,
		left,
		right: buffer.numberOfChannels > 1 ? buffer.getChannelData(1) : left
	};
	const count = stemSegmentStarts(left.length).length;
	run.count = count;
	const done = await runStemPass({
		left: track.left,
		right: track.right,
		key: run.key,
		readers: () => readersNow(run, track, count),
		keepGoing: () => stemTrackWanted(run.key),
		stillFed: (reader) => run.entries.some((entry) => entry.state === "reading" && (entry.opened?.readers.includes(reader) ?? false))
	});
	runs$1.delete(run.key);
	if (done) readersNow(run, track, count);
	for (const entry of run.entries) if (entry.state === "reading") answer(run, entry, entry.opened.stop);
	else if (entry.state === "waiting") entry.settle(null);
	await Promise.all(run.pending);
};
/**
* Reads `key`'s stems for `task`: opened on the track's run, joining one in flight (see the header).
* Null when the bytes cannot be read or decoded, or the task failed; otherwise the task's answer.
*/
var runTrackStems = (key, readBytes, task) => {
	const existing = runs$1.get(key);
	const same = existing?.entries.find((entry) => entry.task.kind === task.kind && entry.state !== "answering");
	if (same) return same.answer;
	let settle = () => void 0;
	const entry = {
		task,
		opened: null,
		state: "waiting",
		answer: new Promise((resolve) => {
			settle = resolve;
		}),
		settle: (value) => settle(value)
	};
	if (existing) {
		existing.entries.push(entry);
		return entry.answer;
	}
	const run = {
		key,
		entries: [entry],
		pending: [],
		count: null
	};
	runs$1.set(key, run);
	drive(run, readBytes).catch((error) => {
		console.warn(`[StemRun] ${key}: failed`, error);
		runs$1.delete(key);
		for (const each of run.entries) each.settle(null);
	});
	return entry.answer;
};
/** Lets `kind`'s task on `key` go: stopped at the pass' next segment (it keeps where it was), the rest carry on. */
var releaseTrackStems = (key, kind) => {
	const run = runs$1.get(key);
	const entry = run?.entries.find((each) => each.task.kind === kind && each.state !== "answering");
	if (!run || !entry) return;
	letGo(run, entry);
};
//#endregion
//#region src/services/analysis/drumHits.ts
/** htdemucs' rate. A change to the stem or the picking bumps the version in DRUM_HITS_PREFIX. */
var STEM_RATE = 44100;
/** The drum hits' kind on a track's stem run (trackStemRun.ts). */
var DRUM_HITS_TASK = "drum hits";
/**
* Whether the GPU drum stem can run here: htdemucs_gpu installed, a WebGPU to run it on, and not
* found too slow for the picture this session (beatThisGpu.ts gpuStemsOnScreenUsable).
*/
var canRunDrumStem = () => typeof window !== "undefined" && typeof window.electron?.getHtdemucsGpuWeights === "function" && typeof navigator !== "undefined" && "gpu" in navigator && modelCanRun("htdemucs_gpu") && gpuStemsOnScreenUsable();
/** 44.1 kHz mono to the 22.05 kHz beat_this rate, by the browser's own resampler; the vocal envelope's too (vocalStemRun.ts). */
var resampleStem = async (signal) => {
	const length = Math.ceil(signal.length * BEAT_THIS_SAMPLE_RATE / STEM_RATE);
	const context = new OfflineAudioContext(1, length, BEAT_THIS_SAMPLE_RATE);
	const source = context.createBufferSource();
	const input = context.createBuffer(1, signal.length, STEM_RATE);
	input.copyToChannel(signal, 0);
	source.buffer = input;
	source.connect(context.destination);
	source.start();
	return (await context.startRendering()).getChannelData(0);
};
/** Per key, the hits 时计 plays, set once a track's analysis is in and it has drums. */
var hitLists = /* @__PURE__ */ new Map();
var runs = /* @__PURE__ */ new Map();
/** Hit lists kept in memory; the analyses themselves are on disk. */
var MAX_TRACKS = 24;
/**
* The drum hits are 智能动感模式's: separated only while it wants the track (trackStemRun.ts'
* `claimStemTrack('beatFx', key)`). It is wanted when a picture asks for the hits and left when the
* track changes, the picture switches (since the analysis service's 2b: the separation stops and keeps
* where it was, see DrumResume) or the switch goes off - also while something else (分轨调音台) still
* separates the track.
*/
var CLAIMANT = "beatFx";
/** The drum hits of `key`, or null when the track has none (yet, or drumless). */
var getDrumHits = (key) => key ? hitLists.get(key) ?? null : null;
/**
* Keys whose analysis is in (separated to the end, or read from the store), drumless ones included:
* nothing separates them again, so automix's drums for them are not kept (stemRange.ts, from the PR
* #750 review). Kept apart from `hitLists`, which holds no drumless track and only MAX_TRACKS; a key is
* a short string, so this keeps many more.
*/
var settled = /* @__PURE__ */ new Set();
var MAX_SETTLED = 1024;
/** Whether `key`'s drum hits are in, whole: its separation will not run again. */
var drumHitsSettled = (key) => settled.has(key);
/** Keys already looked up in the store for `lookInStore`, so each is read at most once. */
var lookedUp = /* @__PURE__ */ new Set();
/**
* Drums kept for a track not settled this session (stemRange.ts): its analysis may be stored from an
* earlier one. Read once; if it is, it settles like any read from the store, and the drums go.
*/
var lookInStore = (key) => {
	if (settled.has(key) || lookedUp.has(key)) return;
	lookedUp.add(key);
	while (lookedUp.size > MAX_SETTLED) {
		const oldest = lookedUp.keys().next().value;
		if (oldest === void 0) break;
		lookedUp.delete(oldest);
	}
	loadStoredDrumHits(key);
};
setStemDrumsKeptListener(lookInStore);
var keep = (key, hits) => {
	hitLists.delete(key);
	hitLists.set(key, hits);
	while (hitLists.size > MAX_TRACKS) {
		const oldest = hitLists.keys().next().value;
		if (oldest === void 0) break;
		hitLists.delete(oldest);
	}
};
var remember = (key, analysis, note) => {
	const coverage = drumCoverage(analysis.drumEnergy, analysis.mixEnergy);
	const counted = [
		0,
		0,
		0
	];
	analysis.hits.kinds.forEach((kind) => {
		counted[kind] += 1;
	});
	const drumless = coverage < DRUMLESS_COVERAGE;
	console.info(`[DrumHits] ${key}: ${drumless ? "drumless" : `${analysis.hits.times.length} hits`} | drum coverage ${coverage.toFixed(3)} | kick ${counted[0]} snare ${counted[1]} hat ${counted[2]} | ${note}`);
	if (drumless) hitLists.delete(key);
	else keep(key, analysis.hits);
	settled.delete(key);
	settled.add(key);
	while (settled.size > MAX_SETTLED) {
		const oldest = settled.keys().next().value;
		if (oldest === void 0) break;
		settled.delete(oldest);
	}
	dropStemDrums(key);
};
var resumes = /* @__PURE__ */ new Map();
/** The tracks whose separation can carry on, the most recently stopped kept. */
var MAX_RESUMES = 4;
var keepResume = (key, resume) => {
	resumes.delete(key);
	resumes.set(key, resume);
	while (resumes.size > MAX_RESUMES) {
		const oldest = resumes.keys().next().value;
		if (oldest === void 0) break;
		resumes.delete(oldest);
	}
};
/**
* The drum hits as a task on the track's stem run (trackStemRun.ts): one drum reader on its pass, the
* whole stem laid into `progress.drums`; the live picks as segments come in, the analysis at the end,
* and what carries it on when the run stops first (DrumResume) - the stopped run's own `resume` taken
* up here when it was of this decode's length.
*/
var drumHitsTask = (key, resume) => ({
	kind: DRUM_HITS_TASK,
	claimant: CLAIMANT,
	open: ({ left, right }) => {
		const started = performance.now();
		const total = left.length;
		const mix = new Float32Array(total);
		for (let at = 0; at < total; at += 1) mix[at] = (left[at] + right[at]) / 2;
		const mixEnergy = energyFrames(mix);
		const drumEnergy = new Float32Array(mixEnergy.length);
		let measured = 0;
		const progress = startDrumStem(total);
		const from = resume && resume.total === total ? resume : null;
		if (resume && !from) console.info(`[DrumHits] ${key}: the track decodes to another length than when it stopped, separating from the start`);
		if (from) {
			progress.drums.set(from.drums, from.tailStart);
			progress.next = from.next;
			progress.divided = from.divided;
			drumEnergy.set(from.drumEnergy);
			measured = from.measured;
			console.info(`[DrumHits] ${key}: carrying on from ${(from.divided / STEM_RATE).toFixed(1)}s`);
		}
		if (resume && !from) resumes.delete(key);
		const stream = createDrumBandStream(total, {
			resample: resampleStem,
			mel: melSpectrogramOffThread,
			bands: drumBandTracks
		}, from ? {
			bands: from.bands,
			done: from.done
		} : void 0);
		const pickLive = async (drums, final) => {
			for (; measured < final; measured += 1) drumEnergy[Math.floor(measured / 441)] += drums[measured] * drums[measured];
			await stream.advance(drums, final, false);
			if (!stemTrackWanted(key, CLAIMANT)) return;
			const windows = Math.floor(final / 441 / 25) * 25;
			if (drumCoverage(drumEnergy.subarray(0, windows), mixEnergy.subarray(0, windows)) < .08) {
				hitLists.delete(key);
				return;
			}
			const until = Math.max(0, stream.done - liveTailFrames()) / 50;
			const hits = pickBandHits(stream.bands, stream.done);
			const count = hits.times.findIndex((time) => time >= until);
			const head = count < 0 ? hits.times.length : count;
			if (!shown) {
				shown = true;
				console.info(`[DrumHits] ${key}: live hits ${((performance.now() - started) / 1e3).toFixed(1)}s in, to ${until.toFixed(1)}s of the track`);
			}
			keep(key, {
				times: hits.times.slice(0, head),
				strengths: hits.strengths.slice(0, head),
				kinds: hits.kinds.slice(0, head),
				until
			});
		};
		let shown = false;
		let live = null;
		let liveAt = -Infinity;
		const reader = {
			source: "drums",
			next: progress.next,
			divided: progress.divided,
			window: {
				samples: progress.drums,
				base: 0
			},
			read: (final) => {
				progress.next = reader.next;
				progress.divided = final;
				if (!live && final >= 10 * STEM_RATE && performance.now() - liveAt >= 1e3) {
					liveAt = performance.now();
					live = pickLive(progress.drums, final).catch((error) => console.warn(`[DrumHits] ${key}: live hits failed`, error)).finally(() => {
						live = null;
					});
				}
				return 0;
			}
		};
		return {
			readers: [reader],
			finish: async () => {
				await live;
				const drums = progress.drums;
				for (; measured < drums.length; measured += 1) drumEnergy[Math.floor(measured / 441)] += drums[measured] * drums[measured];
				await stream.advance(drums, drums.length, true);
				const analysis = {
					hits: pickBandHits(stream.bands, stream.frames),
					drumEnergy,
					mixEnergy
				};
				resumes.delete(key);
				remember(key, analysis, `separated in ${((performance.now() - started) / 1e3).toFixed(1)}s`);
				await saveToCache(`${DRUM_HITS_PREFIX}${key}`, analysis);
				return analysis;
			},
			stop: async () => {
				await live;
				if (!stemTrackWanted(key, CLAIMANT)) console.info(`[DrumHits] ${key}: separation stopped at ${(progress.divided / STEM_RATE).toFixed(1)}s, the track or the picture was left`);
				if (progress.next > 0) await stopForLater(key, progress, stream, drumEnergy, measured, total);
				return null;
			}
		};
	}
});
/**
* Keeps what a separation stopped at a segment boundary needs to carry on (DrumResume): the energy and
* the bands brought up to what is final, then the stem from where they will read it next.
*/
var stopForLater = async (key, progress, stream, drumEnergy, measuredSoFar, total) => {
	let measured = measuredSoFar;
	const { drums, divided, next } = progress;
	for (; measured < divided; measured += 1) drumEnergy[Math.floor(measured / 441)] += drums[measured] * drums[measured];
	try {
		await stream.advance(drums, divided, false);
	} catch (error) {
		console.warn(`[DrumHits] ${key}: could not keep where it stopped`, error);
		return;
	}
	const starts = drumStemSegments(total);
	const reached = Math.min(total, starts[next - 1] + HTDEMUCS_GPU_SEGMENT);
	const tailStart = Math.min(streamNeedsFrom(stream.done), measured, divided);
	keepResume(key, {
		total,
		next,
		divided,
		tailStart,
		drums: drums.slice(tailStart, reached),
		bands: [
			stream.bands[0].slice(0, stream.done),
			stream.bands[1].slice(0, stream.done),
			stream.bands[2].slice(0, stream.done)
		],
		done: stream.done,
		drumEnergy: drumEnergy.slice(0, Math.ceil(measured / 441)),
		measured,
		hits: getDrumHits(key)
	});
};
/**
* A track's drum analysis from the cache only, never separated (智能动感模式's `cached`). Once it is
* in, `getDrumHits(key)` answers its hits. Null when none is stored. A run in flight is not joined:
* only `on` starts one, and leaving `on` stops it (`claimStemTrack('beatFx', null)`).
*/
var loadStoredDrumHits = async (key) => {
	try {
		const stored = await getFromCache(`${DRUM_HITS_PREFIX}${key}`);
		if (!isDrumAnalysis(stored)) return null;
		remember(key, stored, "from the cache");
		return stored;
	} catch (error) {
		console.warn(`[DrumHits] ${key}: cache read failed`, error);
		return null;
	}
};
/**
* A track's drum analysis: from the cache, joined from a run in flight, or a separation of
* `readBytes`' bytes now (only when `canRunDrumStem`). Once it is in, `getDrumHits(key)` answers its
* hits. Null when none can be had now, which is not remembered: a later play may find the bytes.
* Separates only while 智能动感模式 wants `key` (`claimStemTrack('beatFx', key)`).
*/
var loadTrackDrumHits = (key, readBytes) => {
	const existing = runs.get(key);
	if (existing) return existing.then((found) => found === null && stemTrackWanted(key, CLAIMANT) && !runs.has(key) ? loadTrackDrumHits(key, readBytes) : found);
	const run = (async () => {
		const stored = await getFromCache(`${DRUM_HITS_PREFIX}${key}`);
		if (isDrumAnalysis(stored)) {
			remember(key, stored, "from the cache");
			return stored;
		}
		if (!canRunDrumStem() || !stemTrackWanted(key, CLAIMANT)) return null;
		const resume = resumes.get(key) ?? null;
		if (resume?.hits) keep(key, resume.hits);
		let analysis = null;
		try {
			analysis = await runTrackStems(key, readBytes, drumHitsTask(key, resume));
			return analysis;
		} finally {
			if (!analysis && getDrumHits(key)?.until !== void 0) hitLists.delete(key);
		}
	})().catch((error) => {
		console.warn(`[DrumHits] ${key}: failed`, error);
		return null;
	});
	runs.set(key, run);
	run.then(() => {
		if (runs.get(key) === run) runs.delete(key);
	});
	return run;
};
//#endregion
export { saveSongAudioLevel as $, analyseTrackOffThread as A, subscribeModelAvailability as B, whyPreviewClip as C, stemWholeFrom as D, startStemReader as E, BEAT_THIS_SAMPLE_RATE as F, omni as G, raiseGpuUrgency as H, analyseBeatGrid as I, getLyricSource as J, applyLyricsTransform as K, canRunBeatThis as L, melSpectrogramOffThread as M, PROFILE_SAMPLE_RATE as N, setStemDrumsWanted as O, programIsWholeTrack as P, hasCachedSongAudio as Q, melBandCentresHz as R, whyNotTheSongPlayed as S, movingStemWindow as T, runPercussiveEnergyGpu as U, HTDEMUCS_GPU_SEGMENT as V, isGpuAnalysisActive as W, isLyricSourceId as X, isLyricProviderSource as Y, getCachedSongAudioBlob as Z, readLocalTrackBytes as _, loadTrackDrumHits as a, mayStoreSongAudio as b, releaseTrackStems as c, stemTrackWanted as d, getSongResourceCacheKey as et, decodeTrackAtRate as f, decodeAtRate as g, trackBytesFit as h, loadStoredDrumHits as i, measureProgramLoudnessOffThread as j, stemSegmentStarts as k, runTrackStems as l, loadTrackBytes as m, drumHitsSettled as n, applyDetectedChorusEffects as nt, resampleStem as o, giveTrackBytes as p, untransformedLyrics as q, getDrumHits as r, claimStemTrack as s, canRunDrumStem as t, applyChorusRangesByTime as tt, stemRunGoing as u, readLocalTrackFile as v, isCacheableAudioResponse as w, whyNotTheSong as x, toMidSide as y, modelsPresent as z };
