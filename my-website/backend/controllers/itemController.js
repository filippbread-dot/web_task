const Item = require('../models/Item');
const Like = require('../models/Like');
const Comment = require('../models/Comment');

// Получение всех записей с пагинацией
exports.getAll = async (req, res) => {
    try {
        const { page, limit, search, tag } = req.query;
        console.log('[Item Controller] Получение списка записей:', { page, limit, search, tag });

        const result = await Item.findAll({
            page: parseInt(page) || 1,
            limit: parseInt(limit) || 10,
            search,
            tag
        });

        // Добавляем количество лайков и комментариев к каждой записи
        const itemsWithMeta = await Promise.all(
            result.items.map(async (item) => {
                const likesCount = await Like.countByItemId(item.id);
                const commentsCount = (await Comment.findByItemId(item.id)).length;
                return { ...item, likes_count: likesCount, comments_count: commentsCount };
            })
        );

        res.json({
            items: itemsWithMeta,
            pagination: result.pagination
        });
    } catch (error) {
        console.error('[Item Controller ERROR]', error);
        res.status(500).json({ error: 'Ошибка при получении записей' });
    }
};

// Получение одной записи по ID
exports.getById = async (req, res) => {
    try {
        const { id } = req.params;
        console.log('[Item Controller] Получение записи:', id);

        const item = await Item.findById(id);
        if (!item) {
            return res.status(404).json({ error: 'Запись не найдена' });
        }

        const likesCount = await Like.countByItemId(id);
        const comments = await Comment.findByItemId(id);
        const isLiked = req.user ? await Like.isLiked(id, req.user.userId) : false;

        res.json({
            item: {
                ...item,
                likes_count: likesCount,
                comments: comments,
                is_liked: isLiked
            }
        });
    } catch (error) {
        console.error('[Item Controller ERROR]', error);
        res.status(500).json({ error: 'Ошибка при получении записи' });
    }
};

// Создание новой записи
exports.create = async (req, res) => {
    try {
        const { title, content, image_url, tags } = req.body;
        const userId = req.user.userId;
        console.log('[Item Controller] Создание записи:', { title, userId });

        if (!title || !content) {
            return res.status(400).json({ error: 'Заголовок и содержимое обязательны' });
        }

        const item = await Item.create({
            title,
            content,
            image_url,
            tags,
            user_id: userId
        });

        res.status(201).json({
            message: 'Запись успешно создана',
            item
        });
    } catch (error) {
        console.error('[Item Controller ERROR]', error);
        res.status(500).json({ error: 'Ошибка при создании записи' });
    }
};

// Обновление записи
exports.update = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, content, image_url, tags } = req.body;
        const userId = req.user.userId;
        console.log('[Item Controller] Обновление записи:', id);

        // Проверка владения
        const isOwner = await Item.isOwner(id, userId);
        if (!isOwner) {
            return res.status(403).json({ error: 'Доступ запрещён' });
        }

        const item = await Item.update(id, { title, content, image_url, tags }, userId);
        if (!item) {
            return res.status(404).json({ error: 'Запись не найдена' });
        }

        res.json({
            message: 'Запись успешно обновлена',
            item
        });
    } catch (error) {
        console.error('[Item Controller ERROR]', error);
        res.status(500).json({ error: 'Ошибка при обновлении записи' });
    }
};

// Удаление записи
exports.delete = async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.user.userId;
        console.log('[Item Controller] Удаление записи:', id);

        // Проверка владения
        const isOwner = await Item.isOwner(id, userId);
        if (!isOwner) {
            return res.status(403).json({ error: 'Доступ запрещён' });
        }

        const deleted = await Item.delete(id, userId);
        if (!deleted) {
            return res.status(404).json({ error: 'Запись не найдена' });
        }

        res.json({ message: 'Запись успешно удалена' });
    } catch (error) {
        console.error('[Item Controller ERROR]', error);
        res.status(500).json({ error: 'Ошибка при удалении записи' });
    }
};
