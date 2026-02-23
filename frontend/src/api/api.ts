import axios from 'axios';

const api = axios.create({
  // This points to your Django backend
  baseURL: 'http://127.0.0.1:8000/api/',
});

// This "Interceptor" automatically attaches your Token if you are logged in
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;