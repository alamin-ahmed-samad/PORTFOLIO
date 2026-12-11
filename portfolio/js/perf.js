/* =========================================================
   PERF — keeps the site smooth on every device
   1. picks a "lite" tier up-front on weak hardware / slow links
   2. watches real frame times for the first scroll and demotes
      itself if the page is actually struggling
   3. marks html.is-scrolling so decorative animations can rest
   Nothing here changes the design on a capable machine.
   ========================================================= */
(function () {
  "use strict";

  const root = document.documentElement;
  const nav = navigator;
  const conn = nav.connection || nav.mozConnection || nav.webkitConnection || {};

  const cores = nav.hardwareConcurrency || 8;
  const mem = nav.deviceMemory || 8;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const slowLink =
    conn.saveData === true ||
    /(^|-)2g$/.test(conn.effectiveType || "") ||
    conn.effectiveType === "3g";

  const demote = (why) => {
    if (root.classList.contains("perf-lite")) return;
    root.classList.add("perf-lite");
    root.dataset.perf = why;
  };

  /* ---------- 1 · up-front guess ---------- */
  if (reduce) demote("reduced-motion");
  else if (cores <= 4) demote("cores");
  else if (mem <= 4) demote("memory");
  else if (slowLink) demote("network");

  /* ---------- 2 · scrolling flag ---------- */
  /* While the user is scrolling, the decorative loops are paused (aurora
     drift, grain shift, marquee, glow pulses). They are paused, never
     hidden: toggling a layer's visibility made the page flash lighter or
     darker on every scroll. A frozen frame looks identical, costs nothing. */
  let scrollTimer = 0;
  const onScroll = () => {
    if (!root.classList.contains("is-scrolling")) root.classList.add("is-scrolling");
    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(() => root.classList.remove("is-scrolling"), 220);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("wheel", onScroll, { passive: true });
  window.addEventListener("touchmove", onScroll, { passive: true });

  /* ---------- 3 · measure the first real scroll ---------- */
  let sampling = false;
  let done = root.classList.contains("perf-lite");
  const gaps = [];
  let last = 0;
  let frames = 0;

  const sample = (t) => {
    frames += 1;
    if (last) {
      const d = t - last;
      if (d > 0 && d < 250) gaps.push(d);
    }
    last = t;

    if (frames < 150 && t - (sample.t0 || (sample.t0 = t)) < 2200) {
      requestAnimationFrame(sample);
      return;
    }

    sampling = false;
    done = true;
    if (gaps.length < 20) return;

    gaps.sort((a, b) => a - b);
    const p75 = gaps[Math.floor(gaps.length * 0.75)] || 0;

    /* > ~26ms at the 75th percentile means we are dropping frames */
    if (p75 > 26) demote("measured-" + Math.round(p75) + "ms");
  };

  const startSampling = () => {
    if (sampling || done) return;
    sampling = true;
    requestAnimationFrame(sample);
  };

  window.addEventListener("scroll", startSampling, { passive: true, once: true });
  window.addEventListener("wheel", startSampling, { passive: true, once: true });
  window.addEventListener("touchmove", startSampling, { passive: true, once: true });

  /* ---------- 4 · let the browser settle after load ---------- */
  window.addEventListener("load", () => {
    /* decode work-gallery images off the main thread where supported */
    document.querySelectorAll("img[data-lazy-decode]").forEach((img) => {
      img.decoding = "async";
    });
  });
})();
