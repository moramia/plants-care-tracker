import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../../contexts/AuthContext';
import { useUser } from '../../../contexts/UserContext';
import './Header.css';

export const Header: React.FC = () => {
    const { logout } = useAuth();
    const { user } = useUser();
    const location = useLocation();

    const isActive = (path: string) => location.pathname === path;

    return (
        <header className="header">
            <div className="header-content">
                <div className="header-title-container">
                    <h1 className="header-title">PlantCare</h1>
                    <p className="header-motto">С заботой о ваших растениях</p>
                </div>
                <div className="user-menu">
                    <Link to="/profile" className="user-link">
                        {user?.firstName} {user?.lastName}
                    </Link>
                    <button onClick={logout} className="logout-button">
                        Выйти
                    </button>
                </div>
            </div>
        </header>
    );
};