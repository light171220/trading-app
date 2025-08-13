import api from './api';

export const authService = {
  login: async (credentials) => {
    const response = await api.post('/auth/login', credentials);
    return response;
  },

  register: async (userData) => {
    const response = await api.post('/auth/register', userData);
    return response;
  },

  getCurrentUser: async () => {
    const response = await api.get('/user/profile');
    return response;
  },

  logout: () => {
    localStorage.removeItem('token');
  },

  refreshToken: async () => {
    const response = await api.post('/auth/refresh');
    return response;
  }
};