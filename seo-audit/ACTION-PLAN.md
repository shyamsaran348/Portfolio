# SEO and GEO fix list

Ordered by impact. "Surface" says where the change happens. Items marked **Needs from you** can't be done without information only you have.

## Status (7 December 2026)

| # | Fix | Status |
| --- | --- | --- |
| 1 | Prerender | Done. `npm run build` renders the page into `dist/index.html` (1,303 words in the raw HTML, was 0); the browser hydrates it. Reveals hide content only when JavaScript runs. |
| 2 | Structured data | Done. `ProfilePage` + `Person` (name variants, GitHub, LinkedIn, ORCID) + 5 `ScholarlyArticle`s, built from `personalData.js`. ORCID 0009-0006-7317-3094 was confirmed against the public ORCID record. No Google Scholar profile added. |
| 3 | robots.txt, sitemap | Done, generated at build. The sitemap is written only once a site URL is set. |
| 4 | Canonical, share tags | Done. 1200×630 `og-image.png` added. Canonical and `og:url` appear once a site URL is set. |
| 5 | Clean public folder | Done. Placeholders, old résumé and unused PNG removed; résumé and certificates renamed. |
| 6 | Meta description | Done (157 characters). |
| 7 | Bio | Done. It opens "I'm Shyam Saran P, …". |
| 8 | Publication dates | Done. Exact dates shown in `<time>` elements. Elsevier shows 2026 (Crossref lists only the year). Reddit keeps 11 May 2026 (IEEE Xplore); Crossref lists the 26 Mar 2026 conference date. |
| 9 | Headshot | **Not done: needs a photo.** |
| 10 | Self-host fonts | Done via `@fontsource`; body font preloaded. No Google Fonts requests. |
| 11 | Case-study pages | Done. `/work/<slug>/` for the 4 featured projects, static HTML with no JavaScript. Content comes from facts already on the site. |
| 12 | Profile consistency | **Off-site: yours to do.** |
| 13 | Search Console, Bing | **Off-site: after deploy.** |
| 14 | PageSpeed | **After deploy.** |
| 15 | llms.txt | Done, generated at build. |
| 16 | Phone number | Done. Removed from the site and the bundle. |

**To finish 3 and 4:** set `siteUrl` in `src/data/personalData.js` (or a `SITE_URL` environment variable) to the live address. On Vercel or Netlify the build picks up the production URL automatically.

**Needs from you before some fixes:**
1. The live domain (for canonical, sitemap and share tags).
2. An ORCID iD and Google Scholar profile, if you have them.
3. A headshot photo, if you want one on the site.

## Phase 1: Critical (week 1)

### 1. Prerender the page to static HTML
- **Why:** the HTML crawlers download has 0 words. AI search crawlers that skip JavaScript see an empty page.
- **Do:** at build time, render `<App />` with `react-dom/server` into `dist/index.html`. In `src/main.jsx`, switch `createRoot().render()` to `hydrateRoot()`. A small Node script run after `vite build` is enough; no framework change needed.
- **Also:** make the scroll-reveal hidden state depend on JavaScript (`html.js [data-reveal] { opacity: 0 }`, with the `js` class added by a one-line inline script). Without JavaScript, everything is then visible.
- **Surface:** Codebase. **Effort:** Medium.
- **Verify:** `curl -s <site> | grep -c "Maternal Health Risk Prediction"` returns 1 or more. View-source shows all section text.

## Phase 2: High impact (weeks 1–2)

### 2. Add Person and ScholarlyArticle structured data
- **Do:** one `<script type="application/ld+json">` in the page head containing:
  - `Person` with `name`, `alternateName` (P. Shyam Saran, P Shyam Saran), `jobTitle`, `alumniOf` (SSN College of Engineering), `worksFor` (A2000 Solutions), `address` (Chennai, IN) and `knowsAbout` (machine learning, full-stack development).
  - `sameAs`: GitHub and LinkedIn, plus ORCID and Scholar (**Needs from you**).
  - One `ScholarlyArticle` per paper, with `headline`, `author`, `datePublished`, `isPartOf` (journal or conference) and `sameAs` set to the DOI URL.
  - Verified facts only; nothing estimated.
- **Surface:** Codebase. **Effort:** Low.
- **Verify:** Google Rich Results Test and validator.schema.org show no errors.

### 3. Add robots.txt and sitemap.xml
- **Do:** `public/robots.txt` allowing all crawlers, with a `Sitemap:` line, and `public/sitemap.xml` listing the homepage. Both need the live domain (**Needs from you**).
- **Surface:** Codebase. **Effort:** Low.
- **Verify:** `<domain>/robots.txt` and `<domain>/sitemap.xml` load as plain text and XML, not as the app's HTML.

### 4. Add canonical URL and complete the share tags
- **Do:**
  - Add `<link rel="canonical">` and `og:url` (live domain).
  - Add `og:image` and `twitter:image` pointing to a 1200×630 card, plus `twitter:card` set to `summary_large_image` and `og:image:alt`.
  - Design the card in the site's style: name, role, and "5 peer-reviewed papers".
- **Surface:** Codebase. **Effort:** Low–Medium.
- **Verify:** paste the URL into LinkedIn's Post Inspector and a Slack message; a preview image shows.

### 5. Clean the public folder
- **Do:**
  - Delete `public/resume.txt` and the three placeholder `public/certifications/*.txt` files.
  - Delete `public/resume.pdf`, which is outdated.
  - Delete `public/certifications/6d834345-35f5-424a-86ec-bff4803c93df.png` (1.48 MB, unused).
  - Rename `public/nov.pdf` to `public/Shyam-Saran-P-Resume.pdf` and update `resume` in `personalData.js`.
- **Surface:** Codebase. **Effort:** Low.
- **Verify:** `ls dist` after the build shows none of the removed files; the résumé buttons still download.

### 6. Shorten the meta description to 160 characters or fewer
- **Do:** for example, "Shyam Saran P builds ML systems and full-stack software. Five peer-reviewed papers (IEEE, Springer, Elsevier) and shipped work for the Tamil Nadu government." (157 characters).
- **Surface:** Codebase. **Effort:** Low.

## Phase 3: Content and authority (weeks 2–6)

### 7. Make the hero bio a self-contained, quotable passage
- **Do:** open with your name in the sentence. For example: "I'm Shyam Saran P, a final-year B.Tech Information Technology student at SSN College of Engineering, Chennai, working across applied ML research and production web engineering."
- **Surface:** Codebase. **Effort:** Low.

### 8. Restore publication dates
- **Do:** add the exact dates back to `publications` in `personalData.js`:
  - Maternal triage: 6 Aug 2026.
  - ERHIF: 29 Jun 2026.
  - Reddit: 11 May 2026.
  - Marine vision review: 14 Apr 2026.
  - Elsevier review: date to confirm.

  Show them on the cards, and use them as `datePublished` in item 2.
- **Surface:** Codebase. **Effort:** Low.

### 9. Add a headshot
- **Do:** a real photo with `alt="Shyam Saran P"` in the hero or Background, reused as the `Person` schema `image` (**Needs from you**).
- **Surface:** Codebase. **Effort:** Low.

### 10. Self-host the fonts
- **Do:** replace the Google Fonts `<link>` with `@fontsource/newsreader` and `@fontsource/ibm-plex-sans` (only the weights used), and preload the main body font.
- **Surface:** Codebase. **Effort:** Low.
- **Verify:** the browser's Network panel shows no requests to `fonts.googleapis.com`.

### 11. Add case-study pages for the four featured projects
- **Do:** one page each (for example `/work/maternal-health`) covering the problem, data, approach, results table, a screenshot or diagram, and links to the paper and code. Link them from the cards. Prerender each page (item 1) and add each to the sitemap.
- **Why:** long-tail searches and AI answers need a page that's about the topic, not two sentences on a homepage.
- **Surface:** Codebase. **Effort:** High.

### 12. Make your name and profiles consistent everywhere
- **Do:** use one display name, "Shyam Saran P", on GitHub, LinkedIn and Scholar/ORCID, each linking back to the portfolio. Pin the featured repos on GitHub with READMEs that link to the papers.
- **Surface:** Off-site accounts. **Effort:** Low.

## Phase 4: Launch and monitor (ongoing)

### 13. Register with search engines
- **Do:** verify the domain in Google Search Console and Bing Webmaster Tools, submit the sitemap, and request indexing of the homepage.
- **Surface:** Off-site accounts. **Effort:** Low.

### 14. Measure real performance
- **Do:** run PageSpeed Insights on the live URL (mobile and desktop). Targets: LCP under 2.5s, CLS under 0.1, INP under 200ms.
- **Surface:** Hosting. **Effort:** Low.

### 15. Optional: add `/llms.txt`
- **Do:** a short Markdown summary of who you are, with links to the papers and profiles. Google ignores it; some AI tools may read it.
- **Effort:** Low.

### 16. Optional: limit exposure of your phone number
- **Do:** your phone number is published in plain text. Consider removing it or showing it only on the PDF résumé. This isn't an SEO issue, but it invites spam calls.
- **Effort:** Low.

## 30-day recheck

About 30 days after Phase 1–2 go live:
- Check that view-source shows the full content.
- Confirm Search Console reports the homepage as indexed.
- Run the Rich Results Test on the homepage.
- Run the search and entity grounding check: queries for your name, "Shyam Saran SSN machine learning", and two paper titles. Record whether your site is cited and whether the facts are right.
