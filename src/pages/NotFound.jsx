import { personalData } from '../data/personalData';

// Served by the host for unknown URLs (dist/404.html). Static HTML, no JavaScript.
const NotFound = () => (
  <main id="main" className="hero-bg relative min-h-screen overflow-hidden">
    <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
    <div className="page relative flex min-h-screen flex-col justify-center py-24">
      <p className="num text-sm font-medium text-graphite">404</p>
      <h1 className="mt-4 text-4xl font-normal tracking-tight md:text-6xl">This page doesn’t exist.</h1>
      <p className="mt-5 max-w-[52ch] leading-relaxed text-ink/80">
        The link may be old, or the address mistyped. Everything on this site starts from the homepage.
      </p>
      <p className="mt-9 flex flex-wrap gap-3">
        <a href="/" className="btn-primary">
          Go to the homepage
        </a>
        <a href="/#work" className="btn-secondary">
          See selected work
        </a>
      </p>
      <p className="mt-16 text-sm text-graphite">{personalData.name}</p>
    </div>
  </main>
);

export default NotFound;
