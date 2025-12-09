import axios from 'axios';
import { useAuthStore } from '@/stores/authStore';
import toast from 'react-hot-toast';

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api',
    timeout: 30000,
});

// Request interceptor
api.interceptors.request.use((config) => {
    try {
        const token = useAuthStore.getState().token;
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
    } catch (e) {
        // console.error('Error getting token', e);
    }
    return config;
});

// Response interceptor
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            useAuthStore.getState().logout();
            toast.error('Sessão expirada. Faça login novamente.');
            window.location.href = '/login';
        }

        const message = error.response?.data?.message || 'Erro ao processar requisição';
        toast.error(message);

        return Promise.reject(error);
    }
);

export default api;
