/**
 * Pure helpers for content entries (no Astro imports, so they're unit-testable).
 */

interface Ordered {
  data: { order: number };
}

interface WithStatus {
  data: { status: 'draft' | 'published' };
}

/** Sort by `data.order` ascending without mutating the input. */
export function byOrder<T extends Ordered>(entries: readonly T[]): T[] {
  return [...entries].sort((a, b) => a.data.order - b.data.order);
}

/**
 * Drafts are visible in development and excluded from production builds.
 * Pass `import.meta.env.PROD` as `isProduction`.
 */
export function isVisible(entry: WithStatus, isProduction: boolean): boolean {
  return !isProduction || entry.data.status === 'published';
}
