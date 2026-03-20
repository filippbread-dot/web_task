const http = require('http');

const BASE_URL = 'http://localhost:3001/api';

// Тестовые данные
const testUser = {
    username: 'testuser',
    email: `test${Date.now()}@example.com`,
    password: '123456'
};

let authToken = '';
let itemId = null;

// Helper для HTTP запросов
function request(method, path, data = null, token = null) {
    return new Promise((resolve, reject) => {
        const url = new URL(path, BASE_URL);
        const options = {
            hostname: url.hostname,
            port: url.port,
            path: url.pathname + url.search,
            method: method,
            headers: {
                'Content-Type': 'application/json'
            }
        };

        if (token) {
            options.headers['Authorization'] = `Bearer ${token}`;
        }

        const req = http.request(options, (res) => {
            let body = '';
            res.on('data', chunk => body += chunk);
            res.on('end', () => {
                try {
                    resolve({ status: res.statusCode, data: JSON.parse(body) });
                } catch (e) {
                    resolve({ status: res.statusCode, data: body });
                }
            });
        });

        req.on('error', reject);
        
        if (data) {
            req.write(JSON.stringify(data));
        }
        req.end();
    });
}

// Запуск тестов
async function runTests() {
    console.log('\n========================================');
    console.log('🧪 ЗАПУСК ТЕСТОВ API');
    console.log('========================================\n');

    let passed = 0;
    let failed = 0;

    try {
        // Тест 1: Регистрация
        console.log('📝 Тест 1: Регистрация пользователя...');
        const registerRes = await request('POST', '/auth/register', testUser);
        if (registerRes.status === 201 && registerRes.data.token) {
            console.log('✅ РЕГИСТРАЦИЯ: УСПЕШНО');
            authToken = registerRes.data.token;
            passed++;
        } else {
            console.log('❌ РЕГИСТРАЦИЯ: ОШИБКА', registerRes.data);
            failed++;
        }

        // Тест 2: Вход
        console.log('\n📝 Тест 2: Вход в систему...');
        const loginRes = await request('POST', '/auth/login', {
            email: testUser.email,
            password: testUser.password
        });
        if (loginRes.status === 200 && loginRes.data.token) {
            console.log('✅ ВХОД: УСПЕШНО');
            authToken = loginRes.data.token;
            passed++;
        } else {
            console.log('❌ ВХОД: ОШИБКА', loginRes.data);
            failed++;
        }

        // Тест 3: Получение профиля
        console.log('\n📝 Тест 3: Получение профиля...');
        const profileRes = await request('GET', '/auth/profile', null, authToken);
        if (profileRes.status === 200 && profileRes.data.user) {
            console.log('✅ ПРОФИЛЬ: УСПЕШНО');
            passed++;
        } else {
            console.log('❌ ПРОФИЛЬ: ОШИБКА', profileRes.data);
            failed++;
        }

        // Тест 4: Создание записи
        console.log('\n📝 Тест 4: Создание записи...');
        const createItemRes = await request('POST', '/items', {
            title: 'Тестовая запись',
            content: 'Содержимое тестовой записи',
            tags: ['тест', 'nodejs']
        }, authToken);
        if (createItemRes.status === 201 && createItemRes.data.item) {
            console.log('✅ СОЗДАНИЕ ЗАПИСИ: УСПЕШНО');
            itemId = createItemRes.data.item.id;
            passed++;
        } else {
            console.log('❌ СОЗДАНИЕ ЗАПИСИ: ОШИБКА', createItemRes.data);
            failed++;
        }

        // Тест 5: Получение списка записей
        console.log('\n📝 Тест 5: Получение списка записей...');
        const getItemsRes = await request('GET', '/items?page=1&limit=10');
        if (getItemsRes.status === 200 && getItemsRes.data.items) {
            console.log('✅ СПИСОК ЗАПИСЕЙ: УСПЕШНО');
            passed++;
        } else {
            console.log('❌ СПИСОК ЗАПИСЕЙ: ОШИБКА', getItemsRes.data);
            failed++;
        }

        // Тест 6: Получение одной записи
        console.log('\n📝 Тест 6: Получение одной записи...');
        const getItemRes = await request('GET', `/items/${itemId}`);
        if (getItemRes.status === 200 && getItemRes.data.item) {
            console.log('✅ ЗАПИСЬ ПО ID: УСПЕШНО');
            passed++;
        } else {
            console.log('❌ ЗАПИСЬ ПО ID: ОШИБКА', getItemRes.data);
            failed++;
        }

        // Тест 7: Добавление лайка
        console.log('\n📝 Тест 7: Добавление лайка...');
        const likeRes = await request('POST', `/likes/item/${itemId}`, null, authToken);
        if (likeRes.status === 200) {
            console.log('✅ ЛАЙК: УСПЕШНО');
            passed++;
        } else {
            console.log('❌ ЛАЙК: ОШИБКА', likeRes.data);
            failed++;
        }

        // Тест 8: Создание комментария
        console.log('\n📝 Тест 8: Создание комментария...');
        const commentRes = await request('POST', `/comments/item/${itemId}`, {
            content: 'Тестовый комментарий'
        }, authToken);
        if (commentRes.status === 201 && commentRes.data.comment) {
            console.log('✅ КОММЕНТАРИЙ: УСПЕШНО');
            passed++;
        } else {
            console.log('❌ КОММЕНТАРИЙ: ОШИБКА', commentRes.data);
            failed++;
        }

        // Тест 9: Обновление записи
        console.log('\n📝 Тест 9: Обновление записи...');
        const updateItemRes = await request('PUT', `/items/${itemId}`, {
            title: 'Обновлённая запись',
            content: 'Обновлённое содержимое'
        }, authToken);
        if (updateItemRes.status === 200) {
            console.log('✅ ОБНОВЛЕНИЕ ЗАПИСИ: УСПЕШНО');
            passed++;
        } else {
            console.log('❌ ОБНОВЛЕНИЕ ЗАПИСИ: ОШИБКА', updateItemRes.data);
            failed++;
        }

        // Тест 10: Удаление лайка
        console.log('\n📝 Тест 10: Удаление лайка...');
        const unlikeRes = await request('DELETE', `/likes/item/${itemId}`, null, authToken);
        if (unlikeRes.status === 200) {
            console.log('✅ УДАЛЕНИЕ ЛАЙКА: УСПЕШНО');
            passed++;
        } else {
            console.log('❌ УДАЛЕНИЕ ЛАЙКА: ОШИБКА', unlikeRes.data);
            failed++;
        }

        // Тест 11: Удаление записи
        console.log('\n📝 Тест 11: Удаление записи...');
        const deleteItemRes = await request('DELETE', `/items/${itemId}`, null, authToken);
        if (deleteItemRes.status === 200) {
            console.log('✅ УДАЛЕНИЕ ЗАПИСИ: УСПЕШНО');
            passed++;
        } else {
            console.log('❌ УДАЛЕНИЕ ЗАПИСИ: ОШИБКА', deleteItemRes.data);
            failed++;
        }

        // Тест 12: Выход
        console.log('\n📝 Тест 12: Выход из системы...');
        const logoutRes = await request('POST', '/auth/logout');
        if (logoutRes.status === 200) {
            console.log('✅ ВЫХОД: УСПЕШНО');
            passed++;
        } else {
            console.log('❌ ВЫХОД: ОШИБКА', logoutRes.data);
            failed++;
        }

    } catch (error) {
        console.error('\n❌ ОШИБКА ПРИ ВЫПОЛНЕНИИ ТЕСТОВ:', error.message);
        console.log('Убедитесь, что сервер запущен (npm run dev)');
    }

    // Итоги
    console.log('\n========================================');
    console.log('📊 ИТОГИ ТЕСТОВ');
    console.log('========================================');
    console.log(`✅ Пройдено: ${passed}`);
    console.log(`❌ Провалено: ${failed}`);
    console.log(`📈 Всего: ${passed + failed}`);
    console.log('========================================\n');

    process.exit(failed > 0 ? 1 : 0);
}

// Проверка доступности сервера перед тестами
async function checkServer() {
    try {
        const res = await request('GET', '');
        if (res.status === 200) {
            console.log('[TEST] Сервер доступен');
            runTests();
        } else {
            throw new Error('Сервер не отвечает');
        }
    } catch (error) {
        console.error('[TEST] Сервер недоступен! Запустите: npm run dev');
        process.exit(1);
    }
}

checkServer();
