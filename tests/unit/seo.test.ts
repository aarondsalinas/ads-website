import { describe, expect, it } from 'vitest';
import { buildSeo, canonicalUrl, formatTitle } from '@/lib/seo';

describe('formatTitle', () => {
  it('uses the site name alone when no title is given', () => {
    expect(formatTitle(undefined, 'Site')).toBe('Site');
    expect(formatTitle('  ', 'Site')).toBe('Site');
  });

  it('appends the site name to page titles', () => {
    expect(formatTitle('About', 'Site')).toBe('About — Site');
  });

  it('does not duplicate the site name', () => {
    expect(formatTitle('Site', 'Site')).toBe('Site');
  });
});

describe('canonicalUrl', () => {
  const base = 'https://example.com';

  it('returns the bare origin for the homepage', () => {
    expect(canonicalUrl('/', base)).toBe('https://example.com');
  });

  it('strips trailing slashes and .html extensions', () => {
    expect(canonicalUrl('/about/', base)).toBe('https://example.com/about');
    expect(canonicalUrl('/about.html', base)).toBe('https://example.com/about');
    expect(canonicalUrl('/work/reach', base)).toBe('https://example.com/work/reach');
  });
});

describe('buildSeo', () => {
  it('is noindex when the site is not indexable', () => {
    expect(buildSeo({ pathname: '/' }, false).robots).toBe('noindex, nofollow');
  });

  it('is indexable when enabled, unless the page opts out', () => {
    expect(buildSeo({ pathname: '/' }, true).robots).toBe('index, follow');
    expect(buildSeo({ pathname: '/', noindex: true }, true).robots).toBe('noindex, nofollow');
  });

  it('resolves share images to absolute URLs', () => {
    expect(buildSeo({ pathname: '/', image: '/og/home.png' }, true).image).toMatch(
      /^https:\/\/.+\/og\/home\.png$/,
    );
  });
});
