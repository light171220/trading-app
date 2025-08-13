import api from './api';

export const portfolioService = {
  getPortfolio: async () => {
    try {
      const response = await api.get('/portfolio');
      return response;
    } catch (error) {
      console.error('Error fetching portfolio:', error);
      throw error;
    }
  },

  getPortfolioSummary: async () => {
    try {
      const response = await api.get('/portfolio/summary');
      return response;
    } catch (error) {
      console.error('Error fetching portfolio summary:', error);
      throw error;
    }
  },

  buyStock: async (tradeData) => {
    try {
      const response = await api.post('/portfolio/buy', tradeData);
      return response;
    } catch (error) {
      console.error('Error buying stock:', error);
      throw error;
    }
  },

  sellStock: async (tradeData) => {
    try {
      const response = await api.post('/portfolio/sell', tradeData);
      return response;
    } catch (error) {
      console.error('Error selling stock:', error);
      throw error;
    }
  },

  getTransactions: async (params = {}) => {
    try {
      const response = await api.get('/transactions', { params });
      return response;
    } catch (error) {
      console.error('Error fetching transactions:', error);
      throw error;
    }
  },

  getTransaction: async (id) => {
    try {
      const response = await api.get(`/transactions/${id}`);
      return response;
    } catch (error) {
      console.error('Error fetching transaction:', error);
      throw error;
    }
  },

  addFunds: async (amount) => {
    try {
      const response = await api.post('/user/add-funds', { amount });
      return response;
    } catch (error) {
      console.error('Error adding funds:', error);
      throw error;
    }
  },

  updateProfile: async (userData) => {
    try {
      const response = await api.put('/user/profile', userData);
      return response;
    } catch (error) {
      console.error('Error updating profile:', error);
      throw error;
    }
  }
};