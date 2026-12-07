const DISHES_PER_SLIDE = 4;

function chunkDishes(items, size) {
  const groups = [];
  for (let i = 0; i < items.length; i += size) {
    groups.push(items.slice(i, i + size));
  }
  return groups;
}

function createCarouselControls(carouselId, totalSlides) {
  const controls = document.createElement("div");
  controls.className = "menu-carousel-controls";

  const directions = [
    { dir: "prev", icon: "left", label: "Món trước" },
    { dir: "next", icon: "right", label: "Món tiếp theo" },
  ];

  const navButtons = directions.map(({ dir, icon, label }) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "menu-carousel-control";
    button.dataset.bsTarget = `#${carouselId}`;
    button.dataset.bsSlide = dir;
    button.setAttribute("aria-label", label);

    const iconEl = document.createElement("i");
    iconEl.className = `bi bi-chevron-${icon}`;
    iconEl.setAttribute("aria-hidden", "true");
    button.appendChild(iconEl);
    return button;
  });

  const indicators = document.createElement("div");
  indicators.className = "menu-carousel-indicators";

  for (let i = 0; i < totalSlides; i += 1) {
    const indicator = document.createElement("button");
    indicator.type = "button";
    indicator.dataset.bsTarget = `#${carouselId}`;
    indicator.dataset.bsSlideTo = String(i);
    indicator.setAttribute("aria-label", `Trang món ăn ${i + 1}`);
    if (i === 0) {
      indicator.className = "active";
      indicator.setAttribute("aria-current", "true");
    }
    indicators.appendChild(indicator);
  }

  controls.append(navButtons[0], indicators, navButtons[1]);
  return controls;
}

document.addEventListener("DOMContentLoaded", () => {
  const price = new Intl.NumberFormat("vi-VN");
  const dishCardTemplate = document.getElementById("homeDishCard");

  document.querySelectorAll("[data-dish-count]").forEach(element => {
    const area = element.dataset.dishCount;
    const count = area === "all" ? menuItems.length : menuItems.filter(item => item.area === area).length;
    element.textContent = `${count} Món`;
  });

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  document.querySelectorAll("[data-dish-area]").forEach((region, regionIndex) => {
    const dishGrid = region.querySelector("[data-home-dishes]");
    const dishes = menuItems.filter(item => item.area === region.dataset.dishArea).map(item => {
      const card = dishCardTemplate.content.firstElementChild.cloneNode(true);
      const dish = card.querySelector(".dish-card");
      dish.dataset.dishId = item.id;
      dish.style.backgroundImage = `url("${encodeURI(item.image)}")`;
      card.querySelector("h4").textContent = item.name;
      card.querySelector("small").textContent = item.region;
      card.querySelector(".price strong").textContent = `${price.format(item.price)}đ`;
      card.querySelector(".price del").textContent = `${price.format(item.originalPrice)}đ`;
      const badge = card.querySelector(".dish-discount-badge");
      badge.setAttribute("aria-label", `Giảm giá ${item.discountPercent}`);
      badge.textContent = `-${item.discountPercent}`;
      const orderButton = card.querySelector(".buy");
      orderButton.dataset.orderDish = item.id;
      orderButton.setAttribute("aria-label", `Chọn số lượng ${item.name}`);
      return card;
    });
    if (!dishes.length) return;

    const slides = chunkDishes(dishes, DISHES_PER_SLIDE);
    const carouselId = `${region.id || `region-${regionIndex + 1}`}-carousel`;

    const carousel = document.createElement("div");
    carousel.id = carouselId;
    carousel.className = "carousel slide dish-carousel";
    carousel.dataset.bsInterval = "5000";
    carousel.dataset.bsPause = "hover";
    carousel.dataset.bsWrap = "true";
    carousel.dataset.bsTouch = "true";
    if (!prefersReducedMotion) {
      carousel.dataset.bsRide = "carousel";
    }

    const carouselInner = document.createElement("div");
    carouselInner.className = "carousel-inner";

    const slidesFragment = document.createDocumentFragment();
    slides.forEach((slideDishes, index) => {
      const slide = document.createElement("div");
      slide.className = `carousel-item${index === 0 ? " active" : ""}`;

      const row = document.createElement("div");
      row.className = "row g-2 justify-content-center";
      row.append(...slideDishes);

      slide.appendChild(row);
      slidesFragment.appendChild(slide);
    });

    carouselInner.appendChild(slidesFragment);
    carousel.appendChild(carouselInner);

    if (slides.length > 1) {
      carousel.appendChild(createCarouselControls(carouselId, slides.length));
    }

    dishGrid.replaceWith(carousel);
  });
});
