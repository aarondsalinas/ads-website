# Content Model

_Status: implemented in Phase 3. Schemas are in `src/content/schemas.ts` (unit-tested in
`tests/unit/content.test.ts`) and registered in `src/content.config.ts`._

Content lives in `src/content/`, is validated with Zod at build time, and is rendered by
components. Pages contain no long-form copy. `src/content/schemas.ts` is the source of truth
for field definitions; this document explains intent.

## Collections

| Collection     | Format | Path                                 | Purpose                                                 | Status                  |
| -------------- | ------ | ------------------------------------ | ------------------------------------------------------- | ----------------------- |
| `caseStudies`  | MDX    | `src/content/case-studies/*.mdx`     | Work portfolio (`/work/[slug]`)                         | Registered (1 draft)    |
| `practices`    | YAML   | `src/content/data/practices.yaml`    | The three practices and their capabilities              | Registered              |
| `credentials`  | YAML   | `src/content/data/credentials.yaml`  | Roles, board seat, award, education                     | Registered (with TODOs) |
| `testimonials` | YAML   | `src/content/data/testimonials.yaml` | Real, attributed quotes only                            | Schema only (see below) |
| `pages`        | MD     | `src/content/pages/*.md`             | Long-form copy for About, Consulting, Studio, Education | Phase 4                 |

`testimonials` and `pages` are registered when their first real entries exist. An empty
collection only produces build warnings. Site-wide identity, navigation and SEO defaults live
in `src/config/site.ts` and aren't a collection.

## Case studies

Case studies are reusable across technology, business, arts, culture and community work.

- **Frontmatter: structured facts.**
  - Required: `title`, `summary` (220 characters at most; used on index cards and as the
    meta description), `organization`, `role[]`, `disciplines[]`, `years` and `status`
    (`draft` or `published`).
  - Ordering: `featured` and `order`.
  - Optional: `hero` (image plus alt text; a labeled frame renders until real photography
    exists), `objectives[]`, `partners[]`, `deliverables[]` and `outcomes[]` (each
    `{ label, value?, kind, source? }`).
  - Also optional: `methods[]` (methodologies and technologies), `gallery[]`, `media[]` and
    `seo`.
- **MDX body: the narrative.** Use `##` sections in this order, leaving out any that don't
  apply: Context → Opportunity → Objectives → Role → Approach → Implementation → Partnerships
  → Outcomes (prose) → Lessons. MDX lets a section embed components such as `PullQuote` or
  `MediaEmbed`.
- `disciplines` is one of `technology-data`, `strategy-programs`, `culture-experience`,
  `studio` or `education`. The labels are in `disciplineLabels`.

**Rendering rules (Phase 5 template):**

- Drafts are visible in development and excluded from production (`isVisible` in
  `src/lib/content.ts`).
- Lists sort by `order` (`byOrder`).
- Photo credits are shown wherever the photographer is known.

## Data collections

- **practices:** `id`, `order`, `title`, `summary` and `capabilities[]`.
- **credentials:** `id`, `kind` (role, board, award, education, teaching or performance),
  `title`, `organization?`, `context?`, `period` and `order`.
  - `organization` is only for Aaron's own brands or organizations he has approved for the
    site.
  - Otherwise use `context` to describe the field, e.g. "Enterprise data platforms"
    (ADR-010/011).
- **testimonials:** `id`, `quote`, `name`, `title` and `organization`, plus `permission`,
  which must be `true`. The schema rejects anything else.

## Integrity rules

1. **Nothing is invented.** Any fact not supplied by Aaron is written as `TODO: <what's needed>`.
2. `npm run check:placeholders` scans `src/content` and `src/config` and fails on any `TODO:`.
   It also fails if `public/resume.pdf` is missing. It must pass before launch.
3. Quantitative outcomes should carry a `source`.
4. Testimonials require attribution and explicit permission.
5. Name only Aaron's own brands and projects unless he approves an outside name as site
   content (ADR-011).

## Content inventory

| Entry              | Status             | Blocking inputs                                                            |
| ------------------ | ------------------ | -------------------------------------------------------------------------- |
| `buena-vida-fest`  | Draft skeleton     | Summary, years, narrative, outcomes and sources, press, photos and credits |
| `reach`            | Not started        | Disclosure limits, client naming, scope, technologies, outcomes            |
| `practices.yaml`   | Drafted            | Aaron's confirmation of the capability wording                             |
| `credentials.yaml` | Drafted with TODOs | Years for the festival role, board seat and degree; exact award wording    |
| `testimonials`     | None               | Real quotes with permission                                                |
