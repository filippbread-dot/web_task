import React, { useState, useEffect } from 'react';
import { itemsAPI } from '../api/api';
import ItemCard from '../components/ItemCard';

function Home() {
    const [items, setItems] = useState([]);
    const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0 });
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [error, setError] = useState(null);

    const loadItems = async (page = 1, searchQuery = '') => {
        try {
            setLoading(true);
            setError(null);
            const params = { page, limit: 10 };
            if (searchQuery) params.search = searchQuery;
            
            const data = await itemsAPI.getAll(params);
            setItems(data.items);
            setPagination(data.pagination);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadItems();
    }, []);

    const handleSearch = (e) => {
        e.preventDefault();
        loadItems(1, search);
    };

    if (loading) {
        return (
            <div className="loading">
                <div className="spinner"></div>
                <p>Загрузка записей...</p>
            </div>
        );
    }

    return (
        <div className="container">
            <h1 style={{ marginTop: '30px' }}>📚 Все записи</h1>
            
            <form onSubmit={handleSearch} className="search-bar">
                <input
                    type="text"
                    placeholder="Поиск по записям..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
                <button type="submit" className="btn btn-primary">Найти</button>
                {search && (
                    <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={() => { setSearch(''); loadItems(); }}
                    >
                        Сброс
                    </button>
                )}
            </form>

            {error && <div className="alert alert-error">{error}</div>}

            {items.length === 0 ? (
                <div className="card" style={{ padding: '40px', textAlign: 'center' }}>
                    <p>Записей пока нет. Будьте первым!</p>
                </div>
            ) : (
                <div className="items-grid">
                    {items.map((item) => (
                        <ItemCard key={item.id} item={item} />
                    ))}
                </div>
            )}

            {pagination.pages > 1 && (
                <div className="pagination">
                    <button
                        onClick={() => loadItems(pagination.page - 1)}
                        disabled={pagination.page <= 1}
                    >
                        ← Назад
                    </button>
                    <span style={{ padding: '8px 16px' }}>
                        Стр. {pagination.page} из {pagination.pages}
                    </span>
                    <button
                        onClick={() => loadItems(pagination.page + 1)}
                        disabled={pagination.page >= pagination.pages}
                    >
                        Вперёд →
                    </button>
                </div>
            )}
        </div>
    );
}

export default Home;
