# 🚀 ИНСТРУКЦИЯ ПО ЗАПУСКУ ПРОЕКТА

## ✅ Выполнено (автоматическая проверка)

Запустите файл `check_structure.bat` для проверки структуры проекта.

---

## 📋 Шаг 1: Установка необходимого ПО

### 1.1 Node.js (обязательно)
1. Скачайте с https://nodejs.org/ (версия LTS)
2. Установите
3. Проверьте установку:
   ```bash
   node --version
   npm --version
   ```

### 1.2 MySQL (база данных)
**Вариант A: XAMPP (рекомендуется для Windows)**
1. Скачайте с https://www.apachefriends.org/
2. Установите и запустите Apache + MySQL

**Вариант B: MySQL Server**
1. Скачайте с https://dev.mysql.com/downloads/mysql/
2. Установите

---

## 📋 Шаг 2: Настройка базы данных

### Через phpMyAdmin (XAMPP):
1. Откройте http://localhost/phpmyadmin
2. Создайте базу данных `my_website_db` с кодировкой `utf8mb4_unicode_ci`
3. Перейдите во вкладку "SQL"
4. Скопируйте содержимое файла `database/schema.sql`
5. Нажмите "Вперёд"

### Через консоль MySQL:
```bash
mysql -u root -p < database/schema.sql
```

---

## 📋 Шаг 3: Установка зависимостей backend

```bash
cd backend
npm install
```

**Ожидаемый вывод:**
```
added XX packages, and audited XX packages in Xs
found 0 vulnerabilities
```

---

## 📋 Шаг 4: Настройка backend

1. Скопируйте `.env.example` в `.env`:
   ```bash
   copy .env.example .env
   ```

2. Откройте `.env` и проверьте настройки:
   ```env
   DB_HOST=localhost
   DB_USER=root
   DB_PASS=          # Пусто для XAMPP
   DB_NAME=my_website_db
   JWT_SECRET=your_super_secret_jwt_key_change_in_production
   PORT=3001
   ```

---

## 📋 Шаг 5: Запуск backend

```bash
cd backend
npm run dev
```

**Ожидаемый вывод:**
```
[SERVER] Бэкенд запущен на http://localhost:3001
[INFO] Дата: 20.03.2026, 12:00:00
[DB] Подключение к базе данных успешно!
```

**Проверка:** Откройте http://localhost:3001 в браузере

---

## 📋 Шаг 6: Установка зависимостей frontend

Откройте **новый терминал** и выполните:

```bash
cd frontend
npm install
```

**Ожидаемый вывод:**
```
added XX packages, and audited XX packages in Xs
found 0 vulnerabilities
```

---

## 📋 Шаг 7: Запуск frontend

```bash
cd frontend
npm start
```

**Ожидаемый вывод:**
```
Compiled successfully!

You can now view my-website-frontend in the browser.

  Local:            http://localhost:3000
```

**Проверка:** Откройте http://localhost:3000 в браузере

---

## 🧪 Шаг 8: Тестирование API

### Вариант A: Автоматические тесты

В новом терминале (backend должен быть запущен):

```bash
cd backend
npm test
```

**Ожидаемый результат:**
```
🧪 ЗАПУСК ТЕСТОВ API
✅ РЕГИСТРАЦИЯ: УСПЕШНО
✅ ВХОД: УСПЕШНО
✅ ПРОФИЛЬ: УСПЕШНО
✅ СОЗДАНИЕ ЗАПИСИ: УСПЕШНО
✅ СПИСОК ЗАПИСЕЙ: УСПЕШНО
✅ ЗАПИСЬ ПО ID: УСПЕШНО
✅ ЛАЙК: УСПЕШНО
✅ КОММЕНТАРИЙ: УСПЕШНО
✅ ОБНОВЛЕНИЕ ЗАПИСИ: УСПЕШНО
✅ УДАЛЕНИЕ ЛАЙКА: УСПЕШНО
✅ УДАЛЕНИЕ ЗАПИСИ: УСПЕШНО
✅ ВЫХОД: УСПЕШНО

📊 ИТОГИ ТЕСТОВ
✅ Пройдено: 12
❌ Провалено: 0
```

### Вариант B: Ручное тестирование через curl

```bash
# Регистрация
curl -X POST http://localhost:3001/api/auth/register ^
  -H "Content-Type: application/json" ^
  -d "{\"username\":\"testuser\",\"email\":\"test@example.com\",\"password\":\"123456\"}"

# Вход
curl -X POST http://localhost:3001/api/auth/login ^
  -H "Content-Type: application/json" ^
  -d "{\"email\":\"test@example.com\",\"password\":\"123456\"}"
```

### Вариант C: Тестирование через Postman

1. Установите Postman: https://www.postman.com/downloads/
2. Импортируйте коллекцию (опционально)
3. Протестируйте endpoints

---

## 🔍 Логирование

### Логи backend выводятся в консоль:

```
[LOG] 2026-03-20T12:00:00.000Z - POST /api/auth/register
[Auth Controller] Регистрация: { username: 'testuser', email: 'test@example.com' }
[User Model] Создание пользователя: test@example.com
[AUTH] Пользователь аутентифицирован: 1
[Item Controller] Создание записи: { title: 'Заголовок', userId: 1 }
```

### Логи frontend в браузере:

Откройте DevTools (F12) → Console:
```
[API Error] Ошибка запроса
```

---

## ❌ Возможные ошибки и решения

### Ошибка: "npm не является внутренней или внешней командой"
**Решение:** Установите Node.js с https://nodejs.org/

### Ошибка: "Cannot connect to database"
**Решение:**
1. Проверьте, запущен ли MySQL
2. Проверьте настройки в `.env`
3. Убедитесь, что БД создана

### Ошибка: "Port 3001 already in use"
**Решение:** Измените PORT в `.env` на другой (например, 3002)

### Ошибка: "Module not found" во frontend
**Решение:** 
```bash
cd frontend
npm install react-router-dom
```

---

## 📊 Чек-лист готовности

- [ ] Node.js установлен
- [ ] MySQL запущен
- [ ] База данных создана
- [ ] `npm install` выполнен в backend
- [ ] `npm install` выполнен во frontend
- [ ] Backend запущен (http://localhost:3001)
- [ ] Frontend запущен (http://localhost:3000)
- [ ] Тесты проходят успешно

---

## 🎯 Функционал для проверки

1. **Регистрация** → http://localhost:3000/register
2. **Вход** → http://localhost:3000/login
3. **Создание записи** → http://localhost:3000/create
4. **Просмотр записи** → http://localhost:3000/item/1
5. **Лайки** → кнопка ❤️ в записи
6. **Комментарии** → форма внизу записи
7. **Поиск** → строка поиска на главной
8. **Профиль** → http://localhost:3000/profile

---

## 📞 Поддержка

При возникновении проблем проверьте:
1. Файл `TODO_TASKS.md` — список реализованного функционала
2. Файл `README.md` — документация API
3. Логи в консоли
