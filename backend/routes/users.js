const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { authenticateToken } = require('../middleware/auth');

// GET /api/users/me - Профиль текущего пользователя
router.get('/me', authenticateToken, async (req, res) => {
    try {
        const userId = req.user.userId;
        console.log('[User Routes] Получение профиля текущего пользователя:', userId);

        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ error: 'Пользователь не найден' });
        }

        res.json({ user });
    } catch (error) {
        console.error('[User Routes ERROR]', error);
        res.status(500).json({ error: 'Ошибка при получении профиля' });
    }
});

// GET /api/users/:id - Профиль пользователя по ID
router.get('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        console.log('[User Routes] Получение профиля пользователя:', id);

        const user = await User.findById(id);
        if (!user) {
            return res.status(404).json({ error: 'Пользователь не найден' });
        }

        res.json({ user });
    } catch (error) {
        console.error('[User Routes ERROR]', error);
        res.status(500).json({ error: 'Ошибка при получении профиля' });
    }
});

module.exports = router;
