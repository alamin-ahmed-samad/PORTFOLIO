/* =========================================================
   CORE — shared behaviour for every page
   ========================================================= */
(function () {
  "use strict";

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  /* perf.js runs first and may have already demoted the page */
  const lite = () => document.documentElement.classList.contains("perf-lite");

  const asFmt = (v) => (typeof window.AS_FMT === "function" ? window.AS_FMT(String(v)) : String(v));
  const BN_DIGITS = "০১২৩৪৫৬৭৮৯";
  const pad2 = (n) => String(n).padStart(2, "0");
  const locNum = (n) =>
    document.documentElement.lang === "bn"
      ? pad2(n).replace(/\d/g, (d) => BN_DIGITS[+d])
      : pad2(n);

  /* drawer, lightbox and hire dialog can overlap; count the locks so one
     closing does not unlock the page while another is still open */
  let scrollLocks = 0;
  const lockScroll = () => {
    scrollLocks += 1;
    if (scrollLocks === 1) document.body.style.overflow = "hidden";
  };
  const unlockScroll = () => {
    if (scrollLocks > 0) scrollLocks -= 1;
    if (scrollLocks === 0) document.body.style.overflow = "";
  };

  /* ---------- year ---------- */
  $$("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));

  /* ---------- scroll progress ---------- */
  const bar = $(".progress");
  if (bar) {
    let raf = 0;
    let span = 1;
    const measure = () => {
      span = document.documentElement.scrollHeight - window.innerHeight;
    };
    const tick = () => {
      const p = span > 0 ? window.scrollY / span : 0;
      bar.style.transform = `scaleX(${Math.min(p, 1)})`;
      raf = 0;
    };
    window.addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(tick); }, { passive: true });
    /* scrollHeight forces layout, so read it once and on resize only */
    let rt = 0;
    const remeasure = () => {
      clearTimeout(rt);
      rt = setTimeout(() => { measure(); tick(); }, 180);
    };
    window.addEventListener("resize", remeasure, { passive: true });
    window.addEventListener("load", remeasure);
    measure();
    tick();
  }

  /* ---------- sticky header ---------- */
  const header = $(".nav, .topbar");
  if (header) {
    let raf = 0;
    let stuck = null;
    const onScroll = () => {
      const next = window.scrollY > 24;
      if (next !== stuck) { stuck = next; header.classList.toggle("is-stuck", next); }
      raf = 0;
    };
    window.addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(onScroll); }, { passive: true });
    onScroll();
  }

  /* ---------- mobile drawer ---------- */
  const burger = $(".burger, .burger-d");
  if (burger) {
    const closeDrawer = () => {
      if (!document.body.classList.contains("menu-open")) return;
      document.body.classList.remove("menu-open");
      burger.setAttribute("aria-expanded", "false");
      unlockScroll();
    };
    burger.addEventListener("click", () => {
      const open = document.body.classList.toggle("menu-open");
      burger.setAttribute("aria-expanded", String(open));
      if (open) lockScroll(); else unlockScroll();
    });
    $$(".drawer a, .drawer-d a").forEach((a) => a.addEventListener("click", closeDrawer));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeDrawer();
    });
  }

  /* ---------- reveal on scroll ---------- */
  const revealables = $$("[data-reveal], .split");
  if (revealables.length) {
    if (!("IntersectionObserver" in window) || reduce) {
      revealables.forEach((el) => el.classList.add("is-in"));
    } else {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((en) => {
            if (en.isIntersecting) {
              en.target.classList.add("is-in");
              io.unobserve(en.target);
            }
          });
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
      );
      revealables.forEach((el) => io.observe(el));
    }
  }

  /* ---------- bars fill when visible ---------- */
  const bars = $$(".bar, .lang");
  if (bars.length) {
    if (!("IntersectionObserver" in window)) {
      bars.forEach((b) => b.classList.add("is-in"));
    } else {
      const io2 = new IntersectionObserver(
        (entries) => {
          entries.forEach((en) => {
            if (en.isIntersecting) { en.target.classList.add("is-in"); io2.unobserve(en.target); }
          });
        },
        { threshold: 0.4 }
      );
      bars.forEach((b) => io2.observe(b));
    }
  }

  /* ---------- counters ---------- */
  const counters = $$("[data-count]");
  if (counters.length) {
    const fmt = (v) => (typeof window.AS_FMT === "function" ? window.AS_FMT(v) : v);
    const run = (el) => {
      const target = parseFloat(el.dataset.count);
      const dec = (el.dataset.dec | 0);
      const dur = 1500;
      const start = performance.now();
      const pad = el.dataset.pad === "1";
      const step = (now) => {
        const p = Math.min((now - start) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        let v = target * eased;
        el.textContent = fmt(pad && target >= 10
          ? String(Math.round(v)).padStart(2, "0")
          : v.toFixed(dec));
        if (p < 1) requestAnimationFrame(step);
        else el.textContent = fmt(pad && target >= 10 ? String(target).padStart(2, "0") : target.toFixed(dec));
      };
      requestAnimationFrame(step);
    };
    if (reduce || !("IntersectionObserver" in window)) counters.forEach(run);
    else {
      const io3 = new IntersectionObserver((es) => {
        es.forEach((e) => { if (e.isIntersecting) { run(e.target); io3.unobserve(e.target); } });
      }, { threshold: 0.6 });
      counters.forEach((c) => io3.observe(c));
    }
  }

  /* ---------- marquee duplication ---------- */
  $$(".crawl__track, .ticker__row").forEach((track) => {
    if (track.dataset.cloned === "1") return;
    track.innerHTML += track.innerHTML;
    track.dataset.cloned = "1";
  });

  /* ---------- halo cursor ---------- */
  const halo = $(".halo");
  if (halo && fine && !reduce && !lite()) {
    let tx = 0, ty = 0, cx = 0, cy = 0, on = false, raf = 0;
    const loop = () => {
      cx += (tx - cx) * 0.12;
      cy += (ty - cy) * 0.12;
      halo.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0)`;
      /* once it has caught up, stop the loop entirely */
      if (Math.abs(tx - cx) < 0.6 && Math.abs(ty - cy) < 0.6) { raf = 0; return; }
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", (e) => {
      tx = e.clientX; ty = e.clientY;
      if (!on) { on = true; halo.classList.add("is-on"); }
      if (!raf) raf = requestAnimationFrame(loop);
    }, { passive: true });
    window.addEventListener("pointerleave", () => halo.classList.remove("is-on"));
    halo.style.transform = "translate3d(-999px,-999px,0)";
  }

  /* ---------- 3D tilt ---------- */
  if (fine && !reduce && !lite()) {
    $$("[data-tilt]").forEach((el) => {
      const max = parseFloat(el.dataset.tilt) || 7;
      let raf = 0;
      let r = null;
      let px = 0;
      let py = 0;
      const paint = () => {
        el.style.transform =
          `perspective(900px) rotateX(${(-py * max).toFixed(2)}deg) ` +
          `rotateY(${(px * max).toFixed(2)}deg) translateY(-4px)`;
        raf = 0;
      };
      el.addEventListener("pointerenter", () => { r = el.getBoundingClientRect(); }, { passive: true });
      el.addEventListener("pointermove", (e) => {
        if (!r) r = el.getBoundingClientRect();
        px = (e.clientX - r.left) / r.width - 0.5;
        py = (e.clientY - r.top) / r.height - 0.5;
        if (!raf) raf = requestAnimationFrame(paint);
      }, { passive: true });
      el.addEventListener("pointerleave", () => {
        r = null;
        if (raf) { cancelAnimationFrame(raf); raf = 0; }
        el.style.transform = "";
      });
    });
  }

  /* ---------- lightbox ---------- */
  const lb = $("[data-lb]");
  if (lb) {
    const img = $(".lb__img", lb);
    const capT = $(".lb__cap b", lb);
    const capM = $(".lb__cap span", lb);
    let items = [];
    let idx = 0;

    const CAT_BN = { Web: "ওয়েব", Data: "ডেটা", Work: "কাজ" };
    const titleOf = (el) => {
      const t = el.dataset.title;
      if (t) return t;
      const im = el.querySelector("img");
      return im && im.alt ? im.alt : "Sample";
    };
    const render = () => {
      const it = items[idx];
      if (!it) return;
      const src = it.dataset.full || it.getAttribute("href");
      img.style.opacity = "0";
      const pre = new Image();
      pre.onload = () => {
        img.src = src;
        img.style.opacity = "1";
      };
      pre.src = src;
      if (capT) capT.textContent = titleOf(it);
      if (capM) {
        const bn = document.documentElement.lang === "bn";
        const cat = it.dataset.cat || "Work";
        const label = bn ? (CAT_BN[cat] || cat) : cat;
        capM.textContent = `${label} · ${locNum(idx + 1)} / ${locNum(items.length)}`;
      }
    };
    const open = (i) => {
      if (i < 0) return;
      idx = i;
      render();
      if (!lb.classList.contains("is-open")) lockScroll();
      lb.classList.add("is-open");
      lb.setAttribute("aria-hidden", "false");
    };
    const close = () => {
      if (!lb.classList.contains("is-open")) return;
      lb.classList.remove("is-open");
      lb.setAttribute("aria-hidden", "true");
      unlockScroll();
    };
    const step = (d) => {
      idx = (idx + d + items.length) % items.length;
      render();
    };

    document.addEventListener("click", (e) => {
      const link = e.target.closest("[data-full]");
      if (link) {
        e.preventDefault();
        items = $$("[data-full]").filter((el) => !el.classList.contains("is-hidden"));
        open(items.indexOf(link));
        return;
      }
      if (e.target.closest("[data-lb-close]")) close();
      if (e.target.closest("[data-lb-prev]")) step(-1);
      if (e.target.closest("[data-lb-next]")) step(1);
    });
    lb.addEventListener("click", (e) => { if (e.target === lb) close(); });
    document.addEventListener("keydown", (e) => {
      if (!lb.classList.contains("is-open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    });
    /* keep the caption in the current language while it is open */
    document.addEventListener("as:lang", () => {
      if (lb.classList.contains("is-open")) render();
    });
  }

  /* ---------- hire dialog ---------- */
  const hireDlg = $("[data-hire-dialog]");
  if (hireDlg) {
    let hireTrigger = null;
    let hireLocked = false;
    const hireStatus = $("[data-hire-status]", hireDlg);

    const finishHire = () => {
      if (hireLocked) { unlockScroll(); hireLocked = false; }
      if (hireTrigger && typeof hireTrigger.focus === "function") hireTrigger.focus();
      hireTrigger = null;
    };
    const closeHire = () => {
      if (hireDlg.open) hireDlg.close();
      else { hireDlg.removeAttribute("open"); finishHire(); }
    };
    const openHire = (e) => {
      if (e) e.preventDefault();
      hireTrigger = (e && e.currentTarget) || document.activeElement;
      if (hireStatus) hireStatus.textContent = "";
      if (!hireLocked) { lockScroll(); hireLocked = true; }
      if (typeof hireDlg.showModal === "function") {
        if (!hireDlg.open) hireDlg.showModal();
      } else {
        hireDlg.setAttribute("open", "");
      }
    };

    $$("[data-hire]").forEach((el) => el.addEventListener("click", openHire));
    $$("[data-hire-close]", hireDlg).forEach((el) => el.addEventListener("click", closeHire));
    hireDlg.addEventListener("close", finishHire);
    hireDlg.addEventListener("click", (e) => { if (e.target === hireDlg) closeHire(); });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && hireDlg.hasAttribute("open") && typeof hireDlg.showModal !== "function") closeHire();
    });

    /* email — copy the address first, then hand off to the mail app */
    const legacyCopy = (text) => {
      try {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.cssText = "position:fixed;top:-9999px;left:-9999px;opacity:0";
        document.body.appendChild(ta);
        ta.select();
        const ok = document.execCommand("copy");
        ta.remove();
        return ok;
      } catch (err) {
        return false;
      }
    };
    const copyText = (text) => {
      if (navigator.clipboard && window.isSecureContext) {
        return navigator.clipboard.writeText(text).then(() => true).catch(() => legacyCopy(text));
      }
      return Promise.resolve(legacyCopy(text));
    };

    const mailBtn = $("[data-hire-mail]", hireDlg);
    if (mailBtn) {
      mailBtn.addEventListener("click", async () => {
        const email = mailBtn.dataset.email || "samad54466467@gmail.com";
        const ok = await copyText(email);
        const bn = document.documentElement.lang === "bn";
        if (hireStatus) {
          hireStatus.textContent = ok
            ? (bn ? "ইমেইল ঠিকানা কপি হয়েছে।" : "Email address copied.")
            : (bn ? "ইমেইল ঠিকানা: " : "Email: ") + email;
          clearTimeout(mailBtn._statusTimer);
          mailBtn._statusTimer = setTimeout(() => { hireStatus.textContent = ""; }, 6000);
        }
        const launch = document.createElement("a");
        launch.href = "mailto:" + email;
        launch.style.display = "none";
        document.body.appendChild(launch);
        launch.click();
        launch.remove();
      });
    }

    /* close after starting a WhatsApp chat or a phone call */
    $$("a.hire__opt", hireDlg).forEach((a) => {
      a.addEventListener("click", () => { setTimeout(closeHire, 0); });
    });
  }

  /* ---------- filters ---------- */
  $$("[data-filter-group]").forEach((group) => {
    const grid = document.querySelector(group.dataset.filterGroup);
    if (!grid) return;
    group.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-filter]");
      if (!btn) return;
      $$("[data-filter]", group).forEach((b) => b.classList.toggle("is-on", b === btn));
      const f = btn.dataset.filter;
      $$("[data-cat]", grid).forEach((tile) => {
        const show = f === "all" || tile.dataset.cat === f;
        tile.classList.toggle("is-hidden", !show);
      });
      const out = document.querySelector("[data-count-out]");
      if (out) out.textContent = asFmt($$("[data-cat]:not(.is-hidden)", grid).length);
    });
  });

  /* ---------- active nav on scroll ---------- */
  const secs = $$("section[id]");
  const navLinks = $$(".nav__links a[href^='#'], .tb__nav a[href^='#']");
  if (secs.length && navLinks.length) {
    const io4 = new IntersectionObserver(
      (es) => {
        es.forEach((e) => {
          if (!e.isIntersecting) return;
          navLinks.forEach((a) =>
            a.classList.toggle("is-active", a.getAttribute("href") === "#" + e.target.id)
          );
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    secs.forEach((s) => io4.observe(s));
  }

  /* ---------- page transition ---------- */
  const curtain = $(".curtain");
  if (curtain) {
    $$("a[data-transition]").forEach((a) => {
      a.addEventListener("click", (e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault();
        document.body.classList.add("is-leaving");
        setTimeout(() => (window.location.href = a.href), reduce ? 0 : 560);
      });
    });
    window.addEventListener("pageshow", () => document.body.classList.remove("is-leaving"));
  }

  /* ---------- script-owned numbers follow the language ---------- */
  document.addEventListener("as:lang", () => {
    $$("[data-count]").forEach((el) => {
      const target = parseFloat(el.dataset.count);
      if (!Number.isFinite(target)) return;
      const dec = el.dataset.dec | 0;
      const pad = el.dataset.pad === "1";
      el.textContent = asFmt(
        pad && target >= 10
          ? String(Math.round(target)).padStart(2, "0")
          : target.toFixed(dec)
      );
    });
    const out = $("[data-count-out]");
    if (out) {
      const group = $("[data-filter-group]");
      const grid = (group && $(group.dataset.filterGroup)) || $("#workGrid");
      if (grid) out.textContent = asFmt($$("[data-cat]:not(.is-hidden)", grid).length);
    }
  });
})();
