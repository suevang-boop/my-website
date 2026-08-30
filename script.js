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
