const canvas = document.getElementById("canvas");
const c = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let sidebarVisible = true;

function draw() {
  c.clearRect(0, 0, canvas.width, canvas.height);

  if (sidebarVisible) {
    // Sidebar
    c.fillStyle = "#cbcbcb";
    c.fillRect(0, 0, 300, canvas.height);
  }

  // Button position shifts when sidebar is hidden
  const btnX = sidebarVisible ? 310 : 10;

  // Button background
  c.fillStyle = "#cbcbcb";
  c.beginPath();
  c.roundRect(btnX, 10, 30, 30, 5);
  c.fill();

  // Button icon (hamburger ☰)
  c.fillStyle = "#333";
  for (let i = 0; i < 3; i++) {
    c.fillRect(btnX + 7, 17 + i * 6, 16, 2);
  }
}

function isInsideButton(x, y) {
  const btnX = sidebarVisible ? 310 : 10;
  return x >= btnX && x <= btnX + 30 && y >= 10 && y <= 40;
}

canvas.addEventListener("mousedown", (e) => {
  if (isInsideButton(e.clientX, e.clientY)) {
    sidebarVisible = !sidebarVisible;
    draw();
  }
});

draw();
