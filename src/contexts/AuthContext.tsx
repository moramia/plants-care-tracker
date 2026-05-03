import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { AUTH_LOGOUT_EVENT } from '../api/api';
import { authApi } from '../api/auth';
import { User, AuthResponse } from '../types/index';

interface AuthContextType {
    user: User | null;
    token: string | null;
    loading: boolean;
    login: ({ email, password }: { email: string; password: string }) => Promise<void>;
    register: (data: { email: string; password: string; firstName: string; lastName: string }) => Promise<void>;
    logout: () => void;
    isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [token, setToken] = useState<string | null>(localStorage.getItem('token'));
    const [loading, setLoading] = useState(false);

    const login = useCallback(async ({ email, password }: { email: string; password: string }) => {
        setLoading(true);
        try {
            const response = await authApi.login({ email, password });
            localStorage.setItem('token', response.token);
            localStorage.setItem('userId', response.user.id);
            setUser(response.user);
            setToken(response.token);
        } catch (error) {
            console.error('Login error:', error);
            throw error;
        } finally {
            setLoading(false);
        }
    }, []);

    const register = useCallback(async (data: { email: string; password: string; firstName: string; lastName: string }) => {
        setLoading(true);
        try {
            const response = await authApi.register(data);
            localStorage.setItem('token', response.token);
            localStorage.setItem('userId', response.user.id);
            setUser(response.user);
            setToken(response.token);
        } catch (error) {
            console.error('Registration error:', error);
            throw error;
        } finally {
            setLoading(false);
        }
    }, []);

    const logout = useCallback(() => {
        localStorage.removeItem('token');
        localStorage.removeItem('userId');
        setUser(null);
        setToken(null);
    }, []);

    // Слушаем глобальное событие логаута из axios-перехватчика
    useEffect(() => {
        const handler = () => logout();
        window.addEventListener(AUTH_LOGOUT_EVENT, handler);
        return () => window.removeEventListener(AUTH_LOGOUT_EVENT, handler);
    }, [logout]);

    const value = {
        user,
        token,
        loading,
        login,
        register,
        logout,
        isAuthenticated: !!token
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}; 