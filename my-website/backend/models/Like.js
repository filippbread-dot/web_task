const db = require('../middleware/db');

class Like {
    // Добавление лайка
    static async add(itemId, userId) {
        console.log('[Like Model] Добавление лайка:', { itemId, userId });
        
        try {
            const [result] = await db.execute(
                'INSERT INTO likes (item_id, user_id) VALUES (?, ?)',
                [itemId, userId]
            );
            return { id: result.insertId, item_id: itemId, user_id: userId };
        } catch (error) {
            if (error.code === 'ER_DUP_ENTRY') {
                console.log('[Like Model] Лайк уже существует');
                return null;
            }
            throw error;
        }
    }

    // Удаление лайка
    static async remove(itemId, userId) {
        console.log('[Like Model] Удаление лайка:', { itemId, userId });
        
        const [result] = await db.execute(
            'DELETE FROM likes WHERE item_id = ? AND user_id = ?',
            [itemId, userId]
        );
        
        return result.affectedRows > 0;
    }

    // Проверка, лайкнул ли пользователь
    static async isLiked(itemId, userId) {
        const [rows] = await db.execute(
            'SELECT id FROM likes WHERE item_id = ? AND user_id = ?',
            [itemId, userId]
        );
        return rows.length > 0;
    }

    // Получение количества лайков для записи
    static async countByItemId(itemId) {
        const [rows] = await db.execute(
            'SELECT COUNT(*) as count FROM likes WHERE item_id = ?',
            [itemId]
        );
        return rows[0].count;
    }

    // Получение всех лайков пользователя
    static async findByUserId(userId) {
        const [rows] = await db.execute(
            'SELECT item_id FROM likes WHERE user_id = ?',
            [userId]
        );
        return rows.map(row => row.item_id);
    }

    // Получение лайков с информацией о пользователях
    static async findByItemIdWithUsers(itemId) {
        const [rows] = await db.execute(
            `SELECT l.*, u.username 
             FROM likes l 
             LEFT JOIN users u ON l.user_id = u.id 
             WHERE l.item_id = ?`,
            [itemId]
        );
        return rows;
    }
}

module.exports = Like;
