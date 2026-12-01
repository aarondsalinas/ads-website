import { site } from '@/config/site';

export interface SeoInput {
  title?: string;
  description?: string;
  /** Path of the current page, e.g. `/about`. */
  pathname: string;
  image?: string;
  noindex?: boolean;
}

export interface SeoMeta {
  title: string;
  description: string;
  canonical: string;
  image: string | undefined;
  robots: string;
}

/** Builds the page `<title>`: "Page — Site", or just the site name on the homepage. */
export function formatTitle(title: string | undefined, siteName = site.name): string {
  const trimmed = title?.trim();
  if (!trimmed || trimmed === siteName) return siteName;
  return `${trimmed} — ${siteName}`;
}

/** Absolute canonical URL with no trailing slash (matches `trailingSlash: 'never'`). */
export function canonicalUrl(pathname: string, base = site.url): string {
  const path = pathname === '/' ? '' : pathname.replace(/\/+$/, '').replace(/\.html$/, '');
  return new URL(path || '/', base).toString().replace(/\/$/, '');
}

export function buildSeo(input: SeoInput, indexable = site.indexable): SeoMeta {
  return {
    title: formatTitle(input.title),
    description: input.description ?? site.description,
    canonical: canonicalUrl(input.pathname),
    image: input.image ? new URL(input.image, site.url).toString() : undefined,
    robots: indexable && !input.noindex ? 'index, follow' : 'noindex, nofollow',
  };
}
