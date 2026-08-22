import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useAuthStore } from '../store/authStore';

const API_BASE_URL = process.env.API_BASE_URL || 'http://localhost:3000/api/v1';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  async (config) => {
    const token = await AsyncStorage.getItem('token');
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
  async (error) => {
    if (error.response?.status === 401) {
      await AsyncStorage.removeItem('token');
      await AsyncStorage.removeItem('user');
      await useAuthStore.getState().logout();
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
