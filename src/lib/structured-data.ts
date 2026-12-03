/**
 * Schema.org JSON-LD builders. Employers are never named (ADR-010), so the
 * Person carries no `worksFor`.
 */
import { site } from '@/config/site';

export interface CoverageRef {
  title: string;
  url: string;
  date?: Date | undefined;
  publisher: string;
}

/** The site owner as a Person, with verified coverage attached via `subjectOf`. */
export function personJsonLd(coverage: readonly CoverageRef[] = []) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${site.url}/#person`,
    name: site.name,
    url: site.url,
    sameAs: site.social.map((s) => s.href),
    ...(coverage.length > 0 && {
      subjectOf: coverage.map((c) => ({
        '@type': 'CreativeWork',
        headline: c.title,
        url: c.url,
        ...(c.date && { datePublished: c.date.toISOString().slice(0, 10) }),
        publisher: { '@type': 'Organization', name: c.publisher },
      })),
    }),
  };
}

/** Serializes JSON-LD for a `<script type="application/ld+json">`, safe against `</script>`. */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
