# Single-Page Portfolio — Nuxt 4 Rebuild

## Summary

Rebuild Alex Harrison's portfolio as one long single page. `app/app.vue` holds only SEO metadata; `pages/index.vue` composes the page from section components; reusable pieces live in a `components/` folder. Navigation is anchor-based (one URL, sticky nav that scrolls to section ids). All copy is authored fresh, drawing text from the reference material in `content/` (which is never consumed programmatically — no Nuxt Content module).

## How to use this plan (chunked execution)

Work is split into **Phases 1–8** below. Each phase is designed to fit in one chat session:

- Start a new chat with: *"Read PLAN.md and complete Phase N only."*
- Do the phases in order; each builds on the previous. Check off completed items as you go.
- Every phase lists its **Files**, **Reference material** (what to read from `content/`), and **Done when** criteria — no need to re-read earlier chat history.

### Progress tracker

- [x] Phase 1 — Scaffold: stubs, app shell, resume asset
- [x] Phase 2 — Style Guide (single source of styling)
- [x] Phase 3 — SiteNav + Hero (`#home`)
- [x] Phase 4 — About (`#about`) + Skills (`#skills`)
- [x] Phase 5 — Work Experience (`#experience`)
- [x] Phase 6 — Personal Projects (`#projects`) + Interests (`#interests`)
- [x] Phase 7 — Contact / Footer (`#contact`)
- [x] Phase 8 — Polish & verification (build, lint, test cases)

---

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
7. **Contact / Footer** (`#contact`) — Email, GitHub (github.com/alexjharrison), LinkedIn (linkedin.com/in/alexanderjharrison) links plus a "View Résumé" button opening `/resume.pdf` in a new tab.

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

---

# Phases

## Phase 1 — Scaffold: stubs, app shell, resume asset

**Goal:** a runnable skeleton with every section present as an empty stub, so all later phases are pure fill-in work.

**Files to create/modify:**
- `app/app.vue` — replace boilerplate with `<NuxtPage />` + route announcer; `useSeoMeta()` (title "Alexander Harrison — Full Stack Web Developer", description, og:title/og:description).
- `pages/index.vue` — renders the seven section components in order inside a main container.
- Stub section components: `components/sections/HeroSection.vue`, `AboutSection.vue`, `SkillsSection.vue`, `ExperienceSection.vue`, `ProjectsSection.vue`, `InterestsSection.vue`, `ContactSection.vue` — each just `<section :id="...">` + `SectionHeading` placeholder text.
- Stub shared components: `components/SectionHeading.vue`; empty stubs for `SiteNav.vue`, `ExperienceCard.vue`, `FeaturedExperienceCard.vue`, `ProjectCard.vue`, `InterestCard.vue`, `SkillGroup.vue`.
- Data module (e.g. `app/data/portfolio.ts` or colocated) with typed but empty/partial constants: experience, projects, experiments, skills, interests.
- Copy resume: `cp "content/portfolio/Alex Harrison Resume 2026.pdf" public/resume.pdf`.

**Done when:** `pnpm dev` renders all seven section stubs in order at `/`; no errors; `public/resume.pdf` exists.

## Phase 2 — Style Guide (single source of styling)

**Goal:** establish ONE canonical place for all styling decisions before any section content is built. Every later phase must adhere to it — no ad-hoc colors, fonts, or spacing defined inside individual components.

**Files to create/modify:**
- `app/assets/css/main.css` (imported once in `app/app.vue`) — the single source of styling:
  - Design tokens as CSS custom properties: color palette (background, surface, text, accent), font families/sizes, spacing scale, border radii, max content width.
  - Shared layout primitives: section container (max-width + padding), vertical rhythm between sections, `scroll-margin-top` value for the sticky nav.
  - Any global base styles (body background/text colors tied to tokens).
- `pages/styleguide.vue` — a dev-facing preview page rendering every token and shared primitive visibly (color swatches, type scale, spacing samples, sample card) so later phases have something concrete to copy from. Exclude it from the main page; it can stay in the build or be removed at Phase 8.
- Record the conventions **in this PLAN.md** under a new "## Style guide rules" section below: token names, which Nuxt UI theme settings are used (configure via `@nuxt/ui` color mode/theme options in `nuxt.config.ts` if applicable), and the rule that components consume tokens/utilities only — never hard-coded hex values or one-off font sizes.

**Done when:** `main.css` is imported app-wide; `/styleguide` renders all tokens/primitives; "Style guide rules" section exists in PLAN.md; no styling decisions remain implicit.

## Phase 3 — SiteNav + Hero (`#home`)

**Goal:** sticky navigation and the hero section fully built.

- Build `components/SiteNav.vue`: sticky top bar, anchor links to all seven section ids — styled strictly with Phase 2 tokens.
- Smooth scroll: CSS `scroll-behavior: smooth` (global style) + `scroll-margin-top` on sections using the token defined in Phase 2.
- Finish `SectionHeading.vue` styling so later phases inherit it.
- Build Hero content per spec above; CTAs link to `#experience` and `#contact`.

**Reference material:** `content/Alex Harrison/Resume 2026.md` (summary line, name/title/location).

**Done when:** nav scrolls smoothly to every section without headings hiding under the bar; hero matches spec.

## Phase 4 — About (`#about`) + Skills (`#skills`)

- Author About bio paragraph + education line per spec.
- Build `SkillGroup.vue` (category label + Nuxt UI badges) and populate skills data with the three categories from the resume.

**Reference material:** `content/Alex Harrison/Resume 2026.md`, `content/experience/school.md`.

**Done when:** both sections render real content; badges grouped correctly.

## Phase 5 — Work Experience (`#experience`)

The largest phase — do it alone in its own chat if context is tight.

- Build `ExperienceCard.vue` (collapsed by default, Nuxt UI Accordion/Collapsible) and the featured variant for Incyte Studios (expanded by default).
- Populate experience data with all four roles; write highlight bullets fresh from the reference writeups.
- Render in `ExperienceSection.vue`: featured card first, then the three expandable cards.

**Reference material:** `content/experience/incyte-studios.md`, `cigna.md`, `specified-technologies.md`, `ivoclar-vivadent.md`.

**Done when:** Incyte expanded by default with full bullets; other three toggle open/closed on click.

## Phase 6 — Personal Projects (`#projects`) + Interests (`#interests`)

- Build `ProjectCard.vue` and `InterestCard.vue`; populate data.
- Projects: two writeup cards (Roller Derby Slack Eventbot, Rolling Woods POA) + compact "Experiments" list (Halloween Doorbell, Secret Santa Matcher, Easter Trivia, TV Exercise Game, Roller Derby Practice App — one line each with tech note).
- Interests: four cards only — Home Server/UnRAID, Local LLMs, 8-bit Computer, Hobby Coding (**exclude** running/biking).

**Reference material:** `content/experience/personal-projects.md`, `content/interests/home-server.md`, `local-llm.md`, `8-bit-computer.md`, `hobby-coding.md`.

**Done when:** both sections render real content; experiments list present; interests limited to the four tech hobbies.

## Phase 7 — Contact / Footer (`#contact`)

- Email (mailto), GitHub, LinkedIn links per spec.
- "View Résumé" button → opens `/resume.pdf` in a new tab (`target="_blank"`; download attribute dropped per Alex).
- Note: email address is redacted in the markdown resume copy — ask Alex for the real value or read it from an un-redacted source; do not guess. (Resolved: `AlexJHarrison@gmail.com`, found in `content/portfolio/Alex Harrison Resume 2026.txt`.)

**Done when:** all links resolve; résumé button downloads the PDF.

## Phase 8 — Polish & verification

Run through the full test checklist and fix anything broken:

1. `pnpm dev` — page renders all seven sections in order at `/`.
2. Sticky nav scrolls smoothly to each section id without headings hiding under the nav.
3. Experience: Incyte expanded by default; other three toggle correctly.
4. Résumé button opens `/resume.pdf` in a new tab.
5. External links (GitHub, LinkedIn, mailto) resolve.
6. `pnpm build` and `pnpm generate` succeed; ESLint passes via `@nuxt/eslint`.

Optional polish if context allows: spacing/responsive pass, Nuxt UI theming defaults check. Verify all components still consume only style-guide tokens (no hard-coded values crept in); decide whether to keep or remove `/styleguide`.

**Phase 8 results (completed):**
- All checklist items verified: seven sections render in order; sticky nav + `scroll-margin-top` clears headings; Incyte featured card expanded by default, other three toggle via `UCollapsible`; résumé button opens `/resume.pdf` in a new tab; email/GitHub/LinkedIn links resolve.
- `pnpm lint`, `pnpm build`, and `pnpm generate` all pass clean.
- **Decisions:** keep `/styleguide` (shipped, dev-facing); date ranges keep en dashes (–).
- **Copy rule added:** no em dashes in any rendered site copy — rewritten with commas, colons, periods, or "|"/"·" separators. En dashes in date ranges are allowed; code comments are unaffected.

---

## Style guide rules

Established in Phase 2. **Canonical reference — every later phase must adhere to these.**

### Where styling lives

- `app/assets/css/main.css` (imported once via `css:` in `nuxt.config.ts`) is the single source of styling: tokens, base styles, layout primitives.
- Nuxt UI theme config lives in `app/app.config.ts` (`ui.colors`).
- **Rule:** components consume tokens/semantic utilities only — never hard-coded hex values, one-off font sizes, or ad-hoc spacing. No raw Tailwind palette colors (e.g. `text-gray-500`) anywhere.

### Theme configuration (`app/app.config.ts`)

- `ui.colors.primary: 'emerald'` — brand accent for CTAs, links, active states (light #10b981 / dark #34d399).
- `ui.colors.neutral: 'zinc'` — text, borders, backgrounds, chrome.
- Other semantic colors (success/info/warning/error/secondary) keep Nuxt UI defaults.
- Color mode: new visitors default to **dark** (`colorMode.preference: 'dark'` in `nuxt.config.ts`, via `@nuxtjs/color-mode`). The SiteNav `UColorModeButton` toggles light/dark; an explicit toggle is saved (localStorage) and always wins over the default. Do not change this without updating the comment in `SiteNav.vue`.

### Design tokens (`main.css`)

**Fonts** (`@theme`, system stacks only — no webfonts):
- `--font-sans`: ui-sans-serif / system-ui stack (everything).
- `--font-mono`: ui-monospace stack (code/tech notes).

**Type scale** — the ONLY font sizes components may use: `text-xs` (12px, meta), `text-sm` (14px, secondary/badges), `text-base` (16px, body), `text-lg` (18px, lead/card titles), `text-xl` (20px, subheadings), `text-2xl` (24px, section headings), `text-3xl`/`text-4xl` (hero title mobile/desktop).

**Layout custom properties** (`:root`):
- `--content-width: 64rem` — max content width.
- `--gutter: 1rem` — horizontal page padding.
- `--nav-height: 4rem` — sticky SiteNav height (used by Phase 3).
- `--section-gap: 6rem` (`--spacing-section-gap` in `@theme`) — vertical rhythm between sections.
- CTA ring tokens (added with the Phase 7 contact redesign): `--cta-ring-angle`, `--cta-ring-start` (`--ui-primary`), `--cta-ring-end` (flame accent via `color-mix`) — tweak the gradient in one place.

**Nuxt UI overrides:**
- `--ui-radius: 0.5rem` — border radius for all themed components.

### Semantic utilities (use these, not palette colors)

- Text: `text-default`, `text-muted`, `text-toned`, `text-dimmed`, `text-highlighted`, `text-inverted`.
- Backgrounds: `bg-default`, `bg-muted`, `bg-elevated` (cards), `bg-accented`, `bg-inverted`.
- Borders: `border-default`, `border-muted`, `border-accented`, `border-inverted`.

### Layout primitives (`main.css` @layer components)

- `.site-container` — max-width + centered + gutter. Wrap page content in this (already used by `pages/index.vue`).
- `.site-section` — put on every `<section>`: vertical rhythm padding (`--section-gap / 2`) plus `scroll-margin-top: calc(var(--nav-height) + var(--gutter))` so anchor links never hide headings under the sticky nav.
- Global `html { scroll-behavior: smooth }` is set in base styles (Phase 3 relies on it).
- `.cta-panel` / `.cta-panel-body` — a 1px gradient ring (primary → flame) around an elevated body. Outer element draws the border, inner supplies fill + radius. Used by `ContactSection`; reuse for any future high-emphasis call-to-action block.

### Component styling rules

- App is wrapped in `<UApp>` in `app.vue` (required by Nuxt UI).
- One solid primary button per view; secondary actions use `color="neutral"` with `variant="outline"`/`"ghost"`.
- Cards: Nuxt UI `UCard` (`bg-elevated` semantics built in); badges/buttons via Nuxt UI components, not hand-rolled styles.
- If a component needs a one-off tweak, prefer the `ui` prop or global config — and if it's a new *token*, add it to `main.css`, not inline.

### Preview

- `/styleguide` (`app/pages/styleguide.vue`) renders every token/primitive visibly. Dev-facing; keep or remove at Phase 8.

---

## Assumptions & defaults

- Anchor-based single URL (`/`) — no real subroutes; "subroute" phrasing interpreted as section components under the index page.
- Nuxt UI components (Accordion/Collapsible, Badge, Button) for interactive/styled pieces; Tailwind v4 utilities for layout.
- No dark-mode toggle in this iteration; default Nuxt UI theming applies.
- Content is hand-authored into TS data structures; `content/` remains reference-only per AGENTS.md.