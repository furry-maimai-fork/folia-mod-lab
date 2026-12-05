const $ = (id) => document.getElementById(id);
const statusEl = $('status');
const modSelect = $('mod');
const settingsEl = $('settings');
const preview = $('preview');
const player = $('player');
const stageWrap = $('stage-wrap');

let mods = [];
let currentMod = null;
let schema = [];
let settings = {};
let lines = [];
let lyricsText = '';
let audioUrl = '';
let fontUrl = '';
let fontFamily = '';
let iframeReady = false;
let initSent = false;
let raf = 0;
let mode = 'mod';
let builtinReady = false;
let builtinTimer = 0;
let builtinSchema = [];
let builtinValues = {};
let builtinBackgroundValues = {};

const BUILTIN_STYLES = [
    ['cadenza', 'Cadenza'], ['cappella', 'Cappella'], ['claddagh', 'Claddagh'],
    ['classic', 'Classic'], ['diorama', 'Diorama'], ['nebbia', 'Nebbia'],
    ['fume', 'Fume'], ['hanabi', 'Hanabi'], ['lumiere', 'Lumière'],
    ['machi', 'Machi'], ['metaphor', 'Metaphor'], ['monet', 'Monet'],
    ['partita', 'Partita'], ['pendolo', 'Pendolo'], ['sonnet', 'Sonnet'],
    ['still', 'Still'], ['tempera', 'Tempera'], ['tilt', 'Tilt'],
];
const BUILTIN_BACKGROUNDS = [
    ['latent', 'Latent'], ['common', 'Common'], ['monet', 'Monet'],
    ['nomand', 'Nomand'], ['sora', 'Sora'], ['url', 'URL'],
];


const setStatus = (text, kind = '') => {
    statusEl.textContent = text;
    statusEl.className = 'lab-status' + (kind ? ` ${kind}` : '');
};

const splitChunks = (text) => {
    const parts = text.match(/[\u3400-\u9fff]{1,2}|[A-Za-z][A-Za-z'’\-]*|[^\s\u3400-\u9fffA-Za-z]+/gu) || [];
    return parts.filter(Boolean);
};

const buildWords = (text, start, end) => {
    const chunks = splitChunks(text);
    const total = chunks.reduce((sum, chunk) => sum + chunk.length, 0) || 1;
    const duration = Math.max(0.12, end - start);
    let cursor = start;
    return chunks.map((chunk) => {
        const span = (chunk.length / total) * duration;
        const word = { text: chunk, startTime: cursor, endTime: cursor + span };
        cursor += span;
        return word;
    });
};

const parseLrc = (text) => {
    const found = [];
    const rows = String(text || '').replace(/\r/g, '').split('\n');
    for (const row of rows) {
        const tags = [...row.matchAll(/\[(\d{1,3}):(\d{1,2}(?:\.\d{1,3})?)\]/g)];
        if (!tags.length) continue;
        const body = row.replace(/\[[^\]]*\]/g, '').trim();
        if (!body) continue;
        for (const tag of tags) {
            const minutes = Number(tag[1]);
            const seconds = Number(tag[2]);
            found.push({ time: minutes * 60 + seconds, text: body });
        }
    }
    found.sort((a, b) => a.time - b.time);
    const merged = [];
    for (const item of found) {
        const last = merged[merged.length - 1];
        if (last && Math.abs(last.time - item.time) < 0.04) {
            if (!last.translation) last.translation = item.text;
            else last.text += ` ${item.text}`;
        } else {
            merged.push({ ...item, translation: '' });
        }
    }
    return merged;
};

const parsePlain = (text, duration) => {
    const rows = String(text || '').replace(/\r/g, '').split('\n').map((row) => row.trim()).filter(Boolean);
    if (!rows.length) return [];
    const span = Math.max(1, duration || rows.length * 4) / rows.length;
    return rows.map((line, index) => ({ time: index * span, text: line, translation: '' }));
};

const buildLines = (entries) => {
    const maxEnd = Number(player.duration) || 0;
    return entries.map((entry, index) => {
        const next = entries[index + 1];
        const start = Math.max(0, entry.time);
        const end = next ? Math.max(start + 0.3, next.time) : (maxEnd > start ? maxEnd : start + 4);
        const fullText = entry.text;
        return {
            id: `line-${index}`,
            fullText,
            startTime: start,
            endTime: end,
            translation: entry.translation || '',
            words: buildWords(fullText, start, end),
            renderHints: {
                rawDuration: end - start,
                timingClass: end - start < 1.4 ? 'micro' : end - start < 2.6 ? 'short' : 'normal',
                renderEndTime: end + 1.2,
                lineTransitionMode: 'normal',
                wordRevealMode: 'normal',
            },
        };
    });
};

const rebuildLines = () => {
    if (!lyricsText) return;
    const duration = Number(player.duration) || 0;
    const hasLrc = /\[\d{1,3}:\d{1,2}/.test(lyricsText);
    const entries = hasLrc ? parseLrc(lyricsText) : parsePlain(lyricsText, duration);
    lines = buildLines(entries);
    $('lyrics-name').textContent = `${lines.length} 行 · ${hasLrc ? 'LRC' : '纯文本'}`;
    maybeInit(true);
    if (mode === 'builtin') syncPerfAssets();
};

const maybeInit = (force = false) => {
    const ready = iframeReady && lines.length && audioUrl && player.duration > 0;
    setStatus(ready ? `就绪 · ${lines.length} 行` : '等待歌词和音频', ready ? 'ok' : '');
    if (!ready) return;
    if (!force && initSent) return;
    initSent = true;
    preview.contentWindow?.postMessage({
        type: 'init',
        lines,
        settings,
        theme: {
            backgroundColor: '#0b0d12',
            textColor: '#ffffff',
            accentColor: '#9fc6ff',
            secondaryColor: '#ff9fcf',
            wordColors: [],
        },
        fontFamily: fontFamily || "'Segoe UI', 'Microsoft YaHei UI', system-ui, sans-serif",
        time: player.currentTime || 0,
    }, '*');
};

const loadMods = async () => {
    setStatus('扫描 mods/…');
    try {
        const response = await fetch('/api/mods', { cache: 'no-store' });
        const data = await response.json();
        mods = data.mods || [];
        modSelect.innerHTML = '';
        for (const mod of mods) {
            const option = document.createElement('option');
            option.value = mod.dir;
            option.textContent = `${mod.name}  ${mod.version ? `v${mod.version}` : ''}  (${mod.kinds.join('/')})`;
            modSelect.appendChild(option);
        }
        $('mod-hint').textContent = mods.length
            ? `找到 ${mods.length} 个背景/歌词动画模组。`
            : '把模组文件夹放进 mods/，刷新页面。';
        if (mods.length) loadMod(mods[0]);
        else setStatus('mods/ 里没有可用的背景或歌词动画模组', 'err');
    } catch (error) {
        setStatus(`扫描失败：${error.message}`, 'err');
    }
};

const loadMod = (mod) => {
    currentMod = mod;
    iframeReady = false;
    initSent = false;
    schema = [];
    settings = {};
    settingsEl.innerHTML = '<p class="hint">等待模组注册设置…</p>';
    preview.src = `/preview.html?dir=${encodeURIComponent(mod.dir)}&t=${Date.now()}`;
    setStatus(`加载 ${mod.name}…`);
};

const renderSettings = () => {
    settingsEl.innerHTML = '';
    if (!schema.length) {
        settingsEl.innerHTML = '<p class="hint">这个模组没有声明设置。</p>';
        return;
    }
    for (const field of schema) {
        if (!field || !field.key) continue;
        const row = document.createElement('div');
        row.className = 'row';
        const label = document.createElement('label');
        const name = field.label?.['zh-CN'] || field.label?.en || field.key;
        label.innerHTML = `<span>${name}</span><small>${field.type || ''}</small>`;
        row.appendChild(label);

        const value = settings[field.key] ?? field.defaultValue;
        if (field.type === 'boolean') {
            const input = document.createElement('input');
            input.type = 'checkbox';
            input.checked = Boolean(value);
            input.addEventListener('change', () => {
                settings[field.key] = input.checked;
                sendSettings();
            });
            row.appendChild(input);
        } else if (field.type === 'select') {
            const select = document.createElement('select');
            for (const option of field.options || []) {
                const opt = document.createElement('option');
                opt.value = option.value;
                opt.textContent = option.label?.['zh-CN'] || option.label?.en || option.value;
                select.appendChild(opt);
            }
            select.value = value;
            select.addEventListener('change', () => {
                settings[field.key] = select.value;
                sendSettings();
            });
            row.appendChild(select);
        } else if (field.type === 'color') {
            const input = document.createElement('input');
            input.type = 'color';
            input.value = value || '#ffffff';
            input.addEventListener('input', () => {
                settings[field.key] = input.value;
                sendSettings();
            });
            row.appendChild(input);
        } else if (field.type === 'number') {
            const input = document.createElement('input');
            input.type = 'range';
            input.min = field.min ?? 0;
            input.max = field.max ?? 1;
            input.step = field.step ?? 0.01;
            input.value = Number(value) || 0;
            const readout = document.createElement('small');
            readout.textContent = String(input.value);
            input.addEventListener('input', () => {
                settings[field.key] = Number(input.value);
                readout.textContent = input.value;
                sendSettings();
            });
            row.appendChild(input);
            row.appendChild(readout);
        } else {
            const input = document.createElement('input');
            input.type = 'text';
            input.value = value ?? '';
            input.addEventListener('input', () => {
                settings[field.key] = input.value;
                sendSettings();
            });
            row.appendChild(input);
        }
        if (field.description?.['zh-CN']) {
            const hint = document.createElement('p');
            hint.className = 'hint';
            hint.textContent = field.description['zh-CN'];
            row.appendChild(hint);
        }
        settingsEl.appendChild(row);
    }
};

const sendSettings = () => {
    preview.contentWindow?.postMessage({ type: 'settings', values: settings }, '*');
};

const tick = () => {
    if (audioUrl && mode === 'mod') {
        preview.contentWindow?.postMessage({
            type: 'time',
            time: player.currentTime || 0,
            playing: !player.paused && !player.ended,
        }, '*');
        const duration = Number(player.duration) || 0;
        $('time').textContent = `${format(player.currentTime)} / ${format(duration)}`;
        if (duration > 0) $('seek').value = String(Math.round((player.currentTime / duration) * 1000));
    }
    raf = requestAnimationFrame(tick);
};

const format = (seconds) => {
    const value = Number(seconds) || 0;
    const m = Math.floor(value / 60);
    const s = Math.floor(value % 60);
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
};

preview.addEventListener('load', () => {
    iframeReady = false;
    if (mode === 'builtin') waitForBuiltin();
});

const populateBuiltinControls = () => {
    const style = $('style');
    const bg = $('bg');
    style.innerHTML = BUILTIN_STYLES.map(([value, label]) => `<option value="${value}">${label}</option>`).join('');
    bg.innerHTML = BUILTIN_BACKGROUNDS.map(([value, label]) => `<option value="${value}">${label}</option>`).join('');
};

const perfLyricsPayload = () => {
    const duration = Number(player.duration) || 20;
    const mapped = lines.map((line, index) => ({
        id: `lab-${index}`,
        startTime: line.startTime,
        endTime: line.endTime,
        fullText: line.fullText,
        translation: line.translation || undefined,
        words: line.words,
    }));
    return {
        durationSeconds: duration,
        window: { startSeconds: 0, lengthSeconds: duration },
        signal: { rate: 60, spectrumBins: 64 },
        songs: {
            a: {
                id: 'lab-builtin',
                title: 'Folia Mod Lab',
                artist: 'Folia Mod Lab',
                album: '',
                cover: 'cover.png',
                lines: mapped,
            },
        },
    };
};

const syncPerfAssets = async () => {
    if (!lines.length || !audioUrl) return;
    try {
        await fetch('/api/perf/lyrics', {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify(perfLyricsPayload()),
        });
        const blob = await (await fetch(audioUrl)).blob();
        await fetch('/api/perf/audio', {
            method: 'POST',
            headers: { 'content-type': blob.type || 'audio/wav' },
            body: blob,
        });
    } catch (error) {
        setStatus(`内置样式素材上传失败：${error.message}`, 'err');
    }
};

const renderBuiltinSettings = () => {
    settingsEl.innerHTML = '';
    if (!builtinSchema.length) {
        settingsEl.innerHTML = '<p class="hint">这个内置样式没有声明可调参数。</p>';
        return;
    }
    for (const field of builtinSchema) {
        const row = document.createElement('div');
        row.className = 'row';
        const label = document.createElement('label');
        label.innerHTML = `<span>${field.key}</span><small>${field.type}</small>`;
        row.appendChild(label);
        const store = field.background ? builtinBackgroundValues : builtinValues;
        const value = store[field.key];
        if (field.type === 'boolean') {
            const input = document.createElement('input');
            input.type = 'checkbox';
            input.checked = Boolean(value);
            input.addEventListener('change', () => {
                store[field.key] = input.checked;
                const api = field.background ? preview.contentWindow?.__perf?.setBackgroundTuning : preview.contentWindow?.__perf?.setStyleTuning;
                api?.({ [field.key]: input.checked });
            });
            row.appendChild(input);
        } else if (field.type === 'number') {
            const input = document.createElement('input');
            input.type = 'range';
            input.min = field.min ?? 0;
            input.max = field.max ?? Math.max(1, Number(value) * 2 || 1);
            input.step = field.step ?? 0.01;
            input.value = Number(value) || 0;
            const readout = document.createElement('small');
            readout.textContent = String(input.value);
            input.addEventListener('input', () => {
                store[field.key] = Number(input.value);
                readout.textContent = input.value;
                const api = field.background ? preview.contentWindow?.__perf?.setBackgroundTuning : preview.contentWindow?.__perf?.setStyleTuning;
                api?.({ [field.key]: Number(input.value) });
            });
            row.appendChild(input);
            row.appendChild(readout);
        } else {
            const input = document.createElement('input');
            input.type = 'text';
            input.value = value == null ? '' : String(value);
            input.addEventListener('input', () => {
                store[field.key] = input.value;
                const api = field.background ? preview.contentWindow?.__perf?.setBackgroundTuning : preview.contentWindow?.__perf?.setStyleTuning;
                api?.({ [field.key]: input.value });
            });
            row.appendChild(input);
        }
        settingsEl.appendChild(row);
    }
};

const loadBuiltinStyleSettings = () => {
    const perf = preview.contentWindow?.__perf;
    const info = perf?.styleSettings?.();
    if (!info) return;
    builtinValues = { ...(info.values || {}) };
    const modKeys = info.modKeys || {};
    const makeFields = (source, prefix, background) => Object.keys(source.defaults || {}).map((key) => {
        const value = source.defaults[key];
        const meta = (source.modKeys || {})[key];
        const field = { key, uid: `${prefix}${key}`, background, label: key };
        if (meta?.type === 'boolean' || typeof value === 'boolean') field.type = 'boolean';
        else if (meta?.type === 'number' || typeof value === 'number') {
            field.type = 'number';
            field.min = meta?.min ?? 0;
            field.max = meta?.max ?? Math.max(1, Number(value) * 2 || 1);
            field.step = meta?.step ?? 0.01;
        } else field.type = 'string';
        return field;
    }).filter((field) => field.type !== 'string' || typeof source.defaults[field.key] === 'string');
    builtinSchema = makeFields(info, 'style.', false);
    const bgInfo = preview.contentWindow?.__perf?.backgroundSettings?.();
    if (bgInfo) {
        builtinBackgroundValues = { ...(bgInfo.values || {}) };
        builtinSchema = builtinSchema.concat(makeFields(bgInfo, 'bg.', true));
    }
    renderBuiltinSettings();
};

const waitForBuiltin = () => {
    window.clearInterval(builtinTimer);
    builtinReady = false;
    setStatus('加载 Folia 内置样式…');
    let count = 0;
    builtinTimer = window.setInterval(async () => {
        count += 1;
        const perf = preview.contentWindow?.__perf;
        if (perf) {
            window.clearInterval(builtinTimer);
            try {
                await perf.ready;
                builtinReady = true;
                await perf.playFrom(Math.max(0, player.currentTime || 0));
                if (player.paused) perf.pause();
                loadBuiltinStyleSettings();
                if (fontUrl) {
                    try {
                        const win = preview.contentWindow;
                        const face = new win.FontFace('LabCustomFont', `url("${fontUrl}")`);
                        win.document.fonts.add(await face.load());
                        perf.setFontFamily?.('LabCustomFont');
                    } catch (error) {
                        console.warn('[lab] builtin font', error);
                    }
                }
                setStatus(`就绪 · 内置 ${$('style').value} / ${$('bg').value}`, 'ok');
            } catch (error) {
                setStatus(`内置样式启动失败：${error.message}`, 'err');
            }
        } else if (count > 80) {
            window.clearInterval(builtinTimer);
            setStatus('内置样式加载超时', 'err');
        }
    }, 250);
};

const loadBuiltin = async () => {
    mode = 'builtin';
    $('mod-box').hidden = true;
    $('builtin-box').hidden = false;
    schema = [];
    settings = {};
    settingsEl.innerHTML = '<p class="hint">加载内置样式后生成参数面板…</p>';
    await syncPerfAssets();
    const scenario = JSON.stringify({ style: $('style').value, background: $('bg').value });
    preview.src = `/builtin/dev/perf/page.html?scenario=${encodeURIComponent(scenario)}&t=${Date.now()}`;
};

const loadModMode = () => {
    mode = 'mod';
    $('mod-box').hidden = false;
    $('builtin-box').hidden = true;
    if (currentMod) loadMod(currentMod);
};


window.addEventListener('message', (event) => {
    const data = event.data;
    if (!data || typeof data !== 'object' || event.source !== preview.contentWindow) return;
    if (data.type === 'hello') {
        iframeReady = true;
        maybeInit(true);
    } else if (data.type === 'ready') {
        schema = Array.isArray(data.schema) ? data.schema : [];
        for (const field of schema) {
            if (!(field.key in settings)) settings[field.key] = field.defaultValue;
        }
        renderSettings();
        setStatus(`就绪 · ${data.name}`, 'ok');
    } else if (data.type === 'error') {
        setStatus(`模组错误：${String(data.message).slice(0, 160)}`, 'err');
    }
});

$('lyrics').addEventListener('change', async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    lyricsText = await file.text();
    $('lyrics-name').textContent = file.name;
    rebuildLines();
});

$('audio').addEventListener('change', async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (audioUrl) URL.revokeObjectURL(audioUrl);
    audioUrl = URL.createObjectURL(file);
    player.src = audioUrl;
    $('audio-name').textContent = file.name;
    player.load();
    player.addEventListener('loadedmetadata', () => {
        $('audio-name').textContent = `${file.name} · ${format(player.duration)}`;
        rebuildLines();
        maybeInit(true);
    }, { once: true });
});

$('font').addEventListener('change', async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (fontUrl) URL.revokeObjectURL(fontUrl);
    fontUrl = URL.createObjectURL(file);
    fontFamily = 'LabCustomFont';
    $('font-name').textContent = file.name;
    if (mode === 'builtin' && preview.contentWindow) {
        try {
            const win = preview.contentWindow;
            const face = new win.FontFace(fontFamily, `url("${fontUrl}")`);
            const loaded = await face.load();
            win.document.fonts.add(loaded);
            win.__perf?.setFontFamily?.(fontFamily);
        } catch (error) {
            setStatus(`字体加载失败：${error.message}`, 'err');
        }
    } else {
        preview.contentWindow?.postMessage({ type: 'font', family: fontFamily, url: fontUrl }, '*');
    }
});

$('play').addEventListener('click', async () => {
    if (!audioUrl) {
        setStatus('先上传音频文件', 'err');
        return;
    }
    if (player.paused) {
        await player.play();
        $('play').textContent = '暂停';
        if (mode === 'builtin') preview.contentWindow?.__perf?.playFrom(player.currentTime || 0);
    } else {
        player.pause();
        $('play').textContent = '播放';
        if (mode === 'builtin') preview.contentWindow?.__perf?.pause?.();
    }
});

$('seek').addEventListener('input', () => {
    const duration = Number(player.duration) || 0;
    if (duration > 0) {
        player.currentTime = (Number($('seek').value) / 1000) * duration;
        if (mode === 'builtin') preview.contentWindow?.__perf?.playFrom?.(player.currentTime);
    }
});

$('fit').addEventListener('click', () => stageWrap.classList.remove('free'));
$('free').addEventListener('click', () => stageWrap.classList.add('free'));
$('reload-mods').addEventListener('click', loadMods);
modSelect.addEventListener('change', () => {
    const mod = mods.find((item) => item.dir === modSelect.value);
    if (mod) loadMod(mod);
});

populateBuiltinControls();
$('mode').addEventListener('change', () => {
    if ($('mode').value === 'builtin') loadBuiltin();
    else { $('mode').value = 'mod'; loadModMode(); }
});
$('load-builtin').addEventListener('click', loadBuiltin);
loadMods();
tick();
