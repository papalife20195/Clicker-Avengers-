// Приветствие
// const greeting = [
//   'Добрый день, пользователь',
//   'Здравствуйте, пользователь',
//   'Привет, пользователь'
// ]
// const randomGr = Math.floor(Math.random()*3);
// alert(greeting[randomGr]);
import button_stones from "./src/config/button_stones.js";
import background from "./src/config/background.js";
import handleBtnClicker from "./src/game/btn_click.js";
import music from "./src/config/music.js";
import text from "./src/config/text.js";
import button_arm from "./src/config/button_arm.js";

const defaultGameState = {
    count: 0,
    baseUpgrade: 1,
    multiplier: 1,
    purchasedStones: [],
    purchasedArms: []
};

// Загружаем прогресс, если есть
const savedState = localStorage.getItem("gameState");
const gameState = savedState ? JSON.parse(savedState) : defaultGameState;

// Поддержка старых сохранений
if (gameState.upgrade !== undefined) {
    gameState.baseUpgrade = gameState.upgrade;
    delete gameState.upgrade;
}
if (!gameState.purchasedStones) gameState.purchasedStones = [];
if (!gameState.purchasedArms) gameState.purchasedArms = [];
if (!gameState.multiplier) gameState.multiplier = 1;

// Функция для вычисления текущей силы клика
gameState.getClickPower = function() {
    return this.baseUpgrade * this.multiplier;
};






button_stones(gameState);
music();
background();
handleBtnClicker(gameState);
text();
button_arm(gameState);
// btn(gameState,clickCounter);





 