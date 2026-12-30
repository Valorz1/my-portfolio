import { useEffect, useState } from 'react';
import { reducedMotion } from '../effects.js';
import { projects } from '../projects.js';
import { Icon, Tags } from '../components/ui.jsx';

const FILTERS = [['all', 'All'], ['ai', 'AI'], ['security', 'Security'], ['backend', 'Backend'], ['java', 'Java and C++'], ['design', 'Design']];
const matches = (project, filter) => filter === 'all' || project.tags.includes(filter);
const count = (filter) => projects.filter((project) => matches(project, filter)).length;

function ProjectCard({ project }) {
  const { title, name = title, label, art, image, text, quote, tech, href } = project;
  const github = href?.startsWith('https://github.com');
  return (
    <article className="card flex h-full flex-col rounded-2xl border border-line bg-surface p-2" data-tilt>
      <div className="tile relative flex h-40 items-center justify-center overflow-hidden rounded-lg bg-surface-2 text-subtle">
        {image
          ? <img src={image.src} width="1440" height="900" loading="lazy" decoding="async" className={`shot absolute inset-0 h-full w-full object-cover ${image.position}`} alt={image.alt} />
          : <pre className="ascii font-mono caption-5" aria-hidden="true">{art}</pre>}
        {label && <span className={`tile-label absolute right-2 top-2 rounded-md border border-line px-2 py-0.5 caption-4 ${image ? 'bg-[var(--nav)] text-fg backdrop-blur' : 'text-muted'}`}>{label}</span>}
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="heading-6">{title}</h3>
        <p className="mt-2 body-6 text-muted">{text}</p>
        {quote && <p className="mt-3 flex gap-2 body-6 text-fg"><Icon fill name="quotes" className="mt-0.5 shrink-0 text-ruby" /><span>{quote}</span></p>}
        <Tags label="Tech used" items={tech} />
        {href && (
          <a href={href} target="_blank" rel="noopener" className="btn mt-auto inline-flex items-center gap-2 self-start rounded-lg pt-6 button-sm hover:text-ruby focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ruby">
            <Icon name={github ? 'github-logo' : 'globe'} className="text-lg" />{github ? 'View code' : `Visit ${new URL(href).host}`}<span className="sr-only">{github && ` for ${name}`} (opens in a new tab)</span><Icon name="arrow-right" className="nudge-right" />
          </a>
        )}
      </div>
    </article>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState(null); // null until a filter is used
  const [previous, setPrevious] = useState('all'); // still on screen while it fades out
  const [entered, setEntered] = useState(true);
  const active = filter ?? 'all';

  function choose(next) {
    if (next === active) return;
    setPrevious(active);
    setFilter(next);
    setEntered(false);
  }

  useEffect(() => {
    if (filter === null) return;
    // Two frames, so new cards are painted faded out before they fade in
    let raf = requestAnimationFrame(() => { raf = requestAnimationFrame(() => setEntered(true)); });
    const timer = setTimeout(() => setPrevious(filter), reducedMotion() ? 0 : 350);
    return () => { cancelAnimationFrame(raf); clearTimeout(timer); };
  }, [filter]);

  return (
    <section id="work" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-16 md:px-8 md:py-24">
      <div data-reveal className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-[680px]">
          <p className="eyebrow text-subtle"><span className="text-ruby">01</span> / <span data-scramble>Selected work</span></p>
          <h2 className="mt-3 heading-3">Twelve projects, from security tools to a chess engine</h2>
          <p className="mt-4 body-3 text-muted">Each one taught me something I now use by default: test early, keep the scope honest, and make the output easy to check.</p>
        </div>
        <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
          {FILTERS.map(([id, label]) => (
            <button key={id} type="button" onClick={() => choose(id)} aria-pressed={active === id} className="filter-btn btn inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 button-sm hover:border-ruby focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ruby">{label} <span className="count caption-4 text-subtle">{count(id)}</span></button>
          ))}
        </div>
      </div>
      <p className="sr-only" role="status" aria-live="polite">{filter && `Showing ${count(filter)} projects`}</p>

      <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => {
          const match = matches(project, active);
          const wasShown = matches(project, previous);
          const out = !match || (!entered && !wasShown);
          const className = ['proj', project.span, filter && 'is-in', out && 'is-out'].filter(Boolean).join(' ');
          return <li key={project.title} data-reveal className={className} hidden={!match && !wasShown}><ProjectCard project={project} /></li>;
        })}
      </ul>

      <div data-reveal className="mt-12 flex justify-center">
        <a href="https://github.com/Valorz1" target="_blank" rel="noopener" data-magnetic className="btn btn-fill inline-flex items-center gap-2 rounded-xl border border-line px-3 py-2 button-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ruby focus-visible:ring-offset-2 focus-visible:ring-offset-bg">
          <Icon name="github-logo" className="text-lg" />More on my GitHub<span className="sr-only"> (opens in a new tab)</span><Icon name="arrow-up-right" className="nudge-right" />
        </a>
      </div>
    </section>
  );
}
