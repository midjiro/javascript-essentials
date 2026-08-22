import { getPosts } from './services/blogs.js';
import { BlogList } from './components/BlogList.js';
import { BlogCard } from './components/BlogCard.js';

const container = document.querySelector('main');

customElements.define('blog-list', BlogList);
customElements.define('blog-card', BlogCard);

const list = document.createElement('blog-list');

const posts = await getPosts();

list.render();

posts.forEach((post) => {
    const card = document.createElement('blog-card');
    card.create(post.title, post.body);

    card.setAttribute('slot', 'blog-card');

    list.appendChild(card);
});
container.appendChild(list);
