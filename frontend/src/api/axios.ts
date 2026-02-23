import axios from 'axios';

// This reads the URL from the .env file automatically
const API_URL = import.meta.env.VITE_API_URL;

const api = axios.create({
    baseURL: API_URL,
});

export default api;