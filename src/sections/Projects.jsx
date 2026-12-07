import { FileText, Github, Globe } from 'lucide-react';
import Section from '../components/Section';
import { personalData } from '../data/personalData';

const ProjectLinks = ({ project }) => {
  const links = [
    project.paper && { href: project.paper, label: 'Paper', Icon: FileText },
    project.repo && { href: project.repo, label: 'Code', Icon: Github },
    project.demo && { href: project.demo, label: 'Live site', Icon: Globe }
  ].filter(Boolean);

  if (!links.length) return null;
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
      {links.map(({ href, label, Icon }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-medium text-ink transition-colors hover:text-cobalt"
          >
            <Icon size={15} aria-hidden="true" />
            {label}
            <span className="sr-only">: {project.title}</span>
          </a>
        </li>
      ))}
    </ul>
  );
};

const Projects = () => {
  const featured = personalData.projects.filter((p) => p.featured);
  const others = personalData.projects.filter((p) => !p.featured);

  return (
    <Section
      id="work"
      title="Selected work"
      intro="Projects with measured results. Three of the four below are written up as peer-reviewed papers."
    >
      <ol className="border-b border-rule">
        {featured.map((project) => (
          <li key={project.title} data-reveal className="grid gap-5 border-t border-rule py-9 first:border-t-0 first:pt-0 md:grid-cols-12 md:gap-8">
            <div className="md:col-span-4">
              <p className="num font-serif text-5xl leading-none tracking-tight text-cobalt md:text-6xl">
                {project.metric.value}
              </p>
              <p className="mt-2 max-w-[22ch] text-sm leading-snug text-graphite">{project.metric.label}</p>
            </div>
            <div className="md:col-span-8">
              <h3 className="text-2xl font-normal tracking-tight">
                {project.title}
                {project.status && (
                  <span className="ml-3 align-middle font-sans text-xs font-medium text-graphite">
                    ({project.status})
                  </span>
                )}
              </h3>
              <p className="mt-3 max-w-[62ch] leading-relaxed text-ink/80">{project.summary}</p>
              <p className="mt-3 text-sm text-graphite">{project.tech.join(', ')}</p>
              <div className="mt-5">
                <ProjectLinks project={project} />
              </div>
            </div>
          </li>
        ))}
      </ol>

      <h3 data-reveal className="mt-14 font-sans text-base font-semibold">Other projects</h3>
      <ul className="mt-4 divide-y divide-rule border-y border-rule">
        {others.map((project, index) => (
          <li key={project.title} data-reveal style={{ '--i': index % 4 }} className="grid gap-2 py-5 md:grid-cols-12 md:gap-8">
            <div className="md:col-span-4">
              <p className="font-medium">{project.title}</p>
              <p className="mt-1 text-sm text-graphite">{project.tech.join(', ')}</p>
            </div>
            <div className="md:col-span-8">
              <p className="max-w-[62ch] text-[15px] leading-relaxed text-ink/80">{project.summary}</p>
              <div className="mt-3">
                <ProjectLinks project={project} />
              </div>
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-sm text-graphite">
        More on{' '}
        <a href={personalData.contact.github} target="_blank" rel="noopener noreferrer" className="link">
          GitHub
        </a>
        .
      </p>
    </Section>
  );
};

export default Projects;
