import axios from 'axios';
import { useAuthStore } from '../store/authStore';
import { clearSession } from './session';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api/v1';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      clearSession();
      useAuthStore.getState().logout();
      if (window.location.pathname !== '/login') {
        window.location.assign('/login');
      }
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  signup: (data) => api.post('/auth/signup', data),
  login: (data) => api.post('/auth/login', data),
  logout: () => api.post('/auth/logout'),
  getMe: () => api.get('/auth/me'),
};

export const weightAPI = {
  log: (data) => api.post('/weight', data),
  getLogs: (params) => api.get('/weight', { params }),
  getAnalytics: () => api.get('/weight/analytics'),
  delete: (id) => api.delete(`/weight/${id}`),
};

export const mealAPI = {
  log: (data) => api.post('/meals', data),
  getMeals: (params) => api.get('/meals', { params }),
  getNutritionSummary: (params) => api.get('/meals/nutrition-summary', { params }),
  searchIndianMeals: (params) => api.get('/meals/indian-meals', { params }),
  delete: (id) => api.delete(`/meals/${id}`),
};

export const workoutAPI = {
  log: (data) => api.post('/workouts', data),
  getWorkouts: (params) => api.get('/workouts', { params }),
  calculateCalories: (data) => api.post('/workouts/calculate-calories', data),
  delete: (id) => api.delete(`/workouts/${id}`),
};

export const stepAPI = {
  getSteps: (params) => api.get('/steps', { params }),
  getAnalytics: () => api.get('/steps/analytics'),
  sync: (data) => api.post('/steps/sync', data),
};

export const analyticsAPI = {
  getDashboard: () => api.get('/analytics/dashboard'),
  getWeekly: () => api.get('/analytics/weekly'),
  getMonthly: () => api.get('/analytics/monthly'),
  getProgress: () => api.get('/analytics/progress'),
};

export const googleFitAPI = {
  getAuthUrl: () => api.get('/google-fit/auth'),
  sync: () => api.post('/google-fit/sync'),
  disconnect: () => api.post('/google-fit/disconnect'),
};

export default api;
