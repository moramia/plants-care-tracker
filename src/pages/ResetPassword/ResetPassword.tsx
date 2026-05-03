import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { authApi } from '../../api/auth';

export const ResetPassword: React.FC = () => {
    const [password, setPassword] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState(false);
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const token = searchParams.get('token');

    if (!token) {
        return <div>Неверная ссылка для сброса пароля</div>;
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setSuccess(false);

        try {
            await authApi.resetPassword({ password, token });
            setSuccess(true);
            setTimeout(() => navigate('/login'), 2000);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Произошла ошибка при сбросе пароля');
        }
    };

    return (
        <div>
            <h2>Сброс пароля</h2>
            {error && <div style={{ color: 'red' }}>{error}</div>}
            {success && (
                <div style={{ color: 'green' }}>
                    Пароль успешно изменен. Вы будете перенаправлены на страницу входа.
                </div>
            )}
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Новый пароль:</label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>
                <button type="submit">Сменить пароль</button>
            </form>
        </div>
    );
}; 