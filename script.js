// Normalise une chaîne : majuscules, sans accents, sans espaces superflus
function normalize(str) {
  return str
    .toUpperCase()
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

// Vérifie la réponse d'une énigme.
// answers = tableau de réponses valides (normalisées en interne)
function checkAnswer(inputId, feedbackId, answers, nextUrl) {
  const input = document.getElementById(inputId);
  const feedback = document.getElementById(feedbackId);
  const val = normalize(input.value);
  const ok = answers.some(a => normalize(a) === val);

  if (ok) {
    feedback.textContent = "✓ Correct. Redirection…";
    feedback.className = "feedback ok";
    input.disabled = true;
    localStorage.setItem("defi_progress", nextUrl.replace(".html",""));
    setTimeout(() => { window.location.href = nextUrl; }, 900);
  } else {
    feedback.textContent = "✗ Ce n'est pas ça. Réessaie.";
    feedback.className = "feedback err";
  }
}

function bindEnter(inputId, cb) {
  document.getElementById(inputId).addEventListener("keydown", e => {
    if (e.key === "Enter") cb();
  });
}

// Petite pluie de pétales pour la page finale
function launchPetals() {
  const emojis = ["🌸", "❤️", "✨"];
  for (let i = 0; i < 40; i++) {
    setTimeout(() => {
      const p = document.createElement("div");
      p.className = "petal";
      p.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      p.style.left = Math.random() * 100 + "vw";
      p.style.animationDuration = (4 + Math.random() * 3) + "s";
      p.style.fontSize = (14 + Math.random() * 14) + "px";
      document.body.appendChild(p);
      setTimeout(() => p.remove(), 8000);
    }, i * 120);
  }
}

// ---------- Musique de fond, continue d'une page à l'autre ----------
function updateMusicIcon(muted) {
  const btn = document.getElementById("music-toggle");
  if (btn) btn.textContent = muted ? "🔇" : "🔊";
}

function toggleMusic() {
  const audio = document.getElementById("bgm");
  if (!audio) return;
  audio.muted = !audio.muted;
  localStorage.setItem("bgm_muted", audio.muted ? "1" : "0");
  updateMusicIcon(audio.muted);
}

function initMusic() {
  const audio = document.getElementById("bgm");
  if (!audio) return;

  const savedTime = parseFloat(localStorage.getItem("bgm_time") || "0");
  const muted = localStorage.getItem("bgm_muted") === "1";
  if (!isNaN(savedTime)) audio.currentTime = savedTime;
  audio.muted = muted;
  updateMusicIcon(muted);

  const tryPlay = () => audio.play().catch(() => {});
  tryPlay();
  // Si le navigateur bloque l'autoplay, on démarre au premier clic/toucher
  document.addEventListener("click", tryPlay, { once: true });
  document.addEventListener("touchstart", tryPlay, { once: true });

  setInterval(() => {
    localStorage.setItem("bgm_time", audio.currentTime);
  }, 1000);
  window.addEventListener("beforeunload", () => {
    localStorage.setItem("bgm_time", audio.currentTime);
  });
}
document.addEventListener("DOMContentLoaded", initMusic);
