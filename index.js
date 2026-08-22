import { getPosts } from './services/blogs.js';
import { BlogList } from './components/BlogList.js';
import { BlogCard } from './components/BlogCard.js';
import { Pagination } from './components/Pagination.js';

const PER_PAGE = 10;
const container = document.querySelector('main');

customElements.define('blog-list', BlogList);
customElements.define('blog-card', BlogCard);
customElements.define('pagination-nav', Pagination);

const list = document.createElement('blog-list');
const pagination = document.createElement('pagination-nav');

list.render();
container.append(list, pagination);

async function load(page) {
    const {
        posts,
        total,
        page: currentPage,
        perPage,
    } = await getPosts({
        page,
        perPage: PER_PAGE,
    });

    list.replaceChildren();

    posts.forEach((post) => {
        const card = document.createElement('blog-card');
        card.create(post.title, post.body);

        card.setAttribute('slot', 'blog-card');

        list.appendChild(card);
    });

    pagination.create({
        displayed: currentPage * perPage,
        total,
        page: currentPage,
        perPage,
        onPageChange: load,
    });
}

load(1);
