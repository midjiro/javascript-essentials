/**
 * @param {string} pattern
 * @param {string} pathname
 * @returns {Record<string, string> | null}
 */
export const matchPath = (pattern, pathname) => {
    if (pattern === '/') {
        return pathname === '/' ? {} : null;
    }

    const patternParts = pattern.split('/').filter(Boolean);
    const pathParts = pathname.split('/').filter(Boolean);

    if (patternParts.length !== pathParts.length) {
        return null;
    }

    /** @type {Record<string, string>} */
    const params = {};

    for (let i = 0; i < patternParts.length; i++) {
        const part = patternParts[i];

        if (part.startsWith(':')) {
            params[part.slice(1)] = decodeURIComponent(pathParts[i]);
            continue;
        }

        if (part !== pathParts[i]) {
            return null;
        }
    }

    return params;
};
