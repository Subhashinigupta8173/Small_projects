const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const scoreSpan = document.getElementById("score");
const speedSelect = document.getElementById("speedSelect");

const tileSize = 20;
const tileCount = 20;
canvas.width = canvas.height = tileSize * tileCount;

let snake = [{ x: 10, y: 10 }];
let food = randomPosition();
let velocity = { x: 0, y: 0 };
let gameOver = false;
let score = 0;
let gameSpeed = parseInt(speedSelect.value);

function randomPosition() {
  return {
    x: Math.floor(Math.random() * tileCount),
    y: Math.floor(Math.random() * tileCount)
  };
}

function drawGame() {
  if (gameOver) return;

  moveSnake();

  if (checkCollision()) {
    alert(`💥 Game Over!\nYour Score: ${score}`);
    gameOver = true;
    return;
  }

  if (snake[0].x === food.x && snake[0].y === food.y) {
    snake.push({ ...snake[snake.length - 1] });
    food = randomPosition();
    score++;
    scoreSpan.textContent = score;
  }

  ctx.fillStyle = "#000";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Draw food (plain circle)
  drawCircle(food.x * tileSize + tileSize / 2, food.y * tileSize + tileSize / 2, tileSize / 2, "red");

  // Draw snake: head with eyes, rest plain
  snake.forEach((part, index) => {
    const x = part.x * tileSize + tileSize / 2;
    const y = part.y * tileSize + tileSize / 2;
    if (index === 0) {
      drawCircleWithEyes(x, y, tileSize / 2, "#DA70D6"); // Head
    } else {
      drawCircle(x, y, tileSize / 2, "#DA70D6"); // Body
    }
  });

  setTimeout(drawGame, gameSpeed);
}

// Simple filled circle
function drawCircle(x, y, radius, color) {
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2, false);
  ctx.fillStyle = color;
  ctx.fill();
}

// Circle with eyes (only for head)
function drawCircleWithEyes(x, y, radius, color) {
  drawCircle(x, y, radius, color);
  
  // Eyes
  ctx.fillStyle = "white";
  ctx.beginPath();
  ctx.arc(x - radius / 3, y - radius / 3, radius / 5, 0, Math.PI * 2, false);
  ctx.arc(x + radius / 3, y - radius / 3, radius / 5, 0, Math.PI * 2, false);
  ctx.fill();

  // Pupils
  ctx.fillStyle = "black";
  ctx.beginPath();
  ctx.arc(x - radius / 3, y - radius / 3, radius / 8, 0, Math.PI * 2, false);
  ctx.arc(x + radius / 3, y - radius / 3, radius / 8, 0, Math.PI * 2, false);
  ctx.fill();
}

function moveSnake() {
  const head = { x: snake[0].x + velocity.x, y: snake[0].y + velocity.y };
  snake.unshift(head);
  snake.pop();
}

function checkCollision() {
  const head = snake[0];
  if (head.x < 0 || head.y < 0 || head.x >= tileCount || head.y >= tileCount) {
    return true;
  }
  for (let i = 1; i < snake.length; i++) {
    if (head.x === snake[i].x && head.y === snake[i].y) return true;
  }
  return false;
}

document.addEventListener("keydown", (e) => {
  switch (e.key) {
    case "ArrowUp":
      if (velocity.y === 0) velocity = { x: 0, y: -1 };
      break;
    case "ArrowDown":
      if (velocity.y === 0) velocity = { x: 0, y: 1 };
      break;
    case "ArrowLeft":
      if (velocity.x === 0) velocity = { x: -1, y: 0 };
      break;
    case "ArrowRight":
      if (velocity.x === 0) velocity = { x: 1, y: 0 };
      break;
  }
});

speedSelect.addEventListener("change", function () {
  gameSpeed = parseInt(this.value);
});

function restartGame() {
  snake = [{ x: 10, y: 10 }];
  velocity = { x: 0, y: 0 };
  food = randomPosition();
  score = 0;
  scoreSpan.textContent = score;
  gameOver = false;
  gameSpeed = parseInt(speedSelect.value);
  drawGame();
}

drawGame();
