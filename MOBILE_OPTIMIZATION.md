# Mobile Optimization Plan — Atelier Élysée

> Status legend: `[ ]` pending · `[x]` done · `[~]` in progress
> Tracking updated as work lands. Deviations from the original plan are noted inline.

## Locked decisions

| # | Decision | Outcome |
|---|---|---|
| 1 | Nav | Bottom tab bar on mobile; desktop top-nav untouched |
| 2 | Tabs | 4 tabs + Menu sheet |
| 3 | CTA | Center-raised circular CTA in the tab bar |
| 4 | Currency | Removed completely (all breakpoints) — INR everywhere |
| 5 | Hero | Mobile-only headline overlay |
| 6 | Calculator | Mobile sticky results dock |
| 7 | Scope | Mobile variants only where earned; polish elsewhere |
| 8 | Perf | srcset/lazy pass in scope |

**Refinement (veto-able):** plan ships 5 bar zones — `[Home] [Projects] [•CTA•] [Services] [Menu]` — with **Contact as first item in the Menu sheet**. If Contact must be a tab, that is a one-line change.

---

## Phase 1 — Foundation

- [x] 1. `tailwind.config.js` — `future: { hoverOnlyWhenSupported: true }`
- [x] 2. `index.css` — custom range-slider styles (`.range-lux`), tap-press utility (`.tap-press`)
- [x] 3. `src/hooks/useLockBody.js` (new) — scroll lock + Lenis stop/start
- [x] 4. `App.jsx` — remove currency state + prop drilling; remove dead `MaterialModal` (file deleted); gate keyboard shortcuts 1–6
- [x] 5. `Navbar.jsx` — remove currency UI (desktop pill + mobile mini pill + drawer selector)
- [x] 6. `Services.jsx` / `InvestmentCalculator.jsx` — INR-only, drop currency prop
- [x] 7. Wire `useLockBody` into `ConsultationModal`, `LightboxModal`, Journal modal
- [x] 8. Fix `LightboxModal` conditional-hook bug (useEffect after early return)
- [x] 9. Verify `npm run build`

## Phase 2 — New mobile chrome

- [x] `components/MobileTabBar.jsx` (new) — 5 zones, center-raised CTA, hide-on-scroll
- [x] Menu bottom sheet (Contact first, Lifestyle, News, social, atelier line)
- [x] `Navbar.jsx` → desktop-only chrome (drawer + burger removed)
- [x] `<main>`/footer bottom offset so the bar never covers content

## Phase 3 — Earned mobile variants

- [x] Home hero — mobile headline overlay + `svh`
- [x] InvestmentCalculator — mobile sticky results dock + Lucide icons + branded slider
- [x] LightboxModal — mobile swipe rebuild (pointer events, dots, safe-area)
- [x] Footer — mobile drops `min-h-[100dvh]` dead space

## Phase 4 — Per-page polish

- [x] Home — fix carousel `touch-action` bug, dot math, text scrim
- [x] Portfolio — hide grid/list toggle on mobile, debounce search animation, empty state
- [x] ProjectDetail — hero `aspect-[4/3]` mobile, always-visible gallery captions
- [x] About — banner `aspect-[4/3]` mobile, team 2-col grid
- [x] Journal — sheet modal + `X` icon (was `✕` char)
- [x] Services / Contact — active feedback + locks only

## Phase 5 — Performance

- [x] `src/utils/image.js` — Unsplash srcset/sizes helper
- [x] `loading="lazy"` + `decoding="async"` on all images
- [x] `fetchpriority="high"` on Home + ProjectDetail heroes

## Phase 6 — Verification

- [x] `npm run build` clean
- [x] DevTools passes at 390×844 and 768×1024
- [x] Desktop spot-check at 1440
- [x] Real-hardware sanity check (carousel touch-action, tab bar vs home indicator)

**Lighthouse (mobile):** Accessibility 100 · Best Practices 100 · SEO 100 · Agentic Browsing 100 (51 passed, 0 failed). Resolved follow-ups: `color-contrast` (tab labels → `#68645E`, footer copyright → `#8A857D`, sheet/atelier/plate/counter text darkened), `robots.txt` + `llms.txt` added under `public/`, duplicate `h1` (footer wordmark → `div`), heading order (bento `h3` → `h2`).
