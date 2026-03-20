const db = require('../middleware/db');
const bcrypt = require('bcryptjs');

class User {
    // Создание нового пользователя
    static async create({ username, email, password }) {
        console.log('[User Model] Создание пользователя:', email);
        
        // Хеширование пароля
        const hashedPassword = await bcrypt.hash(password, 10);
        
        const [result] = await db.execute(
            'INSERT INTO users (username, email, password) VALUES (?, ?, ?)',
            [username, email, hashedPassword]
        );
        
        return { id: result.insertId, username, email };
    }

    // Поиск пользователя по email
    static async findByEmail(email) {
        console.log('[User Model] Поиск пользователя по email:', email);
        const [rows] = await db.execute(
            'SELECT * FROM users WHERE email = ?',
            [email]
        );
        return rows[0] || null;
    }

    // Поиск пользователя по ID
    static async findById(id) {
        console.log('[User Model] Поиск пользователя по ID:', id);
        const [rows] = await db.execute(
            'SELECT id, username, email, avatar_url, bio, created_at FROM users WHERE id = ?',
            [id]
        );
        return rows[0] || null;
    }

    // Проверка пароля
    static async verifyPassword(plainPassword, hashedPassword) {
        return await bcrypt.compare(plainPassword, hashedPassword);
    }

    // Обновление профиля пользователя
    static async update(id, { username, avatar_url, bio }) {
        console.log('[User Model] Обновление профиля пользователя:', id);
        const [result] = await db.execute(
            'UPDATE users SET username = COALESCE(?, username), avatar_url = COALESCE(?, avatar_url), bio = COALESCE(?, bio) WHERE id = ?',
            [username, avatar_url, bio, id]
        );
        return result.affectedRows > 0;
    }

    // Удаление пользователя
    static async delete(id) {
        console.log('[User Model] Удаление пользователя:', id);
        const [result] = await db.execute('DELETE FROM users WHERE id = ?', [id]);
        return result.affectedRows > 0;
    }
}

module.exports = User;
