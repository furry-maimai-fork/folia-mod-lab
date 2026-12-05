import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const MODS_DIR = process.env.LAB_MODS_DIR
    ? path.resolve(process.env.LAB_MODS_DIR)
    : path.join(HERE, 'mods');
const APP_DIR = path.join(HERE, 'app');
const DATA_DIR = path.join(HERE, 'data');
const PERF_DIR = path.join(DATA_DIR, 'perf-song');
const PORT = Number(process.env.LAB_PORT || 7400);

const MIME = {
    '.html': 'text/html; charset=utf-8',
    '.js': 'text/javascript; charset=utf-8',
    '.mjs': 'text/javascript; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.webp': 'image/webp',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml',
    '.woff': 'font/woff',
    '.woff2': 'font/woff2',
    '.ttf': 'font/ttf',
    '.otf': 'font/otf',
    '.mp3': 'audio/mpeg',
    '.wav': 'audio/wav',
    '.flac': 'audio/flac',
    '.ogg': 'audio/ogg',
    '.mp4': 'video/mp4',
    '.webm': 'video/webm',
};

const listMods = () => {
    if (!fs.existsSync(MODS_DIR)) return [];
    const out = [];
    for (const name of fs.readdirSync(MODS_DIR)) {
        const dir = path.join(MODS_DIR, name);
        const manifestPath = path.join(dir, 'mod.json');
        if (!fs.existsSync(manifestPath)) continue;
        try {
            const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
            const clientPath = path.join(dir, manifest.client || 'client.mjs');
            const client = fs.existsSync(clientPath) ? fs.readFileSync(clientPath, 'utf8') : '';
            const visualizer = /registries\s*\.\s*visualizers/.test(client);
            const background = /registries\s*\.\s*backgrounds/.test(client);
            if (!visualizer && !background) continue;
            out.push({
                id: manifest.id || name,
                dir: name,
                name: manifest.name || manifest.id || name,
                version: manifest.version || '',
                description: manifest.description || '',
                author: manifest.author || '',
                preview: manifest.preview || '',
                kinds: [visualizer ? 'visualizer' : '', background ? 'background' : ''].filter(Boolean),
            });
        } catch (error) {
            out.push({ id: name, dir: name, name, error: String(error && error.message || error), kinds: [] });
        }
    }
    return out.sort((a, b) => a.name.localeCompare(b.name));
};

const safeJoin = (root, relative) => {
    const file = path.resolve(root, relative);
    const base = path.resolve(root) + path.sep;
    return file.startsWith(base) || file === path.resolve(root) ? file : null;
};

const readBody = (request, limit = 80 * 1024 * 1024) => new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    request.on('data', (chunk) => {
        size += chunk.length;
        if (size > limit) { reject(new Error('body too large')); request.destroy(); return; }
        chunks.push(chunk);
    });
    request.on('end', () => resolve(Buffer.concat(chunks)));
    request.on('error', reject);
});

const writePerf = (name, buffer) => {
    fs.mkdirSync(PERF_DIR, { recursive: true });
    fs.writeFileSync(path.join(PERF_DIR, name), buffer);
};

const server = http.createServer(async (request, response) => {
    const url = new URL(request.url || '/', `http://127.0.0.1:${PORT}`);
    let pathname = decodeURIComponent(url.pathname);

    if (pathname === '/api/mods') {
        response.writeHead(200, {
            'content-type': 'application/json; charset=utf-8',
            'cache-control': 'no-store',
        }).end(JSON.stringify({ mods: listMods() }));
        return;
    }

    if (request.method === 'POST' && pathname === '/api/perf/lyrics') {
        try {
            const body = await readBody(request, 8 * 1024 * 1024);
            JSON.parse(body.toString('utf8'));
            writePerf('lyrics.json', body);
            response.writeHead(200, { 'content-type': 'application/json; charset=utf-8' }).end('{"ok":true}');
        } catch (error) {
            response.writeHead(400, { 'content-type': 'application/json; charset=utf-8' }).end(JSON.stringify({ error: String(error.message) }));
        }
        return;
    }

    if (request.method === 'POST' && pathname === '/api/perf/audio') {
        try {
            const body = await readBody(request);
            writePerf('song.wav', body);
            response.writeHead(200, { 'content-type': 'application/json; charset=utf-8' }).end('{"ok":true}');
        } catch (error) {
            response.writeHead(400, { 'content-type': 'application/json; charset=utf-8' }).end(JSON.stringify({ error: String(error.message) }));
        }
        return;
    }

    if (pathname === '/api/health') {
        response.writeHead(200, { 'content-type': 'application/json; charset=utf-8' })
            .end(JSON.stringify({ ok: true, modsDir: MODS_DIR }));
        return;
    }

    if (pathname === '/') pathname = '/index.html';

    let filePath;
    if (pathname.startsWith('/mods/')) {
        filePath = safeJoin(MODS_DIR, pathname.slice('/mods/'.length));
    } else if (pathname.startsWith('/perf-song/')) {
        filePath = safeJoin(PERF_DIR, pathname.slice('/perf-song/'.length));
    } else if (pathname.startsWith('/builtin/')) {
        filePath = safeJoin(path.join(APP_DIR, 'builtin'), pathname.slice('/builtin/'.length));
    } else {
        filePath = safeJoin(APP_DIR, pathname.replace(/^\/+/, ''));
    }
    if (!filePath) {
        response.writeHead(403).end('forbidden');
        return;
    }

    fs.readFile(filePath, (error, data) => {
        if (error) {
            response.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' })
                .end(`not found: ${pathname}`);
            return;
        }
        response.writeHead(200, {
            'content-type': MIME[path.extname(filePath).toLowerCase()] || 'application/octet-stream',
            'cache-control': 'no-store',
        }).end(data);
    });
});

server.listen(PORT, '127.0.0.1', () => {
    console.log(`folia-mod-lab  http://127.0.0.1:${PORT}/`);
    console.log(`mods directory  ${MODS_DIR}`);
});
