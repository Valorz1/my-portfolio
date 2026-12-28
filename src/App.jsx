import { useEffect, useState } from 'react';
import { startEffects } from './effects.js';
import { Icon } from './components/ui.jsx';
import Contact from './sections/Contact.jsx';
import Experience from './sections/Experience.jsx';
import Faq from './sections/Faq.jsx';
import Footer from './sections/Footer.jsx';
import Header from './sections/Header.jsx';
import Hero from './sections/Hero.jsx';
import Highlights from './sections/Highlights.jsx';
import HowIWork from './sections/HowIWork.jsx';
import Projects from './sections/Projects.jsx';
import Skills from './sections/Skills.jsx';
import Tagline from './sections/Tagline.jsx';
import Tapes from './sections/Tapes.jsx';

export default function App() {
  const [dark, setDark] = useState(true);

  // The script in template.html applies the saved theme before first paint; read it back here
  useEffect(() => { setDark(document.documentElement.classList.contains('dark')); }, []);
  useEffect(() => startEffects(), []);

  function toggleTheme() {
    const next = !dark;
    document.documentElement.classList.toggle('dark', next);
    try { localStorage.setItem('theme', next ? 'dark' : 'light'); } catch { /* storage blocked: theme lasts for this visit */ }
    setDark(next);
  }

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-lg focus:bg-ruby focus:px-3 focus:py-2 focus:text-white button-sm">Skip to content</a>
      <div id="progress" className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-ruby" style={{ transform: 'scaleX(0)' }} aria-hidden="true" />
      <Header dark={dark} onToggleTheme={toggleTheme} />
      <main id="main" tabIndex={-1} className="focus:outline-none">
        <Hero dark={dark} />
        <Tapes />
        <Highlights />
        <Tagline />
        <Projects />
        <Skills />
        <HowIWork />
        <Experience />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <a id="to-top" href="#top" className="fixed bottom-6 right-6 z-30 grid h-12 w-12 place-items-center rounded-full bg-ruby text-white shadow-lg shadow-black/30 hover:bg-wine focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ruby focus-visible:ring-offset-2 focus-visible:ring-offset-bg" aria-label="Back to top" tabIndex={-1}>
        <Icon name="arrow-up" className="text-xl" />
      </a>
    </>
  );
}
