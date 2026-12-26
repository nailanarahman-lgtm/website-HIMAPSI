/* Validasi formulir Kontak dan pengiriman pesan melalui WhatsApp. */
(function () {
  "use strict";
  const form = document.getElementById("contact-form");
  if (!form) return;
  const successBox = document.getElementById("form-success");
  const successText = document.getElementById("success-text");
  const successWa = document.getElementById("success-wa");
  const WA_NUMBER = "6287826567211";
  const fields = {
    nama: { el: document.getElementById("nama"), err: document.getElementById("err-nama"),
      validate: v => !v.trim() ? "Nama wajib diisi." : v.trim().length < 2 ? "Nama minimal 2 karakter." : "" },
    wa: { el: document.getElementById("wa"), err: document.getElementById("err-wa"),
      validate: v => !v.trim() ? "Nomor WhatsApp wajib diisi." : !/^(?:\+62|62|0)8[1-9][0-9]{6,11}$/.test(v.trim().replace(/[\s\-().]/g, "")) ? "Format nomor tidak valid. Contoh: 081234567890." : "" },
    topik: { el: document.getElementById("topik"), err: document.getElementById("err-topik"),
      validate: v => !v ? "Silakan pilih topik." : "" },
    pesan: { el: document.getElementById("pesan"), err: document.getElementById("err-pesan"),
      validate: v => !v.trim() ? "Pesan wajib diisi." : v.trim().length < 10 ? "Tulis pesan minimal 10 karakter." : "" }
  };
  function showError(field, message) {
    const wrap = field.el.closest(".field");
    if (wrap) wrap.classList.add("has-error");
    if (field.err) field.err.textContent = message;
    field.el.setAttribute("aria-invalid", "true");
  }
  function clearError(field) {
    const wrap = field.el.closest(".field");
    if (wrap) wrap.classList.remove("has-error");
    if (field.err) field.err.textContent = "";
    field.el.removeAttribute("aria-invalid");
  }
  Object.keys(fields).forEach(function (key) {
    const field = fields[key];
    if (!field.el) return;
    const eventName = field.el.tagName === "SELECT" ? "change" : "input";
    field.el.addEventListener(eventName, function () {
      if (field.el.closest(".field")?.classList.contains("has-error")) clearError(field);
    });
    field.el.addEventListener("blur", function () {
      if (field.el.value.trim() !== "") {
        const message = field.validate(field.el.value);
        message ? showError(field, message) : clearError(field);
      }
    });
  });
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    let firstInvalid = null;
    Object.keys(fields).forEach(function (key) {
      const field = fields[key], message = field.validate(field.el.value);
      if (message) { showError(field, message); if (!firstInvalid) firstInvalid = field.el; }
      else clearError(field);
    });
    if (firstInvalid) {
      if (successBox) successBox.hidden = true;
      firstInvalid.focus(); return;
    }
    const message = "Halo HIMAPSI! Saya ingin menghubungi layanan.\\n\\n" +
      "Nama: " + fields.nama.el.value.trim() + "\\n" +
      "WhatsApp: " + fields.wa.el.value.trim() + "\\n" +
      "Topik: " + fields.topik.el.value + "\\n\\nPesan:\\n" +
      fields.pesan.el.value.trim();
    const waUrl = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(message);
    if (successWa) successWa.href = waUrl;
    if (successText) successText.textContent = "Kami membuka WhatsApp untuk melanjutkan pesanmu. Jika tidak terbuka otomatis, klik tombol di bawah.";
    if (successBox) successBox.hidden = false;
    form.reset();
    Object.keys(fields).forEach(key => clearError(fields[key]));
    window.open(waUrl, "_blank", "noopener");
    if (successBox) successBox.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "nearest" });
  });
})();