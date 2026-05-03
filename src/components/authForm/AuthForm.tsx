import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../common/Button/Button';
import './AuthForm.css';

interface AuthFormProps {
    title: string;
    children: React.ReactNode;
    submitText: string;
    onSubmit: (e: React.FormEvent) => void;
    links?: {
        text: string;
        to: string;
    }[];
    secondaryButton?: {
        text: string;
        onClick: () => void;
    };
}

export const AuthForm: React.FC<AuthFormProps> = ({
    title,
    children,
    submitText,
    onSubmit,
    links,
    secondaryButton
}) => {
    return (
        <div className="auth-form">
            <div className="auth-form__wrapper">
                <div className="auth-form__logo">
                    <h1 className="auth-form__logo-text">PlantCare</h1>
                </div>
                <div className="auth-form__container">
                    <h2 className="auth-form__title">{title}</h2>
                    <form onSubmit={onSubmit} className="auth-form__form">
                        {children}
                        <div className="auth-form__button-container">
                            {secondaryButton && (
                                <Button 
                                    type="button" 
                                    variant="secondary"
                                    onClick={secondaryButton.onClick}
                                >
                                    {secondaryButton.text}
                                </Button>
                            )}
                            <Button type="submit" variant="primary">
                                {submitText}
                            </Button>
                        </div>
                    </form>
                    {links && (
                        <div className="auth-form__links">
                            {links.map((link, index) => (
                                <Link
                                    key={index}
                                    to={link.to}
                                    className="auth-form__link"
                                >
                                    {link.text}
                                </Link>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}; 