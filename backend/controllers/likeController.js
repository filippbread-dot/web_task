const Like = require('../models/Like');
const Item = require('../models/Item');

// Добавление лайка
exports.add = async (req, res) => {
    try {
        const { itemId } = req.params;
        const userId = req.user.userId;
        console.log('[Like Controller] Добавление лайка:', { itemId, userId });

        // Проверка существования записи
        const item = await Item.findById(itemId);
        if (!item) {
            return res.status(404).json({ error: 'Запись не найдена' });
        }

        const like = await Like.add(itemId, userId);
        if (!like) {
            return res.status(409).json({ error: 'Вы уже лайкнули эту запись' });
        }

        const likesCount = await Like.countByItemId(itemId);
        res.json({
            message: 'Лайк добавлен',
            likes_count: likesCount
        });
    } catch (error) {
        console.error('[Like Controller ERROR]', error);
        res.status(500).json({ error: 'Ошибка при добавлении лайка' });
    }
};

// Удаление лайка
exports.remove = async (req, res) => {
    try {
        const { itemId } = req.params;
        const userId = req.user.userId;
        console.log('[Like Controller] Удаление лайка:', { itemId, userId });

        const removed = await Like.remove(itemId, userId);
        if (!removed) {
            return res.status(404).json({ error: 'Лайк не найден' });
        }

        const likesCount = await Like.countByItemId(itemId);
        res.json({
            message: 'Лайк удалён',
            likes_count: likesCount
        });
    } catch (error) {
        console.error('[Like Controller ERROR]', error);
        res.status(500).json({ error: 'Ошибка при удалении лайка' });
    }
};

// Получение статуса лайка
exports.getStatus = async (req, res) => {
    try {
        const { itemId } = req.params;
        const userId = req.user.userId;

        const isLiked = await Like.isLiked(itemId, userId);
        const likesCount = await Like.countByItemId(itemId);

        res.json({
            is_liked: isLiked,
            likes_count: likesCount
        });
    } catch (error) {
        console.error('[Like Controller ERROR]', error);
        res.status(500).json({ error: 'Ошибка при получении статуса лайка' });
    }
};
