# AGENTS.md

Personal portfolio site. Astro 7 + Tailwind 4, built as a static site and deployed to Vercel. pnpm (via corepack), Node 24.

## Commands

- `pnpm dev` — dev server at `localhost:4321`
- `pnpm build` — runs `astro check` (TS diagnostics) then `astro build`. **Use this as the verification/lint+typecheck step**; there is no separate lint, test, or format script.
- `pnpm preview` — preview the build
- `pnpm astro <args>` — passthrough to the Astro CLI

No tests or formatter. CI (`.github/workflows/ci.yml`) runs `pnpm build` on PRs and pushes to main.

## Architecture

- Static output with the `@astrojs/vercel` adapter and Vercel Web Analytics enabled (`astro.config.mjs`). `site` is set there; canonical and Open Graph URLs depend on it.
- `src/layouts/Layout.astro` provides only `<head>` (SEO, font, theme script) and `<body>`. Pages render their own header: the home through `Hero`, project pages through `CaseHero`. `Footer` is home-only.
- `src/pages/index.astro` is the home: Hero, Proyects, Experience, Skills, Contact. Section anchors: `#proyectos`, `#experiencia`, `#herramientas`, `#contacto`.
- Project pages (`src/pages/<project>.astro`) hold their own content and share `CaseHero`, `CaseRow`, `CaseNext` and `Pipeline`. `CaseNext` links the cases in a circle: Adoptree, Emax, YouDrive, Emacommerce, Adoptree.
- Adding a project = new page in `src/pages/` + a card in `src/components/Proyects.astro` + repointing one `CaseNext`.
- Images live in `src/assets/<project>/` and are rendered with `<Image>` (`widths` + `sizes`). `public/` only has `og.jpg`, the share image. The favicon is the GitHub profile picture, linked in `Layout.astro` on purpose.
- Styles: Tailwind 4, no JS config. Color tokens (`bg-fondo`, `text-suave`…), breakpoints (`xs` = 460px, `md` = 900px) and spacing (`px-lado`, `py-seccion`) and shared utilities (`titulo`, `subtitulo`, `boton`, `fila`) are in `src/styles/global.css`. Tailwind only scans `src/` (`source("..")`); keep it that way, docs and agent skills in the repo contain class names.
- Theme: tokens use `light-dark()` and follow `<meta name="color-scheme">`. It defaults to the system; `ThemeToggle.astro` stores an override in `localStorage['color-scheme']` only when it differs from the system. Use the `dark:` variant only for non-color differences.
- `tsconfig.json` only `extends: astro/tsconfigs/strict`; treat strict TS as enforced.

## Conventions

- ESM (`"type": "module"`); config files use `.mjs`.
- Tabs for indentation in `.astro`/TS (matches existing files).
- Component names keep the existing spelling `Proyect` (`Proyects`, `ProyectCard`).

## Gotchas

- `astro check` generates `.astro/` types (gitignored); don't commit generated type files.
- `astro build` runs `astro check` first — TS errors fail the build, so a "build" failure is often a type error, not a bundling issue.