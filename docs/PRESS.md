# Press & Media

_Status: implemented in v0.5.0 (ADR-015). Last research pass: 2026-12-03._

The press system powers the homepage **As featured in** carousel, the `/press` page, the
featured coverage on About, and the `subjectOf` entries in the Person JSON-LD. Adding
coverage only means editing data. Presentation components never change for a new article.

## 1. Architecture

| Layer           | File                                                  | Role                                                                                                    |
| --------------- | ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| Schema          | `src/content/schemas.ts`                              | `publicationSchema`, `pressSchema`, and the discipline, coverage-type and association enums with labels |
| Publications    | `src/content/data/publications.yaml`                  | One record per outlet: name, local logo, logo source, carousel eligibility                              |
| Articles        | `src/content/data/press.yaml`                         | One record per article, including unverified research records                                           |
| Logos           | `src/assets/press/`                                   | One official file per outlet, optimized by `astro:assets`                                               |
| Pure logic      | `src/lib/press.ts`                                    | `isPublic`, `byDateDesc`, `carouselSelection`, `logoBox` (unit-tested)                                  |
| Data access     | `src/lib/press-data.ts`                               | `getPublicPress()` joins articles to publications and drops anything unverified                         |
| Structured data | `src/lib/structured-data.ts`                          | `personJsonLd()` with `subjectOf` (only coverage that names Aaron)                                      |
| Components      | `src/components/press/`                               | `PublicationLogo`, `PressCarousel`, `PressEntry`                                                        |
| Page            | `src/pages/press.astro`, `src/content/pages/press.md` | Featured, Interviews, filterable Archive, Institutional, Publications & awards                          |

Key behaviors:

- **Public rendering.** Only records with `verification: verified` reach any page or the
  JSON-LD. `pending` and `inaccessible` records stay in the data file as research.
- **Carousel.** It shows one logo per publication, so an outlet never appears twice in a
  sequence. An article is eligible when all of these hold:
  - It's verified.
  - Its type is `press`, `interview` or `broadcast`.
  - Its association is `feature`, `quoted` or `named`.
  - Its publication has `carousel: true`. Blogs and institutions are set to `false`.

  When an outlet has several eligible articles, the most substantial one wins: feature,
  then quoted, then named, with `featured` adding weight and newer dates breaking ties. The
  logos are then ordered by that article's `priority`.

- **Carousel motion.** The marquee is CSS only:
  - The list renders twice. The second copy is `inert` and `aria-hidden`.
  - It pauses on hover or keyboard focus.
  - Under `prefers-reduced-motion` it becomes a static, wrapping row.
  - Logos show in monochrome and take their brand colors on hover or focus.
  - Every link opens in a new tab and has an accessible label ("Publication: Title (opens in
    a new tab)").
- **Logo sizing.** `logoBox()` gives every logo the same area, with the height kept between 18
  and 56 px. That gives wide and compact logos a similar visual weight. Each `<img>` gets an
  explicit width and height, so there's no layout shift.
- **`/press` filters.** You can filter by publication, year, discipline and coverage type, and
  sort newest or oldest first. Undated records always come last. This is the site's only
  client script besides the menu.
  - It's progressive enhancement: without JavaScript the full archive renders and the filter
    form stays hidden.
  - A live region announces how many items are showing.
- **SEO.** `/press` is in the sitemap and the primary navigation, and it has its own
  metadata. Home and `/press` both emit Person JSON-LD with `subjectOf`.
- **Content.** No article text is reproduced. Descriptions are short, factual and written in
  our own words.

## 2. Adding an article

1. If the outlet is new, add it to `publications.yaml` (see §3).
2. Append a record to `press.yaml`:

   ```yaml
   - id: outlet-yyyy-short-slug # unique, kebab-case
     publication: outlet-id # must exist in publications.yaml
     title: Exact headline as published
     url: https://… # the original article
     archive: { url: https://…, host: example.com } # optional fallback copy
     date: 2025-05-07 # only when confirmed; omit otherwise
     description: One factual sentence in our own words (200 characters max).
     disciplines: [music-performance, education] # see §4
     type: press # see §4
     association: named # see §4
     project: Volcán # optional: the project the piece covers
     featured: false
     priority: 100 # lower comes first among equals
     verification: verified # verified | pending | inaccessible
     verifiedBy: page # page | archive | aaron
   ```

3. Run `npm run validate`. The build fails on a schema error or on an unknown
   `publication`.

Record a piece as `verified` only after you've read the page itself, or an archived copy,
or Aaron has confirmed the headline, date and his association. Search snippets alone don't
count.

## 3. Adding a publication logo

1. Get the logo from an authoritative source: the outlet's own site header or footer, or its
   press, brand or media-kit page. Don't use stock-logo sites. Never redraw, trace or
   generate a logo.
2. Use an SVG if one exists. Otherwise use a transparent PNG at least 400 px wide (smaller
   only when that's all the outlet serves). Don't use a JPG or anything with an opaque
   background, and avoid all-white versions, which disappear on the paper background.
3. Check that any SVG contains no `<script>`, no `on*=` attributes, no `<foreignObject>` and
   no external `href`.
4. Save it as `src/assets/press/<publication-id>.<ext>`, one file per outlet, and don't
   hotlink.
5. Add `logo: ../../assets/press/<file>` and `logoSource: <url>` to the publication in
   `publications.yaml`.
6. Check any brand guidelines the outlet publishes. Note restrictions in this file.

Without a `logo`, the outlet's name is set in the display serif as a clean text fallback.

## 4. Classification rules

**Coverage type (`type`)**

| Value               | Label                     | Use for                                                                                |
| ------------------- | ------------------------- | -------------------------------------------------------------------------------------- |
| `press`             | Press coverage            | Independent editorial articles that name Aaron                                         |
| `interview`         | Interview                 | Q&As and profiles built on an interview with Aaron                                     |
| `broadcast`         | Television & radio        | TV or radio stories that name Aaron (including their web versions)                     |
| `project`           | Project coverage          | Coverage or listings of Aaron's projects (Volcán, Buena Vida Fest) that don't name him |
| `institutional`     | Institutional recognition | Pages and listings published by institutions (universities, theaters, nonprofits)      |
| `publication-award` | Publications & awards     | Award and competition announcements, including republished press releases              |

**Association (`association`)**

| Value     | Meaning                                                  |
| --------- | -------------------------------------------------------- |
| `feature` | The piece is substantially about Aaron                   |
| `quoted`  | The piece quotes or interviews him                       |
| `named`   | The piece names him in passing (credit, roster, caption) |
| `project` | The piece covers his project without naming him          |
| `listing` | An event or organization listing, not editorial coverage |

Rules:

- Never present a listing, organization page or press release as an interview or as an
  editorial endorsement.
- Band coverage is the band's. Describe it as Volcán's, not as Aaron's.
- **Disciplines:** `music-performance`, `education`, `arts-culture`, `technology-engineering`,
  `nonprofit-leadership`, `event-production` and `community-impact`. Tag only what the
  piece actually covers.
- **Featured** is reserved for substantial pieces about Aaron. They appear first on `/press`
  and on About.

## 5. Research records

### Verified and public (26 articles, 20 publications)

| Publication                       | Article                                                       | Date       | Type                  | Association |
| --------------------------------- | ------------------------------------------------------------- | ---------- | --------------------- | ----------- |
| Voyage San Antonio                | Conversations with Aaron Salinas ★                            | 2025-05-07 | Interview             | feature     |
| San Antonio Report                | With rising stars like Grupo Frontera, norteño… ★             | 2023-03-05 | Press                 | feature     |
| LNF Weekly                        | Preserving the native music of San Antonio and South Texas ★  | 2022-05-17 | Press                 | feature     |
| Texas Monthly                     | Texas’s Best Young Accordionists Carry on a Conjunto Legacy ★ | May 2021¹  | Press                 | named       |
| KSAT 12                           | Day of the Dead altar offers healing…                         | 2020-10-31 | Television & radio    | quoted      |
| San Antonio Report                | Local Talleres Fight to Preserve Culture Amid Shutdown        | 2020-04-24 | Press                 | quoted      |
| San Antonio Report                | Volcán celebrates 10 years of cumbia…                         | 2024-09-24 | Press                 | named       |
| ArtScene SA                       | The Guadalupe Cultural Arts Center's Academy…                 | 2025-01-09 | Press                 | named       |
| ArtScene SA                       | … Hosts 43rd Annual Tejano Conjunto Festival…                 | undated²   | Press                 | named       |
| Houston Press                     | The 10 Best Concerts in Houston This Weekend…                 | 2014-06-06 | Press                 | listing     |
| Pharr From Heaven (blog)          | Three New Champions                                           | 2014-05-02 | Press                 | feature     |
| Accordion USA                     | Texas Folklife Announces 2014 Big Squeeze Contest Winners     | 2014-05-01 | Publications & awards | named       |
| Accordion USA                     | Texas Folklife Presents the 2015 Big Squeeze… Finals          | 2015-04-01 | Publications & awards | named       |
| Los Fresnos News                  | … Announces the 2015 Big Squeeze… Finalists                   | 2015-04-17 | Publications & awards | named       |
| Do512 Family                      | The Big Squeeze at the Bullock                                | undated²   | Publications & awards | listing     |
| UTSA Institute of Texan Cultures  | Strings of Tradition: Exploring Conjunto's Fiddle             | 2026-08-24 | Institutional         | named       |
| UTSA Arts                         | Strings of Tradition (event listing)                          | undated²   | Institutional         | listing     |
| CTX Live Theatre                  | Midsummer Sueño (production credit)                           | undated²   | Institutional         | listing     |
| Social and Health Research Center | Buena Vida Fest (official site)                               | undated    | Institutional         | named       |
| Texas Public Radio                | San Antonio Band Volcán Gives A Voice To Latin Culture        | 2017-07-20 | Project               | project     |
| Texas Public Radio                | Buena Vida Fest community calendar listing                    | undated    | Project               | listing     |
| San Antonio Report                | Mission Pachanga: A Musical Homage to World Heritage          | 2016-08-13 | Project               | project     |
| CultureMap San Antonio            | 8 San Antonio bands… taking their talents to SXSW             | 2025-03-05 | Project               | project     |
| Community Impact                  | San Antonio musicians excited to be part of return of SXSW    | 2022-03-09 | Project               | project     |
| San Antonio Current               | SA’s Volcán Releases Its Sizzling Debut EP This Weekend       | 2016-09-29 | Project               | project     |
| Focus on San Antonio              | Things to Do In and Around San Antonio (Nov. 5–15)            | undated    | Project               | listing     |

★ Featured. ¹ The original is blocked. It's verified through the archived copy, and its
date is known only to the month, so it's left unset. ² The page has no publication date; the
event dates are in the YAML comments.

**Current carousel (6):** Voyage San Antonio, San Antonio Report, LNF Weekly, Texas Monthly,
KSAT 12, ArtScene SA.

### Not public

| Record                                                                    | Status       | What's needed                                                                                        |
| ------------------------------------------------------------------------- | ------------ | ---------------------------------------------------------------------------------------------------- |
| Express-News: "Free new San Antonio festival combines…" (Buena Vida Fest) | inaccessible | Blocked to fetching and search. Aaron to confirm the headline, date and how he's named.              |
| Express-News: "San Pedro Playhouse brings back Shakespeare in the Park"   | inaccessible | Same. Probably Midsummer Sueño (2024); unconfirmed.                                                  |
| Express-News: "Volcán’s ‘eruption of sound’…"                             | inaccessible | Same. Unknown whether Aaron is named.                                                                |
| Texas Sounds Like: "Reviving the Rhythm…"                                 | pending      | Only on a staging domain, with no year; Aaron appears only in a photo caption. Needs the public URL. |
| Bullock Museum: "Big Squeeze Finals Slated for Saturday" (2014)           | inaccessible | 403. Seen only in a search snippet listing Aaron as a finalist.                                      |

### Excluded

- **CultureMap Austin**, the 2014 Big Squeeze listing: it doesn't name Aaron, and the Big
  Squeeze isn't his project.
- **Ruled out** because they don't name Aaron:
  - KENS 5's Conjunto Heritage Taller feature (2024)
  - TPR pieces from 2015 and 2016
  - Tejano Nation (2015)
  - KSAT's Floresville Big Squeeze piece (2026)
- **No matching coverage** for "Aaron Daniel Salinas" or for "Aaron Salinas" with Forbes,
  Fort Worth Star-Telegram, Baylor, St. Mary's, KENS 5, WOAI, FOX 29, Univision, Telemundo,
  La Prensa Texas or Texas Folklife. "Accordion Eulogies" turned up only an unrelated memoir.

## 6. Missing logo assets

These outlets use the text fallback:

| Publication                                                                             | Reason                                                                                            |
| --------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| Texas Monthly                                                                           | Site returns 403                                                                                  |
| San Antonio Express-News                                                                | Site serves a bot challenge. A Wikimedia SVG exists but wasn't checked against the live masthead. |
| San Antonio Current                                                                     | The only logo is a small JPG with an opaque background                                            |
| CTX Live Theatre                                                                        | The brand is styled text; there's no logo file                                                    |
| Focus on San Antonio                                                                    | No logo found                                                                                     |
| Pharr From Heaven, Texas Sounds Like, Social and Health Research Center, Bullock Museum | Not sought (not shown in the carousel)                                                            |

Quality notes:

- The Voyage San Antonio logo is mid-grey, the only non-white version the site serves.
- The LNF Weekly (303 px) and ArtScene SA (337 px) logos are small but adequate at display
  size.
- The Community Impact PNG has wide transparent padding, so it renders small.

None of the outlets publishes brand or usage guidelines that we found. The logos are used
only to identify the outlet that covered Aaron, linking to its article.

## 7. Outstanding research

- [ ] Aaron confirms or supplies the three Express-News articles: headline, date and
      association.
- [ ] The original Texas Monthly date and URL, when reachable. Optionally Aaron confirms
      May 2021.
- [ ] The public URL for the Texas Sounds Like article.
- [ ] The Bullock Museum 2014 press release (try the PDF at
      thestoryoftexas.com/upload/files/press/20140423-big-squeeze-contest-in-austin.pdf).
- [ ] Logos for Texas Monthly, Express-News and San Antonio Current from their press or
      brand pages (or supplied by Aaron).
- [ ] Repeat the search periodically (KENS 5, WOAI, FOX 29, Univision, Telemundo and La
      Prensa Texas turned up nothing in December 2026).
