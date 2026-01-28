const pages = document.querySelectorAll('.page');
let current = 0;
const totalPages = pages.length;

// ===============================
// SET Z-INDEX AWAL
// halaman terakhir paling atas
// ===============================
pages.forEach((page, index) => {
  page.dataset.zIndex = totalPages - index;
  page.style.zIndex = totalPages - index;
});

// ===============================
// RESET KE HALAMAN PERTAMA
// ===============================
function resetBook() {
  pages.forEach((page) => {
    page.classList.remove('flipped');
    page.style.zIndex = page.dataset.zIndex;

    const back = page.querySelector('.back');
    if (back) back.style.zIndex = '';
  });
  current = 0;
}

// ===============================
// CLICK EVENT
// ===============================
pages.forEach((page, index) => {
  page.addEventListener('click', () => {

    // ===========================
    // NEXT PAGE
    // ===========================
    if (index === current) {

      // 🔚 JIKA HALAMAN TERAKHIR
      if (current === totalPages - 1) {
        page.style.zIndex = totalPages + index;
        page.classList.add('flipped');

        setTimeout(() => {
          resetBook(); // balik ke halaman pertama
        }, 900);

        return;
      }

      // NORMAL FLIP
      page.style.zIndex = totalPages + index;
      page.classList.add('flipped');

      setTimeout(() => {
        page.style.zIndex = index;
        current++;
      }, 900);
    }

  });
});

const canvas = document.getElementById("snow");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let snowflakes = [];

for (let i = 0; i < 150; i++) {
  snowflakes.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 3 + 1,
    d: Math.random() * 1 + 0.5
  });
}

function drawSnow() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "white";
  ctx.beginPath();

  for (let i = 0; i < snowflakes.length; i++) {
    let f = snowflakes[i];
    ctx.moveTo(f.x, f.y);
    ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
  }

  ctx.fill();
  moveSnow();
}

function moveSnow() {
  for (let i = 0; i < snowflakes.length; i++) {
    let f = snowflakes[i];
    f.y += f.d;
    if (f.y > canvas.height) {
      f.y = 0;
      f.x = Math.random() * canvas.width;
    }
  }
}

setInterval(drawSnow, 25);

window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

const music = document.getElementById("bgMusic");

document.addEventListener("click", () => {
  music.play();
}, { once: true });