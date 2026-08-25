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
  { title: 'C Major Scale', src: 'audio/c-major-scale.mp3' },
  { title: 'Twinkle Twinkle', src: 'audio/twinkle-twinkle.mp3' },
  { title: 'Ode to Joy', src: 'audio/ode-to-joy.mp3' }
];

let currentTrack = 0;

function togglePlay() {
  if (audio.paused) {
    audio.play();
    playBtn.classList.add('is-playing');
  } else {
    audio.pause();
    playBtn.classList.remove('is-playing');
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

playBtn.addEventListener('click', togglePlay);
prevBtn.addEventListener('click', function () { switchTrack(-1); });
nextBtn.addEventListener('click', function () { switchTrack(1); });
audio.addEventListener('timeupdate', updateProgress);

audio.addEventListener('ended', function () {
  playBtn.classList.remove('is-playing');
  progressFill.style.width = '0%';
  currentTrack = (currentTrack + 1) % tracks.length;
  audio.src = tracks[currentTrack].src;
  trackTitle.textContent = tracks[currentTrack].title;
});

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
