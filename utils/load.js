import { TEMPLATES } from '../constants/cache.js';

const loadHtml = async (url) => {
    try {
        const html = await fetch(url);
        if (!html.ok) {
            throw new Error(`Failed to load template: ${url}`);
        }
        return html.text();
    } catch (error) {
        console.error(error);
    }
};

const parseHtml = (html) => {
    try {
        if (!html) throw Error('Nothing to parse');
        const parsed = new DOMParser().parseFromString(html, 'text/html');
        const fromFile = parsed.querySelector('template');
        if (!fromFile) {
            throw Error('No <template> found in loaded HTML');
        }
        return fromFile;
    } catch (error) {
        console.error(error);
    }
};

export const loadTemplate = (url) => {
    if (!TEMPLATES.has(url)) {
        TEMPLATES.set(url, loadHtml(url).then(parseHtml));
    }

    return TEMPLATES.get(url);
};
