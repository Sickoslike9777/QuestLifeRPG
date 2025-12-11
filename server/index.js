const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

// Создаем приложение
const app = express();
const PORT = 5000;

// Настройки (разрешаем сайту общаться с сервером)
app.use(cors());
app.use(express.json());

// --- БАЗА ДАННЫХ (Пока просто заглушка, подключим позже) ---
// mongoose.connect('ТВОЯ_ССЫЛКА_НА_MONGODB')...

// --- ПРОСТОЙ ТЕСТ ---
// Если зайти на адрес сервера, он ответит:
app.get('/', (req, res) => {
    res.json({ message: '⚔️ Сервер QuestLife работает! Я готов принимать данные.' });
});

// --- СИМУЛЯЦИЯ АТАКИ БОССА (Для примера) ---
app.post('/api/attack', (req, res) => {
    // В будущем здесь будет логика из базы данных
    const damage = Math.floor(Math.random() * 20) + 10;
    res.json({ 
        message: `Удар нанесен! Урон: ${damage}`,
        damage: damage 
    });
});

// Запуск
app.listen(PORT, () => {
    console.log(`🚀 Сервер запущен на порту ${PORT}`);
    console.log(`🔗 Ссылка: http://localhost:${PORT}`);
});