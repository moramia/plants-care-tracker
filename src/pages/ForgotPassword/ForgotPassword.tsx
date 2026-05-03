import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthForm } from '../../components/authForm/AuthForm';
import { Input } from '../../components/common/Input/Input';

export const ForgotPassword: React.FC = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setSuccess(false);

        try {
            // Здесь будет логика восстановления пароля
            console.log('Forgot password form submitted:', email);
            setSuccess(true);
        } catch (err: any) {
            setError(err.message || 'Произошла ошибка при отправке запроса');
        }
    };

    return (
        <AuthForm
            title="Восстановление пароля"
            submitText="Отправить"
            onSubmit={handleSubmit}
            secondaryButton={{
                text: "Отмена",
                onClick: () => navigate('/login')
            }}
            links={[
                {
                    text: "Вспомнили пароль? Войти",
                    to: "/login"
                }
            ]}
        >
            {success ? (
                <div className="rounded-md bg-green-50 p-4">
                    <div className="text-sm text-green-700">
                        Инструкции по восстановлению пароля отправлены на ваш email
                    </div>
                </div>
            ) : (
                <Input
                    type="email"
                    name="email"
                    label="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    error={error || undefined}
                    required
                    placeholder="Введите email, указанный при регистрации"
                />
            )}
        </AuthForm>
    );
}; 