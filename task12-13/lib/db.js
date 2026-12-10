import Database from 'better-sqlite3';
import path from 'path';

let db = global.db;

if (!db) {

    const isVercel = process.env.VERCEL === '1';

    const dbPath = isVercel 
        ? '/tmp/database.sqlite' 
        : path.join(process.cwd(), 'database.sqlite');

    db = new Database(dbPath);

    db.exec(`
        CREATE TABLE IF NOT EXISTS categories (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            type TEXT NOT NULL CHECK(type IN ('income', 'expense'))
        );

        CREATE TABLE IF NOT EXISTS transactions (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            amount REAL NOT NULL,
            category_id INTEGER NOT NULL,
            date TEXT NOT NULL,
            comment TEXT,
            FOREIGN KEY (category_id) REFERENCES categories(id)
        );
    `);

    const count = db.prepare('SELECT COUNT(*) as count FROM categories').get();
    if (count.count === 0) {
        const insert = db.prepare('INSERT INTO categories (name, type) VALUES (?, ?)');
        insert.run('Еда', 'expense');
        insert.run('Зарплата', 'income');
        insert.run('Транспорт', 'expense');
        insert.run('Развлечения', 'expense');
        console.log('✅ Стартовые категории добавлены');
    }

    
    global.db = db;
}

export default db;