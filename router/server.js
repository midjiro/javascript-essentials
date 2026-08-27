import fs from 'node:fs';
import { stat } from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { MIME_TYPES } from '../constants/mime.js';
import { routes } from '../constants/routes.js';
import { matchPath } from '../utils/paths.js';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const port = Number(process.env.PORT) || 3000;

/**
 * @param {http.ServerResponse} res
 * @param {string} filePath
 */
const sendFile = (res, filePath) => {
    const type =
        MIME_TYPES[path.extname(filePath)] ?? 'application/octet-stream';
    const stream = fs.createReadStream(filePath);

    stream.on('error', () => {
        if (!res.headersSent) {
            sendNotFound(res);
            return;
        }

        res.end();
    });

    res.writeHead(200, { 'Content-Type': type });
    stream.pipe(res);
};

/** @param {http.ServerResponse} res */
const sendNotFound = (res) => {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not Found');
};

/** @param {string} filePath */
const isFile = async (filePath) => {
    try {
        return (await stat(filePath)).isFile();
    } catch {
        return false;
    }
};

/**
 * @param {string} filePath
 * @returns {Promise<string | null>}
 */
const findFile = async (filePath) => {
    if (await isFile(filePath)) {
        return filePath;
    }

    if (path.extname(filePath)) {
        return null;
    }

    const htmlPath = `${filePath}.html`;

    return (await isFile(htmlPath)) ? htmlPath : null;
};

/**
 * @param {string | undefined} requestUrl
 * @returns {{ pathname: string, filePath: string } | null}
 */
const resolveRequestPath = (requestUrl) => {
    let pathname;

    try {
        pathname = decodeURIComponent(
            new URL(requestUrl ?? '/', 'http://localhost').pathname,
        );
    } catch {
        return null;
    }

    if (pathname.includes('\0') || pathname.includes('..')) {
        return null;
    }

    const filePath = path.resolve(root, pathname.slice(1));

    if (filePath !== root && !filePath.startsWith(root + path.sep)) {
        return null;
    }

    return { pathname, filePath };
};

/** @param {string} pathname */
const isSpaRoute = (pathname) =>
    routes.some((route) => matchPath(route.path, pathname));

const server = http.createServer(async (req, res) => {
    try {
        const resolved = resolveRequestPath(req.url);

        if (!resolved) {
            sendNotFound(res);
            return;
        }

        const { pathname, filePath } = resolved;
        const file = await findFile(filePath);

        if (file) {
            sendFile(res, file);
            return;
        }

        if (isSpaRoute(pathname)) {
            sendFile(res, path.join(root, 'index.html'));
            return;
        }

        sendNotFound(res);
    } catch {
        if (!res.headersSent) {
            sendNotFound(res);
        }
    }
});

server.listen(port, () => {
    console.log(`Server running at http://localhost:${port}/`);
});
