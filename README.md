# Alamin Ahmed Samad — Portfolio

Two completely separate portfolios, one for each profession, plus a gateway page that
lets a visitor pick which one they came for.

```
portfolio/
├── index.html            ← gateway: "Two crafts. One standard." → choose a profile
├── developer.html        ← AI-Assisted Web Developer (violet / liquid glass)
├── data.html             ← Data Entry Specialist (amber / chrome paper)
│
├── css/
│   ├── base.css          shared reset, tokens, reveal engine, marquee, lightbox
│   ├── gate.css          gateway page design system
│   ├── dev.css           developer page design system
│   ├── data.css          data page design system
│   └── theme.css         Obsidian Rose / Porcelain Rose themes + the control dock
│
├── js/
│   ├── core.js           nav, drawer, reveal, counters, marquee, tilt, lightbox
│   ├── i18n.js           English ⇄ বাংলা dictionary + in-place DOM translator
│   ├── prefs.js          theme + language controllers (persisted)
│   ├── dev.js            sequential code-line reveal, scroll parallax
│   └── data.js           live spreadsheet animation, ID-card parallax
│
└── assets/
    ├── img/              portrait-dev.webp · portrait-data.webp
    ├── work/             37 optimised WebP samples (25 web · 12 data)
    ├── cv/               both CV PDFs
    └── favicon.svg
```

## Theme — “Obsidian Rose”

The default theme is lifted from the component sheet: a deep slate-teal ground,
a rose-pink primary, lime as the support accent, neumorphic panels with a soft
inner light edge. A light counterpart (“Porcelain Rose”) reuses the same hue
family on porcelain.

| Token | Dark (default) | Light |
|---|---|---|
| `--bg` / wash | `#33464c` → `#24333a` | `#f5f4ee` → `#e3e8e1` |
| `--accent` (primary) | rose `#ffa1b1` | `#c53a58` |
| `--accent-2` (support) | lime `#bfe58c` | `#4f8b52` |
| `--accent-3` (info) | cyan `#7fc9dd` | `#1f7f96` |
| `--ink` | `#eef4f1` | `#14201e` |

Both themes are defined once in `css/theme.css`; the page sheets only consume
tokens, so a single attribute on `<html>` (`data-theme="light"`) re-themes all
three pages. `localStorage` remembers the choice and an inline head script
applies it before first paint, so there is no flash.

## The three page layouts

| | Gateway | Developer | Data Entry |
|---|---|---|---|
| **Palette** | rose → cyan aurora | rose `#ffa1b1` + cyan `#7fc9dd` | rose `#ffa1b1` + chrome |
| **Display font** | Bricolage Grotesque | Bricolage Grotesque | Instrument Serif |
| **Body / mono** | Manrope / JetBrains Mono | Manrope / JetBrains Mono | Plus Jakarta Sans / IBM Plex Mono |
| **Surface** | liquid glass + grain | liquid glass + one dark band | soft panels + skeuomorphic rings |
| **Signature motion** | drifting aurora, curtain wipe | typing code window, floating chips | live spreadsheet rows, filling bars |

## Animations included

- Scroll reveal (fade / slide / scale / blur / clip-path), staggered per section
- Split-line headline reveal
- Infinite marquees (three different speeds, one reversed, pause on hover)
- Magnetic hover states, sheen sweep on buttons, 3D tilt cards
- Cursor halo (desktop only, auto-disabled on touch)
- Number counters, animated skill bars, animated language bars
- Sequential code-line typing in the developer code window
- Live spreadsheet that appends a row every 1.9 s (data page)
- Rotating "open to work" seal, floating spec chips, bobbing mini-sheet
- Page-transition curtain between the three pages
- Full `prefers-reduced-motion` fallback — everything static and readable

## Controls — language + theme

Every page carries the same control dock in its header:

- **EN / বাং** — segmented switch. `js/i18n.js` keys a dictionary on the English
  source text and swaps text nodes plus `alt` / `aria-label` / `placeholder` /
  `title` in place, so the markup stays a single source of truth. Numbers turn
  into Bengali numerals (brand tokens like `HTML5`, `CSS3`, `ES6+` keep theirs).
  The `<title>` and the page `lang` attribute follow. Rows the live spreadsheet
  injects later are translated by a `MutationObserver`.
- **☾ / ☀** — theme switch. `Alt` + `T` flips it from the keyboard.

Both preferences persist in `localStorage` (`as-lang`, `as-theme`). The switch is
pure CSS via `data-theme` on `<html>`; `js/prefs.js` only flips the attribute and
updates `meta[theme-color]`.

## How to run

No build step. Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# → http://localhost:8000
```

Deploy: push the whole folder to the `PORTFOLIO` repository root and enable
Pages on the default branch. All paths are relative, so the site works under
the `/PORTFOLIO/` subpath without a build step.

## Editing content

**Text** — every page is plain HTML. Search for the sentence you want to change.

**Photos** — replace `assets/img/portrait-dev.webp` and `portrait-data.webp`.
Keep the 4:5 ratio (e.g. 760 × 948) so the cards don't shift.

**Work samples** — drop new images into `assets/work/` and copy one `<a class="tile">`
(or `<a class="shot">` on the data page) block, changing `src`, `data-full`,
`width` and `height`. The lightbox picks them up automatically.

**CVs** — replace the PDFs in `assets/cv/` keeping the same filenames.

**Colours** — edit the two token blocks in `css/theme.css` (`:root` for dark,
`[data-theme="light"]` for light). Everything else reads from them.

**Translations** — add a line to `DICT` in `js/i18n.js`:
`"Your English sentence": "আপনার বাংলা বাক্য"`. Keys are whitespace-normalised,
so indentation in the HTML does not matter. Numeric patterns live in `RULES`.

## Accessibility

- Semantic landmarks, one `<h1>` per page, skip link on every page
- Keyboard: lightbox arrows + `Esc`, drawer `Esc`, visible focus rings
- Alt text on every image, `aria-label` on icon-only buttons
- Every decorative SVG is `aria-hidden="true"` so screen readers skip it
- Contrast checked against WCAG AA for body text, in both themes
- Toggles are real buttons with `aria-pressed`, and announce the action they perform
- `lang` switches to `bn` so screen readers and hyphenation follow the language
- Bengali text gets a dedicated font and looser line-height so matras are not clipped
- Motion respects `prefers-reduced-motion`; theme swaps are instant for those users

## Responsive QA

Verified with a headless browser across **3 pages × 6 breakpoints × 2 themes**
(360, 390, 768, 1024, 1440, 1920 px) — no horizontal overflow and no console
errors in any combination. Three layout bugs were fixed to get there:

| Bug | Cause | Fix |
|---|---|---|
| Footer pushed the page wide on tablet | The social tooltip is an absolutely-positioned box with `width: max-content`; even at `opacity: 0` it enlarges the scroll area of its `overflow: visible` ancestor | Tooltip uses `content: none` at rest and only paints `content: attr(data-tip)` on hover/focus |
| Mobile hero overflowed by 14 px | The rotating "open to work" seal has a bounding box ~1.41× its layout box while spinning | `.seal` clips to its badge box — the artwork is drawn to fit the circle |
| Social chip row would not shrink | `.soc` inherited `flex: 1` from the connect band, so the mini row could not size to content | Mini row chips use `flex: 0 0 auto`; `.foot__side` uses `flex-shrink: 0` |

## Hosting

The site is published once, on **GitHub Pages**:

`https://alamin-ahmed-samad.github.io/PORTFOLIO/`

Every page, the sitemap, robots.txt and llms.txt use that base for their
absolute URLs, and each page is self-canonical. Page links and assets are
relative, so the site also renders from a local server or any subpath.

If the hosting address ever changes, update the absolute base in six places —
`index.html`, `developer.html`, `data.html`, `sitemap.xml`, `robots.txt` and
`llms.txt` — and keep it identical everywhere. A page can only carry one
`<link rel="canonical">`; if the same files are served from a second host,
that host will point at GitHub Pages, which is the intended single canonical.

---
© Alamin Ahmed Samad · Sylhet, Bangladesh
