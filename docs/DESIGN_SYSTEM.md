# Design System

_Status: **locked — direction A+C** (ADR-012, 2026-12-01). Tokens live in
`src/styles/tokens.css`; mockups in `docs/design/a-plus-c/`._

## 1. Direction

**A+C**:

- **Base:** the editorial structure of _A · Editorial Monograph_.
- **Fields:** the warm earth palette of _C · Border Modern_, used only as section grounds.
- **Metadata:** the monospace system of _B · Studio Systems_.

The aim is credible enough for a board room and rooted enough for the festival and the
studio.

**Principles:**

- Typography and whitespace carry the hierarchy. Hairline rules and alignment do the work
  that cards and boxes would otherwise do.
- Color fields (adobe, agave) mark a change of section. They're never decoration, and at
  most two appear per page.
- One accent (oxide) is used for links, the primary CTA text and section indices.
- Use real documentary photography only. Image frames are labeled placeholders until real
  photos exist.
- Motion is limited to state feedback and respects `prefers-reduced-motion`.

**Avoid:**

- Gradients
- Rounded cards
- Icon grids
- Drop shadows
- Oversized marketing claims
- Monospace for body copy

## 2. Color

| Token       | Hex       | Use                         | Contrast                                       |
| ----------- | --------- | --------------------------- | ---------------------------------------------- |
| `paper`     | `#F4EFE6` | Default ground              | n/a                                            |
| `ink`       | `#1B1A17` | Text, strong rules          | 15.2:1 on paper · 12.9:1 on adobe              |
| `ink-muted` | `#5A554C` | Secondary text, eyebrows    | 6.5:1 on paper · 5.5:1 on adobe                |
| `rule`      | `#D6CDBD` | Hairlines only              | Not for text                                   |
| `accent`    | `#9C3D24` | Oxide: links, indices       | 5.9:1 on paper · 5.0:1 on adobe                |
| `adobe`     | `#E9DCC8` | Section field, photo frames | Ink, muted and oxide text all pass on it       |
| `agave`     | `#3F5A45` | CTA field                   | Paper text 6.6:1. Use only paper text on agave |

All text pairs meet WCAG 2.2 AA (4.5:1). Re-verify contrast whenever a value changes.

## 3. Typography

| Role    | Family                                        | Use                                                               |
| ------- | --------------------------------------------- | ----------------------------------------------------------------- |
| Display | **Newsreader** (variable, with optical sizes) | Headings, wordmark, pull quotes. Italic for single-word emphasis. |
| Text    | **Inter Tight** (variable)                    | Body, navigation, UI                                              |
| Meta    | **IBM Plex Mono** 400/500                     | `eyebrow` utility: section indices, dates, captions, labels       |

**Scale (fluid from 360px to 1440px):**

| Token          | Size    |
| -------------- | ------- |
| `text-meta`    | 12px    |
| `text-sm`      | 14–15px |
| `text-base`    | 16–19px |
| `text-lg`      | 20–28px |
| `text-xl`      | 28–34px |
| `text-2xl`     | 36–56px |
| `text-display` | 44–96px |

Headings use weight 400, `--tracking-display` (−0.02em) and balanced wrapping.

**Fonts:**

- Self-hosted through Fontsource, so there are no requests to third-party font services.
- Subsets download per unicode range. Latin and Latin Extended cover English and Spanish.
- The Latin Newsreader file is preloaded in `BaseLayout`.
- **Licenses:** all three families are SIL Open Font License 1.1.

## 4. Identity

- **Wordmark:** "Aaron Daniel Salinas" set in Newsreader. `Wordmark.astro` renders it as
  live text.
- **Monogram:** an italic lowercase "ads" in paper on an agave square. Used for the favicon
  (`public/favicon.svg`; it uses a Georgia fallback because favicons can't load web fonts).
- **Next:** outlined SVG versions of the wordmark and monogram, plus PNG and Apple touch
  icons, in Phase 7.

## 5. Layout

- Maximum width 90rem (`--container-page`). Fluid gutter of 20–80px (`--spacing-gutter`).
- Prose measure 42.5rem (`--container-prose`).
- Section rhythm 64–112px (`--spacing-section`). A section opens with a 1px ink rule and a
  mono eyebrow such as `01 — Practice`.
- Image ratios: portrait 4:5, feature 21:9 or 16:9, gallery 4:5.

## 6. Components

Components are layered as primitives → layout → sections → page. They take typed props,
use tokens only and carry no copy.

| Layer      | Components                                                                                                          | Status         |
| ---------- | ------------------------------------------------------------------------------------------------------------------- | -------------- |
| Layout     | `SkipLink`, `Wordmark`, `SiteHeader` (disclosure menu), `SiteFooter`                                                | Done (Phase 3) |
| Primitives | `Container`, `Section` (index + label, paper/adobe/agave field), `Eyebrow`, `Heading`, `Prose`, `Button`, `Picture` | Done (Phase 3) |
| Sections   | `PageHeader` (done); `Hero`, `PracticeList`, `FeaturedWork`, `CredentialList`, `DivisionPanel`, `CTA` (agave field) | Phase 4        |
| Case study | `CaseMeta`, `OutcomeList` (adobe field), `Gallery`, `PullQuote`, `MediaEmbed`                                       | Phase 5        |
| Forms      | `ContactForm`                                                                                                       | Phase 6        |
| Temporary  | `PagePlaceholder`: delete it as real pages land                                                                     |                |

**Mobile navigation (built in Phase 3, `SiteHeader.astro`):**

- A disclosure button labeled "Menu" / "Close" with `aria-expanded`.
- The open panel lists the items in Newsreader at about 34px, each with a mono index.
- The panel ends with an agave CTA block and the résumé link.
- It works without JavaScript by falling back to the wrapped navigation.
- Escape closes the menu and returns focus to the button. Choosing a link, or widening the
  viewport past `md`, also closes it. Page scroll is locked while the menu is open.

**No `Grid`, `Stack` or `Rule` primitives.** Tailwind's flex, grid and border utilities
already express these. Wrapping them in components would add API surface without adding
consistency, which is the premature abstraction CLAUDE.md warns against.

## 7. Accessibility baseline (WCAG 2.2 AA)

- One `h1` per page, logical heading order, and labelled landmarks.
- A skip link and a visible `:focus-visible` outline (2px oxide).
- Target sizes of at least 24px (at least 44px for mobile controls). Focus is never hidden
  under sticky elements.
- Contrast as in §2. Reduced motion is respected. axe runs on every route in CI.
