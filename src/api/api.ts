import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api';

export const api = axios.create({
    baseURL: API_URL,
    headers: {
        // 'Content-Type': 'application/json'
    }
});

export const AUTH_LOGOUT_EVENT = 'auth:logout';

// Добавляем перехватчик для добавления токена
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    
    if (token && config.headers) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

// Добавляем перехватчик для обработки ошибок
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem('token');
            localStorage.removeItem('userId');
            window.dispatchEvent(new Event(AUTH_LOGOUT_EVENT));
        }
        return Promise.reject(error);
    }
); 