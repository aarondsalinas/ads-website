# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses
[Semantic Versioning](https://semver.org/). Pre-launch milestones are `0.x`;
the public launch will be `1.0.0`.

## [Unreleased]

## [0.5.0] — 2026-12-03

### Added

- Press & Media system (ADR-015, `docs/PRESS.md`).
  - `publications` and `press` collections, with coverage types, disciplines,
    associations and a verification state. Only verified records render.
  - 26 verified articles from 20 publications, and 14 official publication logos stored
    locally.
- Homepage "As featured in" carousel.
  - CSS-only infinite marquee, one logo per publication.
  - Monochrome logos that take their brand colors on hover or focus.
  - Pauses on hover and focus; static under reduced motion.
- `/press` page.
  - Featured coverage, interviews, a complete archive, institutional recognition, and
    publications and awards.
  - The archive filters by publication, year, discipline and coverage type, and sorts
    newest or oldest first. The filters are progressive enhancement.
- Person JSON-LD with `subjectOf` for coverage that names Aaron (Home and `/press`).
- "Press" in the primary navigation. Unit and end-to-end tests for the press logic, the
  carousel and the filters.

### Changed

- About shows the featured coverage and links to `/press`. This replaces the earlier
  press list.
- `PageLayout` passes a `head` slot through to `BaseLayout`.

## [0.4.0] — 2026-12-03

### Added

- MVP pages with real copy: Home, About, Consulting, Work, Studio, Education and Contact.
  Copy lives in a new `pages` collection (`src/content/pages/*.md`), drafted from Aaron's
  published press coverage with a source note for every fact (ADR-014).
- `press` collection: six articles shown as "Featured in" on Home and About.
- Section components: `Hero`, `PracticeGrid`, `FeaturedWork`, `CredentialList`,
  `PressList`, `PathwayCards` and `CtaBand`.
- Optional `email` in the site config for the Contact page.

### Changed

- Buena Vida Fest overview is published and featured on Home and Work, linking to the
  official festival site.
- Placeholder photo frames have a border so they stay visible on the adobe field.
- End-to-end tests serve the build on port 4322, so a running dev server can't be mistaken
  for it.

### Removed

- `PagePlaceholder` scaffold.

### Added

- Social profile links (Instagram, YouTube, Facebook) in the footer.
- `website` field for case studies; ADR-013 (official project sites are the source of
  truth; partners are reviewed one by one).

### Changed

- Credentials: festival title and SAHRC board seat (both since 2025), Volcán founding
  member (2014), Texas Folklife Big Squeeze Champion (2014), teaching history and degree.
  `period` is now optional, so unconfirmed dates are left out rather than guessed.
- Buena Vida Fest entry trimmed to a sourced overview of Aaron's role that links to the
  official festival site.

## [0.3.0] — 2026-12-01

### Added

- Content collections with Zod schemas in `src/content/schemas.ts`: `caseStudies` (MDX),
  `practices` and `credentials` (YAML), and a testimonial schema that requires permission.
- Seed content: the three practices, credentials (employer not named, TODOs for unknown
  facts) and a draft Buena Vida Fest case study skeleton.
- Primitives: `Container`, `Section` (indexed label, paper/adobe/agave fields), `Eyebrow`,
  `Heading`, `Prose`, `Button`, `Picture` (AVIF/WebP via astro:assets, labeled placeholder
  frame when there's no photo).
- `PageHeader` and `PageLayout`.
- Mobile disclosure menu in `SiteHeader`: progressively enhanced, Escape closes it and
  returns focus, scroll locks while open, agave CTA block, résumé link.
- Content helpers `byOrder` and `isVisible`; unit tests for schemas and helpers; e2e tests
  for desktop nav, the mobile menu (including axe on the open menu) and the no-JS fallback.

### Changed

- Wordmark steps down one size below the `md` breakpoint.

## [0.2.0] — 2026-12-01

### Added

- Visual identity A+C (ADR-012): final design tokens, self-hosted Newsreader, Inter Tight
  and IBM Plex Mono (Fontsource), `eyebrow` utility, `Wordmark` component, "ads" monogram
  favicon, display-font preload and `theme-color`.
- Direction board source for reference in `docs/design/a-plus-c/`.
- Dependabot for GitHub Actions (monthly).

### Changed

- Header, footer and placeholder pages restyled to the A+C identity.
- `docs/DESIGN_SYSTEM.md` rewritten as the locked system.
- CI actions updated to v7 (Node 24 runtime), resolving the Node 20 deprecation warning.

### Removed

- Default framework `favicon.ico`.

## [0.1.0] — 2026-12-01

### Added

- Phase 1 foundation: Astro 7 + TypeScript (strict) + Tailwind CSS v4, Cloudflare
  Workers adapter (static output, build-time image optimization), MDX and sitemap.
- Route skeleton: `/`, `/about`, `/consulting`, `/work`, `/studio`, `/education`,
  `/contact`, `404`, and a generated `robots.txt`.
- `BaseLayout` with SEO metadata (title, description, canonical, Open Graph, robots).
- Site-wide `noindex` and `Disallow: /` until launch (`site.indexable`).
- Provisional design tokens in `src/styles/tokens.css`.
- Tooling: ESLint, Prettier, `astro check`, Vitest, Playwright + axe accessibility tests,
  GitHub Actions CI, `check:placeholders` launch gate (also requires `public/resume.pdf`).
- Résumé link (`/resume.pdf`) in the site footer, served with `X-Robots-Tag: noindex`.
- Documentation: README, CLAUDE.md, and `docs/` (product requirements, architecture,
  design system, content model, roadmap, decisions ADR-001–011).
- Content policies: no employer named on the site (ADR-010); repo names only owned brands
  and projects (ADR-011).
