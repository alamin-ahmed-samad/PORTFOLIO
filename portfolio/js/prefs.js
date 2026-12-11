/* =========================================================
   PREFS — theme + language controllers
   Default theme is "dark" (Obsidian Rose, from the component
   sheet). The choice persists; the head script applies it
   before first paint so there is no flash.
   ========================================================= */
(function () {
  "use strict";

  const root = document.documentElement;
  const KEY_T = "as-theme";
  const KEY_L = "as-lang";
  const META = { dark: "#33464c", light: "#eef1ec" };

  const read = (k, fallback) => {
    try { return localStorage.getItem(k) || fallback; } catch (e) { return fallback; }
  };
  const write = (k, v) => {
    try { localStorage.setItem(k, v); } catch (e) { /* private mode */ }
  };

  /* the Bengali web font is only downloaded once it is actually needed */
  const ensureBnFont = () => {
    const f = document.getElementById("font-bn");
    if (f && f.media !== "all") f.media = "all";
  };

  let theme = read(KEY_T, "dark") === "light" ? "light" : "dark";
  let lang = read(KEY_L, "en") === "bn" ? "bn" : "en";

  /* ---------- theme ---------- */
  function paintTheme(next, animate) {
    theme = next;
    if (animate) {
      root.classList.add("theme-swap");
      window.setTimeout(() => root.classList.remove("theme-swap"), 620);
    }
    root.setAttribute("data-theme", theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", META[theme]);
    sync();
  }

  function sync() {
    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      const light = theme === "light";
      btn.setAttribute("aria-pressed", String(light));
      btn.setAttribute("aria-label", lang === "bn"
        ? (light ? "ডার্ক থিমে যান" : "লাইট থিমে যান")
        : (light ? "Switch to dark theme" : "Switch to light theme"));
      btn.setAttribute("title", lang === "bn" ? "থিম" : "Theme");
    });
    document.querySelectorAll("[data-lang-group]").forEach((group) => {
      group.setAttribute("data-active", lang);
      group.querySelectorAll("[data-lang]").forEach((b) => {
        b.setAttribute("aria-pressed", String(b.dataset.lang === lang));
      });
    });
  }

  /* ---------- language ---------- */
  function paintLang(next) {
    lang = next === "bn" ? "bn" : "en";
    root.setAttribute("lang", lang);
    if (lang === "bn") ensureBnFont();
    if (window.AS_I18N) {
      window.AS_I18N.setLang(lang);
      window.AS_I18N.watchDynamic();
    }
    sync();
  }

  /* ---------- wiring ---------- */
  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-theme-toggle]");
    if (t) {
      paintTheme(theme === "dark" ? "light" : "dark", true);
      write(KEY_T, theme);
      return;
    }
    const l = e.target.closest("[data-lang]");
    if (l) {
      paintLang(l.dataset.lang);
      write(KEY_L, lang);
    }
  });

  /* keep the dock in sync when the keyboard flips the theme */
  window.addEventListener("keydown", (e) => {
    if (e.altKey && (e.key === "t" || e.key === "T")) {
      paintTheme(theme === "dark" ? "light" : "dark", true);
      write(KEY_T, theme);
    }
  });

  /* first paint: head script already set the attributes, just mirror state */
  root.setAttribute("data-theme", theme);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", META[theme]);

  if (lang === "bn") paintLang("bn");
  else { root.setAttribute("lang", "en"); sync(); }
})();
