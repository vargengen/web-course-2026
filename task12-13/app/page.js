'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Summary from '@/components/Summary';
import Filters from '@/components/Filters';
import TransactionList from '@/components/TransactionList';

export default function HomePage() {
    const [transactions, setTransactions] = useState([]);
    const [categories, setCategories] = useState([]);
    const [filters, setFilters] = useState({ category_id: '', type: '', from: '', to: '' });
    const [loading, setLoading] = useState(true);

    // Загрузка категорий (один раз)
    useEffect(() => {
        fetch('/api/categories')
            .then(res => res.json())
            .then(setCategories)
            .catch(console.error);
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

    return (
        <div className="app">
            <header>
                <h1>Zen-Money</h1>
                <Link href="/add" className="btn-add">+ Добавить операцию</Link>
            </header>

            <Summary transactions={transactions} />
            <Filters filters={filters} onChange={setFilters} categories={categories} />

            {loading ? <p>Загрузка...</p> : <TransactionList transactions={transactions} />}
        </div>
    );
}