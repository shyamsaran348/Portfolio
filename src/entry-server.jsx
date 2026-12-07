import { renderToString } from 'react-dom/server';
import App from './App.jsx';
import CaseStudy, { caseStudies, paperFor } from './pages/CaseStudy.jsx';
import NotFound from './pages/NotFound.jsx';
import { personalData } from './data/personalData';
import { formatDate } from './data/format';
import { caseStudyStructuredData, homeStructuredData } from './seo/structuredData';

/* global __SITE_UPDATED__ */

// Used only at build time by scripts/prerender.mjs, never shipped to the browser.

export const renderHome = () => renderToString(<App />);
export const renderNotFound = () => renderToString(<NotFound />);

export const pages = caseStudies.map((project) => {
  const path = `/work/${project.slug}/`;
  const paper = paperFor(project);
  return {
    path,
    name: project.title,
    title: project.seoTitle ?? `${project.title} case study | ${personalData.name}`,
    description:
      project.description ??
      `${project.summary.split('. ')[0].replace(/\.$/, '')}. ${project.metric.value} ${project.metric.label}.`,
    html: () => renderToString(<CaseStudy project={project} />),
    structuredData: (site) => caseStudyStructuredData(site, project, paper, path)
  };
});

export { homeStructuredData, personalData, formatDate };
export const siteUpdated = __SITE_UPDATED__;
