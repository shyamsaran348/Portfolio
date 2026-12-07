import { Download, Github, Linkedin, Mail } from 'lucide-react';
import { personalData } from '../data/personalData';
import { yearOf } from '../data/format';

const Hero = () => {
  const { name, headline, bio, location, availability, resume, contact, experience, publications } = personalData;
  const current = experience[0];
  const paper = publications.find((p) => p.highlight) ?? publications[0];

  const facts = [
    { term: 'Now', detail: `${current.title}, ${current.company}` },
    {
      term: 'Recent paper',
      detail: (
        <>
          <a href={paper.link} target="_blank" rel="noopener noreferrer" className="link">
            {paper.highlight?.label ?? paper.title}
          </a>
          <span className="text-graphite">, {paper.highlight?.venue ?? `${paper.publisher} ${yearOf(paper.date)}`}</span>
        </>
      )
    },
    { term: 'Based in', detail: location },
    { term: 'Looking for', detail: availability }
  ];

  return (
    <section id="top" className="hero-bg relative overflow-hidden">
      <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="page relative pb-16 pt-32 md:pb-24 md:pt-44">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-8">
            <h1 className="rise text-5xl font-normal tracking-tight sm:text-6xl md:text-7xl">{name}</h1>
            <p
              className="rise mt-6 max-w-[30ch] font-serif text-2xl leading-snug text-ink/80 md:text-[2rem]"
              style={{ animationDelay: '90ms', '--rise-y': '10px' }}
            >
              {headline}
            </p>
            <p className="rise mt-6 max-w-[62ch] leading-relaxed text-graphite" style={{ animationDelay: '160ms', '--rise-y': '8px' }}>
              {bio}
            </p>

            <div className="rise mt-9 flex flex-wrap items-center gap-3" style={{ animationDelay: '220ms', '--rise-y': '6px' }}>
              <a href={`mailto:${contact.email}`} className="btn-primary">
                <Mail size={16} aria-hidden="true" />
                Email me
              </a>
              <a href={resume} download className="btn-secondary">
                <Download size={16} aria-hidden="true" />
                Download résumé
              </a>
              <span className="ml-1 flex items-center gap-1">
                <a
                  href={contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="press flex h-11 w-11 items-center justify-center rounded-lg text-graphite hover:bg-white/60 hover:text-ink"
                  aria-label="GitHub"
                >
                  <Github size={20} />
                </a>
                <a
                  href={contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="press flex h-11 w-11 items-center justify-center rounded-lg text-graphite hover:bg-white/60 hover:text-ink"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={20} />
                </a>
              </span>
            </div>
          </div>

          <aside className="rise lg:col-span-4 lg:pt-3" style={{ animationDelay: '260ms', '--rise-y': '6px' }} aria-label="At a glance">
            <dl className="divide-y divide-[#D5DBEA] rounded-xl border border-white/80 bg-white/65 px-5 text-[15px] shadow-[0_1px_2px_rgba(21,23,28,0.04),0_12px_32px_-12px_rgba(35,64,200,0.18)] backdrop-blur-sm">
              {facts.map(({ term, detail }) => (
                <div key={term} className="py-4">
                  <dt className="text-sm text-graphite">{term}</dt>
                  <dd className="mt-1 leading-snug">{detail}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default Hero;
