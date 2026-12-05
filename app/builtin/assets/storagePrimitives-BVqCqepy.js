//#region src/stores/storagePrimitives.ts
var getStoredBoolean = (key, fallback) => {
	if (typeof window === "undefined") return fallback;
	const saved = localStorage.getItem(key);
	return saved !== null ? saved === "true" : fallback;
};
var setStoredBoolean = (key, value) => {
	if (typeof window !== "undefined") localStorage.setItem(key, String(value));
};
var setStoredString = (key, value) => {
	if (typeof window !== "undefined") localStorage.setItem(key, value);
};
/** The stored string, or null where there is none (or the storage cannot be read). */
var readStoredString = (key) => {
	if (typeof window === "undefined") return null;
	try {
		return localStorage.getItem(key);
	} catch {
		return null;
	}
};
var getStoredString = (key, fallback) => {
	if (typeof window === "undefined") return fallback;
	return localStorage.getItem(key) || fallback;
};
var removeStoredKey = (key) => {
	if (typeof window !== "undefined") localStorage.removeItem(key);
};
//#endregion
export { setStoredBoolean as a, removeStoredKey as i, getStoredString as n, setStoredString as o, readStoredString as r, getStoredBoolean as t };
