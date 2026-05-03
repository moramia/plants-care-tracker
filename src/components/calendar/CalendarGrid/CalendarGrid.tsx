import React, { FC, useState } from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import { useUser } from '../../../contexts/UserContext';
import { Task } from '../../../types';
import './CalendarGrid.css';

type ValuePiece = Date | null;

type Value = ValuePiece | [ValuePiece, ValuePiece];

interface CalendarGridProps {
    onDateSelect: (date: Date) => void;
    selectedDate: Date;
}

export const CalendarGrid: FC<CalendarGridProps> = ({ onDateSelect, selectedDate }) => {
    const { tasks, loading, error } = useUser();
    const [value, onChange] = useState<Value>(selectedDate);

    // Функция для добавления контента к определенным датам
    const tileContent = ({ date, view }: { date: Date; view: string }) => {
        if (view === 'month') {
            const dayTasks = tasks.filter((task: Task) => {
                const taskDate = new Date(task.date);
                return taskDate.getFullYear() === date.getFullYear() &&
                       taskDate.getMonth() === date.getMonth() &&
                       taskDate.getDate() === date.getDate();
            });

            if (dayTasks.length > 0) {
                return (
                    <div className="task-markers-container">
                        {dayTasks.map(task => (
                            <div
                                key={task.id}
                                className={`task-marker ${task.isCompleted ? 'task-marker--completed' : ''}`}
                                title={`${task.plantName} - ${task.type}`}
                            />
                        ))}
                    </div>
                );
            }
        }
        return null;
    };

    const handleDateChange = (newValue: Value) => {
        onChange(newValue);
        if (newValue instanceof Date) {
            onDateSelect(newValue);
        } else if (Array.isArray(newValue) && newValue[0] instanceof Date) {
            onDateSelect(newValue[0]);
        } else if (newValue === null) {
            onDateSelect(selectedDate);
        }
    };

    if (loading) {
        return <div className="loading">Загрузка задач...</div>;
    }

    if (error) {
        return <div className="error">Ошибка загрузки задач: {error}</div>;
    }

    return (
        <div className="calendar-grid-container">
            <Calendar
                onChange={handleDateChange}
                value={value}
                tileContent={tileContent}
                locale="ru-RU"
                minDetail="month"
                maxDetail="month"
                navigationLabel={({ date }) => {
                    return date.toLocaleDateString('ru-RU', {
                        month: 'long',
                        year: 'numeric'
                    });
                }}
                formatShortWeekday={(locale, date) => {
                    return date.toLocaleDateString('ru-RU', { weekday: 'short' });
                }}
            />
        </div>
    );
}; 