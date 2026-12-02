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
      showToast(`Email: ${val}`);
    }
  });
});

// Live UTC Clock & On-Page Timer
const utcEl = document.getElementById("utc-clock");
const timerEl = document.getElementById("page-timer");
let secondsOnPage = 0;

function pad(n) {
  return String(Math.floor(n)).padStart(2, "0");
}

function fmtTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return "00:00";
  return `${pad(sec / 60)}:${pad(sec % 60)}`;
}

setInterval(() => {
  const now = new Date();
  utcEl.textContent = `UTC ${pad(now.getUTCHours())}:${pad(now.getUTCMinutes())}:${pad(now.getUTCSeconds())}`;
  secondsOnPage++;
  timerEl.textContent = `on page ${fmtTime(secondsOnPage)}`;
}, 1000);

// Back to Top button
const topBtn = document.getElementById("top-btn");
window.addEventListener("scroll", () => {
  topBtn.classList.toggle("show", window.scrollY > 260);
});
topBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// Floating Real MP3 Audio Deck (AP0F.AMP)
const ampDeck = document.getElementById("amp-deck");
const ampBody = document.getElementById("amp-body");
const ampMin = document.getElementById("amp-min");
const ampPlay = document.getElementById("amp-play");
const ampStop = document.getElementById("amp-stop");
const ampRew = document.getElementById("amp-rew");
const ampFwd = document.getElementById("amp-fwd");
const ampMute = document.getElementById("amp-mute");
const ampSeek = document.getElementById("amp-seek");
const ampBadge = document.getElementById("amp-badge");
const ampTime = document.getElementById("amp-time");
const audio = document.getElementById("amp-audio");

ampMin.addEventListener("click", () => {
  ampBody.classList.toggle("hidden");
  ampMin.textContent = ampBody.classList.contains("hidden") ? "+" : "_";
});

function setPlayingUI(isPlaying) {
  ampDeck.dataset.state = isPlaying ? "playing" : "paused";
  ampPlay.textContent = isPlaying ? "❚❚" : "▶";
  ampBadge.textContent = isPlaying ? "PLAYING" : "PAUSED";
}

ampPlay.addEventListener("click", () => {
  if (audio.paused) {
    audio.play().then(() => setPlayingUI(true)).catch(() => {});
  } else {
    audio.pause();
    setPlayingUI(false);
  }
});

ampStop.addEventListener("click", () => {
  audio.pause();
  audio.currentTime = 0;
  setPlayingUI(false);
  ampBadge.textContent = "READY";
  ampSeek.value = 0;
  ampTime.textContent = "00:00";
});

ampRew.addEventListener("click", () => {
  audio.currentTime = Math.max(0, audio.currentTime - 10);
});

ampFwd.addEventListener("click", () => {
  audio.currentTime = Math.min(audio.duration || 0, audio.currentTime + 10);
});

ampMute.addEventListener("click", () => {
  audio.muted = !audio.muted;
  ampMute.textContent = audio.muted ? "🔇" : "🔊";
});

audio.addEventListener("timeupdate", () => {
  ampTime.textContent = fmtTime(audio.currentTime);
  if (audio.duration) {
    ampSeek.value = (audio.currentTime / audio.duration) * 100;
  }
});

audio.addEventListener("ended", () => {
  setPlayingUI(false);
  ampBadge.textContent = "READY";
});

ampSeek.addEventListener("input", () => {
  if (audio.duration) {
    audio.currentTime = (ampSeek.value / 100) * audio.duration;
  }
});
