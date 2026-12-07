const Section = ({ id, title, intro, tinted = false, children }) => (
  <section
    id={id}
    aria-labelledby={`${id}-title`}
    className={`py-16 md:py-24 ${tinted ? 'bg-mist' : 'border-t border-rule'}`}
  >
    <div className="page grid gap-10 lg:grid-cols-12">
      <header className="lg:col-span-3">
        <div className="lg:sticky lg:top-28" data-reveal>
          <h2 id={`${id}-title`} className="text-3xl font-normal tracking-tight md:text-4xl">
            {title}
          </h2>
          {intro && <p className="mt-3 max-w-xs text-sm leading-relaxed text-graphite">{intro}</p>}
        </div>
      </header>
      <div className="lg:col-span-9">{children}</div>
    </div>
  </section>
);

export default Section;
