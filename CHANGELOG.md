# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses
[Semantic Versioning](https://semver.org/). Pre-launch milestones are `0.x`;
the public launch will be `1.0.0`.

## [Unreleased]

### Added

- Dependabot for GitHub Actions (monthly).

### Changed

- CI actions updated to v7 (Node 24 runtime), resolving the Node 20 deprecation warning.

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
