const cards = Array.from(document.querySelectorAll(".card"));
const storyGrid = document.querySelector(".story-grid");
const dotsContainer = document.querySelector(".dots");
const slideNumber = document.getElementById("slideNumber");
const progressFill = document.getElementById("progressFill");
let currentSlide = 0;

function showToast(message, type = "") {
  const toast = document.getElementById("wishToast");
  toast.textContent = message;
  toast.className = `wish-toast show ${type}`.trim();
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => {
    toast.className = "wish-toast";
  }, 1800);
}

function highlightCard(card) {
  if (!card) return;
  card.classList.remove("is-highlighted");
  void card.offsetWidth;
  card.classList.add("is-highlighted");
  window.setTimeout(() => card.classList.remove("is-highlighted"), 1200);
}

function getNextNewYear(now = new Date()) {
  return new Date(now.getFullYear() + 1, 0, 1);
}

let nextYear = getNextNewYear();

function updateCountdown() {
  const now = new Date();
  if (now >= nextYear) nextYear = getNextNewYear(now);
  const distance = nextYear - now;
  const days = Math.floor(distance / 86400000);
  const hours = Math.floor((distance / 3600000) % 24);
  const minutes = Math.floor((distance / 60000) % 60);
  const seconds = Math.floor((distance / 1000) % 60);
  document.getElementById("days").textContent = String(days).padStart(2, "0");
  document.getElementById("hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
  document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
}
updateCountdown();
setInterval(updateCountdown, 1000);

const memoryPhotos = Array.from(document.querySelectorAll(".memory-photo"));
const photoDialog = document.getElementById("photoDialog");
const dialogPhoto = document.getElementById("dialogPhoto");
const dialogCaption = document.getElementById("dialogCaption");
let activePhoto = 0;
let dialogPhotos = [];

function openPhotoDialog(photos, index) {
  dialogPhotos = photos;
  showDialogPhoto(index);
  if (!photoDialog.open) photoDialog.showModal();
}

function showDialogPhoto(index) {
  if (!dialogPhotos.length) return;
  activePhoto = (index + dialogPhotos.length) % dialogPhotos.length;
  const photo = dialogPhotos[activePhoto];
  dialogPhoto.src = photo.src;
  dialogPhoto.alt = photo.alt;
  dialogCaption.textContent = photo.caption;
}

function showMemoryPhoto(index) {
  const photos = memoryPhotos.map((button) => {
    const image = button.querySelector("img");
    const label = button.querySelector("span");
    return {
      src: image.src,
      alt: image.alt,
      caption: label?.textContent.trim() || image.alt,
    };
  });
  openPhotoDialog(photos, index);
}

memoryPhotos.forEach((button, index) => {
  button.addEventListener("click", () => {
    showMemoryPhoto(index);
  });
});

document.getElementById("photoClose").addEventListener("click", () => photoDialog.close());
document.getElementById("photoPrevious").addEventListener("click", () => showDialogPhoto(activePhoto - 1));
document.getElementById("photoNext").addEventListener("click", () => showDialogPhoto(activePhoto + 1));
photoDialog.addEventListener("click", (event) => {
  if (event.target === photoDialog) photoDialog.close();
});

const slide7Photos = [
  {
    src: "images/slide7-new-1.jfif",
    alt: "A happy memory with Bea/Savi",
    caption: "You make every moment fun",
  },
  {
    src: "images/slide7-new-2.jfif",
    alt: "Another sweet memory with Bea/Savi",
    caption: "My favorite person beside me",
  },
];

document.querySelectorAll("[data-slide7-photo]").forEach((button) => {
  button.addEventListener("click", () => {
    const index = Number(button.dataset.slide7Photo);
    openPhotoDialog(slide7Photos, index);
  });
});

const slide8Photos = [
  { src: "images/slide8-1.jfif", alt: "A sweet selfie", caption: "One of my favorite smiles" },
  { src: "images/slide8-2.jfif", alt: "Bea/Savi at the beach", caption: "A peaceful day by the sea" },
  { src: "images/kyle69.jfif", alt: "Bea/Savi at the beach", caption: "Another little moment worth keeping" },
  { src: "images/slide8-4.jfif", alt: "Bea/Savi with medals", caption: "So proud of you" },
];

document.querySelectorAll("[data-slide8-photo]").forEach((button) => {
  button.addEventListener("click", () => {
    const index = Number(button.dataset.slide8Photo);
    openPhotoDialog(slide8Photos, index);
  });
});

const voiceAudio = document.getElementById("voiceAudio");
const voicePlay = document.getElementById("voicePlay");
const voiceIcon = document.querySelector(".voice-play-icon");
const voiceProgress = document.getElementById("voiceProgress");
const voiceTime = document.getElementById("voiceTime");
const voiceWave = document.getElementById("voiceWave");

const wavePattern = [16, 24, 12, 30, 20, 34, 18, 26, 38, 22, 15, 28, 36, 20, 30, 14, 24, 34, 18, 28, 16, 32, 24, 38, 20, 14, 27, 33, 19, 25, 12, 30, 22, 35, 17, 26, 14, 20];
voiceWave.innerHTML = wavePattern.map((height) => `<i style="height:${height}px"></i>`).join("");
const waveBars = Array.from(voiceWave.children);

function formatVoiceTime(seconds) {
  if (!Number.isFinite(seconds)) return "0:00";
  const minutes = Math.floor(seconds / 60);
  const remainder = Math.floor(seconds % 60);
  return `${minutes}:${String(remainder).padStart(2, "0")}`;
}

voicePlay.addEventListener("click", async () => {
  if (voiceAudio.paused) {
    try {
      await voiceAudio.play();
    } catch {
      showToast("Tap again to play the voice message");
      return;
    }
  } else {
    voiceAudio.pause();
  }
});

voiceAudio.addEventListener("play", () => {
  voicePlay.setAttribute("aria-pressed", "true");
  voiceIcon.textContent = "Ⅱ";
});

voiceAudio.addEventListener("pause", () => {
  voicePlay.setAttribute("aria-pressed", "false");
  voiceIcon.textContent = "▶";
});

voiceAudio.addEventListener("loadedmetadata", () => {
  voiceTime.textContent = formatVoiceTime(voiceAudio.duration);
});

voiceAudio.addEventListener("timeupdate", () => {
  const duration = voiceAudio.duration || 0;
  const progress = duration ? (voiceAudio.currentTime / duration) * 100 : 0;
  voiceProgress.value = String(progress);
  voiceTime.textContent = `${formatVoiceTime(voiceAudio.currentTime)} / ${formatVoiceTime(duration)}`;
  const playedBars = Math.round((progress / 100) * waveBars.length);
  waveBars.forEach((bar, index) => bar.classList.toggle("played", index < playedBars));
});

voiceProgress.addEventListener("input", () => {
  if (voiceAudio.duration) {
    voiceAudio.currentTime = (Number(voiceProgress.value) / 100) * voiceAudio.duration;
  }
});

document.querySelector("[data-next]").addEventListener("click", () => {
  showSlide(2);
});

document.querySelectorAll(".mini-button").forEach((button) => {
  if (!button.hasAttribute("data-next")) {
    button.addEventListener("click", () => showToast("Explore the next moment"));
  }
});

document.getElementById("closeButton").addEventListener("click", () => {
  showSlide(currentSlide - 1);
});

document.getElementById("nextButton").addEventListener("click", () => {
  showSlide(currentSlide + 1);
});

const envelopeButton = document.getElementById("envelopeButton");
const longLetter = document.getElementById("longLetter");
const letterClose = document.getElementById("letterClose");

function openLongLetter() {
  longLetter.classList.add("open");
  longLetter.setAttribute("aria-hidden", "false");
  envelopeButton.setAttribute("aria-expanded", "true");
  letterClose.focus();
}

function closeLongLetter() {
  longLetter.classList.remove("open");
  longLetter.setAttribute("aria-hidden", "true");
  envelopeButton.setAttribute("aria-expanded", "false");
  envelopeButton.focus();
}

envelopeButton.addEventListener("click", openLongLetter);
letterClose.addEventListener("click", closeLongLetter);
longLetter.addEventListener("click", (event) => {
  if (event.target === longLetter) closeLongLetter();
});

const slide9Video = document.getElementById("slide9Video");
const slide9Play = document.getElementById("slide9Play");

slide9Play.addEventListener("click", async () => {
  try {
    await slide9Video.play();
  } catch {
    showToast("Tap play again to start the video");
  }
});

slide9Video.addEventListener("play", () => slide9Play.classList.add("hidden"));
slide9Video.addEventListener("pause", () => {
  if (slide9Video.currentTime === 0) slide9Play.classList.remove("hidden");
});
slide9Video.addEventListener("ended", () => slide9Play.classList.remove("hidden"));

const dotButtons = cards.map((_, index) => {
  const dot = document.createElement("button");
  dot.type = "button";
  dot.setAttribute("aria-label", `Go to slide ${index + 1}`);
  dot.addEventListener("click", () => showSlide(index));
  dotsContainer.appendChild(dot);
  return dot;
});

function showSlide(index) {
  currentSlide = (index + cards.length) % cards.length;
  storyGrid.style.transform = `translateX(-${currentSlide * 100}%)`;
  dotButtons.forEach((dot, dotIndex) => dot.classList.toggle("active", dotIndex === currentSlide));
  slideNumber.textContent = String(currentSlide + 1).padStart(2, "0");
  progressFill.style.width = `${((currentSlide + 1) / cards.length) * 100}%`;
  highlightCard(cards[currentSlide]);
  showToast(`Slide ${currentSlide + 1} of ${cards.length}`);
}

document.addEventListener("keydown", (event) => {
  if (photoDialog.open) {
    if (event.key === "ArrowRight") showDialogPhoto(activePhoto + 1);
    if (event.key === "ArrowLeft") showDialogPhoto(activePhoto - 1);
    if (event.key === "Escape") photoDialog.close();
    return;
  }
  if (longLetter.classList.contains("open")) {
    if (event.key === "Escape") closeLongLetter();
    return;
  }
  if (event.target.matches("input, textarea, select")) return;
  if (event.key === "ArrowRight") showSlide(currentSlide + 1);
  if (event.key === "ArrowLeft") showSlide(currentSlide - 1);
  if (event.key === "Home") showSlide(0);
  if (event.key === "End") showSlide(cards.length - 1);
  if (event.key === "Escape") showSlide(0);
});

showSlide(0);
