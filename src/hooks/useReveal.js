import { useEffect } from 'react';

// Gaps shrink as the group goes on, so a batch reads as a wave, not a metronome.
// Items past the sixth arrive with the last one.
const DELAYS = [0, 80, 140, 185, 220, 245];

// Adds .is-visible to every [data-reveal] element once it scrolls into view.
const useReveal = () => {
  useEffect(() => {
    const elements = document.querySelectorAll('[data-reveal]');
    if (!('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              a.boundingClientRect.top - b.boundingClientRect.top ||
              a.boundingClientRect.left - b.boundingClientRect.left
          )
          .forEach((entry, i) => {
            entry.target.style.setProperty('--d', `${DELAYS[Math.min(i, DELAYS.length - 1)]}ms`);
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
};

export default useReveal;
