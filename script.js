document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".menu-toggle");
  const menu = document.querySelector(".nav-menu");
  if (!toggle || !menu) return;

  toggle.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menu.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open navigation");
    });
  });
});


// Independent, circular project photo carousels.
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-carousel]").forEach((carousel) => {
    const slides = Array.from(carousel.querySelectorAll(".carousel-slide"));
    const counter = carousel.querySelector(".carousel-counter");
    const previous = carousel.querySelector(".carousel-prev");
    const next = carousel.querySelector(".carousel-next");
    if (!slides.length || !previous || !next) return;

    let activeIndex = 0;

    const showSlide = (index) => {
      activeIndex = (index + slides.length) % slides.length;
      slides.forEach((slide, slideIndex) => {
        const active = slideIndex === activeIndex;
        slide.classList.toggle("is-active", active);
        slide.setAttribute("aria-hidden", String(!active));
        if (slide.matches("a")) {
          slide.tabIndex = active ? 0 : -1;
        }
      });
      if (counter) counter.textContent = `${activeIndex + 1} / ${slides.length}`;
    };

    previous.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      showSlide(activeIndex - 1);
    });
    next.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      showSlide(activeIndex + 1);
    });

    // Touch swipes work alongside the visible arrow controls.
    let touchStartX = null;
    carousel.addEventListener("touchstart", (event) => {
      touchStartX = event.changedTouches[0].clientX;
    }, { passive: true });
    carousel.addEventListener("touchend", (event) => {
      if (touchStartX === null) return;
      const delta = event.changedTouches[0].clientX - touchStartX;
      if (Math.abs(delta) > 45) showSlide(delta < 0 ? activeIndex + 1 : activeIndex - 1);
      touchStartX = null;
    }, { passive: true });

    showSlide(0);
  });
});
