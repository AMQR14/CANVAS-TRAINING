const canvas = document.getElementById("canvas");
const c = canvas.getContext("2d");

const size = document.getElementById("sizeInput");
let color = document.getElementById("colorInput");

canvas.width = canvas.offsetWidth;
canvas.height = canvas.offsetHeight;

const undoStack = [];
const redoStack = [];

function saveState() {
  undoStack.push(canvas.toDataURL());
  redoStack.length = 0;
}

function undo() {
  if (undoStack.length === 0) return;
  redoStack.push(canvas.toDataURL());
  const img = new Image();
  img.src = undoStack.pop();
  img.onload = () => {
    c.clearRect(0, 0, canvas.width, canvas.height);
    c.drawImage(img, 0, 0);
  };
}

function redo() {
  if (redoStack.length === 0) return;
  undoStack.push(canvas.toDataURL());
  const img = new Image();
  img.src = redoStack.pop();
  img.onload = () => {
    c.clearRect(0, 0, canvas.width, canvas.height);
    c.drawImage(img, 0, 0);
  };
}

document.addEventListener("keydown", (e) => {
  if (e.ctrlKey && e.key === "z") {
    e.preventDefault();
    undo();
  }
  if (e.ctrlKey && e.key === "y") {
    e.preventDefault();
    redo();
  }
});

document.getElementById("clearBtn").addEventListener("click", () => {
  saveState();
  c.clearRect(0, 0, canvas.width, canvas.height);
});

document.getElementById("saveBtn").addEventListener("click", () => {
  localStorage.setItem("drawing", canvas.toDataURL());
});

const saved = localStorage.getItem("drawing");
if (saved) {
  const img = new Image();
  img.src = saved;
  img.onload = () => c.drawImage(img, 0, 0);
}

let drawing = false;

canvas.addEventListener("mousedown", (e) => {
  if (event.button !== 0) {
    return;
  }

  drawing = true;
  saveState();
  c.beginPath();
  c.moveTo(e.offsetX, e.offsetY);
});

console.log(localStorage.getItem('drawing'));


canvas.addEventListener("mousemove", (e) => {
  if (event.button !== 0) {
    return;
  }
  if (!drawing) return;
  const tool = document.querySelector("input[name='tools']:checked")?.value;

  if (tool === "eraser") {
    c.strokeStyle = 'white'
    c.lineWidth = sizeInput.value * 3;
  } else {
    c.globalCompositeOperation = "source-over";
    c.strokeStyle = colorInput.value;
    c.lineWidth = sizeInput.value;
  }

  c.lineTo(e.offsetX, e.offsetY);
  c.lineCap = "round";
  c.lineJoin = "round";
  c.stroke();
});

canvas.addEventListener("mouseup", () => (drawing = false));
canvas.addEventListener("mouseleave", () => (drawing = false));

// Touch
canvas.addEventListener("touchstart", (e) => {
  e.preventDefault();
  drawing = true;
  saveState();
  const touch = e.touches[0];
  const rect = canvas.getBoundingClientRect();
  c.beginPath();
  c.moveTo(touch.clientX - rect.left, touch.clientY - rect.top);
});

canvas.addEventListener(
  "touchmove",
  (e) => {
    e.preventDefault();
    if (!drawing) return;
    const touch = e.touches[0];
    const rect = canvas.getBoundingClientRect();
    c.lineTo(touch.clientX - rect.left, touch.clientY - rect.top);
    c.strokeStyle = color.value;
    c.lineWidth = size.value;
    c.lineCap = "round";
    c.lineJoin = "round";
    c.stroke();
  },
  { passive: false },
);

canvas.addEventListener("touchend", () => (drawing = false));
