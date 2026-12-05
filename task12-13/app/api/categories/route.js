import { NextResponse } from 'next/server';
import db from '@/lib/db';

export async function GET() {
    try {
        const categories = db.prepare('SELECT * FROM categories').all();
        return NextResponse.json(categories);
    } catch (err) {
        return NextResponse.json({ error: err.message }, { status: 500 });
    }
}

export async function POST(request) {
    try {
        const { name, type } = await request.json();

        if (!name || !name.trim()) {
            return NextResponse.json({ error: 'Название обязательно' }, { status: 400 });
        }
        if (!['income', 'expense'].includes(type)) {
            return NextResponse.json({ error: 'Тип должен быть income или expense' }, { status: 400 });
        }

        const result = db.prepare('INSERT INTO categories (name, type) VALUES (?, ?)').run(name.trim(), type);
        const newCategory = db.prepare('SELECT * FROM categories WHERE id = ?').get(result.lastInsertRowid);

        return NextResponse.json(newCategory, { status: 201 });
    } catch (err) {
        return NextResponse.json({ error: err.message }, { status: 500 });
    }
}