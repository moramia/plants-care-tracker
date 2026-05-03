import React from 'react';
import { Link } from 'react-router-dom';
import './NotFound.css';

export const NotFound: React.FC = () => {
    return (
        <div className="not-found">
            <div className="not-found__content">
                <h1 className="not-found__title">404</h1>
                <h2 className="not-found__subtitle">Страница не найдена</h2>
                <p className="not-found__text">
                    Извините, запрашиваемая страница не существует или была перемещена.
                </p>
                <Link to="/" className="not-found__link">
                    Вернуться на главную
                </Link>
            </div>
        </div>
    );
}; 