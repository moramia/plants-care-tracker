import { api } from './api';
import { AuthResponse, LoginData, RegisterData, ResetPasswordData, NewPasswordData } from '../types';

export const authApi = {
    // Регистрация
    register: async (data: RegisterData): Promise<AuthResponse> => {
        const response = await api.post('/auth/register', data);
        return response.data as AuthResponse;
    },

    // Вход
    login: async (data: LoginData): Promise<AuthResponse> => {
        const response = await api.post('/auth/login', data);
        return response.data as AuthResponse;
    },

    // Восстановление пароля
    forgotPassword: async (data: ResetPasswordData): Promise<void> => {
        await api.post('/auth/forgot-password', data);
    },

    // Сброс пароля
    resetPassword: async (data: NewPasswordData): Promise<void> => {
        await api.post('/auth/reset-password', data);
    }
}; 