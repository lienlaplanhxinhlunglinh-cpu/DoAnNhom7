document.addEventListener("DOMContentLoaded", function () {
    // =========================================================
    // 1. XỬ LÝ MENU PHÂN CẤP (MULTI-LEVEL DROPDOWN) TRÊN NAVBAR
    // =========================================================
    const dropdownSubmenus = document.querySelectorAll(".dropdown-submenu > a");

    dropdownSubmenus.forEach(function (element) {
        element.addEventListener("click", function (e) {
            // Trên màn hình nhỏ (mobile/tablet), ngăn chuyển trang để mở menu con
            if (window.innerWidth < 992) {
                e.preventDefault();
                e.stopPropagation();

                const nextMenu = this.nextElementSibling;
                if (nextMenu && nextMenu.classList.contains("dropdown-menu")) {
                    const isShown = nextMenu.style.display === "block";
                    nextMenu.style.display = isShown ? "none" : "block";
                }
            }
        });
    });

    // =========================================================
    // 2. XỬ LÝ KIỂM TRA & GỬI BIỂU MẪU LIÊN HỆ
    // =========================================================
    const contactForm = document.querySelector(".contact-form-section form");
    const fullNameInput = document.getElementById("fullName");
    const emailInput = document.getElementById("emailAddress");
    const subjectInput = document.getElementById("subject");
    const messageInput = document.getElementById("message");
    const submitBtn = document.querySelector(".btn-submit-msg");

    // Tạo vùng hiển thị thông báo phản hồi ngay trên form
    const alertBox = document.createElement("div");
    alertBox.id = "contactAlertBox";
    alertBox.className = "alert d-none mb-4";
    alertBox.setAttribute("role", "alert");
    if (contactForm) {
        contactForm.parentNode.insertBefore(alertBox, contactForm);
    }

    // Hàm hiển thị lỗi cho từng ô input
    function showFieldError(input, message) {
        input.classList.add("is-invalid");
        let feedback = input.parentNode.querySelector(".invalid-feedback");
        if (!feedback) {
            feedback = document.createElement("div");
            feedback.className = "invalid-feedback";
            input.parentNode.appendChild(feedback);
        }
        feedback.textContent = message;
    }

    // Hàm xóa lỗi khi người dùng nhập lại
    function clearFieldError(input) {
        input.classList.remove("is-invalid");
        const feedback = input.parentNode.querySelector(".invalid-feedback");
        if (feedback) {
            feedback.textContent = "";
        }
    }

    // Kiểm tra định dạng email
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    // Lắng nghe sự kiện nhập liệu để xóa cảnh báo lỗi theo thời gian thực
    [fullNameInput, emailInput, subjectInput, messageInput].forEach((input) => {
        if (input) {
            input.addEventListener("input", () => clearFieldError(input));
        }
    });

    if (contactForm) {
        contactForm.addEventListener("submit", function (e) {
            e.preventDefault();
            let isValid = true;

            // Xóa thông báo cũ
            alertBox.className = "alert d-none mb-4";

            // Kiểm tra Họ và tên
            const fullName = fullNameInput.value.trim();
            if (fullName.length < 2) {
                showFieldError(fullNameInput, "Vui lòng nhập họ và tên hợp lệ (tối thiểu 2 ký tự).");
                isValid = false;
            } else {
                clearFieldError(fullNameInput);
            }

            // Kiểm tra Email
            const email = emailInput.value.trim();
            if (!isValidEmail(email)) {
                showFieldError(emailInput, "Địa chỉ email không đúng định dạng (ví dụ: example@gmail.com).");
                isValid = false;
            } else {
                clearFieldError(emailInput);
            }

            // Kiểm tra Tiêu đề
            const subject = subjectInput.value.trim();
            if (subject.length < 3) {
                showFieldError(subjectInput, "Vui lòng nhập tiêu đề cần hỗ trợ.");
                isValid = false;
            } else {
                clearFieldError(subjectInput);
            }

            // Kiểm tra Lời nhắn
            const message = messageInput.value.trim();
            if (message.length < 10) {
                showFieldError(messageInput, "Nội dung lời nhắn cần chi tiết hơn (tối thiểu 10 ký tự).");
                isValid = false;
            } else {
                clearFieldError(messageInput);
            }

            if (!isValid) return;

            // Trạng thái đang xử lý
            const originalBtnHtml = submitBtn.innerHTML;
            submitBtn.disabled = true;
            submitBtn.innerHTML = `<span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>ĐANG XỬ LÝ...`;

            // Xử lý biểu mẫu trên trình duyệt
            setTimeout(() => {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnHtml;

                // Hiển thị kết quả kiểm tra
                alertBox.className = "alert alert-info alert-dismissible fade show mb-4";
                alertBox.innerHTML = `
                    <strong><i class="bi bi-info-circle-fill me-1" aria-hidden="true"></i> Đã kiểm tra lời nhắn</strong><br>
                    Lời nhắn chưa được gửi đến Eatopia. Bạn có thể gọi hotline để liên hệ trực tiếp.
                    <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
                `;

                // Cuộn nhẹ lên vùng thông báo
                alertBox.scrollIntoView({ behavior: "smooth", block: "center" });

                // Xóa trắng form sau khi gửi
                contactForm.reset();
            }, 900);
        });
    }

    // =========================================================
    // 3. HIỂN THỊ TRẠNG THÁI MỞ CỬA THEO THỜI GIAN THỰC
    // =========================================================
    const openingHeader = document.querySelector(".opening-hours > div:first-child");
    if (openingHeader) {
        const now = new Date();
        const currentMinutes = now.getHours() * 60 + now.getMinutes();

        const openMinutes = 7 * 60;
        const closeMinutes = 22 * 60;

        const isOpen = currentMinutes >= openMinutes && currentMinutes < closeMinutes;
        const statusBadge = document.createElement("span");
        statusBadge.className = isOpen
            ? "badge rounded-pill bg-success ms-2 fw-normal"
            : "badge rounded-pill bg-secondary ms-2 fw-normal";
        statusBadge.style.fontSize = "0.72rem";
        statusBadge.textContent = isOpen ? "Đang mở cửa" : "Đã đóng cửa";

        openingHeader.appendChild(statusBadge);
    }

    // =========================================================
    // 4. SAO CHÉP NHANH HOTLINE & EMAIL KHI BẤM VÀO
    // =========================================================
    const infoValues = document.querySelectorAll(".dark-info-section .info-value");
    infoValues.forEach((item) => {
        const text = item.textContent.trim();
        if (text === "19001008" || text === "nhom7@zalo.com") {
            item.style.cursor = "pointer";
            item.title = "Bấm để sao chép";

            item.addEventListener("click", function () {
                navigator.clipboard.writeText(text).then(() => {
                    const originalText = item.textContent;
                    item.innerHTML = `${originalText} <span class="text-warning small ms-2"><i class="bi bi-check2"></i> Đã sao chép</span>`;
                    setTimeout(() => {
                        item.textContent = originalText;
                    }, 1800);
                });
            });
        }
    });
});