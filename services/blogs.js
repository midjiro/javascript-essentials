const BASE_URL = 'https://jsonplaceholder.typicode.com';

export const getPosts = async ({ page = 1, perPage = 10 } = {}) => {
    const params = new URLSearchParams({
        _page: String(page),
        _limit: String(perPage),
    });

    const res = await fetch(`${BASE_URL}/posts?${params}`);

    if (!res.ok) {
        throw new Error('Failed to fetch posts');
    }

    const posts = await res.json();
    const total = Number(res.headers.get('X-Total-Count')) || posts.length;

    return { posts, total, page, perPage };
};

export const getPostById = async (id) => {
    const res = await fetch(`${BASE_URL}/posts/${id}`);

    if (!res.ok) {
        throw new Error('Failed to fetch post');
    }

    return res.json();
};
