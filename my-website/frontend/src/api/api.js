const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api';

// Получение токена из localStorage
const getToken = () => localStorage.getItem('token');

// Основной запрос
async function request(endpoint, options = {}) {
    const url = `${API_URL}${endpoint}`;
    const token = getToken();

    const config = {
        ...options,
        headers: {
            'Content-Type': 'application/json',
            ...(token && { Authorization: `Bearer ${token}` }),
            ...options.headers,
        },
    };

    try {
        const response = await fetch(url, config);
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || 'Ошибка запроса');
        }

        return data;
    } catch (error) {
        console.error('[API Error]', error.message);
        throw error;
    }
}

// Auth API
export const authAPI = {
    register: (userData) => request('/auth/register', {
        method: 'POST',
        body: JSON.stringify(userData),
    }),
    login: (credentials) => request('/auth/login', {
        method: 'POST',
        body: JSON.stringify(credentials),
    }),
    logout: () => request('/auth/logout', { method: 'POST' }),
    getProfile: () => request('/auth/profile'),
    updateProfile: (data) => request('/auth/profile', {
        method: 'PUT',
        body: JSON.stringify(data),
    }),
};

// Items API
export const itemsAPI = {
    getAll: (params = {}) => {
        const queryString = new URLSearchParams(params).toString();
        return request(`/items${queryString ? '?' + queryString : ''}`);
    },
    getById: (id) => request(`/items/${id}`),
    create: (data) => request('/items', {
        method: 'POST',
        body: JSON.stringify(data),
    }),
    update: (id, data) => request(`/items/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data),
    }),
    delete: (id) => request(`/items/${id}`, { method: 'DELETE' }),
};

// Comments API
export const commentsAPI = {
    getByItemId: (itemId) => request(`/comments/item/${itemId}`),
    create: (itemId, data) => request(`/comments/item/${itemId}`, {
        method: 'POST',
        body: JSON.stringify(data),
    }),
    update: (id, data) => request(`/comments/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data),
    }),
    delete: (id) => request(`/comments/${id}`, { method: 'DELETE' }),
};

// Likes API
export const likesAPI = {
    add: (itemId) => request(`/likes/item/${itemId}`, { method: 'POST' }),
    remove: (itemId) => request(`/likes/item/${itemId}`, { method: 'DELETE' }),
};

// Сохранение токена
export const setAuthToken = (token) => {
    if (token) {
        localStorage.setItem('token', token);
    } else {
        localStorage.removeItem('token');
    }
};

// Проверка авторизации
export const isAuthenticated = () => !!getToken();

export default {
    auth: authAPI,
    items: itemsAPI,
    comments: commentsAPI,
    likes: likesAPI,
    setAuthToken,
    isAuthenticated,
};
