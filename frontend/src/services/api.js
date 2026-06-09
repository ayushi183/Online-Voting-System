/**
 * Axios API Service Client
 * Configures the base URL for the backend API and handles request/response interception
 * (e.g. automatically attaching JWT authorization headers).
 */
import axios from 'axios';
import { toast } from 'react-hot-toast';

// Create instance pointing to Express server port
const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor: Attach Auth Token if it exists in localStorage
API.interceptors.request.use(
  (config) => {
    const user = JSON.parse(localStorage.getItem('user'));
    if (user && user.token) {
      config.headers.Authorization = `Bearer ${user.token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response Interceptor: Global Error Handling and Toast notifications
API.interceptors.response.use(
  (response) => response,
  (error) => {
    const message = error.response?.data?.message || 'Something went wrong. Please try again.';
    console.error('API Error Response:', error);
    
    // Provide visual feedback for errors
    toast.error(message, {
      id: 'api-error', // Prevent duplicate toast messages
    });

    return Promise.reject(error);
  }
);

export default API;
