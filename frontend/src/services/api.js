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

// Request interceptor — attach Bearer token from localStorage automatically
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('foodie_token');
  if (token) {
    config.headers['Authorization'] = `Bearer ${token}`;
  }
  return config;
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

// ---------------------------------------------------------------------------
// Auth API
// ---------------------------------------------------------------------------
export const authApi = {
  register: async (data) => {
    const response = await api.post('/api/auth/register', data);
    return response.data;
  },
  login: async (data) => {
    const response = await api.post('/api/auth/login', data);
    return response.data;
  },
  me: async (token) => {
    const response = await api.get('/api/auth/me', {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  },
  logout: async () => {
    const response = await api.post('/api/auth/logout');
    return response.data;
  },
};

// ---------------------------------------------------------------------------
// Cart API (all require auth — interceptor adds token automatically)
// ---------------------------------------------------------------------------
export const cartApi = {
  getCart: async () => {
    const response = await api.get('/api/cart');
    return response.data;
  },
  addToCart: async (food_id, quantity = 1) => {
    const response = await api.post('/api/cart', { food_id, quantity });
    return response.data;
  },
  updateCartItem: async (food_id, quantity) => {
    const response = await api.put(`/api/cart/${food_id}`, { quantity });
    return response.data;
  },
  removeCartItem: async (food_id) => {
    const response = await api.delete(`/api/cart/${food_id}`);
    return response.data;
  },
  clearCart: async () => {
    const response = await api.delete('/api/cart');
    return response.data;
  },
};

// ---------------------------------------------------------------------------
// Category API endpoints
// ---------------------------------------------------------------------------
export const categoriesApi = {
  getAll: async () => {
    const response = await api.get('/api/categories');
    return response.data;
  },
};

// ---------------------------------------------------------------------------
// Foods API endpoints
// ---------------------------------------------------------------------------
export const foodsApi = {
  getAll: async (params = {}) => {
    const response = await api.get('/api/foods', { params });
    return response.data;
  },
};

// ---------------------------------------------------------------------------
// Restaurant API endpoints
// ---------------------------------------------------------------------------
export const restaurantsApi = {
  getAll: async () => {
    const response = await api.get('/api/restaurants');
    return response.data;
  },
};

export const offersApi = {
  getAll: async (restaurant = 'all') => {
    const params = restaurant && restaurant !== 'all' ? { restaurant } : {};
    const response = await api.get('/api/offers', { params });
    return response.data;
  },
};

// ---------------------------------------------------------------------------
// Root / Health check API
// ---------------------------------------------------------------------------
export const healthApi = {
  check: async () => {
    const response = await api.get('/');
    return response.data;
  },
};

// ---------------------------------------------------------------------------
// Orders API endpoints (all require auth)
// ---------------------------------------------------------------------------
export const ordersApi = {
  create: async (orderData) => {
    const response = await api.post('/api/orders', orderData);
    return response.data;
  },
  createRazorpayOrder: async (amount) => {
    const response = await api.post('/api/orders/razorpay-order', { amount });
    return response.data;
  },
  verifyRazorpayPayment: async (paymentData) => {
    const response = await api.post('/api/orders/verify-payment', paymentData);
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

// ---------------------------------------------------------------------------
// Customer Reviews API endpoints
// ---------------------------------------------------------------------------
export const reviewsApi = {
  getAll: async () => {
    const response = await api.get('/api/reviews');
    return response.data;
  },
  create: async (reviewData) => {
    const response = await api.post('/api/reviews', reviewData);
    return response.data;
  },
  remove: async (reviewId) => {
    const response = await api.delete(`/api/reviews/${reviewId}`);
    return response.data;
  },
};

// ---------------------------------------------------------------------------
// AI Chef Food Concierge API endpoint
// ---------------------------------------------------------------------------
export const aiChefApi = {
  ask: async (payload) => {
    const response = await api.post('/api/ai-chef', payload, {
      timeout: 25000,
    });
    return response.data;
  },
};

export default api;
