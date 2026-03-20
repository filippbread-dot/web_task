const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Генерация JWT токена
const generateToken = (userId) => {
    return jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: '7d' });
};

// Регистрация нового пользователя
exports.register = async (req, res) => {
    try {
        const { username, email, password } = req.body;
        console.log('[Auth Controller] Регистрация:', { username, email });

        // Валидация
        if (!username || !email || !password) {
            return res.status(400).json({ error: 'Все поля обязательны для заполнения' });
        }

        if (password.length < 6) {
            return res.status(400).json({ error: 'Пароль должен быть не менее 6 символов' });
        }

        // Проверка существования пользователя
        const existingUser = await User.findByEmail(email);
        if (existingUser) {
            return res.status(409).json({ error: 'Пользователь с таким email уже существует' });
        }

        // Создание пользователя
        const user = await User.create({ username, email, password });
        const token = generateToken(user.id);

        console.log('[Auth Controller] Пользователь зарегистрирован:', user.id);
        res.status(201).json({
            message: 'Пользователь успешно зарегистрирован',
            user: { id: user.id, username: user.username, email: user.email },
            token
        });
    } catch (error) {
        console.error('[Auth Controller ERROR]', error);
        res.status(500).json({ error: 'Ошибка при регистрации' });
    }
};

// Вход в систему
exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;
        console.log('[Auth Controller] Вход:', email);

        // Валидация
        if (!email || !password) {
            return res.status(400).json({ error: 'Email и пароль обязательны' });
        }

        // Поиск пользователя
        const user = await User.findByEmail(email);
        if (!user) {
            return res.status(401).json({ error: 'Неверный email или пароль' });
        }

        // Проверка пароля
        const isValid = await User.verifyPassword(password, user.password);
        if (!isValid) {
            return res.status(401).json({ error: 'Неверный email или пароль' });
        }

        const token = generateToken(user.id);

        console.log('[Auth Controller] Вход выполнен:', user.id);
        res.json({
            message: 'Вход выполнен успешно',
            user: { id: user.id, username: user.username, email: user.email },
            token
        });
    } catch (error) {
        console.error('[Auth Controller ERROR]', error);
        res.status(500).json({ error: 'Ошибка при входе' });
    }
};

// Выход из системы (на клиенте удаляем токен)
exports.logout = async (req, res) => {
    console.log('[Auth Controller] Выход из системы');
    res.json({ message: 'Выход выполнен успешно' });
};

// Получение профиля текущего пользователя
exports.getProfile = async (req, res) => {
    try {
        const userId = req.user.userId;
        console.log('[Auth Controller] Получение профиля:', userId);

        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ error: 'Пользователь не найден' });
        }

        res.json({ user });
    } catch (error) {
        console.error('[Auth Controller ERROR]', error);
        res.status(500).json({ error: 'Ошибка при получении профиля' });
    }
};

// Обновление профиля
exports.updateProfile = async (req, res) => {
    try {
        const userId = req.user.userId;
        const { username, avatar_url, bio } = req.body;
        console.log('[Auth Controller] Обновление профиля:', userId);

        const updated = await User.update(userId, { username, avatar_url, bio });
        if (!updated) {
            return res.status(404).json({ error: 'Пользователь не найден' });
        }

        const user = await User.findById(userId);
        res.json({ message: 'Профиль обновлён', user });
    } catch (error) {
        console.error('[Auth Controller ERROR]', error);
        res.status(500).json({ error: 'Ошибка при обновлении профиля' });
    }
};
