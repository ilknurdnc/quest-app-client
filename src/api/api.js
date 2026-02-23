const BASE_URL = "/questapp/api";

export const apiRequest = (url, options = {}) => {
  return fetch(BASE_URL + url, {
    headers: {
      "Content-Type": "application/json",
      ...options.headers
    },
    ...options
  }).then(res => res.json());
};

export const fetchPosts = (page, size) => {
  return apiRequest(`/posts?page=${page}&size=${size}`);
};

export const createPost = (body) => {
  return apiRequest("/posts", {
    method: "POST",
    body: JSON.stringify(body)
  });
};
export const createComment = (body) => {
  return apiRequest("/comments", {
    method: "POST",
    body: JSON.stringify(body)
  });
};
export const fetchCommentsByPostId = (postId) => {
  return apiRequest(`/comments?postId=${postId}`);
};