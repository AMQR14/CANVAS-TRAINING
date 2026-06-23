let sideOpen = false;

document.getElementById("side-btn").addEventListener("click", () => {
  sideOpen = !sideOpen;
  open();
});

function open() {
  if (!sideOpen) {
    document.getElementById("sidebar").style.display = "none";
  } else {
    document.getElementById("sidebar").style.display = "flex";
  }
}

open();
