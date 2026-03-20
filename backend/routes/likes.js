const express = require('express');
const router = express.Router();
const likeController = require('../controllers/likeController');
const { authenticateToken } = require('../middleware/auth');

// POST /api/likes/item/:itemId - Добавление лайка (требуется авторизация)
router.post('/item/:itemId', authenticateToken, likeController.add);

// DELETE /api/likes/item/:itemId - Удаление лайка (требуется авторизация)
router.delete('/item/:itemId', authenticateToken, likeController.remove);

// GET /api/likes/item/:itemId/status - Статус лайка (требуется авторизация)
router.get('/item/:itemId/status', authenticateToken, likeController.getStatus);

module.exports = router;
