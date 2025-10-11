const BASE_URL = "http://localhost:8000/api";

export async function getPosts() {
  const res = await fetch(`${BASE_URL}/posts/`);
  if (!res.ok) throw new Error("Failed to fetch posts");
  return await res.json();
}

export async function getPost(slug) {
  const res = await fetch(`${BASE_URL}/posts/${slug}/`);
  if (!res.ok) throw new Error("Post not found");
  return await res.json();
}

export async function getCategories() {
  const res = await fetch(`${BASE_URL}/categories/`);
  if (!res.ok) throw new Error("Failed to fetch categories");
  return await res.json();
}

export async function createPost(formData) {
  const res = await fetch(`${BASE_URL}/posts/`, {
    method: "POST",
    body: formData,
  });
  if (!res.ok) throw new Error("Failed to create post");
  return await res.json();
}

export async function createComment(data) {
  const res = await fetch(`${BASE_URL}/comments/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to create comment");
  return await res.json();
}
