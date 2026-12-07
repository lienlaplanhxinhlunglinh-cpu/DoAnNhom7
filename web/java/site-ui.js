(() => {
  "use strict";

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if ("IntersectionObserver" in window && !reducedMotion.matches) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        entry.target.classList.add("eatopia-revealed");
      }
    }, { rootMargin: "0px 0px 28px", threshold: 0 });
    document.querySelectorAll("[data-eatopia-reveal]").forEach(section => {
      if (section.getBoundingClientRect().top >= window.innerHeight) {
        observer.observe(section);
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    if (document.getElementById("menuSlides") || typeof menuItems === "undefined" || !Array.isArray(menuItems)) return;

    const products = new Map(menuItems.map(item => [item.id, item]));
    const cartKey = "eatopia-demo-cart-v1";
    let cart = {};
    try {
      const stored = JSON.parse(localStorage.getItem(cartKey) || "{}");
      if (stored && typeof stored === "object" && !Array.isArray(stored)) {
        cart = Object.fromEntries(
          Object.entries(stored).filter(([, quantity]) =>
            Number.isInteger(quantity) && quantity > 0 && quantity <= 99,
          ),
        );
      }
    } catch {
      cart = {};
    }

    const hasDishCards = Boolean(document.getElementById("homeDishCard"));
    const launcher = hasDishCards ? "" : `
      <button type="button" class="eatopia-booking eatopia-order-launcher" data-eatopia-order aria-haspopup="dialog">
        Đặt món <span class="eatopia-order-launcher-count" id="eatopiaOrderCount">0</span>
      </button>`;
    document.body.insertAdjacentHTML("beforeend", `
      ${launcher}
      <dialog class="eatopia-order-dialog" id="eatopiaOrderDialog" aria-labelledby="eatopiaOrderTitle">
        <div class="eatopia-dialog-header">
          <h2 id="eatopiaOrderTitle">Chọn món và số lượng</h2>
          <form method="dialog"><button class="eatopia-dialog-close" type="submit" aria-label="Đóng">×</button></form>
        </div>
        <form class="eatopia-dialog-body" id="eatopiaOrderForm">
          <label for="eatopiaOrderDish">Món ăn</label>
          <select id="eatopiaOrderDish" name="dish" required></select>
          <label for="eatopiaOrderQuantity">Số lượng</label>
          <input id="eatopiaOrderQuantity" name="quantity" type="number" min="1" max="99" value="1" required>
          <p class="eatopia-order-status" id="eatopiaOrderStatus" role="status" aria-live="polite"></p>
          <button type="submit" class="eatopia-booking">Thêm vào giỏ hàng</button>
          <a class="eatopia-order-cart-link" href="./menu.html#menu">Mở thực đơn và xem giỏ hàng</a>
        </form>
      </dialog>`);

    const dialog = document.getElementById("eatopiaOrderDialog");
    const form = document.getElementById("eatopiaOrderForm");
    const dishSelect = document.getElementById("eatopiaOrderDish");
    const quantityInput = document.getElementById("eatopiaOrderQuantity");
    const status = document.getElementById("eatopiaOrderStatus");
    const orderCount = document.getElementById("eatopiaOrderCount");

    menuItems.forEach(item => {
      const option = document.createElement("option");
      option.value = item.id;
      option.textContent = `${item.name} — ${new Intl.NumberFormat("vi-VN").format(item.price)}đ`;
      dishSelect.appendChild(option);
    });

    function updateOrderCount() {
      if (orderCount) {
        orderCount.textContent = String(
          Object.values(cart).reduce((total, quantity) => total + quantity, 0),
        );
      }
    }

    function openOrderDialog(dishId) {
      if (products.has(dishId)) dishSelect.value = dishId;
      quantityInput.value = "1";
      quantityInput.setCustomValidity("");
      status.textContent = "";
      dialog.showModal();
      quantityInput.focus();
    }

    document.addEventListener("click", event => {
      const trigger = event.target.closest("[data-eatopia-order], [data-order-dish]");
      if (!trigger) return;
      event.preventDefault();
      openOrderDialog(trigger.dataset.orderDish || "");
    });

    form.addEventListener("submit", event => {
      event.preventDefault();
      const dishId = dishSelect.value;
      const quantity = quantityInput.valueAsNumber;
      const nextQuantity = (cart[dishId] || 0) + quantity;
      if (!Number.isInteger(quantity) || quantity < 1 || quantity > 99 || nextQuantity > 99) {
        quantityInput.setCustomValidity("Mỗi món chỉ có thể đặt tối đa 99 phần.");
        quantityInput.reportValidity();
        return;
      }
      quantityInput.setCustomValidity("");
      cart[dishId] = nextQuantity;
      try {
        localStorage.setItem(cartKey, JSON.stringify(cart));
      } catch {
        status.textContent = "Không thể lưu giỏ hàng trên trình duyệt này.";
        return;
      }
      updateOrderCount();
      status.textContent = `Đã thêm ${quantity} phần ${products.get(dishId).name} vào giỏ hàng.`;
      quantityInput.value = "1";
    });

    quantityInput.addEventListener("input", () => quantityInput.setCustomValidity(""));
    window.addEventListener("storage", event => {
      if (event.key !== cartKey) return;
      try {
        const stored = JSON.parse(event.newValue || "{}");
        cart = stored && typeof stored === "object" && !Array.isArray(stored) ? stored : {};
      } catch {
        cart = {};
      }
      updateOrderCount();
    });
    updateOrderCount();
  });

  const bookingButtons = document.querySelectorAll("[data-eatopia-booking]");
  if (!bookingButtons.length) return;

  document.body.insertAdjacentHTML("beforeend", `
    <dialog class="eatopia-booking-dialog" id="eatopiaBookingDialog" aria-labelledby="eatopiaBookingTitle">
      <div class="eatopia-dialog-header">
        <h2 id="eatopiaBookingTitle">Đặt bàn tại Eatopia</h2>
        <form method="dialog">
          <button class="eatopia-dialog-close" type="submit" aria-label="Đóng">×</button>
        </form>
      </div>
      <div class="eatopia-dialog-body">
        <form id="eatopiaBookingForm" method="dialog">
          <p>Điền thông tin bên dưới để xem lại yêu cầu đặt bàn.</p>
          <label>
            Họ và tên
            <input name="guest" autocomplete="name" required maxlength="60" autofocus>
          </label>
          <div class="eatopia-booking-fields">
            <label>Ngày đến <input name="date" type="date" required></label>
            <label>Giờ đến <input name="time" type="time" min="07:00" max="22:00" required></label>
          </div>
          <label>Số khách <input name="guests" type="number" min="1" max="50" value="2" required></label>
          <button type="submit" class="eatopia-booking">Xem lại thông tin</button>
        </form>
        <div id="eatopiaBookingResult" hidden>
          <p role="status" tabindex="-1"></p>
          <form method="dialog"><button type="submit" class="eatopia-booking">Đóng</button></form>
        </div>
      </div>
    </dialog>`);

  const dialog = document.getElementById("eatopiaBookingDialog");
  const form = document.getElementById("eatopiaBookingForm");
  const result = document.getElementById("eatopiaBookingResult");
  const message = result.querySelector("p");
  const guest = form.elements.namedItem("guest");

  bookingButtons.forEach(button => {
    button.setAttribute("aria-controls", dialog.id);
    button.addEventListener("click", () => {
      const today = new Date();
      const date = form.elements.namedItem("date");
      date.min = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
      dialog.showModal();
    });
  });

  guest.addEventListener("input", () => guest.setCustomValidity(""));
  form.addEventListener("submit", event => {
    event.preventDefault();
    const name = guest.value.trim();
    if (!name) {
      guest.setCustomValidity("Vui lòng nhập họ và tên.");
      guest.reportValidity();
      return;
    }

    const guests = form.elements.namedItem("guests").value;
    message.textContent = `Thông tin đặt bàn của ${name} (${guests} khách) đã được kiểm tra. Yêu cầu chưa được gửi tới Eatopia.`;
    form.hidden = true;
    result.hidden = false;
    message.focus();
  });

  dialog.addEventListener("close", () => {
    form.reset();
    guest.setCustomValidity("");
    form.hidden = false;
    result.hidden = true;
    message.textContent = "";
  });
})();
