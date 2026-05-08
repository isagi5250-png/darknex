const canvas = document.getElementById("brawlBallCanvas");
const ctx = canvas.getContext("2d");
const playerScoreNode = document.getElementById("playerScore");
const enemyScoreNode = document.getElementById("enemyScore");
const gameStatusNode = document.getElementById("gameStatus");
const restartGameBtn = document.getElementById("restartGameBtn");
const touchButtons = document.querySelectorAll("[data-control]");

const field = {
  width: canvas.width,
  height: canvas.height,
  goalHeight: 170
};

const keys = {
  up: false,
  down: false,
  left: false,
  right: false,
  shoot: false
};

const score = {
  player: 0,
  enemy: 0
};

const player = {
  x: 160,
  y: field.height / 2,
  radius: 28,
  color: "#34e2ff",
  speed: 6.4
};

const enemy = {
  x: field.width - 160,
  y: field.height / 2,
  radius: 28,
  color: "#ff4fd8",
  speed: 2.6
};

const ball = {
  x: field.width / 2,
  y: field.height / 2,
  radius: 18,
  vx: 0,
  vy: 0
};

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function resetPositions(lastGoal = "start") {
  player.x = 160;
  player.y = field.height / 2;
  enemy.x = field.width - 160;
  enemy.y = field.height / 2;
  ball.x = field.width / 2;
  ball.y = field.height / 2;
  ball.vx = lastGoal === "enemy" ? -1.9 : 1.9;
  ball.vy = 0;
}

function restartGame() {
  score.player = 0;
  score.enemy = 0;
  updateScore();
  gameStatusNode.textContent = "Старт";
  resetPositions();
}

function updateScore() {
  playerScoreNode.textContent = score.player;
  enemyScoreNode.textContent = score.enemy;
}

function isGoalForLeft() {
  return (
    ball.x - ball.radius <= 0 &&
    ball.y >= field.height / 2 - field.goalHeight / 2 &&
    ball.y <= field.height / 2 + field.goalHeight / 2
  );
}

function isGoalForRight() {
  return (
    ball.x + ball.radius >= field.width &&
    ball.y >= field.height / 2 - field.goalHeight / 2 &&
    ball.y <= field.height / 2 + field.goalHeight / 2
  );
}

function handleGoal(side) {
  if (side === "left") {
    score.enemy += 1;
    gameStatusNode.textContent = "Гол бота";
    resetPositions("enemy");
  } else {
    score.player += 1;
    gameStatusNode.textContent = "Твой гол";
    resetPositions("player");
  }

  updateScore();

  if (score.player >= 3) {
    gameStatusNode.textContent = "Ты победил";
    resetPositions("player");
  }

  if (score.enemy >= 3) {
    gameStatusNode.textContent = "Победил бот";
    resetPositions("enemy");
  }
}

function pushBall(actor, power) {
  const dx = ball.x - actor.x;
  const dy = ball.y - actor.y;
  const distance = Math.hypot(dx, dy) || 1;
  const minDistance = actor.radius + ball.radius + 8;

  if (distance > minDistance) {
    return;
  }

  ball.vx += (dx / distance) * power;
  ball.vy += (dy / distance) * power;

  const overlap = minDistance - distance;
  ball.x += (dx / distance) * overlap;
  ball.y += (dy / distance) * overlap;
}

function updatePlayer() {
  const moveX = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
  const moveY = (keys.down ? 1 : 0) - (keys.up ? 1 : 0);

  player.x = clamp(player.x + moveX * player.speed, player.radius, field.width / 2 - 30);
  player.y = clamp(player.y + moveY * player.speed, player.radius, field.height - player.radius);

  pushBall(player, keys.shoot ? 1.6 : 0.75);
}

function updateEnemy() {
  const targetX = ball.x > field.width / 2 ? ball.x : field.width - 220;
  const targetY = ball.y;
  const dx = targetX - enemy.x;
  const dy = targetY - enemy.y;
  const distance = Math.hypot(dx, dy) || 1;

  enemy.x = clamp(enemy.x + (dx / distance) * enemy.speed, field.width / 2 + 30, field.width - enemy.radius);
  enemy.y = clamp(enemy.y + (dy / distance) * enemy.speed, enemy.radius, field.height - enemy.radius);

  pushBall(enemy, 0.62);
}

function updateBall() {
  ball.x += ball.vx;
  ball.y += ball.vy;
  ball.vx *= 0.992;
  ball.vy *= 0.992;

  if (ball.y - ball.radius <= 0 || ball.y + ball.radius >= field.height) {
    ball.vy *= -1;
    ball.y = clamp(ball.y, ball.radius, field.height - ball.radius);
  }

  const goalTop = field.height / 2 - field.goalHeight / 2;
  const goalBottom = field.height / 2 + field.goalHeight / 2;
  const insideGoalLane = ball.y >= goalTop && ball.y <= goalBottom;

  if (!insideGoalLane && (ball.x - ball.radius <= 0 || ball.x + ball.radius >= field.width)) {
    ball.vx *= -1;
    ball.x = clamp(ball.x, ball.radius, field.width - ball.radius);
  }

  if (isGoalForLeft()) {
    handleGoal("left");
  }

  if (isGoalForRight()) {
    handleGoal("right");
  }
}

function drawField() {
  ctx.clearRect(0, 0, field.width, field.height);

  const gradient = ctx.createLinearGradient(0, 0, field.width, field.height);
  gradient.addColorStop(0, "#0d5a2a");
  gradient.addColorStop(1, "#08361c");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, field.width, field.height);

  ctx.strokeStyle = "rgba(255,255,255,0.85)";
  ctx.lineWidth = 6;
  ctx.strokeRect(12, 12, field.width - 24, field.height - 24);

  ctx.beginPath();
  ctx.moveTo(field.width / 2, 16);
  ctx.lineTo(field.width / 2, field.height - 16);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(field.width / 2, field.height / 2, 70, 0, Math.PI * 2);
  ctx.stroke();

  const goalTop = field.height / 2 - field.goalHeight / 2;
  ctx.fillStyle = "rgba(52, 226, 255, 0.18)";
  ctx.fillRect(0, goalTop, 20, field.goalHeight);
  ctx.fillStyle = "rgba(255, 79, 216, 0.18)";
  ctx.fillRect(field.width - 20, goalTop, 20, field.goalHeight);
}

function drawCircle(entity) {
  ctx.beginPath();
  ctx.fillStyle = entity.color;
  ctx.arc(entity.x, entity.y, entity.radius, 0, Math.PI * 2);
  ctx.fill();
}

function drawBall() {
  ctx.beginPath();
  ctx.fillStyle = "#ffcf33";
  ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#1f1024";
  ctx.lineWidth = 4;
  ctx.stroke();
}

function frame() {
  updatePlayer();
  updateEnemy();
  updateBall();
  drawField();
  drawCircle(player);
  drawCircle(enemy);
  drawBall();
  requestAnimationFrame(frame);
}

function setControlState(control, value) {
  keys[control] = value;
}

document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowUp" || event.key.toLowerCase() === "w") setControlState("up", true);
  if (event.key === "ArrowDown" || event.key.toLowerCase() === "s") setControlState("down", true);
  if (event.key === "ArrowLeft" || event.key.toLowerCase() === "a") setControlState("left", true);
  if (event.key === "ArrowRight" || event.key.toLowerCase() === "d") setControlState("right", true);
  if (event.key === " " || event.key === "Enter") {
    event.preventDefault();
    setControlState("shoot", true);
  }
});

document.addEventListener("keyup", (event) => {
  if (event.key === "ArrowUp" || event.key.toLowerCase() === "w") setControlState("up", false);
  if (event.key === "ArrowDown" || event.key.toLowerCase() === "s") setControlState("down", false);
  if (event.key === "ArrowLeft" || event.key.toLowerCase() === "a") setControlState("left", false);
  if (event.key === "ArrowRight" || event.key.toLowerCase() === "d") setControlState("right", false);
  if (event.key === " " || event.key === "Enter") setControlState("shoot", false);
});

touchButtons.forEach((button) => {
  const control = button.dataset.control;

  button.addEventListener("pointerdown", () => setControlState(control, true));
  button.addEventListener("pointerup", () => setControlState(control, false));
  button.addEventListener("pointerleave", () => setControlState(control, false));
  button.addEventListener("pointercancel", () => setControlState(control, false));
});

restartGameBtn.addEventListener("click", restartGame);

restartGame();
frame();
