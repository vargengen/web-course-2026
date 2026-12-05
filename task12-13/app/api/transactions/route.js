import { NextResponse } from 'next/server';
import db from '@/lib/db';

export async function GET(request) {
    try {
        const { searchParams } = new URL(request.url);
        const category_id = searchParams.get('category_id');
        const type = searchParams.get('type');
        const from = searchParams.get('from');
        const to = searchParams.get('to');

        let sql = `
            SELECT t.*, c.name as category_name, c.type as category_type
            FROM transactions t
            JOIN categories c ON t.category_id = c.id
            WHERE 1=1
        `;
        const params = [];

        if (category_id) { sql += ' AND t.category_id = ?'; params.push(category_id); }
        if (type) { sql += ' AND c.type = ?'; params.push(type); }
        if (from) { sql += ' AND t.date >= ?'; params.push(from); }
        if (to) { sql += ' AND t.date <= ?'; params.push(to); }

        sql += ' ORDER BY t.date DESC, t.id DESC';

        const transactions = db.prepare(sql).all(...params);
        return NextResponse.json(transactions);
    } catch (err) {
        return NextResponse.json({ error: err.message }, { status: 500 });
    }
}

export async function POST(request) {
    try {
        const { amount, category_id, date, comment } = await request.json();

        if (typeof amount !== 'number' || amount <= 0) {
            return NextResponse.json({ error: 'Сумма должна быть положительной' }, { status: 400 });
        }
        if (!category_id) {
            return NextResponse.json({ error: 'Категория обязательна' }, { status: 400 });
        }

        const category = db.prepare('SELECT id FROM categories WHERE id = ?').get(category_id);
        if (!category) {
            return NextResponse.json({ error: 'Категория не найдена' }, { status: 400 });
        }

        const result = db.prepare(
            'INSERT INTO transactions (amount, category_id, date, comment) VALUES (?, ?, ?, ?)'
        ).run(amount, category_id, date, comment || '');

        const newTransaction = db.prepare(
            `SELECT t.*, c.name as category_name, c.type as category_type
             FROM transactions t JOIN categories c ON t.category_id = c.id
             WHERE t.id = ?`
        ).get(result.lastInsertRowid);

        return NextResponse.json(newTransaction, { status: 201 });
    } catch (err) {
        return NextResponse.json({ error: err.message }, { status: 500 });
    }
}