import { describe, expect, it } from 'vitest';
import type { Press } from '@/content/schemas';
import { byDateDesc, carouselSelection, isPublic, logoBox } from '@/lib/press';
import { personJsonLd, serializeJsonLd } from '@/lib/structured-data';

type Rec = Pick<
  Press,
  'publication' | 'date' | 'type' | 'association' | 'featured' | 'priority' | 'verification'
> & { id: string };

const rec = (overrides: Partial<Rec> & { id: string }): Rec => ({
  publication: 'outlet',
  type: 'press',
  association: 'named',
  featured: false,
  priority: 100,
  verification: 'verified',
  ...overrides,
});

describe('isPublic', () => {
  it('admits only verified records', () => {
    expect(isPublic({ verification: 'verified' })).toBe(true);
    expect(isPublic({ verification: 'pending' })).toBe(false);
    expect(isPublic({ verification: 'inaccessible' })).toBe(false);
  });
});

describe('byDateDesc', () => {
  it('sorts newest first, undated last, then by priority', () => {
    const items = [
      rec({ id: 'undated', priority: 1 }),
      rec({ id: 'old', date: new Date('2016-01-01') }),
      rec({ id: 'new', date: new Date('2025-01-01') }),
      rec({ id: 'tie-b', date: new Date('2020-01-01'), priority: 2 }),
      rec({ id: 'tie-a', date: new Date('2020-01-01'), priority: 1 }),
    ];
    expect(byDateDesc(items).map((i) => i.id)).toEqual(['new', 'tie-a', 'tie-b', 'old', 'undated']);
  });
});

describe('carouselSelection', () => {
  it('keeps one record per publication, choosing the most substantial', () => {
    const picked = carouselSelection([
      rec({ id: 'mention', publication: 'a', association: 'named', priority: 1 }),
      rec({ id: 'feature', publication: 'a', association: 'feature', priority: 5 }),
      rec({ id: 'other', publication: 'b', association: 'quoted', priority: 2 }),
    ]);
    expect(picked.map((i) => i.id)).toEqual(['other', 'feature']);
  });

  it('excludes unverified, project-only, listing and institutional records', () => {
    const picked = carouselSelection([
      rec({ id: 'pending', publication: 'a', verification: 'pending' }),
      rec({ id: 'band', publication: 'b', association: 'project', type: 'project' }),
      rec({ id: 'listing', publication: 'c', association: 'listing' }),
      rec({ id: 'inst', publication: 'd', type: 'institutional' }),
      { ...rec({ id: 'blog', publication: 'f', association: 'feature' }), carousel: false },
      rec({ id: 'ok', publication: 'e', type: 'broadcast', association: 'quoted' }),
    ]);
    expect(picked.map((i) => i.id)).toEqual(['ok']);
  });

  it('breaks ties by the most recent date', () => {
    const picked = carouselSelection([
      rec({ id: 'older', date: new Date('2018-01-01') }),
      rec({ id: 'newer', date: new Date('2024-01-01') }),
    ]);
    expect(picked.map((i) => i.id)).toEqual(['newer']);
  });
});

describe('logoBox', () => {
  it('gives wide and square logos a similar area, within height bounds', () => {
    const wide = logoBox(800, 100);
    const square = logoBox(100, 100);
    expect(wide.height).toBeLessThan(square.height);
    expect(square.height).toBeLessThanOrEqual(56);
    expect(logoBox(5000, 100).height).toBe(18);
    expect(wide.width / wide.height).toBeCloseTo(8, 0);
  });
});

describe('personJsonLd', () => {
  it('attaches coverage via subjectOf and omits it when empty', () => {
    expect(personJsonLd()).not.toHaveProperty('subjectOf');
    const ld = personJsonLd([
      { title: 'T', url: 'https://example.com', date: new Date('2025-05-07'), publisher: 'P' },
    ]);
    expect(ld.subjectOf?.[0]).toMatchObject({ headline: 'T', datePublished: '2025-05-07' });
    expect(ld).not.toHaveProperty('worksFor');
  });

  it('escapes < so the JSON cannot close its script tag', () => {
    expect(serializeJsonLd({ a: '</script>' })).not.toContain('</script>');
  });
});
