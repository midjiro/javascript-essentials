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
        return fromFile;
    } catch (error) {
        console.error(error);
    }
};

export const loadTemplate = async (url) => {
    const html = await loadHtml(url);
    const template = parseHtml(html);
    return template;
};
