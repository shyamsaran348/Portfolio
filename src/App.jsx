import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import Projects from './sections/Projects';
import Publications from './sections/Publications';
import Experience from './sections/Experience';
import About from './sections/About';
import Contact from './sections/Contact';
import useReveal from './hooks/useReveal';

const App = () => {
  useReveal();
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <Projects />
        <Publications />
        <Experience />
        <About />
      </main>
      <Contact />
    </>
  );
};

export default App;
