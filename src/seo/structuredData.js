/* global __SITE_UPDATED__ */
import { personalData as d } from '../data/personalData';

// JSON-LD for search engines and AI assistants. Built from personalData so the
// structured data always matches what the page says. Facts only: nothing here
// should be absent from the visible page.

const personId = (site) => `${site}/#person`;

// The day the case-study pages first went live.
const CASE_STUDIES_PUBLISHED = '2026-12-07';

const person = (site) => ({
  '@type': 'Person',
  '@id': personId(site),
  name: d.name,
  alternateName: d.alternateNames,
  jobTitle: d.role,
  description: d.bio,
  ...(site && { url: `${site}/` }),
  email: `mailto:${d.contact.email}`,
  address: { '@type': 'PostalAddress', addressLocality: 'Chennai', addressRegion: 'Tamil Nadu', addressCountry: 'IN' },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'SSN College of Engineering', alternateName: 'Sri Sivasubramaniya Nadar College of Engineering' },
  worksFor: { '@type': 'Organization', name: d.experience[0].company },
  knowsAbout: ['Machine learning', 'Explainable AI', 'Computer vision', 'Full-stack web development', ...d.skills.find((s) => s.label === 'Machine learning').items.slice(0, 4)],
  sameAs: [d.contact.github, d.contact.linkedin, d.contact.orcid].filter(Boolean)
});

const article = (site, pub) => ({
  '@type': 'ScholarlyArticle',
  headline: pub.title,
  name: pub.title,
  datePublished: pub.date,
  author: pub.authors.split(', ').map((name) =>
    /(P\.? Shyam Saran|Shyam Saran P)/.test(name) ? { '@id': personId(site) } : { '@type': 'Person', name }
  ),
  // Conference papers sit in proceedings (a Book in schema.org); the rest in journals.
  isPartOf: {
    '@type': /conference/i.test(pub.journal) ? 'Book' : 'Periodical',
    name: pub.journal.split(',')[0]
  },
  publisher: { '@type': 'Organization', name: pub.publisher },
  abstract: pub.description,
  url: pub.link,
  ...(pub.doi && { sameAs: `https://doi.org/${pub.doi}`, identifier: { '@type': 'PropertyValue', propertyID: 'DOI', value: pub.doi } })
});

export const homeStructuredData = (site) => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfilePage',
      ...(site && { '@id': `${site}/#profile`, url: `${site}/` }),
      name: `${d.name}: ${d.role}`,
      dateModified: __SITE_UPDATED__,
      mainEntity: { '@id': personId(site) }
    },
    person(site),
    ...d.publications.map((pub) => article(site, pub))
  ]
});

export const caseStudyStructuredData = (site, project, paper, path) => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Article',
      headline: project.title,
      description: project.summary,
      datePublished: CASE_STUDIES_PUBLISHED,
      dateModified: __SITE_UPDATED__,
      image: `${site}/og-image.png`,
      ...(site && { url: `${site}${path}` }),
      author: { '@id': personId(site) },
      about: project.tech,
      ...(paper && { citation: { '@type': 'ScholarlyArticle', headline: paper.title, url: paper.link } })
    },
    person(site),
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: d.name, ...(site && { item: `${site}/` }) },
        { '@type': 'ListItem', position: 2, name: project.title, ...(site && { item: `${site}${path}` }) }
      ]
    }
  ]
});
