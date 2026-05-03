import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthForm } from '../../components/authForm/AuthForm';
import { Input } from '../../components/common/Input/Input';
import { useAuth } from '../../contexts/AuthContext';
import { Notification } from '../../components/common/Notification/Notification';

export const Register: React.FC = () => {
    const navigate = useNavigate();
    const { register } = useAuth();
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        confirmPassword: '',
        firstName: '',
        lastName: ''
    });
    const [error, setError] = useState<string | null>(null);
    const [notification, setNotification] = useState<{
        type: 'success' | 'error';
        message: string;
    } | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);

        if (formData.password !== formData.confirmPassword) {
            setError('Пароли не совпадают');
            return;
        }

        try {
            await register({
                email: formData.email,
                password: formData.password,
                firstName: formData.firstName,
                lastName: formData.lastName
            });
            
            setNotification({
                type: 'success',
                message: 'Регистрация успешна! Перенаправление...'
            });

            setTimeout(() => {
                navigate('/login');
            }, 2000);
        } catch (err: any) {
            setNotification({
                type: 'error',
                message: err.response?.data?.message || 'Ошибка при регистрации'
            });
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    return (
        <>
            {notification && (
                <Notification
                    type={notification.type}
                    message={notification.message}
                    onClose={() => setNotification(null)}
                />
            )}
            <AuthForm
                title="Регистрация"
                submitText="Зарегистрироваться"
                onSubmit={handleSubmit}
                secondaryButton={{
                    text: "Отмена",
                    onClick: () => navigate('/login')
                }}
                links={[
                    {
                        text: "Уже есть аккаунт? Войти",
                        to: "/login"
                    }
                ]}
            >
                <Input
                    type="text"
                    name="firstName"
                    label="Имя"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                    placeholder="Введите ваше имя"
                />
                <Input
                    type="text"
                    name="lastName"
                    label="Фамилия"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                    placeholder="Введите вашу фамилию"
                />
                <Input
                    type="email"
                    name="email"
                    label="Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="Введите ваш email"
                />
                <Input
                    type="password"
                    name="password"
                    label="Пароль"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    placeholder="Придумайте пароль"
                />
                <Input
                    type="password"
                    name="confirmPassword"
                    label="Подтвердите пароль"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    error={error || undefined}
                    required
                    placeholder="Повторите пароль"
                />
            </AuthForm>
        </>
    );
}; 