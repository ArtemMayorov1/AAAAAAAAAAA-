const config = {
    cats: [
        { id: 'cat1', name: 'Обычный кот', price: 0, power: 1, image: 'cat_default.png' },
        { id: 'cat2', name: 'Боевой кот', price: 100, power: 5, image: 'cat_warrior.png' },
        { id: 'cat3', name: 'Космо-кот', price: 500, power: 15, image: 'cat_space.png' }
    ],
    regenRate: 0.1, // Очень медленное восстановление (единиц в секунду)
    drainRate: 5    // Быстрое расходование энергии при клике
};

let gameState = {
    coins: 0,
    energy: 100,
    maxEnergy: 100,
    activeCat: config.cats[0],
    ownedCats: ['cat1']
};

const balanceEl = document.getElementById('balance');
const energyBar = document.getElementById('energy-bar');
const energyText = document.getElementById('energy-text');
const activeCatImg = document.getElementById('active-cat');
const shopItemsContainer = document.getElementById('shop-items');

// Клик по коту в центре
activeCatImg.addEventListener('click', (e) => {
    if (gameState.energy >= config.drainRate) {
        gameState.coins += gameState.activeCat.power;
        gameState.energy -= config.drainRate; // Энергия тратится заметно
        
        // Визуальный эффект нажатия
        activeCatImg.style.transform = 'scale(0.95)';
        setTimeout(() => activeCatImg.style.transform = 'scale(1)', 50);
        
        updateUI();
    }
});

function updateUI() {
    balanceEl.textContent = Math.floor(gameState.coins);
    energyText.textContent = `${Math.floor(gameState.energy)}/${gameState.maxEnergy}`;
    energyBar.style.width = `${(gameState.energy / gameState.maxEnergy) * 100}%`;
    activeCatImg.src = gameState.activeCat.image;
}

function initShop() {
    shopItemsContainer.innerHTML = '';
    config.cats.forEach(cat => {
        const isOwned = gameState.ownedCats.includes(cat.id);
        const btn = document.createElement('button');
        btn.innerHTML = isOwned ? `${cat.name} (Выбран)` : `Купить ${cat.name} - ${cat.price}`;
        btn.disabled = !isOwned && gameState.coins < cat.price;
        
        btn.onclick = () => {
            if (!isOwned && gameState.coins >= cat.price) {
                gameState.coins -= cat.price;
                gameState.ownedCats.push(cat.id);
                gameState.activeCat = cat; // Ставим купленного кота в центр
            } else if (isOwned) {
                gameState.activeCat = cat; // Переключаемся на уже купленного
            }
            initShop();
            updateUI();
        };
        shopItemsContainer.appendChild(btn);
    });
}

// Игровой цикл для регенерации
function gameLoop() {
    if (gameState.energy < gameState.maxEnergy) {
        // Медленно прибавляем энергию
        gameState.energy = Math.min(gameState.maxEnergy, gameState.energy + config.regenRate);
    }
    updateUI();
    initShop(); // Обновляем доступность кнопок в магазине
    requestAnimationFrame(gameLoop);
}

// Запуск
initShop();
gameLoop();