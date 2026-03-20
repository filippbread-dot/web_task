import React, { useState, useEffect } from 'react';
import { authAPI } from '../api/api';

function Profile() {
    const [user, setUser] = useState(null);
    const [editing, setEditing] = useState(false);
    const [formData, setFormData] = useState({ username: '', bio: '' });
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadProfile();
    }, []);

    const loadProfile = async () => {
        try {
            const data = await authAPI.getProfile();
            setUser(data.user);
            setFormData({ username: data.user.username, bio: data.user.bio || '' });
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        setSuccess(null);

        try {
            const data = await authAPI.updateProfile(formData);
            setUser(data.user);
            setEditing(false);
            setSuccess('Профиль успешно обновлён!');
        } catch (err) {
            setError(err.message);
        }
    };

    if (loading) {
        return (
            <div className="loading">
                <div className="spinner"></div>
                <p>Загрузка профиля...</p>
            </div>
        );
    }

    if (error && !user) {
        return (
            <div className="container">
                <div className="alert alert-error" style={{ marginTop: '30px' }}>{error}</div>
            </div>
        );
    }

    return (
        <div className="container">
            <div className="form-container" style={{ maxWidth: '500px', marginTop: '30px' }}>
                <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>👤 Профиль</h2>

                {error && <div className="alert alert-error">{error}</div>}
                {success && <div className="alert alert-success">{success}</div>}

                {!editing ? (
                    <div>
                        <div className="form-group">
                            <label>Имя пользователя</label>
                            <p style={{ fontSize: '1.2rem', fontWeight: '600' }}>{user.username}</p>
                        </div>
                        <div className="form-group">
                            <label>Email</label>
                            <p>{user.email}</p>
                        </div>
                        <div className="form-group">
                            <label>О себе</label>
                            <p>{user.bio || 'Не указано'}</p>
                        </div>
                        <div className="form-group">
                            <label>Дата регистрации</label>
                            <p>{new Date(user.created_at).toLocaleDateString('ru-RU')}</p>
                        </div>
                        <button
                            className="btn btn-primary"
                            onClick={() => setEditing(true)}
                            style={{ width: '100%' }}
                        >
                            Редактировать профиль
                        </button>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label htmlFor="username">Имя пользователя</label>
                            <input
                                type="text"
                                id="username"
                                name="username"
                                value={formData.username}
                                onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="bio">О себе</label>
                            <textarea
                                id="bio"
                                name="bio"
                                value={formData.bio}
                                onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                                rows="4"
                            />
                        </div>
                        <div style={{ display: 'flex', gap: '10px' }}>
                            <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
                                Сохранить
                            </button>
                            <button
                                type="button"
                                className="btn btn-secondary"
                                onClick={() => {
                                    setEditing(false);
                                    loadProfile();
                                }}
                            >
                                Отмена
                            </button>
                        </div>
                    </form>
                )}
            </div>
        </div>
    );
}

export default Profile;
