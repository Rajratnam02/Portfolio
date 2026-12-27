# CONTEXT.md — Portfolio Codebase Reference

Compact, code-grounded reference for AI assistants working on `Rajratnam02/Portfolio`. Every fact reflects the current repository state.

---

## 1. Architecture & Stack Summary

- **Repo / Owner:** `https://github.com/Rajratnam02/Portfolio` — portfolio for Raj Ratnam (`Rajratnam`), CS & Engineering student at IIIT Ranchi.
- **Live URL:** `[TODO: Not present in codebase]` | **License:** `[TODO: No LICENSE file]`
- **Core Stack (`package.json`):**
  - `next`: `16.3.5` (App Router; note `AGENTS.md` Next.js 16 warning)
  - `react`: `19.2.8`, `react-dom`: `19.2.8`
  - `typescript`: `^5` (`strict: true`, `allowJs: true`, path alias `@/*` -> `./*`)
  - `tailwindcss`: `^4`, `@tailwindcss/postcss`: `^4` (CSS-first config via `@theme inline` in `app/globals.css`; no `tailwind.config.*`)
  - `framer-motion`: `^13.4.0`
  - `react-type-animation`: `^3.2.0`
  - `react-icons`: `^5.7.0`
  - `react-activity-calendar`: `^3.2.1`
  - `react-github-calendar`: `^5.0.9`
  - `axios`: `^1.20.0`
  - Dev: `@netlify/plugin-nextjs`: `^5.16.0`, `eslint`: `^9`, `eslint-config-next`: `16.3.5`, `@types/node`: `^20`, `@types/react`: `^19`, `@types/react-dom`: `^19`
- **Routing Pattern:** Single-route SPA-style shell. Only `/` (`app/page.tsx`) exists as a page route; it renders a client-side tab switcher over `"home" | "project" | "skill"`. No `/projects` or `/skills` routes exist. One API route exists: `GET /api/leetcode` (`app/api/leetcode/route.ts`).
- **State Management:** Local React `useState` only:
  - `app/page.tsx`: `isActive: "home" | "project" | "skill"` (default `"home"`).
  - `components/navbar/Navbar.tsx`: `menuOpen: boolean`.
  - `components/Home/LeetcodeActivity.tsx`: `data: LeetCodeData | null`.
- **Styling Approach:** Tailwind CSS v4 utility classes + CSS custom properties and `@theme inline` tokens in `app/globals.css`. No CSS modules or styled-components.
- **Deployment Target:** Netlify (`netlify.toml` runs `npm run build` with `@netlify/plugin-nextjs`; `deno.lock` pins Netlify Edge Functions bootstrap imports).

---

## 2. Directory Map

### Root & Config
- `package.json` — scripts (`dev`, `build`, `start`, `lint`) and exact dependency versions.
- `next.config.ts` — empty default `NextConfig`.
- `tsconfig.json` — `target: ES2017`, `strict: true`, `allowJs: true`, `jsx: react-jsx`, `@/*` alias; `include` omits `*.js`.
- `eslint.config.mjs` — ESLint 9 flat config extending `eslint-config-next/core-web-vitals` and `eslint-config-next/typescript`.
- `postcss.config.mjs` — enables `@tailwindcss/postcss`.
- `netlify.toml` — Netlify build command (`npm run build`) and `@netlify/plugin-nextjs` plugin.
- `deno.lock` — Netlify Edge Functions remote dependency lockfile.
- `AGENTS.md` — auto-generated Next.js 16 warning instructing agents to read `node_modules/next/dist/docs/`.
- `CLAUDE.md` — contains `@AGENTS.md`.
- `.gitignore` — ignores `node_modules`, `.next`, `out`, `build`, `.env*`, `.vercel`, `.netlify`, `next-env.d.ts`, `*.tsbuildinfo`.

### `app/`
- `app/layout.tsx` — Server Component root layout using `LayoutProps<"/">`, sets metadata (`title`, `description`), loads `Geist` and `Geist_Mono` via `next/font/google`, attaches their CSS vars to `<html>`.
- `app/globals.css` — imports Google Fonts (`Charm`, `Coda`, `Jim Nightshade`), `@import "tailwindcss"`, `:root` light/dark variables, `@theme inline` tokens, and `.scrollbar-hide`.
- `app/page.tsx` — `"use client"` root shell forcing `bg-[#0B0B0D]`, holding `isActive` state, rendering `<Navbar />` plus `<MainHome />`, `<Project />`, or `<Skill />`.
- `app/api/leetcode/route.ts` — `GET` route handler calling `getLeetCodeData()` and returning JSON or `{ error, message }` with status `500`.
- `app/favicon.ico` — site favicon.

### `components/`
- `components/navbar/Navbar.tsx` — `"use client"` fixed top bar (`h-20`, `bg-muted`, `backdrop-blur-sm`), desktop links + mobile hamburger drawer, opens Resume in new tab.
- `components/Home/Home.tsx` — Server-compatible wrapper (`MainHome`) inside a dashed `max-w-5xl` container composing `Hero`, `About`, `LeetCode`, `GithubActivity`, `Contact`.
- `components/Home/Hero.tsx` — `"use client"` looping banner `<video src="/hero.mp4">`, overlapping circular `<Image src="/rajratnam.jpeg">`, Resume/Projects CTA buttons, name, `TypeAnimation` roles, college subtitle.
- `components/Home/About.tsx` — static bio paragraphs (IIIT Ranchi, CSE, Full-Stack Developer).
- `components/Home/Leetcode.tsx` — thin wrapper rendering `<LeetcodeActivity />` (contains invalid class `margin-30`).
- `components/Home/LeetcodeActivity.tsx` — `"use client"` fetches `/api/leetcode` with `axios`, displays 4 stat cards and `ActivityCalendar` from `react-activity-calendar` with custom light/dark blue palette.
- `components/Home/GithubActivity.tsx` — `"use client"` renders `GitHubCalendar` (`username="Rajratnam02"`) in a scrollable `bg-surface` card.
- `components/Home/Contact.tsx` — maps `ContactData` into `<ContactCard />` items.
- `components/Home/ContactCard.tsx` — `"use client"` clickable pill opening `link` with `window.open(link, "_blank", "noopener,noreferrer")`.
- `components/projects/Project.tsx` — Projects header + responsive 1/2/3-col grid mapping `ProjectData` to `<ProjectCard />`.
- `components/projects/ProjectCard.tsx` — project card with preview `<Image>`, title/tagline/description, infinite `framer-motion` tech-stack marquee, Live Demo & GitHub `<a>` links.
- `components/skills/Skill.tsx` — Skills header + responsive 2/3/4-col grid mapping `SkillData` to `<SkillCard />`.
- `components/skills/SkillCard.tsx` — glassmorphic icon + label card with hover lift & scale transitions.
- `components/calender/ActivityCalender.tsx` — `"use client"` **unused** wrapper around `react-activity-calendar` (note `calender`/`Calender` spelling).

### `data/` & `lib/`
- `data/ContactData.js` — exports default array `ContactContext` (5 contact/social entries with JSX icons).
- `data/ProjectData.js` — exports default array `projects` (3 entries: `NexusIDE`, `WheelSync`, `DishDash`).
- `data/SkillData.js` — exports default array `SkillContext` (12 entries with JSX icons).
- `lib/leetcode.js` — exports `getLeetCodeData()` querying `https://leetcode.com/graphql` via `axios.post` for `USERNAME = "Rajratnam02"` and current year.

### `public/`
- Used: `hero.mp4` (~3.1 MB), `rajratnam.jpeg` (~105 KB), `Screenshot 2026-06-03 031217.png` (NexusIDE, ~65 KB), `Screenshot 2026-06-03 031759.png` (WheelSync, ~319 KB), `Screenshot 2026-06-03 031740.png` (DishDash, ~434 KB).
- Unused `create-next-app` leftovers: `file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, `window.svg`.

---

## 3. Design System & Conventions

### Color Tokens (`app/globals.css`)
- **Light `:root` defaults:** `--background: #ffffff`, `--foreground: #171717`, `--accent: #ff751a`, `--muted: #ffffff0f`, `--textmuted: #a7afb8`, `--surface: #0b1721`, `--border: #d4d4d4`, `--famousgrey: #4D4D4E`.
- **Dark `@media (prefers-color-scheme: dark)`:** `--background: #110e0e`, `--foreground: #fff5df`, `--accent: #00a0fd`, `--muted: #ffffff0f`, `--text-muted: #a7afb8`, `--surface: #0b1721`, `--border: #3a302d`, `--famousgrey: #4D4D4E`.
- **`@theme inline` mappings:** `color-background`, `color-foreground`, `color-accent`, `color-muted`, `color-surface`, `color-border`, `color-famousgrey`, `color-lightgrey: #9A9A9A`.
- **Hardcoded colors in JSX:** `#0B0B0D` (page shell & mobile menu bg), `#1C1C1E` / `#2C2C2E` (`ContactCard`), `#4D4D4E` / `#9A9A9A` (`ProjectCard`), `#00a0fd` (`Hero` TypeAnimation & `LeetcodeActivity` calendar ramp), `#aaa` (`Hero` college subtitle).
- **LeetCode heatmap ramps:** Light `["#f5f5f5","#d9f2ff","#a8e4ff","#5dccff","#00a0fd"]`; Dark `["#171717","#00334d","#00577d","#0081b8","#00a0fd"]`.

### Typography
- **Actually used (via Google Fonts `@import` in `globals.css`):**
  - `font-coda` (`"Coda", sans-serif`) — weights `400`, `800`; primary UI & body font.
  - `font-charm` (`"Charm", cursive`) — weights `400`, `700`; navbar brand wordmark (`Rajratnam`).
  - `font-jim` (`"Jim Nightshade"`) — display headings on Projects (`Things I've built`) and Skills (`Tools I work with`).
- **Loaded but unused:** `Geist` (`--font-geist-sans`) and `Geist_Mono` (`--font-geist-mono`) via `next/font/google` in `app/layout.tsx`.

### Layout, Radius, Shadows & Spacing Tokens
- `@theme inline` defines `--radius-sm: 4px`, `--radius-md: 8px`, `--radius-lg: 12px`, `--radius-xl: 20px`; `--shadow-soft: 0 8px 30px rgb(0 0 0 / 0.15)`, `--shadow-hard: 4px 4px 0 var(--foreground)`; `--tracking-tight: -0.03em`, `--tracking-wide: 0.08em`.
- Primary page container (`MainHome`): `mt-20 mb-10 w-full max-w-5xl border-2 border-famousgrey border-dashed rounded-2xl p-4 sm:p-6 md:p-10`.
- Secondary page containers: `Project` uses `max-w-6xl` (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8`); `Skill` uses `max-w-5xl` (`grid-cols-2 sm:grid-cols-3 md:grid-cols-4`).
- Dashed `border-2 border-dashed border-famousgrey` framing is reused on `MainHome` and `ProjectCard`.
- Custom helper: `.scrollbar-hide` hides scrollbars cross-browser (used on `GithubActivity`).

### Conventions
- Functional arrow-function components with `export default`.
- Component filenames are PascalCase; folder names are mixed (`Home/`, `navbar/`, `projects/`, `skills/`, `calender/`).
- Data files use `.js` extension and default exports containing arrays (including JSX icons in `ContactData.js` and `SkillData.js`).
- Local `type Section = "home" | "project" | "skill"` is duplicated in `Navbar.tsx`, `Home.tsx`, and `Hero.tsx` (inline union in `app/page.tsx`).

### Reusable UI Components & Props
- `Navbar` (`components/navbar/Navbar.tsx`): `{ isActive: Section; setIsActive: Dispatch<SetStateAction<Section>> }`
- `MainHome` (`components/Home/Home.tsx`): `{ setIsActive: Dispatch<SetStateAction<Section>> }`
- `Hero` (`components/Home/Hero.tsx`): `{ setIsActive: Dispatch<SetStateAction<Section>> }`
- `ContactCard` (`components/Home/ContactCard.tsx`): `{ link: string; icon: ReactNode; name: string }`
- `ProjectCard` (`components/projects/ProjectCard.tsx`): `{ src: string; title: string; tagline: string; description: string; demoLink: string; github: string; techStack: string[] }`
- `SkillCard` (`components/skills/SkillCard.tsx`): `{ name: string; icon: ReactNode }`
- `ActivityCalendar` (`components/calender/ActivityCalender.tsx`, **unused**): `{ data: { date: string; count: number; level: number }[] }`

---

## 4. Content & Data Layer

- **Bio / Hero text:** Hardcoded directly in `components/Home/Hero.tsx` (name, rotating roles array, college name, resume URL) and `components/Home/About.tsx`.
- **Resume URL (duplicated in 3 places):** `https://drive.google.com/file/d/1apg-HStU5ljLls3lXz44gBYU9-irzker/view?usp=sharing` in `Navbar.tsx` (desktop + mobile) and `Hero.tsx`.
- **Usernames (duplicated):** GitHub `"Rajratnam02"` in `GithubActivity.tsx` & `ContactData.js`; LeetCode `"Rajratnam02"` in `lib/leetcode.js`, `LeetcodeActivity.tsx`, & `ContactData.js`.
- **Featured Projects (`data/ProjectData.js`):** Default export `projects`:
  ```ts
  // PascalCase keys except id
  {
    id: number;
    Name: string;
    Tagline: string;
    Description: string;
    DemoLink: string;
    Github: string;
    Image: string;       // path under public/
    TechStack: string[]; // mapped to icons via techIcons in ProjectCard.tsx
    Category: string;    // "Full Stack" | "Web App" (currently unused in UI)
  }[]
  ```
  Current items:
  - `NexusIDE` (`id: 1`, `Full Stack`) — Demo: `https://nexusidedev.vercel.app/` | GitHub: `https://github.com/Rajratnam02/NexusIDE-Monorepo` | Image: `/Screenshot 2026-06-03 031217.png`
  - `WheelSync` (`id: 2`, `Full Stack`) — Demo: `https://wheelsync-rajratnam.vercel.app` | GitHub: `https://github.com/Rajratnam02/WheelSync-Client` | Image: `/Screenshot 2026-06-03 031759.png`
  - `DishDash` (`id: 3`, `Web App`) — Demo: `https://dish-dash-recipe.vercel.app` | GitHub: `https://github.com/Rajratnam02/DishDash` | Image: `/Screenshot 2026-06-03 031740.png`
- **Skills (`data/SkillData.js`):** Default export `SkillContext`:
  ```ts
  { name: string; icon: ReactNode }[] // 12 items
  ```
- **Contacts (`data/ContactData.js`):** Default export `ContactContext`:
  ```ts
  { id: number; name: string; link: string; icon: ReactNode }[] // ids: 3, 1, 2, 4, 5
  ```
  Includes Gmail compose (`rajratnam2003@gmail.com`), GitHub (`Rajratnam02`), LinkedIn (`ratnam05`), LeetCode (`Rajratnam02`), X (`rajratnam02`).
- **LeetCode API Payload (`GET /api/leetcode` via `lib/leetcode.js`):**
  ```ts
  {
    activity: { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 }[]; // YYYY-MM-DD, current year
    stats: {
      totalSolved: number; // easy + medium + hard
      easySolved: number;
      mediumSolved: number;
      hardSolved: number;
      ranking: number;     // returned & typed, not rendered in UI
    };
  }
  ```
  Level thresholds: `0` (0), `1` (1–2), `2` (3–4), `3` (5–9), `4` (≥10).

---

## 5. Integrations & Env Vars

- **External APIs & Services:**
  - `https://leetcode.com/graphql` — server-side `POST` from `lib/leetcode.js` with `Origin: https://leetcode.com` and `Referer: https://leetcode.com/` headers.
  - `react-github-calendar` — client-side fetch of GitHub contribution data for `Rajratnam02`.
  - Google Fonts (`fonts.googleapis.com`) — loaded via CSS `@import` in `app/globals.css`.
  - Google Drive — external resume view link.
- **Environment Variables:** **None.** Zero `process.env` references exist in the repository.

---

## 6. Build, Lint & Known Gotchas

### Scripts (`package.json`)
- `npm run dev` → `next dev`
- `npm run build` → `next build`
- `npm run start` → `next start`
- `npm run lint` → `eslint`

### Known Gotchas (respect when editing)
1. **Next.js 16 rules (`AGENTS.md`):** Do not remove the `AGENTS.md` block (`next dev` regenerates it). Check `node_modules/next/dist/docs/` before using Next.js APIs that may have breaking changes (e.g., `LayoutProps<"/">` in `app/layout.tsx`).
2. **OS Light Mode vs. Forced Dark Shell:** `app/page.tsx` forces `bg-[#0B0B0D]`, and many elements hardcode `text-white`, while semantic tokens (`--foreground`, `--background`, `--accent`, `--border`) flip with `prefers-color-scheme`. On OS light mode, components using `text-foreground` / `bg-foreground` / `border-border` / `bg-background` / `bg-accent` (`Hero`, `About`, `Navbar`, `LeetcodeActivity`, `GithubActivity`) get light-theme values on a dark background.
3. **CSS Variable Typo:** Light `:root` sets `--textmuted`, dark `:root` sets `--text-muted`; neither is referenced in `@theme inline`.
4. **Invalid / Unmapped Classes:** `components/Home/Leetcode.tsx` uses `margin-30` (no-op). `Navbar.tsx` uses `text-md` (not a built-in Tailwind v4 font-size token). Numeric utilities like `mt-15`, `mt-30`, `md:px-15`, `h-65`, `md:h-70` are valid in Tailwind v4's dynamic spacing scale.
5. **Missing `"use client"` on `ProjectCard.tsx`:** Uses `framer-motion`'s `motion.div` without `"use client"`; currently works only because `app/page.tsx` is a client boundary. Add `"use client"` if reusing it inside a Server Component.
6. **JSX Inside `.js` Files:** `data/ContactData.js` and `data/SkillData.js` contain JSX with `.js` extensions. `tsconfig.json`'s `include` excludes `.js`, so `tsc` does not type-check `data/*.js` or `lib/leetcode.js`.
7. **LeetCode Route Has No Caching or Error UI:** `app/api/leetcode/route.ts` does not export `revalidate` and hits LeetCode live on every request (current year only). On fetch failure, `LeetcodeActivity.tsx` logs to console and remains stuck on `"Loading..."`.
8. **Missing Project Tech Icons:** `ProjectCard.tsx` `techIcons` has no entries for `"Monaco Editor"` or `"REST API"` (they render cleanly as text-only badges).
9. **Dead / Unused Assets & Code:** `components/calender/ActivityCalender.tsx`, `public/{file,globe,next,vercel,window}.svg`, `ProjectData.Category`, `LeetCodeData.stats.ranking`, and `Geist` font vars are unused.
10. **Duplicated Constants:** Resume URL is hardcoded 3× (`Navbar.tsx` desktop/mobile, `Hero.tsx`). `Rajratnam02` is hardcoded in `lib/leetcode.js`, `LeetcodeActivity.tsx`, `GithubActivity.tsx`, and `ContactData.js`.
11. **Accessibility & Link Security:** `Navbar.tsx`, `Hero.tsx`, `ContactCard.tsx`, and `GithubActivity.tsx` use `<div onClick>` / `<p onClick>` + `window.open(...)` instead of semantic `<button>` / `<a>`; only `ContactCard.tsx` passes `"noopener,noreferrer"`.
12. **Screenshot Filenames with Spaces:** `public/Screenshot 2026-06-03 *.png` contain spaces—keep exact paths in `data/ProjectData.js` unless renaming files together.
13. **Type Check / Lint Environment Note:** `node_modules` was not installed during this scan, so `npm run lint` and `npx tsc --noEmit` were not executed against installed packages.
