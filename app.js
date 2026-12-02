// Theme toggle (Dark / Light)
const htmlEl = document.documentElement;
const themeBtns = document.querySelectorAll(".theme-btn");

function setTheme(mode) {
  htmlEl.classList.toggle("light", mode === "light");
  htmlEl.classList.toggle("dark", mode !== "light");
  themeBtns.forEach((btn) => btn.classList.toggle("active", btn.dataset.theme === mode));
  localStorage.setItem("ap0f-theme", mode);
}

const savedTheme = localStorage.getItem("ap0f-theme") || "dark";
setTheme(savedTheme);
themeBtns.forEach((btn) => btn.addEventListener("click", () => setTheme(btn.dataset.theme)));

// Click burst FX
document.addEventListener("click", (e) => {
  const fx = document.createElement("span");
  fx.className = "ow-click-fx";
  fx.style.left = `${e.clientX}px`;
  fx.style.top = `${e.clientY}px`;
  document.body.appendChild(fx);
  setTimeout(() => fx.remove(), 270);
});

// Toast & Copy-to-clipboard
const toastWrap = document.getElementById("toast-wrap");
function showToast(msg) {
  const el = document.createElement("div");
  el.className = "toast-item";
  el.textContent = msg;
  toastWrap.appendChild(el);
  setTimeout(() => el.remove(), 2000);
}

document.querySelectorAll("[data-copy]").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const val = btn.dataset.copy;
    try {
      await navigator.clipboard.writeText(val);
      showToast(`Copied: ${val}`);
    } catch {
      showToast(`Handle: ${val}`);
    }
  });
});

// Live UTC Clock & On-Page Timer
const utcEl = document.getElementById("utc-clock");
const timerEl = document.getElementById("page-timer");
let secondsOnPage = 0;

function pad(n) {
  return String(n).padStart(2, "0");
}

setInterval(() => {
  const now = new Date();
  utcEl.textContent = `UTC ${pad(now.getUTCHours())}:${pad(now.getUTCMinutes())}:${pad(now.getUTCSeconds())}`;
  secondsOnPage++;
  timerEl.textContent = `on page ${pad(Math.floor(secondsOnPage / 60))}:${pad(secondsOnPage % 60)}`;
}, 1000);

// Back to Top button
const topBtn = document.getElementById("top-btn");
window.addEventListener("scroll", () => {
  topBtn.classList.toggle("show", window.scrollY > 260);
});
topBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// Floating Audio Deck (Demo timer + visualizer state)
const ampDeck = document.getElementById("amp-deck");
const ampBody = document.getElementById("amp-body");
const ampMin = document.getElementById("amp-min");
const ampPlay = document.getElementById("amp-play");
const ampStop = document.getElementById("amp-stop");
const ampBadge = document.getElementById("amp-badge");
const ampTime = document.getElementById("amp-time");

let ampSeconds = 0;
let ampInterval = null;

ampMin.addEventListener("click", () => {
  ampBody.classList.toggle("hidden");
  ampMin.textContent = ampBody.classList.contains("hidden") ? "+" : "_";
});

ampPlay.addEventListener("click", () => {
  const playing = ampDeck.dataset.state === "playing";
  if (playing) {
    ampDeck.dataset.state = "paused";
    ampPlay.textContent = "▶";
    ampBadge.textContent = "PAUSED";
    clearInterval(ampInterval);
  } else {
    ampDeck.dataset.state = "playing";
    ampPlay.textContent = "❚❚";
    ampBadge.textContent = "PLAYING";
    ampInterval = setInterval(() => {
      ampSeconds++;
      ampTime.textContent = `${pad(Math.floor(ampSeconds / 60))}:${pad(ampSeconds % 60)}`;
    }, 1000);
  }
});

ampStop.addEventListener("click", () => {
  ampDeck.dataset.state = "paused";
  ampPlay.textContent = "▶";
  ampBadge.textContent = "READY";
  ampSeconds = 0;
  ampTime.textContent = "00:00";
  clearInterval(ampInterval);
});
