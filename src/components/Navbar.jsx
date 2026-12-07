import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { personalData } from '../data/personalData';

// Each link takes the accent colour of its section when active.
const navItems = [
  { name: 'Work', id: 'work', active: 'bg-[#2340C8]/10 text-[#2340C8]' },
  { name: 'Research', id: 'research', active: 'bg-[#6A3BC4]/10 text-[#6A3BC4]' },
  { name: 'Experience', id: 'experience', active: 'bg-[#0B7480]/10 text-[#0B7480]' },
  { name: 'Background', id: 'background', active: 'bg-[#B5306A]/10 text-[#B5306A]' },
  { name: 'Contact', id: 'contact', active: 'bg-[#2340C8]/10 text-[#2340C8]' }
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState('');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      // Near the top, no section is active.
      if (window.scrollY < 200) setActive('');
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    navItems.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => e.key === 'Escape' && setIsOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen]);

  const linkClass = (item) =>
    `rounded-full px-3 py-1.5 transition-colors ${
      active === item.id ? `${item.active} font-medium` : 'text-graphite hover:bg-ink/5 hover:text-ink'
    }`;

  const solid = scrolled || isOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        solid ? 'bg-white/75 shadow-[0_6px_24px_-12px_rgba(35,64,200,0.25)] backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <nav className="page flex h-16 items-center justify-between" aria-label="Main">
        <a href="#top" className="flex items-center gap-2.5 font-serif text-lg tracking-tight">
          <span
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#2340C8] to-[#6A3BC4] font-serif text-base text-white shadow-sm"
            aria-hidden="true"
          >
            S
          </span>
          {personalData.name}
        </a>

        <div className="hidden items-center gap-1 text-sm md:flex">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={linkClass(item)}
              aria-current={active === item.id ? 'true' : undefined}
            >
              {item.name}
            </a>
          ))}
          <a
            href={personalData.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="btn ml-3 bg-gradient-to-r from-[#2340C8] to-[#6A3BC4] py-1.5 text-white shadow-sm transition-opacity hover:opacity-90"
          >
            Résumé
          </a>
        </div>

        <button
          type="button"
          className="-mr-2 rounded-lg p-2 text-ink hover:bg-ink/5 md:hidden"
          onClick={() => setIsOpen((v) => !v)}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Accent line once the page has scrolled. */}
      <div
        className={`h-px bg-gradient-to-r from-[#2340C8]/60 via-[#6A3BC4]/60 to-[#0B7480]/60 transition-opacity duration-300 ${
          solid ? 'opacity-100' : 'opacity-0'
        }`}
        aria-hidden="true"
      />

      {isOpen && (
        <div id="mobile-menu" className="md:hidden">
          <ul className="page flex flex-col gap-1 py-4 text-base">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`block rounded-lg px-3 py-2.5 transition-colors ${
                    active === item.id ? `${item.active} font-medium` : 'text-graphite hover:bg-ink/5 hover:text-ink'
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href={personalData.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="btn w-full bg-gradient-to-r from-[#2340C8] to-[#6A3BC4] text-white"
              >
                Résumé (PDF)
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
};

export default Navbar;
