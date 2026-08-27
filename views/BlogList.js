import { getPosts } from '../services/blogs.js';
import { List, Card, Pagination } from '../features/index.js';

customElements.define('blog-list', List);
customElements.define('blog-card', Card);
customElements.define('pagination-nav', Pagination);

export class BlogList extends HTMLElement {
    #page = 1;
    #perPage = 10;

    #list;
    #pagination;

    constructor() {
        super();
    }

    connectedCallback() {
        if (!this.#list) {
            this.#list = document.createElement('blog-list');
            this.#pagination = document.createElement('pagination-nav');
            this.append(this.#list, this.#pagination);
        }

        this.render();
    }

    async render(page = this.#page) {
        if (typeof page !== 'number') {
            return;
        }

        this.#page = page;

        this.#list.replaceChildren();

        const res = await getPosts({
            page: this.#page,
            perPage: this.#perPage,
        });

        if (res.posts.length === 0) {
            const empty = document.createElement('p');
            empty.slot = 'blog-card';
            empty.textContent = 'No blog items found';
            this.#list.append(empty);
        } else {
            const cardPromises = res.posts.map(async (post) => {
                const card = document.createElement('blog-card');
                card.setAttribute('slot', 'blog-card');
                this.#list.appendChild(card);
                await card.render(post.title, post.body, post.id);
            });

            await Promise.all(cardPromises);
        }

        await this.#pagination.render({
            displayed: this.#page * this.#perPage,
            total: res.total,
            page: res.page,
            perPage: res.perPage,
            onPageChange: this.render.bind(this),
        });

        return res;
    }
}

customElements.define('blog-list-page', BlogList);
