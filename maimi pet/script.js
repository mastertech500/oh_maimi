const videos = document.querySelectorAll(".hero-video");
const heroCopies = document.querySelectorAll(".hero-copy");
let activeSlide = 0;

videos.forEach((video) => {
  video.playbackRate = 0.72;
});

setInterval(() => {
  videos[activeSlide].classList.remove("active");
  heroCopies[activeSlide].classList.remove("active");

  activeSlide = (activeSlide + 1) % videos.length;

  videos[activeSlide].classList.add("active");
  heroCopies[activeSlide].classList.add("active");
}, 7000);

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.18 }
);

document.querySelectorAll(".reveal").forEach((element, index) => {
  element.style.transitionDelay = `${Math.min(index % 4, 3) * 0.1}s`;
  observer.observe(element);
});

document.querySelectorAll(".faq-item button").forEach((button) => {
  button.addEventListener("click", () => {
    const item = button.closest(".faq-item");
    item.classList.toggle("open");
  });
});

const lightbox = document.getElementById("lightbox");
const faqModal = document.getElementById("faqModal");
const imageViewer = document.getElementById("imageViewer");
const imageViewerImage = imageViewer.querySelector("img");

document.querySelectorAll(".gallery-grid button").forEach((button) => {
  button.addEventListener("click", () => {
    const image = button.querySelector("img");
    imageViewerImage.src = image.src;
    imageViewerImage.alt = image.alt;
    imageViewer.classList.add("open");
  });
});

document.querySelectorAll(".pet-zoom").forEach((button) => {
  button.addEventListener("click", () => {
    const card = button.closest(".pet-card");
    const image = card.querySelector(".pet-image-wrap img");
    imageViewerImage.src = image.src;
    imageViewerImage.alt = image.alt;
    imageViewer.classList.add("open");
  });
});

document.querySelectorAll(".pet-actions button[aria-label^='Love']").forEach((button) => {
  button.addEventListener("click", () => {
    button.classList.toggle("is-loved");
  });
});

const filterChips = document.querySelectorAll(".filter-chip");
const petCards = document.querySelectorAll(".pet-card");
const resultsCount = document.querySelector(".results-count");
const filterGroups = document.querySelectorAll(".filter-group");

filterGroups.forEach((group) => {
  const toggle = group.querySelector(".filter-toggle");

  if (window.matchMedia("(min-width: 981px)").matches) {
    group.classList.add("open");
  }

  toggle.addEventListener("click", () => {
    group.classList.toggle("open");
  });
});

filterChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    const filter = chip.dataset.filter;
    let visibleCount = 0;

    filterChips.forEach((item) => item.classList.remove("active"));
    chip.classList.add("active");

    petCards.forEach((card) => {
      const tags = card.dataset.tags || "";
      const isHidden = filter !== "all" && !tags.includes(filter);
      card.classList.toggle("is-hidden", isHidden);
      if (!isHidden) visibleCount += 1;
    });

    if (resultsCount) {
      resultsCount.textContent = `Showing ${visibleCount} of 24 puppies`;
    }
  });
});

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox || event.target.closest(".lightbox > button")) {
    lightbox.classList.remove("open");
  }
});

imageViewer.addEventListener("click", (event) => {
  if (event.target === imageViewer || event.target.closest("button")) {
    imageViewer.classList.remove("open");
  }
});

document.querySelectorAll(".gallery-menu-btn").forEach((button) => {
  button.addEventListener("click", () => {
    closeMobileMenu();
    lightbox.classList.add("open");
  });
});

document.querySelectorAll(".faq-menu-btn").forEach((button) => {
  button.addEventListener("click", () => {
    closeMobileMenu();
    faqModal.classList.add("open");
  });
});

faqModal.addEventListener("click", (event) => {
  if (event.target === faqModal || event.target.closest(".modal-close")) {
    faqModal.classList.remove("open");
  }
});

const mobileMenu = document.getElementById("mobileMenu");
const menuBtn = document.getElementById("menuBtn");
const closeMenu = document.getElementById("closeMenu");

menuBtn.addEventListener("click", () => {
  mobileMenu.classList.add("open");
  document.body.classList.add("menu-open");
});

closeMenu.addEventListener("click", closeMobileMenu);

mobileMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMobileMenu);
});

function closeMobileMenu() {
  mobileMenu.classList.remove("open");
  document.body.classList.remove("menu-open");
}

if (window.lucide) {
  window.lucide.createIcons();
}
