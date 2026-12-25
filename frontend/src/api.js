// Central API configuration with automatic JWT token attachment
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001';

// Create a configured axios instance
const api = axios.create({
    baseURL: API_URL,
});

// Automatically attach JWT token to every request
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

// Handle 401/403 responses globally (e.g., token expired)
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response && (error.response.status === 401 || error.response.status === 403)) {
            // Token expired or invalid — optionally redirect to login
            console.warn('Auth error:', error.response.data?.message);
        }
        return Promise.reject(error);
    }
);

export { API_URL };
export default api;
