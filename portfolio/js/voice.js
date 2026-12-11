/* =========================================================
   VOICE — audio player for the spoken introductions
   - the file is only fetched on the first press of play
   - one shared <audio> per page, rebuilt when the language flips
   - the progress loop runs only while sound is actually playing
   ========================================================= */
(function () {
  "use strict";

  const el = document.querySelector("[data-voice]");
  if (!el) return;

  const btn = el.querySelector("[data-voice-toggle]");
  if (!btn) return;
  const wave = el.querySelector("[data-voice-wave]");
  const barsWrap = el.querySelector("[data-voice-bars]");
  const nowEl = el.querySelector("[data-voice-now]");
  const totEl = el.querySelector("[data-voice-total]");
  const cursor = el.querySelector("[data-voice-cursor]");
  if (!wave || !barsWrap) return;

  /* ---------- waveform shape (deterministic, speech-like) ---------- */
  const COUNT = 64;
  const heights = (() => {
    let seed = 20260214;
    const rnd = () => {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return seed / 4294967296;
    };
    const out = [];
    for (let i = 0; i < COUNT; i++) {
      /* envelope: quiet at the edges, busier through the middle */
      const t = i / (COUNT - 1);
      const env = 0.42 + 0.58 * Math.sin(Math.PI * Math.pow(t, 0.82));
      const jitter = 0.55 + rnd() * 0.75;
      out.push(Math.max(12, Math.min(100, env * jitter * 100)));
    }
    return out;
  })();

  const bars = heights.map((h) => {
    const s = document.createElement("span");
    s.style.setProperty("--h", h.toFixed(1) + "%");
    barsWrap.appendChild(s);
    return s;
  });

  /* ---------- state ---------- */
  let audio = null;
  let raf = 0;
  let lit = -1;
  let ready = false;

  /* the language lives on <html lang>, set by prefs.js and i18n.js */
  const curLang = () => (document.documentElement.lang === "bn" ? "bn" : "en");
  const srcFor = (lang) => (lang === "bn" ? el.dataset.srcBn : el.dataset.srcEn);
  const BN_DIGITS = "০১২৩৪৫৬৭৮৯";
  const fmt = (s) => {
    if (!isFinite(s) || s < 0) s = 0;
    const m = Math.floor(s / 60);
    const r = Math.floor(s % 60);
    const out = m + ":" + String(r).padStart(2, "0");
    return curLang() === "bn" ? out.replace(/\d/g, (d) => BN_DIGITS[+d]) : out;
  };

  const paint = (p, force) => {
    /* the playhead moves every frame; the bars only change on a boundary */
    if (cursor) cursor.style.left = (p * 100).toFixed(2) + "%";
    const n = Math.round(p * COUNT);
    if (n === lit && !force) return;
    if (n > lit) for (let i = Math.max(lit, 0); i < n; i++) bars[i].classList.add("is-on");
    else for (let i = n; i < lit; i++) bars[i].classList.remove("is-on");
    lit = n;
    if (wave.getAttribute("aria-valuenow") !== null) {
      wave.setAttribute("aria-valuenow", String(Math.round(p * 100)));
    }
  };

  const tick = () => {
    if (!audio) return;
    const d = audio.duration;
    if (d > 0) {
      paint(audio.currentTime / d);
      if (nowEl) nowEl.textContent = fmt(audio.currentTime);
    }
    raf = audio.paused ? 0 : requestAnimationFrame(tick);
  };

  /* ---------- audio ---------- */
  const totalHint = () => {
    const v = (curLang() === "bn" ? el.dataset.durBn : el.dataset.durEn) || "0:00";
    return curLang() === "bn" ? v.replace(/\d/g, (d) => BN_DIGITS[+d]) : v;
  };

  function build() {
    audio = new Audio();
    audio.preload = "none";
    audio.src = srcFor(curLang());
    audio.addEventListener("loadedmetadata", () => {
      ready = true;
      if (totEl) totEl.textContent = fmt(audio.duration);
    });
    audio.addEventListener("ended", () => {
      el.classList.remove("is-playing");
      el.classList.add("is-paused");
      btn.setAttribute("aria-pressed", "false");
      btn.setAttribute("aria-label", btn.dataset.labelPlay || "Play the voice introduction");
      cancelAnimationFrame(raf);
      raf = 0;
      paint(0);
      if (nowEl) nowEl.textContent = fmt(0);
      if (cursor) cursor.style.left = "0%";
    });
    audio.addEventListener("error", () => {
      /* a missing file should not remove the card — keep the layout intact */
      el.classList.add("is-error");
      btn.disabled = true;
    });
  }

  function toggle() {
    if (!audio) build();
    if (audio.paused) {
      audio.play().then(() => {
        el.classList.add("is-playing");
        el.classList.remove("is-paused");
        btn.setAttribute("aria-pressed", "true");
        btn.setAttribute("aria-label", btn.dataset.labelPause || "Pause the voice introduction");
        if (nowEl) nowEl.textContent = fmt(audio.currentTime);
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(tick);
      }).catch(() => {
        /* autoplay blocked or file missing — fail quietly */
        el.classList.add("is-error");
      });
    } else {
      audio.pause();
      el.classList.remove("is-playing");
      el.classList.add("is-paused");
      btn.setAttribute("aria-pressed", "false");
      btn.setAttribute("aria-label", btn.dataset.labelPlay || "Play the voice introduction");
      cancelAnimationFrame(raf);
      raf = 0;
    }
  }

  function seekFromEvent(e) {
    if (!audio || !ready) return;
    const r = wave.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    audio.currentTime = p * audio.duration;
    paint(p, true);
    if (nowEl) nowEl.textContent = fmt(audio.currentTime);
    if (wave.getAttribute("aria-valuenow") !== null) {
      wave.setAttribute("aria-valuenow", String(Math.round(p * 100)));
    }
  }

  /* ---------- wiring ---------- */
  btn.addEventListener("click", toggle);

  wave.addEventListener("pointerdown", (e) => {
    seekFromEvent(e);
    wave.setPointerCapture?.(e.pointerId);
  });

  wave.addEventListener("keydown", (e) => {
    if (!audio) return;
    if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      toggle();
      return;
    }
    if (!ready) return;
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      const step = e.shiftKey ? 10 : 5;
      audio.currentTime = Math.min(
        audio.duration,
        Math.max(0, audio.currentTime + (e.key === "ArrowRight" ? step : -step))
      );
      paint(audio.currentTime / audio.duration);
      if (nowEl) nowEl.textContent = fmt(audio.currentTime);
    }
  });

  /* ---------- language swap ---------- */
  const swapLang = () => {
    const next = srcFor(curLang());
    /* before the first press there is nothing loaded — only the hint changes */
    if (!audio) {
      if (totEl) totEl.textContent = totalHint();
      return;
    }
    if (audio.src.endsWith(next)) return;
    audio.pause();
    cancelAnimationFrame(raf);
    raf = 0;
    ready = false;
    audio.src = next;
    audio.load();
    el.classList.remove("is-playing");
    el.classList.add("is-paused");
    btn.setAttribute("aria-pressed", "false");
    btn.setAttribute("aria-label", btn.dataset.labelPlay || "Play the voice introduction");
    paint(0);
    if (nowEl) nowEl.textContent = fmt(0);
    if (totEl) totEl.textContent = totalHint();
  };

  new MutationObserver(swapLang).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["lang"],
  });
  if (nowEl) nowEl.textContent = fmt(0);
  if (totEl) totEl.textContent = totalHint();

  /* ---------- never keep sound running off-page ---------- */
  const stop = () => {
    if (audio && !audio.paused) audio.pause();
    cancelAnimationFrame(raf);
    raf = 0;
  };
  window.addEventListener("pagehide", stop);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stop();
  });
})();
