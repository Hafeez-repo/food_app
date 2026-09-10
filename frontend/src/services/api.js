import axios from 'axios';

// Base URL for FastAPI backend (relative path in production, localhost in development)
const API_BASE_URL = import.meta.env.VITE_API_URL !== undefined 
  ? import.meta.env.VITE_API_URL 
  : (import.meta.env.PROD ? '' : 'http://localhost:8000');

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

// Response interceptor for centralized error logging
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const errorDetails = {
      message: error.message,
      url: error.config?.url,
      method: error.config?.method?.toUpperCase(),
      status: error.response?.status,
      data: error.response?.data,
    };
    console.error('[API Service Error]', errorDetails);
    return Promise.reject(error);
  }
);

// Category API endpoints
export const categoriesApi = {
  getAll: async () => {
    const response = await api.get('/api/categories');
    return response.data;
  },
};

// Restaurant API endpoints
export const restaurantsApi = {
  getAll: async () => {
    const response = await api.get('/api/restaurants');
    return response.data;
  },
};

// Root / Health check API
export const healthApi = {
  check: async () => {
    const response = await api.get('/');
    return response.data;
  },
};

// Orders API endpoints
export const ordersApi = {
  create: async (orderData) => {
    const response = await api.post('/api/orders', orderData);
    return response.data;
  },
  getAll: async () => {
    const response = await api.get('/api/orders');
    return response.data;
  },
  getById: async (orderId) => {
    const response = await api.get(`/api/orders/${orderId}`);
    return response.data;
  },
};

export default api;

