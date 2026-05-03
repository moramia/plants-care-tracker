import React, { FC, useState, useEffect } from 'react';
import { Task, Plant } from '../../types';
import { tasksApi } from '../../api/tasks';
import { plantsApi } from '../../api/plants';
import { Notification } from '../../components/common/Notification/Notification';
import { AddTaskModal } from '../../components/calendar/AddTaskModal/AddTaskModal';
import { EditTaskModal } from '../../components/calendar/EditTaskModal/EditTaskModal';
import { CalendarGrid } from '../../components/calendar/CalendarGrid/CalendarGrid';
import './Calendar.css';

export const Calendar: FC = () => {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [plants, setPlants] = useState<Plant[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [isEditModalOpen, setIsEditModal] = useState(false);
    const [selectedTask, setSelectedTask] = useState<Task | null>(null);
    const [selectedDate, setSelectedDate] = useState(new Date());

    useEffect(() => {
        fetchTasks();
        fetchPlants();
    }, []);

    const fetchTasks = async () => {
        try {
            setLoading(true);
            const data = await tasksApi.getAll();
            setTasks(data);
            setError(null);
        } catch (err) {
            setError('Не удалось загрузить задачи');
            console.error('Error fetching tasks:', err);
        } finally {
            setLoading(false);
        }
    };

    const fetchPlants = async () => {
        try {
            const data = await plantsApi.getAll();
            setPlants(data);
        } catch (err) {
            console.error('Error fetching plants:', err);
        }
    };

    const handleAddTask = async (newTask: Omit<Task, 'id'>) => {
        try {
            await tasksApi.create(newTask);
            fetchTasks();
            setIsAddModalOpen(false);
        } catch (err) {
            setError('Не удалось добавить задачу');
            console.error('Error adding task:', err);
        }
    };

    const handleEditTask = async (task: Task) => {
        try {
            await tasksApi.update(task.id, task);
            fetchTasks();
            setIsEditModal(false);
            setSelectedTask(null);
        } catch (err) {
            setError('Не удалось обновить задачу');
            console.error('Error updating task:', err);
        }
    };

    const handleTaskComplete = async (taskId: string, completed: boolean) => {
        try {
            await tasksApi.toggleComplete(taskId, completed);
            fetchTasks();
        } catch (err) {
            setError('Не удалось обновить статус задачи');
            console.error('Error completing task:', err);
        }
    };

    const handleDeleteTask = async (taskId: string) => {
        try {
            await tasksApi.delete(taskId);
            fetchTasks();
        } catch (err) {
            setError('Не удалось удалить задачу');
            console.error('Error deleting task:', err);
        }
    };

    const handleTaskClick = (task: Task) => {
        setSelectedTask(task);
        setIsEditModal(true);
    };

    const handleDateSelect = (date: Date) => {
        setSelectedDate(date);
    };

    const getTasksForDate = (date: Date) => {
        return tasks.filter(task => 
            new Date(task.date).toDateString() === date.toDateString()
        );
    };

    if (loading) {
        return <div className="loading">Загрузка...</div>;
    }

    return (
        <div className="calendar-page">
            <div className="calendar-header">
                <h1>Календарь задач</h1>
                <button
                    className="button button--outline"
                    onClick={() => setIsAddModalOpen(true)}
                >
                    <i className="ri-add-line"></i>
                    <span>Добавить задачу</span>
                </button>
            </div>

            {error && (
                <Notification
                    type="error"
                    message={error}
                    onClose={() => setError(null)}
                />
            )}

            <div className="calendar-content">
                <div className="calendar-main">
                    <CalendarGrid
                        onDateSelect={handleDateSelect}
                        selectedDate={selectedDate}
                    />
                </div>

                <div className="calendar-sidebar">
                    <h2>Задачи на {selectedDate.toLocaleDateString('ru-RU', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric'
                    })}</h2>
                    
                    <div className="tasks-list">
                        {getTasksForDate(selectedDate).length === 0 ? (
                            <p className="no-tasks">Нет задач на этот день</p>
                        ) : (
                            getTasksForDate(selectedDate).map(task => (
                        <div
                            key={task.id}
                                    className={`task-item ${task.isCompleted ? 'task-item--completed' : ''}`}
                        >
                            <div className="task-header">
                                <h3>{task.plantName}</h3>
                                <span className="task-type">{task.type}</span>
                            </div>
                                    <p className="task-time">{task.time}</p>
                            <div className="task-actions">
                                <label className="checkbox-container">
                                    <input
                                        type="checkbox"
                                        checked={task.isCompleted}
                                                onChange={(e) => {
                                                    e.stopPropagation();
                                                    handleTaskComplete(task.id, !task.isCompleted);
                                                }}
                                    />
                                    <span className="checkmark"></span>
                                </label>
                                <button 
                                    className="task-action-button task-action-button--edit"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        handleTaskClick(task);
                                    }}
                                >
                                    <i className="ri-pencil-line"></i>
                                </button>
                                <button 
                                    className="task-action-button task-action-button--delete"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        handleDeleteTask(task.id);
                                    }}
                                >
                                    <i className="ri-delete-bin-line"></i>
                                </button>
                            </div>
                        </div>
                            ))
                        )}
                    </div>
                </div>
            </div>

            <AddTaskModal
                isOpen={isAddModalOpen}
                onClose={() => setIsAddModalOpen(false)}
                onSubmit={handleAddTask}
                plants={plants}
                selectedDate={selectedDate}
            />

            {selectedTask && (
                <EditTaskModal
                    isOpen={isEditModalOpen}
                    onClose={() => {
                        setIsEditModal(false);
                        setSelectedTask(null);
                    }}
                    onSubmit={handleEditTask}
                    task={selectedTask}
                    plants={plants}
                />
            )}
        </div>
    );
}; 