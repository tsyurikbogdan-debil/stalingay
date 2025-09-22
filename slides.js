const track = document.getElementById('sliderTrack');
let index = 0;

function moveSlide(direction) {
  const slides = document.querySelectorAll('.slide');
  const slideCount = slides.length;
  const visibleSlides = window.innerWidth < 768 ? 1 : window.innerWidth < 1024 ? 2 : 3;
  const maxIndex = Math.ceil(slideCount / visibleSlides) - 1;

  index += direction;
  if (index < 0) index = 0;
  if (index > maxIndex) index = maxIndex;

  const slideWidth = slides[0].clientWidth + 0;
  track.style.transform = `translateX(-${index * slideWidth * visibleSlides}px)`;
}

window.addEventListener('resize', () => {
  index = 0;
  track.style.transform = `translateX(0)`;
});