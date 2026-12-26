/* Interaksi halaman Beranda: angka statistik dan slider testimoni. */
(function () {
  "use strict";
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const counters = document.querySelectorAll("[data-count]");
  function animateCounter(el) {
    const target = parseInt(el.getAttribute("data-count"), 10);
    const suffix = el.getAttribute("data-suffix") || "";
    if (!Number.isFinite(target)) return;
    if (reduceMotion) { el.textContent = target + suffix; return; }
    const start = performance.now(), duration = 1400;
    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { animateCounter(entry.target); obs.unobserve(entry.target); }
      });
    }, { threshold: 0.5 });
    counters.forEach(function (el) { observer.observe(el); });
  } else { counters.forEach(animateCounter); }

  const slider = document.getElementById("testimonial-slider");
  const track = document.getElementById("slider-track");
  const dotsWrap = document.getElementById("slider-dots");
  const prevBtn = document.getElementById("prev-slide");
  const nextBtn = document.getElementById("next-slide");
  if (!slider || !track || !dotsWrap || !prevBtn || !nextBtn) return;

  const slides = Array.from(track.children);
  if (!slides.length) return;
  let current = 0, autoplayId = null, startX = null;
  const AUTOPLAY_MS = 6500;
  slides.forEach(function (slide, index) {
    slide.setAttribute("role", "group");
    slide.setAttribute("aria-roledescription", "slide");
    slide.setAttribute("aria-label", (index + 1) + " dari " + slides.length);
    const dot = document.createElement("button");
    dot.type = "button"; dot.setAttribute("role", "tab");
    dot.setAttribute("aria-label", "Tampilkan cerita ke-" + (index + 1));
    dot.addEventListener("click", function () { goTo(index); restart(); });
    dotsWrap.appendChild(dot);
  });
  const dots = Array.from(dotsWrap.children);
  function goTo(index) {
    current = (index + slides.length) % slides.length;
    track.style.transform = "translateX(-" + current * 100 + "%)";
    slides.forEach(function (slide, i) {
      slide.setAttribute("aria-hidden", String(i !== current));
      if ("inert" in slide) slide.inert = i !== current;
    });
    dots.forEach(function (dot, i) {
      dot.classList.toggle("is-active", i === current);
      dot.setAttribute("aria-selected", String(i === current));
      dot.tabIndex = i === current ? 0 : -1;
    });
  }
  function stop() { if (autoplayId) { clearInterval(autoplayId); autoplayId = null; } }
  function start() { if (!reduceMotion && !autoplayId) autoplayId = setInterval(function () { goTo(current + 1); }, AUTOPLAY_MS); }
  function restart() { stop(); start(); }
  nextBtn.addEventListener("click", function () { goTo(current + 1); restart(); });
  prevBtn.addEventListener("click", function () { goTo(current - 1); restart(); });
  slider.addEventListener("mouseenter", stop);
  slider.addEventListener("mouseleave", start);
  slider.addEventListener("focusin", stop);
  slider.addEventListener("focusout", function (e) { if (!slider.contains(e.relatedTarget)) start(); });
  document.addEventListener("visibilitychange", function () { document.hidden ? stop() : start(); });
  track.addEventListener("pointerdown", function (e) { startX = e.clientX; });
  track.addEventListener("pointerup", function (e) {
    if (startX === null) return;
    const delta = e.clientX - startX; startX = null;
    if (Math.abs(delta) < 45) return;
    goTo(current + (delta < 0 ? 1 : -1)); restart();
  });
  track.addEventListener("pointercancel", function () { startX = null; });
  slider.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight") { goTo(current + 1); restart(); }
    if (e.key === "ArrowLeft") { goTo(current - 1); restart(); }
  });
  goTo(0); start();
})();