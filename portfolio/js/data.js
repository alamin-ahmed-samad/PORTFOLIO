/* =========================================================
   DATA page — live spreadsheet animation
   ========================================================= */
(function () {
  "use strict";
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- sample dataset ---- */
  const ROWS = [
    ["Rahim Uddin", "Retail", "1,240", "Verified"],
    ["Nusrat Jahan", "Wholesale", "865", "Verified"],
    ["Sylhet Traders", "Retail", "3,102", "Verified"],
    ["Karim Sheikh", "Logistics", "478", "Verified"],
    ["Ayesha Begum", "Retail", "2,015", "Verified"],
    ["Hasan Ali", "Wholesale", "690", "Verified"],
    ["Fatema Akter", "Services", "1,507", "Verified"],
    ["Jalalabad Store", "Retail", "942", "Verified"],
    ["Mizanur Rahman", "Logistics", "1,338", "Verified"],
    ["Shahin Ahmed", "Services", "715", "Verified"]
  ];

  const body = document.querySelector("[data-sheet]");
  if (!body) return;

  const rowCount = document.querySelector("[data-sheet-count]");
  const rowEl = document.querySelector("[data-sheet-rows]");
  const fmt = (v) => (typeof window.AS_FMT === "function" ? window.AS_FMT(String(v)) : String(v));
  let total = 0;
  let timer = null;
  let started = false;

  const makeRow = (data, n, animate) => {
    const tr = document.createElement("tr");
    if (animate) tr.className = "is-new";
    tr.innerHTML =
      `<td>${n}</td><td>${data[0]}</td><td>${data[1]}</td><td>${data[2]}</td>` +
      `<td><span class="ok">${data[3]}</span></td>`;
    return tr;
  };

  const addRow = (animate) => {
    total += 1;
    const data = ROWS[(total - 1) % ROWS.length];
    body.appendChild(makeRow(data, total, animate));
    while (body.children.length > 6) body.removeChild(body.firstElementChild);
    if (rowCount) rowCount.textContent = fmt(String(total).padStart(4, "0"));
    if (rowEl) rowEl.textContent = fmt(String(total).padStart(4, "0"));
  };

  const syncRows = () => {
    const txt = fmt(String(total).padStart(4, "0"));
    if (rowCount) rowCount.textContent = txt;
    if (rowEl) rowEl.textContent = txt;
  };

  document.addEventListener("as:lang", syncRows);
  syncRows();

  const start = () => {
    if (started) return;
    started = true;
    for (let i = 0; i < 6; i++) addRow(false);
    if (reduce) return;
    timer = setInterval(() => {
      /* a hidden tab does not need new rows */
      if (!document.hidden) addRow(true);
    }, 1900);
  };

  const pause = () => {
    if (timer) { clearInterval(timer); timer = null; }
    started = false;
  };

  if (reduce || !("IntersectionObserver" in window)) {
    start();
  } else {
    /* stay observed, so scrolling away actually stops the timer */
    const io = new IntersectionObserver(
      (es) => {
        es.forEach((e) => {
          if (e.isIntersecting) start();
          else pause();
        });
      },
      { threshold: 0.15 }
    );
    io.observe(body.closest(".sheet") || body);
  }

  /* ---- gentle parallax on the ID card ---- */
  if (!reduce && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    const card = document.querySelector(".idcard");
    let raf = 0;
    let near = true;
    if (card && "IntersectionObserver" in window) {
      new IntersectionObserver((es) => { near = es[0].isIntersecting; }, { threshold: 0 }).observe(card);
    }
    window.addEventListener(
      "pointermove",
      (e) => {
        if (!card || raf || !near) return;
        raf = requestAnimationFrame(() => {
          const dx = (e.clientX - window.innerWidth / 2) / (window.innerWidth / 2);
          const dy = (e.clientY - window.innerHeight / 2) / (window.innerHeight / 2);
          card.style.transform = `translate3d(${dx * -7}px, ${dy * -7}px, 0) rotate(${dx * 0.6}deg)`;
          raf = 0;
        });
      },
      { passive: true }
    );
  }
})();
