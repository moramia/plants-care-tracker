import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { AuthForm } from '../../components/authForm/AuthForm';
import { Input } from '../../components/common/Input/Input';

export const Login: React.FC = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate();
    const { login, loading } = useAuth();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);

        try {
            await login({ email, password });
            navigate('/plants');
        } catch (err: any) {
            setError(err.response?.data?.message || 'Произошла ошибка при входе');
        }
    };

    return (
        <AuthForm
            title="Вход в систему"
            submitText="Войти"
            onSubmit={handleSubmit}
            links={[
                { text: 'Зарегистрироваться', to: '/register' },
                { text: 'Забыли пароль?', to: '/forgot-password' }
            ]}
        >
            <Input
                type="email"
                name="email"
                label="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                error={error || undefined}
                required
                disabled={loading}
                placeholder="Введите ваш email"
            />
            <Input
                type="password"
                name="password"
                label="Пароль"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                disabled={loading}
                placeholder="Введите ваш пароль"
            />
        </AuthForm>
    );
}; 