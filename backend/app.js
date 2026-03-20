const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');

// Загрузка переменных окружения
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Логирование запросов
app.use((req, res, next) => {
    console.log(`[LOG] ${new Date().toISOString()} - ${req.method} ${req.path}`);
    next();
});

// Импорт маршрутов
const authRoutes = require('./routes/auth');
const itemRoutes = require('./routes/items');
const commentRoutes = require('./routes/comments');
const likeRoutes = require('./routes/likes');
const userRoutes = require('./routes/users');

// Подключение маршрутов
app.use('/api/auth', authRoutes);
app.use('/api/items', itemRoutes);
app.use('/api/comments', commentRoutes);
app.use('/api/likes', likeRoutes);
app.use('/api/users', userRoutes);

// Корневой маршрут
app.get('/', (req, res) => {
    res.json({ 
        message: 'API работает!', 
        endpoints: {
            auth: '/api/auth',
            items: '/api/items',
            comments: '/api/comments',
            likes: '/api/likes',
            users: '/api/users'
        }
    });
});

// Обработка 404
app.use((req, res) => {
    res.status(404).json({ error: 'Маршрут не найден' });
});

// Глобальная обработка ошибок
app.use((err, req, res, next) => {
    console.error('[ERROR]', err.stack);
    res.status(500).json({ 
        error: 'Внутренняя ошибка сервера',
        message: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
});

// Запуск сервера
app.listen(PORT, () => {
    console.log(`[SERVER] Бэкенд запущен на http://localhost:${PORT}`);
    console.log(`[INFO] Дата: ${new Date().toLocaleString('ru-RU')}`);
});

module.exports = app;
