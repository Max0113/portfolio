# Younes Amzil — Portfolio

An interactive, macOS-inspired portfolio for **Younes Amzil**, a software development student at ESTA looking for a two-month end-of-studies internship.

The browser becomes a small desktop: visitors can open apps from the dock, desktop icons or menu bar, drag the sticky note and icons around, switch between light and dark themes, change the language, and view or download the CV.

## Highlights

- **Desktop shell** with wallpaper, translucent menu bar, dock, desktop icons and a sticky-note to-do list.
- **Seven app-style dialogs**: About, Projects, Project details, Resume, Contact, Launchpad and Trash.
- **Working macOS-style shortcuts** for Projects, Resume, Contact, copying the email address and Launchpad.
- **Draggable desktop icons** with positions saved in `localStorage`.
- **Draggable sticky note** on desktop, with a playful nudge from the Reminders dock icon.
- **Dock magnification and click feedback** built with native pointer events and the Web Animations API.
- **Light, dark and system themes**, persisted by `next-themes`.
- **English and French UI**, persisted in `localStorage`.
- **CV delivery** with in-browser viewing and a named download.
- **Responsive layout** with mobile-specific stacking and safe-area handling.
- **Reduced-motion support** across entrance animations and interactive effects.
- **Accessible menus and dialogs** built on Base UI primitives.

## Tech stack

| Area       | Technology                                                               |
| ---------- | ------------------------------------------------------------------------ |
| Framework  | [Next.js 16](https://nextjs.org) App Router                              |
| UI         | [React 19](https://react.dev), [Tailwind CSS 4](https://tailwindcss.com) |
| Primitives | [Base UI](https://base-ui.com) with shadcn-style wrappers                |
| Icons      | [Lucide React](https://lucide.dev) plus custom SVG art                   |
| Feedback   | [Sonner](https://sonner.emilkowal.ski) toasts                            |
| Themes     | [next-themes](https://github.com/pacocoursey/next-themes)                |
| Fonts      | Geist Sans and Playfair Display via `next/font`                          |
| Language   | Local React context with English and French dictionaries                 |
| Data       | Static content in `src/components/portfolio/data.js`                     |
| Backend    | None — fully client-side, no API routes or environment variables         |

## Requirements

- Node.js **20.9 or newer**
- npm (a `package-lock.json` is included)

## Getting started

```bash
# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

To test the production build locally:

```bash
npm run build
npm start
```

Use another port if `3000` is already taken:

```bash
npm start -- -p 3100
```

## Available scripts

| Command         | Description                                             |
| --------------- | ------------------------------------------------------- |
| `npm run dev`   | Start the Turbopack development server.                 |
| `npm run build` | Create an optimized production build.                   |
| `npm start`     | Serve the production build (run `npm run build` first). |
| `npm run lint`  | Run ESLint.                                             |

There is currently no automated test suite.

## Project structure

```text
src/
├─ app/
│  ├─ layout.js              # Fonts, metadata, theme/language providers, toaster
│  ├─ page.js                # Renders the desktop shell
│  ├─ globals.css            # Tailwind import, macOS tokens, animations, base styles
├─ components/
│  ├─ portfolio/
│  │  ├─ desktop.jsx         # App shell, dialog state, shortcuts, sticky-note drag
│  │  ├─ menu-bar.jsx        # Menubar, toolbar, control center and minute clock
│  │  ├─ dock.jsx            # Dock magnification and click animation
│  │  ├─ dock-tile.jsx       # Maps app IDs to dock icons
│  │  ├─ desktop-icons.jsx   # Desktop folders, drag positioning and persistence
│  │  ├─ headline.jsx        # "Welcome Portfolio" headline
│  │  ├─ sticky-note.jsx     # To-do list and checkbox feedback
│  │  ├─ dialogs.jsx         # All app dialogs
│  │  ├─ data.js             # Profile, projects, experience, education, todos, apps
│  │  ├─ dictionaries.js     # UI strings for English and French
│  │  ├─ i18n.jsx            # Language context and persistence
│  │  ├─ preferences.jsx     # Theme and language menus
│  │  ├─ actions.js          # Clipboard, mailto and toast helpers
│  │  └─ macos-art.jsx       # Apple glyph and illustrated file/folder art
│  ├─ ui/                    # Local Base UI wrappers (dialog, menu, tabs, etc.)
│  └─ theme-provider.jsx
public/
├─ assets/                   # App icons, folder art and trash art
└─ cv/CV.pdf                 # CV used by "View CV" and "Download CV"
```

## How it works

### Desktop and dialogs

`src/app/page.js` renders the client-side `Desktop` component. The desktop owns the active-dialog state and the global keyboard handler.

Dialog modules are loaded with `next/dynamic` and only the currently open dialog is mounted. This keeps the initial bundle smaller and avoids creating seven closed dialog trees on load.

### Menu bar

The application menus live inside an accessible `role="menubar"`. Quick actions and status controls (Contact, Resume, theme, language, battery, Wi-Fi, Spotlight and Control Center) live in a sibling `role="toolbar"`, which keeps the ARIA structure valid.

The clock is isolated in its own `MenuBarClock` component. It updates once per minute, aligned to the minute boundary, instead of re-rendering the menu bar every second.

### Motion

Entrance animations are CSS keyframes, so the correct start state exists at first paint and no post-hydration jump is needed. Interactive effects use native pointer events and the Web Animations API.

Dock magnification only runs on fine pointers, and all animation paths respect `prefers-reduced-motion`.

### Theme and language

- Theme preference is stored by `next-themes` and applied with a `class` on the root element.
- Language is stored under `younes-portfolio:language:v1` and supports `en` and `fr`.
- Changing the language updates the document `lang`, title and description.

### Persistence

| Data                   | Storage                          | Key                                          |
| ---------------------- | -------------------------------- | -------------------------------------------- |
| Theme                  | `localStorage` via `next-themes` | `theme`                                      |
| Language               | `localStorage`                   | `younes-portfolio:language:v1`               |
| Desktop icon positions | `localStorage`                   | `younes-portfolio:desktop-icon-positions:v1` |

Sticky-note checkbox changes are kept in React state for the current session only.

## Keyboard shortcuts

The advertised shortcuts use the **Command** key, matching the macOS metaphor:

| Shortcut | Action                 |
| -------- | ---------------------- |
| `⌘ P`    | Open Projects          |
| `⌘ R`    | Open Resume            |
| `⌘ K`    | Open Contact           |
| `⌘ C`    | Copy the email address |
| `⌘ ⇧ L`  | Open Launchpad         |

The handler ignores events from inputs, textareas, selects and content-editable elements. `⌘ C` also does nothing when text is selected, so normal copying still works.

## Customizing the portfolio

### Content

Edit `src/components/portfolio/data.js`. It contains parallel `en` and `fr` trees for:

- profile and availability
- to-do items
- projects and external links
- experience
- education
- activities
- skills
- dock apps

Keep both language trees in sync when adding or changing content.

### Interface text

Edit `src/components/portfolio/dictionaries.js` for labels, dialog titles, toast messages and other UI strings. Each key should exist in both the `en` and `fr` sections.

### CV

Replace `public/cv/CV.pdf` with the latest CV. The Resume dialog links to `/cv/CV.pdf` for viewing and uses the `download="Younes-Amzil-CV.pdf"` attribute for downloading. Update that filename in `src/components/portfolio/dialogs.jsx` if the downloaded file should have a different name.

### Images and icons

- Dock app icons are selected in `src/components/portfolio/dock-tile.jsx`.
- Desktop folder art is referenced in `src/components/portfolio/desktop-icons.jsx` and `src/components/portfolio/macos-art.jsx`.
- The 192 × 192 folder icon (`custom-folder-icon-192.png`) is used in the UI; the original high-resolution file is kept in `public/assets/`.
- Keep new images reasonably sized before adding them to `public/`.

### Theme tokens

Colors, shadows, wallpaper gradients and motion keyframes live in `src/app/globals.css`. The project uses Tailwind CSS 4 with CSS variables and macOS-specific tokens such as `mac-ink`, `mac-blue`, `mac-dock` and `mac-sticky`.

## Quality checks

The current production build was checked in Chromium at a local production server:

| Check                              | Result                                |
| ---------------------------------- | ------------------------------------- |
| Lighthouse Accessibility           | **100**                               |
| Lighthouse Best Practices          | **100**                               |
| Lighthouse SEO                     | **100**                               |
| Browser console errors or warnings | None in the tested path               |
| Initial JavaScript                 | ~804.7 KB decoded / ~255.5 KB encoded |
| Initial requests                   | 13                                    |
| Fonts                              | 2 files, ~51.2 KB decoded             |
| Long tasks                         | 1 task recorded; ~78.8 ms blocking    |

Payload and timing numbers depend on the build and browser, so treat them as a snapshot rather than a permanent budget.

Additional implementation notes:

- Dialogs are code-split and mounted on demand.
- The previous GSAP/Draggable dependency was removed in favor of CSS and native browser APIs.
- The folder icon uses a 192 × 192 variant instead of the 1024 × 1024 source image.
- The static `/` route is pre-rendered by Next.js.

## Deployment

The project has no environment variables or backend requirements. Deploy it to any platform that supports Next.js, such as Vercel:

1. Import the repository.
2. Use `npm run build` as the build command.
3. Use `npm start` as the start command if the platform does not detect Next.js automatically.

The `/` route is statically generated.

## Known limitations

- The HTML shell is rendered in English. Visitors with a stored French preference see a brief English first paint before the client applies French after hydration. This keeps the page fully static.
- Sticky-note checkbox changes are not persisted across reloads.
- Desktop icon and sticky-note dragging are enabled only at desktop widths (768 px and above).
- Contact details are part of the client bundle by design because this is a public portfolio.

## Author

**Younes Amzil**  
Software Development Student at ESTA

- GitHub: [@Max0113](https://github.com/Max0113)

This is a personal portfolio. The CV, personal information and artwork are not intended for reuse.
