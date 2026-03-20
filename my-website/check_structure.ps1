Write-Host "========================================"
Write-Host "   ПРОВЕРКА СТРУКТУРЫ ПРОЕКТА"
Write-Host "========================================"
Write-Host ""

$errors = 0

# Проверка backend
Write-Host "[1/5] Проверка backend..."
$files = @(
    "backend\package.json",
    "backend\app.js",
    "backend\controllers\authController.js",
    "backend\models\User.js",
    "backend\models\Item.js",
    "backend\models\Comment.js",
    "backend\models\Like.js",
    "backend\routes\auth.js",
    "backend\routes\items.js",
    "backend\routes\comments.js",
    "backend\routes\likes.js",
    "backend\routes\users.js",
    "backend\middleware\auth.js",
    "backend\middleware\db.js",
    "backend\tests\test.js",
    "backend\.env.example"
)

foreach ($file in $files) {
    if (Test-Path $file) {
        Write-Host "  [OK] $file" -ForegroundColor Green
    } else {
        Write-Host "  [ERROR] $file не найден!" -ForegroundColor Red
        $errors++
    }
}

# Проверка frontend
Write-Host ""
Write-Host "[2/5] Проверка frontend..."
$frontendFiles = @(
    "frontend\package.json",
    "frontend\src\App.js",
    "frontend\src\index.js",
    "frontend\src\api\api.js",
    "frontend\src\components\Navbar.js",
    "frontend\src\components\ItemCard.js",
    "frontend\src\pages\Home.js",
    "frontend\src\pages\Login.js",
    "frontend\src\pages\Register.js",
    "frontend\src\pages\CreateItem.js",
    "frontend\src\pages\ItemDetail.js",
    "frontend\src\pages\EditItem.js",
    "frontend\src\pages\Profile.js",
    "frontend\src\styles\App.css",
    "frontend\public\index.html"
)

foreach ($file in $frontendFiles) {
    if (Test-Path $file) {
        Write-Host "  [OK] $file" -ForegroundColor Green
    } else {
        Write-Host "  [ERROR] $file не найден!" -ForegroundColor Red
        $errors++
    }
}

# Проверка database
Write-Host ""
Write-Host "[3/5] Проверка database..."
if (Test-Path "database\schema.sql") {
    Write-Host "  [OK] database/schema.sql" -ForegroundColor Green
} else {
    Write-Host "  [ERROR] database/schema.sql не найден!" -ForegroundColor Red
    $errors++
}

# Проверка документации
Write-Host ""
Write-Host "[4/5] Проверка документации..."
$docFiles = @("README.md", "INSTALL.md", "TODO_TASKS.md", ".gitignore")
foreach ($file in $docFiles) {
    if (Test-Path $file) {
        Write-Host "  [OK] $file" -ForegroundColor Green
    } else {
        Write-Host "  [ERROR] $file не найден!" -ForegroundColor Red
        $errors++
    }
}

# Итоги
Write-Host ""
Write-Host "========================================"
Write-Host "   ПРОВЕРКА ЗАВЕРШЕНА"
Write-Host "========================================"
Write-Host ""

if ($errors -eq 0) {
    Write-Host "✅ ВСЕ ФАЙЛЫ НА МЕСТЕ!" -ForegroundColor Green
    Write-Host ""
    Write-Host "Для запуска проекта выполните:"
    Write-Host ""
    Write-Host "1. Установите Node.js: https://nodejs.org/" -ForegroundColor Cyan
    Write-Host "2. Установите MySQL/XAMPP" -ForegroundColor Cyan
    Write-Host "3. Создайте БД: mysql -u root -p < database/schema.sql" -ForegroundColor Cyan
    Write-Host "4. Backend: cd backend; npm install; npm run dev" -ForegroundColor Cyan
    Write-Host "5. Frontend: cd frontend; npm install; npm start" -ForegroundColor Cyan
    Write-Host ""
} else {
    Write-Host "❌ НАЙДЕНО ОШИБОК: $errors" -ForegroundColor Red
}

Write-Host ""
Write-Host "Нажмите любую клавишу для выхода..."
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
