const db = require('../middleware/db');

class Comment {
    // Создание комментария
    static async create({ content, item_id, user_id, parent_id = null }) {
        console.log('[Comment Model] Создание комментария:', { item_id, user_id, parent_id });
        
        const [result] = await db.execute(
            'INSERT INTO comments (content, item_id, user_id, parent_id) VALUES (?, ?, ?, ?)',
            [content, item_id, user_id, parent_id]
        );
        
        return await this.findById(result.insertId);
    }

    // Получение комментариев к записи
    static async findByItemId(itemId) {
        console.log('[Comment Model] Получение комментариев для записи:', itemId);
        
        const [rows] = await db.execute(
            `SELECT c.*, u.username as author_name 
             FROM comments c 
             LEFT JOIN users u ON c.user_id = u.id 
             WHERE c.item_id = ? 
             ORDER BY c.created_at ASC`,
            [itemId]
        );
        
        return rows;
    }

    // Получение комментария по ID
    static async findById(id) {
        console.log('[Comment Model] Получение комментария по ID:', id);
        
        const [rows] = await db.execute(
            `SELECT c.*, u.username as author_name 
             FROM comments c 
             LEFT JOIN users u ON c.user_id = u.id 
             WHERE c.id = ?`,
            [id]
        );
        
        return rows[0] || null;
    }

    // Обновление комментария
    static async update(id, content, userId) {
        console.log('[Comment Model] Обновление комментария:', id);
        
        const [result] = await db.execute(
            'UPDATE comments SET content = ? WHERE id = ? AND user_id = ?',
            [content, id, userId]
        );
        
        if (result.affectedRows === 0) {
            return null;
        }
        
        return await this.findById(id);
    }

    // Удаление комментария
    static async delete(id, userId) {
        console.log('[Comment Model] Удаление комментария:', id);
        
        const [result] = await db.execute(
            'DELETE FROM comments WHERE id = ? AND user_id = ?',
            [id, userId]
        );
        
        return result.affectedRows > 0;
    }

    // Удаление комментария (админ)
    static async deleteById(id) {
        console.log('[Comment Model] Удаление комментария по ID (админ):', id);
        const [result] = await db.execute('DELETE FROM comments WHERE id = ?', [id]);
        return result.affectedRows > 0;
    }

    // Проверка владения комментарием
    static async isOwner(commentId, userId) {
        const [rows] = await db.execute(
            'SELECT user_id FROM comments WHERE id = ?',
            [commentId]
        );
        return rows[0] && rows[0].user_id === userId;
    }
}

module.exports = Comment;
