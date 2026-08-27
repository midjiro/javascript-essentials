/**
 * @typedef {Object} IRoute
 * @property {string} path
 * @property {HTMLElement} view
 *
 * @typedef {Object} IRouterConfig
 * @property {IRoute[]} routes
 */

import '../views/BlogList.js';
import '../views/BlogDetails.js';
import { routes } from './routes.js';

const viewByPath = {
    '/': 'blog-list-page',
    '/posts/:id': 'blog-details-page',
};

export const routerConfig = {
    routes: routes.map((route) => ({
        path: route.path,
        view: document.createElement(viewByPath[route.path]),
    })),
};
