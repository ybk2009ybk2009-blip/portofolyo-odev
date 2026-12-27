document.addEventListener("DOMContentLoaded", () => {
  // 1. Footer'daki yılı otomatik güncelle
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 2. Mobil menü (Hamburger) aç/kapat
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });
  }

  // 3. İletişim Formu Doğrulama (Boş alan + E-posta formatı + Form sıfırlama)
  const contactForm = document.getElementById("contactForm");
  const feedback = document.getElementById("formFeedback");

  if (contactForm && feedback) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const fullName = document.getElementById("fullName").value.trim();
      const email = document.getElementById("email").value.trim();
      const subject = document.getElementById("subject").value.trim();
      const message = document.getElementById("message").value.trim();

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!fullName || !email || !subject || !message) {
        feedback.textContent = "Lütfen tüm alanları eksiksiz doldurun.";
        feedback.className = "form-feedback error";
        return;
      }

      if (!emailRegex.test(email)) {
        feedback.textContent = "Lütfen geçerli bir e-posta adresi girin.";
        feedback.className = "form-feedback error";
        return;
      }

      feedback.textContent =
        "Mesajınız başarıyla gönderildi. En kısa sürede dönüş yapılacaktır!";
      feedback.className = "form-feedback success";
      contactForm.reset();
    });
  }
});