const BASE_URL = 'https://jsonplaceholder.typicode.com';

export const getPosts = async () => {
    const res = await fetch(`${BASE_URL}/posts`);

    if (!res.ok) {
        throw new Error('Failed to fetch posts');
    }

    return res.json();
};

export const getPostById = async (id) => {
    const res = await fetch(`${BASE_URL}/posts/${id}`);

    if (!res.ok) {
        throw new Error('Failed to fetch post');
    }

    return res.json();
};
