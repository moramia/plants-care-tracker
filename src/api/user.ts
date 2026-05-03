import { api } from './api';
import { User } from '../types';

export const userApi = {
    // Получение данных текущего пользователя
    getCurrentUser: async (): Promise<User> => {
        const response = await api.get('/user/me');
        return response.data as User;
    },

    // Обновление данных пользователя
    updateUser: async (data: Partial<User>): Promise<User> => {
        const response = await api.put('/user/me', data);
        return response.data as User;
    },

    // Получение статистики пользователя
    getUserStats: async (): Promise<User['stats']> => {
        const response = await api.get('/user/stats');
        return response.data as User['stats'];
    },

    // Обновление аватара пользователя
    updateAvatar: async (file: File): Promise<User> => {
        const formData = new FormData();
        formData.append('avatar', file);
        
        const response = await api.patch('/user/avatar', formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return response.data as User;
    }
}; 