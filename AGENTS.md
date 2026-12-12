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

## Conventions

- App code lives under `app/` (currently just `app.vue`; the site is early-stage).
- Static assets go in `public/`.