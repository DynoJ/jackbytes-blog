//src/services/api.js
const API_BASE_URL = '/api';   //Once deployed, this always proxies through Nginx

export async function getPostCount() {
  const res = await fetch(`${API_BASE_URL}/posts/count`);
  if (!res.ok) throw new Error('Failed to fetch post count');
  return res.json();
}

export async function getRecentPosts(count = 3) {
  const res = await fetch(`${API_BASE_URL}/posts/recent?count=${count}`);
  if (!res.ok) throw new Error('Failed to fetch recent posts');
  return res.json();
}

export async function getCategoryPosts(slug) {
  const res = await fetch(`${API_BASE_URL}/posts/category/${slug}`);
  if (!res.ok) throw new Error('Failed to fetch category');
  return res.json();
}

export async function getPostById(id) {
  const res = await fetch(`${API_BASE_URL}/posts/${id}`);
  if (!res.ok) throw new Error('Post not found');
  return res.json();
}

//Create a post (expects data: {title, category, content, …})
export async function createPost(data, token) {
  const res = await fetch(`${API_BASE_URL}/posts`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` })
    },
    body: JSON.stringify(data)
  });
  if (!res.ok) throw new Error('Failed to create post');
  return res.json();
}

//Video upload (not used by NewPost.jsx, but left here if you ever need it)
export async function uploadVideo(file, token) {
  const form = new FormData();
  form.append('file', file);
  const res = await fetch(`${API_BASE_URL}/uploads/video`, {
    method: 'POST',
    headers: {
      ...(token && { Authorization: `Bearer ${token}` })
    },
    body: form,
  });
  if (!res.ok) throw new Error('Video upload failed');
  return res.json(); // { url: "https://…" }
}
