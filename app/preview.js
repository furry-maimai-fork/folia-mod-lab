const query = new URLSearchParams(location.search);
const modDir = query.get('dir') || query.get('mod') || '';
const bgRoot = document.getElementById('bg');
const fgRoot = document.getElementById('fg');
const empty = document.getElementById('empty');
const errorBox = document.getElementById('error');

const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));
const isCJK = (text) => /[\u3400-\u9fff\uf900-\ufaff]/.test(text);
const normalize = (text) => text.toLowerCase().replace(/[^\w]/g, '');

const buildWordColorRanges = (lineText, wordColors = []) => {
    const ranges = [];
    for (const entry of wordColors || []) {
        const target = String(entry?.word || '').trim();
        const color = String(entry?.color || '');
        if (!target || !color) continue;
        if (isCJK(target)) {
            let cursor = 0;
            while (cursor < lineText.length) {
                const at = lineText.indexOf(target, cursor);
                if (at < 0) break;
                ranges.push({ startOffset: at, endOffset: at + target.length, color, priority: target.length });
                cursor = at + Math.max(1, target.length);
            }
        } else {
            const targets = target.split(/\s+/).map(normalize).filter(Boolean);
            const re = /\w+/g;
            let match;
            while ((match = re.exec(lineText)) !== null) {
                if (targets.includes(normalize(match[0]))) {
                    ranges.push({ startOffset: match.index, endOffset: match.index + match[0].length, color, priority: match[0].length });
                }
            }
        }
    }
    return ranges.sort((a, b) => a.startOffset - b.startOffset);
};

const segmentWords = (line) => {
    const text = String(line.fullText ?? line.text ?? '');
    if (typeof Intl !== 'undefined' && Intl.Segmenter) {
        const segmenter = new Intl.Segmenter('zh-CN', { granularity: 'word' });
        const parts = [...segmenter.segment(text)].map((part) => ({
            segment: part.segment,
            index: part.index,
            isWordLike: Boolean(part.isWordLike),
        }));
        if (parts.map((part) => part.segment).join('') === text) return parts;
    }
    return Array.from(text).map((char, index) => ({ segment: char, index, isWordLike: /\S/.test(char) }));
};

let lines = [];
let settings = {};
let theme = {
    name: 'lab',
    backgroundColor: '#0b0d12',
    textColor: '#ffffff',
    accentColor: '#9fc6ff',
    secondaryColor: '#ff9fcf',
    wordColors: [],
};
let fontFamily = "'Segoe UI', 'Microsoft YaHei UI', system-ui, sans-serif";
let latestTime = 0;
let playing = false;
let mounted = [];
let booted = false;
let lastLineIndex = -2;
const frameListeners = new Set();
const changeListeners = new Set();
const disposers = [];

const lineIndexAt = (time) => {
    let found = -1;
    for (let i = 0; i < lines.length; i += 1) {
        const start = Number(lines[i].startTime ?? lines[i].t ?? 0);
        if (start <= time) found = i;
        else break;
    }
    return found;
};

const emitChange = () => {
    for (const listener of changeListeners) {
        try { listener(); } catch (error) { console.error('[lab] onChange', error); }
    }
};

const makeContext = () => ({
    lines,
    song: { id: 'lab-song', title: 'Lab Song', artist: 'Folia Mod Lab', album: '' },
    seed: 'lab-song',
    isPreview: false,
    staticMode: false,
    staticLineIndex: null,
    lyricTime: { get: () => latestTime, on: (_e, listener) => { changeListeners.add(() => listener(latestTime)); return () => {}; } },
    currentTime: { get: () => latestTime },
    getDuration: () => Number(lines[lines.length - 1]?.endTime || 0),
    getLineIndex: () => lineIndexAt(latestTime),
    isPaused: () => !playing,
    getTheme: () => theme,
    getSubtitleTheme: () => theme,
    getCoverUrl: () => null,
    getDisplay: () => ({
        showText: true,
        lyricsFontScale: 1,
        subtitleFontScale: 1,
        subtitleOverlayOpacity: 0.9,
        subtitleOverlayBackground: false,
        subtitleUpcomingLyricsBlur: false,
        showHarmonySubtitle: true,
        harmonySubtitleBackground: false,
        showSubtitleTranslation: true,
        hideTranslationSubtitle: false,
        subtitleContentMode: 'translation',
        isPlayerChromeHidden: false,
        isPanelOpen: false,
        visualizerOpacity: 1,
    }),
    getSettings: () => ({ ...settings }),
    getSurface: () => ({ transparent: false, hostBackground: false }),
    audio: {
        getPower: () => 0.25 + 0.12 * Math.sin(latestTime * 2.1),
        getBands: () => ({
            bass: 0.2 + 0.15 * Math.sin(latestTime * 1.7),
            lowMid: 0.22 + 0.12 * Math.sin(latestTime * 2.3 + 1),
            mid: 0.24 + 0.1 * Math.sin(latestTime * 2.9 + 2),
            vocal: 0.3 + 0.12 * Math.sin(latestTime * 1.3 + 3),
            treble: 0.18 + 0.1 * Math.sin(latestTime * 3.7 + 4),
        }),
        getSpectrum: () => null,
    },
    getLayout: () => null,
    onChange: (listener) => { changeListeners.add(listener); return () => changeListeners.delete(listener); },
    onFrame: (listener) => { frameListeners.add(listener); return () => frameListeners.delete(listener); },
    onResize: (listener) => {
        const emit = () => listener({ width: fgRoot.clientWidth, height: fgRoot.clientHeight });
        const observer = typeof ResizeObserver === 'function' ? new ResizeObserver(emit) : null;
        observer?.observe(fgRoot);
        requestAnimationFrame(emit);
        return () => observer?.disconnect();
    },
    every: (ms, listener) => {
        const handle = setInterval(listener, ms);
        return () => clearInterval(handle);
    },
    onDispose: (disposer) => { disposers.push(disposer); },
    onLyricTime: (listener) => { changeListeners.add(() => listener(latestTime)); return () => {}; },
});

const folium = {
    modId: 'lab',
    host: { folium: { major: 1, minor: 10 }, folia: '0.8.2' },
    env: { context: 'main' },
    log: {
        info: (...args) => console.log('[mod]', ...args),
        warn: (...args) => console.warn('[mod]', ...args),
        error: (...args) => console.error('[mod]', ...args),
    },
    registries: {
        visualizers: {
            register(definition) {
                entries.visualizers.push(definition);
                return { id: definition.id, unregister() {} };
            },
        },
        backgrounds: {
            register(definition) {
                entries.backgrounds.push(definition);
                return { id: definition.id, unregister() {} };
            },
        },
    },
    lyrics: {
        segmentWords,
        buildWordColorRanges,
        getLineRenderEndTime: (line) => line.renderHints?.renderEndTime ?? line.endTime,
        getUpcomingLine: (all, index) => all[index + 1] || null,
        getUpcomingLines: (all, index, count = 2) => all.slice(index + 1, index + 1 + count),
        getRecentCompletedLine: (all, index) => (index > 0 ? all[index - 1] : null),
        resolveWordColor: (wordText, wordColors, fallback) => buildWordColorRanges(wordText, wordColors)[0]?.color || fallback,
    },
    theme: {
        resolveFontStack: () => fontFamily,
        resolveTranslationFontStack: () => fontFamily,
        resolveFontWeight: () => 900,
    },
    every: () => () => {},
    onDispose: () => {},
    storage: { get: async () => null, set: async () => {}, has: async () => false, delete: async () => {} },
    secrets: { get: async () => null, has: async () => false, set: async () => {} },
};

const entries = { visualizers: [], backgrounds: [] };

const showError = (error) => {
    errorBox.style.display = 'block';
    errorBox.textContent = String(error?.stack || error?.message || error);
};

const frame = () => {
    const now = performance.now();
    for (const listener of frameListeners) {
        try { listener(now); } catch (error) { console.error('[lab] frame', error); }
    }
    const index = lineIndexAt(latestTime);
    if (index !== lastLineIndex) {
        lastLineIndex = index;
        emitChange();
    }
    requestAnimationFrame(frame);
};

const boot = async () => {
    if (booted || !modDir) return;
    booted = true;
    empty.textContent = '加载模组…';
    try {
        const module = await import(`/mods/${encodeURIComponent(modDir)}/client.mjs?t=${Date.now()}`);
        await module.default(folium);
        const visualizer = entries.visualizers[0] || null;
        const background = entries.backgrounds[0] || null;
        if (!visualizer && !background) throw new Error('mod registered neither a visualizer nor a background');
        const schema = (visualizer || background)?.settings || [];
        for (const field of schema) {
            if (!(field.key in settings)) settings[field.key] = field.defaultValue;
        }
        if (background) {
            const cleanup = background.mount(bgRoot, makeContext());
            if (typeof cleanup === 'function') mounted.push(cleanup);
        }
        if (visualizer) {
            const cleanup = visualizer.mount(fgRoot, makeContext());
            if (typeof cleanup === 'function') mounted.push(cleanup);
        }
        empty.style.display = 'none';
        parent.postMessage({
            type: 'ready',
            dir: modDir,
            name: visualizer?.label?.label || visualizer?.label?.['zh-CN'] || visualizer?.id || background?.id || modDir,
            kind: visualizer ? 'visualizer' : 'background',
            schema,
        }, '*');
        requestAnimationFrame(frame);
    } catch (error) {
        showError(error);
        parent.postMessage({ type: 'error', message: String(error?.stack || error) }, '*');
    }
};

window.addEventListener('message', (event) => {
    const data = event.data;
    if (!data || typeof data !== 'object') return;
    if (data.type === 'init') {
        lines = Array.isArray(data.lines) ? data.lines : [];
        settings = { ...(data.settings || {}) };
        theme = { ...theme, ...(data.theme || {}) };
        fontFamily = data.fontFamily || fontFamily;
        latestTime = Number(data.time) || 0;
        empty.textContent = lines.length ? '加载模组…' : '歌词为空';
        boot();
    } else if (data.type === 'time') {
        latestTime = Number(data.time) || 0;
        playing = Boolean(data.playing);
    } else if (data.type === 'settings') {
        settings = { ...settings, ...(data.values || {}) };
        emitChange();
    } else if (data.type === 'font') {
        const face = new FontFace(data.family, `url("${data.url}")`);
        face.load().then((loaded) => {
            document.fonts.add(loaded);
            fontFamily = `"${data.family}", ${fontFamily}`;
            emitChange();
        }).catch(showError);
    }
});

parent.postMessage({ type: 'hello' }, '*');
