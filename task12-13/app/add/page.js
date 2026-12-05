'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function AddPage() {
    const router = useRouter();
    const [categories, setCategories] = useState([]);
    const [form, setForm] = useState({ amount: '', category_id: '', date: '', comment: '' });
    const [error, setError] = useState('');

    useEffect(() => {
        fetch('/api/categories').then(r => r.json()).then(setCategories);
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (!form.amount || parseFloat(form.amount) <= 0) {
            setError('Сумма должна быть больше 0');
            return;
        }

        const res = await fetch('/api/transactions', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                amount: parseFloat(form.amount),
                category_id: parseInt(form.category_id),
                date: form.date,
                comment: form.comment,
            }),
        });

        if (res.ok) {
            router.push('/'); 
        } else {
            const data = await res.json();
            setError(data.error);
        }
    };

    return (
        <div className="app">
            <Link href="/" className="back-link">← Назад</Link>
            <h1>Добавить операцию</h1>

            <form onSubmit={handleSubmit} className="form">
                <input
                    type="number"
                    placeholder="Сумма"
                    value={form.amount}
                    onChange={(e) => setForm({ ...form, amount: e.target.value })}
                    required
                />
                <select
                    value={form.category_id}
                    onChange={(e) => setForm({ ...form, category_id: e.target.value })}
                    required
                >
                    <option value="">Выберите категорию</option>
                    {categories.map(c => (
                        <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                </select>
                <input
                    type="date"
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    required
                />
                <input
                    type="text"
                    placeholder="Комментарий"
                    value={form.comment}
                    onChange={(e) => setForm({ ...form, comment: e.target.value })}
                />
                <button type="submit">Добавить</button>
            </form>

            {error && <p className="error">{error}</p>}
        </div>
    );
}