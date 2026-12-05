import Link from 'next/link';

export default function TransactionList({ transactions }) {
    if (transactions.length === 0) return <p className="empty">Операций нет</p>;

    return (
        <div className="list">
            {transactions.map(t => (
                <Link href={`/transaction/${t.id}`} key={t.id} className={`card ${t.category_type}`}>
                    <span>{t.category_name}</span>
                    <span>{t.date}</span>
                    <strong>{t.category_type === 'income' ? '+' : '-'}{t.amount} ₽</strong>
                </Link>
            ))}
        </div>
    );
}