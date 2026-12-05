import { NextResponse } from 'next/server';
import db from '@/lib/db';

export async function PUT(request, { params }) {
    try {
        const { id } = await params;
        const { amount, category_id, date, comment } = await request.json();

        const existing = db.prepare('SELECT id FROM transactions WHERE id = ?').get(id);
        if (!existing) {
            return NextResponse.json({ error: 'Операция не найдена' }, { status: 404 });
        }

        db.prepare(
            `UPDATE transactions
             SET amount = COALESCE(?, amount),
                 category_id = COALESCE(?, category_id),
                 date = COALESCE(?, date),
                 comment = COALESCE(?, comment)
             WHERE id = ?`
        ).run(amount, category_id, date, comment, id);

        const updated = db.prepare(
            `SELECT t.*, c.name as category_name, c.type as category_type
             FROM transactions t JOIN categories c ON t.category_id = c.id
             WHERE t.id = ?`
        ).get(id);

        return NextResponse.json(updated);
    } catch (err) {
        return NextResponse.json({ error: err.message }, { status: 500 });
    }
}

export async function DELETE(request, { params }) {
    try {
        const { id } = await params;

        const existing = db.prepare('SELECT id FROM transactions WHERE id = ?').get(id);
        if (!existing) {
            return NextResponse.json({ error: 'Операция не найдена' }, { status: 404 });
        }

        db.prepare('DELETE FROM transactions WHERE id = ?').run(id);
        return NextResponse.json({ success: true });
    } catch (err) {
        return NextResponse.json({ error: err.message }, { status: 500 });
    }
}

export async function GET(request, { params }) {
    try {
        const { id } = await params;
        const transaction = db.prepare(
            `SELECT t.*, c.name as category_name, c.type as category_type
             FROM transactions t JOIN categories c ON t.category_id = c.id
             WHERE t.id = ?`
        ).get(id);

        if (!transaction) {
            return NextResponse.json({ error: 'Операция не найдена' }, { status: 404 });
        }

        return NextResponse.json(transaction);
    } catch (err) {
        return NextResponse.json({ error: err.message }, { status: 500 });
    }
}