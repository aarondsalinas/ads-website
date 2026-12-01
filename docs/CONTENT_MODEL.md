# Content Model

_Status: designed in Phase 0. Schemas are implemented in `src/content.config.ts` in Phase 3._

Content lives in `src/content/`, is validated with Zod at build time, and is rendered by
components. Pages contain no long-form copy.

## Collections

| Collection     | Format | Path                                 | Purpose                                                 |
| -------------- | ------ | ------------------------------------ | ------------------------------------------------------- |
| `caseStudies`  | MDX    | `src/content/case-studies/*.mdx`     | Work portfolio (`/work/[slug]`)                         |
| `pages`        | MD     | `src/content/pages/*.md`             | Long-form copy for About, Consulting, Studio, Education |
| `practices`    | YAML   | `src/content/data/practices.yaml`    | The three consulting practices and their capabilities   |
| `credentials`  | YAML   | `src/content/data/credentials.yaml`  | Roles, boards, awards, education (timeline and lists)   |
| `testimonials` | YAML   | `src/content/data/testimonials.yaml` | **Real, attributed quotes only.** Starts empty.         |

Site-wide identity, navigation and SEO defaults live in `src/config/site.ts` and aren't a
collection.

## Case study schema

Case studies are reusable across technology, business, arts, culture and community work.
Required fields keep the index and SEO consistent. Every other section is optional and is
rendered only when present.

```ts
// Sketch. Final version goes in src/content.config.ts (Phase 3).
const discipline = z.enum([
  'technology-data',
  'strategy-programs',
  'culture-experience',
  'studio',
  'education',
]);

const outcome = z.object({
  label: z.string(), // "Attendance"
  value: z.string().optional(), // "TODO:" until Aaron confirms it. Never estimated.
  kind: z.enum(['quantitative', 'qualitative']),
  source: z.string().optional(), // where the figure comes from (report, press, ticketing)
});

const caseStudy = z.object({
  // Required
  title: z.string(),
  summary: z.string().max(220), // index card and meta description
  organization: z.string(),
  role: z.array(z.string()).min(1), // "Artistic Director", "Curator"
  disciplines: z.array(discipline).min(1),
  years: z.string(), // "2019–present"
  status: z.enum(['draft', 'published']),
  hero: z.object({ image: image(), alt: z.string() }),

  // Ordering / promotion
  featured: z.boolean().default(false),
  order: z.number().default(100),

  // Narrative sections (optional; also writable as MDX body sections)
  context: z.string().optional(), // organizational context
  challenge: z.string().optional(), // problem or opportunity
  objectives: z.array(z.string()).optional(),
  approach: z.string().optional(), // strategy
  implementation: z.string().optional(),
  partners: z.array(z.object({ name: z.string(), url: z.string().url().optional() })).optional(),
  deliverables: z.array(z.string()).optional(),
  outcomes: z.array(outcome).optional(),
  methods: z.array(z.string()).optional(), // methodologies / technologies
  lessons: z.string().optional(),
  gallery: z
    .array(z.object({ image: image(), alt: z.string(), credit: z.string().optional() }))
    .optional(),
  media: z
    .array(
      z.object({
        kind: z.enum(['audio', 'video', 'link']),
        url: z.string().url(),
        title: z.string(),
      }),
    )
    .optional(),

  seo: z.object({ title: z.string().optional(), description: z.string().optional() }).optional(),
});
```

**Rendering rules:**

- `status: 'draft'` entries are built in dev and excluded from production builds.
- Section order follows the narrative: context → challenge → objectives → role → approach →
  implementation → partners → deliverables → outcomes → methods → lessons → gallery.
- Photo credits are required wherever the photographer is known.

## Integrity rules

1. **Nothing is invented.** Any fact not supplied by Aaron is written as `TODO: <what's needed>`.
2. `npm run check:placeholders` scans `src/content` and `src/config` and fails on any `TODO:`.
   It also fails if `public/resume.pdf` is missing.
   It must pass before launch.
3. Quantitative outcomes should carry a `source`.
4. Testimonials require attribution (name, title, organization) and permission to publish.

## Initial content inventory

| Entry               | Status        | Blocking inputs                                                                                           |
| ------------------- | ------------- | --------------------------------------------------------------------------------------------------------- |
| `buena-vida-fest`   | Not started   | Years, role detail, attendance, partners and sponsors, outcomes, press, photos and credits                |
| `reach`             | Not started   | Disclosure limits, client naming, scope, technologies, outcomes                                           |
| `practices.yaml`    | Draft in docs | Aaron's approval of the three-practice grouping                                                           |
| `credentials.yaml`  | Not started   | Dates for roles, board service and teaching (roles are described without naming an employer; see ADR-010) |
| `testimonials.yaml` | Empty         | Real quotes with permission                                                                               |
