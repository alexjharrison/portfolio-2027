# AGENTS.md

## What this project is

This is Alex Harrison's updated personal portfolio site for 2027 — a rebuild of his previous personal site with work history. It is a **Nuxt 4** app using **Nuxt UI** and **Tailwind CSS**, managed with **pnpm**.

## Stack

- Nuxt (`^4.7`) with modules: `@nuxt/ui`, `@nuxt/image`, `@nuxt/eslint`
- Tailwind CSS v4 (via Nuxt UI)
- Vue 3, TypeScript
- Tiptap packages are present in dependencies (rich-text editor stack)

## Commands

```bash
pnpm dev        # dev server at http://localhost:3000
pnpm build      # production build
pnpm generate   # static generation
pnpm preview    # preview the production build locally
```

## The `content/` directory — reference material only

`content/` holds a dump from Alex's **previous** personal site (work history, resume files, etc.). It is **source/reference material for writing the body of this portfolio site — it will NOT be used directly by the app**. Do not wire Nuxt Content or otherwise consume these files programmatically; treat them as raw source text to draw from when authoring new pages/components.

Contents:

- `content/experience/` — markdown writeups per employer/project (e.g. Cigna, IVOClar Vivadent, Incyte Studios, Specified Technologies, school, personal projects)
- `content/interests/` — hobby writeups (home server, local LLMs, 8-bit computer, running/biking, hobby coding)
- `content/portfolio/` — resume files in PDF/docx/txt formats (2026 versions)
- `content/Alex Harrison/Resume 2026.md` — markdown resume

## The plan — chunked execution (`PLAN.md`)

The build is planned in `PLAN.md`, split into **Phases 1–8** so each phase fits in one chat session (context limits mean new chats are started regularly).
- **Phase 2 establishes the style guide** (`app/assets/css/main.css` + rules recorded in PLAN.md) — it is the single source of styling; all later phases must consume its tokens/primitives and never hard-code colors, fonts, or spacing.

- Work phases **in order**; check off items in the progress tracker as you go.
- When starting a chat, work on exactly one phase: e.g. *"Read PLAN.md and complete Phase N only."*
- Each phase lists its files, reference material from `content/`, and "Done when" criteria — rely on those rather than asking for prior chat history.

## Known screenshot artifact — Nuxt DevTools/DevFrames floating icon

Because `nuxt.config.ts` has `devtools: { enabled: true }`, dev mode renders a small floating **Nuxt DevTools onboarding pill** (`<devframes-onboard>` web component) in the **bottom-left corner** of every page. It shows up in screenshots taken with the playwright-screenshot skill and is **expected, not a bug**. Ignore it when reviewing screenshots — don't try to "fix" or remove it as part of styling work.

## Conventions

- **No em dashes in site copy.** Site users must never see `—`. Use commas, colons, parentheses, or restructure the sentence instead. Em dashes are fine in code comments and docs (PLAN.md, AGENTS.md); they're just banned from user-facing text.
- App code lives under `app/` (currently just `app.vue`; the site is early-stage).
- Static assets go in `public/`.