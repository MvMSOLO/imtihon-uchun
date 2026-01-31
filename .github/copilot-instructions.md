# Copilot / AI agent instructions for dars ✅

Summary
- Small React + Vite single-page app using Tailwind for styling. No backend or tests are present.
- Key files that show core behavior: `src/App.jsx` (app UI & state patterns), `src/components/students.jsx` (static data), `vite.config.js` (Tailwind plugin), `eslint.config.js` (lint rules).

Quick commands
- Install: `npm install`
- Dev: `npm run dev` (Vite HMR; default port 5173) ⚡
- Build: `npm run build`
- Preview build: `npm run preview`
- Lint: `npm run lint` (uses `eslint.config.js`)

Project layout (high-level)
- `src/` — application source
  - `App.jsx` — main app examples (UI cards, confirmation flows, optional framer-motion usage)
  - `main.jsx` — app bootstrapping
  - `index.css` — imports Tailwind (`@import "tailwindcss";`)
  - `components/` — reusable pieces; `students.jsx` currently exports static dataset
  - `assets/` — place images/icons if needed
- `public/` — static files served as-is
- `vite.config.js` — Vite + Tailwind plugin (note: `package.json` overrides `vite` to `rolldown-vite`)

Patterns & conventions (do NOT invent new conventions without PR/owner approval)
- JS/JSX-only project. Prefer `.jsx` for React components.
- Components: default export from files under `src/components/`. Example: `students.jsx` exports an array used by `App.jsx`.
- Styling: use Tailwind utility classes directly in JSX. Many components use compact, responsive grid classes (e.g., `grid grid-cols-1 sm:grid-cols-2 ...`).
- Icons & animation: project includes `lucide-react` (icons) and `framer-motion` (animations). There are commented examples in `App.jsx` showing `motion` + `AnimatePresence` patterns — follow these when adding animated lists.
- Confirmation flows: current delete uses `window.confirm()` — if you replace it with a modal, keep the same synchronous confirmation semantics unless explicitly required to change.
- Text: some UI strings are in Uzbek (e.g., `Faol`, `Uhlayabdi`). Preserve language context unless you add an i18n plan.

Linting / formatting
- ESLint is configured in `eslint.config.js`. Notable rule: `no-unused-vars` allows variables that match `^[A-Z_]` (helps with intentionally unused imports like React icons during design).
- Run `npm run lint` to check. Remove truly unused imports to avoid noisy problems in CI or future stricter rules.

Build & dependency notes
- Vite is used for dev + build. `package.json` contains an `overrides` that pins `vite` to `rolldown-vite@7.2.5`. If changing Vite or plugins, verify dev server + build locally.
- Tailwind is enabled through `@tailwindcss/vite` in `vite.config.js`; styles are imported from `src/index.css`.

What’s missing / assumptions
- No test runner or CI config present. Assume code review + manual run for correctness.
- No explicit commit or PR conventions in repo. Ask maintainers before adding repository-level rules.

Safe agent behavior & examples
- When adding features, create small, focused changes: add a new component in `src/components/`, import it in `App.jsx` or create a new route if SPA grows.
- Example: add a new student card -> create `src/components/StudentCard.jsx` (default export component), use Tailwind for layout, import icons from `lucide-react` and animate with `framer-motion` if desired.
- Example snippets you can reference:
  - Data: `src/components/students.jsx` (array shape: {id, name, age, active})
  - UI: `src/App.jsx` shows status badges `Faol` vs `Uhlayabdi`, delete button flow, and commented framer-motion usage.

Questions for the maintainer (please answer before large changes) ❓
- Do you want tests & a CI pipeline added? If yes, which runner (GitHub Actions)?
- Preferred commit/PR conventions (conventional commits, branch names, etc.)?
- Internationalization plan (keep Uzbek strings or switch to i18n keys)?

If anything in this file is unclear or you want more detail (example PR templates, test recommendations, CI config), tell me what to add and I’ll update this file. ✨
