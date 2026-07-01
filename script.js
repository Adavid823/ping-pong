// Game Configuration
const canvas = document.getElementById("pong");
const ctx = canvas.getContext("2d");

const paddleWidth = 12, paddleHeight = 80, paddleMargin = 12;
const ballSize = 14;
const canvasWidth = canvas.width, canvasHeight = canvas.height;
const goalHeight = 120;
const goalY = (canvasHeight - goalHeight) / 2;

// Game State
let gameMode = null; // 'computer' or 'player'
let difficulty = 'medium'; // 'easy', 'medium', 'hard'
let gameRunning = false;
let animationId = null;

// Paddle positions
let leftPaddleY = (canvasHeight - paddleHeight) / 2;
let rightPaddleY = (canvasHeight - paddleHeight) / 2;

// Ball state
let ballX = canvasWidth / 2 - ballSize / 2;
let ballY = canvasHeight / 2 - ballSize / 2;
const ballBaseSpeedX = 8;
const ballBaseSpeedY = 5;
let ballSpeedX = ballBaseSpeedX;
let ballSpeedY = ballBaseSpeedY;

// Scores
let leftScore = 0, rightScore = 0;

// Game Timer
let gameTime = 0;
let gameDuration = 60; // 60 seconds per game
let timerInterval = null;

// Touch controls
let touchLeftPaddle = false;
let touchRightPaddle = false;
let touchY = null;

// Keyboard state
const keys = {};

// Difficulty settings
const difficultySettings = {
  easy: { aiSpeed: 3, aiReactionDelay: 20, aiErrorMargin: 30 },
  medium: { aiSpeed: 5, aiReactionDelay: 10, aiErrorMargin: 15 },
  hard: { aiSpeed: 8, aiReactionDelay: 5, aiErrorMargin: 5 }
};

// Menu Elements
const menuPage = document.getElementById("menuPage");
const gamePage = document.getElementById("gamePage");
const vsComputerBtn = document.getElementById("vsComputerBtn");
const vsPlayerBtn = document.getElementById("vsPlayerBtn");
const difficultyBtns = document.querySelectorAll(".difficulty-btn");
const startGameBtn = document.getElementById("startGameBtn");
const backToMenuBtn = document.getElementById("backToMenuBtn");
const difficultySection = document.getElementById("difficultySection");

// Game Info Elements
const gameModeDisplay = document.getElementById("gameModeDisplay");
const difficultyDisplay = document.getElementById("difficultyDisplay");
const leftPlayerLabel = document.getElementById("leftPlayerLabel");
const rightPlayerLabel = document.getElementById("rightPlayerLabel");

// Result Popup Elements
const resultPopup = document.getElementById("resultPopup");
const resultTitle = document.getElementById("resultTitle");
const resultMessage = document.getElementById("resultMessage");
const resultScore = document.getElementById("resultScore");
const playAgainBtn = document.getElementById("playAgainBtn");
const resultMenuBtn = document.getElementById("resultMenuBtn");

// Event Listeners for Menu
vsComputerBtn.addEventListener("click", () => {
  gameMode = 'computer';
  vsComputerBtn.classList.add("selected");
  vsPlayerBtn.classList.remove("selected");
  difficultySection.style.display = "flex";
  updateStartButton();
});

vsPlayerBtn.addEventListener("click", () => {
  gameMode = 'player';
  vsPlayerBtn.classList.add("selected");
  vsComputerBtn.classList.remove("selected");
  difficultySection.style.display = "none";
  updateStartButton();
});

difficultyBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    difficulty = btn.dataset.difficulty;
    difficultyBtns.forEach(b => b.classList.remove("selected"));
    btn.classList.add("selected");
    updateStartButton();
  });
});

startGameBtn.addEventListener("click", startGame);
backToMenuBtn.addEventListener("click", backToMenu);
playAgainBtn.addEventListener("click", playAgain);
resultMenuBtn.addEventListener("click", () => {
  hideResultPopup();
  backToMenu();
});

// Keyboard event listeners
document.addEventListener("keydown", (e) => {
  keys[e.key] = true;
  keys[e.code] = true;
  // Prevent scrolling with arrow keys and space
  if (["ArrowUp", "ArrowDown", " ", "w", "W", "s", "S"].includes(e.key)) {
    e.preventDefault();
  }
});

document.addEventListener("keyup", (e) => {
  keys[e.key] = false;
  keys[e.code] = false;
});

// Touch event listeners for mobile
canvas.addEventListener("touchstart", handleTouchStart, { passive: false });
canvas.addEventListener("touchmove", handleTouchMove, { passive: false });
canvas.addEventListener("touchend", handleTouchEnd, { passive: false });

function handleTouchStart(e) {
  e.preventDefault();
  const touch = e.touches[0];
  const rect = canvas.getBoundingClientRect();
  const x = touch.clientX - rect.left;
  const y = touch.clientY - rect.top;
  
  touchY = y;
  
  if (x < canvasWidth / 2) {
    touchLeftPaddle = true;
  } else {
    touchRightPaddle = true;
  }
}

function handleTouchMove(e) {
  e.preventDefault();
  const touch = e.touches[0];
  const rect = canvas.getBoundingClientRect();
  touchY = touch.clientY - rect.top;
}

function handleTouchEnd(e) {
  e.preventDefault();
  touchLeftPaddle = false;
  touchRightPaddle = false;
  touchY = null;
}

function updateStartButton() {
  if (gameMode === 'player') {
    startGameBtn.disabled = false;
  } else if (gameMode === 'computer' && difficulty) {
    startGameBtn.disabled = false;
  } else {
    startGameBtn.disabled = true;
  }
}

function startGame() {
  menuPage.style.display = "none";
  gamePage.style.display = "flex";
  
  // Update game info display
  if (gameMode === 'computer') {
    gameModeDisplay.textContent = "🤖 vs Computer";
    difficultyDisplay.textContent = `Difficulty: ${difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}`;
    leftPlayerLabel.textContent = "Player";
    rightPlayerLabel.textContent = "Computer";
  } else {
    gameModeDisplay.textContent = "👥 Two Players";
    difficultyDisplay.textContent = "";
    leftPlayerLabel.textContent = "Player 1";
    rightPlayerLabel.textContent = "Player 2";
  }
  
  // Reset game state
  resetGame();
  gameRunning = true;
  gameLoop();
}

function backToMenu() {
  gameRunning = false;
  hideResultPopup();
  if (animationId) {
    cancelAnimationFrame(animationId);
  }
  if (timerInterval) {
    clearInterval(timerInterval);
  }
  gamePage.style.display = "none";
  menuPage.style.display = "flex";
}

function hideResultPopup() {
  resultPopup.style.display = "none";
}

function playAgain() {
  hideResultPopup();
  resetGame();
  gameRunning = true;
  gameLoop();
}

function resetGame() {
  leftPaddleY = (canvasHeight - paddleHeight) / 2;
  rightPaddleY = (canvasHeight - paddleHeight) / 2;
  leftScore = 0;
  rightScore = 0;
  gameTime = gameDuration;
  resetBall();
  updateScore();
  updateTimer();
  
  // Clear existing timer
  if (timerInterval) {
    clearInterval(timerInterval);
  }
  
  // Start new timer
  timerInterval = setInterval(() => {
    if (gameRunning) {
      gameTime--;
      updateTimer();
      if (gameTime <= 0) {
        endGame();
      }
    }
  }, 1000);
}

function resetBall() {
  ballX = canvasWidth / 2 - ballSize / 2;
  ballY = canvasHeight / 2 - ballSize / 2;
  ballSpeedX = 5 * (Math.random() < 0.5 ? 1 : -1);
  ballSpeedY = (Math.random() * 3 + 2) * (Math.random() < 0.5 ? 1 : -1);
}

function updateScore() {
  document.getElementById("leftScore").textContent = leftScore;
  document.getElementById("rightScore").textContent = rightScore;
}

function updateTimer() {
  const minutes = Math.floor(gameTime / 60);
  const seconds = gameTime % 60;
  const timerDisplay = document.getElementById("timerDisplay");
  if (timerDisplay) {
    timerDisplay.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
  }
}

function endGame() {
  gameRunning = false;
  if (timerInterval) {
    clearInterval(timerInterval);
  }

  let title, message, resultClass;

  if (leftScore > rightScore) {
    if (gameMode === 'computer') {
      title = 'You Win!';
      message = 'Great job! You beat the computer.';
      resultClass = 'win';
    } else {
      title = 'Player 1 Wins!';
      message = 'Player 1 takes the victory!';
      resultClass = 'win';
    }
  } else if (rightScore > leftScore) {
    if (gameMode === 'computer') {
      title = 'You Lose!';
      message = 'The computer won this round. Try again!';
      resultClass = 'lose';
    } else {
      title = 'Player 2 Wins!';
      message = 'Player 2 takes the victory!';
      resultClass = 'win';
    }
  } else {
    title = 'Draw!';
    message = gameMode === 'computer'
      ? 'It\'s a tie! Neither side could break the deadlock.'
      : 'It\'s a tie! Both players are evenly matched.';
    resultClass = 'draw';
  }

  resultTitle.textContent = title;
  resultTitle.className = resultClass;
  resultMessage.textContent = message;
  resultScore.textContent = `Final Score: ${leftScore} - ${rightScore}`;
  resultPopup.style.display = "flex";
}

function drawRect(x, y, w, h, color = "#fff") {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);
}

function drawBall(x, y, size, color = "#fff") {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x + size / 2, y + size / 2, size / 2, 0, Math.PI * 2);
  ctx.fill();
}

function drawNet() {
  ctx.strokeStyle = "#444";
  ctx.lineWidth = 2;
  for (let i = 0; i < canvasHeight; i += 32) {
    ctx.beginPath();
    ctx.moveTo(canvasWidth / 2, i);
    ctx.lineTo(canvasWidth / 2, i + 16);
    ctx.stroke();
  }
}

function drawGoalPosts() {
  ctx.strokeStyle = "#FF5722";
  ctx.lineWidth = 4;
  
  // Left goal post
  ctx.strokeRect(0, goalY, 4, goalHeight);
  
  // Right goal post
  ctx.strokeRect(canvasWidth - 4, goalY, 4, goalHeight);
  
  // Goal areas (visual)
  ctx.fillStyle = "rgba(255, 87, 34, 0.1)";
  ctx.fillRect(0, goalY, 4, goalHeight);
  ctx.fillRect(canvasWidth - 4, goalY, 4, goalHeight);
}

function detectCollision(px, py) {
  return (
    ballX < px + paddleWidth &&
    ballX + ballSize > px &&
    ballY < py + paddleHeight &&
    ballY + ballSize > py
  );
}

function updateLeftPaddle() {
  const paddleSpeed = 8;
  
  // Keyboard controls
  if (keys['w'] || keys['W'] || keys['KeyW']) {
    leftPaddleY -= paddleSpeed;
  }
  if (keys['s'] || keys['S'] || keys['KeyS']) {
    leftPaddleY += paddleSpeed;
  }
  
  // Touch controls
  if (touchLeftPaddle && touchY !== null) {
    leftPaddleY = touchY - paddleHeight / 2;
  }
  
  leftPaddleY = Math.max(0, Math.min(canvasHeight - paddleHeight, leftPaddleY));
}

function updateRightPaddlePlayer() {
  const paddleSpeed = 8;
  
  // Keyboard controls
  if (keys['ArrowUp'] || keys['ArrowUp']) {
    rightPaddleY -= paddleSpeed;
  }
  if (keys['ArrowDown'] || keys['ArrowDown']) {
    rightPaddleY += paddleSpeed;
  }
  
  // Touch controls
  if (touchRightPaddle && touchY !== null) {
    rightPaddleY = touchY - paddleHeight / 2;
  }
  
  rightPaddleY = Math.max(0, Math.min(canvasHeight - paddleHeight, rightPaddleY));
}

function updateRightPaddleAI() {
  const settings = difficultySettings[difficulty];
  let center = rightPaddleY + paddleHeight / 2;
  let targetY = ballY + ballSize / 2;
  
  // Add some error margin based on difficulty
  targetY += (Math.random() - 0.5) * settings.aiErrorMargin;
  
  if (center < targetY - settings.aiReactionDelay) {
    rightPaddleY += settings.aiSpeed;
  } else if (center > targetY + settings.aiReactionDelay) {
    rightPaddleY -= settings.aiSpeed;
  }
  
  rightPaddleY = Math.max(0, Math.min(canvasHeight - paddleHeight, rightPaddleY));
}

function gameLoop() {
  if (!gameRunning) return;
  
  // Update paddles
  updateLeftPaddle();
  
  if (gameMode === 'computer') {
    updateRightPaddleAI();
  } else {
    updateRightPaddlePlayer();
  }
  
  // Move ball
  ballX += ballSpeedX;
  ballY += ballSpeedY;
  
  // Wall collision
  if (ballY <= 0 || ballY + ballSize >= canvasHeight) {
    ballSpeedY = -ballSpeedY;
    ballY = Math.max(0, Math.min(canvasHeight - ballSize, ballY));
  }
  
  // Left paddle collision
  if (detectCollision(paddleMargin, leftPaddleY)) {
    ballSpeedX = Math.abs(ballSpeedX) * 1.05;
    let delta = ballY + ballSize / 2 - (leftPaddleY + paddleHeight / 2);
    ballSpeedY += delta * 0.2;
  }
  
  // Right paddle collision
  if (detectCollision(canvasWidth - paddleMargin - paddleWidth, rightPaddleY)) {
    ballSpeedX = -Math.abs(ballSpeedX) * 1.05;
    let delta = ballY + ballSize / 2 - (rightPaddleY + paddleHeight / 2);
    ballSpeedY += delta * 0.2;
  }
  
  // Scoring - only when ball goes through goal posts
  if (ballX <= 0) {
    // Check if ball is within goal area
    if (ballY + ballSize >= goalY && ballY <= goalY + goalHeight) {
      rightScore++;
      updateScore();
      resetBall();
    } else {
      // Ball hit wall outside goal - bounce back
      ballSpeedX = -ballSpeedX;
      ballX = ballSize;
    }
  }
  
  if (ballX + ballSize >= canvasWidth) {
    // Check if ball is within goal area
    if (ballY + ballSize >= goalY && ballY <= goalY + goalHeight) {
      leftScore++;
      updateScore();
      resetBall();
    } else {
      // Ball hit wall outside goal - bounce back
      ballSpeedX = -ballSpeedX;
      ballX = canvasWidth - ballSize - paddleWidth;
    }
  }
  
  // Draw everything
  ctx.clearRect(0, 0, canvasWidth, canvasHeight);
  drawNet();
  drawGoalPosts();
  drawRect(paddleMargin, leftPaddleY, paddleWidth, paddleHeight);
  drawRect(canvasWidth - paddleMargin - paddleWidth, rightPaddleY, paddleWidth, paddleHeight);
  drawBall(ballX, ballY, ballSize);
  
  animationId = requestAnimationFrame(gameLoop);
}

// Initialize menu
updateStartButton();