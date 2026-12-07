import { Award, ExternalLink, GraduationCap } from 'lucide-react';
import Section from '../components/Section';
import { personalData } from '../data/personalData';
import { accents } from '../data/accents';

const card =
  'rounded-2xl border border-white/80 bg-white shadow-[0_1px_2px_rgba(21,23,28,0.04),0_10px_30px_-16px_rgba(35,64,200,0.25)]';

const SubHeading = ({ children }) => <h3 className="font-sans text-base font-semibold">{children}</h3>;

const About = () => {
  const { education, skills, certifications } = personalData;
  const cgpa = education.cgpa.replace(/^CGPA\s*/i, '');

  return (
    <Section id="background" title="Background" tinted>
      <div className="grid gap-5 lg:grid-cols-5">
        <div data-reveal className={`${card} p-4 lg:col-span-2`}>
          <div className={`rounded-xl bg-gradient-to-br p-5 ${accents[0].panel}`}>
            <div className="flex items-start justify-between gap-4">
              <GraduationCap className={accents[0].text} size={26} aria-hidden="true" />
              <p className="text-right">
                <span className={`num block font-serif text-4xl leading-none ${accents[0].text}`}>{cgpa}</span>
                <span className="mt-1 block text-xs text-ink/70">CGPA</span>
              </p>
            </div>
            <p className="mt-6 font-serif text-xl leading-snug">{education.degree}</p>
            <p className="mt-1 text-sm text-ink/70">{education.college}</p>
            <span className={`mt-3 inline-block rounded-md px-2 py-0.5 text-xs font-medium ${accents[0].chip}`}>
              {education.graduation}
            </span>
          </div>
          <div className="px-2 pb-1 pt-5">
            <p className="font-serif text-lg">{education.schoolDetail}</p>
            <p className="mt-1 text-sm text-graphite">{education.school}</p>
          </div>
        </div>

        <div data-reveal style={{ '--i': 1 }} className={`${card} p-6 lg:col-span-3`}>
          <SubHeading>Skills</SubHeading>
          <dl className="mt-4 space-y-4">
            {skills.map((group, index) => {
              const accent = accents[index % accents.length];
              return (
                <div key={group.label} className="grid gap-2 sm:grid-cols-[8.5rem_1fr] sm:gap-4">
                  <dt className={`flex items-center gap-2 self-start text-sm font-medium sm:pt-0.5 ${accent.text}`}>
                    <span className={`h-2 w-2 rounded-full ${accent.dot}`} aria-hidden="true" />
                    {group.label}
                  </dt>
                  <dd className="flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <span key={item} className={`rounded-md px-2 py-0.5 text-[13px] font-medium ${accent.chip}`}>
                        {item}
                      </span>
                    ))}
                  </dd>
                </div>
              );
            })}
          </dl>
        </div>
      </div>

      <div className="mt-12">
        <h3 data-reveal className="font-sans text-base font-semibold">
          Certifications
        </h3>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, index) => {
            const accent = accents[index % accents.length];
            return (
              <li
                key={cert.name}
                data-reveal
                style={{ '--i': index % 3 }}
                className={`${card} flex flex-col p-5 transition-shadow hover:shadow-[0_1px_2px_rgba(21,23,28,0.04),0_18px_40px_-16px_rgba(35,64,200,0.35)]`}
              >
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br ${accent.panel}`}
                    aria-hidden="true"
                  >
                    <Award size={18} className={accent.text} />
                  </span>
                  <span className="num text-sm text-graphite">{cert.year}</span>
                </div>
                <p className="mt-4 font-medium leading-snug">{cert.name}</p>
                <p className="mt-1 text-sm text-graphite">{cert.issuer}</p>
                {cert.link && (
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-medium ${accent.text} hover:underline`}
                  >
                    <ExternalLink size={14} aria-hidden="true" />
                    View certificate
                    <span className="sr-only">: {cert.name}</span>
                  </a>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </Section>
  );
};

export default About;
