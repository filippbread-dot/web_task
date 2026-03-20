@echo off
chcp 65001 >nul
echo ========================================
echo    ПРОВЕРКА СТРУКТУРЫ ПРОЕКТА
echo ========================================
echo.

echo [1/5] Проверка backend...
if exist "backend\package.json" (
    echo   [OK] backend/package.json
) else (
    echo   [ERROR] backend/package.json не найден!
)
if exist "backend\app.js" (
    echo   [OK] backend/app.js
) else (
    echo   [ERROR] backend/app.js не найден!
)
if exist "backend\controllers\authController.js" (
    echo   [OK] backend\controllers\
) else (
    echo   [ERROR] backend\controllers\ не найден!
)
if exist "backend\models\User.js" (
    echo   [OK] backend\models\
) else (
    echo   [ERROR] backend\models\ не найден!
)
if exist "backend\routes\auth.js" (
    echo   [OK] backend\routes\
) else (
    echo   [ERROR] backend\routes\ не найден!
)
if exist "backend\middleware\auth.js" (
    echo   [OK] backend\middleware\
) else (
    echo   [ERROR] backend\middleware\ не найден!
)
if exist "backend\tests\test.js" (
    echo   [OK] backend\tests\
) else (
    echo   [ERROR] backend\tests\ не найден!
)

echo.
echo [2/5] Проверка frontend...
if exist "frontend\package.json" (
    echo   [OK] frontend/package.json
) else (
    echo   [ERROR] frontend/package.json не найден!
)
if exist "frontend\src\App.js" (
    echo   [OK] frontend/src/App.js
) else (
    echo   [ERROR] frontend/src/App.js не найден!
)
if exist "frontend\src\components\Navbar.js" (
    echo   [OK] frontend/src/components/
) else (
    echo   [ERROR] frontend/src/components/ не найден!
)
if exist "frontend\src\pages\Home.js" (
    echo   [OK] frontend/src/pages/
) else (
    echo   [ERROR] frontend/src/pages/ не найден!
)
if exist "frontend\src\api\api.js" (
    echo   [OK] frontend/src/api/
) else (
    echo   [ERROR] frontend/src/api/ не найден!
)

echo.
echo [3/5] Проверка database...
if exist "database\schema.sql" (
    echo   [OK] database/schema.sql
) else (
    echo   [ERROR] database/schema.sql не найден!
)

echo.
echo [4/5] Проверка документации...
if exist "README.md" (
    echo   [OK] README.md
) else (
    echo   [ERROR] README.md не найден!
)
if exist "TODO_TASKS.md" (
    echo   [OK] TODO_TASKS.md
) else (
    echo   [ERROR] TODO_TASKS.md не найден!
)

echo.
echo [5/5] Проверка конфигурации...
if exist "backend\.env" (
    echo   [OK] backend/.env
) else (
    echo   [WARN] backend/.env не найден (скопируйте .env.example)
)
if exist "backend\.env.example" (
    echo   [OK] backend/.env.example
) else (
    echo   [ERROR] backend/.env.example не найден!
)

echo.
echo ========================================
echo    ПРОВЕРКА ЗАВЕРШЕНА
echo ========================================
echo.
echo Для запуска проекта выполните:
echo.
echo 1. Установите Node.js: https://nodejs.org/
echo 2. Установите MySQL/XAMPP
echo 3. Создайте БД: mysql -u root -p ^< database/schema.sql
echo 4. Backend: cd backend ^&^& npm install ^&^& npm run dev
echo 5. Frontend: cd frontend ^&^& npm install ^&^& npm start
echo.
pause
