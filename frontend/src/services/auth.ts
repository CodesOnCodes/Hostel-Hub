import api from './api';

export const authService = {
  register: async (userData: any) => {
    // Ensure this matches the path in your Django urls.py
    const response = await api.post('/signup/', userData);
    return response; // Axios wraps the response in a 'data' object
  },
  
  login: async (credentials: any) => {
    const response = await api.post('/login/', credentials);
    return response;
  }
};