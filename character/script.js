const canvas = document.getElementById("canvas");
const c = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// ---------- Particle effect (kept from your code) ----------
const colors = ["red", "blue", "yellow", "green"];
const rects = [];

function spawnRect(x, y) {
  const maxSize = 15;
  rects.push({
    x,
    y,
    maxSize,
    currentSize: 0,
    color: colors[Math.floor(Math.random() * colors.length)],
    phase: "grow",
    speed: Math.random() * 3 + 1,
  });
}

// ---------- Ground ----------
const groundY = canvas.height - 50;

// ---------- Character ----------
const player = {
  x: 200,
  y: groundY - 60,
  width: 40,
  height: 60,
  vx: 0,
  vy: 0,
  speed: 5,
  jumpPower: 12,
  onGround: false,
};

const gravity = 0.6;
const friction = 0.85;

// ---------- Ball ----------
const ball = {
  x: 500,
  y: groundY - 20,
  radius: 20,
  vx: 0,
  vy: 0,
  bounce: 0.6,
  friction: 0.985,
};

// ---------- Input ----------
const keys = { a: false, d: false, w: false };

document.addEventListener("keydown", (e) => {
  if (e.key === "a" || e.key === "A") keys.a = true;
  if (e.key === "d" || e.key === "D") keys.d = true;
  if (e.key === " " || e.key === " ") keys.w = true;
});

document.addEventListener("keyup", (e) => {
  if (e.key === "a" || e.key === "A") keys.a = false;
  if (e.key === "d" || e.key === "D") keys.d = false;
  if (e.key === " " || e.key === " ") keys.w = false;
});

// ---------- Cursor (kept from your code) ----------
let mouseX = 0;
let mouseY = 0;

function mouse(x, y) {
  c.fillStyle = "white";
  c.beginPath();
  c.moveTo(x, y);
  c.lineTo(x + 16, y + 17);
  c.lineTo(x + 4, y + 14);
  c.lineTo(x - 3, y + 21);
  c.closePath();
  c.lineJoin = "round";
  c.lineWidth = 5;
  c.stroke();
  c.fill();
}

document.addEventListener("mousemove", (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  if (Math.random() < 0.3) spawnRect(e.clientX, e.clientY);
});

// ---------- Collision helper (circle vs rect) ----------
function ballHitsPlayer() {
  const closestX = Math.max(
    player.x,
    Math.min(ball.x, player.x + player.width),
  );
  const closestY = Math.max(
    player.y,
    Math.min(ball.y, player.y + player.height),
  );
  const dx = ball.x - closestX;
  const dy = ball.y - closestY;
  return dx * dx + dy * dy < ball.radius * ball.radius;
}

// ---------- Update ----------
function update() {
  // Horizontal movement
  if (keys.a) player.vx = -player.speed;
  else if (keys.d) player.vx = player.speed;
  else player.vx *= friction;

  // Jump
  if (keys.w && player.onGround) {
    player.vy = -player.jumpPower;
    player.onGround = false;
  }

  // Gravity
  player.vy += gravity;

  player.x += player.vx;
  player.y += player.vy;

  // Ground collision
  if (player.y + player.height >= groundY) {
    player.y = groundY - player.height;
    player.vy = 0;
    player.onGround = true;
  }

  // Screen bounds
  if (player.x <= 0) player.x = 0;
  if (player.x + player.width >= canvas.width)
    player.x = canvas.width - player.width;

  // ---- Ball physics ----
  ball.vy += gravity;
  ball.x += ball.vx;
  ball.y += ball.vy;
  ball.vx *= ball.friction;

  // Ball ground collision
  if (ball.y + ball.radius >= groundY) {
    ball.y = groundY - ball.radius;
    ball.vy = -ball.vy * ball.bounce;
    if (Math.abs(ball.vy) < gravity) ball.vy = 0;
  }

  // Ball wall collision
  if (ball.x - ball.radius <= 0) {
    ball.x = ball.radius;
    ball.vx = -ball.vx * ball.bounce;
  }
  if (ball.x + ball.radius >= canvas.width) {
    ball.x = canvas.width - ball.radius;
    ball.vx = -ball.vx * ball.bounce;
  }

  // ---- Kick: transfer player velocity to ball on contact ----
  if (ballHitsPlayer()) {
    const kickPower = 1.4;
    ball.vx = player.vx * kickPower;
    ball.vy = player.vy * kickPower - 4; // small upward pop

    // push ball out of player so it doesn't stick
    const dx = ball.x - (player.x + player.width / 2);
    ball.x += dx > 0 ? 5 : -5;
  }
}

// ---------- Draw ----------
function drawGround() {
  c.fillStyle = "#3a3a3a";
  c.fillRect(0, groundY, canvas.width, canvas.height - groundY);
}

function drawPlayer() {
  c.fillStyle = "black";
  c.beginPath();
  c.roundRect(player.x, player.y, player.width, player.height, 10);
  c.fill();
  c.stroke();
}

function drawBall() {
  c.beginPath();
  c.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
  c.fillStyle = "white";
  c.fill();
  c.strokeStyle = "black";
  c.stroke();
}

function draw() {
  c.clearRect(0, 0, canvas.width, canvas.height);

  drawGround();
  drawPlayer();
  drawBall();

  for (let i = rects.length - 1; i >= 0; i--) {
    const r = rects[i];
    if (r.phase === "grow") {
      r.currentSize += r.speed;
      if (r.currentSize >= r.maxSize) {
        r.currentSize = r.maxSize;
        r.phase = "shrink";
      }
    } else {
      r.currentSize -= r.speed;
      if (r.currentSize <= 0) rects.splice(i, 1);
    }
    const half = r.currentSize / 2;
    c.fillStyle = r.color;
    c.fillRect(r.x - half, r.y - half, r.currentSize, r.currentSize);
  }

  mouse(mouseX, mouseY);
}

function loop() {
  update();
  draw();
  requestAnimationFrame(loop);
}

loop();
