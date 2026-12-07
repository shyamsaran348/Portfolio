// Runs after `vite build` (see package.json). It:
//  1. renders the homepage into dist/index.html, so the HTML crawlers download
//     carries every word, and the browser hydrates it;
//  2. writes a static page per case study to dist/work/<slug>/index.html;
//  3. adds canonical, Open Graph, Twitter and JSON-LD tags to each page;
//  4. writes robots.txt, sitemap.xml and llms.txt.
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const server = join(root, 'dist-ssr');

const { renderHome, renderNotFound, pages, homeStructuredData, personalData, formatDate, siteUpdated } = await import(
  pathToFileURL(join(server, 'entry-server.js')).href
);

// The live address: SITE_URL, then personalData.siteUrl, then the host's own variables.
const fromHost =
  (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
  process.env.URL; // Netlify
const site = (process.env.SITE_URL || personalData.siteUrl || fromHost || '').replace(/\/+$/, '');
if (!site) {
  console.warn(
    '\n[prerender] No site URL set. Canonical URLs, og:url and sitemap.xml are left out, and share images use\n' +
      '            relative paths that LinkedIn and X ignore. Set siteUrl in src/data/personalData.js or SITE_URL.\n'
  );
}
const abs = (path) => (site ? `${site}${path}` : path);

const escape = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// JSON inside <script> must not contain "</script>" or similar.
const jsonLd = (data) =>
  `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;

// Preload the body font so text paints in Plex without a swap.
const bodyFont = readdirSync(join(dist, 'assets')).find((f) => /^ibm-plex-sans-latin-400-normal-.*\.woff2$/.test(f));

const OG_IMAGE = { path: '/og-image.png', width: 1200, height: 630 };

const headTags = ({ path, title, description, type, structuredData }) =>
  [
    bodyFont && `<link rel="preload" href="/assets/${bodyFont}" as="font" type="font/woff2" crossorigin />`,
    site && `<link rel="canonical" href="${abs(path)}" />`,
    `<meta property="og:type" content="${type}" />`,
    `<meta property="og:site_name" content="${escape(personalData.name)}" />`,
    `<meta property="og:title" content="${escape(title)}" />`,
    `<meta property="og:description" content="${escape(description)}" />`,
    site && `<meta property="og:url" content="${abs(path)}" />`,
    `<meta property="og:image" content="${abs(OG_IMAGE.path)}" />`,
    `<meta property="og:image:width" content="${OG_IMAGE.width}" />`,
    `<meta property="og:image:height" content="${OG_IMAGE.height}" />`,
    `<meta property="og:image:alt" content="${escape(`${personalData.name}: ${personalData.role}`)}" />`,
    `<meta property="og:locale" content="en_IN" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escape(title)}" />`,
    `<meta name="twitter:description" content="${escape(description)}" />`,
    `<meta name="twitter:image" content="${abs(OG_IMAGE.path)}" />`,
    jsonLd(structuredData)
  ]
    .filter(Boolean)
    .join('\n    ');

const template = readFileSync(join(dist, 'index.html'), 'utf8');
const homeTitle = template.match(/<title>(.*?)<\/title>/)[1];
const homeDescription = template.match(/<meta name="description" content="(.*?)"/)[1];

// Homepage: rendered markup plus tags; the bundle hydrates it.
writeFileSync(
  join(dist, 'index.html'),
  template
    .replace('<!--app-->', renderHome())
    .replace(
      '<!--seo-->',
      headTags({ path: '/', title: homeTitle, description: homeDescription, type: 'profile', structuredData: homeStructuredData(site) })
    )
);

// Case studies: static HTML and CSS only. The app bundle and the `js` class are
// removed, since these pages have nothing to hydrate.
for (const page of pages) {
  const html = template
    .replace(/<title>.*?<\/title>/, `<title>${escape(page.title)}</title>`)
    .replace(/(<meta name="description" content=")(.*?)(")/, `$1${escape(page.description)}$3`)
    .replace(/\s*<!-- Scroll reveals[^]*?<\/script>/, '')
    .replace(/\s*<script type="module"[^>]*><\/script>/g, '')
    .replace(/\s*<link rel="modulepreload"[^>]*>/g, '')
    .replace('<!--app-->', page.html())
    .replace(
      '<!--seo-->',
      headTags({ ...page, type: 'article', structuredData: page.structuredData(site) })
    );
  const dir = join(dist, page.path);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'index.html'), html);
}

// 404 page: Vercel and Netlify serve dist/404.html for unknown URLs. Kept out
// of search results with noindex, and like the case studies it has no JavaScript.
writeFileSync(
  join(dist, '404.html'),
  template
    .replace(/<title>.*?<\/title>/, `<title>Page not found | ${escape(personalData.name)}</title>`)
    .replace(/\s*<meta name="description"[^>]*>/, '\n    <meta name="robots" content="noindex" />')
    .replace(/\s*<!-- Scroll reveals[^]*?<\/script>/, '')
    .replace(/\s*<script type="module"[^>]*><\/script>/g, '')
    .replace(/\s*<link rel="modulepreload"[^>]*>/g, '')
    .replace('<!--app-->', renderNotFound())
    .replace('<!--seo-->', bodyFont ? `<link rel="preload" href="/assets/${bodyFont}" as="font" type="font/woff2" crossorigin />` : '')
);

// robots.txt: everything is public. The sitemap line needs an absolute URL.
writeFileSync(
  join(dist, 'robots.txt'),
  ['User-agent: *', 'Allow: /', ...(site ? ['', `Sitemap: ${site}/sitemap.xml`] : []), ''].join('\n')
);

if (site) {
  const urls = ['/', ...pages.map((p) => p.path)];
  writeFileSync(
    join(dist, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${abs(u)}</loc><lastmod>${siteUpdated}</lastmod></url>`).join('\n')}
</urlset>
`
  );
}

// llms.txt: a plain-Markdown summary for AI tools that read it. Google ignores it.
const d = personalData;
writeFileSync(
  join(dist, 'llms.txt'),
  `# ${d.name}

> ${d.bio}

${d.role}, based in ${d.location}. ${d.availability} Contact: ${d.contact.email}.

## Case studies

${pages.map((p) => `- [${p.name}](${abs(p.path)}): ${p.description}`).join('\n')}

## Publications

${d.publications
  .map((p) => `- [${p.title}](${p.doi ? `https://doi.org/${p.doi}` : p.link}). ${p.journal}, ${p.publisher}, ${formatDate(p.date)}.`)
  .join('\n')}

## Profiles

- [GitHub](${d.contact.github})
- [LinkedIn](${d.contact.linkedin})
${d.contact.orcid ? `- [ORCID](${d.contact.orcid})\n` : ''}- [Résumé (PDF)](${abs(d.resume)})
`
);

rmSync(server, { recursive: true, force: true });
console.log(`[prerender] Wrote / and ${pages.length} case studies${site ? ` for ${site}` : ''}.`);
