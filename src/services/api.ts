import axios from 'axios';

// Default to Laravel API endpoint, but can be configured in .env
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

// Create an Axios instance
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

// Create Mock API for frontend-only usage when backend is not ready
// The "isGuest" approach will store things locally.

export const mockApi = {
  // Simulate API delay
  delay: (ms: number) => new Promise(resolve => setTimeout(resolve, ms)),
  
  saveData: (key: string, data: any) => {
    localStorage.setItem(`focusflow_${key}`, JSON.stringify(data));
  },
  
  getData: (key: string) => {
    const data = localStorage.getItem(`focusflow_${key}`);
    return data ? JSON.parse(data) : null;
  }
};

export default api;
