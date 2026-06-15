const slides = Array.from(document.querySelectorAll('.slide'));
const nextBtn = document.getElementById('nextBtn');
const prevBtn = document.getElementById('prevBtn');
const slideNumber = document.getElementById('slideNumber');
const slideTotal = document.getElementById('slideTotal');
const progressBar = document.getElementById('progressBar');

let currentSlide = 0;
slideTotal.textContent = String(slides.length).padStart(2, '0');

function updateDeck(direction = 1) {
  slides.forEach((slide, index) => {
    slide.classList.remove('active', 'prev');
    if (index < currentSlide) slide.classList.add('prev');
    if (index === currentSlide) slide.classList.add('active');
  });

  slideNumber.textContent = String(currentSlide + 1).padStart(2, '0');
  progressBar.style.width = `${((currentSlide + 1) / slides.length) * 100}%`;
  prevBtn.disabled = currentSlide === 0;
  nextBtn.disabled = currentSlide === slides.length - 1;

  const title = slides[currentSlide].dataset.title || `Slide ${currentSlide + 1}`;
  document.title = `${String(currentSlide + 1).padStart(2, '0')} — ${title} | EasyOrder`;
}

function nextSlide() {
  if (currentSlide < slides.length - 1) {
    currentSlide += 1;
    updateDeck(1);
  }
}

function prevSlide() {
  if (currentSlide > 0) {
    currentSlide -= 1;
    updateDeck(-1);
  }
}

nextBtn.addEventListener('click', nextSlide);
prevBtn.addEventListener('click', prevSlide);

document.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowRight' || event.key === 'PageDown' || event.key === ' ') nextSlide();
  if (event.key === 'ArrowLeft' || event.key === 'PageUp') prevSlide();
  if (event.key === 'Home') { currentSlide = 0; updateDeck(); }
  if (event.key === 'End') { currentSlide = slides.length - 1; updateDeck(); }
});

let touchStartX = 0;
document.addEventListener('touchstart', (event) => {
  touchStartX = event.changedTouches[0].screenX;
}, { passive: true });

document.addEventListener('touchend', (event) => {
  const touchEndX = event.changedTouches[0].screenX;
  const delta = touchEndX - touchStartX;
  if (Math.abs(delta) > 60) {
    delta < 0 ? nextSlide() : prevSlide();
  }
}, { passive: true });

updateDeck();
