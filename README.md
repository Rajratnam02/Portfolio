# Rajratnam — Developer Portfolio

Personal portfolio website for **Raj Ratnam** (`Rajratnam`), a Computer Science & Engineering undergraduate at the **Indian Institute of Information Technology, Ranchi** and a Full-Stack Developer focused on scalable web applications and real-time systems.

Built with Next.js 16 (App Router), React 19, TypeScript, and Tailwind CSS v4.

## Live Demo & Preview

- **Live URL:** `[TODO: Add live deployed URL]`
- **Preview:** `[TODO: Add screenshot(s) or screen recording of the deployed portfolio]`

> **Note:** `public/` currently contains preview screenshots for the featured projects (`NexusIDE`, `WheelSync`, and `DishDash`) and the hero background video (`hero.mp4`), not a screenshot of the portfolio itself.

## Key Features

- **Single-Page Section Switching:** Instant client-side navigation between **Home**, **Projects**, and **Skills** views from a fixed, translucent blurred navbar with animated underline indicators and a responsive mobile hamburger drawer.
- **Animated Video Hero:** Full-width autoplaying, looping, muted banner video (`hero.mp4`) with overlapping circular profile avatar, resume/project CTA buttons, and a rotating role typewriter effect powered by `react-type-animation`.
- **Live LeetCode Stats & Heatmap:** Server-side Next.js API route (`/api/leetcode`) queries LeetCode's GraphQL API for the current year's submission calendar and solved problem counts (Total, Easy, Medium, Hard), displayed alongside an interactive heatmap via `react-activity-calendar`.
- **GitHub Contribution Calendar:** Embeds live contribution history for `Rajratnam02` using `react-github-calendar` inside a horizontally scrollable card.
- **Featured Projects Showcase:** Responsive 1–3 column grid of project cards (`NexusIDE`, `WheelSync`, `DishDash`) featuring hover-zoom preview images, **Framer Motion** continuous auto-scrolling tech-stack marquees with icons, and external Live Demo / GitHub links.
- **Skills Grid:** Responsive 2–4 column glassmorphic icon grid showcasing 12 core languages, frameworks, and tools with hover lift and icon zoom transitions.
- **Direct Contact Links:** Quick-access contact strip for Gmail compose, GitHub, LinkedIn, LeetCode, and X.

## Featured Projects

Projects showcased in [`data/ProjectData.js`](data/ProjectData.js):

| Project | Summary | Live Demo | Source Code |
| --- | --- | --- | --- |
| **NexusIDE** | Real-time collaborative web IDE (*Code together, build together.*) | [nexusidedev.vercel.app](https://nexusidedev.vercel.app/) | [Rajratnam02/NexusIDE-Monorepo](https://github.com/Rajratnam02/NexusIDE-Monorepo) |
| **WheelSync** | Peer-to-peer vehicle sharing platform (*Share the ride, your way.*) | [wheelsync-rajratnam.vercel.app](https://wheelsync-rajratnam.vercel.app) | [Rajratnam02/WheelSync-Client](https://github.com/Rajratnam02/WheelSync-Client) |
| **DishDash** | Culinary discovery & Indian recipe app (*Discover something worth cooking.*) | [dish-dash-recipe.vercel.app](https://dish-dash-recipe.vercel.app) | [Rajratnam02/DishDash](https://github.com/Rajratnam02/DishDash) |

## Tech Stack

Exact packages from [`package.json`](package.json):

- **Framework & Runtime:** `next` (`16.3.5`), `react` (`19.2.8`), `react-dom` (`19.2.8`), `typescript` (`^5`)
- **Styling:** `tailwindcss` (`^4`), `@tailwindcss/postcss` (`^4`)
- **Animations & UI Libraries:**
  - `framer-motion` (`^13.4.0`) — continuous tech-stack marquee animation
  - `react-type-animation` (`^3.2.0`) — hero role typewriter effect
  - `react-icons` (`^5.7.0`) — UI, skill, contact, and tech-stack icons
  - `react-github-calendar` (`^5.0.9`) — GitHub contribution heatmap
  - `react-activity-calendar` (`^3.2.1`) — LeetCode submission heatmap
- **Data Fetching:** `axios` (`^1.20.0`)
- **Linting & Type Definitions:** `eslint` (`^9`), `eslint-config-next` (`16.3.5`), `@types/node` (`^20`), `@types/react` (`^19`), `@types/react-dom` (`^19`)
- **Deployment:** Netlify (`@netlify/plugin-nextjs` `^5.16.0`, configured via [`netlify.toml`](netlify.toml))

## Project Structure

```text
Portfolio/
├── app/
│   ├── api/leetcode/route.ts    # GET endpoint proxying LeetCode GraphQL data
│   ├── globals.css              # Tailwind v4 import, Google Fonts, CSS variables & @theme tokens
│   ├── layout.tsx               # Root layout, metadata, Geist font setup
│   ├── page.tsx                 # Main client shell switching Home / Projects / Skills
│   └── favicon.ico
├── components/
│   ├── Home/                    # Home view sections (Hero, About, LeetCode, GitHub, Contact)
│   ├── calender/                # Unused ActivityCalendar wrapper component
│   ├── navbar/                  # Fixed top navbar with desktop links & mobile drawer
│   ├── projects/                # Projects grid and ProjectCard with marquee
│   └── skills/                  # Skills grid and SkillCard
├── data/
│   ├── ContactData.js           # Contact & social profile links with icons
│   ├── ProjectData.js           # Featured project entries and metadata
│   └── SkillData.js             # Skills list with icons
├── lib/
│   └── leetcode.js              # Axios GraphQL helper normalizing LeetCode stats & heatmap
├── public/                      # hero.mp4, profile photo, project screenshots, default SVGs
├── AGENTS.md / CLAUDE.md        # Next.js 16 agent instructions
├── deno.lock                    # Netlify Edge Functions lockfile
├── eslint.config.mjs            # ESLint 9 flat config for Next.js + TypeScript
├── netlify.toml                 # Netlify build and Next.js plugin config
├── next.config.ts               # Next.js configuration
├── postcss.config.mjs           # PostCSS plugin config (@tailwindcss/postcss)
└── tsconfig.json                # TypeScript configuration
```

## Getting Started

### Prerequisites

- **Node.js** `20+` (matches `@types/node` `^20`)
- **npm** (repository includes `package-lock.json`)

### Local Setup

```bash
# 1. Clone the repository
git clone https://github.com/Rajratnam02/Portfolio.git
cd Portfolio

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Build the production bundle |
| `npm run start` | Serve the built production app |
| `npm run lint` | Run ESLint (`eslint`) across the project |

### Environment Variables

No environment variables are required. External profile usernames and the resume URL are currently hardcoded in the source files (see `lib/leetcode.js`, `components/Home/GithubActivity.tsx`, `components/Home/LeetcodeActivity.tsx`, `components/Home/Hero.tsx`, `components/navbar/Navbar.tsx`, and `data/ContactData.js`).

> **Note:** The LeetCode section calls `/api/leetcode`, which makes a live server-side POST request to `https://leetcode.com/graphql`. An active internet connection is required for that widget to load.

## Deployment

Configured for **Netlify** via [`netlify.toml`](netlify.toml):

```toml
[build]
  command = "npm run build"

[[plugins]]
  package = "@netlify/plugin-nextjs"
```

- **Live URL:** `[TODO: Add Netlify site URL]`

## Contact

- **Email:** [rajratnam2003@gmail.com](https://mail.google.com/mail/?view=cm&fs=1&to=rajratnam2003@gmail.com)
- **GitHub:** [github.com/Rajratnam02](https://github.com/Rajratnam02)
- **LinkedIn:** [linkedin.com/in/ratnam05](https://www.linkedin.com/in/ratnam05/)
- **LeetCode:** [leetcode.com/u/Rajratnam02](https://leetcode.com/u/Rajratnam02)
- **X:** [x.com/rajratnam02](https://x.com/rajratnam02)
- **Resume:** [Google Drive Link](https://drive.google.com/file/d/1apg-HStU5ljLls3lXz44gBYU9-irzker/view?usp=sharing)

## License

`[TODO: Add license (e.g., MIT) and a LICENSE file — no license is currently specified in the repository]`
