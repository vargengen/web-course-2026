import * as api from './api.js';
import * as ui from './ui.js';

let categories = [];
let transactions = [];
let editingId = null;

async function init() {
    await loadCategories();
    await loadTransactions();
    setupEventListeners();
}

async function loadCategories() {
    try {
        categories = await api.getCategories();
        const formSelect = document.getElementById('category');
        const filterSelect = document.getElementById('filter-category');
        ui.renderCategories(categories, formSelect);
        ui.renderCategories(categories, filterSelect);
    } catch (err) {
        ui.showMessage('Ошибка загрузки категорий');
    }
}

async function loadTransactions(filters = {}) {
    try {
        transactions = await api.getTransactions(filters);
        ui.renderTransactions(transactions);
        ui.renderSummary(transactions);
    } catch (err) {
        ui.showMessage('Ошибка загрузки операций');
    }
}

function getFilters() {
    return {
        category_id: document.getElementById('filter-category').value,
        type: document.getElementById('filter-type').value,
        from: document.getElementById('filter-from').value,
        to: document.getElementById('filter-to').value,
    };
}

function setupEventListeners() {
    const form = document.getElementById('transaction-form');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const data = {
            amount: parseFloat(document.getElementById('amount').value),
            category_id: parseInt(document.getElementById('category').value),
            date: document.getElementById('date').value,
            comment: document.getElementById('comment').value,
        };

        if (!data.amount || data.amount <= 0) {
            ui.showMessage('Сумма должна быть больше 0');
            return;
        }
        if (!data.category_id) {
            ui.showMessage('Выберите категорию');
            return;
        }
        if (!data.date) {
            ui.showMessage('Укажите дату');
            return;
        }

        try {
            if (editingId) {
                await api.updateTransaction(editingId, data);
                editingId = null;
                form.querySelector('button[type="submit"]').textContent = 'Добавить';
            } else {
                await api.createTransaction(data);
            }
            form.reset();
            await loadTransactions(getFilters());
        } catch (err) {
            ui.showMessage(err.message);
        }
    });

    ['filter-category', 'filter-type', 'filter-from', 'filter-to'].forEach(id => {
        document.getElementById(id).addEventListener('change', () => {
            loadTransactions(getFilters());
        });
    });

    document.getElementById('reset-filters').addEventListener('click', () => {
        document.getElementById('filter-category').value = '';
        document.getElementById('filter-type').value = '';
        document.getElementById('filter-from').value = '';
        document.getElementById('filter-to').value = '';
        loadTransactions();
    });

    document.getElementById('transactions-list').addEventListener('click', async (e) => {
        if (e.target.classList.contains('btn-delete')) {
            const id = e.target.dataset.id;
            if (!confirm('Удалить операцию?')) return;
            try {
                await api.deleteTransaction(id);
                await loadTransactions(getFilters());
            } catch (err) {
                ui.showMessage(err.message);
            }
        }

        if (e.target.classList.contains('btn-edit')) {
            const id = parseInt(e.target.dataset.id);
            const t = transactions.find(t => t.id === id);
            if (!t) return;

            editingId = id;
            document.getElementById('amount').value = t.amount;
            document.getElementById('category').value = t.category_id;
            document.getElementById('date').value = t.date;
            document.getElementById('comment').value = t.comment || '';
            form.querySelector('button[type="submit"]').textContent = 'Сохранить';
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    });

    document.getElementById('add-category-btn').addEventListener('click', async () => {
        const name = prompt('Название категории:');
        if (!name) return;
        const type = prompt('Тип (income / expense):');
        if (!type || !['income', 'expense'].includes(type)) {
            ui.showMessage('Тип должен быть income или expense');
            return;
        }
        try {
            await api.createCategory(name, type);
            await loadCategories();
        } catch (err) {
            ui.showMessage(err.message);
        }
    });
}

init();