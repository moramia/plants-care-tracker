import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Plant, Task } from '../types';
import { userApi } from '../api/user';
import { plantsApi } from '../api/plants';
import { tasksApi } from '../api/tasks';
import { useAuth } from './AuthContext';

interface UserContextType {
    user: User | null;
    plants: Plant[];
    tasks: Task[];
    loading: boolean;
    error: string | null;
    fetchUserData: () => Promise<void>;
    updateUser: (data: Partial<User>) => Promise<void>;
    addPlant: (plantData: FormData) => Promise<void>;
    updatePlant: (id: string, plantData: FormData) => Promise<void>;
    deletePlant: (id: string) => Promise<void>;
    addTask: (task: Omit<Task, 'id'>) => Promise<void>;
    updateTask: (id: string, data: Partial<Task>) => Promise<void>;
    deleteTask: (id: string) => Promise<void>;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const { isAuthenticated } = useAuth();
    const [user, setUser] = useState<User | null>(null);
    const [plants, setPlants] = useState<Plant[]>([]);
    const [tasks, setTasks] = useState<Task[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchUserData = async () => {
        if (!isAuthenticated) return;
        
        try {
            setLoading(true);
            setError(null);
            const [userData, plantsData, tasksData] = await Promise.all([
                userApi.getCurrentUser(),
                plantsApi.getAll(),
                tasksApi.getAll()
            ]);
            setUser(userData);
            setPlants(plantsData);
            setTasks(tasksData);
        } catch (err) {
            console.error('Ошибка при получении данных:', err);
            setError('Не удалось загрузить данные. Пожалуйста, попробуйте позже.');
        } finally {
            setLoading(false);
        }
    };

    const updateUser = async (data: Partial<User>) => {
        try {
            setError(null);
            const updatedUser = await userApi.updateUser(data);
            setUser(updatedUser);
        } catch (err) {
            console.error('Ошибка при обновлении данных пользователя:', err);
            setError('Не удалось обновить данные пользователя. Пожалуйста, попробуйте позже.');
            throw err;
        }
    };

    const addPlant = async (plantData: FormData) => {
        try {
            setError(null);
            const newPlant = await plantsApi.create(plantData);
            setPlants(prev => [...prev, newPlant]);
        } catch (err) {
            console.error('Ошибка при добавлении растения:', err);
            setError('Не удалось добавить растение. Пожалуйста, попробуйте позже.');
            throw err;
        }
    };

    const updatePlant = async (id: string, plantData: FormData) => {
        try {
            setError(null);
            const updatedPlant = await plantsApi.update(id, plantData);
            setPlants(prev => prev.map(p => p.id === id ? updatedPlant : p));
        } catch (err) {
            console.error('Ошибка при обновлении растения:', err);
            setError('Не удалось обновить растение. Пожалуйста, попробуйте позже.');
            throw err;
        }
    };

    const deletePlant = async (id: string) => {
        try {
            setError(null);
            await plantsApi.delete(id);
            setPlants(prev => prev.filter(p => p.id !== id));
        } catch (err) {
            console.error('Ошибка при удалении растения:', err);
            setError('Не удалось удалить растение. Пожалуйста, попробуйте позже.');
            throw err;
        }
    };

    const addTask = async (task: Omit<Task, 'id'>) => {
        try {
            setError(null);
            const newTask = await tasksApi.create(task);
            setTasks(prev => [...prev, newTask]);
        } catch (err) {
            console.error('Ошибка при добавлении задачи:', err);
            setError('Не удалось добавить задачу. Пожалуйста, попробуйте позже.');
            throw err;
        }
    };

    const updateTask = async (id: string, data: Partial<Task>) => {
        try {
            setError(null);
            const updatedTask = await tasksApi.update(id, data);
            setTasks(prev => prev.map(t => t.id === id ? updatedTask : t));
        } catch (err) {
            console.error('Ошибка при обновлении задачи:', err);
            setError('Не удалось обновить задачу. Пожалуйста, попробуйте позже.');
            throw err;
        }
    };

    const deleteTask = async (id: string) => {
        try {
            setError(null);
            await tasksApi.delete(id);
            setTasks(prev => prev.filter(t => t.id !== id));
        } catch (err) {
            console.error('Ошибка при удалении задачи:', err);
            setError('Не удалось удалить задачу. Пожалуйста, попробуйте позже.');
            throw err;
        }
    };

    useEffect(() => {
        if (isAuthenticated) {
            fetchUserData();
        }
    }, [isAuthenticated]);

    const value = {
        user,
        plants,
        tasks,
        loading,
        error,
        fetchUserData,
        updateUser,
        addPlant,
        updatePlant,
        deletePlant,
        addTask,
        updateTask,
        deleteTask
    };

    return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
};

export const useUser = () => {
    const context = useContext(UserContext);
    if (context === undefined) {
        throw new Error('useUser должен использоваться внутри UserProvider');
    }
    return context;
}; 