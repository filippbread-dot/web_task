import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { isAuthenticated, setAuthToken } from '../api/api';
import '../styles/App.css';

function Navbar() {
    const navigate = useNavigate();
    const isAuth = isAuthenticated();

    const handleLogout = () => {
        setAuthToken(null);
        navigate('/');
        window.location.reload();
    };

    return (
        <nav className="navbar">
            <div className="container">
                <Link to="/" className="navbar-brand">📝 Мой Блог</Link>
                <div className="navbar-links">
                    <Link to="/">Записи</Link>
                    {isAuth ? (
                        <>
                            <Link to="/create">Создать</Link>
                            <Link to="/profile">Профиль</Link>
                            <button onClick={handleLogout} className="btn btn-secondary">
                                Выход
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login">Вход</Link>
                            <Link to="/register">Регистрация</Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
}

export default Navbar;
