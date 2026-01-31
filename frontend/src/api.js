import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5001/api';

export const authAPI = {
  signup: (username, email, password) =>
    axios.post(`${API_BASE_URL}/auth/signup`, { username, email, password }),
  
  login: (email, password) =>
    axios.post(`${API_BASE_URL}/auth/login`, { email, password }),
  
  getMe: (token) =>
    axios.get(`${API_BASE_URL}/auth/me`, {
      headers: { Authorization: `Bearer ${token}` }
    })
};

export const postsAPI = {
  createPost: (text, image, token) =>
    axios.post(`${API_BASE_URL}/posts`, { text, image }, {
      headers: { Authorization: `Bearer ${token}` }
    }),
  
  getPosts: () =>
    axios.get(`${API_BASE_URL}/posts`),
  
  getPost: (id) =>
    axios.get(`${API_BASE_URL}/posts/${id}`),
  
  editPost: (id, text, image, token) =>
    axios.patch(`${API_BASE_URL}/posts/${id}`, { text, image }, {
      headers: { Authorization: `Bearer ${token}` }
    }),
  
  likePost: (id, token) =>
    axios.post(`${API_BASE_URL}/posts/${id}/like`, {}, {
      headers: { Authorization: `Bearer ${token}` }
    }),
  
  addComment: (id, text, token) =>
    axios.post(`${API_BASE_URL}/posts/${id}/comment`, { text }, {
      headers: { Authorization: `Bearer ${token}` }
    }),
  
  deletePost: (id, token) =>
    axios.delete(`${API_BASE_URL}/posts/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    })
};
