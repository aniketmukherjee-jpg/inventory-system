import axios from 'axios';

const API_URL = 'http://localhost:5000/api/products';

const api = {

  fetchProducts: async (search = '', category = '') => {
    try {
      const params = {};
      if (search) params.search = search;
      if (category && category !== 'All') params.category = category;
      
      const response = await axios.get(API_URL, { params });
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || 'Error fetching products';
    }
  },

  fetchLowStock: async () => {
    try {
      const response = await axios.get(`${API_URL}/low-stock`);
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || 'Error fetching low stock list';
    }
  },

  createProduct: async (productData) => {
    try {
      const response = await axios.post(API_URL, productData);
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || 'Error creating product';
    }
  },

  updateProduct: async (id, productData) => {
    try {
      const response = await axios.put(`${API_URL}/${id}`, productData);
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || 'Error updating product';
    }
  },

  deleteProduct: async (id) => {
    try {
      const response = await axios.delete(`${API_URL}/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || 'Error deleting product';
    }
  }
};

export default api;
