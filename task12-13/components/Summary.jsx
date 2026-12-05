export default function Summary({ transactions }) {
    const income = transactions.filter(t => t.category_type === 'income').reduce((s, t) => s + t.amount, 0);
    const expense = transactions.filter(t => t.category_type === 'expense').reduce((s, t) => s + t.amount, 0);

    return (
        <div className="summary">
            <div className="summary-card income">
                <span>Доходы</span>
                <strong>{income.toFixed(2)} ₽</strong>
            </div>
            <div className="summary-card expense">
                <span>Расходы</span>
                <strong>{expense.toFixed(2)} $</strong>
            </div>
            <div className="summary-card balance">
                <span>Баланс</span>
                <strong>{(income - expense).toFixed(2)} ₽</strong>
            </div>
        </div>
    );
}