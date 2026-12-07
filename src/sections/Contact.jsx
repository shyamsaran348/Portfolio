import { useState } from 'react';
import { Check, Copy, Download, Github, Linkedin } from 'lucide-react';
import { personalData } from '../data/personalData';
import { formatDate, yearOf } from '../data/format';

/* global __SITE_UPDATED__ */

const Contact = () => {
  const { email, linkedin, github } = personalData.contact;
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  const channels = [
    { label: 'LinkedIn', detail: 'Connect', href: linkedin, Icon: Linkedin, tone: 'bg-[#8EA2FF]/20 text-[#B8C5FF]', external: true },
    { label: 'GitHub', detail: 'See the code', href: github, Icon: Github, tone: 'bg-[#B9A0FF]/20 text-[#D4C4FF]', external: true },
    { label: 'Résumé', detail: 'Download PDF', href: personalData.resume, Icon: Download, tone: 'bg-[#F59BC0]/20 text-[#F8BCD4]', download: true }
  ];

  return (
    <footer id="contact" aria-labelledby="contact-title" className="contact-bg relative overflow-hidden text-white">
      <div className="contact-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="page relative py-20 md:py-28">
        <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-sm text-white/85 backdrop-blur-sm">
          <span className="h-2 w-2 rounded-full bg-[#5EE0C4]" aria-hidden="true" />
          Open to roles from 2027
        </p>
        <h2 id="contact-title" className="mt-6 text-4xl font-normal tracking-tight md:text-5xl">
          Get in touch
        </h2>
        <p className="mt-4 max-w-[52ch] text-white/75">
          I’m looking for SDE and ML engineering roles starting 2027, and I’m happy to talk about research
          collaborations. Email is the best way to reach me.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3">
          <a
            href={`mailto:${email}`}
            className="break-all font-serif text-3xl tracking-tight underline decoration-[#B9A0FF]/50 underline-offset-[8px] transition-colors hover:decoration-[#B9A0FF] sm:text-4xl md:text-5xl"
          >
            {email}
          </a>
          <button
            type="button"
            onClick={copyEmail}
            className="press inline-flex h-11 items-center gap-1.5 rounded-md border border-white/20 bg-white/10 px-4 text-sm text-white/85 backdrop-blur-sm transition-colors hover:bg-white/20 hover:text-white focus-visible:outline-white"
          >
            {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
            <span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
          </button>
        </div>

        <ul className="mt-12 grid gap-3 sm:grid-cols-3">
          {channels.map(({ label, detail, href, Icon, tone, external, download }) => (
            <li key={label}>
              <a
                href={href}
                {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
                {...(download && { download: true })}
                className="press flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.06] p-4 backdrop-blur-sm hover:border-white/25 hover:bg-white/[0.12] focus-visible:outline-white"
              >
                <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${tone}`} aria-hidden="true">
                  <Icon size={18} />
                </span>
                <span className="min-w-0">
                  <span className="block font-medium">{label}</span>
                  <span className="block truncate text-sm text-white/65">{detail}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-20 flex flex-col justify-between gap-2 border-t border-white/15 pt-6 text-sm text-white/55 sm:flex-row">
          <p>
            © {yearOf(__SITE_UPDATED__)} {personalData.name}
          </p>
          <p>
            {personalData.location} · Updated{' '}
            <time dateTime={__SITE_UPDATED__}>{formatDate(__SITE_UPDATED__)}</time>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Contact;
