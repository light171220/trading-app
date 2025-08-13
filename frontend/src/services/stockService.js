import api from './api';

export const stockService = {
  getAllStocks: async (params = {}) => {
    try {
      const response = await api.get('/stocks', { params });
      return response;
    } catch (error) {
      console.error('Error fetching stocks:', error);
      throw error;
    }
  },

  getStockDetails: async (symbol) => {
    try {
      const response = await api.get(`/stocks/${symbol}`);
      return response;
    } catch (error) {
      console.error('Error fetching stock details:', error);
      throw error;
    }
  },

  getStockChart: async (symbol, period = '7d') => {
    try {
      const response = await api.get(`/stocks/${symbol}/chart`, {
        params: { period }
      });
      return response;
    } catch (error) {
      console.error('Error fetching stock chart:', error);
      throw error;
    }
  },

  searchStocks: async (query) => {
    try {
      const response = await api.get('/stocks', {
        params: { search: query }
      });
      return response;
    } catch (error) {
      console.error('Error searching stocks:', error);
      throw error;
    }
  },

  getStocksBySector: async (sector) => {
    try {
      const response = await api.get('/stocks', {
        params: { sector }
      });
      return response;
    } catch (error) {
      console.error('Error fetching stocks by sector:', error);
      throw error;
    }
  }
};