import { ArrowLeft, ArrowRight, FileText, Github } from 'lucide-react';
import { personalData } from '../data/personalData';
import { accents } from '../data/accents';
import { formatDate } from '../data/format';

// A static page per featured project, rendered at build time (scripts/prerender.mjs).
// It ships no JavaScript, so everything here must work as plain HTML.

export const caseStudies = personalData.projects.filter((p) => p.featured && p.slug);

// The paper a project is written up in, matched by its link.
export const paperFor = (project) =>
  project.paper ? personalData.publications.find((pub) => pub.link === project.paper) : undefined;

const SELF = /(P\.? Shyam Saran|Shyam Saran P)/;

const CaseStudy = ({ project }) => {
  const index = caseStudies.indexOf(project);
  const accent = accents[index % accents.length];
  const paper = paperFor(project);
  const others = caseStudies.filter((p) => p !== project);

  return (
    <>
      <header className="border-b border-rule bg-white/75 backdrop-blur-md">
        <nav className="page flex h-16 items-center justify-between" aria-label="Main">
          <a href="/" className="flex items-center gap-2.5 font-serif text-lg tracking-tight">
            <span
              className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#2340C8] to-[#6A3BC4] font-serif text-base text-white shadow-sm"
              aria-hidden="true"
            >
              S
            </span>
            {personalData.name}
          </a>
          <a href="/#work" className="press inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-graphite hover:text-ink">
            <ArrowLeft size={15} aria-hidden="true" />
            All work
          </a>
        </nav>
      </header>

      <main id="main">
        <article>
          <div className="hero-bg relative overflow-hidden">
            <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
            <div className="page relative grid gap-10 py-16 md:py-24 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <p className="text-sm font-medium text-graphite">
                  Case study{project.status && ` · ${project.status}`}
                </p>
                <h1 className="mt-4 text-4xl font-normal tracking-tight md:text-6xl">{project.title}</h1>
                <p className="mt-6 max-w-[62ch] text-lg leading-relaxed text-ink/80">{project.summary}</p>
                <p className="mt-4 text-sm text-graphite">
                  By {personalData.name}, {personalData.education.college}.
                </p>
              </div>
              <div className={`self-start rounded-2xl bg-gradient-to-br p-7 lg:col-span-4 ${accent.panel}`}>
                <p className="text-sm text-ink/70">Headline result</p>
                <p className={`num mt-2 font-serif text-6xl leading-none tracking-tight ${accent.text}`}>
                  {project.metric.value}
                </p>
                <p className="mt-3 text-sm leading-snug text-ink/70">{project.metric.label}</p>
              </div>
            </div>
          </div>

          <div className="page grid gap-12 py-16 md:py-20 lg:grid-cols-12">
            <div className="space-y-12 lg:col-span-8">
              {paper && (
                <section aria-labelledby="approach">
                  <h2 id="approach" className="text-3xl font-normal tracking-tight">
                    Approach and results
                  </h2>
                  <p className="mt-4 max-w-[66ch] leading-relaxed text-ink/80">{paper.description}</p>
                </section>
              )}

              {paper && (
                <section aria-labelledby="paper">
                  <h2 id="paper" className="text-3xl font-normal tracking-tight">
                    Published paper
                  </h2>
                  <div className={`mt-5 rounded-r-xl border-l-2 bg-gradient-to-r p-5 ${accent.border} ${accent.panel}`}>
                    <p className="font-serif text-xl leading-snug">
                      <a href={paper.link} target="_blank" rel="noopener noreferrer" className={accent.hoverTitle}>
                        {paper.title}
                      </a>
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-graphite">
                      {paper.authors.split(SELF).map((part, i) =>
                        SELF.test(part) ? (
                          <strong key={i} className="font-semibold text-ink">
                            {part}
                          </strong>
                        ) : (
                          <span key={i}>{part}</span>
                        )
                      )}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-graphite">
                      <em className="font-serif text-[15px] italic text-ink/80">{paper.journal}</em>, {paper.publisher},{' '}
                      <time dateTime={paper.date}>{formatDate(paper.date)}</time>.
                      {paper.doi && (
                        <>
                          {' DOI '}
                          <a href={`https://doi.org/${paper.doi}`} className={`num break-all underline underline-offset-[3px] ${accent.linkText}`}>
                            {paper.doi}
                          </a>
                        </>
                      )}
                    </p>
                  </div>
                </section>
              )}

              {!paper && (
                <section aria-labelledby="status">
                  <h2 id="status" className="text-3xl font-normal tracking-tight">
                    Status
                  </h2>
                  <p className="mt-4 max-w-[66ch] leading-relaxed text-ink/80">
                    This project is in progress. The result above is the current validation score; a write-up will
                    follow when the work is complete.
                  </p>
                </section>
              )}
            </div>

            <aside className="space-y-8 lg:col-span-4">
              <section aria-labelledby="stack">
                <h2 id="stack" className="font-sans text-base font-semibold">
                  Built with
                </h2>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {project.tech.map((tech) => (
                    <li key={tech} className={`rounded-md px-2 py-0.5 text-sm font-medium ${accent.chip}`}>
                      {tech}
                    </li>
                  ))}
                </ul>
              </section>
              {(project.paper || project.repo) && (
                <section aria-labelledby="links">
                  <h2 id="links" className="font-sans text-base font-semibold">
                    Links
                  </h2>
                  <ul className="mt-1">
                    {project.paper && (
                      <li>
                        <a href={project.paper} target="_blank" rel="noopener noreferrer" className={`press inline-flex min-h-[44px] items-center gap-2 font-medium ${accent.link}`}>
                          <FileText size={16} aria-hidden="true" />
                          Read the paper
                        </a>
                      </li>
                    )}
                    {project.repo && (
                      <li>
                        <a href={project.repo} target="_blank" rel="noopener noreferrer" className={`press inline-flex min-h-[44px] items-center gap-2 font-medium ${accent.link}`}>
                          <Github size={16} aria-hidden="true" />
                          View the code
                        </a>
                      </li>
                    )}
                  </ul>
                </section>
              )}
            </aside>
          </div>
        </article>

        <nav aria-labelledby="more" className="border-t border-rule bg-mist">
          <div className="page py-14">
            <h2 id="more" className="text-2xl font-normal tracking-tight">
              More case studies
            </h2>
            <ul className="mt-6 grid gap-3 md:grid-cols-3">
              {others.map((other) => (
                <li key={other.slug}>
                  <a
                    href={`/work/${other.slug}/`}
                    className="press flex h-full flex-col justify-between gap-4 rounded-xl border border-white/80 bg-white p-5 hover:shadow-[0_14px_36px_-14px_rgba(21,23,28,0.18)]"
                  >
                    <span className="font-serif text-lg leading-snug">{other.title}</span>
                    <span className="inline-flex items-center gap-1.5 text-sm text-graphite">
                      <span className="num">{other.metric.value}</span> {other.metric.label}
                      <ArrowRight size={14} className="ml-auto shrink-0" aria-hidden="true" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </main>

      <footer className="contact-bg text-white">
        <div className="page flex flex-col justify-between gap-4 py-10 text-sm sm:flex-row sm:items-center">
          <p className="text-white/75">
            {personalData.availability}{' '}
            <a href={`mailto:${personalData.contact.email}`} className="text-white underline underline-offset-4">
              {personalData.contact.email}
            </a>
          </p>
          <a href="/" className="text-white/75 hover:text-white">
            ← {personalData.name}
          </a>
        </div>
      </footer>
    </>
  );
};

export default CaseStudy;
