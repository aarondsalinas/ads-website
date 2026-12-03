/**
 * Global site configuration. Single source of truth for identity, navigation
 * and SEO defaults. Page copy lives in content collections, not here.
 */

export interface NavItem {
  label: string;
  href: string;
}

export interface SiteConfig {
  name: string;
  url: string;
  locale: string;
  description: string;
  /**
   * Search-engine indexing switch. Keep `false` until launch is approved so
   * preview deployments are never indexed. Controls robots.txt and the
   * `robots` meta tag.
   */
  indexable: boolean;
  nav: NavItem[];
  cta: NavItem;
  /** Résumé PDF: the only place technical credentials and employers appear (ADR-010). */
  resume: NavItem;
  footerNav: NavItem[];
  social: NavItem[];
  /** Public inquiry address, shown on /contact until the Phase 6 form exists. Unset hides it. */
  email?: string;
}

export const site: SiteConfig = {
  name: 'Aaron Daniel Salinas',
  url: 'https://aarondanielsalinas.com',
  locale: 'en-US',
  // TODO: confirm once Aaron picks the positioning statement (see src/content/pages/home.md).
  description:
    'Aaron Daniel Salinas helps organizations plan and build initiatives where technology, programs and culture meet.',
  indexable: false,
  nav: [
    { label: 'Consulting', href: '/consulting' },
    { label: 'Work', href: '/work' },
    { label: 'Studio', href: '/studio' },
    { label: 'Education', href: '/education' },
    { label: 'Press', href: '/press' },
    { label: 'About', href: '/about' },
  ],
  cta: { label: 'Start a conversation', href: '/contact' },
  // The PDF itself lives at public/resume.pdf and is supplied by Aaron.
  resume: { label: 'Résumé', href: '/resume.pdf' },
  footerNav: [{ label: 'Contact', href: '/contact' }],
  // Verified from the current site.
  social: [
    { label: 'Instagram', href: 'https://instagram.com/anythingfoursalinas' },
    { label: 'YouTube', href: 'https://www.youtube.com/@Anythingfoursalinas' },
    { label: 'Facebook', href: 'https://www.facebook.com/anythingfoursalinas/' },
  ],
  // TODO: Aaron to supply the public inquiry email address.
  email: undefined,
};
