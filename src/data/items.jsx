import React from 'react';

export const GAME_ITEMS = [
    // --- ПРИПАСЫ ---
    { id: 1, type: 'potion', name: 'Зелье Жизни', price: 50, desc: '+50 HP (Мгновенно)', imageUrl: '/img/healpotion.png' },
    { id: 10, type: 'food', name: 'Жареное Мясо', price: 15, desc: '+15 HP', imageUrl: '/img/food.png' },
    
    // --- ОРУЖИЕ ---
    { id: 2, type: 'weapon', name: 'Ржавый Меч', price: 100, bonusStr: 2, desc: '+2 Силы. Для новичков.', imageUrl: '/img/stoneswoard.png' },
    { id: 4, type: 'weapon', name: 'Клинок Дракона', price: 1000, bonusStr: 10, desc: '+10 Силы. Пылает огнем.', imageUrl: '/img/dimondswoard.png' },
    { id: 11, type: 'weapon', name: 'Посох Пустоты', price: 2500, bonusStr: 5, bonusInt: 15, desc: '+15 Магии. Эпический.', imageUrl: 'https://cdn-icons-png.flaticon.com/512/1067/1067357.png' }, // Пример внешней ссылки

    // --- БРОНЯ ---
    { id: 3, type: 'armor', name: 'Книга Магии', price: 200, bonusInt: 3, desc: '+3 Интеллекта.', imageUrl: '/img/spellbook.png' },
    { id: 5, type: 'armor', name: 'Щит Героя', price: 500, bonusStr: 5, desc: '+5 Защиты.', imageUrl: '/img/shield.png' },
    { id: 12, type: 'armor', name: 'Доспех Тени', price: 3000, bonusStr: 8, bonusInt: 8, desc: '+8 ко всему. Легендарка.', imageUrl: 'https://cdn-icons-png.flaticon.com/512/2553/2553224.png' },
];