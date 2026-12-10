// Website sections
const sections = ["welcome", "letter", "gallery", "secret", "final"]
  .map(id => document.getElementById(id));

// Change to a chosen section and scroll to the top.
function showSection(section) {
  sections.forEach(item => item.classList.add("hidden"));
  section.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.getElementById("openButton").addEventListener("click", () => {
  showSection(document.getElementById("letter"));
});

document.getElementById("galleryButton").addEventListener("click", () => {
  showSection(document.getElementById("gallery"));
});

document.getElementById("secretButton").addEventListener("click", () => {
  showSection(document.getElementById("secret"));
});

// This PIN is a playful barrier only. It is visible in the website's source code,
// so it should not be used to protect private or sensitive information.
const correctPin = "01222011";
const pinForm = document.getElementById("pinForm");
const pinInput = document.getElementById("pinInput");
const pinMessage = document.getElementById("pinMessage");

pinForm.addEventListener("submit", event => {
  event.preventDefault();
  if (pinInput.value === correctPin) {
    pinMessage.textContent = "Unlocked! Here's your surprise ♡";
    pinMessage.classList.remove("wrong");
    window.setTimeout(() => showSection(document.getElementById("final")), 550);
  } else {
    pinMessage.textContent = "Not quite! Try our special date again ♡";
    pinMessage.classList.add("wrong");
    pinInput.value = "";
    pinInput.focus();
  }
});

// Music player: browsers require a visitor interaction before audio can play.
const music = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");

musicButton.addEventListener("click", async () => {
  if (music.paused) {
    try {
      await music.play();
      musicButton.textContent = "Ⅱ";
      musicButton.setAttribute("aria-label", "Pause music");
    } catch (error) {
      musicButton.textContent = "!";
      musicButton.setAttribute("aria-label", "Music could not play");
      console.error("Music playback failed. Check the MP3 file path.", error);
    }
  } else {
    music.pause();
    musicButton.textContent = "▶";
    musicButton.setAttribute("aria-label", "Play music");
  }
});

music.addEventListener("ended", () => {
  musicButton.textContent = "▶";
  musicButton.setAttribute("aria-label", "Play music");
});

// Countdown to 22 January 2028, using the visitor's local time.
const targetDate = new Date(2028, 0, 22, 0, 0, 0);

function updateCountdown() {
  const difference = targetDate.getTime() - Date.now();
  const values = {
    days: Math.max(0, Math.floor(difference / (1000 * 60 * 60 * 24))),
    hours: Math.max(0, Math.floor((difference / (1000 * 60 * 60)) % 24)),
    minutes: Math.max(0, Math.floor((difference / (1000 * 60)) % 60)),
    seconds: Math.max(0, Math.floor((difference / 1000) % 60))
  };

  Object.entries(values).forEach(([id, value]) => {
    document.getElementById(id).textContent = String(value).padStart(2, "0");
  });

  if (difference <= 0) {
    document.getElementById("countdownNote").textContent = "The special day is here! ♡";
  }
}
updateCountdown();
window.setInterval(updateCountdown, 1000);

// Floating hearts in the background.
const heartsContainer = document.getElementById("hearts");

function createHeart() {
  const heart = document.createElement("span");
  heart.classList.add("heart");
  heart.textContent = "♥";
  heart.style.left = Math.random() * 100 + "%";
  heart.style.fontSize = (12 + Math.random() * 20) + "px";
  heart.style.animationDuration = (5 + Math.random() * 5) + "s";
  heartsContainer.appendChild(heart);
  window.setTimeout(() => heart.remove(), 10000);
}
window.setInterval(createHeart, 650);
