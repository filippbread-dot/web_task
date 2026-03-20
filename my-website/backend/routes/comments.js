const express = require('express');
const router = express.Router();
const commentController = require('../controllers/commentController');
const { authenticateToken } = require('../middleware/auth');

// GET /api/comments/item/:itemId - Получение комментариев для записи
router.get('/item/:itemId', commentController.getByItemId);

// POST /api/comments/item/:itemId - Создание комментария (требуется авторизация)
router.post('/item/:itemId', authenticateToken, commentController.create);

// PUT /api/comments/:id - Обновление комментария (требуется авторизация)
router.put('/:id', authenticateToken, commentController.update);

// DELETE /api/comments/:id - Удаление комментария (требуется авторизация)
router.delete('/:id', authenticateToken, commentController.delete);

module.exports = router;
