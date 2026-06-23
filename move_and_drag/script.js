const canvas = document.getElementById("canvas");
const c = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const colors = ["red", "blue", "yellow", "green"];

// Store rects as data
const rects = [];
for (let i = 0; i < 100; i++) {
  rects.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    size: Math.random() * 200 + 20,
    color: colors[Math.floor(Math.random() * colors.length)],
  });
}

let dragging = null;
let offsetX = 0;
let offsetY = 0;

function getRectAt(x, y) {
  for (let i = rects.length - 1; i >= 0; i--) {
    const r = rects[i];
    if (x >= r.x && x <= r.x + r.size && y >= r.y && y <= r.y + r.size) {
      return i;
    }
  }
  return null;
}

canvas.addEventListener("mousedown", (e) => {
  const index = getRectAt(e.clientX, e.clientY);
  if (index !== null) {
    dragging = index;
    offsetX = e.clientX - rects[index].x;
    offsetY = e.clientY - rects[index].y;

    // Bring to front
    rects.push(rects.splice(index, 1)[0]);
    dragging = rects.length - 1;
  }
});

canvas.addEventListener("mousemove", (e) => {
  if (dragging !== null) {
    rects[dragging].x = e.clientX - offsetX;
    rects[dragging].y = e.clientY - offsetY;
  }
});

canvas.addEventListener("mouseup", () => (dragging = null));

// Touch support
canvas.addEventListener("touchstart", (e) => {
  const touch = e.touches[0];
  const index = getRectAt(touch.clientX, touch.clientY);
  if (index !== null) {
    dragging = index;
    offsetX = touch.clientX - rects[index].x;
    offsetY = touch.clientY - rects[index].y;
    rects.push(rects.splice(index, 1)[0]);
    dragging = rects.length - 1;
  }
});

canvas.addEventListener(
  "touchmove",
  (e) => {
    e.preventDefault();
    const touch = e.touches[0];
    if (dragging !== null) {
      rects[dragging].x = touch.clientX - offsetX;
      rects[dragging].y = touch.clientY - offsetY;
    }
  },
  { passive: false },
);

canvas.addEventListener("touchend", () => (dragging = null));

function draw() {
  c.clearRect(0, 0, canvas.width, canvas.height);

  for (const rect of rects) {
    c.fillStyle = rect.color;
    c.fillRect(rect.x, rect.y, rect.size, rect.size);
  }

  requestAnimationFrame(draw);
}

draw();
