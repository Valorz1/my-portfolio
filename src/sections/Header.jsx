import { useEffect, useRef, useState } from 'react';
import { Icon } from '../components/ui.jsx';

const LINKS = [
  { id: 'work', label: 'Work', number: '01' },
  { id: 'skills', label: 'Skills', number: '02' },
  { id: 'experience', label: 'Experience', number: '04' },
  { id: 'faq', label: 'FAQ', number: '05' },
  { id: 'contact', label: 'Contact', number: '06' },
];

export default function Header({ dark, onToggleTheme }) {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState(null);
  const menuButton = useRef(null);
  const close = () => setOpen(false);
  const tabIndex = open ? 0 : -1;

  // Highlight the section in the middle of the screen
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) setCurrent(entry.target.id); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['top', ...LINKS.map((link) => link.id)].forEach((id) => observer.observe(document.getElementById(id)));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia('(min-width: 768px)');
    const onKey = (e) => { if (e.key === 'Escape') { close(); menuButton.current.focus(); } };
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKey);
    desktop.addEventListener('change', close);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKey);
      desktop.removeEventListener('change', close);
    };
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4">
        <nav aria-label="Main" className="flex items-center gap-1 rounded-2xl border border-line bg-[var(--nav)] p-2 backdrop-blur-xl">
          <a href="#top" className="flex h-10 items-center rounded-lg px-3 title-3 font-semibold tracking-tight transition duration-300 ease-base hover:bg-surface-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ruby" aria-label="Parmbir Singh Nandha, back to top">P<span className="text-ruby">/</span>N</a>

          <ul className="hidden items-center gap-1 md:flex">
            {LINKS.map(({ id, label }) => (
              <li key={id}>
                <a href={`#${id}`} aria-current={current ? current === id : undefined} className="block rounded-lg px-3 py-2 title-4 text-muted transition duration-300 ease-base hover:bg-surface-2 hover:text-fg aria-[current=true]:bg-surface-2 aria-[current=true]:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ruby">{label}</a>
              </li>
            ))}
          </ul>

          <button type="button" onClick={onToggleTheme} className="grid h-10 w-10 place-items-center rounded-lg text-muted transition duration-300 ease-base hover:bg-surface-2 hover:text-ruby active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ruby" aria-label={`Switch to ${dark ? 'light' : 'dark'} theme`}>
            <Icon name="moon" className="text-xl dark:hidden" />
            <Icon name="sun" className="hidden text-xl dark:block" />
          </button>

          <a href="assets/Parmbir-Nandha-CV.pdf" download className="btn btn-primary hidden items-center gap-2 rounded-lg px-3 py-2 button-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ruby focus-visible:ring-offset-2 focus-visible:ring-offset-bg md:inline-flex">
            <Icon name="download-simple" className="bounce" />CV
          </a>

          <button ref={menuButton} type="button" onClick={() => setOpen(!open)} className="relative h-10 w-10 rounded-lg text-fg transition duration-300 ease-base hover:bg-surface-2 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ruby md:hidden" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="menu">
            <span className="bar bar-1" aria-hidden="true" />
            <span className="bar bar-2" aria-hidden="true" />
          </button>
        </nav>
      </header>

      {/* Mobile menu: full height panel */}
      <div id="menu" className={`fixed inset-0 z-40 bg-[var(--panel)] backdrop-blur-2xl md:hidden${open ? ' open' : ''}`} aria-hidden={!open}>
        <nav aria-label="Mobile" className="flex h-full flex-col justify-center px-6">
          <ul className="flex flex-col gap-2">
            {LINKS.map(({ id, label, number }, i) => (
              <li key={id} className="menu-item" style={{ '--i': i }}>
                <a href={`#${id}`} onClick={close} tabIndex={tabIndex} className="flex items-baseline gap-3 rounded-lg py-2 heading-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ruby"><span className="font-mono caption-4 text-ruby">{number}</span>{label}</a>
              </li>
            ))}
          </ul>
          <div className="menu-item mt-8" style={{ '--i': LINKS.length }}>
            <a href="assets/Parmbir-Nandha-CV.pdf" download onClick={close} tabIndex={tabIndex} className="btn btn-primary inline-flex items-center gap-2 rounded-xl px-3 py-2 button-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ruby focus-visible:ring-offset-2 focus-visible:ring-offset-bg">
              <Icon name="download-simple" className="text-lg" />Download my CV
            </a>
          </div>
        </nav>
      </div>
    </>
  );
}
