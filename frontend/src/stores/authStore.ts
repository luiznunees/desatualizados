import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import api from '@/services/api';

interface User {
    id: string;
    nome: string;
    email: string;
    whatsapp: string;
    role: 'admin' | 'corretor';
}

interface AuthStore {
    user: User | null;
    token: string | null;
    isAuthenticated: boolean;
    login: (email: string, password: string, remember?: boolean) => Promise<void>;
    logout: () => void;
    updateUser: (user: Partial<User>) => void;
}

export const useAuthStore = create<AuthStore>()(
    persist(
        (set) => ({
            user: null,
            token: null,
            isAuthenticated: false,

            login: async (email, password, _remember = false) => {
                const response = await api.post('/auth/login', { email, password });
                const { user, token } = response.data;

                set({ user, token, isAuthenticated: true });

                // Update default header manually if needed, though interceptor handles it
                api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
            },

            logout: () => {
                set({ user: null, token: null, isAuthenticated: false });
                delete api.defaults.headers.common['Authorization'];
            },

            updateUser: (userData) => {
                set((state) => ({
                    user: state.user ? { ...state.user, ...userData } : null,
                }));
            },
        }),
        {
            name: 'auth-storage',
        }
    )
);
