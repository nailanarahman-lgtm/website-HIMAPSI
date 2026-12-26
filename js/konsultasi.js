/* Accordion pertanyaan umum pada halaman Konsultasi. */
(function () {
  "use strict";
  const buttons = Array.from(document.querySelectorAll(".faq-q"));
  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      const item = button.closest(".faq-item");
      const willOpen = button.getAttribute("aria-expanded") !== "true";
      buttons.forEach(function (other) {
        if (other === button) return;
        other.setAttribute("aria-expanded", "false");
        other.closest(".faq-item")?.classList.remove("is-open");
      });
      button.setAttribute("aria-expanded", String(willOpen));
      if (item) item.classList.toggle("is-open", willOpen);
    });
  });
})();