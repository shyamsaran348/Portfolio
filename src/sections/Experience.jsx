import Section from '../components/Section';
import { personalData } from '../data/personalData';
import { accents } from '../data/accents';

const Experience = () => (
  <Section id="experience" title="Experience">
    <ol className="relative">
      <span
        aria-hidden="true"
        className="absolute bottom-6 left-[7px] top-6 w-0.5 rounded-full bg-gradient-to-b from-[#2340C8]/50 via-[#6A3BC4]/40 to-[#0B7480]/40"
      />
      {personalData.experience.map((job, index) => {
        const accent = accents[index % accents.length];
        return (
          <li key={`${job.company}-${job.period}`} data-reveal className="relative pb-6 pl-9 last:pb-0 md:pl-11">
            <span
              aria-hidden="true"
              className={`absolute left-0 top-7 h-4 w-4 rounded-full ring-4 ring-paper ${accent.dot}`}
            />
            <article className="relative overflow-hidden rounded-2xl border border-rule bg-white p-6 shadow-[0_1px_2px_rgba(21,23,28,0.04)] transition-shadow hover:shadow-[0_14px_36px_-14px_rgba(21,23,28,0.18)] md:p-7">
              <span aria-hidden="true" className={`absolute inset-y-0 left-0 w-1 bg-gradient-to-b ${accent.bar}`} />
              <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-2">
                <div>
                  <h3 className="text-xl font-normal tracking-tight md:text-2xl">{job.title}</h3>
                  <p className="mt-1 text-[15px] text-graphite">{job.company}</p>
                </div>
                <div className="flex flex-wrap items-center gap-2 md:flex-col md:items-end">
                  <p className={`num text-sm font-medium ${accent.text}`}>{job.period}</p>
                  {job.type && (
                    <span className={`rounded-md px-2 py-0.5 text-xs font-medium ${accent.chip}`}>{job.type}</span>
                  )}
                </div>
              </div>
              <ul
                className={`mt-4 max-w-[66ch] list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-ink/80 ${accent.marker}`}
              >
                {job.description.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          </li>
        );
      })}
    </ol>
  </Section>
);

export default Experience;
