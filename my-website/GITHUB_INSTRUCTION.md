# 📤 Инструкция по загрузке проекта на GitHub

## Шаг 1: Создание репозитория на GitHub

### 1.1 Войдите в свой аккаунт GitHub
- Перейдите на https://github.com/
- Войдите в свой аккаунт (или зарегистрируйтесь)

### 1.2 Создайте новый репозиторий
1. Нажмите кнопку **"New"** (зелёная кнопка) или перейдите на https://github.com/new
2. Заполните форму:
   - **Repository name:** `my-website` (или другое название)
   - **Description:** "Проектная работа СИП - Веб-сайт блог"
   - **Visibility:** выберите **Public** (публичный) или **Private** (приватный)
   - **НЕ отмечайте** "Initialize this repository with a README" (оставьте пустым)
3. Нажмите **"Create repository"**

---

## Шаг 2: Инициализация Git в проекте

### 2.1 Откройте PowerShell в папке проекта
1. Перейдите в папку проекта: `c:\Users\3402p\Desktop\проект\my-website`
2. Зажмите **Shift** и кликните **правой кнопкой мыши** в пустом месте папки
3. Выберите **"Открыть окно PowerShell здесь"**

**ИЛИ** откройте PowerShell и выполните:
```powershell
cd "c:\Users\3402p\Desktop\проект\my-website"
```

### 2.2 Инициализируйте Git репозиторий
```powershell
git init
```

**Ожидаемый вывод:**
```
Initialized empty Git repository in c:/Users/3402p/Desktop/проект/my-website/.git/
```

### 2.3 Проверьте статус
```powershell
git status
```

---

## Шаг 3: Добавление файлов в коммит

### 3.1 Добавьте все файлы
```powershell
git add .
```

### 3.2 Проверьте, что файлы добавлены
```powershell
git status
```

**Ожидаемый вывод:**
```
Changes to be committed:
  (use "git restore --staged <file>..." to unstage)
        new file:   .gitignore
        new file:   README.md
        new file:   backend/.env.example
        new file:   backend/app.js
        ...
```

### 3.3 Создайте первый коммит
```powershell
git commit -m "Инициализация проекта: полный функционал блога (авторизация, CRUD, лайки, комментарии)"
```

**Ожидаемый вывод:**
```
[master (root-commit) abc1234] Инициализация проекта: полный функционал блога
 35 files changed, 2500 insertions(+)
 ...
```

---

## Шаг 4: Привязка к удалённому репозиторию

### 4.1 Скопируйте URL вашего репозитория
На странице вашего репозитория на GitHub скопируйте URL из раздела **"Quick setup"**:
```
https://github.com/ВАШ_НИК/my-website.git
```

### 4.2 Добавьте удалённый репозиторий
```powershell
git remote add origin https://github.com/ВАШ_НИК/my-website.git
```

**Замените `ВАШ_НИК` на ваш логин GitHub!**

### 4.3 Проверьте подключение
```powershell
git remote -v
```

**Ожидаемый вывод:**
```
origin  https://github.com/ВАШ_НИК/my-website.git (fetch)
origin  https://github.com/ВАШ_НИК/my-website.git (push)
```

---

## Шаг 5: Отправка кода на GitHub

### 5.1 Отправьте файлы
```powershell
git push -u origin master
```

**ИЛИ для новой главной ветки `main`:**
```powershell
git branch -M main
git push -u origin main
```

### 5.2 Аутентификация на GitHub

При первом пуше GitHub запросит аутентификацию:

**Вариант A: Через Personal Access Token (рекомендуется)**
1. Перейдите на https://github.com/settings/tokens
2. Нажмите **"Generate new token (classic)"**
3. Заполните:
   - **Note:** `my-website project`
   - **Expiration:** `90 days` (или дольше)
   - **Select scopes:** отметьте **`repo`** (полный доступ)
4. Нажмите **"Generate token"**
5. **Скопируйте токен** (показывается только один раз!)
6. В PowerShell вставьте токен вместо пароля

**Вариант B: Через GitHub CLI**
```powershell
gh auth login
```

**Вариант C: Через Credential Manager (Windows)**
- При запросе введите логин и токен
- Windows сохранит учётные данные

---

## Шаг 6: Проверка на GitHub

1. Откройте ваш репозиторий на GitHub
2. Убедитесь, что все файлы загружены
3. Проверьте, что `README.md` отображается на главной странице

---

## 📋 Быстрая команда (все шаги сразу)

```powershell
# Перейти в папку проекта
cd "c:\Users\3402p\Desktop\проект\my-website"

# Инициализировать Git
git init

# Добавить все файлы
git add .

# Создать коммит
git commit -m "Инициализация проекта: полный функционал блога"

# Привязать удалённый репозиторий (ЗАМЕНИТЕ НА СВОЙ URL!)
git remote add origin https://github.com/ВАШ_НИК/my-website.git

# Отправить на GitHub
git push -u origin master
```

---

## 🔧 Обновление проекта на GitHub

После внесения изменений в код:

```powershell
# Проверить изменения
git status

# Добавить изменённые файлы
git add .

# Создать коммит
git commit -m "Описание изменений"

# Отправить на GitHub
git push
```

---

## 🌿 Работа с ветками (для Pull Request)

### Создание учебной ветки
```powershell
# Создать и переключиться на ветку
git checkout -b feature/student-implementation

# Внести изменения и закоммитить
git add .
git commit -m "Реализация функционала авторизации"

# Отправить ветку на GitHub
git push -u origin feature/student-implementation
```

### Создание Pull Request
1. Перейдите на https://github.com/ВАШ_НИК/my-website
2. Нажмите **"Compare & pull request"**
3. Заполните:
   - **Заголовок:** `[Фамилия Имя] Выполнение проектной работы`
   - **Описание:** Что реализовано, что тестировали
4. Нажмите **"Create pull request"**

---

## ⚠️ Важные замечания

### ❌ Не загружайте чувствительные данные!

Файл `.gitignore` уже настроен, но проверьте, что **НЕ** загружено:
- `backend/.env` — содержит секреты (пароли, ключи)
- `node_modules/` — зависимости (занимают много места)
- `*.log` — логи

### ✅ Что должно быть в репозитории:
- Исходный код (`.js`, `.css`, `.html`)
- Конфигурационные файлы (`package.json`, `.env.example`)
- Документация (`README.md`, `INSTALL.md`)
- SQL схема (`database/schema.sql`)

---

## 🔗 Полезные ссылки

| Ресурс | Ссылка |
|--------|--------|
| GitHub Desktop (GUI для Windows) | https://desktop.github.com/ |
| Документация GitHub | https://docs.github.com/ |
| GitHub Student Pack (бесплатные инструменты) | https://education.github.com/pack |

---

## 📊 Чек-лист успешной загрузки

- [ ] Репозиторий создан на GitHub
- [ ] Git инициализирован локально (`git init`)
- [ ] Файлы добавлены в коммит (`git add .`)
- [ ] Коммит создан (`git commit -m "..."`)
- [ ] Удалённый репозиторий привязан (`git remote add origin ...`)
- [ ] Код отправлен на GitHub (`git push -u origin master`)
- [ ] Файлы видны на GitHub
- [ ] `README.md` отображается корректно
- [ ] Нет чувствительных данных в репозитории

---

## 🎉 Готово!

Теперь ваш проект доступен по ссылке:
```
https://github.com/ВАШ_НИК/my-website
```

Эту ссылку можно отправлять преподавателю! 🚀
