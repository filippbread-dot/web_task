const Comment = require('../models/Comment');
const Item = require('../models/Item');

// Получение комментариев для записи
exports.getByItemId = async (req, res) => {
    try {
        const { itemId } = req.params;
        console.log('[Comment Controller] Получение комментариев для записи:', itemId);

        const comments = await Comment.findByItemId(itemId);
        res.json({ comments });
    } catch (error) {
        console.error('[Comment Controller ERROR]', error);
        res.status(500).json({ error: 'Ошибка при получении комментариев' });
    }
};

// Создание комментария
exports.create = async (req, res) => {
    try {
        const { itemId } = req.params;
        const { content, parent_id } = req.body;
        const userId = req.user.userId;
        console.log('[Comment Controller] Создание комментария:', { itemId, userId });

        // Проверка существования записи
        const item = await Item.findById(itemId);
        if (!item) {
            return res.status(404).json({ error: 'Запись не найдена' });
        }

        if (!content || content.trim().length === 0) {
            return res.status(400).json({ error: 'Содержимое комментария обязательно' });
        }

        const comment = await Comment.create({
            content,
            item_id: itemId,
            user_id: userId,
            parent_id: parent_id || null
        });

        res.status(201).json({
            message: 'Комментарий успешно создан',
            comment
        });
    } catch (error) {
        console.error('[Comment Controller ERROR]', error);
        res.status(500).json({ error: 'Ошибка при создании комментария' });
    }
};

// Обновление комментария
exports.update = async (req, res) => {
    try {
        const { id } = req.params;
        const { content } = req.body;
        const userId = req.user.userId;
        console.log('[Comment Controller] Обновление комментария:', id);

        // Проверка владения
        const isOwner = await Comment.isOwner(id, userId);
        if (!isOwner) {
            return res.status(403).json({ error: 'Доступ запрещён' });
        }

        if (!content || content.trim().length === 0) {
            return res.status(400).json({ error: 'Содержимое комментария обязательно' });
        }

        const comment = await Comment.update(id, content, userId);
        if (!comment) {
            return res.status(404).json({ error: 'Комментарий не найден' });
        }

        res.json({
            message: 'Комментарий успешно обновлён',
            comment
        });
    } catch (error) {
        console.error('[Comment Controller ERROR]', error);
        res.status(500).json({ error: 'Ошибка при обновлении комментария' });
    }
};

// Удаление комментария
exports.delete = async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.user.userId;
        console.log('[Comment Controller] Удаление комментария:', id);

        // Проверка владения
        const isOwner = await Comment.isOwner(id, userId);
        if (!isOwner) {
            return res.status(403).json({ error: 'Доступ запрещён' });
        }

        const deleted = await Comment.delete(id, userId);
        if (!deleted) {
            return res.status(404).json({ error: 'Комментарий не найден' });
        }

        res.json({ message: 'Комментарий успешно удалён' });
    } catch (error) {
        console.error('[Comment Controller ERROR]', error);
        res.status(500).json({ error: 'Ошибка при удалении комментария' });
    }
};
