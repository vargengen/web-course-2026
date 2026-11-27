export function renderSummary(transactions) {
    const income = transactions
        .filter(t => t.category_type === 'income')
        .reduce((sum, t) => sum + t.amount, 0);
    const expense = transactions
        .filter(t => t.category_type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0);
    const balance = income - expense;

    document.getElementById('total-income').textContent = `${income.toFixed(2)} $`;
    document.getElementById('total-expense').textContent = `${expense.toFixed(2)} $`;
    document.getElementById('total-balance').textContent = `${balance.toFixed(2)} $`;
}

export function renderTransactions(transactions) {
    const container = document.getElementById('transactions-list');

    if (transactions.length === 0) {
        container.innerHTML = '<p class="empty">Операций не найдено</p>';
        return;
    }

    container.innerHTML = transactions.map(t => `
        <div class="transaction-card ${t.category_type}" data-id="${t.id}">
            <div class="transaction-info">
                <span class="transaction-category">${t.category_name}</span>
                <span class="transaction-date">${t.date}</span>
                ${t.comment ? `<span class="transaction-comment">${t.comment}</span>` : ''}
            </div>
            <span class="transaction-amount">${t.category_type === 'income' ? '+' : '-'}${t.amount} $</span>
            <div class="transaction-actions">
                <button class="btn-edit" data-id="${t.id}">✏️</button>
                <button class="btn-delete" data-id="${t.id}">✕</button>
            </div>
        </div>
    `).join('');
}

export function renderCategories(categories, selectElement) {
    const options = categories.map(c => `<option value="${c.id}">${c.name}</option>`).join('');
    selectElement.innerHTML = `<option value="">Выберите...</option>` + options;
}

export function showMessage(text, type = 'error') {
    const msg = document.getElementById('message');
    msg.textContent = text;
    msg.className = `message ${type}`;
    setTimeout(() => msg.classList.add('hidden'), 3000);
}