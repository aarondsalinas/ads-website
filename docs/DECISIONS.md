# Architecture Decision Records

Lightweight ADRs. Each one records the context, the decision and the consequences. Superseded
decisions stay in the log and are marked as such.

---

## ADR-001: Astro + TypeScript + static-first

**Date:** 2026-12-01 · **Status:** Accepted

**Context:** The site is content-heavy, SEO-critical and maintained by one technical author.
Future needs include a few server endpoints, and eventually applications.

**Decision:** Use Astro 7 with strict TypeScript, Markdown/MDX content collections and
`output: 'static'`. Routes opt in to on-demand rendering individually.

**Consequences:** Ships near-zero JavaScript and has strong Lighthouse headroom. Content is
typed and validated at build time. Server features are added per route without changing
framework. Rich interactivity requires islands, which means adding a UI framework when it's
needed.

## ADR-002: Cloudflare Workers static assets instead of Cloudflare Pages

**Date:** 2026-12-01 · **Status:** Accepted

**Context:** The initial proposal named Cloudflare Pages. Cloudflare now points new projects
to Workers with static assets, and `@astrojs/cloudflare` targets Workers.

**Decision:** Deploy to Workers static assets through `@astrojs/cloudflare`, configured in
`wrangler.jsonc`.

**Consequences:** Same CDN, free tier and Git-connected builds. It's a single platform for
static assets and future endpoints and bindings (Email, R2, D1, Turnstile, rate limiting).
Lock-in is limited to the contact endpoint's bindings.

## ADR-003: Tailwind CSS v4 with CSS-first design tokens

**Date:** 2026-12-01 · **Status:** Accepted

**Context:** The brief calls for centralized tokens and a distinctive editorial design, and
warns against generic template aesthetics.

**Decision:** Use Tailwind v4 via the Vite plugin. All tokens are `@theme` variables in
`src/styles/tokens.css`. Components use token-based utilities only, behind a small set of
hand-designed primitives.

**Consequences:** One source of truth that can later become a shared package for the
Education app. The risk of utility-driven sameness is managed by design review and the
primitives layer.

## ADR-004: Education platform is a separate application

**Date:** 2026-12-01 · **Status:** Accepted (confirmed by Aaron)

**Context:** The education roadmap includes accounts, progress tracking, subscriptions, video
and interactive diagrams. Those make up an application, not marketing pages.

**Decision:** This site hosts `/education` as a teaser and waitlist only. The platform will be
built separately, for example at `learn.aarondanielsalinas.com` or under its own brand, and
will share design tokens.

**Consequences:** The marketing site stays simple, static and fast. The Education app can pick
its own stack (auth, database, video) without affecting this site.

## ADR-005: Contact form via Worker endpoint, Turnstile and Email Routing

**Date:** 2026-12-01 · **Status:** Proposed (implementation in Phase 6, pending approval of
the Cloudflare configuration)

**Decision:** `/api/contact` runs on demand. It verifies Turnstile, validates with Zod and
sends through the Email Routing `send_email` binding. Resend's free tier is the fallback.
There's no database.

**Consequences:** $0, no form SaaS and full ownership. The form works without JavaScript. A
CRM can be added later as another sink from the same endpoint.

## ADR-006: No CMS for the MVP

**Date:** 2026-12-01 · **Status:** Accepted

**Decision:** Content stays as Markdown/MDX/YAML in git. A git-based CMS (Keystatic or Decap)
will be added only if a non-developer editor needs access.

**Consequences:** No database, cost or vendor. Every content change is reviewed and
versioned.

## ADR-007: English launch, i18n-ready routing

**Date:** 2026-12-01 · **Status:** Accepted (confirmed by Aaron)

**Decision:** Astro i18n is configured with `defaultLocale: 'en'` and an unprefixed default.
Spanish will be added as `es` under `/es/…`.

**Consequences:** Adding Spanish later won't move any English URLs. The cost now is minimal.

## ADR-008: No indexing until launch approval

**Date:** 2026-12-01 · **Status:** Accepted

**Decision:** While `site.indexable` is `false`, every page gets `noindex, nofollow` and
robots says `Disallow: /`. Flipping it is part of the launch approval.

**Consequences:** Preview and staging deployments can't leak scaffold pages into search
results.

## ADR-009: Content integrity gate

**Date:** 2026-12-01 · **Status:** Accepted

**Decision:** Missing facts are written as `TODO:`. `npm run check:placeholders` fails while
any `TODO:` remains in `src/content` or `src/config`, and it's a launch blocker.

**Consequences:** It's impossible to accidentally ship placeholder or invented claims. It's
added to the CI launch job in Phase 7.

## ADR-010: No employer named on the site; résumé PDF for technical credentials

**Date:** 2026-12-01 · **Status:** Accepted (Aaron's decision)

**Context:** Aaron is employed full time while building a public consulting practice. Naming
the employer on a commercial site raises policy questions and could imply endorsement.

**Decision:** No current or past employer is named in site copy, metadata or JSON-LD.
Technical experience is described by the work, such as data engineering, architecture and
cloud. Detailed credentials are available in a résumé PDF served at `/resume.pdf` and linked
from the footer (and from About and Consulting in Phase 4). The PDF gets an
`X-Robots-Tag: noindex` header so it stays out of search results.

**Consequences:** Aaron controls exactly what the résumé discloses and when it's updated.
`check:placeholders` fails until `public/resume.pdf` exists.

## ADR-011: Repository naming policy

**Date:** 2026-12-01 · **Status:** Accepted (Aaron's decision)

**Decision:** Code, docs, commit messages and ADRs name only Aaron's own brands and projects.
External organizations and people, such as employers, clients, institutions and previously
used services, are left out unless Aaron approves them as published website content. Tools in
the technical stack can be named.

**Consequences:** The repo can be public without disclosing affiliations that the website
itself doesn't. Git history was consolidated into a single clean initial commit before the
first push.

## ADR-012: Visual identity, direction A+C

**Date:** 2026-12-01 · **Status:** Accepted (Aaron's decision after the Phase 2 board)

**Context:** Phase 2 compared three directions (A Editorial Monograph, B Studio Systems,
C Border Modern) and an A+C synthesis. Each was shown across an identity sheet, the home
page, a case study and mobile.

**Decision:** A+C:

- Newsreader (display), Inter Tight (text) and IBM Plex Mono (metadata).
- A paper and ink base, adobe and agave section fields, and a single oxide accent.
- A typographic wordmark and an "ads" monogram.
- Fonts are self-hosted through Fontsource (OFL-1.1).

**Consequences:** The tokens in `src/styles/tokens.css` are now final. Three type families
need discipline: monospace is for metadata only. Photography quality matters a great deal,
so photos are a launch dependency.

## ADR-013: Official project sites are the source of truth

**Date:** 2026-12-01 · **Status:** Accepted (Aaron's decision)

**Context:** Projects such as Buena Vida Fest have their own official websites. Duplicating
their details here would drift out of date and blur whose voice is speaking.

**Decision:** Case studies on this site summarize Aaron's role and link to the official site
(the `website` field). Project facts come from the official site. Partners and sponsors
are named only after Aaron reviews them one by one; none are listed by default.

**Consequences:** Case studies stay short and accurate. A full case study (outcomes,
partners, approach) is added only once Aaron provides it.

## ADR-014: Press coverage as site content; copy sourced from published articles

**Date:** 2026-12-03 · **Status:** Accepted (Aaron's decision)

**Context:** The previous link-in-bio site had little text (its bio and project tabs are
images) but linked to a set of press articles. Aaron approved listing that coverage and
drafting site copy from it.

**Decision:** A `press` collection lists articles with outlet, headline, date and link. The
outlets are approved site content (ADR-011). Draft copy in `src/content/pages/` uses only
career facts from these articles and from Aaron, and each page file opens with a comment
naming the source of every fact. Personal and family details, and names of people other
than Aaron, stay out unless he approves them. Articles that blocked automated reading are
listed only after Aaron confirms their headline and date.

**Consequences:** The MVP pages have real, checkable copy. Aaron reviews the source notes
before launch. Band facts (Volcán) are stated as band facts, not as Aaron's.

## ADR-015: Press & Media system

**Date:** 2026-12-03 · **Status:** Accepted (Aaron's brief)

**Context:** Aaron wants his third-party coverage shown as an "As featured in" logo
carousel on Home and on a filterable `/press` page. The coverage mixes editorial journalism
with event listings, institutional pages, press releases and band coverage. Some of it
can't be verified automatically.

**Decision:**

- Two data collections: `publications` (one logo per outlet) and `press` (one record per
  article), with a verification state on each record.
- Only verified records render anywhere.
- The carousel is CSS only and takes one article per outlet. It's limited to independent
  editorial coverage that names Aaron.
- The `/press` filters are a small progressive-enhancement script.
- Logos are official files stored locally, with a text fallback.
- Coverage that names Aaron is attached to the Person JSON-LD as `subjectOf`.

Details are in `docs/PRESS.md`.

**Consequences:**

- New coverage is a YAML edit.
- Listings and band coverage are labeled for what they are.
- Unverified research stays in the repo without being published.
- `/press` adds the site's second client script.
- Logo trademarks are used only to identify the outlet, linking to its own article.
