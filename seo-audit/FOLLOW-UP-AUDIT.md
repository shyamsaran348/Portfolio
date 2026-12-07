# Follow-up SEO and GEO audit

Audit date: 7 December 2026, after commit `f8438e3`.
Site: https://portfolio-lilac-gamma-63.vercel.app (live, Vercel). The first audit could only check the local build; this one checks the live site.

## Verdict

**SEO health: 81/100 (was 51). GEO readiness: 74/100 (was 46).**

The site is now readable by every crawler, and it says in machine-readable form who you are and what you published. What's left is mostly polish and off-site work:
- a branded domain;
- caching headers;
- richer case-study pages;
- a headshot and project visuals;
- registering with Google and Bing.

Scores use the same checklist and weights as the first audit. They are this audit's judgement, not measured rankings.

| Category | Weight | Before | Now |
| --- | --- | --- | --- |
| Technical SEO | 22% | 45 | 85 |
| Content quality | 23% | 70 | 78 |
| On-page SEO | 20% | 65 | 88 |
| Schema | 10% | 10 | 85 |
| Performance (estimated) | 10% | 60 | 70 |
| AI search readiness | 10% | 25 | 80 |
| Images | 5% | 40 | 65 |
| **Total** | | **51** | **81** |

| GEO criterion | Weight | Before | Now |
| --- | --- | --- | --- |
| Citability | 25% | 55 | 75 |
| Structural readability | 20% | 70 | 80 |
| Multi-modal | 15% | 30 | 40 |
| Authority and brand | 20% | 60 | 75 |
| Technical accessibility | 20% | 10 | 90 |
| **Total** | | **46** | **74** |

## Verified on the live site

| Check | Result |
| --- | --- |
| Raw HTML text | 1,303 words on the homepage (was 0); 129–202 on each case study. |
| AI crawlers | GPTBot, OAI-SearchBot, PerplexityBot, ClaudeBot and Googlebot all receive the full page (78 KB HTML, 14 KB compressed). None is blocked. |
| robots.txt | 200, plain text, allows all, points to the sitemap. |
| sitemap.xml | 200, XML, lists the homepage and 4 case studies. |
| Canonical, og:url, og:image | Present with absolute URLs. Vercel supplied the address at build time. |
| Structured data | Homepage: `ProfilePage`, `Person` (3 `sameAs` links, 2 name variants), 5 `ScholarlyArticle`. Case studies: `Article`, `Person`, `BreadcrumbList`. All parse as valid JSON. |
| Titles and descriptions | Homepage title 51 characters, description 157. Case-study descriptions 118–148. |
| Headings | One `<h1>` per page; no skipped levels. |
| HTTPS | HTTP redirects to HTTPS (308); HSTS with preload is set. |
| Removed files | `/resume.txt` and `/nov.pdf` return 404. |
| External links | All 30 links that open in a new tab have `noopener`. |
| Fonts | Self-hosted; no requests to Google Fonts. |

## Not measured

- **Core Web Vitals:**
  - PageSpeed Insights refused the request (shared daily quota used up).
  - A local throttled Chrome run gave unreliable paint timings: on desktop every file finished loading at 282 ms, but first paint was logged at 4.2 s, a lag from running Chrome without a display.
  - Page weight is reliable: 424 KB on first visit, 9 requests.
- **Indexing:** whether Google has indexed the site needs Search Console.
- **Search and entity grounding check:** what Google and AI answers say for your name. Not run, since it sends your name to a search provider; it waits for your go-ahead.

## Remaining findings

### High

**1. The site lives on a generated subdomain.** `portfolio-lilac-gamma-63.vercel.app` carries no name signal, and it would be lost if the Vercel project were renamed. A domain such as `shyamsaran.dev` (about $12 a year) is the strongest remaining brand signal. After adding it in Vercel, the build picks it up automatically; set `siteUrl` if it doesn't.

**2. Not registered with search engines.** Verify the site in Google Search Console and Bing Webmaster Tools, and submit `/sitemap.xml`. Do this after the custom domain, since verification belongs to a domain.

### Medium

**3. Fonts are 75% of page weight.** About 330 KB of the 424 KB is font files. Newsreader italic alone is 144 KB and is used only for journal names in the Research section. Setting those in Plex italic, or in roman Newsreader, removes that file.

**4. Hashed assets aren't cached.** JS, CSS and font files are served `max-age=0, must-revalidate`, so repeat visits revalidate each one. Their names change on every build, so they can be cached for a year. Fix: a `vercel.json` header rule for `/assets/(.*)` with `Cache-Control: public, max-age=31536000, immutable`.

**5. Case-study pages are thin.** At 129–202 words, they mostly repeat the homepage summary and the paper abstract. To rank or be cited for topic searches, each needs content of its own:
- the problem and who it's for;
- the dataset;
- the method;
- a results table;
- one figure (architecture diagram, SHAP plot, Grad-CAM map or screenshot);
- what you'd do next.

  The AI proctoring page (129 words, no paper) is the thinnest.

**6. No photos or project visuals anywhere.** This keeps the multi-modal GEO score at 40:
- A headshot would also become the `image` in the `Person` schema.
- One figure per case study would support item 5.

### Low

**7. Two URLs per case study.** `/work/x` and `/work/x/` both return 200. The canonical tag points to the trailing-slash version, which limits the harm. `"trailingSlash": true` in `vercel.json` redirects the other form.

**8. A long case-study title.** "ERHIF: Heritage Intelligence Framework: case study by Shyam Saran P" is 67 characters and has two colons. Suggest "ERHIF case study: monument classification | Shyam Saran P".

**9. Conference papers are typed as journals.** The three conference papers use `isPartOf: Periodical` in the schema; `PublicationEvent` or `Book` (proceedings) is more accurate. Case-study `Article` schema also lacks `datePublished` and `image`, which Google recommends.

**10. No custom 404 page.** Unknown URLs get Vercel's plain-text 404. A small branded page linking home keeps visitors on the site.

**11. No security headers beyond HSTS.** `X-Content-Type-Options`, `Referrer-Policy` and a basic `Content-Security-Policy` can go in the same `vercel.json`. They're a trust signal, not a ranking factor.

## Updated fix list

| # | Fix | Effort | Who |
| --- | --- | --- | --- |
| 1 | Buy a custom domain and add it in Vercel | Low | You |
| 2 | Search Console and Bing: verify, submit sitemap | Low | You, after 1 |
| 3 | Drop the Newsreader italic file | Low | Code |
| 4 | `vercel.json`: immutable asset caching, trailing-slash redirect, security headers | Low | Code |
| 5 | Shorten the ERHIF case-study title | Low | Code |
| 6 | Schema: conference papers as proceedings; `datePublished` on case studies | Low | Code |
| 7 | Branded 404 page | Low | Code |
| 8 | Expand each case study (problem, data, method, results table, figure) | High | You supply figures and details; code |
| 9 | Headshot, also used in the schema | Low | You supply photo; code |
| 10 | Same display name and backlinks on GitHub, LinkedIn and ORCID | Low | You |
| 11 | PageSpeed Insights on the live URL once quota resets; target LCP < 2.5 s, CLS < 0.1, INP < 200 ms | Low | Either |
| 12 | Grounding check, 30 days after items 1–2 | Low | Needs your go-ahead |

**Done in code (7 December 2026, not yet deployed):**
- **3:** Newsreader italic removed; journal names use Plex italic. Fonts downloaded on first visit fall from about 330 KB to about 230 KB.
- **4:** `vercel.json` added: one-year immutable caching for `/assets/`, a trailing-slash redirect, and `nosniff`, `Referrer-Policy`, `X-Frame-Options` and `Permissions-Policy` headers. A Content-Security-Policy was left out, because the inline `js`-class script would need a hash kept in sync by hand.
- **5:** Case-study titles are now "<project> case study | Shyam Saran P". The ERHIF page uses "ERHIF case study: monument classification | Shyam Saran P" (57 characters).
- **6:** Conference papers are typed as proceedings (`Book`). Case-study `Article`s now have `datePublished`, `dateModified` and `image`.
- **7:** A branded `404.html` with `noindex` and no JavaScript.

---

# Third audit: after commit `1e0bf2d`

**SEO health: 85/100 (was 81). GEO readiness: 74/100 (unchanged).**

| Category | Weight | 2nd audit | Now | Why it moved |
| --- | --- | --- | --- | --- |
| Technical SEO | 22% | 85 | 92 | Asset caching, trailing-slash redirect, 4 security headers, real 404 |
| Content quality | 23% | 78 | 78 | Case studies still 129–202 words |
| On-page SEO | 20% | 88 | 93 | All titles 52–58 characters |
| Schema | 10% | 85 | 90 | Proceedings typing; dates and image on case studies |
| Performance (estimated) | 10% | 70 | 75 | About 100 KB less font; repeat visits served from cache |
| AI search readiness | 10% | 80 | 80 | |
| Images | 5% | 65 | 65 | Still no photo or figures |

## Verified live

- **Homepage:** 1,303 words in the raw HTML, one `<h1>`, a 51-character title and a 157-character description. It has canonical, Open Graph and Twitter tags, plus 7 schema entities.
- **Case studies:** all 4 have a canonical tag, share tags, 3 schema entities and titles of 52–58 characters.
- **404 page:** unknown URLs return a branded page with a 404 status and `noindex`.
- **Crawl files and headers:** the sitemap lists 5 URLs. HSTS, `nosniff`, `Referrer-Policy`, `X-Frame-Options` and `Permissions-Policy` are all present.
- **Caching:** hashed assets are cached for a year (`immutable`).

## Still not measured

- **Core Web Vitals:** PageSpeed Insights' shared daily quota is still used up. Run it yourself at pagespeed.web.dev, or retry tomorrow.
- **Indexing and the grounding check:** unchanged; see above.

## What's left (all need you)

1. A better address: a free `*.vercel.app` alias or a custom domain.
2. Google Search Console and Bing: verify the site and submit the sitemap.
3. Fuller case studies: dataset, method, a results table and one figure each. This is the biggest remaining content and GEO gain.
4. A headshot.
5. The same display name and backlinks on GitHub, LinkedIn and ORCID.

No code-only fixes remain from this audit.
