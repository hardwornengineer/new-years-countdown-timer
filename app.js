// Target: midnight Jan 1 of the next year
function getNextNewYear() {
  const now = new Date();
  return new Date(now.getFullYear() + 1, 0, 1, 0, 0, 0, 0);
}

const target = getNextNewYear();

document.getElementById('target-year').textContent = target.getFullYear();

// Starfield
const starsEl = document.getElementById('stars');
for (let i = 0; i < 120; i++) {
  const star = document.createElement('div');
  star.className = 'star';
  const size = Math.random() * 3 + 1;
  star.style.width = `${size}px`;
  star.style.height = `${size}px`;
  star.style.left = `${Math.random() * 100}%`;
  star.style.top = `${Math.random() * 100}%`;
  star.style.setProperty('--dur', `${Math.random() * 3 + 1.5}s`);
  star.style.animationDelay = `${Math.random() * 3}s`;
  starsEl.appendChild(star);
}

// Countdown
const daysEl = document.getElementById('days');
const hoursEl = document.getElementById('hours');
const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');
const millenniumEl = document.getElementById('millennium-text');
const countdownEl = document.getElementById('countdown');
const celebrationEl = document.getElementById('celebration');

function pad(n) {
  return String(n).padStart(2, '0');
}

function updateMillennium() {
  const now = new Date();
  const yearsSince = now.getFullYear() - 2000;
  millenniumEl.innerHTML = `<span class="year-count">${yearsSince}</span> years since the last millennium`;
}

let celebrated = false;

function tick() {
  const now = new Date();
  const diff = target - now;

  if (diff <= 0 && !celebrated) {
    celebrated = true;
    celebrationEl.classList.remove('hidden');
    launchFireworks();
    return;
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  daysEl.textContent = pad(days);
  hoursEl.textContent = pad(hours);
  minutesEl.textContent = pad(minutes);
  secondsEl.textContent = pad(seconds);

  updateMillennium();
}

// Fireworks on midnight
function launchFireworks() {
  const container = document.getElementById('fireworks');
  const colors = ['#ffd700', '#ff6b6b', '#4ecdc4', '#c0c0c0', '#ff9ff3', '#fff'];

  function burst() {
    const cx = Math.random() * window.innerWidth;
    const cy = Math.random() * window.innerHeight * 0.6 + window.innerHeight * 0.1;

    for (let i = 0; i < 30; i++) {
      const p = document.createElement('div');
      p.className = 'firework';
      p.style.left = `${cx}px`;
      p.style.top = `${cy}px`;
      p.style.background = colors[Math.floor(Math.random() * colors.length)];
      const angle = (Math.PI * 2 * i) / 30;
      const dist = Math.random() * 120 + 60;
      p.style.setProperty('--tx', `${Math.cos(angle) * dist}px`);
      p.style.setProperty('--ty', `${Math.sin(angle) * dist}px`);
      p.style.animationDelay = `${Math.random() * 0.3}s`;
      container.appendChild(p);
      setTimeout(() => p.remove(), 1500);
    }
  }

  setInterval(burst, 600);
  burst();
}

tick();
setInterval(tick, 1000);
