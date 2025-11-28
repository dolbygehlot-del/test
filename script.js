let player = document.getElementById("player");
let joker = document.getElementById("joker");
let exitDoor = document.getElementById("exit");
let game = document.getElementById("game-container");

let levelText = document.getElementById("level");
let timerText = document.getElementById("timer");

let playerX = 50, playerY = 50;
let jokerX = 900, jokerY = 500;
let speed = 7;

let level = 1;
let timeLeft = 20;
let timerInterval;

// START GAME
document.getElementById("startBtn").onclick = () => {
  document.getElementById("start-screen").style.display = "none";
  game.style.display = "block";
  startLevel();
};

// PLAYER MOVEMENT
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowUp") playerY -= speed;
  if (e.key === "ArrowDown") playerY += speed;
  if (e.key === "ArrowLeft") playerX -= speed;
  if (e.key === "ArrowRight") playerX += speed;
  updatePositions();
});

// UPDATE PLAYER + JOKER POSITIONS
function updatePositions() {
  player.style.left = playerX + "px";
  player.style.top = playerY + "px";

  // Joker moves toward player
  if (playerX > jokerX) jokerX += 2;
  if (playerX < jokerX) jokerX -= 2;
  if (playerY > jokerY) jokerY += 2;
  if (playerY < jokerY) jokerY -= 2;

  joker.style.left = jokerX + "px";
  joker.style.top = jokerY + "px";

  checkCollision();
  checkExit();
}

// TIMER + LEVEL SYSTEM
function startLevel() {
  timeLeft = 20;
  timerText.textContent = "Time: " + timeLeft;

  timerInterval = setInterval(() => {
    timeLeft--;
    timerText.textContent = "Time: " + timeLeft;

    if (timeLeft <= 0) gameOver();
  }, 1000);
}

// COLLISION DETECTION
function checkCollision() {
  let p = player.getBoundingClientRect();
  let j = joker.getBoundingClientRect();

  if (
    p.left < j.right &&
    p.right > j.left &&
    p.top < j.bottom &&
    p.bottom > j.top
  ) {
    gameOver();
  }
}

// EXIT REACHED
function checkExit() {
  let p = player.getBoundingClientRect();
  let e = exitDoor.getBoundingClientRect();

  if (
    p.left < e.right &&
    p.right > e.left &&
    p.top < e.bottom &&
    p.bottom > e.top
  ) {
    nextLevel();
  }
}

// NEXT LEVEL
function nextLevel() {
  clearInterval(timerInterval);
  level++;
  levelText.textContent = "Level: " + level;

  if (level > 3) {
    winGame();
    return;
  }

  // Reset positions
  playerX = 50; playerY = 50;
  jokerX = 900; jokerY = 500;

  startLevel();
}

// GAME OVER
function gameOver() {
  clearInterval(timerInterval);
  game.style.display = "none";
  document.getElementById("game-over").style.display = "block";
}

// WIN SCREEN
function winGame() {
  clearInterval(timerInterval);
  game.style.display = "none";
  document.getElementById("win-screen").style.display = "block";
}

// RESTART
function restartGame() {
  location.reload();
}