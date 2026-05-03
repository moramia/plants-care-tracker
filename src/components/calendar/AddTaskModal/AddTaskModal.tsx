import React, { FC, useState } from 'react';
import { Task, Plant } from '../../../types';
import { Modal } from '../../common/Modal/Modal';
import { Button } from '../../common/Button/Button';
import './AddTaskModal.css';

interface AddTaskModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (task: Omit<Task, 'id'>) => Promise<void>;
    plants: Plant[];
    selectedDate: Date;
}

export const AddTaskModal: FC<AddTaskModalProps> = ({
    isOpen, 
    onClose, 
    onSubmit, 
    plants,
    selectedDate
}) => {
    const [newTask, setNewTask] = useState<Omit<Task, 'id'>>({
        plantId: '',
        plantName: '',
        type: 'watering',
        date: selectedDate,
        time: '12:00',
        isCompleted: false,
        repeat: 'none'
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            setLoading(true);
            setError(null);
            await onSubmit(newTask);
            onClose();
        } catch (err) {
            setError('Не удалось добавить задачу');
            console.error('Error adding task:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        if (name === 'date') {
            const [year, month, day] = value.split('-').map(Number);
            const newDate = new Date(newTask.date);
            newDate.setFullYear(year, month - 1, day);
            setNewTask(prev => ({
                ...prev,
                date: newDate
            }));
        } else if (name === 'plantName') {
            const selectedPlant = plants.find(plant => plant.name === value);
            setNewTask(prev => ({
                ...prev,
                plantId: selectedPlant?.id || '',
                plantName: value
            }));
        } else {
            setNewTask(prev => ({
                ...prev,
                [name]: value
            }));
        }
    };

    return (
        <Modal 
            isOpen={isOpen} 
            onClose={onClose}
            title="Добавить задачу"
        >
            <div className="add-task-modal">
                {error && (
                    <div className="error-message">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="add-task-form">
                    <div className="form-group">
                        <label htmlFor="plantName">Растение</label>
                        <select
                            id="plantName"
                            name="plantName"
                            value={newTask.plantName}
                            onChange={handleChange}
                            required
                        >
                            <option value="">Выберите растение</option>
                            {plants.map(plant => (
                                <option key={plant.id} value={plant.name}>
                                    {plant.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="form-group">
                        <label htmlFor="type">Тип задачи</label>
                        <select
                            id="type"
                            name="type"
                            value={newTask.type}
                            onChange={handleChange}
                            required
                        >
                            <option value="watering">Полив</option>
                            <option value="fertilizing">Удобрение</option>
                            <option value="pruning">Обрезка</option>
                            <option value="other">Другое</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label htmlFor="date">Дата</label>
                            <input
                                type="date"
                            id="date"
                            name="date"
                            value={newTask.date.toISOString().split('T')[0]}
                            onChange={handleChange}
                                required
                            />
                        </div>

                    <div className="form-group">
                        <label htmlFor="time">Время</label>
                            <input
                                type="time"
                            id="time"
                            name="time"
                            value={newTask.time}
                            onChange={handleChange}
                                required
                        />
                    </div>

                    <div className="modal-actions">
                        <Button
                            type="button"
                            variant="secondary"
                            onClick={onClose}
                            disabled={loading}
                        >
                            Отмена
                        </Button>
                        <Button
                            type="submit"
                            variant="primary"
                            disabled={loading}
                        >
                            {loading ? 'Добавление...' : 'Добавить'}
                        </Button>
                    </div>
                </form>
            </div>
        </Modal>
    );
}; 