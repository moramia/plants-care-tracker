import React from 'react';
import { Task, Plant } from '../../../types';

interface TaskListProps {
    tasks: Task[];
    plants: Plant[];
    onTaskComplete: (taskId: string, completed: boolean) => void;
    onTaskDelete: (taskId: string) => void;
    onTaskClick: (task: Task) => void;
}

export const TaskList: React.FC<TaskListProps> = ({
    tasks,
    plants,
    onTaskComplete,
    onTaskDelete,
    onTaskClick
}) => {
    const sortedTasks = [...tasks].sort((a, b) => {
        const dateA = new Date(a.date);
        const dateB = new Date(b.date);
        return dateA.getTime() - dateB.getTime();
    });

    return (
        <div className="bg-white rounded-lg shadow p-4">
            {sortedTasks.map(task => (
                        <div
                            key={task.id}
                    className={`task-item ${task.isCompleted ? 'completed' : ''}`}
                    onClick={() => onTaskClick(task)}
                >
                    <div className="task-info">
                        <h3 className="text-lg font-semibold">{task.plantName}</h3>
                        <p className="text-sm text-gray-600">{task.type}</p>
                        <p className="text-sm text-gray-500">
                            {new Date(task.date).toLocaleDateString('ru', {
                                day: 'numeric',
                                month: 'long',
                                year: 'numeric'
                            })}
                        </p>
                        {task.notes && <p className="text-sm text-gray-600 mt-1">{task.notes}</p>}
                    </div>
                    <div className="task-actions">
                        <label className="checkbox-container">
                                    <input
                                        type="checkbox"
                                checked={task.isCompleted}
                                onChange={() => onTaskComplete(task.id, !task.isCompleted)}
                            />
                            <span className="checkmark"></span>
                        </label>
                                <button
                            className="delete-button"
                            onClick={(e) => {
                                e.stopPropagation();
                                onTaskDelete(task.id);
                            }}
                                >
                            <i className="ri-delete-bin-line"></i>
                                </button>
                            </div>
                </div>
            ))}
        </div>
    );
}; 