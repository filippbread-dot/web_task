import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { itemsAPI, commentsAPI, likesAPI, isAuthenticated } from '../api/api';

function ItemDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [item, setItem] = useState(null);
    const [comments, setComments] = useState([]);
    const [newComment, setNewComment] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [isLiked, setIsLiked] = useState(false);
    const [isOwner, setIsOwner] = useState(false);

    const loadItem = async () => {
        try {
            setLoading(true);
            const data = await itemsAPI.getById(id);
            setItem(data.item);
            setComments(data.item.comments || []);
            setIsLiked(data.item.is_liked);
            
            // Проверка владения
            const token = localStorage.getItem('token');
            if (token) {
                const payload = JSON.parse(atob(token.split('.')[1]));
                setIsOwner(payload.userId === data.item.user_id);
            }
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadItem();
    }, [id]);

    const handleLike = async () => {
        if (!isAuthenticated()) {
            navigate('/login');
            return;
        }

        try {
            if (isLiked) {
                await likesAPI.remove(id);
                setIsLiked(false);
                setItem({ ...item, likes_count: item.likes_count - 1 });
            } else {
                await likesAPI.add(id);
                setIsLiked(true);
                setItem({ ...item, likes_count: item.likes_count + 1 });
            }
        } catch (err) {
            alert(err.message);
        }
    };

    const handleDelete = async () => {
        if (!window.confirm('Вы уверены, что хотите удалить эту запись?')) return;

        try {
            await itemsAPI.delete(id);
            navigate('/');
        } catch (err) {
            alert(err.message);
        }
    };

    const handleAddComment = async (e) => {
        e.preventDefault();
        if (!newComment.trim()) return;

        try {
            const data = await commentsAPI.create(id, { content: newComment });
            setComments([...comments, data.comment]);
            setNewComment('');
        } catch (err) {
            alert(err.message);
        }
    };

    const handleDeleteComment = async (commentId) => {
        if (!window.confirm('Удалить комментарий?')) return;

        try {
            await commentsAPI.delete(commentId);
            setComments(comments.filter(c => c.id !== commentId));
        } catch (err) {
            alert(err.message);
        }
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('ru-RU', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    if (loading) {
        return (
            <div className="loading">
                <div className="spinner"></div>
                <p>Загрузка записи...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="container">
                <div className="alert alert-error" style={{ marginTop: '30px' }}>{error}</div>
            </div>
        );
    }

    if (!item) return null;

    let parsedTags = [];
    try {
        parsedTags = item.tags ? JSON.parse(item.tags) : [];
    } catch (e) {
        parsedTags = [];
    }

    return (
        <div className="container">
            <div className="item-detail">
                <Link to="/" style={{ color: 'var(--secondary-color)' }}>← Назад к записям</Link>
                
                <h1>{item.title}</h1>
                
                <div className="item-detail-meta">
                    <span>Автор: <strong>{item.author_name}</strong></span>
                    <span> | </span>
                    <span>{formatDate(item.created_at)}</span>
                    <span> | </span>
                    <span>👁️ {item.views_count} просмотров</span>
                </div>

                <div className="item-detail-content">
                    {item.content}
                </div>

                {parsedTags.length > 0 && (
                    <div className="tags">
                        {parsedTags.map((tag, index) => (
                            <span key={index} className="tag">#{tag}</span>
                        ))}
                    </div>
                )}

                <div className="item-actions">
                    <button
                        className={`action-btn ${isLiked ? 'liked' : ''}`}
                        onClick={handleLike}
                    >
                        {isLiked ? '❤️' : '🤍'} {item.likes_count || 0}
                    </button>
                    <span className="action-btn">
                        💬 {comments.length}
                    </span>
                    {isOwner && (
                        <>
                            <button
                                className="action-btn"
                                onClick={() => navigate(`/edit/${id}`)}
                                style={{ marginLeft: 'auto' }}
                            >
                                ✏️ Редактировать
                            </button>
                            <button
                                className="action-btn"
                                onClick={handleDelete}
                            >
                                🗑️ Удалить
                            </button>
                        </>
                    )}
                </div>
            </div>

            {/* Комментарии */}
            <div className="comments-section">
                <h2>💬 Комментарии ({comments.length})</h2>
                
                {isAuthenticated() ? (
                    <form onSubmit={handleAddComment} style={{ marginTop: '20px' }}>
                        <div className="form-group">
                            <textarea
                                value={newComment}
                                onChange={(e) => setNewComment(e.target.value)}
                                placeholder="Напишите комментарий..."
                                rows="3"
                            />
                        </div>
                        <button type="submit" className="btn btn-primary">
                            Отправить
                        </button>
                    </form>
                ) : (
                    <p style={{ marginTop: '20px', color: 'var(--text-light)' }}>
                        <Link to="/login">Войдите</Link>, чтобы оставить комментарий
                    </p>
                )}

                <div style={{ marginTop: '20px' }}>
                    {comments.length === 0 ? (
                        <p style={{ color: 'var(--text-light)' }}>Комментариев пока нет</p>
                    ) : (
                        comments.map((comment) => (
                            <div key={comment.id} className="comment">
                                <div className="comment-author">
                                    {comment.author_name}
                                    <span className="comment-date" style={{ marginLeft: '10px', fontWeight: 'normal' }}>
                                        {formatDate(comment.created_at)}
                                    </span>
                                </div>
                                <div>{comment.content}</div>
                                {isAuthenticated() && comment.user_id === JSON.parse(atob(localStorage.getItem('token').split('.')[1])).userId && (
                                    <button
                                        className="btn btn-sm btn-danger"
                                        onClick={() => handleDeleteComment(comment.id)}
                                        style={{ marginTop: '10px' }}
                                    >
                                        Удалить
                                    </button>
                                )}
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}

export default ItemDetail;
