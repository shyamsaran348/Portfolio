import { useState } from 'react';
import { Check, Copy, Github, Linkedin, Phone } from 'lucide-react';
import { personalData } from '../data/personalData';

const Contact = () => {
  const { email, phone, linkedin, github } = personalData.contact;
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
    { label: 'LinkedIn', href: linkedin, Icon: Linkedin, external: true },
    { label: 'GitHub', href: github, Icon: Github, external: true },
    { label: phone, href: `tel:${phone.replace(/\s/g, '')}`, Icon: Phone }
  ];

  return (
    <footer id="contact" aria-labelledby="contact-title" className="bg-ink text-paper">
      <div className="page py-20 md:py-28">
        <h2 id="contact-title" className="text-3xl font-normal tracking-tight md:text-4xl">
          Get in touch
        </h2>
        <p className="mt-3 max-w-[52ch] text-paper/70">
          I’m looking for SDE and ML engineering roles starting 2027, and I’m happy to talk about research
          collaborations. Email is the best way to reach me.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3">
          <a
            href={`mailto:${email}`}
            className="break-all font-serif text-3xl tracking-tight underline decoration-paper/30 underline-offset-[6px] transition-colors hover:decoration-paper sm:text-4xl md:text-5xl"
          >
            {email}
          </a>
          <button
            type="button"
            onClick={copyEmail}
            className="inline-flex items-center gap-1.5 rounded-md border border-paper/25 px-3 py-1.5 text-sm text-paper/80 transition-colors hover:border-paper hover:text-paper focus-visible:outline-paper"
          >
            {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
            <span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
          </button>
        </div>

        <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-[15px]">
          {channels.map(({ label, href, Icon, external }) => (
            <li key={label}>
              <a
                href={href}
                {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
                className="inline-flex items-center gap-2 text-paper/80 transition-colors hover:text-paper"
              >
                <Icon size={16} aria-hidden="true" />
                {label}
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-20 flex flex-col justify-between gap-2 border-t border-paper/15 pt-6 text-sm text-paper/50 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {personalData.name}
          </p>
          <p>{personalData.location}</p>
        </div>
      </div>
    </footer>
  );
};

export default Contact;
