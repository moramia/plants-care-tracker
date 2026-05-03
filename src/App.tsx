import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { UserProvider } from './contexts/UserContext';
import { AuthProvider } from './contexts/AuthContext';
import { Login } from './pages/Login/Login';
import { Register } from './pages/Register/Register';
import { ForgotPassword } from './pages/ForgotPassword/ForgotPassword';
import { ResetPassword } from './pages/ResetPassword/ResetPassword';
import { Profile } from './pages/Profile/Profile';
import { Plants } from './pages/Plants/Plants';
import { Calendar } from './pages/Calendar/Calendar';
import { Stats } from './pages/Stats/Stats';
import { Layout } from './components/common/Layout/Layout';
import { ProtectedRoute } from './components/protectedRoute/ProtectedRoute';
import { NotFound } from './pages/NotFound/NotFound';

function App() {
    return (
        <AuthProvider>
            <UserProvider>
                <Router>
                    <Routes>
                        <Route path="/login" element={<Login />} />
                        <Route path="/register" element={<Register />} />
                        <Route path="/forgot-password" element={<ForgotPassword />} />
                        <Route path="/reset-password" element={<ResetPassword />} />
                        <Route path="/" element={
                            <ProtectedRoute>
                                <Layout />
                            </ProtectedRoute>
                        }>
                            <Route index element={<Navigate to="/plants" />} />
                            <Route path="plants" element={<Plants />} />
                            <Route path="calendar" element={<Calendar />} />
                            <Route path="stats" element={<Stats />} />
                            <Route path="profile" element={<Profile />} />
                        </Route>
                        <Route path="*" element={<NotFound />} />
                    </Routes>
                </Router>
            </UserProvider>
        </AuthProvider>
    );
}

export default App; 
