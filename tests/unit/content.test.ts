import { z } from 'astro/zod';
import { describe, expect, it } from 'vitest';
import {
  caseStudySchema,
  credentialSchema,
  pageSchema,
  practiceSchema,
  pressSchema,
  testimonialSchema,
} from '@/content/schemas';
import { byOrder, isVisible } from '@/lib/content';

// Stand-in for Astro's image() helper.
const caseStudy = caseStudySchema(() => z.string());

const validCaseStudy = {
  title: 'Example',
  summary: 'A short summary.',
  organization: 'Example',
  role: ['Director'],
  disciplines: ['culture-experience'],
  years: '2020–2022',
  status: 'draft',
};

describe('caseStudySchema', () => {
  it('accepts a minimal entry and applies defaults', () => {
    const parsed = caseStudy.parse(validCaseStudy);
    expect(parsed.featured).toBe(false);
    expect(parsed.order).toBe(100);
  });

  it('rejects unknown disciplines and empty roles', () => {
    expect(caseStudy.safeParse({ ...validCaseStudy, disciplines: ['marketing'] }).success).toBe(
      false,
    );
    expect(caseStudy.safeParse({ ...validCaseStudy, role: [] }).success).toBe(false);
  });

  it('caps the summary at 220 characters', () => {
    expect(caseStudy.safeParse({ ...validCaseStudy, summary: 'x'.repeat(221) }).success).toBe(
      false,
    );
  });

  it('requires an outcome kind', () => {
    const result = caseStudy.safeParse({ ...validCaseStudy, outcomes: [{ label: 'Attendance' }] });
    expect(result.success).toBe(false);
  });
});

describe('data schemas', () => {
  it('requires at least one capability per practice', () => {
    expect(
      practiceSchema.safeParse({ id: 'p', order: 1, title: 'T', summary: 'S', capabilities: [] })
        .success,
    ).toBe(false);
  });

  it('restricts credential kinds', () => {
    expect(
      credentialSchema.safeParse({ id: 'c', kind: 'hobby', title: 'T', period: '2020', order: 1 })
        .success,
    ).toBe(false);
  });

  it('only accepts testimonials with explicit permission', () => {
    const quote = { id: 't', quote: 'Q', name: 'N', title: 'T', organization: 'O' };
    expect(testimonialSchema.safeParse({ ...quote, permission: false }).success).toBe(false);
    expect(testimonialSchema.safeParse({ ...quote, permission: true }).success).toBe(true);
  });
});

describe('content helpers', () => {
  const entries = [
    { id: 'b', data: { order: 2, status: 'published' as const } },
    { id: 'a', data: { order: 1, status: 'draft' as const } },
  ];

  it('sorts by order without mutating', () => {
    expect(byOrder(entries).map((e) => e.id)).toEqual(['a', 'b']);
    expect(entries[0]?.id).toBe('b');
  });

  it('hides drafts only in production', () => {
    expect(entries.filter((e) => isVisible(e, true)).map((e) => e.id)).toEqual(['b']);
    expect(entries.filter((e) => isVisible(e, false))).toHaveLength(2);
  });
});

describe('pressSchema', () => {
  const valid = {
    id: 'p',
    publication: 'outlet',
    title: 'Headline',
    url: 'https://example.com/a',
    date: '2025-05-07',
    description: 'What the piece covers.',
    disciplines: ['education'],
    type: 'interview',
    association: 'feature',
    verification: 'verified',
  };

  it('coerces the date and applies defaults', () => {
    const parsed = pressSchema.parse(valid);
    expect(parsed.date?.getUTCFullYear()).toBe(2025);
    expect(parsed.featured).toBe(false);
    expect(parsed.priority).toBe(100);
  });

  it('allows an unconfirmed date to be omitted', () => {
    expect(pressSchema.safeParse({ ...valid, date: undefined }).success).toBe(true);
  });

  it('rejects unknown types, disciplines, verification states and URLs', () => {
    expect(pressSchema.safeParse({ ...valid, type: 'blog' }).success).toBe(false);
    expect(pressSchema.safeParse({ ...valid, disciplines: ['sports'] }).success).toBe(false);
    expect(pressSchema.safeParse({ ...valid, verification: 'maybe' }).success).toBe(false);
    expect(pressSchema.safeParse({ ...valid, url: 'not a url' }).success).toBe(false);
  });
});

describe('pageSchema', () => {
  it('requires a heading and a description', () => {
    expect(pageSchema.safeParse({ description: 'D' }).success).toBe(false);
    expect(pageSchema.safeParse({ heading: 'H', description: 'D' }).success).toBe(true);
  });

  it('caps the description at 200 characters', () => {
    expect(pageSchema.safeParse({ heading: 'H', description: 'x'.repeat(201) }).success).toBe(
      false,
    );
  });
});
