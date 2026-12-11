'use client';

import { Suspense, useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';

function TransactionDetail() {
    const { id } = useParams();
    const [transaction, setTransaction] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!id) return;
        fetch(`/api/transactions/${id}`)
            .then(res => res.json())
            .then(setTransaction)
            .catch(console.error)
            .finally(() => setLoading(false));
    }, [id]);

    if (loading) return <p>Загрузка...</p>;
    if (!transaction) return <p>Не найдено</p>;

    return (
        <div style={{ marginTop: '20px', padding: '20px', border: '1px solid #ddd', borderRadius: '8px' }}>
            <p><strong>Сумма:</strong> {transaction.amount} ₽</p>
            <p><strong>Категория:</strong> {transaction.category_name}</p>
            <p><strong>Тип:</strong> {transaction.category_type === 'income' ? 'Доход' : 'Расход'}</p>
            <p><strong>Дата:</strong> {transaction.date}</p>
            <p><strong>Комментарий:</strong> {transaction.comment || '—'}</p>
        </div>
    );
}

export default function TransactionDetailPage() {
    return (
        <div style={{ padding: '20px', fontFamily: 'sans-serif', maxWidth: '500px', margin: '0 auto' }}>
            <Link href="/" style={{ color: '#A78BFA' }}>← Назад</Link>
            <h1>Детали операции</h1>
            <Suspense fallback={<p>Загрузка деталей...</p>}>
                <TransactionDetail />
            </Suspense>
        </div>
    );
}