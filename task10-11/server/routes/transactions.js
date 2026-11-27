const express = require('express');
const router = express.Router();
const db = require('../db');

router.get('/', (req, res) => {
    try {
        const { category_id, type, from, to } = req.query;

        let sql = `
            SELECT t.*, c.name as category_name, c.type as category_type
            FROM transactions t
            JOIN categories c ON t.category_id = c.id
            WHERE 1=1
        `;
        const params = [];

        if (category_id) {
            sql += ' AND t.category_id = ?';
            params.push(category_id);
        }
        if (type) {
            sql += ' AND c.type = ?';
            params.push(type);
        }
        if (from) {
            sql += ' AND t.date >= ?';
            params.push(from);
        }
        if (to) {
            sql += ' AND t.date <= ?';
            params.push(to);
        }

        sql += ' ORDER BY t.date DESC, t.id DESC';

        const transactions = db.prepare(sql).all(...params);
        res.json(transactions);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.post('/', (req, res) => {
    try {
        const { amount, category_id, date, comment } = req.body;

        if (typeof amount !== 'number' || amount <= 0) {
            return res.status(400).json({ error: 'Сумма должна быть положительным числом' });
        }
        if (!category_id) {
            return res.status(400).json({ error: 'Категория обязательна' });
        }
        if (!date) {
            return res.status(400).json({ error: 'Дата обязательна' });
        }

        const category = db.prepare('SELECT id FROM categories WHERE id = ?').get(category_id);
        if (!category) {
            return res.status(400).json({ error: 'Категория не найдена' });
        }

        const result = db.prepare(
            'INSERT INTO transactions (amount, category_id, date, comment) VALUES (?, ?, ?, ?)'
        ).run(amount, category_id, date, comment || '');

        const newTransaction = db.prepare(
            `SELECT t.*, c.name as category_name, c.type as category_type
             FROM transactions t
             JOIN categories c ON t.category_id = c.id
             WHERE t.id = ?`
        ).get(result.lastInsertRowid);

        res.status(201).json(newTransaction);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.put('/:id', (req, res) => {
    try {
        const { id } = req.params;
        const { amount, category_id, date, comment } = req.body;

        const existing = db.prepare('SELECT id FROM transactions WHERE id = ?').get(id);
        if (!existing) {
            return res.status(404).json({ error: 'Операция не найдена' });
        }

        if (amount !== undefined && (typeof amount !== 'number' || amount <= 0)) {
            return res.status(400).json({ error: 'Сумма должна быть положительным числом' });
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
             FROM transactions t
             JOIN categories c ON t.category_id = c.id
             WHERE t.id = ?`
        ).get(id);

        res.json(updated);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.delete('/:id', (req, res) => {
    try {
        const { id } = req.params;
        const existing = db.prepare('SELECT id FROM transactions WHERE id = ?').get(id);

        if (!existing) {
            return res.status(404).json({ error: 'Операция не найдена' });
        }

        db.prepare('DELETE FROM transactions WHERE id = ?').run(id);
        res.json({ success: true, message: 'Операция удалена' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;