const db = require('../middleware/db');

class Item {
    // Создание новой записи
    static async create({ title, content, image_url, tags, user_id }) {
        console.log('[Item Model] Создание записи:', title);
        
        const tagsJson = tags ? JSON.stringify(tags) : null;
        
        const [result] = await db.execute(
            'INSERT INTO items (title, content, image_url, tags, user_id) VALUES (?, ?, ?, ?, ?)',
            [title, content, image_url, tagsJson, user_id]
        );
        
        return await this.findById(result.insertId);
    }

    // Получение всех записей с пагинацией
    static async findAll({ page = 1, limit = 10, search = null, tag = null }) {
        console.log('[Item Model] Получение записей:', { page, limit, search, tag });
        
        const offset = (page - 1) * limit;
        let query = `
            SELECT i.*, u.username as author_name 
            FROM items i 
            LEFT JOIN users u ON i.user_id = u.id
        `;
        const params = [];
        
        if (search) {
            query += ' WHERE MATCH(i.title, i.content) AGAINST(? IN NATURAL LANGUAGE MODE)';
            params.push(search);
        } else if (tag) {
            query += ' WHERE JSON_CONTAINS(i.tags, ?)';
            params.push(JSON.stringify(tag));
        }
        
        query += ' ORDER BY i.created_at DESC LIMIT ? OFFSET ?';
        params.push(limit, offset);
        
        const [rows] = await db.execute(query, params);
        
        // Получение общего количества записей
        let countQuery = 'SELECT COUNT(*) as total FROM items';
        const countParams = [];
        
        if (search) {
            countQuery += ' WHERE MATCH(title, content) AGAINST(? IN NATURAL LANGUAGE MODE)';
            countParams.push(search);
        } else if (tag) {
            countQuery += ' WHERE JSON_CONTAINS(tags, ?)';
            countParams.push(JSON.stringify(tag));
        }
        
        const [countRows] = await db.execute(countQuery, countParams);
        
        return {
            items: rows,
            pagination: {
                page: parseInt(page),
                limit: parseInt(limit),
                total: countRows[0].total,
                pages: Math.ceil(countRows[0].total / limit)
            }
        };
    }

    // Получение записи по ID
    static async findById(id) {
        console.log('[Item Model] Получение записи по ID:', id);
        
        const [rows] = await db.execute(
            `SELECT i.*, u.username as author_name 
             FROM items i 
             LEFT JOIN users u ON i.user_id = u.id 
             WHERE i.id = ?`,
            [id]
        );
        
        if (rows[0]) {
            // Увеличение счётчика просмотров
            await db.execute('UPDATE items SET views_count = views_count + 1 WHERE id = ?', [id]);
        }
        
        return rows[0] || null;
    }

    // Обновление записи
    static async update(id, { title, content, image_url, tags }, userId) {
        console.log('[Item Model] Обновление записи:', id);
        
        const tagsJson = tags ? JSON.stringify(tags) : null;
        
        const [result] = await db.execute(
            'UPDATE items SET title = COALESCE(?, title), content = COALESCE(?, content), image_url = COALESCE(?, image_url), tags = COALESCE(?, tags) WHERE id = ? AND user_id = ?',
            [title, content, image_url, tagsJson, id, userId]
        );
        
        if (result.affectedRows === 0) {
            return null;
        }
        
        return await this.findById(id);
    }

    // Удаление записи
    static async delete(id, userId) {
        console.log('[Item Model] Удаление записи:', id);
        
        const [result] = await db.execute(
            'DELETE FROM items WHERE id = ? AND user_id = ?',
            [id, userId]
        );
        
        return result.affectedRows > 0;
    }

    // Удаление записи (админ)
    static async deleteById(id) {
        console.log('[Item Model] Удаление записи по ID (админ):', id);
        const [result] = await db.execute('DELETE FROM items WHERE id = ?', [id]);
        return result.affectedRows > 0;
    }

    // Проверка владения записью
    static async isOwner(itemId, userId) {
        const [rows] = await db.execute(
            'SELECT user_id FROM items WHERE id = ?',
            [itemId]
        );
        return rows[0] && rows[0].user_id === userId;
    }
}

module.exports = Item;
