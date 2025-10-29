import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'https://aphrdi-backend.onrender.com/api';

// Create axios instance
const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add token
axiosInstance.interceptors.request.use(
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

// Response interceptor for error handling
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/';
    }
    return Promise.reject(error);
  }
);

// API Service
const api = {
  // Authentication
  auth: {
    login: (credentials) => axiosInstance.post('/auth/login', credentials),
    signup: (userData) => axiosInstance.post('/auth/signup', userData),
    getProfile: () => axiosInstance.get('/auth/me'),
  },

  // Modules
  modules: {
    getAll: (params = '') => axiosInstance.get(`/modules${params}`),
    getById: (id) => axiosInstance.get(`/modules/${id}`),
    create: (data) => axiosInstance.post('/modules', data),
    update: (id, data) => axiosInstance.put(`/modules/${id}`, data),
    delete: (id) => axiosInstance.delete(`/modules/${id}`),
  },

  // Quizzes
  quizzes: {
    getAll: (moduleId) => axiosInstance.get(`/quizzes?moduleId=${moduleId}`),
    getById: (id) => axiosInstance.get(`/quizzes/${id}`),
    submit: (id, answers) => axiosInstance.post(`/quizzes/${id}/submit`, answers),
    getAttempts: (id) => axiosInstance.get(`/quizzes/${id}/attempts`),
  },

  // Gamification
  gamification: {
    getProfile: () => axiosInstance.get('/gamification/profile'),
    getLeaderboard: (limit = 10) => axiosInstance.get(`/gamification/leaderboard?limit=${limit}`),
    getBadges: () => axiosInstance.get('/gamification/badges'),
    getAchievements: () => axiosInstance.get('/gamification/achievements'),
  },

  // Adaptive Learning
  adaptive: {
    getRecommendations: () => axiosInstance.get('/adaptive/recommendations'),
    getAnalytics: () => axiosInstance.get('/adaptive/analytics'),
    trackProgress: (moduleId, data) => axiosInstance.post(`/adaptive/progress/${moduleId}`, data),
  },

  // Admin
  admin: {
    getDashboard: () => axiosInstance.get('/admin/dashboard'),
    getUsers: (params = '') => axiosInstance.get(`/admin/users${params}`),
    updateUserStatus: (id, data) => axiosInstance.put(`/admin/users/${id}/status`, data),
    getUserEngagement: (id) => axiosInstance.get(`/admin/users/${id}/engagement`),
  },
};

export default api;