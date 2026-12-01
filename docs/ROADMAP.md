# Roadmap

_Last updated: 2026-12-01. Current phase: **4 (Pages), next.**_

| Phase                   | Deliverable                                                                                                   | Gate                                         | Status            |
| ----------------------- | ------------------------------------------------------------------------------------------------------------- | -------------------------------------------- | ----------------- |
| **0. Planning**         | Requirements, stack evaluation, IA, brand directions, roadmap                                                 | Aaron's approval                             | ✅ Done           |
| **1. Foundation**       | Astro scaffold, tooling, CI, docs, provisional tokens, `BaseLayout`/SEO, route skeleton                       | Clean build, green checks                    | ✅ Done (`0.1.0`) |
| **2. Design direction** | Direction board (A, B, C × home hero, case study, mobile nav), then lock palette, type and wordmark           | **Aaron's design approval**                  | ✅ Done (`0.2.0`) |
| **3. Core system**      | Primitives, final header and footer, responsive disclosure nav, page layouts, content collections and schemas | Accessibility and responsive review          | ✅ Done (`0.3.0`) |
| **4. Pages**            | Home, About, Consulting, Studio, Education, Contact with real copy                                            | Content review                               | Next              |
| **5. Work**             | Case study template, Buena Vida Fest, REACH, `/work` index                                                    | Facts review                                 |                   |
| **6. Contact**          | Turnstile + `/api/contact` + Email Routing, preview-tested                                                    | Approval before any Cloudflare configuration |                   |
| **7. Launch prep**      | OG images, JSON-LD, security headers, Web Analytics, Lighthouse and axe audits, legacy-link redirects         | **Approval to deploy and change DNS**        |                   |
| **8. Launch**           | Production deploy, `site.indexable = true`, `v1.0.0`                                                          |                                              |                   |

## Critical path

The critical path is **content, not code**. Phase 2 and content gathering (see
PRODUCT_REQUIREMENTS §8) can run in parallel with Phases 1 and 3.

**Soft-launch option (`0.9`):** if the case studies lag behind, ship Home, About, Consulting,
Contact and a short Buena Vida Fest overview to replace the old link-in-bio page sooner. Then add Studio,
Education, REACH and the full case study.

## Launch blockers

- [ ] `public/resume.pdf` added (`check:placeholders` verifies this)
- [ ] `npm run check:placeholders` passes (no `TODO:` in content or config)
- [ ] Photography with usage rights
- [ ] Inquiry inbox chosen and verified in Cloudflare Email Routing
- [ ] Domain, DNS and Cloudflare account ownership confirmed
- [ ] 301 redirects from legacy link-page paths (`/anythingfoursalinas/*`) to the new routes
- [ ] Final Lighthouse (≥ 95) and axe (0 violations) audits

## Later (post-1.0)

- `/insights` (writing), `/press` (press kit and EPK), `/resources`
- Spanish (`/es`)
- Studio audio portfolio on R2; session intake and file delivery
- Education platform as a separate app: auth, courses, video, Stripe subscriptions
- Booking (Cal.com) and CRM webhook
