import React from 'react';
import { Link } from 'react-router-dom';

function ItemCard({ item }) {
    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('ru-RU', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    return (
        <div className="card">
            <div className="card-body">
                <h3 className="card-title">
                    <Link to={`/item/${item.id}`}>{item.title}</Link>
                </h3>
                <p className="card-text">
                    {item.content.length > 150
                        ? item.content.substring(0, 150) + '...'
                        : item.content}
                </p>
                <div className="card-meta">
                    <span>Автор: {item.author_name}</span>
                    <span>{formatDate(item.created_at)}</span>
                </div>
                <div className="item-actions">
                    <span className="action-btn">
                        ❤️ {item.likes_count || 0}
                    </span>
                    <span className="action-btn">
                        💬 {item.comments_count || 0}
                    </span>
                    <span className="action-btn">
                        👁️ {item.views_count || 0}
                    </span>
                </div>
                {item.tags && (
                    <div className="tags">
                        {JSON.parse(item.tags).map((tag, index) => (
                            <span key={index} className="tag">#{tag}</span>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

export default ItemCard;
