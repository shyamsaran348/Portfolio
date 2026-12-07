import { FileText, Github, Globe } from 'lucide-react';
import Section from '../components/Section';
import { personalData } from '../data/personalData';

// One accent per featured project, drawn from the hero palette.
// Class names are written out in full so Tailwind can find them.
const accents = [
  {
    metric: 'text-[#2340C8]',
    panel: 'from-[#D9E1FA] to-[#EEF1FC]',
    chip: 'bg-[#2340C8]/10 text-[#1A2F96]',
    link: 'hover:text-[#2340C8]'
  },
  {
    metric: 'text-[#6A3BC4]',
    panel: 'from-[#E6DCFA] to-[#F4F0FD]',
    chip: 'bg-[#6A3BC4]/10 text-[#4F2A99]',
    link: 'hover:text-[#6A3BC4]'
  },
  {
    metric: 'text-[#0B7480]',
    panel: 'from-[#D2EDF0] to-[#ECF7F8]',
    chip: 'bg-[#0B7480]/10 text-[#085A63]',
    link: 'hover:text-[#0B7480]'
  },
  {
    metric: 'text-[#B5306A]',
    panel: 'from-[#F6DAE6] to-[#FCF0F5]',
    chip: 'bg-[#B5306A]/10 text-[#8E2453]',
    link: 'hover:text-[#B5306A]'
  }
];

const ProjectLinks = ({ project, hover = 'hover:text-cobalt' }) => {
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
            className={`inline-flex items-center gap-1.5 font-medium text-ink transition-colors ${hover}`}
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
      <ol className="space-y-6">
        {featured.map((project, index) => {
          const accent = accents[index % accents.length];
          return (
            <li
              key={project.title}
              data-reveal
              className="grid gap-6 rounded-2xl border border-rule bg-white p-4 shadow-[0_1px_2px_rgba(21,23,28,0.04)] transition-shadow hover:shadow-[0_14px_36px_-14px_rgba(21,23,28,0.18)] md:grid-cols-12 md:gap-8 md:p-5"
            >
              <div className={`flex flex-col justify-between rounded-xl bg-gradient-to-br p-6 md:col-span-4 ${accent.panel}`}>
                <p className={`num font-serif text-5xl leading-none tracking-tight md:text-[3.5rem] ${accent.metric}`}>
                  {project.metric.value}
                </p>
                <p className="mt-3 max-w-[24ch] text-sm leading-snug text-ink/70">{project.metric.label}</p>
              </div>
              <div className="px-2 pb-2 md:col-span-8 md:px-0 md:py-2 md:pr-3">
                <h3 className="text-2xl font-normal tracking-tight">
                  {project.title}
                  {project.status && (
                    <span className="ml-3 align-middle font-sans text-xs font-medium text-graphite">
                      ({project.status})
                    </span>
                  )}
                </h3>
                <p className="mt-3 max-w-[62ch] leading-relaxed text-ink/80">{project.summary}</p>
                <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
                  {project.tech.map((tech) => (
                    <li key={tech} className={`rounded-md px-2 py-0.5 text-xs font-medium ${accent.chip}`}>
                      {tech}
                    </li>
                  ))}
                </ul>
                <div className="mt-5">
                  <ProjectLinks project={project} hover={accent.link} />
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      <h3 data-reveal className="mt-16 font-sans text-base font-semibold">
        Other projects
      </h3>
      <ul
        data-reveal
        className="mt-4 divide-y divide-rule overflow-hidden rounded-2xl border border-rule bg-white shadow-[0_1px_2px_rgba(21,23,28,0.04)]"
      >
        {others.map((project) => (
          <li
            key={project.title}
            className="grid gap-2 px-5 py-5 transition-colors hover:bg-mist/40 md:grid-cols-12 md:gap-8 md:px-6"
          >
            <div className="md:col-span-4">
              <p className="font-medium">{project.title}</p>
              <p className="mt-1 text-sm text-graphite">{project.tech.join(', ')}</p>
            </div>
            <div className="md:col-span-8">
              <p className="max-w-[62ch] text-[15px] leading-relaxed text-ink/80">{project.summary}</p>
              {(project.repo || project.demo) && (
                <div className="mt-3">
                  <ProjectLinks project={project} />
                </div>
              )}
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
