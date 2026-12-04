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
