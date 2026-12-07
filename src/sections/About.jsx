import Section from '../components/Section';
import { personalData } from '../data/personalData';

const SubHeading = ({ children }) => <h3 className="font-sans text-base font-semibold">{children}</h3>;

const About = () => {
  const { education, skills, certifications } = personalData;

  return (
    <Section id="background" title="Background" tinted>
      <div data-reveal className="grid gap-12 md:grid-cols-2 md:gap-10">
        <div>
          <SubHeading>Education</SubHeading>
          <dl className="mt-4 space-y-5 text-[15px]">
            <div>
              <dt className="font-serif text-xl">{education.degree}</dt>
              <dd className="mt-1 text-graphite">{education.college}</dd>
              <dd className="text-graphite">
                {education.graduation}, {education.cgpa}
              </dd>
            </div>
            <div>
              <dt className="font-serif text-xl">{education.schoolDetail}</dt>
              <dd className="mt-1 text-graphite">{education.school}</dd>
            </div>
          </dl>
        </div>

        <div>
          <SubHeading>Skills</SubHeading>
          <dl className="mt-4 divide-y divide-rule border-y border-rule text-[15px]">
            {skills.map((group) => (
              <div key={group.label} className="grid grid-cols-[8.5rem_1fr] gap-4 py-3">
                <dt className="text-graphite">{group.label}</dt>
                <dd className="leading-relaxed">{group.items.join(', ')}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div data-reveal className="mt-14">
        <SubHeading>Certifications</SubHeading>
        <ul className="mt-4 grid gap-x-10 sm:grid-cols-2">
          {certifications.map((cert) => (
            <li key={cert.name} className="flex items-baseline justify-between gap-4 border-b border-rule py-3 text-[15px]">
              <span>
                {cert.link ? (
                  <a href={cert.link} target="_blank" rel="noopener noreferrer" className="link">
                    {cert.name}
                  </a>
                ) : (
                  cert.name
                )}
                <span className="block text-sm text-graphite">{cert.issuer}</span>
              </span>
              <span className="num shrink-0 text-sm text-graphite">{cert.year}</span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
};

export default About;
