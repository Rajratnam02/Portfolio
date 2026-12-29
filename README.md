# Raj Ratnam — Portfolio Press Kit

Personal portfolio website for **Raj Ratnam** (`Rajratnam`), a Computer Science & Engineering undergraduate at the **Indian Institute of Information Technology, Ranchi** and a Full-Stack Developer focused on scalable web applications, real-time collaborative tools, and backend systems.

Designed as a clean, monochrome **editorial press kit** with light/dark theme support and built with Next.js 16 (App Router), React 19, TypeScript, and Tailwind CSS v4.

## Live Demo & Preview

- **Live URL:** `[TODO: Add live deployed URL]`
- **Preview:** `[TODO: Add screenshot(s) or screen recording of the deployed portfolio]`

> **Note:** `public/` contains preview screenshots for the featured projects (`NexusIDE`, `WheelSync`, and `DishDash`), not a screenshot of the portfolio itself.

## Key Features

- **Editorial Single-Page Layout:** Smooth-scrolling single-page press-kit design organized into dedicated sections (**Hero**, **About**, **Coding Streaks & Activity**, **Projects**, **Skills**, **Tools & Technologies**, **Positions of Responsibility**, and **Contact**) separated by custom `SparkleDivider` glyphs and subtle radial `paper-grain` surfaces.
- **Sticky Scroll-Spy Navbar:** Floating glassmorphic pill navigation bar using `IntersectionObserver` to highlight the active section while scrolling, paired with a responsive mobile drawer menu and quick Resume link.
- **Light & Dark Theme Toggle:** Persistent theme switcher (`ThemeToggle`) that toggles the `.dark` class on `<html>` and saves preference in `localStorage`, smoothly transitioning between crisp white paper (`#ffffff`) and deep obsidian (`#09090b`) palettes.
- **Typography & Monochrome Press-Kit Styling:** Uses `Inter`, `JetBrains Mono`, and `Rock Salt` via `next/font/google`, bold uppercase `display-slab` headings, monospace `[META-LABEL]` tags, hairline borders, and grayscale project previews.
- **Coding Profiles & Live Activity Heatmaps:**
  - **Coding Streak Cards:** Quick links to **LeetCode** and **GeeksforGeeks** (POTD streak).
  - **Live LeetCode Stats & Heatmap:** Next.js API route (`/api/leetcode`) queries LeetCode's GraphQL API for the current year's submission calendar and solved problem counts (Total, Easy, Medium, Hard), rendered with `react-activity-calendar` plus loading/error states.
  - **GitHub Contribution Calendar:** Embeds live contribution history for `Rajratnam02` using `react-github-calendar` inside a horizontally scrollable card.
- **Featured Projects Showcase:** Responsive 1–3 column grid of project cards with grayscale preview imagery, taglines, descriptions, tech-stack badges, and Live / Source links.
- **Skills & Categorized Tech Matrix:**
  - **Core Domains:** 18 skill pills spanning Full-Stack, Backend/APIs, Real-Time Apps, DSA, Databases, ML/DL, Generative AI, LLMs, RAG, and Distributed Systems.
  - **Tools & Technologies:** 6 categorized cards (`Languages`, `Frontend`, `Backend`, `Databases`, `AI / ML`, and `Developer Tools & Infrastructure`), visually marking tools currently being learned (`Docker`, `TensorFlow`, `Keras`) with dashed borders and `*` indicators.
- **Positions of Responsibility:** Highlights campus leadership roles at IIIT Ranchi (Training and Placement Cell Coordinator; Student Coordinator — Newsletter Team).
- **Direct Contact Strip:** Quick-access external links for Gmail compose, GitHub, LinkedIn, LeetCode, and X.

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
- **Fonts:** `Inter`, `JetBrains Mono`, and `Rock Salt` via `next/font/google`
- **UI & Data Libraries:**
  - `react-icons` (`^5.7.0`) — icons for skills, tools, and contact links
  - `react-github-calendar` (`^5.0.9`) — GitHub contribution heatmap
  - `react-activity-calendar` (`^3.2.1`) — LeetCode submission heatmap
  - `axios` (`^1.20.0`) — HTTP client for `/api/leetcode` and LeetCode GraphQL requests
- **Other Installed Packages:** `framer-motion` (`^13.4.0`), `react-type-animation` (`^3.2.0`) *(retained in `package.json` from the previous layout; not currently imported in active sections)*
- **Linting & Type Definitions:** `eslint` (`^9`), `eslint-config-next` (`16.3.5`), `@types/node` (`^20`), `@types/react` (`^19`), `@types/react-dom` (`^19`)
- **Deployment:** Netlify (`@netlify/plugin-nextjs` `^5.16.0`, configured via [`netlify.toml`](netlify.toml))

## Project Structure

```text
Portfolio/
├── app/
│   ├── api/leetcode/route.ts                # GET endpoint proxying LeetCode GraphQL data
│   ├── globals.css                          # Tailwind v4 @theme tokens, light/dark vars, paper-grain, utility classes
│   ├── layout.tsx                           # Root layout, metadata, Inter / JetBrains Mono / Rock Salt fonts
│   ├── page.tsx                             # Single-page editorial shell composing all sections + footer
│   └── favicon.ico
├── components/
│   ├── editorial/
│   │   └── SparkleDivider.tsx               # 5-star editorial section divider SVG
│   ├── navbar/
│   │   ├── Navbar.tsx                       # Sticky scroll-spy floating pill navbar + mobile menu
│   │   └── ThemeToggle.tsx                  # Light/dark theme switcher persisted in localStorage
│   ├── Home/
│   │   ├── Hero.tsx                         # Display-slab hero banner with CTA buttons
│   │   ├── About.tsx                        # Introduction paragraph with Rock Salt accent pill
│   │   ├── CodingStreaks.tsx                # LeetCode & GeeksforGeeks streak profile cards
│   │   ├── LeetcodeActivity.tsx             # Live LeetCode stats & monochrome heatmap (with error state)
│   │   ├── GithubActivity.tsx               # GitHub contribution calendar card
│   │   ├── PositionsOfResponsibility.tsx    # IIIT Ranchi leadership roles section
│   │   ├── Contact.tsx                      # Contact strip wrapper
│   │   ├── ContactCard.tsx                  # Pill link card for social/email profiles
│   │   ├── Home.tsx                         # Legacy wrapper from previous tab-based layout (unused by page.tsx)
│   │   └── Leetcode.tsx                     # Legacy thin wrapper around LeetcodeActivity (unused by page.tsx)
│   ├── projects/
│   │   ├── Project.tsx                      # Projects section header & responsive card grid
│   │   └── ProjectCard.tsx                  # Editorial project card with grayscale image & links
│   ├── skills/
│   │   ├── Skill.tsx                        # Core Skills pills + categorized Tools & Technologies grid
│   │   └── SkillCard.tsx                    # Simple skill card component (unused by Skill.tsx)
│   └── calender/
│       └── ActivityCalender.tsx             # Unused ActivityCalendar wrapper
├── data/
│   ├── ContactData.js                       # Contact & social links with icons
│   ├── ProjectData.js                       # Featured project entries and metadata
│   └── SkillData.js                         # SkillContext, CoreSkills (18), and ToolGroups (6 categories)
├── lib/
│   └── leetcode.js                          # Axios GraphQL helper normalizing LeetCode stats & heatmap
├── public/                                  # Project screenshots (plus legacy hero.mp4, rajratnam.jpeg, default SVGs)
├── CONTEXT.md                               # Compact codebase reference (note: predates latest redesign)
├── AGENTS.md / CLAUDE.md                    # Next.js 16 agent instructions
├── deno.lock                                # Netlify Edge Functions lockfile
├── eslint.config.mjs                        # ESLint 9 flat config for Next.js + TypeScript
├── netlify.toml                             # Netlify build and Next.js plugin config
├── next.config.ts                           # Next.js configuration
├── postcss.config.mjs                       # PostCSS plugin config (@tailwindcss/postcss)
└── tsconfig.json                            # TypeScript configuration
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

No environment variables are required. External profile usernames and the resume URL are hardcoded in the source files (`lib/leetcode.js`, `components/Home/CodingStreaks.tsx`, `components/Home/GithubActivity.tsx`, `components/Home/LeetcodeActivity.tsx`, `components/Home/Hero.tsx`, `components/navbar/Navbar.tsx`, and `data/ContactData.js`).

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

## Contact & Profiles

- **Email:** [rajratnam2003@gmail.com](https://mail.google.com/mail/?view=cm&fs=1&to=rajratnam2003@gmail.com)
- **GitHub:** [github.com/Rajratnam02](https://github.com/Rajratnam02)
- **LinkedIn:** [linkedin.com/in/ratnam05](https://www.linkedin.com/in/ratnam05/)
- **LeetCode:** [leetcode.com/u/Rajratnam02](https://leetcode.com/u/Rajratnam02)
- **GeeksforGeeks:** [geeksforgeeks.org/user/rajratnam02](https://www.geeksforgeeks.org/user/rajratnam02/)
- **X:** [x.com/rajratnam02](https://x.com/rajratnam02)
- **Resume:** [Google Drive Link](https://drive.google.com/file/d/1apg-HStU5ljLls3lXz44gBYU9-irzker/view?usp=sharing)

## License

`[TODO: Add license (e.g., MIT) and a LICENSE file — no license is currently specified in the repository]`
