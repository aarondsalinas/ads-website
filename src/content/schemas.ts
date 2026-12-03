/**
 * Content schemas (see docs/CONTENT_MODEL.md). Kept separate from
 * `src/content.config.ts` so they can be unit-tested without Astro.
 *
 * Integrity rule: facts not yet supplied carry the TODO marker (see CLAUDE.md).
 * `npm run check:placeholders` blocks launch while any remain.
 */
import { z } from 'astro/zod';

/** Matches Astro's `image()` helper from the collection schema context. */
type ImageHelper = () => z.ZodType;

export const disciplines = [
  'technology-data',
  'strategy-programs',
  'culture-experience',
  'studio',
  'education',
] as const;

export const disciplineLabels: Record<(typeof disciplines)[number], string> = {
  'technology-data': 'Technology & Data',
  'strategy-programs': 'Strategy & Programs',
  'culture-experience': 'Culture & Experience',
  studio: 'Studio',
  education: 'Education',
};

export const outcomeSchema = z.object({
  label: z.string().min(1),
  /** Leave unset or mark with the TODO marker until confirmed. Never estimate. */
  value: z.string().optional(),
  kind: z.enum(['quantitative', 'qualitative']),
  /** Where the figure comes from (report, ticketing, press). */
  source: z.string().optional(),
});

export const caseStudySchema = (image: ImageHelper) =>
  z.object({
    title: z.string().min(1),
    /** Index card and meta description. */
    summary: z.string().min(1).max(220),
    organization: z.string().min(1),
    role: z.array(z.string().min(1)).min(1),
    disciplines: z.array(z.enum(disciplines)).min(1),
    years: z.string().min(1),
    /** Official project site; preferred source of truth for project details. */
    website: z.url().optional(),
    status: z.enum(['draft', 'published']),
    featured: z.boolean().default(false),
    order: z.number().int().default(100),
    /** Optional until real photography exists; a labeled frame renders instead. */
    hero: z.object({ image: image(), alt: z.string().min(1) }).optional(),
    objectives: z.array(z.string().min(1)).optional(),
    partners: z.array(z.object({ name: z.string().min(1), url: z.url().optional() })).optional(),
    deliverables: z.array(z.string().min(1)).optional(),
    outcomes: z.array(outcomeSchema).optional(),
    methods: z.array(z.string().min(1)).optional(),
    gallery: z
      .array(z.object({ image: image(), alt: z.string().min(1), credit: z.string().optional() }))
      .optional(),
    media: z
      .array(
        z.object({
          kind: z.enum(['audio', 'video', 'link']),
          url: z.url(),
          title: z.string().min(1),
        }),
      )
      .optional(),
    seo: z.object({ title: z.string().optional(), description: z.string().optional() }).optional(),
  });

export const practiceSchema = z.object({
  id: z.string().min(1),
  order: z.number().int(),
  title: z.string().min(1),
  summary: z.string().min(1),
  capabilities: z.array(z.string().min(1)).min(1),
});

export const credentialSchema = z.object({
  id: z.string().min(1),
  kind: z.enum(['role', 'board', 'award', 'education', 'teaching', 'performance']),
  title: z.string().min(1),
  /** Only Aaron's own brands, or organizations he has approved for the site (ADR-010/011). */
  organization: z.string().optional(),
  /** Describes the field without naming an employer, e.g. "Enterprise data platforms". */
  context: z.string().optional(),
  /** Omit rather than guess when dates aren't confirmed. */
  period: z.string().min(1).optional(),
  order: z.number().int(),
});

export const testimonialSchema = z.object({
  id: z.string().min(1),
  quote: z.string().min(1),
  name: z.string().min(1),
  title: z.string().min(1),
  organization: z.string().min(1),
  /** Must be true; quotes are published only with explicit permission. */
  permission: z.literal(true),
});

/** Press & Media (docs/PRESS.md). Outlets are approved site content (ADR-014). */
export const pressDisciplines = [
  'music-performance',
  'education',
  'arts-culture',
  'technology-engineering',
  'nonprofit-leadership',
  'event-production',
  'community-impact',
] as const;

export const pressDisciplineLabels: Record<(typeof pressDisciplines)[number], string> = {
  'music-performance': 'Music & Performance',
  education: 'Education',
  'arts-culture': 'Arts & Culture',
  'technology-engineering': 'Technology & Engineering',
  'nonprofit-leadership': 'Nonprofit Leadership',
  'event-production': 'Event Production',
  'community-impact': 'Community Impact',
};

export const coverageTypes = [
  'press',
  'interview',
  'broadcast',
  'project',
  'institutional',
  'publication-award',
] as const;

export const coverageTypeLabels: Record<(typeof coverageTypes)[number], string> = {
  press: 'Press coverage',
  interview: 'Interview',
  broadcast: 'Television & radio',
  project: 'Project coverage',
  institutional: 'Institutional recognition',
  'publication-award': 'Publications & awards',
};

/**
 * How the piece relates to Aaron: `feature` is about him, `quoted` quotes him,
 * `named` names him in passing, `project` covers one of his projects without
 * naming him, `listing` is an event or organization listing.
 */
export const pressAssociations = ['feature', 'quoted', 'named', 'project', 'listing'] as const;

/** One record per outlet; its logo is shared by every article from it. */
export const publicationSchema = (image: ImageHelper) =>
  z.object({
    id: z.string().min(1),
    name: z.string().min(1),
    /** Local asset (src/assets/press). Omit to render the name as text. */
    logo: image().optional(),
    /** Where the logo file came from, for the record (docs/PRESS.md). */
    logoSource: z.url().optional(),
    /** False for blogs and institutions: the carousel is for independent journalism. */
    carousel: z.boolean().default(true),
  });

export const pressSchema = z.object({
  id: z.string().min(1),
  /** `id` of an entry in publications.yaml. */
  publication: z.string().min(1),
  title: z.string().min(1),
  url: z.url(),
  /** Fallback copy hosted elsewhere when the original is unavailable. */
  archive: z.object({ url: z.url(), host: z.string().min(1) }).optional(),
  /** Set only when confirmed (YAML parses `2025-05-07` as a date). */
  date: z.coerce.date().optional(),
  /** Factual, in our own words; never copied article text. */
  description: z.string().min(1).max(200),
  disciplines: z.array(z.enum(pressDisciplines)).min(1),
  type: z.enum(coverageTypes),
  association: z.enum(pressAssociations),
  /** Owned project the piece covers, e.g. "Volcán". */
  project: z.string().min(1).optional(),
  featured: z.boolean().default(false),
  /** Lower comes first among equals. */
  priority: z.number().int().default(100),
  /** Only `verified` records render publicly. */
  verification: z.enum(['verified', 'pending', 'inaccessible']),
  /** How it was verified: the live page, an archived copy, or Aaron's confirmation. */
  verifiedBy: z.enum(['page', 'archive', 'aaron']).optional(),
});

const linkSchema = z.object({ label: z.string().min(1), href: z.string().min(1) });

/** Short-form page copy; the Markdown body holds long-form text. */
export const pageSchema = z.object({
  /** `<title>` text; the home page omits it to use the site name alone. */
  title: z.string().min(1).optional(),
  description: z.string().min(1).max(200),
  eyebrow: z.string().min(1).optional(),
  heading: z.string().min(1),
  lede: z.string().min(1).optional(),
  pathways: z
    .array(z.object({ title: z.string().min(1), summary: z.string().min(1), link: linkSchema }))
    .optional(),
  cta: z
    .object({ heading: z.string().min(1), body: z.string().min(1).optional(), link: linkSchema })
    .optional(),
});

export type CaseStudyData = z.infer<ReturnType<typeof caseStudySchema>>;
export type Practice = z.infer<typeof practiceSchema>;
export type Credential = z.infer<typeof credentialSchema>;
export type Press = z.infer<typeof pressSchema>;
export type Publication = z.infer<ReturnType<typeof publicationSchema>>;
export type PageData = z.infer<typeof pageSchema>;
