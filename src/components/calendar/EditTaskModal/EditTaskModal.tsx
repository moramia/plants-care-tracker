import React, { FC, useState, useEffect } from 'react';
import { Task, Plant } from '../../../types';
import { Modal } from '../../common/Modal/Modal';
import { Button } from '../../common/Button/Button';
import './EditTaskModal.css';

interface EditTaskModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (task: Task) => Promise<void>;
    task: Task;
    plants: Plant[];
}

export const EditTaskModal: FC<EditTaskModalProps> = ({
    isOpen,
    onClose,
    onSubmit,
    task,
    plants
}) => {
    const normalizeTask = (t: Task): Task => ({
        ...t,
        date: t.date instanceof Date ? t.date : new Date(t.date)
    });
    const [editedTask, setEditedTask] = useState<Task>(normalizeTask(task));
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        setEditedTask(normalizeTask(task));
    }, [task]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            setLoading(true);
            setError(null);
            await onSubmit(editedTask);
            onClose();
        } catch (err) {
            setError('Не удалось обновить задачу');
            console.error('Error updating task:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        if (name === 'date') {
            const [year, month, day] = value.split('-').map(Number);
            const newDate = new Date(editedTask.date);
            newDate.setFullYear(year, month - 1, day);
            setEditedTask(prev => ({
                ...prev,
                date: newDate
            }));
        } else {
            setEditedTask(prev => ({
            ...prev,
            [name]: value
        }));
        }
    };

    return (
        <Modal 
            isOpen={isOpen} 
            onClose={onClose}
            title="Редактировать задачу"
        >
            <div className="edit-task-modal">
                {error && (
                    <div className="error-message">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="edit-task-form">
                    <div className="form-group">
                        <label htmlFor="plantName">Растение</label>
                        <select
                            id="plantName"
                            name="plantName"
                            value={editedTask.plantName}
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
                            value={editedTask.type}
                            onChange={handleChange}
                            required
                        >
                            <option value="watering">Полив</option>
                            <option value="fertilizing">Удобрение</option>
                            <option value="spraying">Опрыскивание</option>
                            <option value="pruning">Обрезка</option>
                            <option value="repotting">Пересадка</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label htmlFor="date">Дата</label>
                        <input
                            type="date"
                            id="date"
                            name="date"
                            value={(editedTask.date instanceof Date ? editedTask.date : new Date(editedTask.date)).toISOString().split('T')[0]}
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
                            value={editedTask.time}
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
                            {loading ? 'Сохранение...' : 'Сохранить'}
                        </Button>
                    </div>
                </form>
            </div>
        </Modal>
    );
}; 