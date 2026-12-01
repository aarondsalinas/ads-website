# Design System

_Status: **provisional**. No palette, typography or identity is final until the Phase 2
review. Tokens in `src/styles/tokens.css` are placeholders._

## 1. Principles

These aim for editorial, intentional and restrained design:

- Typography and whitespace carry the hierarchy. Decoration doesn't.
- Use real documentary photography. Never stock.
- Use few containers. Prefer rules, grids and alignment over cards and rounded boxes.
- Use one accent color, sparingly.
- Motion is limited to state feedback and the occasional reveal, and always respects
  `prefers-reduced-motion`.
- Design mobile-first, with layouts that scale up rather than squeeze down.

**Avoid:**

- Gradients
- Glassmorphism
- Icon grids
- Oversized marketing claims
- SaaS landing-page tropes
- Generic "AI website" aesthetics

## 2. Directions under review

|              | **A: Editorial Monograph**                                                         | **B: Studio Systems**                                 | **C: Border Modern**                                      |
| ------------ | ---------------------------------------------------------------------------------- | ----------------------------------------------------- | --------------------------------------------------------- |
| Feel         | Cultural institution or museum catalogue                                           | Architecture or engineering practice                  | Contemporary Texas/Mexican visual culture, with restraint |
| Display type | High-contrast serif (e.g. Fraunces, Newsreader)                                    | Neo-grotesk (e.g. Instrument Sans, Geist)             | Characterful face from a Latin American type foundry      |
| Text type    | Restrained grotesk (e.g. Inter Tight)                                              | Same grotesk; monospace for metadata                  | Neutral sans                                              |
| Palette      | Warm paper, ink, one earthen accent (oxide or terracotta)                          | Bone, graphite, one signal color (cobalt or marigold) | Adobe, agave, night-indigo, paper                         |
| Layout       | Asymmetric 12-column grid, numbered sections, footnote captions, full-bleed photos | Visible hairlines, index lists, tabular credentials   | Color-field sections, subtle print grain                  |
| Strength     | Credible and cultural                                                              | Strongest consulting and technical signal             | Most distinctive and authentic                            |
| Risk         | Quiet if the photography is weak                                                   | Cold; under-sells the art                             | Can read as an "event brand"                              |

**Current lean (2026-12-01):** **A as the base, with C's accent restraint and B's metadata
system**, meaning monospace eyebrows, section indices and tabular credentials.

**Phase 2 deliverable:** a direction board showing A, B and C each applied to the home hero,
a case study page and the mobile navigation. Once a direction is chosen, the palette, type
pairing and wordmark are locked, this document is updated, and an ADR is added.

## 3. Tokens (provisional)

All tokens live in `src/styles/tokens.css` as Tailwind v4 `@theme` variables.

| Group  | Tokens                                                                                           |
| ------ | ------------------------------------------------------------------------------------------------ |
| Color  | `paper`, `paper-deep`, `ink`, `ink-muted`, `rule`, `accent`                                      |
| Font   | `display`, `sans`, `mono` (system stacks until fonts are chosen)                                 |
| Type   | `sm`, `base`, `lg`, `xl`, `2xl`, `display`. Fluid `clamp()` from 360px to 1440px                 |
| Layout | `--container-page` (90rem), `--container-prose` (40rem), `--spacing-gutter`, `--spacing-section` |
| Motion | `--ease-standard`, `--duration-base` (180ms)                                                     |

Contrast: `ink` and `ink-muted` on `paper` both exceed 4.5:1. `accent` on `paper` must stay at
4.5:1 or above for text use. Re-verify this whenever values change.

## 4. Fonts

Fonts will be self-hosted with Fontsource or local `woff2` files, subset to Latin plus
Latin Extended (for Spanish diacritics). Use `font-display: swap` and preload only the display
face. There are no runtime calls to Google Fonts, for privacy and performance. Licenses are
recorded here once fonts are chosen.

## 5. Components

Layering: **primitives → layout → sections → page**. Components take typed props, use tokens
only, and carry no copy. Copy comes from content collections.

| Layer      | Components                                                                                          | Status       |
| ---------- | --------------------------------------------------------------------------------------------------- | ------------ |
| Layout     | `SkipLink`, `SiteHeader` (skeleton), `SiteFooter` (skeleton)                                        | Phase 1      |
| Primitives | `Container`, `Grid`, `Stack`, `Section`, `Heading`, `Eyebrow`, `Prose`, `Rule`, `Button`, `Picture` | Phase 3      |
| Sections   | `Hero`, `PracticeList`, `FeaturedWork`, `CredentialStrip`, `DivisionPanel`, `CTA`, `Timeline`       | Phases 3–4   |
| Case study | `CaseMeta`, `OutcomeList`, `Gallery`, `PullQuote`, `MediaEmbed`                                     | Phase 5      |
| Forms      | `ContactForm`                                                                                       | Phase 6      |
| Temporary  | `PagePlaceholder`: delete as real pages land                                                        | Phase 1 only |

## 6. Accessibility baseline (WCAG 2.2 AA)

- One `h1` per page, logical heading order, and labelled landmarks (Primary and Footer navs).
- A skip link to `#main`, visible `:focus-visible` outlines and no keyboard traps.
- Target sizes of at least 24×24px (2.5.8) and focus never obscured by sticky headers (2.4.11).
- Text contrast of at least 4.5:1, and at least 3:1 for UI components and large text.
- Reduced motion is respected globally.
- axe runs on every route in CI, on desktop and mobile viewports.
