# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Personal portfolio of Emanuel Cuello. Astro 7 + Tailwind 4, static build deployed to Vercel. pnpm (via corepack), Node 24. All site content is in Spanish.

## Commands

- `pnpm dev` — dev server at `localhost:4321`
- `pnpm build` — runs `astro check` (type-check) then `astro build`; a type error fails the build
- `pnpm preview` — preview the build

There are no tests or linter; `pnpm build` (type-check + build) is the only check, and what CI (`.github/workflows/ci.yml`) runs.

## Architecture

- Static output with the `@astrojs/vercel` adapter and Vercel Web Analytics enabled (`astro.config.mjs`). `site` is set there; canonical and Open Graph URLs depend on it.
- `src/layouts/Layout.astro` provides only `<head>` (SEO, font, theme script) and `<body>`. Pages render their own header: the home through `Hero`, project pages through `CaseHero`. `Footer` is home-only.
- `src/pages/index.astro` is the home: Hero, Proyects, Experience, Skills, Contact. Section anchors: `#proyectos`, `#experiencia`, `#herramientas`, `#contacto`.
- Project pages (`src/pages/<project>.astro`) hold their own content and share `CaseHero`, `CaseRow`, `CaseNext` and `Pipeline`. `CaseNext` links the cases in a circle: Adoptree, Emax, YouDrive, Emacommerce, Adoptree.
- Adding a project = new page in `src/pages/` + a card in `src/components/Proyects.astro` + repointing one `CaseNext`.
- Images live in `src/assets/<project>/` and are rendered with `<Image>` (`widths` + `sizes`). `public/` only has `og.jpg`, the share image. The favicon is the GitHub profile picture, linked in `Layout.astro` on purpose.
- Styles: Tailwind 4, no JS config. Color tokens (`bg-fondo`, `text-suave`…), breakpoints (`xs` = 460px, `md` = 900px) and spacing (`px-lado`, `py-seccion`) and shared utilities (`titulo`, `subtitulo`, `boton`, `fila`) are in `src/styles/global.css`. Tailwind only scans `src/` (`source("..")`); keep it that way, docs and agent skills in the repo contain class names.
- Theme: tokens use `light-dark()` and follow `<meta name="color-scheme">`. It defaults to the system; `ThemeToggle.astro` stores an override in `localStorage['color-scheme']` only when it differs from the system. Use the `dark:` variant only for non-color differences.
- `pnpm-workspace.yaml` has a `packageExtensions` fix for `@emnapi/runtime`; without it `astro check` crashes.

Component names keep the existing spelling `Proyect` (`Proyects`, `ProyectCard`); stay consistent rather than renaming piecemeal.
