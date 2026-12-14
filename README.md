# Alex Harrison — Portfolio (2027)

A single-page personal portfolio site for Alex Harrison, full stack web developer. Built as a rebuild of his previous site with fresh copy and a modern stack: **Nuxt 4**, **Nuxt UI**, and **Tailwind CSS v4**, managed with **pnpm**.

The whole site is one long page (`app/pages/index.vue`) composed of anchored sections, navigated via a sticky top bar that smooth-scrolls to section ids. All copy is authored fresh in typed TypeScript data (`app/data/portfolio.ts`), drawing text from the reference material in `content/`.

## Sections

1. **Hero** (`#home`) — name, title, tagline, CTAs
2. **About** (`#about`) — bio and education (Rutgers bootcamp, Lehigh University EE coursework)
3. **Skills** (`#skills`) — badge grid grouped by category
4. **Work Experience** (`#experience`) — featured deep-dive card (Incyte Studios) plus expandable cards for Cigna Healthcare, Specified Technologies, and Ivoclar Vivadent
5. **Personal Projects** (`#projects`) — Roller Derby Slack Eventbot, Rolling Woods POA site, plus an experiments list
6. **Interests** (`#interests`) — home server/UnRAID, local LLMs, 8-bit computer, hobby coding
7. **Contact / Footer** (`#contact`) — email, GitHub, LinkedIn, and a link to `/resume.pdf`

## Stack

- Nuxt `^4.7` with modules: `@nuxt/ui`, `@nuxt/image`, `@nuxt/eslint`
- Tailwind CSS v4 (via Nuxt UI)
- Vue 3 + TypeScript
- Tiptap packages are present in dependencies (rich-text editor stack)

## Getting started

Requires pnpm.

```bash
pnpm install     # install dependencies
pnpm dev         # dev server at http://localhost:3000
```

Other scripts:

```bash
pnpm build       # production build
pnpm generate    # static generation (output in .output/)
pnpm preview     # preview the production build locally
pnpm lint        # eslint with --fix
pnpm typecheck   # vue-tsc
```

## Project layout

```
app/
  app.vue                  # SEO metadata + page outlet
  pages/index.vue          # composes all sections in order
  assets/css/main.css      # style guide: design tokens & primitives (single source of styling)
  components/              # section components and reusable cards
  data/portfolio.ts        # typed static content (experience, projects, skills, interests)
content/                   # reference material only — see below
public/                    # static assets incl. resume.pdf
PLAN.md                    # phased build plan with progress tracker
AGENTS.md                  # contributor/agent conventions for this repo
```

## The `content/` directory

`content/` is a dump from Alex's **previous** personal site: work history writeups (`content/experience/`), hobby writeups (`content/interests/`), and resume files in PDF/docx/txt formats (`content/portfolio/`). It is **source/reference material for writing the site copy only**. The app does not consume it programmatically — there is no Nuxt Content module wired up. Treat it as raw text to draw from when authoring pages or components.

## Conventions

- **No em dashes in user-facing copy.** Site users must never see `—`. Use commas, colons, parentheses, or restructure the sentence. Em dashes are fine in code comments and docs (PLAN.md, AGENTS.md).
- All styling goes through the tokens/primitives defined in `app/assets/css/main.css`; later work should not hard-code colors, fonts, or spacing.

## How this site was built

The build is planned in `PLAN.md`, split into **Phases 1–8** so each phase fits in one chat session with an AI coding agent (see `AGENTS.md`). All phases are complete; the progress tracker in PLAN.md records what each phase covered and its "done when" criteria.