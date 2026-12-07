import Section from '../components/Section';
import { personalData } from '../data/personalData';

const Experience = () => (
  <Section id="experience" title="Experience">
    <ol className="divide-y divide-rule border-y border-rule">
      {personalData.experience.map((job) => (
        <li key={`${job.company}-${job.period}`} data-reveal className="grid gap-2 py-8 md:grid-cols-12 md:gap-8">
          <p className="num text-sm text-graphite md:col-span-3 md:pt-1.5">{job.period}</p>
          <div className="md:col-span-9">
            <h3 className="text-xl font-normal tracking-tight md:text-2xl">{job.title}</h3>
            <p className="mt-1 text-[15px] text-graphite">
              {job.company}
              {job.type && <span>, {job.type.toLowerCase()}</span>}
            </p>
            <ul className="mt-4 max-w-[66ch] list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-ink/80 marker:text-graphite/60">
              {job.description.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </li>
      ))}
    </ol>
  </Section>
);

export default Experience;
