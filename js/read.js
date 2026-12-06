let slideIndex = 1;
const slides = document.querySelectorAll('.mySlides');
const count = document.querySelector('.reader-count');

function plusSlides(direction) {
  showSlides(slideIndex + direction);
}

function showSlides(page) {
  slideIndex = Math.max(1, Math.min(page, slides.length));
  slides.forEach(function (slide, index) {
    slide.style.display = index === slideIndex - 1 ? 'block' : 'none';
    const image = slide.querySelector('img');
    image.alt = 'Magazine page ' + (index + 1) + ' of ' + slides.length;
    if (index > 0) image.loading = 'lazy';
  });
  count.textContent = 'PAGE ' + slideIndex + ' / ' + slides.length;
  document.querySelector('.prev').disabled = slideIndex === 1;
  document.querySelector('.next').disabled = slideIndex === slides.length;
}

document.addEventListener('keydown', function (event) {
  if (event.key === 'ArrowRight') plusSlides(1);
  if (event.key === 'ArrowLeft') plusSlides(-1);
});

showSlides(slideIndex);
