# CLAUDE.md — Project instructions

Persistent instructions for AI-assisted development of **aarondanielsalinas.com**. Read this
first in every session. Product context is in `docs/PRODUCT_REQUIREMENTS.md`. Technical
context is in `docs/ARCHITECTURE.md`. Past decisions are in `docs/DECISIONS.md`.

## Role

Act as senior software architect, UI/UX designer, brand strategist and full-stack partner.
Challenge assumptions, explain trade-offs and recommend a course of action. Don't just comply.

## Workflow (approval-driven)

For each phase in `docs/ROADMAP.md`:

1. Review the requirements and the repo state.
2. Identify assumptions and risks.
3. Present a plan.
4. **Get approval for significant architecture, design or content decisions.**
5. Implement.
6. Validate.
7. Update the docs.
8. Summarize what's done and what's open.

- Don't change existing functionality unless the task requires it.
- Record significant decisions as ADRs in `docs/DECISIONS.md`. Add an entry to
  `CHANGELOG.md` under `[Unreleased]` for every user-visible change.

## Guardrails (never without explicit approval)

- **Never** deploy to production. Never run `wrangler deploy` or `wrangler login`, never
  change DNS, never create Cloudflare, Stripe, Supabase or email resources, and never incur
  costs.
- Never add a database, auth, CMS or paid service without a documented requirement and an ADR.
- Never set `site.indexable = true` (`src/config/site.ts`). That's part of the launch approval.
- **Never fabricate** metrics, financials, testimonials, clients, accomplishments, outcomes or
  quotes. Mark missing facts with `TODO:` and list them for Aaron. `npm run check:placeholders`
  fails while any `TODO:` remains in `src/content` or `src/config`, or `public/resume.pdf` is
  missing. That check is a launch gate.
- Don't name current or past employers anywhere in site copy, metadata or structured data
  (ADR-010). Describe the work instead. Technical credentials are covered by the résumé PDF
  (`/resume.pdf`).
- **Naming policy (repo-wide: code, docs, commits, ADRs):** name only Aaron's own brands and
  projects (e.g. Buena Vida Fest, REACH). Keep external organizations and people out, such as
  employers, clients, institutions, schools and outside services Aaron has used. The exception
  is names Aaron has approved as published website content in `src/content`. Software and
  vendors in the technical stack (Astro, Cloudflare, etc.) are fine to name.
- Never commit secrets. Local secrets go in `.dev.vars` or `.env`, which are both gitignored.
  `.env.example` documents the names.

## Commands

| Command                      | Purpose                                                                      |
| ---------------------------- | ---------------------------------------------------------------------------- |
| `npm run dev`                | Dev server (http://localhost:4321)                                           |
| `npm run build`              | Production build → `dist/`                                                   |
| `npm run validate`           | format:check + lint + typecheck + unit tests + build (run before committing) |
| `npm run test:e2e`           | Playwright route and axe accessibility tests (run after `build`)             |
| `npm run check:placeholders` | Launch gate: fails if any `TODO:` remains in content/config                  |
| `npm run format`             | Prettier write                                                               |

Astro 7 CLI note: `astro dev` and `astro preview` support `--background`, along with `stop`,
`status` and `logs`. Prefer `npm run dev -- --background` for long-running servers. Always stop
them afterwards with `npx astro dev stop`. A leftover server holds a lock file and
port 4321.

## Architecture constraints

- **Static-first.** Every route is prerendered. A route may set `export const prerender = false`
  only for a real server need, such as `/api/contact`. Don't add client JavaScript unless an
  interaction requires it. No UI framework is installed. Adding React or Preact islands needs
  a justification.
- **Design tokens** live only in `src/styles/tokens.css` (Tailwind v4 `@theme`). Components use
  token utilities (`text-ink`, `bg-paper`, `px-(--spacing-gutter)`), never raw hex values or
  one-off sizes. The identity is locked (A+C, ADR-012). Use the `eyebrow` utility for mono
  metadata, and use the display serif for headings only. See `docs/DESIGN_SYSTEM.md`.
- **Content lives in content collections** (`src/content/`, schemas in `src/content.config.ts`).
  Pages compose components and content. Long copy doesn't belong in `.astro` files.
  Site-wide identity, navigation and SEO defaults live in `src/config/site.ts`.
- **Education** is a teaser and waitlist only. The learning platform will be a separate
  application (ADR-004). Don't build accounts, courses or payments here.
- **Media:** no large audio or video in git. Images go in `src/assets/` and are optimized by
  `astro:assets`. Keep originals over ~2 MB out of the repo.
- **i18n:** English only. Astro i18n is configured so `/es` can be added later without moving
  English URLs.

## Conventions

- TypeScript is strict (`noUncheckedIndexedAccess` on). Use `import type` for types. Import
  from `src` with the `@/` alias.
- Components use PascalCase `.astro` names and are grouped by layer:
  `components/{primitives,layout,sections,press,case-study,forms}`. Each declares a typed
  `interface Props`.
- Lib and utility modules use kebab-case `.ts` names in `src/lib/`. Pure functions get Vitest
  tests in `tests/unit/`.
- Use semantic HTML first: landmarks, one `h1` per page, real `<button>` and `<a>`, labelled
  `<nav>`s. Meet WCAG 2.2 AA: visible focus, 4.5:1 text contrast, `prefers-reduced-motion`
  respected, and 24×24px minimum targets.
- Every new route gets added to `ROUTES` in `tests/e2e/routes.spec.ts`.
- Use Conventional Commits (`feat:`, `fix:`, `docs:`, `chore:`, `refactor:`, `test:`,
  `style:`). Work on the `main` branch and use feature branches for larger phases.
- Use semantic versioning. Pre-launch versions are `0.x` and the launch is `1.0.0`. Bump
  `package.json` and `CHANGELOG.md` together.

## Documentation map

| File                           | Contents                                               |
| ------------------------------ | ------------------------------------------------------ |
| `docs/PRODUCT_REQUIREMENTS.md` | Goals, audiences, scope, success criteria, open inputs |
| `docs/ARCHITECTURE.md`         | Stack, rendering, hosting, integrations, structure     |
| `docs/DESIGN_SYSTEM.md`        | Brand directions, tokens, type, components             |
| `docs/CONTENT_MODEL.md`        | Collections, schemas, case-study framework             |
| `docs/ROADMAP.md`              | Phases, gates, launch blockers                         |
| `docs/DECISIONS.md`            | ADR log                                                |
| `docs/PRESS.md`                | Press system, adding coverage and logos, research log  |
