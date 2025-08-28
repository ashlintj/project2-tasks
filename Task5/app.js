const slides = document.querySelectorAll(".slide");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");
const dotsContainer = document.getElementById("dots");
const slider = document.getElementById("slider");

let currentIndex = 0;
let autoPlayInterval;
const intervalTime = 3000;
slides.forEach((_, i) => {
  const dot = document.createElement("span");
  if (i === 0) dot.classList.add("active");
  dotsContainer.appendChild(dot);
});
const dots = dotsContainer.querySelectorAll("span");
function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.toggle("active", i === index);
    dots[i].classList.toggle("active", i === index);
  });
  currentIndex = index;
}
function nextSlide() {
  let next = (currentIndex + 1) % slides.length;
  showSlide(next);
}
function prevSlide() {
  let prev = (currentIndex - 1 + slides.length) % slides.length;
  showSlide(prev);
}
function startAutoPlay() {
  autoPlayInterval = setInterval(nextSlide, intervalTime);
}
function stopAutoPlay() {
  clearInterval(autoPlayInterval);
}
nextBtn.addEventListener("click", nextSlide);
prevBtn.addEventListener("click", prevSlide);

dots.forEach((dot, i) => {
  dot.addEventListener("click", () => showSlide(i));
});
slider.addEventListener("mouseenter", stopAutoPlay);
slider.addEventListener("mouseleave", startAutoPlay);
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") nextSlide();
  if (e.key === "ArrowLeft") prevSlide();
});
let touchStartX = 0;
let touchEndX = 0;

slider.addEventListener("touchstart", (e) => {
  touchStartX = e.changedTouches[0].screenX;
});
slider.addEventListener("touchend", (e) => {
  touchEndX = e.changedTouches[0].screenX;
  if (touchEndX < touchStartX - 50) nextSlide();
  if (touchEndX > touchStartX + 50) prevSlide();
});
startAutoPlay();
