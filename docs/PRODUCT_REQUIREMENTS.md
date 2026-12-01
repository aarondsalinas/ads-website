# Product Requirements

_Status: approved baseline (Phase 0, 2026-12-01). Update as decisions are made._

## 1. Purpose

This site, aarondanielsalinas.com, replaces a hosted link-in-bio page with an owned, scalable
platform. It's the hub for Aaron Daniel Salinas's professional identity and three business
divisions:

- **Consulting**, the primary commercial offer.
- **Studio**: session musicianship, recording and production.
- **Education**: accordion and bajo sexto instruction, which will later become a separate
  application.

It's a long-term digital ecosystem, not a one-off personal site.

## 2. Positioning

Positioning: **Strategy. Technology. Culture. Creativity. Education.** The multidisciplinary
background is presented as one competitive advantage: a strategic partner who can conceive
_and_ execute complex initiatives. He isn't positioned as a freelancer selling unrelated
services, nor as only a musician, engineer or event producer.

**Practice architecture (recommended):** nine practice areas are grouped into three practices.

| Practice                 | Scope                                                                                                    |
| ------------------------ | -------------------------------------------------------------------------------------------------------- |
| **Technology & Data**    | Data architecture, digital transformation, AI and automation                                             |
| **Strategy & Programs**  | Organizational strategy, program development, strategic partnerships                                     |
| **Culture & Experience** | Festival and event development, creative direction, cultural and experiential strategy, digital strategy |

## 3. Goals and audiences

| Priority  | Goal                           | Audience                                                                                                                                                        |
| --------- | ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Primary   | Qualified consulting inquiries | Executive directors and program officers at nonprofits, healthcare organizations, education and cultural institutions; leaders of small and mid-size businesses |
| Secondary | Studio session inquiries       | Artists, producers, labels                                                                                                                                      |
| Secondary | Education interest (waitlist)  | Prospective accordion and bajo sexto students                                                                                                                   |
| Support   | Credibility and press          | Press, partners, sponsors, boards                                                                                                                               |

## 4. MVP scope (v1.0.0)

**In scope:**

- Homepage
- About
- Consulting
- Work index
- Reusable case study template
- Buena Vida Fest case study (flagship)
- REACH case study
- Studio
- Education (teaser and waitlist)
- Contact with a spam-protected inquiry form
- Responsive navigation
- SEO infrastructure: metadata, sitemap, robots, JSON-LD, OG images
- Production deployment configuration

**Out of scope:**

- Client portals
- The learning platform
- Accounts and authentication
- Payments and subscriptions
- File delivery
- CMS
- Blog / `/insights`
- Spanish content

The architecture keeps room for all of these (see ARCHITECTURE §6).

### Homepage content hierarchy

1. Introduction and positioning statement
2. The three practices
3. Selected work and accomplishments
4. Featured Buena Vida Fest case study
5. Experience and credentials
6. Studio and Education pathways
7. Calls to action
8. Contact and professional links

## 5. Success criteria

- Lighthouse scores of 95 or higher in Performance, Accessibility, Best Practices and SEO, on
  mobile and desktop.
- WCAG 2.2 AA, with zero axe violations in CI on every route.
- Content updates take only a Markdown edit and a push. No code change is needed.
- The contact form delivers to Aaron's inbox, blocks bots and works without JavaScript.
- All public routes appear in the sitemap and get indexed after launch.
- Hosting runs at about $0/month until revenue justifies more.

## 6. Content integrity

No fabricated metrics, financials, testimonials, clients, accomplishments or outcomes. Missing
facts are written as `TODO:` in content and block launch (`npm run check:placeholders`).

## 7. Decisions confirmed (2026-12-01)

| Topic       | Decision                                                                                                                |
| ----------- | ----------------------------------------------------------------------------------------------------------------------- |
| Education   | A separate application later. On this site it's a teaser and waitlist (ADR-004).                                        |
| Language    | English at launch, with routing ready for `/es` (ADR-007).                                                              |
| Design lean | Direction A (Editorial Monograph) with C accents. All three get mocked up in Phase 2.                                   |
| Employer    | **Decided.** No employer is named on the site. Technical credentials come from a résumé PDF at `/resume.pdf` (ADR-010). |

## 8. Open inputs needed from Aaron

### Business and legal

- [ ] Business entity or legal name (footer, JSON-LD, future Stripe account)
- [ ] Target geography: San Antonio, Texas, or remote/national
- [ ] Engagement models (advisory, project, workshop, speaking) and whether pricing is shown
- [ ] REACH: what can be disclosed, client naming and confidentiality

### Content

- [ ] `resume.pdf`, the current résumé, saved to `public/resume.pdf`
- [ ] Buena Vida Fest: years, attendance, partner and sponsor counts, budget scale (optional),
      exact role, outcomes, press, photo credits and usage rights
- [ ] Photography: professional portraits for consulting and performance, plus event photos
      with rights
- [ ] Studio audio samples
- [ ] Testimonials: real and attributable, with permission
- [ ] Current link-in-bio links to preserve, social profiles, EPK or press kit

### Brand

- [ ] Any existing logo, wordmark or colors?
- [ ] Lead name: "Aaron Daniel Salinas" or something shorter
- [ ] Education brand: under Aaron's name or its own name

### Technical

- [ ] Who controls the Cloudflare account, the domain registrar and DNS?
- [ ] Inbox for inquiries
- [ ] GitHub repo visibility (public or private) and remote location
