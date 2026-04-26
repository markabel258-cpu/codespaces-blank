import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

let token = localStorage.getItem('token');

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API calls
export const authAPI = {
  login: (username, password) => api.post('/auth/login', { username, password }),
  register: (data) => api.post('/auth/register', data),
};

// Guest API calls
export const guestAPI = {
  getAll: () => api.get('/guests'),
  getById: (id) => api.get(`/guests/${id}`),
  create: (data) => api.post('/guests', data),
  update: (id, data) => api.put(`/guests/${id}`, data),
  delete: (id) => api.delete(`/guests/${id}`),
};

// Order API calls
export const orderAPI = {
  getAll: () => api.get('/orders'),
  getById: (id) => api.get(`/orders/${id}`),
  create: (data) => api.post('/orders', data),
  updateStatus: (id, status) => api.put(`/orders/${id}`, { status }),
};

// Menu API calls
export const menuAPI = {
  getItems: () => api.get('/menu/items'),
  getCategories: () => api.get('/menu/categories'),
  getItemsByCategory: (categoryId) => api.get(`/menu/category/${categoryId}`),
  createItem: (data) => api.post('/menu/items', data),
  updateItem: (id, data) => api.put(`/menu/items/${id}`, data),
  deleteItem: (id) => api.delete(`/menu/items/${id}`),
};

// Inventory API calls
export const inventoryAPI = {
  getAll: () => api.get('/inventory'),
  getLowStock: () => api.get('/inventory/low-stock'),
  create: (data) => api.post('/inventory', data),
  update: (id, data) => api.put(`/inventory/${id}`, data),
  delete: (id) => api.delete(`/inventory/${id}`),
};

// Payment API calls
export const paymentAPI = {
  process: (data) => api.post('/payments', data),
  getHistory: (guestId) => api.get(`/payments/history/${guestId}`),
  refund: (paymentId) => api.post(`/payments/${paymentId}/refund`),
};

// Staff API calls
export const staffAPI = {
  getAll: () => api.get('/staff'),
  getById: (id) => api.get(`/staff/${id}`),
  getByRole: (role) => api.get(`/staff/role/${role}`),
  update: (id, data) => api.put(`/staff/${id}`, data),
  deactivate: (id) => api.delete(`/staff/${id}`),
};

// Report API calls
export const reportAPI = {
  getSalesReport: (params) => api.get('/reports/sales', { params }),
  getInventoryReport: () => api.get('/reports/inventory'),
  getGuestReport: () => api.get('/reports/guests'),
  getMenuPopularity: () => api.get('/reports/menu-popularity'),
  getDashboardStats: () => api.get('/reports/dashboard'),
};

// Room API calls
export const roomAPI = {
  getAll: () => api.get('/rooms'),
  getById: (id) => api.get(`/rooms/${id}`),
  getAvailable: () => api.get('/rooms/available'),
  updateStatus: (id, status) => api.put(`/rooms/${id}`, { status }),
};

export default api;
