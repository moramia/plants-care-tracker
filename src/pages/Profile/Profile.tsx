import React, { useState, useEffect } from 'react';
import { useUser } from '../../contexts/UserContext';
import { useAuth } from '../../contexts/AuthContext';
import { Notification } from '../../components/common/Notification/Notification';
import './Profile.css';

export const Profile: React.FC = () => {
    const { user, plants, loading, error, updateUser } = useUser();
    const { logout } = useAuth();
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        phone: '',
        location: '',
        email: ''
    });
    const [isEditing, setIsEditing] = useState(false);
    const [notification, setNotification] = useState<{
        type: 'success' | 'error';
        message: string;
    } | null>(null);

    useEffect(() => {
        if (user) {
            setFormData({
                firstName: user.firstName || '',
                lastName: user.lastName || '',
                phone: user.phone || '',
                location: user.location || '',
                email: user.email || ''
            });
        }
    }, [user]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await updateUser(formData);
            setNotification({
                type: 'success',
                message: 'Профиль успешно обновлен'
            });
            setIsEditing(false);
        } catch (err) {
            setNotification({
                type: 'error',
                message: 'Не удалось обновить профиль'
            });
            console.error('Update profile error:', err);
        }
    };

    if (loading) {
        return <div className="loading">Загрузка...</div>;
    }

    if (!user) {
        return <div className="error">Пользователь не найден</div>;
    }

    // Вычисляем статистику из растений (без процента выполненных задач)
    const computedStats = {
        totalPlants: plants.length,
        healthyPlants: plants.filter(p => p.status === 'healthy').length,
        needsAttention: plants.filter(p => p.status === 'needs_attention').length,
        problems: plants.filter(p => p.status === 'problems').length
    };
    const toPercent = (count: number, total: number) => {
        if (!total) return 0;
        return Math.round((count / total) * 100);
    };

    return (
        <div className="profile">
            <div className="profile__header">
                <h1>Мой профиль</h1>
            </div>

            {notification && (
                <Notification
                    type={notification.type}
                    message={notification.message}
                    onClose={() => setNotification(null)}
                />
            )}

            <div className="profile__content">
                <div className="profile__sidebar">
                    <div className="profile__card profile__user-card">
                        <div className="profile__avatar">
                            <i className="ri-user-line"></i>
                        </div>
                        <h3>{user.firstName} {user.lastName}</h3>
                        <p>{user.email}</p>
                        <button
                            className="button button--primary"
                            onClick={() => setIsEditing(true)}
                        >
                            Редактировать профиль
                        </button>
                    </div>

                    <div className="profile__card profile__tips-card">
                        <h3>Моя статистика</h3>
                        <div className="profile__tips">
                            <div className="profile__tip profile__tip--purple">
                                <div className="profile__tip-icon"><i className="ri-check-double-line"></i></div>
                                <div>
                                    <h4>Выполнено задач</h4>
                                    <p>100%</p>
                                </div>
                            </div>
                            <div className="profile__tip profile__tip--blue">
                                <div className="profile__tip-icon"><i className="ri-seedling-line"></i></div>
                                <div>
                                    <h4>Всего растений</h4>
                                    <p>{computedStats.totalPlants}</p>
                                </div>
                            </div>
                            <div className="profile__tip profile__tip--green">
                                <div className="profile__tip-icon"><i className="ri-heart-2-line"></i></div>
                                <div>
                                    <h4>Здоровые</h4>
                                    <p>{toPercent(computedStats.healthyPlants, computedStats.totalPlants)}% ({computedStats.healthyPlants}/{computedStats.totalPlants || 0})</p>
                                </div>
                            </div>
                            <div className="profile__tip profile__tip--yellow">
                                <div className="profile__tip-icon"><i className="ri-alert-line"></i></div>
                                <div>
                                    <h4>Требуют внимания</h4>
                                    <p>{toPercent(computedStats.needsAttention, computedStats.totalPlants)}% ({computedStats.needsAttention}/{computedStats.totalPlants || 0})</p>
                                </div>
                            </div>
                            <div className="profile__tip profile__tip--red">
                                <div className="profile__tip-icon"><i className="ri-close-circle-line"></i></div>
                                <div>
                                    <h4>С проблемами</h4>
                                    <p>{toPercent(computedStats.problems, computedStats.totalPlants)}% ({computedStats.problems}/{computedStats.totalPlants || 0})</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="profile__main-content">
                    <div className="profile__card profile__info-card">
                        <h3>Личная информация</h3>
                        <form onSubmit={handleSubmit}>
                            <div className="profile__form-grid">
                                <div className="form-group">
                                    <label>Имя</label>
                                    <input
                                        type="text"
                                        name="firstName"
                                        value={formData.firstName}
                                        onChange={handleChange}
                                        disabled={!isEditing}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Фамилия</label>
                                    <input
                                        type="text"
                                        name="lastName"
                                        value={formData.lastName}
                                        onChange={handleChange}
                                        disabled={!isEditing}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Телефон</label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        disabled={!isEditing}
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Местоположение</label>
                                    <input
                                        type="text"
                                        name="location"
                                        value={formData.location}
                                        onChange={handleChange}
                                        disabled={!isEditing}
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Email</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        disabled={true} /* Email всегда disabled */
                                        required
                                    />
                                </div>
                            </div>
                            {isEditing && (
                                <div className="profile__actions">
                                    <button
                                        type="button"
                                        className="button button--secondary"
                                        onClick={() => {
                                            setIsEditing(false);
                                            setFormData({
                                                firstName: user.firstName || '',
                                                lastName: user.lastName || '',
                                                phone: user.phone || '',
                                                location: user.location || '',
                                                email: user.email || ''
                                            });
                                        }}
                                    >
                                        Отмена
                                    </button>
                                    <button
                                        type="submit"
                                        className="button button--primary"
                                    >
                                        Сохранить изменения
                                    </button>
                                </div>
                            )}
                        </form>
                    </div>

                    <div className="profile__card profile__tips-card">
                        <h3>Советы по уходу</h3>
                        <div className="profile__tips">
                            <div className="profile__tip profile__tip--blue">
                                <div className="profile__tip-icon"><i className="ri-drop-line"></i></div>
                                <div>
                                    <h4>Правильный полив</h4>
                                    <p>Поливайте растения утром или вечером. Проверяйте влажность почвы перед поливом, избегайте переувлажнения.</p>
                                </div>
                            </div>
                            <div className="profile__tip profile__tip--green">
                                <div className="profile__tip-icon"><i className="ri-sun-line"></i></div>
                                <div>
                                    <h4>Освещение</h4>
                                    <p>Размещайте растения с учетом их потребностей в свете. Защищайте от прямых солнечных лучей в жаркие дни.</p>
                                </div>
                            </div>
                            <div className="profile__tip profile__tip--yellow">
                                <div className="profile__tip-icon"><i className="ri-leaf-line"></i></div>
                                <div>
                                    <h4>Удобрение</h4>
                                    <p>Используйте комплексные удобрения в период активного роста. Следуйте инструкциям по дозировке.</p>
                                </div>
                            </div>
                            <div className="profile__tip profile__tip--purple">
                                <div className="profile__tip-icon"><i className="ri-scissors-line"></i></div>
                                <div>
                                    <h4>Обрезка</h4>
                                    <p>Регулярно удаляйте сухие и желтые листья. Формирующая обрезка стимулирует рост и улучшает внешний вид.</p>
                                </div>
                            </div>
                            <div className="profile__tip profile__tip--red">
                                <div className="profile__tip-icon"><i className="ri-bug-line"></i></div>
                                <div>
                                    <h4>Защита от вредителей</h4>
                                    <p>Регулярно осматривайте растения на наличие вредителей. При обнаружении проблем применяйте соответствующие средства защиты.</p>
                                </div>
                            </div>
                        </div>
                        <div className="profile__logout">
                            <button className="button button--danger-text" onClick={logout}>
                                <i className="ri-logout-box-line"></i>
                                Выйти из аккаунта
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}; 