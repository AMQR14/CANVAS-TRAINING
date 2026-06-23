const canvas = document.getElementById("canvas");
const c = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const colors = ["red", "blue", "yellow", 'green'];

const rects = Array.from({ length: 50 }, () => spawnRect());

function spawnRect() {
  const maxSize = Math.random() * 300;
  return {
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    maxSize,
    currentSize: 0,
    color: colors[Math.floor(Math.random() * colors.length)],
    phase: "grow",      // grow → shrink → done
    speed: Math.random() * 2 + 0.5,
  };
}

function draw() {
  c.clearRect(0, 0, canvas.width, canvas.height);

  for (let i = 0; i < rects.length; i++) {
    const rect = rects[i];

    // Update phase
    if (rect.phase === "grow") {
      rect.currentSize += rect.speed;
      if (rect.currentSize >= rect.maxSize) {
        rect.currentSize = rect.maxSize;
        rect.phase = "shrink";
      }
    } else if (rect.phase === "shrink") {
      rect.currentSize -= rect.speed;
      if (rect.currentSize <= 0) {
        rects[i] = spawnRect(); // respawn at new position
      }
    }

    // Draw centered so it grows from the middle
    const half = rect.currentSize / 2;
    c.fillStyle = rect.color;
    c.fillRect(rect.x - half, rect.y - half, rect.currentSize, rect.currentSize);
  }

  requestAnimationFrame(draw);
}

draw();