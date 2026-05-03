import { api } from './api';
import { Task } from '../types';

export const tasksApi = {
    // Получить все задачи
    getAll: async (): Promise<Task[]> => {
        const response = await api.get('/tasks');
        return response.data as Task[];
    },

    // Получить задачи на определенную дату
    getByDate: async (date: Date): Promise<Task[]> => {
        const dateStr = date.toISOString().split('T')[0];
        const response = await api.get(`/tasks?date=${dateStr}`);
        return response.data as Task[];
    },

    // Создать новую задачу
    create: async (task: Omit<Task, 'id'>): Promise<Task> => {
        const response = await api.post('/tasks', task);
        return response.data as Task;
    },

    // Обновить задачу
    update: async (id: string, task: Partial<Task>): Promise<Task> => {
        const response = await api.put(`/tasks/${id}`, task);
        return response.data as Task;
    },

    // Удалить задачу
    delete: async (id: string): Promise<void> => {
        await api.delete(`/tasks/${id}`);
    },

    // Отметить задачу как выполненную/невыполненную
    toggleComplete: async (id: string, completed: boolean): Promise<Task> => {
        const response = await api.put(`/tasks/${id}`, { isCompleted: completed });
        return response.data as Task;
    }
}; 