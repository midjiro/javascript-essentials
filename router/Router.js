/**
 * @typedef {import('../constants/config.js').IRouterConfig} IRouterConfig
 * @typedef {import('../constants/config.js').IRoute} IRoute
 */

import { matchPath } from '../utils/paths.js';

export class Router {
    /** @type {IRoute[]} */
    #routes;
    /** @type {HTMLElement} */
    #outlet;

    /** @param {IRouterConfig} config */
    constructor(config) {
        this.#routes = config.routes;
        this.#outlet = document.querySelector('main');

        document.addEventListener('click', this.#onClick);
        window.addEventListener('popstate', this.#onPopState);

        this.replace(location.pathname);
    }

    /** @param {string} path */
    navigate(path) {
        history.pushState(null, '', path);
        this.#paint(path);
    }

    /** @param {string} path */
    replace(path) {
        history.replaceState(null, '', path);
        this.#paint(path);
    }

    /** @param {MouseEvent} event */
    #onClick = (event) => {
        if (event.defaultPrevented || event.button !== 0) {
            return;
        }

        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
            return;
        }

        const anchor = event
            .composedPath()
            .find((node) => node instanceof HTMLAnchorElement);

        if (
            !anchor ||
            anchor.hasAttribute('download') ||
            anchor.target === '_blank'
        ) {
            return;
        }

        const url = new URL(anchor.href, location.href);

        if (url.origin !== location.origin) {
            return;
        }

        event.preventDefault();
        this.navigate(url.pathname);
    };

    #onPopState = () => {
        this.#paint(location.pathname);
    };

    /** @param {string} pathname */
    #paint(pathname) {
        const match = this.#match(pathname);

        this.#outlet.replaceChildren();

        if (!match) {
            return;
        }

        const { view, params } = match;

        this.#outlet.append(view);

        if (typeof view.render === 'function') {
            view.render(params);
        }
    }

    /**
     * @param {string} pathname
     * @returns {{ view: HTMLElement, params: Record<string, string> } | null}
     */
    #match(pathname) {
        for (const route of this.#routes) {
            const params = matchPath(route.path, pathname);

            if (params) {
                return { view: route.view, params };
            }
        }

        return null;
    }
}
