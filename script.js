const galleryImages = [
  "IMG_1520.JPG",
  "IMG_1515.JPG",
  "IMG_1529.JPG",
  "IMG_1503.JPG",
  "IMG_1531.JPG",
  "IMG_1514.JPG",
  "IMG_1516.JPG",
  "IMG_1517.JPG",
  "IMG_1513.JPG",
  "IMG_1507.JPG",
  "IMG_1506.JPG",
  "IMG_1512.JPG",
  "IMG_1504.JPG",
  "IMG_1510.JPG",
  "IMG_1511.JPG",
  "IMG_1505.JPG",
  "IMG_1508.JPG",
  "IMG_1509.JPG",
  "IMG_1521.JPG",
  "IMG_1523.JPG",
  "IMG_1522.JPG",
  "IMG_1526.JPG",
  "IMG_1527.JPG",
  "IMG_1519.JPG",
  "IMG_1525.JPG",
  "IMG_1530.JPG",
  "IMG_1524.JPG",
  "IMG_1518.JPG",
  "IMG_1528.JPG"
];

const imageLabels = [
  "Match Walkout",
  "National Stage",
  "Training Ground",
  "Team Rhythm",
  "Shared Legacy",
  "Tournament Day",
  "Squad Movement",
  "Competition Focus",
  "Warmup Sequence",
  "Field Session",
  "Travel Moment",
  "Team Detail",
  "Preparation",
  "Game Readiness",
  "Match Build",
  "Squad Focus",
  "Possession Work",
  "Training Setup",
  "Event Frame",
  "Team Arrival",
  "Matchday",
  "Atmosphere",
  "Squad Together",
  "Tournament Energy",
  "Fieldside",
  "Group Moment",
  "Program Memory",
  "Action Frame",
  "Orange Kit"
];

const lightbox = document.querySelector("#lightbox");
const lightboxImage = lightbox?.querySelector("img");
const lightboxClose = lightbox?.querySelector(".lightbox-close");
const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");

document.querySelectorAll(".gallery-grid").forEach((grid) => {
  const mode = grid.dataset.galleryMode ?? "partial";
  const start = Number(grid.dataset.galleryStart ?? 0);
  const limit = Number(grid.dataset.galleryLimit ?? galleryImages.length);
  const end = mode === "all" ? galleryImages.length : start + limit;
  const selectedImages = galleryImages.slice(start, end);

  selectedImages.forEach((fileName, localIndex) => {
    const absoluteIndex = start + localIndex;
    const card = document.createElement("article");
    card.className = "gallery-card";

    const button = document.createElement("button");
    button.type = "button";
    button.setAttribute("aria-label", `Open gallery image ${absoluteIndex + 1}`);

    const image = document.createElement("img");
    image.src = `PADFC_Photos/${fileName}`;
    image.alt = `PA Dominion 04 Rangers Boys gallery image ${absoluteIndex + 1}`;
    image.loading = absoluteIndex < 6 ? "eager" : "lazy";

    const label = document.createElement("span");
    label.textContent = imageLabels[absoluteIndex] ?? "Archive Photo";

    button.append(image, label);
    button.addEventListener("click", () => {
      if (!lightbox || !lightboxImage) return;
      lightboxImage.src = image.src;
      lightboxImage.alt = image.alt;
      lightbox.showModal();
    });

    card.appendChild(button);
    grid.appendChild(card);
  });
});

if (lightboxClose) {
  lightboxClose.addEventListener("click", () => lightbox.close());
}

if (lightbox) {
  lightbox.addEventListener("click", (event) => {
    const rect = lightbox.getBoundingClientRect();
    const clickedOutside =
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom;

    if (clickedOutside) {
      lightbox.close();
    }
  });
}

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      siteNav.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

const observedSections = document.querySelectorAll(".section-observe");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.18
    }
  );

  observedSections.forEach((section) => observer.observe(section));
} else {
  observedSections.forEach((section) => section.classList.add("is-visible"));
}
