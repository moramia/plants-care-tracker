import React, { FC } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import './Layout.css';
import { Header } from '../Header/Header';
export const Layout: FC = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const isActive = (path: string) => {
        return location.pathname === path;
    };

    return (
        <div className="layout">
            <Header />
            <main className="main">
                <Outlet />
            </main>

            <nav className="navigation">
                <button 
                    className={`nav-item ${isActive('/plants') ? 'active' : ''}`}
                    onClick={() => navigate('/plants')}
                >
                    <i className="ri-plant-line"></i>
                    <span>Растения</span>
                </button>
                <button 
                    className={`nav-item ${isActive('/calendar') ? 'active' : ''}`}
                    onClick={() => navigate('/calendar')}
                >
                    <i className="ri-calendar-line"></i>
                    <span>Календарь</span>
                </button>
                <button 
                    className={`nav-item ${isActive('/stats') ? 'active' : ''}`}
                    onClick={() => navigate('/stats')}
                >
                    <i className="ri-bar-chart-line"></i>
                    <span>Статистика</span>
                </button>
                <button 
                    className={`nav-item ${isActive('/profile') ? 'active' : ''}`}
                    onClick={() => navigate('/profile')}
                >
                    <i className="ri-user-line"></i>
                    <span>Профиль</span>
                </button>
            </nav>
        </div>
    );
}; 