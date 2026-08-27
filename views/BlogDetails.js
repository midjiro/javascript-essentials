import { getPostById } from '../services/blogs.js';
import { Article } from '../features/index.js';

customElements.define('blog-article', Article);

export class BlogDetails extends HTMLElement {
    #article;

    constructor() {
        super();
    }

    connectedCallback() {
        if (!this.#article) {
            this.#article = document.createElement('blog-article');
            this.append(this.#article);
        }
    }

    async render({ id } = {}) {
        if (!id || !this.#article) {
            return;
        }

        const post = await getPostById(id);
        await this.#article.render(post);
    }
}

customElements.define('blog-details-page', BlogDetails);
