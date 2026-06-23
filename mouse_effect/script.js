const canvas = document.getElementById("canvas");
const c = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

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

// Spawn on click
canvas.addEventListener("click", (e) => {
  for (let i = 0; i < 5; i++) spawnRect(e.clientX, e.clientY); // burst of 5
});

// Spawn on mouse drag
canvas.addEventListener("mousemove", (e) => {
  if (e.buttons === 1) spawnRect(e.clientX, e.clientY); // only while holding click
});

// Touch support
canvas.addEventListener(
  "touchmove",
  (e) => {
    e.preventDefault();
    const touch = e.touches[0];
    spawnRect(touch.clientX, touch.clientY);
  },
  { passive: false },
);

canvas.addEventListener("touchstart", (e) => {
  const touch = e.touches[0];
  for (let i = 0; i < 5; i++) spawnRect(touch.clientX, touch.clientY);
});

function draw() {
  c.clearRect(0, 0, canvas.width, canvas.height);

  for (let i = rects.length - 1; i >= 0; i--) {
    const rect = rects[i];

    if (rect.phase === "grow") {
      rect.currentSize += rect.speed;
      if (rect.currentSize >= rect.maxSize) {
        rect.currentSize = rect.maxSize;
        rect.phase = "shrink";
      }
    } else if (rect.phase === "shrink") {
      rect.currentSize -= rect.speed;
      if (rect.currentSize <= 0) {
        rects.splice(i, 1); // remove instead of respawn
      }
    }

    const half = rect.currentSize / 2;
    c.fillStyle = rect.color;
    c.fillRect(
      rect.x - half,
      rect.y - half,
      rect.currentSize,
      rect.currentSize,
    );
  }

  requestAnimationFrame(draw);
}

draw();
