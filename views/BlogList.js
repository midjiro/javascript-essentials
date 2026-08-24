import { getPosts } from '../services/blogs.js';
import { List, Card, Pagination } from '../features/index.js';

customElements.define('blog-list', List);
customElements.define('blog-card', Card);
customElements.define('pagination-nav', Pagination);

class BlogList {
    #page = 1;
    #perPage = 10;

    #list;
    #pagination;

    constructor() {
        const container = document.querySelector('main');

        this.#list = document.createElement('blog-list');
        this.#pagination = document.createElement('pagination-nav');

        container.append(this.#list, this.#pagination);
    }

    async render(page = this.#page) {
        this.#page = page;

        const res = await getPosts({
            page: this.#page,
            perPage: this.#perPage,
        });
        this.#list.replaceChildren();

        const cardPromises = res.posts.map(async (post) => {
            const card = document.createElement('blog-card');
            card.setAttribute('slot', 'blog-card');
            this.#list.appendChild(card);
            await card.render(post.title, post.body);
        });

        await Promise.all(cardPromises);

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

const blogListView = new BlogList();
blogListView.render();
