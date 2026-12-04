document.addEventListener("DOMContentLoaded", () => {
  const filterButtons = document.querySelectorAll(".filter");
  const cards = document.querySelectorAll(".article-card");
  const emptyState = document.querySelector(".empty-state");
  const extraCard = document.querySelector(".extra-card");

  // Hiển thị bài viết tương ứng với danh mục được chọn.
  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      filterButtons.forEach(item => item.classList.remove("active"));
      button.classList.add("active");
      const selected = button.dataset.filter;
      let visible = 0;

      cards.forEach(card => {
        const match = selected === "all" ? card !== extraCard : card.dataset.category === selected;
        if (card === extraCard) card.classList.toggle("show", match);
        card.style.display = match ? "" : "none";
        if (match) visible++;
      });
      emptyState.hidden = visible !== 0;
    });
  });

  // Menu điều hướng trên màn hình nhỏ.
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav-links");
  toggle.addEventListener("click", () => {
    const opened = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(opened));
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  }));

  // Xử lý đăng ký nhận bản tin ở mức giao diện.
  const form = document.querySelector(".subscribe-form");
  const message = document.querySelector(".form-message");
  form.addEventListener("submit", event => {
    event.preventDefault();
    const email = form.querySelector("input").value.trim();
    if (!email) return;
    message.textContent = "Cảm ơn bạn! Email đã được ghi nhận.";
    form.reset();
  });
});
