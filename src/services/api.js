import axios from 'axios';

// Base URL from .env
const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
});

// Attach JWT token to every request if it exists
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// If 401, clear storage and reload
API.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

// ── AUTH ─────────────────────────────────────────
export const registerUser   = (data) => API.post('/auth/register', data);
export const loginUser      = (data) => API.post('/auth/login', data);
export const loginAdmin     = (data) => API.post('/auth/admin/login', data);
export const getMe          = ()     => API.get('/auth/me');

// ── BOOKS (public) ───────────────────────────────
export const getBooks       = (params) => API.get('/books', { params });
export const getBook        = (id)     => API.get(`/books/${id}`);
export const getGenres      = ()       => API.get('/books/genres');

// ── BOOKS (admin) ────────────────────────────────
export const getAdminBooks  = (params) => API.get('/books/admin/all', { params });
export const getLowStock    = ()       => API.get('/books/admin/low-stock');
export const createBook     = (data)   => API.post('/books', data); // FormData
export const updateBook     = (id, data) => API.put(`/books/${id}`, data);
export const deleteBook     = (id)     => API.delete(`/books/${id}`);

// ── CART ─────────────────────────────────────────
export const getCart        = ()       => API.get('/cart');
export const addToCart      = (data)   => API.post('/cart', data);
export const updateCartItem = (bookId, data) => API.put(`/cart/${bookId}`, data);
export const removeFromCart = (bookId) => API.delete(`/cart/${bookId}`);
export const clearCart      = ()       => API.delete('/cart');

// ── ORDERS ───────────────────────────────────────
export const checkout       = (data)   => API.post('/orders/checkout', data);
export const getMyOrders    = (params) => API.get('/orders', { params });
export const getOrder       = (id)     => API.get(`/orders/${id}`);

// ── ADMIN ─────────────────────────────────────────
export const getDashboard   = ()       => API.get('/admin/dashboard');
export const getAllOrders    = (params) => API.get('/orders/admin/all', { params });
export const updateOrderStatus = (id, data) => API.put(`/orders/admin/${id}/status`, data);
export const getAllUsers     = ()       => API.get('/admin/users');
