// Smooth scroll to target section and update active nav link
function smoothScroll(e) {
  e.preventDefault();

  const targetId = this.getAttribute('href');
  const targetSection = document.querySelector(targetId);

  if (targetSection) {
    targetSection.scrollIntoView({ behavior: 'smooth' });
  }

  document.querySelectorAll('.nav-link').forEach(function (link) {
    link.classList.remove('active');
  });
  this.classList.add('active');
}

document.querySelectorAll('.nav-link').forEach(function (link) {
  link.addEventListener('click', smoothScroll);
});

// Toggle expand/collapse on learning cards
function toggleCard() {
  const card = this.closest('.card');
  card.classList.toggle('is-expanded');
}

document.querySelectorAll('.card-header').forEach(function (header) {
  header.addEventListener('click', toggleCard);
});

// Audio player controls: play/pause, switch tracks, update progress
const audio = document.getElementById('audio-source');
const playBtn = document.querySelector('.play-btn');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');
const progressFill = document.querySelector('.progress-fill');
const trackTitle = document.querySelector('.track-title');

const tracks = [
  { title: 'Satie — Gymnopédie No. 1', src: 'https://upload.wikimedia.org/wikipedia/commons/9/9d/Gymnopedie_No._1..ogg' },
  { title: 'Bach — Prelude in C Major', src: 'https://upload.wikimedia.org/wikipedia/commons/2/24/JS_Bach_-_Well_Tempered_Clavier_-_Prelude_in_Fugue_No.1_in_C_major.ogg' },
  { title: 'Beethoven — Für Elise', src: 'https://upload.wikimedia.org/wikipedia/commons/6/6c/FurElise.ogg' }
];

const playIcon = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='32' height='32' viewBox='0 0 24 24' fill='%233D2B1F'%3E%3Cpolygon points='5 3 19 12 5 21'/%3E%3C/svg%3E";
const pauseIcon = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='32' height='32' viewBox='0 0 24 24' fill='%233D2B1F'%3E%3Crect x='5' y='3' width='4' height='18'/%3E%3Crect x='15' y='3' width='4' height='18'/%3E%3C/svg%3E";

let currentTrack = 0;

// Set initial track source
if (audio && tracks.length > 0) {
  audio.src = tracks[currentTrack].src;
  trackTitle.textContent = tracks[currentTrack].title;
}

// Log audio errors
audio.onerror = function () {
  console.log('Audio failed to load:', audio.src);
  trackTitle.textContent = 'Audio unavailable — try refreshing';
};

function togglePlay() {
  const img = playBtn.querySelector('img');
  if (audio.paused) {
    audio.play().catch(function (err) {
      console.log('Audio play failed:', err);
    });
    img.src = pauseIcon;
    playBtn.setAttribute('aria-label', 'Pause');
  } else {
    audio.pause();
    img.src = playIcon;
    playBtn.setAttribute('aria-label', 'Play');
  }
}

function switchTrack(direction) {
  currentTrack = (currentTrack + direction + tracks.length) % tracks.length;
  audio.src = tracks[currentTrack].src;
  trackTitle.textContent = tracks[currentTrack].title;
  progressFill.style.width = '0%';

  if (playBtn.classList.contains('is-playing')) {
    audio.play();
  }
}

function updateProgress() {
  if (audio.duration) {
    const percent = (audio.currentTime / audio.duration) * 100;
    progressFill.style.width = percent + '%';
  }
}

if (playBtn) playBtn.addEventListener('click', togglePlay);
if (prevBtn) prevBtn.addEventListener('click', function () { switchTrack(-1); });
if (nextBtn) nextBtn.addEventListener('click', function () { switchTrack(1); });
if (audio) audio.addEventListener('timeupdate', updateProgress);

if (audio) {
  audio.addEventListener('ended', function () {
    currentTrack = (currentTrack + 1) % tracks.length;
    audio.src = tracks[currentTrack].src;
    trackTitle.textContent = tracks[currentTrack].title;
    progressFill.style.width = '0%';
    playBtn.querySelector('img').src = playIcon;
    playBtn.setAttribute('aria-label', 'Play');
  });
}

// Fade in sections as they scroll into view
function handleIntersect(entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}

function observeSections() {
  const observer = new IntersectionObserver(handleIntersect, { threshold: 0.15 });
  document.querySelectorAll('.fade-in').forEach(function (section) {
    observer.observe(section);
  });
}

observeSections();
