# Architecture

_Status: Phase 1 baseline (2026-12-01)._

## 1. Overview

This is a static-first marketing and portfolio site. Content lives in git as Markdown, MDX
and YAML in Astro content collections. At build time it compiles to static HTML, CSS and
images, which are served from Cloudflare's edge as Workers static assets. Server code is added
only where a feature truly needs it. The first such case is the contact form endpoint in
Phase 6.

```
Markdown/MDX/YAML ──► Astro build (TS, Zod schemas, Tailwind, Sharp) ──► dist/client (static)
                                                                      └─► Worker (only for on-demand routes)
                                                    Cloudflare edge ◄─┘
```

## 2. Stack

| Concern   | Choice                                                                                   | Notes                                                                                        |
| --------- | ---------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| Framework | **Astro 7**                                                                              | Ships zero JavaScript by default; content collections; each route can be static or on-demand |
| Language  | **TypeScript 6** (strict, `noUncheckedIndexedAccess`)                                    | TypeScript 7 isn't supported by `@astrojs/check` yet                                         |
| Styling   | **Tailwind CSS v4** via `@tailwindcss/vite`                                              | Tokens in CSS `@theme` (`src/styles/tokens.css`)                                             |
| Content   | Astro content collections, Markdown and MDX                                              | MDX only where components are embedded (case studies)                                        |
| Hosting   | **Cloudflare Workers static assets** via `@astrojs/cloudflare`                           | See ADR-002                                                                                  |
| Images    | `astro:assets` + Sharp at build time (`imageService: 'compile'`)                         | No Cloudflare Images binding or cost                                                         |
| Fonts     | Fontsource packages (Newsreader, Inter Tight, IBM Plex Mono)                             | Self-hosted, OFL-1.1; no third-party font requests (ADR-012)                                 |
| SEO       | `BaseLayout` + `src/lib/seo.ts`, `@astrojs/sitemap`, generated `robots.txt`              | JSON-LD in Phase 7                                                                           |
| Quality   | ESLint 10 (flat config, typescript-eslint, eslint-plugin-astro), Prettier, `astro check` |                                                                                              |
| Tests     | Vitest (pure library code), Playwright + `@axe-core/playwright` (routes, accessibility)  |                                                                                              |
| CI        | GitHub Actions (`.github/workflows/ci.yml`)                                              | Validate, then e2e                                                                           |
| Runtime   | Node ≥ 24 (`.nvmrc`: 26)                                                                 |                                                                                              |

**Dependency policy:** add a dependency only when it removes real complexity. No UI framework
until an interactive island needs one. Dependencies were installed with
`npm install --before=<date>` so only versions at least two weeks old are used. `allowScripts`
in `package.json` lists the packages trusted to run install scripts (esbuild, workerd).

## 3. Rendering and routing

- `output: 'static'`. Every route is prerendered. An on-demand route declares
  `export const prerender = false`, and the adapter then builds a Worker for it.
- `build.format: 'file'` and `trailingSlash: 'never'` give canonical URLs like `/about`.
  Cloudflare's asset `html_handling` serves `about.html` at `/about`.
- `404.astro` → `404.html`. `wrangler.jsonc` sets `assets.not_found_handling: "404-page"`.
- i18n: `defaultLocale: 'en'` with an unprefixed default locale. Spanish adds `es` under `/es/…`
  and no English URL changes.
- `robots.txt` is generated from `site.indexable`. Until launch, every page carries
  `noindex, nofollow` and robots says `Disallow: /`, so preview deployments are never indexed.

## 4. Source layout

```
src/
├─ components/
│  ├─ primitives/   Container, Section, Eyebrow, Heading, Prose, Button, Picture
│  ├─ layout/       SiteHeader (disclosure menu), SiteFooter, SkipLink, Wordmark
│  ├─ sections/     PageHeader; Hero, PracticeList, FeaturedWork, CredentialList, DivisionPanel, CTA (Phase 4)
│  ├─ case-study/   CaseMeta, OutcomeList, Gallery, PullQuote, MediaEmbed                            (Phase 5)
│  └─ forms/        ContactForm                                                                     (Phase 6)
├─ config/site.ts   identity, navigation, social links, SEO defaults, indexable flag
├─ content/         collections (see CONTENT_MODEL.md)
├─ content.config.ts  collection registration (schemas in content/schemas.ts)
├─ layouts/         BaseLayout (head/SEO/landmarks), PageLayout; CaseStudyLayout in Phase 5
├─ lib/             pure, unit-tested helpers (seo.ts, content.ts; schema-org.ts and validation.ts later)
├─ pages/           routes; api/contact.ts in Phase 6
└─ styles/          tokens.css, global.css (fonts.css once fonts are chosen)
```

## 5. Contact pipeline (Phase 6, planned)

1. The `<form method="post" action="/api/contact">` works without JavaScript. JavaScript
   enhances it with inline validation and a success state.
2. `src/pages/api/contact.ts` (`prerender = false`) verifies the **Cloudflare Turnstile** token
   and validates the fields with Zod. It also has a honeypot field and basic rate limiting
   using the Workers rate limiting binding.
3. Delivery uses the **Cloudflare Email Routing `send_email` binding** to a verified inbox, at
   $0. The fallback is the Resend free tier if branded transactional mail or auto-replies are
   needed.
4. Secrets go in `.dev.vars` locally and in Wrangler secrets in production. Nothing is
   configured without approval.

## 6. Future integrations (informing, not implemented)

| Need                       | Likely approach                                             | Notes                                                             |
| -------------------------- | ----------------------------------------------------------- | ----------------------------------------------------------------- |
| Education platform         | **Separate app** (e.g. `learn.` subdomain or its own brand) | ADR-004. Shares design tokens, possibly as a package later.       |
| Auth + relational data     | Supabase _or_ Cloudflare D1 + an auth library               | Decide when Education starts. Supabase if Postgres/RLS is valued. |
| Payments and subscriptions | Stripe (Checkout + Customer Portal)                         | Hosted pages, so the site never handles card data                 |
| Media storage              | Cloudflare R2                                               | Audio portfolio, client deliverables, large images                |
| Video                      | Cloudflare Stream, Mux or Bunny Stream                      | For courses; not self-hosted                                      |
| Email                      | Email Routing → Resend/Postmark as volume grows             |                                                                   |
| Analytics                  | Cloudflare Web Analytics (cookieless, free)                 | Phase 7; no cookie banner needed                                  |
| Booking                    | Cal.com (embed or link)                                     | Avoid building scheduling                                         |
| CRM                        | Webhook from `/api/contact`                                 | Same endpoint, a new sink                                         |
| Content editing by others  | Git-based CMS (Keystatic or Decap)                          | No database. Only if a non-developer editor is needed.            |

**Portability:** the content is plain Markdown and YAML, the output is static HTML, and the
only Cloudflare-specific code will be the contact endpoint's bindings. Moving to another
static host (Netlify, Vercel, S3/CloudFront) means swapping the adapter and rewriting one
endpoint.

## 7. Security

- No secrets in git. `.env*` and `.dev.vars*` are gitignored and `.env.example` documents the
  names.
- Static output gives a minimal attack surface. The single endpoint validates every input and
  verifies Turnstile.
- Security headers (CSP, HSTS, Referrer-Policy, Permissions-Policy) will go in `public/_headers`
  in Phase 7, once third-party origins (Turnstile) are known.
- Dependencies are pinned through `package-lock.json`, and install scripts run only for
  allow-listed packages.

## 8. Known limitations and risks

- **Workers static assets vs. Pages:** Pages remains supported, but Cloudflare steers new
  projects to Workers. Preview URLs and Git integration exist on both (ADR-002).
- **Astro 7 CLI daemon behavior:** `astro preview` and `astro dev` keep a lock file. A stray
  background server makes new ones exit immediately. Playwright passes `--ignore-lock`. Use
  `npx astro preview stop` to clean up.
- **GitHub Actions versions** are pinned to major `v7` (Node 24 runtime). Dependabot
  (`.github/dependabot.yml`) opens monthly PRs when newer versions are released.
- **Media weight:** large media in git would bloat the repo and slow builds. Use R2 (from
  Phase 7) and a CI size check.
