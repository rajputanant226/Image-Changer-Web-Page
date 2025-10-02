let mainImage = document.getElementById("main");
let thumbs = document.querySelectorAll(".thumbnails img");
let currentIndex = 0;
function showImage(index) {
  mainImage.classList.remove("show");
  setTimeout(() => {
    mainImage.src = thumbs[index].src;
    mainImage.classList.add("show");
  }, 200);
  thumbs.forEach(thumb => thumb.classList.remove("active"));
  thumbs[index].classList.add("active");
  currentIndex = index;
}
// Automatically change image every 3 seconds
let autoChange = setInterval(() => {
  currentIndex = (currentIndex + 1) % thumbs.length;
  showImage(currentIndex);
}, 3000);
// Change image with keyboard arrows
document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight") {
    clearInterval(autoChange);  // stop auto on manual change
    currentIndex = (currentIndex + 1) % thumbs.length;
    showImage(currentIndex);
  } else if (event.key === "ArrowLeft") {
    clearInterval(autoChange);  // stop auto on manual change
    currentIndex = (currentIndex - 1 + thumbs.length) % thumbs.length;
    showImage(currentIndex);
  }
});
