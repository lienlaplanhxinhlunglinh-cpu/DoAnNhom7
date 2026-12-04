document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const accountModal = document.getElementById("accountModal"); 
  const closeAccountModal = document.getElementById("closeAccountModal");
  const accountForm = document.getElementById("accountForm");
  const accountBtn = document.getElementById("accountBtn");
  const toast = document.getElementById("toast");
  const scrollProgress = document.getElementById("scrollProgress");

  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => toast.classList.remove("show"), 3000);
  }

  // Thanh tiến độ cuộn trang
  if (scrollProgress) {
    const updateScrollProgress = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const percent = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
      scrollProgress.style.width = `${percent}%`;
    };
    window.addEventListener("scroll", updateScrollProgress, { passive: true });
    updateScrollProgress();
  }

  // Responsive Menu
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("active");
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("active");
      });
    });
  }

  document.querySelectorAll("[data-toast]").forEach((el) => {
    el.addEventListener("click", () => {
      showToast(el.getAttribute("data-toast"));
    });
  });

  // Chuyển hướng khi click vào icon có gán thuộc tính data-href
  document.querySelectorAll("[data-href]").forEach((el) => {
    el.addEventListener("click", () => {
      const url = el.getAttribute("data-href");
      if (url) window.location.href = url;
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      hideAccountModal();
    }
  });

  if (accountBtn) {
    accountBtn.addEventListener("click", () => {
      if (accountModal) {
        accountModal.classList.add("open");
        accountModal.setAttribute("aria-hidden", "false");
      } else {
        showToast("Tính năng tài khoản hiện chưa khả dụng.");
      }
    });
  }

  function hideAccountModal() {
    accountModal?.classList.remove("open");
    accountModal?.setAttribute("aria-hidden", "true");
  }

  if (closeAccountModal) closeAccountModal.addEventListener("click", hideAccountModal);
  if (accountModal) {
    accountModal.addEventListener("click", (e) => {
      if (e.target === accountModal) hideAccountModal();
    });
  }

  if (accountForm) {
    accountForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const username = document.getElementById("accUsername")?.value.trim();

      hideAccountModal();
      accountForm.reset();
      showToast(`Đã mô phỏng đăng ký tài khoản ${username || "Eatopia"}.`);
    });
  }
});