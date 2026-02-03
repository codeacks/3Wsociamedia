import axios from 'axios';

const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api'
});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export const loginUser = (data) => api.post('/auth/login', data);
export const signupUser = (data) => api.post('/auth/signup', data);
export const fetchPosts = () => api.get('/posts');
export const createPost = (formData) => api.post('/posts', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
});
export const likePost = (id) => api.post(`/posts/${id}/like`);
export const commentPost = (id, text) => api.post(`/posts/${id}/comment`, { text });
export const sharePost = (id) => api.post(`/posts/${id}/share`);

// User APIs
export const fetchUserProfile = (username) => api.get(`/users/${username}`);
export const followUser = (username) => api.post(`/users/${username}/follow`);

export default api;
