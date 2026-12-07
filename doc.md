# Portfolio — Full Project Analysis

**Date:** 2026-12-07  
**Scope:** source code, production build, runtime behaviour, bundle, assets, accessibility and features.  
**Rule followed:** no application code was changed for this report. `doc.md` is the only new file.

## 0. Project at a glance

| Item | Value |
| --- | --- |
| Framework | Next.js `16.5.0` (App Router) |
| UI | React `19.3.1`, Tailwind CSS `4.3.3`, Base UI, shadcn-style components |
| Animation | GSAP `3.15.1` + Draggable + `@gsap/react` |
| Routing | One static route: `/` |
| Data | Local content in `src/components/portfolio/data.js` (EN + FR) |
| Backend/API | None |
| Lint | `npm run lint` passes |
| Build | `npm run build` passes; `/` is statically rendered |
| Audit | `npm audit --omit=dev` → 0 vulnerabilities |
| Browser run | Production server, no console errors or warnings in the tested path |
| Lighthouse | Accessibility **94**, Best Practices **100**, SEO **100** |

> The Lighthouse run used here reported accessibility, best-practices and SEO. It did not produce a performance score, so the trace and payload measurements below are the performance evidence.

---

## 1. Errors and correctness issues

### 1.1 Summary

| # | Severity | Area | Finding | Status |
| --- | --- | --- | --- | --- |
| E1 | Medium | Accessibility | `role="menubar"` contains plain `<button>` children; Lighthouse `aria-required-children` fails | Active |
| E2 | High if used | Build / dead code | `Dither.js` imports `./Dither.css`, but the file does not exist | Latent |
| E3 | Medium | UX / broken promise | Menu bar advertises `⌘P`, `⌘R`, `⌘K`, `⌘C`, `⌘Space`, but no keyboard handler exists | Active |
| E4 | Medium | Visual | Entrance animations use GSAP `.from()`, so the finished UI paints first and then jumps to its start state | Active |
| E5 | Low | i18n | French visitors get an English first paint, then a language swap after hydration | Active |
| E6 | Low | Code hygiene | `nudgePhotoToast()` is unused dead code from the removed Photos app | Active |

No runtime console errors, uncaught exceptions or hydration warnings were observed during the tested path (initial load, dialogs, CV links, EN locale).

### E1 — Menu bar fails the only Lighthouse accessibility audit

**Where:** `src/components/portfolio/menu-bar.jsx`, `src/components/ui/menubar.jsx`  
**Evidence:** Lighthouse `aria-required-children`, score `0`; Accessibility score `94`.

```
<div role="menubar" ...>
  ... MenubarMenu / MenubarTrigger ...
  <button>Contact</button>
  <button>Resume</button>
  ... Theme trigger, Language trigger, battery, Wi-Fi, Spotlight ...
</div>
```

ARIA requires the children of `menubar` to be `menuitem`, `menuitemradio`, `menuitemcheckbox`, `group` or `separator`. The quick-action and status buttons are plain `<button>` elements, so assistive technology receives an invalid menubar structure.

**Possible fixes (choose one):**

1. Keep `<Menubar>` for menu items only and move Contact, Resume, Theme, Language, battery, Wi-Fi and Spotlight into a sibling toolbar/`div`. This is the cleanest semantics.
2. Give the action buttons `role="menuitem"` and the theme/language triggers a matching role. This satisfies the audit but is semantically less precise for toggles and dropdown triggers.
3. Use `role="toolbar"` for the whole bar instead of `role="menubar"` if it is meant to be a macOS-style application bar rather than a real menu bar.

**Verification:** re-run Lighthouse; the audit should disappear and Accessibility should reach 100, provided no other issue is introduced.

### E2 — Missing `Dither.css` (latent build breaker)

**Where:** `src/components/bg/Dither.js:4`  
**Evidence:**

```
import "./Dither.css";
```

`src/components/bg/` contains only `Dither.js`. The component is not imported anywhere today, so the current build passes. The moment someone imports `Dither`, the build fails on the missing module.

**Fix:** either delete the unused `Dither.js` (24.9 KB of dead code), or add the missing CSS file before using it. Do not import it until one of those is done.

### E3 — Advertised shortcuts do nothing

**Where:** `src/components/portfolio/menu-bar.jsx`  
**Evidence:** `⌘P`, `⌘R`, `⌘K`, `⌘C` and `⌘Space` are rendered in `MenubarShortcut`, but a repository-wide search finds no `keydown`, `metaKey` or `ctrlKey` handler.

A visitor who tries the advertised shortcuts gets no response. This is worse than showing no shortcut at all.

**Fix options:**

- Implement a single global `keydown` handler:
  - `⌘/Ctrl + P` → Projects
  - `⌘/Ctrl + R` → Resume
  - `⌘/Ctrl + K` → Contact
  - `⌘/Ctrl + C` → copy email (only when no text is selected / no input is focused)
  - `⌘/Ctrl + Space` → Launchpad
- Or remove the shortcut labels until the handlers exist.

Also guard the handler with `event.target` checks so it does not hijack typing in the Launchpad search field.

### E4 — Entrance animation flash (FOUC/jump)

**Where:** `src/components/portfolio/desktop.jsx:99-165`  
**Evidence:** the entrance timeline uses `.from()` on the menu bar, sticky note, desktop icons, headline and dock.

Server-rendered HTML is painted in its final state. After hydration, GSAP applies the “from” values (offsets, opacity, rotation) and replays the animation. On a fast connection the jump is brief; on a slow phone the user can see and even interact with the finished layout before it snaps away. The trace recorded one long task of **101.9 ms** during load, which widens that window.

**Fix options:**

- Add CSS initial states (`opacity: 0`, `transform: ...`) under a `data-hydrated="false"` attribute on `<html>` or the desktop root, and set `data-hydrated="true"` before starting GSAP. Add a `<noscript>` style that reveals the content if JavaScript never runs.
- Or replace the entrance entirely with CSS animations using `animation-fill-mode: both`, which start at first paint and need no JS.
- Keep GSAP only for interactive effects (dock magnification, note drag) if it is still worth its weight; see section 2.

### E5 — English flash for stored French visitors

**Where:** `src/components/portfolio/i18n.jsx:40-42`, `74-92`  
**Evidence:** `getLanguageServerSnapshot()` returns `"en"`. React uses that snapshot during hydration, then re-renders with the stored `"fr"` value. React’s design avoids a hydration mismatch here, but the visitor still sees English content and an English document title until the effect runs.

The same pattern applies to the `document.title` and `meta[name="description"]` update inside `useEffect`.

**Fix options:**

- Persist the language in a cookie and read it on the server, so the first HTML is already localised.
- Or add a tiny blocking script in `<head>` that reads `localStorage` and sets `lang`/`data-lang` before paint, then let React adopt it.
- If the flash is acceptable, document it as a known trade-off.

### E6 — Dead Photos code

**Where:** `src/components/portfolio/actions.js:47`  
`nudgePhotoToast()` remains exported even though the Photos app was removed from the dock and desktop. It is never imported. Remove it together with the other dead code listed in section 4.

### 1.2 Verified as working (not bugs)

These were checked because they looked suspicious during review:

- **Sticky-note labelling:** the visible Base UI checkbox is a `span[role="checkbox"]` with `aria-labelledby="todo-…-label"`; the hidden `<input>` is `aria-hidden="true"` and `tabindex="-1"`. Screen readers get a correctly labelled checkbox. No fix needed.
- **CV links:** “View CV” uses `/cv/CV.pdf` with `target="_blank"` and `rel="noopener noreferrer"`. “Download CV” uses the same URL with `download="Younes-Amzil-CV.pdf"`. Same-origin, so the download attribute works.
- **Desktop icon persistence:** positions are stored under `younes-portfolio:desktop-icon-positions:v1`; malformed values are filtered out.
- **Language persistence:** stored under `younes-portfolio:language:v1`; unsupported values fall back to English.
- **Theme:** `next-themes` with `attribute="class"`, `defaultTheme="system"` and `disableTransitionOnChange`.
- **No backend calls:** no `fetch`, API routes or server actions are used.

---

## 2. Performance analysis

### 2.1 Measured baseline

Production build, served locally at `http://localhost:3100`, measured in Chromium.

| Metric | Value |
| --- | --- |
| HTML | 65,573 bytes (~65.6 KB) |
| JS decoded on initial load | **966.4 KB** |
| JS compressed on initial load | **308.2 KB** |
| CSS decoded / compressed | 96.9 KB / 16.9 KB |
| Fonts preloaded | 73.7 KB (3 files) |
| Initial requests | 18 |
| Build JS total | 1,090.1 KB across 9 chunks |
| Largest chunks | 331.1 KB, 224.0 KB, 183.3 KB, 180.0 KB, 110.0 KB |
| TTFB (local) | 16 ms |
| DOMContentLoaded (local) | 22 ms |
| Load (local) | 35 ms |
| Long tasks | 1 task, **101.9 ms** blocking |
| Cache header | `s-maxage=31536000` (static/CDN-friendly) |

The local timings look excellent because there is no network latency. The meaningful signals are the **966 KB of decoded JavaScript**, the **four chunks above 180 KB**, and the **101.9 ms long task**. On a mid-range phone or a slow 4G connection, those become visible delay and interaction lag.

The 331.1 KB route chunk contains GSAP, Draggable, Base UI and Lucide. The 183.3 KB chunk also contains Base UI/Lucide. The 224 KB and 180 KB chunks are framework/root runtime. In other words, roughly **918 KB of the 1,090 KB build is in the initial/root path**.

### 2.2 Why it is slow (root causes, ranked)

#### P1 — The whole page is one client component

`src/app/page.js` renders `<Desktop />`, and `desktop.jsx` starts with `"use client"`. Every child is therefore part of the client bundle and the hydration tree. There is no small server-rendered shell with isolated interactive islands.

Consequences:

- All UI JavaScript is downloaded, parsed and hydrated even though the first screen only shows the wallpaper, note, headline, icons, dock and menu bar.
- The static HTML is 65.6 KB, but it brings ~966 KB of decoded JS with it.
- React has to hydrate the full tree before most interactions feel reliable.

#### P2 — Seven dialogs are imported eagerly

`desktop.jsx` statically imports:

```
AboutDialog, ContactDialog, LaunchpadDialog, ProjectDialog,
ProjectsDialog, ResumeDialog, TrashDialog
```

All seven module graphs are part of the initial route, including their Base UI dialog/alert-dialog/tabs/checkbox/field/avatar/badge/button code, Lucide icons and Sonner. Closed dialogs do not render their portal content, but their code is still downloaded, parsed and initialised.

This is the single best code-splitting opportunity in the project.

#### P3 — GSAP + Draggable are paid for on first load

`desktop.jsx` and `dock.jsx` import `gsap`, `useGSAP`, and `gsap/Draggable` at module scope. `gsap.registerPlugin(Draggable)` runs immediately.

The libraries are used for:

- the one-time entrance timeline,
- dock magnification (`quickTo`),
- dragging the sticky note,
- a small note nudge animation,
- a dock click bounce.

Their minified cost is roughly **71.6 KB for GSAP core + 34.9 KB for Draggable**, before gzip. That is a large price for a handful of effects that are not needed for first paint.

#### P4 — The clock re-renders the whole menu bar every second

`menu-bar.jsx` subscribes to a `setInterval(..., 1000)` and the `MenuBar` component calls `useClock()`. The displayed format is `hour:minute`, but the component updates 60 times per minute. Each update re-renders the menubar subtree, including Base UI menu triggers and the theme/language dropdown triggers.

This is pure waste:

- the visible value only changes once a minute;
- the interval keeps running while the tab is hidden (browser throttling reduces but does not eliminate it);
- re-rendering while a menu is open can cause avoidable work.

#### P5 — Dock magnification reads layout on every pointer event

`dock.jsx` handles `pointermove` by:

1. calling `dock.getBoundingClientRect()` on every event,
2. reading `button.offsetLeft` and `button.offsetWidth` for all six buttons,
3. calling 18 `gsap.quickTo` setters (scaleX, scaleY, y for each button).

There is no `requestAnimationFrame` throttle. A 1000 Hz gaming mouse can fire far more events than the display can show. The result is unnecessary main-thread work during the most visually expensive moment (the magnification animation).

Better: cache dock and button geometry on `pointerenter`, `resize` and after layout changes; throttle the move handler with `requestAnimationFrame`; write only transforms.

#### P6 — Expensive full-screen effects and blur

- `.desktop-noise` is a full-screen layer using an inline SVG `feTurbulence` texture, `mix-blend-mode: multiply` (or `screen` in dark mode).
- The menu bar and dock use `backdrop-blur-xl`.
- Dialog backdrops use `backdrop-blur-xs`.
- The dock, note and dialogs use large-radius shadows.

Full-screen blend layers plus backdrop filters are GPU-heavy on low-end devices, especially while the dock is animating transforms underneath them. They also increase the cost of every repaint/rasterisation pass.

#### P7 — Entrance animation starts after first paint

Covered in E4. The performance consequence is a forced style/transform change after hydration, plus a 101.9 ms long task. The visual consequence is a flash or jump.

#### P8 — Font payload includes an unused family

`layout.js` loads Geist Sans, Geist Mono and Playfair Display Italic. `font-mono` appears only in the theme definition; no component uses the mono family. Geist Mono is still preloaded (about 22.6 KB).

The build media folder contains 15 WOFF2 files (198.3 KB), although the page preloads only 3 (73.7 KB). Some of that is build history/subset output, but the unused mono family is a straightforward removal.

#### P9 — Oversized folder icon

`public/assets/custom-folder-icon.png` is **1024×1024 / 64.1 KB** and is rendered at roughly 36–96 px. Next Image optimises it on demand, but that adds an image-optimizer request on first load and keeps a 64 KB source in `public/`.

The 59×59 app icons are already small (2.3–6.0 KB each); they are not a problem.

The CV PDF is **1.16 MB**, but it only downloads when the visitor clicks View/Download CV, so it does not affect initial load.

#### P10 — CSS and data duplication (lower priority)

- CSS is 96.9 KB raw / 16.9 KB gzip. It includes the full shadcn token set (chart/sidebar variables) and component styles, even where unused.
- Both English and French content live in `data.js` and are shipped in the client bundle, although only one language is active. The source file is ~11 KB, so this is minor.
- 12 unused app icons and 5 default Next SVGs remain in `public/`; they do not load unless referenced, so they do not affect runtime, only repo hygiene.

### 2.3 Speed improvement plan (prioritised)

Expected gains are engineering estimates, not post-change measurements.

| Priority | Change | Expected impact | Effort | Risk |
| --- | --- | --- | --- | --- |
| 1 | Load dialogs with `next/dynamic` (or `React.lazy`) so only the shell and currently open dialog are in the initial path | Remove roughly 150–250 KB raw JS from initial load; faster parse/hydration; smaller long task | Medium | Low |
| 2 | Remove GSAP/Draggable from first load: CSS entrance animations + native pointer drag/magnification, or dynamic import after idle | Remove ~100 KB minified library code and one source of hydration work; eliminates the entrance dependency | High | Medium |
| 3 | Isolate the clock into a leaf component and update once per minute, aligned to the minute; pause when `document.hidden` | Stops 60 full menubar re-renders per minute | Low | Low |
| 4 | Cache dock geometry and throttle `pointermove` with `requestAnimationFrame` | Smoother magnification, fewer layout reads and style recalcs | Low–Medium | Low |
| 5 | Replace the full-screen `feTurbulence` + blend layer with a small tiled WebP/PNG noise texture, or limit it to desktop; reduce `backdrop-blur` where possible | Lower GPU/paint cost on low-end devices | Low | Low |
| 6 | Fix the entrance flash with CSS initial states or CSS keyframes | Removes the visible jump and post-hydration style reset | Low–Medium | Low |
| 7 | Remove Geist Mono and preload only the fonts actually used | ~22.6 KB less font transfer | Low | Low |
| 8 | Pre-resize `custom-folder-icon.png` to 192–256 px (WebP/AVIF) and reference the optimised file | ~40–50 KB less image source; removes optimizer round-trip | Low | Low |
| 9 | Trim unused CSS tokens and remove unused UI components | Small CSS reduction; cleaner project | Low | Low |
| 10 | Refactor the static shell to a server component and keep only interactive islands client-side | Potentially large hydration reduction, but a real refactor | High | Medium–High |

**Realistic target after priorities 1–4:** initial decoded JS in the ~550–700 KB range (rough estimate), a smaller or eliminated 100 ms long task, and noticeably faster interaction on mobile. The exact number depends on how much of Base UI remains in the shell.

### 2.4 Quick wins (under an hour each)

1. Change the clock interval from 1 second to 1 minute and update only when the minute changes.
2. Remove the Geist Mono import/variable.
3. Add `next/dynamic` for the four least-used dialogs first (Project, Projects, Launchpad, Resume).
4. Cache `getBoundingClientRect()`/`offsetLeft` results in the dock.
5. Delete the unused `Dither.js` and `nudgePhotoToast`.
6. Pre-resize the folder icon.
7. Add `loading="lazy"` only where it is actually useful; do **not** lazy-load the six above-the-fold dock icons.

---

## 3. Features inventory

### 3.1 User-facing features

| Area | What exists |
| --- | --- |
| Desktop shell | macOS-inspired wallpaper with light/dark gradients, full-screen noise texture, glass surfaces and large shadows |
| Menu bar | Apple menu, portfolio menu, quick Contact/Resume buttons, theme menu (light/dark/system), language menu (EN/FR), battery toast, Wi-Fi toggle, Spotlight button, Control Center (Wi-Fi, Bluetooth, Do Not Disturb, Launchpad), date and live clock |
| Menu actions | About This Mac, Projects, Resume, Contact, Copy email, Trash (“Don’t look”), About Me |
| Desktop icons | Resume (PDF art), About folder, four project folders (Huddle, School., VideoEditor, GamingBoi), Trash |
| Desktop icon dragging | Free positioning on desktop, bounds clamping against screen/dock, positions persisted in `localStorage`, responsive wrap layout on mobile |
| Sticky note | Eight-item to-do list, checkbox toggles, line-through completed items, drag on desktop, Reminders dock button scrolls to it and wiggles it |
| Headline | “Welcome” + italic serif “Portfolio” with GSAP entrance |
| Dock | Six apps (Launchpad, Mail, Reminders, Music, Projects, Trash), divider, tooltips, hover magnification, click bounce |
| Launchpad | Search field, filterable app grid, empty state, app launcher |
| About dialog | Avatar fallback, name, role, location, intro, bio, languages, availability badges, social link, copy email |
| Project dialog | Overview/Links tabs, year and link details, external links, “all projects” and “next project” actions |
| Projects dialog | Four project cards with folder art, summaries, link badges, click-to-open |
| Resume dialog | Experience/Education/Skills tabs, role and availability, copy email, **View CV**, **Download CV** |
| Contact dialog | Click-to-copy email, `tel:` phone link, social link, location note, copy address, `mailto:` compose |
| Trash dialog | Confirmation alert; confirming shows a themed toast rather than deleting data |
| Toasts | Copy success/error, “now playing” music stub, battery status, Wi-Fi on/off, trash confirmation |
| Theme | Light/dark/system, persisted by `next-themes`, class-based Tailwind dark variant |
| Language | English/French, persisted in `localStorage`, document `lang`/title/description updated |
| Motion accessibility | GSAP `matchMedia` checks for `prefers-reduced-motion`; dock magnification only on fine pointers |
| Keyboard/accessibility | Focus-visible rings, dialog focus management via Base UI, labelled icon buttons, labelled sticky-note checkboxes |
| Responsive layout | Mobile stacked layout, desktop absolute-positioned icons/note, `svh` viewport handling, safe-area viewport meta |
| CV delivery | `public/cv/CV.pdf` (1.16 MB) linked for both in-browser viewing and download |
| SEO basics | Title, description, theme-color, favicon, static rendering |

### 3.2 Technical features

| Area | What exists |
| --- | --- |
| Rendering | Next.js App Router, static `/` route, React Server Components boundary at `page.js`, one client root |
| Styling | Tailwind CSS v4, CSS variables, custom macOS color tokens, gradients, noise, shadows, blur |
| Components | Base UI primitives wrapped in local shadcn-style components: dialog, alert-dialog, menubar, dropdown-menu, tabs, checkbox, tooltip, field, avatar, badge, button, card, input, separator, sonner |
| Animation | GSAP timeline, `quickTo`, Draggable, `useGSAP`, `gsap.matchMedia` |
| Icons | Lucide React plus hand-written SVG art (`AppleGlyph`, `PdfArt`) and PNG app/folder/trash art via `next/image` |
| Persistence | `localStorage` for language, desktop icon positions; `next-themes` storage for theme |
| State | Local React state for open dialogs, trash alert, to-do overrides, Launchpad query, Wi-Fi/Bluetooth/Focus toggles |
| Build config | Turbopack, React Compiler, `cacheComponents`, `partialPrefetching`, Tailwind Turbopack loader |
| Content | Single `portfolioContent` object with parallel EN/FR trees and a `getPortfolioContent(language)` selector |
| Actions | Clipboard with `navigator.clipboard` and `execCommand` fallback, `mailto:` builder, Sonner toasts |

### 3.3 Content and asset inventory

| Item | Detail |
| --- | --- |
| Profile | Younes Amzil, software development student at ESTA, Morocco |
| Availability | 2-month end-of-studies internship |
| Skills | GitHub, Next.js, JavaScript, MySQL, React, Tailwind CSS, Node.js, Linux, Laravel, Photoshop, After Effects, WordPress |
| Languages | Arabic (native), French (intermediate), English (intermediate) |
| Projects | Huddle, School., VideoEditor, GamingBoi |
| Experience | Web developer intern at Illumination Digitale (Jun–Jul 2026) |
| Education | ESTA (2024–present), Lycée Elalamal (Bac, 2023–2024) |
| Activities | Theatre Dar Al Hay, Football Hassania Tikiouine |
| Socials | GitHub (`Max0113`) |
| CV | `public/cv/CV.pdf`, 1.16 MB |
| App icons | 16 PNGs; only `App Icon 1`, `4`, `8`, `14` are mapped to dock apps |
| Other art | `custom-folder-icon.png` (1024×1024), `trashempty@2x.png`, `Finder.png` (unused) |

---

## 4. Technical debt and repository hygiene

| Item | Detail | Recommendation |
| --- | --- | --- |
| Unused `Dither.js` | 706 lines / 24.9 KB; imports missing `Dither.css` | Delete or complete it, but do not import it as-is |
| Unused UI components | `empty.jsx`, `kbd.jsx`, `progress.jsx`, `scroll-area.jsx` are never imported | Remove after confirming no planned use |
| Unused assets | 12 unused `App Icon *.png`, `Finder.png`, default `file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, `window.svg` | Do **not** delete without user approval; move out of `public/` only if approved |
| Dead action | `nudgePhotoToast()` | Remove |
| Local cache | `.npm-cache/` is ~153.5 MB (7,591 files) in the project root | It is gitignored; delete locally to free disk/search time |
| Tests | No unit, integration or E2E tests | Add at least a Playwright smoke test for load, dock actions, dialogs and CV links |
| CI | No `.github/workflows` | Add lint + build + a11y check on pull requests |
| Metadata | No Open Graph/Twitter image, canonical URL, `metadataBase`, `robots.txt`, `sitemap.xml` or Person JSON-LD | Add for better link previews and discoverability |
| Error pages | No custom `error.js`, `global-error.js` or `not-found.js` | Add simple themed fallbacks |
| README | Still the default `create-next-app` README | Replace with project-specific setup/architecture notes |
| Git state | All current work is uncommitted on `main` | Commit in logical chunks before further refactoring |
| Contact data | Email and phone are public in the client bundle | Intentional for a portfolio; consider spam-resistant presentation if it becomes a problem |
| Icon interaction | Desktop icons open on single click, unlike macOS double-click | Decide whether to match the metaphor or document the simplification |

### About `public/assets`

The user has explicitly asked not to delete assets in `public/assets/`. This report therefore only lists unused files; it does not recommend deleting them without approval.

---

## 5. Suggested execution order

### Phase 1 — low-risk quick wins (about 1–2 hours)

1. Clock: 1-second interval → 1-minute interval; isolate it in a leaf component.
2. Remove Geist Mono; keep only the fonts actually used.
3. Cache dock geometry and throttle `pointermove`.
4. Pre-resize `custom-folder-icon.png`.
5. Delete `Dither.js` and `nudgePhotoToast()`.

### Phase 2 — visible correctness and load time (about half a day)

1. Fix the menubar ARIA structure and re-run Lighthouse (target Accessibility 100).
2. Replace the `.from()` entrance with CSS-first initial states/keyframes to remove the flash.
3. Add `next/dynamic` for the dialogs, starting with Project, Projects, Launchpad and Resume.
4. Fix or remove the advertised keyboard shortcuts.

### Phase 3 — deeper performance work (1–2 days)

1. Move GSAP/Draggable out of the initial bundle, or replace those interactions with CSS/native pointer events.
2. Reduce full-screen noise/blur cost and measure paint/compositing on a throttled mobile profile.
3. Consider a server-rendered static shell with client islands if the JS payload is still too high.

### Phase 4 — production quality

1. Add a Playwright smoke test and a CI workflow.
2. Add Open Graph/Twitter metadata, canonical URL, sitemap, robots and JSON-LD.
3. Add themed error/not-found pages.
4. Replace the default README.
5. Commit the current work in logical chunks.

---

## 6. Verification commands used

```bash
npm run lint
npm run build
npm audit --omit=dev
npm start -- -p 3100
```

Runtime checks: Chromium load, console error/warning capture, Lighthouse audit, performance trace, `performance.getEntriesByType('resource')`, bundle/chunk inspection, DOM/accessibility inspection of the sticky note and CV links.

**Bottom line:** the project is functionally healthy and visually polished, but it ships a desktop-sized JavaScript payload for a single screen. The biggest wins are lazy-loading the seven dialogs, removing GSAP/Draggable from first load, isolating the per-second clock, and fixing the menubar ARIA structure. The only active Lighthouse failure is the menubar `aria-required-children` issue; the missing `Dither.css` is a latent build breaker behind unused code.
