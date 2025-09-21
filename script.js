// Data Foto
const photos = [
  {src: "assets/images/Freya1.jpg", category: "nature"},
  {src: "assets/images/Freya2.jpg", category: "urban"},
  {src: "assets/images/Freya3.jpg", category: "people"},
  {src: "assets/images/Freya4.jpg", category: "nature"},
  {src: "assets/images/Freya5.jpg", category: "urban"},
  {src: "assets/images/Freya6.jpg", category: "people"},
];

// Elemen
const sliderImg = document.getElementById("slider-img");
const sliderText = document.getElementById("slider-text");
const sliderProgress = document.getElementById("slider-progress");
const galleryEl = document.getElementById("gallery");
const filterBtns = document.querySelectorAll(".filter-btn");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.querySelector(".lightbox-img");
const closeBtn = document.querySelector(".close");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const prevImgBtn = document.getElementById("prev-img");
const nextImgBtn = document.getElementById("next-img");

let currentSlide = 0;
let currentIndex = 0;
let sliderInterval;

// Render Gallery
function renderGallery(filter = "all") {
  galleryEl.innerHTML = "";
  photos
    .filter(p => filter === "all" || p.category === filter)
    .forEach((p, idx) => {
      const img = document.createElement("img");
      img.src = p.src;
      img.addEventListener("click", () => openLightbox(idx));
      galleryEl.appendChild(img);
    });
}
renderGallery();

// Filter Button
filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderGallery(btn.dataset.category);
  });
});

// Slider
function changeSlide(n = 1) {
  currentSlide = (currentSlide + n + photos.length) % photos.length;
  sliderImg.classList.remove("fade");
  void sliderImg.offsetWidth;
  sliderImg.classList.add("fade");
  sliderImg.src = photos[currentSlide].src;
  sliderText.textContent = photos[currentSlide].category;
  restartProgress();
}

function restartProgress() {
  sliderProgress.style.animation = "none";
  void sliderProgress.offsetWidth;
  sliderProgress.style.animation = "progressAnim 4s linear forwards";
}

prevBtn.addEventListener("click", () => changeSlide(-1));
nextBtn.addEventListener("click", () => changeSlide(1));

// Auto Slide
function startSlider() {
  sliderInterval = setInterval(() => changeSlide(1), 4000);
}
startSlider();

// Lightbox
function openLightbox(idx) {
  currentIndex = idx;
  lightbox.style.display = "flex";
  lightboxImg.src = photos[currentIndex].src;
}
function closeLightbox() {
  lightbox.style.display = "none";
}
function prevImage() {
  currentIndex = (currentIndex - 1 + photos.length) % photos.length;
  lightboxImg.src = photos[currentIndex].src;
}
function nextImage() {
  currentIndex = (currentIndex + 1) % photos.length;
  lightboxImg.src = photos[currentIndex].src;
}

// Close actions
closeBtn.addEventListener("click", closeLightbox);
prevImgBtn.addEventListener("click", prevImage);
nextImgBtn.addEventListener("click", nextImage);
lightbox.addEventListener("click", e => {
  if (e.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape") closeLightbox();
});
