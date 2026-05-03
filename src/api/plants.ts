import { api } from './api';
import { Plant } from '../types';

export const plantsApi = {
    // Получение всех растений
    getAll: async (): Promise<Plant[]> => {
        const response = await api.get('/plants');
        return response.data as Plant[];
    },

    // Получение растения по ID
    getById: async (id: string): Promise<Plant> => {
        const response = await api.get(`/plants/${id}`);
        return response.data as Plant;
    },

    // Создание нового растения
    create: async (plantData: FormData): Promise<Plant> => {
        const response = await api.post('/plants', plantData);
        return response.data as Plant;
    },

    // Обновление растения
    update: async (id: string, plantData: FormData): Promise<Plant> => {
        const response = await api.put(`/plants/${id}`, plantData);
        return response.data as Plant;
    },

    // Удаление растения
    delete: async (id: string): Promise<void> => {
        await api.delete(`/plants/${id}`);
    },
}; 