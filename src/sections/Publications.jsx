import Section from '../components/Section';
import { personalData } from '../data/personalData';

const SELF = /(P\.? Shyam Saran|Shyam Saran P)/;

const Authors = ({ text }) =>
  text.split(SELF).map((part, i) =>
    SELF.test(part) ? (
      <strong key={i} className="font-semibold text-ink">
        {part}
      </strong>
    ) : (
      <span key={i}>{part}</span>
    )
  );

const Publications = () => (
  <Section
    id="research"
    tinted
    title="Research"
    intro={`${personalData.publications.length} peer-reviewed publications. My name is in bold.`}
  >
    <ol className="space-y-10">
      {personalData.publications.map((pub, index) => (
        <li key={pub.title} data-reveal style={{ '--i': index % 3 }} className="grid gap-x-6 sm:grid-cols-[2.5rem_1fr]">
          <span className="num hidden pt-1 text-sm text-graphite sm:block" aria-hidden="true">
            [{index + 1}]
          </span>
          <article>
            <h3 className="text-xl font-normal leading-snug tracking-tight md:text-2xl">
              <a
                href={pub.link}
                target="_blank"
                rel="noopener noreferrer"
                className="decoration-cobalt/40 underline-offset-4 transition-colors hover:text-cobalt hover:underline"
              >
                {pub.title}
              </a>
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-graphite">
              <Authors text={pub.authors} />
            </p>
            <p className="mt-1 text-sm leading-relaxed text-graphite">
              <em className="font-serif text-[15px] italic text-ink/80">{pub.journal}</em>
              {`, ${pub.publisher}, ${pub.year}.`}
              {pub.doi && (
                <>
                  {' DOI '}
                  <a href={`https://doi.org/${pub.doi}`} target="_blank" rel="noopener noreferrer" className="link num break-all">
                    {pub.doi}
                  </a>
                </>
              )}
            </p>
            <details className="group mt-3">
              <summary className="inline-flex cursor-pointer list-none items-center gap-1.5 text-sm font-medium text-ink hover:text-cobalt [&::-webkit-details-marker]:hidden">
                <span className="inline-block transition-transform group-open:rotate-90" aria-hidden="true">
                  ›
                </span>
                Summary
              </summary>
              <p className="mt-3 max-w-[66ch] border-l-2 border-rule pl-4 text-[15px] leading-relaxed text-ink/80">
                {pub.description}
              </p>
            </details>
          </article>
        </li>
      ))}
    </ol>
  </Section>
);

export default Publications;
