// === Variables ===
const music = document.getElementById('music');
const confirmBtn = document.getElementById('confirmBtn');
const thankyou = document.getElementById('thankyou');
const confettiCanvas = document.getElementById('confetti');

// === Música automática (opcional) ===
music.volume = 0.4;
music.play().catch(() => {});

// === Confirmación con efecto ===
confirmBtn.addEventListener('click', () => {
  thankyou.style.display = 'flex';
  launchConfetti();
  playBellSound();
  setTimeout(() => {
    thankyou.style.display = 'none';
  }, 6000); // mensaje visible 6 segundos
});

// === Confetti ===
const ctx = confettiCanvas.getContext('2d');
let confettis = [];

function launchConfetti() {
  const colors = ['#ffae00', '#ff66c4', '#00c8ff', '#ffffff'];
  confettis = [];
  for (let i = 0; i < 250; i++) {
    confettis.push({
      x: Math.random() * innerWidth,
      y: Math.random() * innerHeight - innerHeight,
      size: Math.random() * 8 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      speed: Math.random() * 3 + 2,
      angle: Math.random() * Math.PI * 2
    });
  }
}

function drawConfetti() {
  ctx.clearRect(0, 0, innerWidth, innerHeight);
  confettis.forEach((p) => {
    p.y += p.speed;
    p.x += Math.sin(p.angle);
    if (p.y > innerHeight) p.y = -10;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size / 2, 0, Math.PI * 2);
    ctx.fillStyle = p.color;
    ctx.fill();
  });
  requestAnimationFrame(drawConfetti);
}
drawConfetti();

// === Sonido de campanitas ===
function playBellSound() {
  const bell = new Audio("https://cdn.pixabay.com/download/audio/2021/11/24/audio_c6d4a2d206.mp3?filename=christmas-bells-115415.mp3");
  bell.volume = 0.6;
  bell.play();
}

// === Partículas doradas animadas ===
const stars = document.createElement('canvas');
stars.style.position = 'fixed';
stars.style.inset = '0';
stars.style.pointerEvents = 'none';
stars.style.zIndex = '-1';
document.body.appendChild(stars);

const sctx = stars.getContext('2d');
let starList = [];
const numStars = 100;

function initStars() {
  stars.width = innerWidth;
  stars.height = innerHeight;
  starList = [];
  for (let i = 0; i < numStars; i++) {
    starList.push({
      x: Math.random() * innerWidth,
      y: Math.random() * innerHeight,
      radius: Math.random() * 2,
      alpha: Math.random() * 0.5 + 0.3,
      speed: Math.random() * 0.3 + 0.1
    });
  }
}

function animateStars() {
  sctx.clearRect(0, 0, innerWidth, innerHeight);
  sctx.fillStyle = "#ffd700";
  starList.forEach(star => {
    sctx.globalAlpha = star.alpha;
    sctx.beginPath();
    sctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
    sctx.fill();
    star.y += star.speed;
    if (star.y > innerHeight) star.y = 0;
  });
  requestAnimationFrame(animateStars);
}

initStars();
animateStars();
window.addEventListener('resize', initStars);
