import { Fragment } from 'react';

const LOOKING_FOR = ['Open to placements', 'Summer 2027', 'Software engineering', 'AI and ML', 'Cyber security', 'Identity and access', 'London'];
const TECH = ['Python', 'Java', 'TypeScript', 'Next.js', 'FastAPI', 'RAG', 'Microsoft Entra', 'Defender', 'Power Automate', 'ChromaDB', 'Ollama', 'Flask', 'JUnit', 'PyTest', 'Figma'];

// The list is rendered twice so the tape can loop without a gap
function Tape({ items, direction, className }) {
  return (
    <div className={className}>
      <div className="tape-track flex w-max" data-marquee={direction}>
        {[false, true].map((copy) => (
          <ul key={String(copy)} className="flex shrink-0 items-center gap-8 px-4 py-3 title-2" aria-hidden={copy || undefined}>
            {items.map((item) => <Fragment key={item}><li>{item}</li><li aria-hidden="true">✦</li></Fragment>)}
          </ul>
        ))}
      </div>
    </div>
  );
}

export default function Tapes() {
  return (
    <section aria-label="Tech I use and what I'm looking for" className="relative overflow-hidden py-16">
      <Tape items={LOOKING_FOR} direction={-1} className="relative -left-[5%] w-[110%] rotate-2 bg-wine text-silver" />
      <Tape items={TECH} direction={1} className="relative z-10 -left-[5%] -mt-8 w-[110%] -rotate-2 bg-ruby text-white shadow-xl shadow-black/20" />
    </section>
  );
}
