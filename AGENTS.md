# AGENTS.md

## Cursor Cloud specific instructions

This is a static **Astro 7** site (Italian agriturismo "La Rondine") with React/Svelte/Solid islands and Tailwind. No backend, database, or external services are required to develop or build it.

### Services / commands
There is a single service (the Astro site). Standard commands live in `package.json` scripts:
- Dev server: `npm run dev` — serves at `http://localhost:4321/` (Astro default; not 3000).
- Build: `npm run build` — outputs static site to `dist/` (includes image optimization + sitemap/robots generation, takes ~10s).
- Preview built site: `npm run preview`.
- SEO check: `npm run seo:check` — runs `scripts/seo-check.mjs` against `dist/`, so it requires a build first. It exits 0 even with warnings.
- Type/diagnostics: `npx astro check`.

### Non-obvious notes
- Node `>=22.12.0` is required (`.nvmrc` pins `22.14.0`); the preinstalled Node satisfies this.
- `npx astro check` currently reports pre-existing TypeScript errors/hints (unused imports, deprecated APIs) in the source pages. These do NOT block `npm run build` and are unrelated to environment setup — do not treat them as environment breakage.
- i18n: Italian pages are at the root (e.g. `/appartamenti`), English equivalents live under `/en/` (e.g. `/en/`, `/en/appartamenti`).
- The contact form uses `submitjson` and images come from Cloudinary (`res.cloudinary.com`); both are external and not needed for local dev rendering.
