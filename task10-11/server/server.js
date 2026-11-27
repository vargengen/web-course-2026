const express = require('express');
const cors = require('cors');
const categoriesRouter = require('./routes/categories');
const transactionsRouter = require('./routes/transactions');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

app.use('/categories', categoriesRouter);
app.use('/transactions', transactionsRouter);

app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Внутренняя ошибка сервера' });
});

app.listen(PORT, () => {
    console.log(`Сервер запущен: http://localhost:${PORT}`);
});