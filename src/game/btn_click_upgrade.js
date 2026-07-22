const stoneData = {
  Purple: { cost: 10, power: 1 },
  Blue: { cost: 200, power: 10 },
  Red: { cost: 500, power: 50 },
  Yellow: { cost: 1000, power: 100 },
  Green: { cost: 2000, power: 300 },
  Orange: { cost: 5000, power: 600 }
};

const armData = {
  x2: { cost: 1000, mult: 2 },
  x5: { cost: 5000, mult: 5 },
  x10: { cost: 15000, mult: 10 },
  x15: { cost: 50000, mult: 15 },
  x20: { cost: 150000, mult: 20 }
};

export const checkWinCondition = (gameState) => {
  const stones = Object.keys(stoneData);
  const arms = Object.keys(armData);
  
  if (gameState.purchasedStones.length === stones.length && gameState.purchasedArms.length === arms.length) {
    setTimeout(() => {
      alert("ВЫ СОБРАЛИ ВСЕ КАМНИ И УЛУЧШЕНИЯ! ЩЕЛЧОК ТАНОСА!");
      localStorage.removeItem("gameState");
      location.reload();
    }, 500);
  }
};

const btn = (gameState, clickCounter) => {
  const updateUI = () => {
    clickCounter.innerText = gameState.count;
    const powerIndicator = document.getElementById("powerIndicator");
    if (powerIndicator) {
        powerIndicator.innerText = `Сила клика: ${gameState.getClickPower()}`;
    }
    localStorage.setItem("gameState", JSON.stringify(gameState));
    checkWinCondition(gameState);
  };

  // Обработка камней
  Object.keys(stoneData).forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    
    // Скрываем, если уже куплено
    if (gameState.purchasedStones.includes(id)) {
      el.parentElement.style.display = 'none';
    }

    el.addEventListener("click", function () {
      const data = stoneData[id];
      if (!gameState.purchasedStones.includes(id) && gameState.count >= data.cost) {
        gameState.count -= data.cost;
        gameState.baseUpgrade += data.power;
        gameState.purchasedStones.push(id);
        el.parentElement.style.display = 'none';
        updateUI();
      }
    });
  });

  // Обработка рук/множителей
  Object.keys(armData).forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    
    // Скрываем, если уже куплено
    if (gameState.purchasedArms.includes(id)) {
      el.parentElement.style.display = 'none';
    }

    el.addEventListener("click", function () {
      const data = armData[id];
      if (!gameState.purchasedArms.includes(id) && gameState.count >= data.cost) {
        gameState.count -= data.cost;
        gameState.multiplier *= data.mult;
        gameState.purchasedArms.push(id);
        el.parentElement.style.display = 'none';
        updateUI();
      }
    });
  });
};

export default btn;
