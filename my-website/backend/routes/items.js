const express = require('express');
const router = express.Router();
const itemController = require('../controllers/itemController');
const { authenticateToken, optionalAuth } = require('../middleware/auth');

// GET /api/items - Получение всех записей (с пагинацией, поиском)
router.get('/', optionalAuth, itemController.getAll);

// GET /api/items/:id - Получение одной записи
router.get('/:id', optionalAuth, itemController.getById);

// POST /api/items - Создание записи (требуется авторизация)
router.post('/', authenticateToken, itemController.create);

// PUT /api/items/:id - Обновление записи (требуется авторизация)
router.put('/:id', authenticateToken, itemController.update);

// DELETE /api/items/:id - Удаление записи (требуется авторизация)
router.delete('/:id', authenticateToken, itemController.delete);

module.exports = router;
