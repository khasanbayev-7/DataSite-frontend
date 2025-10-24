import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const aboutAPI = {
  getAbout: () => api.get('/api/about/'),
};

export const productsAPI = {
  getProducts: () => api.get('/api/products/'),
};

export const newsAPI = {
  getNews: () => api.get('/api/news/'),
};

export const contactsAPI = {
  submitContact: (data: { name: string; email: string; message: string }) =>
    api.post('/api/contacts/', data),
};

export default api;
