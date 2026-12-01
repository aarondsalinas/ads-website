# aarondanielsalinas.com

Source for the professional platform of Aaron Daniel Salinas, covering consulting, studio and
education. It replaces an earlier hosted link-in-bio page with an independently owned,
static-first site.

**Status:** `0.1.0`, Phase 1 (foundation). The pages are scaffolds and are not yet public.
Indexing is disabled. See [`docs/ROADMAP.md`](docs/ROADMAP.md).

## Stack

Astro 7, TypeScript (strict), Tailwind CSS v4 and MDX, deployed as static assets on Cloudflare
Workers. See [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md).

## Getting started

Requires Node 24+ (`.nvmrc` pins 26).

```sh
nvm use
npm ci
npm run dev            # http://localhost:4321
```

## Scripts

| Script                       | Description                                                       |
| ---------------------------- | ----------------------------------------------------------------- |
| `npm run dev`                | Local dev server                                                  |
| `npm run build`              | Production build into `dist/`                                     |
| `npm run preview`            | Serve the production build locally (Cloudflare `workerd` runtime) |
| `npm run validate`           | Format check, lint, typecheck, unit tests and build               |
| `npm run test`               | Vitest unit tests                                                 |
| `npm run test:e2e`           | Playwright route and accessibility tests (build first)            |
| `npm run check:placeholders` | Launch gate: no `TODO:` left in content or config                 |

First run of the e2e tests: `npx playwright install chromium`.

## Project structure

```
src/
  components/   primitives · layout · sections · case-study · forms
  config/       site.ts — identity, navigation, SEO defaults
  content/      Markdown/MDX/YAML content collections
  layouts/      page shells (BaseLayout)
  lib/          pure helpers (SEO, schema.org, validation)
  pages/        routes
  styles/       tokens.css (design tokens), global.css
tests/          unit (Vitest) · e2e (Playwright + axe)
docs/           requirements, architecture, design system, content model, roadmap, ADRs
```

## Documentation

- [Product requirements](docs/PRODUCT_REQUIREMENTS.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Design system](docs/DESIGN_SYSTEM.md)
- [Content model](docs/CONTENT_MODEL.md)
- [Roadmap](docs/ROADMAP.md)
- [Decisions (ADRs)](docs/DECISIONS.md)
- [Changelog](CHANGELOG.md)
- [AI assistant instructions](CLAUDE.md)

## Deployment

Not deployed yet. Production deploys and DNS changes need explicit approval (Phase 7). When
approved, Cloudflare Workers Builds (Git integration) or `wrangler deploy` will publish
`dist/`.
