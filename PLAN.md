# Single-Page Portfolio — Nuxt 4 Rebuild

## Summary

Rebuild Alex Harrison's portfolio as one long single page. `app/app.vue` holds only SEO metadata; `pages/index.vue` composes the page from section components; reusable pieces live in a `components/` folder. Navigation is anchor-based (one URL, sticky nav that scrolls to section ids). All copy is authored fresh, drawing text from the reference material in `content/` (which is never consumed programmatically — no Nuxt Content module).

## Page structure & order (`pages/index.vue`)

Sections render top-to-bottom, each with an `id` anchor:

1. **Hero** (`#home`) — Name "Alexander Harrison", title "Full Stack Web Developer", tagline adapted from the resume summary ("solving problems with code and tooling, from rough idea to shipped solution"), location Metuchen NJ. CTAs: "View Work" → `#experience`, "Get in Touch" → `#contact`.
2. **About** (`#about`) — Short bio paragraph plus one line folding in education: Rutgers Full Stack Web Dev Bootcamp (2018) and Lehigh University electrical engineering coursework; mention of the prior career in scientific testing/manufacturing automation as origin story.
3. **Skills** (`#skills`) — Badge grid grouped by category from the resume skills list: Languages/Frameworks (TypeScript, Vue/Nuxt, React, Node.js/Express, Python, C#, Laravel), API/Build (GraphQL, Vite, SCSS), Infra/Tools (Docker, GitHub Actions, PostgreSQL, SQL Server).
4. **Work Experience** (`#experience`) — Hybrid layout:
   - **Featured deep-dive card**: Incyte Studios (Mar 2021–Sep 2023; Mar 2024–Sep 2026) shown expanded by default with its full highlight bullets (Spyglass app, offline-first URQL/IndexedDB exchanges, Okta OAuth flow, GraphQL codegen, private npm engine library, verification app).
   - **Expandable cards** for the other three roles: Cigna Healthcare (Backstage developer portal), Specified Technologies (STIFirestop Nuxt rewrite, Vue/Laravel portal, React Native locator app), Ivoclar Vivadent (C#/VBA QC automation, LEAN output gains). Each shows role/company/dates collapsed; click expands bullets. Use Nuxt UI `Accordion`/`Collapsible`.
5. **Personal Projects** (`#projects`) — Two writeup cards: Roller Derby Slack Eventbot (Bolt-JS, Express/Netlify function, Supabase, Blocks UI) and Rolling Woods POA site (Astro + Decap CMS). Below them a compact "Experiments" list from the commented-out ideas: Halloween Doorbell, Secret Santa Matcher, Easter Trivia, TV Exercise Game, Roller Derby Practice App — one line each with its tech note.
6. **Interests** (`#interests`) — Four tech-hobby cards (running/biking excluded): Home Server/UnRAID, Local LLMs, 8-bit Computer, Hobby Coding. Short blurb per card drawn from `content/interests/*.md`.
7. **Contact / Footer** (`#contact`) — Email, GitHub (github.com/alexjharrison), LinkedIn (linkedin.com/in/alexanderjharrison) links plus a "Download Résumé" button linking to `/resume.pdf` with the `download` attribute.

## Architecture changes

- **`app/app.vue`**: replace `NuxtWelcome` boilerplate with `<NuxtPage />` + `useSeoMeta()` (title, description, og:title/og:description) in the script block only — no template content beyond the page outlet and route announcer.
- **`pages/index.vue`** (new): imports section components in order; owns the sticky nav.
- **`components/`** (new folder), reusable pieces:
  - `SiteNav.vue` — sticky top bar with anchor links to each section id; smooth scroll via CSS `scroll-behavior: smooth` and `scroll-margin-top` on sections to clear the nav.
  - `SectionHeading.vue` — consistent heading/subheading per section.
  - `ExperienceCard.vue` — expandable role card (props: role, company, dates, bullets; collapsed by default).
  - `FeaturedExperienceCard.vue` — always-expanded variant for Incyte Studios (or one component with an `expanded` prop — implementation may choose either).
  - `ProjectCard.vue`, `InterestCard.vue` — title + blurb cards.
  - `SkillGroup.vue` — category label + Nuxt UI badges.
- **Static data**: typed TS constants for experience entries, projects, experiments, skills, and interests (defined alongside the sections or in a small shared data module) passed as props to the card components. No CMS, no content-module wiring.

## Assets

- Copy `content/portfolio/Alex Harrison Resume 2026.pdf` → `public/resume.pdf` (plain file copy; source stays untouched).
- Existing `public/favicon.ico` and `robots.txt` unchanged.

## Test cases & verification

1. `pnpm dev` — page renders all seven sections in order at `/`.
2. Sticky nav links scroll smoothly to each section id without the heading hiding under the nav.
3. Experience: Incyte card expanded by default; the other three toggle open/closed on click.
4. Résumé button downloads `/resume.pdf` (file served from `public/`).
5. External links (GitHub, LinkedIn, email mailto) resolve correctly.
6. `pnpm build` and `pnpm generate` succeed; ESLint passes via `@nuxt/eslint`.

## Assumptions & defaults

- Anchor-based single URL (`/`) — no real subroutes; "subroute" phrasing interpreted as section components under the index page.
- Nuxt UI components (Accordion/Collapsible, Badge, Button) for interactive/styled pieces; Tailwind v4 utilities for layout.
- No dark-mode toggle in this iteration; default Nuxt UI theming applies.
- Content is hand-authored into TS data structures; `content/` remains reference-only per AGENTS.md.
- Email address taken from the resume (redacted in the markdown copy — Alex supplies the real value at implementation time, or it's read from the un-redacted source).
