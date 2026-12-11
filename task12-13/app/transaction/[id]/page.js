export const dynamic = 'force-dynamic';

'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';

export default function TransactionDetailPage() {
    const { id } = useParams();
    const [transaction, setTransaction] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch(`/api/transactions/${id}`)
            .then(res => res.json())
            .then(setTransaction)
            .catch(console.error)
            .finally(() => setLoading(false));
    }, [id]);

    if (loading) return <p>Загрузка...</p>;
    if (!transaction) return <p>Операция не найдена</p>;

    return (
        <div className="app">
            <Link href="/">← Назад</Link>
            <h1>Детали операции</h1>
            <div className="detail-card">
                <p><strong>Сумма:</strong> {transaction.amount} ₽</p>
                <p><strong>Категория:</strong> {transaction.category_name}</p>
                <p><strong>Тип:</strong> {transaction.category_type === 'income' ? 'Доход' : 'Расход'}</p>
                <p><strong>Дата:</strong> {transaction.date}</p>
                <p><strong>Комментарий:</strong> {transaction.comment || '—'}</p>
            </div>
        </div>
    );
}