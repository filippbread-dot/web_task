const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { authenticateToken } = require('../middleware/auth');

// POST /api/auth/register - Регистрация
router.post('/register', authController.register);

// POST /api/auth/login - Вход
router.post('/login', authController.login);

// POST /api/auth/logout - Выход
router.post('/logout', authController.logout);

// GET /api/auth/profile - Профиль (требуется авторизация)
router.get('/profile', authenticateToken, authController.getProfile);

// PUT /api/auth/profile - Обновление профиля (требуется авторизация)
router.put('/profile', authenticateToken, authController.updateProfile);

module.exports = router;
