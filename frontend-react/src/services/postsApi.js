export async function getAllePosts() {
    const response = await fetch('/api/posts');
    return response.json();
}

export async function getPostById(id) {
    const response = await fetch(`/api/posts/${id}`);
    return response.json();
}