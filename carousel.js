document.addEventListener("DOMContentLoaded", () => {
  const track = document.querySelector("#photo-carousel");
  if (!track) return;
  const move = (direction) => {
    const slide = track.querySelector(".carousel-slide");
    const gap = Number.parseFloat(getComputedStyle(track).gap) || 0;
    track.scrollBy({ left: direction * ((slide?.getBoundingClientRect().width || track.clientWidth) + gap), behavior: "smooth" });
  };
  document.querySelector("[data-carousel-prev]")?.addEventListener("click", () => move(-1));
  document.querySelector("[data-carousel-next]")?.addEventListener("click", () => move(1));

  const lightbox = document.querySelector("#photo-lightbox");
  const lightboxImage = lightbox?.querySelector(".lightbox-image");
  const lightboxTitle = lightbox?.querySelector(".lightbox-title");
  const photos = [...track.querySelectorAll(".photo-open")];
  let current = 0;
  let returnFocus = null;
  const showPhoto = (index, direction = 0) => {
    current = (index + photos.length) % photos.length;
    const button = photos[current];
    lightboxImage.classList.remove("slide-from-right", "slide-from-left");
    lightboxImage.src = button.dataset.fullImage;
    lightboxImage.alt = button.querySelector("img").alt;
    lightboxTitle.textContent = button.dataset.photoTitle;
    if (direction) {
      requestAnimationFrame(() => {
        lightboxImage.classList.add(direction > 0 ? "slide-from-right" : "slide-from-left");
      });
    }
  };
  const close = () => {
    lightbox.hidden = true;
    document.body.classList.remove("lightbox-open");
    returnFocus?.focus();
  };
  const open = (index) => {
    returnFocus = photos[index];
    showPhoto(index);
    lightbox.hidden = false;
    document.body.classList.add("lightbox-open");
    lightbox.querySelector(".lightbox-close").focus();
  };
  photos.forEach((button, index) => button.addEventListener("click", () => open(index)));
  lightbox?.querySelector(".lightbox-close")?.addEventListener("click", close);
  lightbox?.querySelector(".lightbox-prev")?.addEventListener("click", () => showPhoto(current - 1, -1));
  lightbox?.querySelector(".lightbox-next")?.addEventListener("click", () => showPhoto(current + 1, 1));
  lightbox?.addEventListener("click", (event) => { if (event.target === lightbox) close(); });
  document.addEventListener("keydown", (event) => {
    if (lightbox.hidden) return;
    if (event.key === "Escape") close();
    if (event.key === "ArrowLeft") showPhoto(current - 1, -1);
    if (event.key === "ArrowRight") showPhoto(current + 1, 1);
  });
});
