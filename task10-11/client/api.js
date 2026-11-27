const API_URL = 'http://localhost:3001';

async function request(endpoint, options = {}) {
    try {
        const response = await fetch(`${API_URL}${endpoint}`, {
            headers: { 'Content-Type': 'application/json' },
            ...options,
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || `Ошибка ${response.status}`);
        }

        return data;
    } catch (err) {
        console.error(`API Error (${endpoint}):`, err);
        throw err;
    }
}

export const getCategories = () => request('/categories');
export const createCategory = (name, type) =>
    request('/categories', {
        method: 'POST',
        body: JSON.stringify({ name, type }),
    });

export const getTransactions = (filters = {}) => {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
        if (value) params.append(key, value);
    });
    const query = params.toString();
    return request(`/transactions${query ? '?' + query : ''}`);
};

export const createTransaction = (data) =>
    request('/transactions', {
        method: 'POST',
        body: JSON.stringify(data),
    });

export const updateTransaction = (id, data) =>
    request(`/transactions/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data),
    });

export const deleteTransaction = (id) =>
    request(`/transactions/${id}`, { method: 'DELETE' });