const jwt = require('jsonwebtoken');

// Middleware для проверки JWT токена
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

    if (!token) {
        console.log('[AUTH] Токен не предоставлен');
        return res.status(401).json({ error: 'Требуется авторизация' });
    }

    jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
        if (err) {
            console.log('[AUTH] Неверный токен:', err.message);
            return res.status(403).json({ error: 'Неверный токен' });
        }
        req.user = user;
        console.log('[AUTH] Пользователь аутентифицирован:', user.userId);
        next();
    });
};

// Middleware для опциональной авторизации (не блокирует, если нет токена)
const optionalAuth = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (token) {
        jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
            if (!err) {
                req.user = user;
            }
        });
    }
    next();
};

module.exports = { authenticateToken, optionalAuth };
