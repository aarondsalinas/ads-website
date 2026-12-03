/**
 * Pure helpers for the press system (docs/PRESS.md). No Astro imports, so
 * they're unit-tested in tests/unit/press.test.ts.
 */
import type { Press } from '@/content/schemas';

type PressRecord = Pick<
  Press,
  'publication' | 'date' | 'type' | 'association' | 'featured' | 'priority' | 'verification'
>;

/** Only verified records ever render publicly. */
export function isPublic(item: Pick<Press, 'verification'>): boolean {
  return item.verification === 'verified';
}

/** Reverse chronological; undated records last; then `priority`. */
export function byDateDesc<T extends Pick<Press, 'date' | 'priority'>>(items: readonly T[]): T[] {
  return [...items].sort((a, b) => {
    const da = a.date?.getTime() ?? -Infinity;
    const db = b.date?.getTime() ?? -Infinity;
    if (da !== db) return db - da;
    return a.priority - b.priority;
  });
}

const associationWeight: Record<Press['association'], number> = {
  feature: 4,
  quoted: 3,
  named: 2,
  project: 1,
  listing: 0,
};

/** Coverage types eligible for the homepage carousel: independent journalism. */
const carouselTypes = new Set<Press['type']>(['press', 'interview', 'broadcast']);

/** How substantial a piece is, for choosing one article per publication. */
export function substance(item: PressRecord): number {
  return associationWeight[item.association] * 10 + (item.featured ? 5 : 0);
}

/**
 * One record per publication for the "As featured in" carousel: verified,
 * independent coverage that names Aaron, choosing each outlet's most
 * substantial article. Ordered by the chosen article's `priority`.
 */
export function carouselSelection<T extends PressRecord & { carousel?: boolean }>(
  items: readonly T[],
): T[] {
  const best = new Map<string, T>();
  for (const item of items) {
    if (!isPublic(item) || !carouselTypes.has(item.type) || item.carousel === false) continue;
    if (associationWeight[item.association] < associationWeight.named) continue;
    const current = best.get(item.publication);
    const better =
      !current ||
      substance(item) > substance(current) ||
      (substance(item) === substance(current) &&
        (item.date?.getTime() ?? 0) > (current.date?.getTime() ?? 0));
    if (better) best.set(item.publication, item);
  }
  return [...best.values()].sort((a, b) => a.priority - b.priority);
}

/**
 * Rendered logo size giving logos of different proportions a similar visual
 * weight: constant area, height clamped so tall marks don't tower and very
 * wide wordmarks stay legible.
 */
export function logoBox(
  width: number,
  height: number,
  area = 4200,
  minHeight = 18,
  maxHeight = 56,
): { width: number; height: number } {
  const aspect = width / height;
  const h = Math.min(maxHeight, Math.max(minHeight, Math.sqrt(area / aspect)));
  return { width: Math.round(h * aspect), height: Math.round(h) };
}
