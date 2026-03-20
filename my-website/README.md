# 📝 Мой Блог — Проектная работа СИП

Полноценное веб-приложение блога с возможностью создания записей, комментариев, лайков и системой авторизации.

## 🛠 Стек технологий

| Слой | Технология | Назначение |
|------|------------|------------|
| Фронтенд | HTML5 + CSS3 + JavaScript (ES6+) | Структура страниц, стили, интерактивность |
| Фронтенд-фреймворк | React 18 | Компонентный UI, состояние, маршрутизация |
| Бэкенд | Node.js + Express | REST API, бизнес-логика, авторизация |
| База данных | MySQL | Хранение данных |
| Контроль версий | Git + GitHub | Хранение кода |

## 📁 Структура проекта

```
my-website/
├── backend/
│   ├── controllers/      # Бизнес-логика
│   ├── middleware/       # Авторизация, CORS, БД
│   ├── models/           # Работа с БД
│   ├── routes/           # Маршруты API
│   ├── tests/            # Тесты
│   ├── app.js            # Точка входа
│   ├── package.json
│   └── .env
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── api/          # API запросы
│   │   ├── components/   # React компоненты
│   │   ├── pages/        # Страницы
│   │   ├── styles/       # CSS
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
├── database/
│   └── schema.sql        # SQL схема
└── README.md
```

## ⚙️ Установка и запуск

### 1. Клонирование проекта

```bash
git clone <ваш-репозиторий>
cd my-website
```

### 2. Настройка базы данных

1. Откройте phpMyAdmin (http://localhost/phpmyadmin)
2. Создайте базу данных `my_website_db` (кодировка utf8mb4_unicode_ci)
3. Выполните файл `database/schema.sql` через вкладку «SQL»

Или через консоль MySQL:
```bash
mysql -u root -p < database/schema.sql
```

### 3. Настройка бэкенда

```bash
cd backend
npm install
```

Создайте файл `.env` (или скопируйте `.env.example`):
```env
DB_HOST=localhost
DB_USER=root
DB_PASS=
DB_NAME=my_website_db
JWT_SECRET=your_super_secret_jwt_key_change_in_production
PORT=3001
```

### 4. Настройка фронтенда

```bash
cd ../frontend
npm install
```

## 🚀 Запуск проекта

### Терминал 1 — Бэкенд
```bash
cd backend
npm run dev
# Бэкенд: http://localhost:3001
```

### Терминал 2 — Фронтенд
```bash
cd frontend
npm start
# Фронтенд: http://localhost:3000
```

## 📡 API Endpoints

### Авторизация
| Метод | Маршрут | Описание |
|-------|---------|----------|
| POST | `/api/auth/register` | Регистрация |
| POST | `/api/auth/login` | Вход |
| POST | `/api/auth/logout` | Выход |
| GET | `/api/auth/profile` | Профиль (JWT) |
| PUT | `/api/auth/profile` | Обновление профиля (JWT) |

### Записи (Items)
| Метод | Маршрут | Описание |
|-------|---------|----------|
| GET | `/api/items` | Список записей (пагинация, поиск) |
| GET | `/api/items/:id` | Одна запись |
| POST | `/api/items` | Создание (JWT) |
| PUT | `/api/items/:id` | Редактирование (JWT) |
| DELETE | `/api/items/:id` | Удаление (JWT) |

### Комментарии
| Метод | Маршрут | Описание |
|-------|---------|----------|
| GET | `/api/comments/item/:itemId` | Комментарии к записи |
| POST | `/api/comments/item/:itemId` | Создание (JWT) |
| PUT | `/api/comments/:id` | Редактирование (JWT) |
| DELETE | `/api/comments/:id` | Удаление (JWT) |

### Лайки
| Метод | Маршрут | Описание |
|-------|---------|----------|
| POST | `/api/likes/item/:itemId` | Добавить лайк (JWT) |
| DELETE | `/api/likes/item/:itemId` | Удалить лайк (JWT) |

## 🧪 Тестирование

### Ручное тестирование (curl)

```bash
# Регистрация
curl -X POST http://localhost:3001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"student","email":"test@mail.ru","password":"123456"}'

# Вход
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@mail.ru","password":"123456"}'

# Создать запись (с токеном)
curl -X POST http://localhost:3001/api/items \
  -H "Authorization: Bearer ВАШ_ТОКЕН" \
  -H "Content-Type: application/json" \
  -d '{"title":"Тест","content":"Текст записи","tags":["тест"]}'
```

### Автоматические тесты

```bash
cd backend
npm test
```

## 📊 Критерии оценки

| Критерий | Баллы |
|----------|-------|
| Схема БД создана | 5 |
| Регистрация и вход | 8 |
| CRUD записей | 12 |
| Лайки | 5 |
| Комментарии | 6 |
| Поиск/фильтрация | 4 |
| Фронтенд | 5 |
| README | 3 |
| Тесты | 2 |
| **ИТОГО** | **50** |

## 👨‍💻 Автор

**Группа:** СИП-423,433,443  
**Дата:** 2026

## 📄 Лицензия

Учебный проект
