const canvas = document.getElementById("canvas");

const c = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

//Effect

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

//Drag

let dragging = null;

//Data

let x = 300;
let offsetX = 0;
let y = 100;
let offsetY = 0;
let size = 100;

let vx = 0;
let vy = 0;
let gravity = 0.5;
let bounce = 1;

function rect() {
  c.beginPath()
  c.roundRect(x, y, 100, 100, 50);
  c.fillStyle = "black";
  c.fill()
  c.stroke()
}

let mouseX = 0;
let mouseY = 0;

let lastMouseX = 0;
let lastMouseY = 0;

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

function getCor(xPos, yPos) {
  return xPos >= x && xPos <= x + size && yPos >= y && yPos <= y + size;
}

document.addEventListener("mousedown", (e) => {
  if (getCor(e.clientX, e.clientY)) {
    dragging = true;
    offsetX = e.clientX - x;
    offsetY = e.clientY - y;
    console.log("yes");
  } else {
    console.log("no");
  }
});

document.addEventListener("mousemove", (e) => {
  if (dragging) {
    vx = e.clientX - lastMouseX;
    vy = e.clientY - lastMouseY;
    x = e.clientX - offsetX;
    y = e.clientY - offsetY;
  }

  if (y + size >= canvas.height) {
    y = canvas.height - size;
  }

  if (y <= 0) {
    y = 0;
  }

  if (x + size >= canvas.width) {
    x = canvas.width - size;
  }

  if (x <= 0) {
    x = 0;
  }

  if (e.buttons == 1) spawnRect(e.clientX, e.clientY);

  mouseX = e.clientX;
  mouseY = e.clientY;

  lastMouseX = e.clientX;
  lastMouseY = e.clientY;
});

document.addEventListener("mouseup", (e) => {
  dragging = false;
});

const friction = 0.98;

function update() {
  if (!dragging) {
    vy += gravity;

    x += vx;
    y += vy;

    vx *= friction;

    if (x <= 0) {
      x = 0;
      vx = -vx * bounce;
    }

    if (y <= 0) {
      yy = 0;
      vy = -vy * bounce;
    }

    if (x + size >= canvas.width) {
      x = canvas.width - size;
      vx = -vx * bounce;
    }

    if (y + size >= canvas.height) {
      y = canvas.height - size;
      vy = -vy * bounce;

      if (Math.abs(vy) < gravity) {
        vy = 0;
      }
    }
  }
}

function draw() {
  c.clearRect(0, 0, canvas.width, canvas.height);

  rect();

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
        rects.splice(i, 1);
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

  mouse(mouseX, mouseY);
}

function loop() {
  update();
  draw();
  requestAnimationFrame(loop);
}

loop();
