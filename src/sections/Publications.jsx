import Section from '../components/Section';
import { personalData } from '../data/personalData';
import { accents } from '../data/accents';
import { formatDate } from '../data/format';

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
    <ol className="space-y-5">
      {personalData.publications.map((pub, index) => {
        const accent = accents[index % accents.length];
        return (
          <li
            key={pub.title}
            data-reveal
            className="rounded-2xl border border-white/80 bg-white p-6 shadow-[0_1px_2px_rgba(21,23,28,0.04),0_10px_30px_-16px_rgba(35,64,200,0.25)] transition-shadow hover:shadow-[0_1px_2px_rgba(21,23,28,0.04),0_18px_40px_-16px_rgba(35,64,200,0.35)] md:p-7"
          >
            <article className="grid gap-x-5 gap-y-3 sm:grid-cols-[2.25rem_1fr]">
              <span
                className={`num flex h-9 w-9 items-center justify-center rounded-full text-sm font-semibold text-white ${accent.dot}`}
                aria-hidden="true"
              >
                {index + 1}
              </span>
              <div>
                <p className="flex flex-wrap items-center gap-2 text-xs font-medium">
                  <span className={`rounded-md px-2 py-0.5 ${accent.chip}`}>{pub.publisher}</span>
                  <time dateTime={pub.date} className="num text-graphite">
                    {formatDate(pub.date)}
                  </time>
                </p>
                <h3 className="mt-3 text-xl font-normal leading-snug tracking-tight md:text-2xl">
                  <a
                    href={pub.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`transition-colors ${accent.hoverTitle}`}
                  >
                    {pub.title}
                  </a>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-graphite">
                  <Authors text={pub.authors} />
                </p>
                <p className="mt-1 text-sm leading-relaxed text-graphite">
                  <em className="font-serif text-[15px] italic text-ink/80">{pub.journal}</em>
                  {pub.doi ? (
                    <>
                      {'. DOI '}
                      <a
                        href={`https://doi.org/${pub.doi}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`num break-all underline underline-offset-[3px] transition-colors ${accent.linkText}`}
                      >
                        {pub.doi}
                      </a>
                    </>
                  ) : (
                    '.'
                  )}
                </p>
                <details className="group mt-1">
                  <summary
                    className={`press inline-flex min-h-[44px] cursor-pointer list-none items-center gap-1.5 text-sm font-medium text-ink [&::-webkit-details-marker]:hidden ${accent.hoverTitle}`}
                  >
                    <span className="inline-block transition-transform group-open:rotate-90" aria-hidden="true">
                      ›
                    </span>
                    Summary
                  </summary>
                  <p
                    className={`mt-1 max-w-[66ch] rounded-r-lg border-l-2 bg-gradient-to-r py-3 pl-4 pr-4 text-[15px] leading-relaxed text-ink/80 ${accent.border} ${accent.panel}`}
                  >
                    {pub.description}
                  </p>
                </details>
              </div>
            </article>
          </li>
        );
      })}
    </ol>
  </Section>
);

export default Publications;
