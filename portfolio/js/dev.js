/* =========================================================
   DEVELOPER page — code reveal + parallax
   ========================================================= */
(function () {
  "use strict";
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  /* ---- sequential code lines ---- */
  const code = document.querySelector("[data-code]");
  if (code) {
    const lines = $$(".cl", code);
    lines.forEach((l, i) => l.style.setProperty("--i", i));
    if (reduce) {
      code.classList.add("is-on");
    } else {
      const io = new IntersectionObserver(
        (es) => {
          es.forEach((e) => {
            if (e.isIntersecting) { code.classList.add("is-on"); io.disconnect(); }
          });
        },
        { threshold: 0.25 }
      );
      io.observe(code);
    }
  }

  /* ---- aurora drift reacts to scroll (one write per frame) ---- */
  const lite = document.documentElement.classList.contains("perf-lite");
  if (!reduce && !lite) {
    const aurora = document.querySelector(".aurora");
    if (aurora) {
      let raf = 0;
      let y = 0;
      const paint = () => {
        aurora.style.transform = `translate3d(0, ${(y * 0.14).toFixed(1)}px, 0)`;
        raf = 0;
      };
      window.addEventListener(
        "scroll",
        () => {
          y = Math.min(window.scrollY, 900);
          if (!raf) raf = requestAnimationFrame(paint);
        },
        { passive: true }
      );
    }
  }
})();
