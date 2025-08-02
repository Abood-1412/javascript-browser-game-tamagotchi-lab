/*-------------------------------- Constants --------------------------------*/



/*---------------------------- Variables (state) ----------------------------*/



/*------------------------ Cached Element References ------------------------*/



/*-------------------------------- Functions --------------------------------*/



/*----------------------------- Event Listeners -----------------------------*/

/*Define the variables used to track the state of the game.

a. Create an object called state and give it three properties: boredom, hunger, and sleepiness. Each property will have an initial value of 0.
    

b. Use a variable named timer to store the timer for the game.

c. Use a variable named gameOver to present if the player has lost the game.
*/

let state = {
    boredom: 0,
    hunger: 0,
    sleepiness: 0
};
let timer;
let gameOver = false;


const boredomStatElement = document.getElementById('boredom-stat');
const hungerStatElement = document.getElementById('hunger-stat');
const sleepinessStatElement = document.getElementById('sleepiness-stat');
const playBtnElement = document.getElementById('play');
const feedBtnElement = document.getElementById('feed');
const lightsBtnElement = document.getElementById('sleep'); 
const gameMessageElement = document.getElementById('message'); 
const resetBtnElement = document.getElementById('restart'); 


console.log( boredomStatElement, hungerStatElement, sleepinessStatElement );
console.log( playBtnElement, feedBtnElement, lightsBtnElement );
console.log(gameMessageElement, resetBtnElement );
console.log("Cached element references stored successfully.");

function init() {
    clearInterval(timer);
    resetBtnElement.classList.add('hidden');
    gameMessageElement.classList.add('hidden');
    state.boredom = 0;
    state.hunger = 0;
    state.sleepiness = 0;
    gameOver = false;
    render();
    timer = setInterval(runGame, 2000);
    console.log("init function called! gameOver set to", gameOver, "timer started.");

    // Placeholder for runGame function to avoid errors

}
function runGame() {
    
   updateStats();
   checkGameOver();
   render();
}


function render() {

    boredomStatElement.textContent = `Boredom: ${state.boredom}`;
    hungerStatElement.textContent = `Hunger: ${state.hunger}`;
    sleepinessStatElement.textContent = `Sleepiness: ${state.sleepiness}`;

    if (gameOver === true) {
        clearInterval(timer);
        gameMessageElement.textContent = "Game Over! Your Tamagotchi needs your attention!";
        resetBtnElement.classList.remove('hidden');
        gameMessageElement.classList.remove('hidden');
    }
}
function getRandomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function updateStats() {
    state.boredom += getRandomInt(0, 3);
    state.hunger += getRandomInt(0, 3);
    state.sleepiness += getRandomInt(0, 3);
}



function checkGameOver() {
    if (state.boredom >= 10 || state.hunger >= 10 || state.sleepiness >= 10) {
        gameOver = true;

    }
}

function playBtnClick() {
    state.boredom = 0;
    render();
    
}

function feedBtnClick() {
    state.hunger = 0;
    render();
}

function sleepinessBtnClick() {
    state.sleepiness = 0;
    render();
}


playBtnElement.addEventListener('click', playBtnClick);
feedBtnElement.addEventListener('click', feedBtnClick);
lightsBtnElement.addEventListener('click', sleepinessBtnClick);

resetBtnElement.addEventListener('click', () => {
    init();
}
);

init();