# SEO and AI-search (GEO) audit: Shyam Saran P portfolio

Audit date: 7 December 2026
Method: claude-seo 2.7.1 audit and GEO frameworks, applied by hand to the current local build (React + Vite single-page site). See "Coverage and limitations" before acting on scores.

## Verdict

**SEO health: 51/100. GEO readiness: 46/100.**

The content is strong for a student portfolio: five peer-reviewed papers with DOIs, a government production project, and measured model results. Search engines and AI assistants can barely see any of it. The site sends an empty HTML page and builds every word in the browser with JavaScript, there is no structured data saying who you are, and the basic crawl files (robots.txt, sitemap, canonical URL, share image) are missing.

The single most important fix is to **prerender the page to static HTML at build time**. That one change moves the site from invisible to AI crawlers that skip JavaScript to fully readable, and it unblocks most other fixes.

## Coverage and limitations

| Area | Status |
| --- | --- |
| Live site | **Not audited.** No deployed URL was found in the repo or on GitHub. Everything below comes from the local build. HTTPS, redirects, response headers, 404 handling and real hosting speed are unchecked. |
| claude-seo scripts | Not run. The plugin's Python runtime needs `/seo setup` first. All checks below follow the plugin's criteria but were done by hand. |
| Lighthouse / Core Web Vitals | Not measured. Running Lighthouse was blocked by local permissions, and a timing probe could not complete. The performance score is an estimate from the code, not a measurement. |
| Search and entity grounding check | Not run. It means searching the web for your name, so it waits for your go-ahead. |
| Google Search Console, CrUX, analytics | Not connected. No traffic, indexing or field data. |
| Keyword volumes, competitors, backlinks | Not measured (no paid SEO data source). |

## Score breakdown

Scores are this audit's judgement against the plugin's checklist. They are not measured ranking data.

| Category | Weight | Score | Weighted |
| --- | --- | --- | --- |
| Technical SEO | 22% | 45 | 9.9 |
| Content quality | 23% | 70 | 16.1 |
| On-page SEO | 20% | 65 | 13.0 |
| Schema / structured data | 10% | 10 | 1.0 |
| Performance (estimated) | 10% | 60 | 6.0 |
| AI search readiness | 10% | 25 | 2.5 |
| Images | 5% | 40 | 2.0 |
| **Total** | | | **50.5 ≈ 51** |

## What already works

- One clear `<h1>` (your name) and a clean heading outline: 5 section `<h2>`s and 17 `<h3>`s, no skipped levels.
- Title is 51 characters and names you and your role.
- `lang="en"`, mobile viewport, theme colour, and descriptive link text throughout.
- Strong, specific, checkable claims: 98.18% recall, 0.994 ROC-AUC, named venues (IEEE, Elsevier, Springer), DOIs, a named government client.
- Fast, light bundle for a React site: 180 KB JavaScript (about 56 KB compressed) and 36 KB CSS. No heavy images on the page.
- External links open safely (`rel="noopener noreferrer"`).

## Findings

### Technical SEO (45/100)

**Critical. The HTML crawlers receive is empty.** `dist/index.html` has 0 visible words in `<body>`; only `<div id="root"></div>`. All 1,259 words appear only after JavaScript runs. Googlebot renders JavaScript, though later and less reliably. Many AI crawlers fetch raw HTML only (for example GPTBot and PerplexityBot in public tests), so to them the page is blank.
Fix: prerender at build time and hydrate in the browser (fix list item 1).

**High. No `robots.txt`.** `public/robots.txt` does not exist, so the host's default response applies (often the SPA's `index.html` returned as text).

**High. No `sitemap.xml`.** No sitemap, and nothing to submit to Google Search Console.

**High. No canonical URL.** There's no `<link rel="canonical">` or `og:url`. If the site is reachable at more than one address (for example `*.vercel.app` and a custom domain), search engines must guess which one counts.

**Medium. Placeholder and outdated files are publicly served.** These files ship in `dist/` and can be indexed:
- `resume.txt`, `certifications/IBM-DA0101EN-Certificate.txt`, `certifications/dvY1Oof1.txt` and `certifications/google-cloud-data-analytics-certificate.txt` all say "This is a placeholder… Please replace this file".
- `resume.pdf` is an older résumé. The site links `nov.pdf`.
- `certifications/6d834345-…png` (1.48 MB) is no longer linked anywhere.

**Low. Résumé file name.** `nov.pdf` says nothing to search engines or to someone who downloads it. `Shyam-Saran-P-Resume.pdf` does both.

### Content quality (70/100)

**Strengths (E-E-A-T):** the experience is first-hand and verifiable through DOIs, named employers and a government department. The writing is factual and free of filler.

**Medium. Publication dates are missing.** The paper entries show only the year. Your earlier data had exact dates (6 Aug 2026, 29 Jun 2026, 11 May 2026, 14 Apr 2026), which were dropped in the redesign. Dates are an authority and freshness signal for both Google and AI answers.

**Medium. Everything is on one URL.** Each project and paper is two or three sentences on the homepage. There's no page that could rank for, say, "maternal health risk prediction XGBoost SHAP" or "ERHIF Indian monument classification". Short case-study pages would capture those long-tail searches.

**Low. No "last updated" signal** anywhere on the page.

### On-page SEO (65/100)

**Medium. Meta description is 178 characters.** Google typically truncates around 155–160, which cuts off "Government of Tamil Nadu".

**High. Social sharing is incomplete.** There's no `og:image`, `og:url`, `twitter:card` or `twitter:image`. Links shared on LinkedIn, X, WhatsApp or Slack show no preview image.

**Low. The H1 is only your name.** That's fine for brand searches. Role keywords ("ML engineer", "software engineer") sit in the title and headline, which is enough.

### Schema / structured data (10/100)

**High. No structured data.** There's no JSON-LD, so nothing machine-readable tells Google or AI systems that this page is about a person, what they do, where they studied, or that they wrote five papers. A `Person` block (with `alternateName` for "P. Shyam Saran" and "P Shyam Saran", the name forms your papers use) plus `ScholarlyArticle` entries with DOIs is the highest-value addition after prerendering.

### Performance (estimated 60/100, not measured)

**Medium. Content waits for JavaScript.** The largest text block is drawn only after the 180 KB script downloads and runs. Prerendering lets the browser paint text from the HTML immediately.

**Medium. Fonts load from Google as a render-blocking stylesheet.** The Google Fonts CSS is a blocking third-party request. `preconnect` and `display=swap` help, but self-hosting the two fonts (for example via `@fontsource`) removes the extra connection and the blocking request.

**Low. Scroll-reveal content starts at `opacity: 0`.** If JavaScript fails or is slow, everything below the hero stays invisible. Gate the hidden state behind a class that JavaScript adds.

### AI search readiness (25/100). See the GEO section.

### Images (40/100)

- **Medium:** there's no photo of you. A real headshot (with `alt`) supports trust, gives the `Person` schema an `image`, and can double as the share image.
- **Medium:** no share image (`og:image`) at 1200×630.
- **Low:** only an SVG favicon. Add `apple-touch-icon` (180×180 PNG) and a 32×32 PNG fallback.

---

## GEO (AI search) analysis

**GEO readiness: 46/100.** This uses the plugin's 25/20/15/20/20 checklist weights. It's a prioritisation aid, not a predicted citation rate.

| Criterion | Weight | Score | Notes |
| --- | --- | --- | --- |
| Citability | 25% | 55 | Many quotable facts with numbers. No single self-contained "who is Shyam Saran P" passage that names you in the sentence. |
| Structural readability | 20% | 70 | Clean headings and short blocks. Lists, not walls of text. |
| Multi-modal | 15% | 30 | No photo, diagrams, screenshots or video of the projects. |
| Authority and brand | 20% | 60 | DOIs and named venues are strong. No `sameAs` entity links, dates, ORCID or Scholar profile. |
| Technical accessibility | 20% | 10 | Raw HTML is empty. No robots.txt and no schema. |

### AI crawler access

There's no `robots.txt`, so no crawler is blocked by rules. Every crawler is still limited by the empty raw HTML.

| Crawler | Governs | Status today |
| --- | --- | --- |
| Googlebot | Google Search, AI Overviews, AI Mode | Allowed. Renders JavaScript, so it can see the content after a rendering delay. |
| OAI-SearchBot | Citations in ChatGPT Search | Allowed by default. Fetches raw HTML only, so it sees an empty page. |
| PerplexityBot | Perplexity answers | Allowed by default. Sees an empty page. |
| Claude-SearchBot | Citations in Claude's search | Allowed by default. Sees an empty page. |
| GPTBot, ClaudeBot, CCBot, Google-Extended, Applebot-Extended | Model training only | Allowed by default. Not a search-visibility factor; allow or block based on your own preference. |

### llms.txt

Missing. It's optional: Google says it neither helps nor hurts Search. It may help some non-Google tools, so it's a low-priority item in the fix list.

### Entity consistency

Your name appears in four forms across your own pages and papers: "Shyam Saran P", "P. Shyam Saran", "P Shyam Saran" and "Shyam Saran". The site never links its identity to your other profiles in a machine-readable way.
- Add `sameAs` links in `Person` schema to GitHub (`shyamsaran348`), LinkedIn, and an ORCID / Google Scholar profile if you have them. Crossref's record for your Elsevier paper lists an ORCID iD for you; confirm and add it.
- Use the same display name and a link back to the portfolio on GitHub, LinkedIn and Scholar.

### Passage-level citability

The hero bio is the closest thing to an answer block, but it never says your name in the sentence ("Final-year B.Tech Information Technology student…"). An AI quoting it out of context can't say who it's about. Rewrite the opening as a self-contained sentence that includes your name, role, institution and one hard fact. Fix list item 7 has the wording.

### Search and entity grounding check

Not run. This check searches for queries like "Shyam Saran P", "Shyam Saran SSN machine learning" and your paper titles, then records whether your site is cited and whether the answers get facts right. It sends your name to a web search provider, so I've left it for you to approve. Re-run it 30 days after the fixes go live.

---

## Top 5 changes by impact

1. Prerender the page to static HTML (Technical, GEO).
2. Add `Person` + `ScholarlyArticle` JSON-LD with `sameAs` and name variants (Schema, GEO).
3. Add `robots.txt`, `sitemap.xml`, canonical URL and `og:url` once the domain is known (Technical).
4. Add a 1200×630 share image and complete the Open Graph and Twitter tags (On-page, Images).
5. Remove the placeholder `.txt` files and the outdated, unused résumé and image files from `public/` (Technical).

The full ordered list, with effort and how to verify each fix, is in [ACTION-PLAN.md](ACTION-PLAN.md).
