/* Halaman Artikel: tautan yang ditandai data-noop memang belum memiliki tujuan artikel. */
(function () {
  "use strict";
  document.querySelectorAll("[data-noop]").forEach(function (link) {
    link.addEventListener("click", function (event) { event.preventDefault(); });
  });
})();