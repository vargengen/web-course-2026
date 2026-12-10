'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function HomePage() {
    const [transactions, setTransactions] = useState([]);
    const [categories, setCategories] = useState([]);
    const [filters, setFilters] = useState({ category_id: '', type: '', from: '', to: '' });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('/api/categories').then(res => res.json()).then(setCategories).catch(console.error);
    }, []);

    useEffect(() => {
        setLoading(true);
        const params = new URLSearchParams();
        Object.entries(filters).forEach(([k, v]) => { if (v) params.append(k, v); });

        fetch(`/api/transactions?${params}`)
            .then(res => res.json())
            .then(setTransactions)
            .catch(console.error)
            .finally(() => setLoading(false));
    }, [filters]);

    const income = transactions.filter(t => t.category_type === 'income').reduce((s, t) => s + t.amount, 0);
    const expense = transactions.filter(t => t.category_type === 'expense').reduce((s, t) => s + t.amount, 0);

    return (
        <div style={{ padding: '20px', fontFamily: 'sans-serif', maxWidth: '800px', margin: '0 auto' }}>
            <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h1>🌸 Zen-Money</h1>
                <Link href="/add" style={{ background: '#A78BFA', color: 'white', padding: '10px 20px', borderRadius: '8px', textDecoration: 'none' }}>
                    + Добавить операцию
                </Link>
            </header>

            <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
                <div style={{ flex: 1, padding: '15px', background: '#f0fdf4', borderRadius: '8px' }}>
                    <div>Доходы</div>
                    <strong>{income.toFixed(2)} ₽</strong>
                </div>
                <div style={{ flex: 1, padding: '15px', background: '#fef2f2', borderRadius: '8px' }}>
                    <div>Расходы</div>
                    <strong>{expense.toFixed(2)} ₽</strong>
                </div>
                <div style={{ flex: 1, padding: '15px', background: '#faf5ff', borderRadius: '8px' }}>
                    <div>Баланс</div>
                    <strong>{(income - expense).toFixed(2)} ₽</strong>
                </div>
            </div>

            <div style={{ marginBottom: '20px', display: 'flex', gap: '10px' }}>
                <select onChange={(e) => setFilters({...filters, category_id: e.target.value})} style={{ padding: '10px' }}>
                    <option value="">Все категории</option>
                    {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
                <select onChange={(e) => setFilters({...filters, type: e.target.value})} style={{ padding: '10px' }}>
                    <option value="">Все типы</option>
                    <option value="income">Доходы</option>
                    <option value="expense">Расходы</option>
                </select>
            </div>

            {loading ? <p>Загрузка...</p> : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {transactions.length === 0 ? <p>Операций нет</p> : transactions.map(t => (
                        <Link href={`/transaction/${t.id}`} key={t.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '15px', border: '1px solid #ddd', borderRadius: '8px', textDecoration: 'none', color: 'inherit' }}>
                            <span>{t.category_name} ({t.date})</span>
                            <strong style={{ color: t.category_type === 'income' ? 'green' : 'red' }}>
                                {t.category_type === 'income' ? '+' : '-'}{t.amount} ₽
                            </strong>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
}