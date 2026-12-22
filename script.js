const track = document.querySelector(".carousel-track");
const slides = Array.from(track.querySelectorAll(".slide"));
const dotsContainer = document.querySelector(".carousel-dots");
const previousButton = document.querySelector(".carousel-button.prev");
const nextButton = document.querySelector(".carousel-button.next");
let currentSlide = 0;
let autoplayTimer;

function showSlide(index) {
  currentSlide = (index + slides.length) % slides.length;
  slides.forEach((slide, slideIndex) => {
    slide.classList.toggle("is-active", slideIndex === currentSlide);
  });
  dotsContainer.querySelectorAll("button").forEach((dot, dotIndex) => {
    dot.classList.toggle("is-active", dotIndex === currentSlide);
    dot.setAttribute("aria-current", dotIndex === currentSlide ? "true" : "false");
  });
}

function restartAutoplay() {
  window.clearInterval(autoplayTimer);
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    autoplayTimer = window.setInterval(() => showSlide(currentSlide + 1), 5000);
  }
}

slides.forEach((slide, index) => {
  const dot = document.createElement("button");
  dot.type = "button";
  dot.setAttribute("aria-label", `Show ${slide.dataset.caption}`);
  dot.addEventListener("click", () => {
    showSlide(index);
    restartAutoplay();
  });
  dotsContainer.append(dot);
});

previousButton.addEventListener("click", () => {
  showSlide(currentSlide - 1);
  restartAutoplay();
});

nextButton.addEventListener("click", () => {
  showSlide(currentSlide + 1);
  restartAutoplay();
});

showSlide(0);
restartAutoplay();

const educationTimeline = document.querySelector(".education-timeline");
const schoolEntries = Array.from(educationTimeline.querySelectorAll(".school-entry"));

if (
  "IntersectionObserver" in window &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {
  educationTimeline.classList.add("has-reveal");
  schoolEntries.forEach((entry, index) => {
    entry.style.setProperty("--reveal-delay", `${index * 100}ms`);
  });

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  schoolEntries.forEach((entry) => revealObserver.observe(entry));
}
