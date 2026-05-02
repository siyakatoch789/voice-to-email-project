// src/modules/user/api/services/api-client.js
import axios from 'axios';

// Create an Axios instance
const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api', // set your backend URL
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor (optional: attach token if you have auth)
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken'); // example: storing token in localStorage
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor (optional: global error handling)
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // Handle common errors globally
    if (error.response) {
      console.error('API Error:', error.response.data.message || error.message);
    } else {
      console.error('Network Error:', error.message);
    }
    return Promise.reject(error);
  }
);

export default apiClient;

