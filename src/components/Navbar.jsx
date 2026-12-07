import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { personalData } from '../data/personalData';

const navItems = [
  { name: 'Work', id: 'work' },
  { name: 'Research', id: 'research' },
  { name: 'Experience', id: 'experience' },
  { name: 'Background', id: 'background' },
  { name: 'Contact', id: 'contact' }
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState('');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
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
    if (!isOpen) return;
    const onKey = (e) => e.key === 'Escape' && setIsOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen]);

  const linkClass = (id) =>
    `transition-colors ${active === id ? 'text-ink' : 'text-graphite hover:text-ink'}`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b transition-colors duration-300 ${
        scrolled || isOpen ? 'border-rule bg-paper/85 backdrop-blur-md' : 'border-transparent bg-transparent'
      }`}
    >
      <nav className="page flex h-16 items-center justify-between" aria-label="Main">
        <a href="#top" className="font-serif text-lg tracking-tight">
          {personalData.name}
        </a>

        <div className="hidden items-center gap-8 text-sm md:flex">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={linkClass(item.id)}
              aria-current={active === item.id ? 'true' : undefined}
            >
              {item.name}
            </a>
          ))}
          <a href={personalData.resume} target="_blank" rel="noopener noreferrer" className="btn-secondary py-1.5">
            Résumé
          </a>
        </div>

        <button
          type="button"
          className="-mr-2 p-2 text-ink md:hidden"
          onClick={() => setIsOpen((v) => !v)}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {isOpen && (
        <div id="mobile-menu" className="md:hidden">
          <ul className="page flex flex-col pb-4 text-base">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`block py-3 ${linkClass(item.id)}`}
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </a>
              </li>
            ))}
            <li>
              <a href={personalData.resume} target="_blank" rel="noopener noreferrer" className="block py-3 text-cobalt">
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
