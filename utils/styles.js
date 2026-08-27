import { IMPORT_REGEX } from '../constants/path.js';
import { STYLES, STYLES_FLATTENED } from '../constants/cache.js';

const get = (url) => {
    if (STYLES_FLATTENED.has(url)) return STYLES_FLATTENED.get(url);

    STYLES_FLATTENED.set(
        url,
        fetch(url).then(async (response) => {
            if (!response.ok) {
                throw new Error(`Failed to load stylesheet: ${url}`);
            }

            return response.text();
        }),
    );

    return STYLES_FLATTENED.get(url);
};

const flatten = async (css, baseUrl) => {
    const matches = [...css.matchAll(IMPORT_REGEX)];
    let result = css;

    for (const match of matches) {
        const resolved = new URL(match[1], baseUrl).href;

        try {
            const flattened = await flatten(await get(resolved), resolved);
            result = result.replace(match[0], flattened);
        } catch (error) {
            console.error(error);
            result = result.replace(match[0], '');
        }
    }

    return result;
};

const buildStylesObject = async (path) => {
    const css = await flatten(await get(path), path);
    const sheet = new CSSStyleSheet({
        baseURL: path,
    });
    sheet.replaceSync(css);
    return sheet;
};

const loadSheet = (href) => {
    if (STYLES.has(href)) return STYLES.get(href);

    const path = new URL(href, window.location.href).href;

    STYLES.set(href, buildStylesObject(path));

    return STYLES.get(href);
};

export async function attachStyles(shadow, href, ...nodes) {
    const sheet = await loadSheet(href);
    shadow.adoptedStyleSheets = [...shadow.adoptedStyleSheets, sheet];
    shadow.append(...nodes);
}
