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

// Scroll Spy: update URL hash (#overview, #focus, #projects, #links) on scroll
const spySections = document.querySelectorAll(".spy-section");
let currentHash = window.location.hash;

const spyObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const nextHash = `#${entry.target.id}`;
        if (currentHash !== nextHash) {
          currentHash = nextHash;
          history.replaceState(null, "", nextHash);
        }
      }
    });
  },
  { rootMargin: "-25% 0px -55% 0px", threshold: 0 }
);

spySections.forEach((sec) => spyObserver.observe(sec));

// Back to Top button
const topBtn = document.getElementById("top-btn");
window.addEventListener("scroll", () => {
  topBtn.classList.toggle("show", window.scrollY > 260);
});
topBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// Floating Real MP3 Audio Deck (BOZO.AMP style: Autoplay + Continuous Loop + Volume)
const ampDeck = document.getElementById("amp-deck");
const ampBody = document.getElementById("amp-body");
const ampMin = document.getElementById("amp-min");
const ampPlay = document.getElementById("amp-play");
const ampStop = document.getElementById("amp-stop");
const ampRew = document.getElementById("amp-rew");
const ampFwd = document.getElementById("amp-fwd");
const ampMute = document.getElementById("amp-mute");
const ampSeek = document.getElementById("amp-seek");
const ampVol = document.getElementById("amp-vol");
const ampVolPct = document.getElementById("amp-vol-pct");
const ampBadge = document.getElementById("amp-badge");
const ampTime = document.getElementById("amp-time");
const ampDur = document.getElementById("amp-dur");
const audio = document.getElementById("amp-audio");

audio.loop = false;
audio.volume = 0.8;
let userStopped = false;

audio.addEventListener("ended", () => {
  setPlayingUI(false);
  ampBadge.textContent = "ENDED";
});

function setPlayingUI(isPlaying) {
  ampDeck.dataset.state = isPlaying ? "playing" : "paused";
  ampPlay.textContent = isPlaying ? "❚❚" : "▶";
  ampBadge.textContent = isPlaying ? "PLAYING" : "PAUSED";
}

const AUTOPLAY_EVENTS = ["pointerdown", "keydown", "touchstart", "scroll", "wheel"];

function removeAutoplayListeners() {
  AUTOPLAY_EVENTS.forEach((evt) => {
    document.removeEventListener(evt, onFirstInteraction, true);
    window.removeEventListener(evt, onFirstInteraction, true);
  });
}

function onFirstInteraction() {
  if (userStopped) {
    removeAutoplayListeners();
    return;
  }
  if (audio.muted) {
    audio.muted = false;
    ampMute.textContent = "🔊";
  }
  if (audio.paused) {
    audio.play().then(() => {
      setPlayingUI(true);
      removeAutoplayListeners();
    }).catch(() => {});
  } else {
    removeAutoplayListeners();
  }
}

function tryAutoplay() {
  if (userStopped || !audio.paused) return;
  audio.play().then(() => {
    setPlayingUI(true);
    removeAutoplayListeners();
  }).catch(() => {
    // Fallback: browsers allow muted autoplay on load; unmute on first interaction
    audio.muted = true;
    ampMute.textContent = "🔇";
    audio.play().then(() => {
      setPlayingUI(true);
    }).catch(() => {});
  });
}

AUTOPLAY_EVENTS.forEach((evt) => {
  document.addEventListener(evt, onFirstInteraction, { capture: true, passive: true });
  if (evt === "scroll") {
    window.addEventListener(evt, onFirstInteraction, { capture: true, passive: true });
  }
});

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", tryAutoplay);
} else {
  tryAutoplay();
}
window.addEventListener("load", () => {
  tryAutoplay();
  setTimeout(tryAutoplay, 600);
});

ampMin.addEventListener("click", () => {
  ampBody.classList.toggle("hidden");
  ampMin.textContent = ampBody.classList.contains("hidden") ? "+" : "_";
});

ampPlay.addEventListener("click", (e) => {
  e.stopPropagation();
  if (audio.paused) {
    userStopped = false;
    audio.play().then(() => setPlayingUI(true)).catch(() => {});
  } else {
    userStopped = true;
    audio.pause();
    setPlayingUI(false);
  }
});

ampStop.addEventListener("click", (e) => {
  e.stopPropagation();
  userStopped = true;
  audio.pause();
  audio.currentTime = 0;
  setPlayingUI(false);
  ampBadge.textContent = "STOPPED";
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

ampVol.addEventListener("input", () => {
  const v = Number(ampVol.value);
  audio.volume = v / 100;
  audio.muted = v === 0;
  ampMute.textContent = audio.muted ? "🔇" : "🔊";
  ampVolPct.textContent = `${v}%`;
});

audio.addEventListener("loadedmetadata", () => {
  ampDur.textContent = fmtTime(audio.duration);
});

let isSeeking = false;
let seekLockUntil = 0;

function applySeek() {
  if (!Number.isFinite(audio.duration) || audio.duration <= 0) return;
  const target = (Number(ampSeek.value) / 100) * audio.duration;
  seekLockUntil = Date.now() + 700;
  try {
    if (typeof audio.fastSeek === "function") {
      audio.fastSeek(target);
    } else {
      audio.currentTime = target;
    }
  } catch {
    audio.currentTime = target;
  }
  ampTime.textContent = fmtTime(target);
}

ampSeek.addEventListener("pointerdown", () => { isSeeking = true; });
ampSeek.addEventListener("touchstart", () => { isSeeking = true; }, { passive: true });
["pointerup", "touchend", "change"].forEach((evt) => {
  ampSeek.addEventListener(evt, () => {
    applySeek();
    isSeeking = false;
  });
});

ampSeek.addEventListener("input", () => {
  if (Number.isFinite(audio.duration) && audio.duration > 0) {
    const target = (Number(ampSeek.value) / 100) * audio.duration;
    ampTime.textContent = fmtTime(target);
  }
});

audio.addEventListener("seeked", () => {
  isSeeking = false;
  seekLockUntil = 0;
});

audio.addEventListener("timeupdate", () => {
  if (isSeeking || Date.now() < seekLockUntil) return;
  ampTime.textContent = fmtTime(audio.currentTime);
  if (Number.isFinite(audio.duration) && audio.duration > 0) {
    ampDur.textContent = fmtTime(audio.duration);
    ampSeek.value = (audio.currentTime / audio.duration) * 100;
  }
});
