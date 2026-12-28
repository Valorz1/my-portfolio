import { useEffect, useState } from 'react';
import { reducedMotion } from '../effects.js';

const FILES = ['__init__', 'checks', 'domains', 'jobs', 'observables', 'parser', 'pipeline', 'verdict', 'virustotal'];
const LINES = [
  { command: 'whoami' },
  { text: 'parmbir singh nandha', className: 't-str' },
  { text: 'cs @ brunel university of london', className: 't-mut' },
  { command: 'cd hookline && tree analyser' },
  { text: 'analyser', className: 't-str' },
  ...FILES.map((file, i) => ({ branch: i === FILES.length - 1 ? '└──' : '├──', text: ` ${file}.py` })),
  { text: '\u00a0' },
  { text: '0 directories, 9 files', className: 't-mut' },
  { command: '' },
];

function Line({ line, typed, cursor }) {
  if (line.command !== undefined) {
    return <><span className="t-ruby">❯</span> {line.command.slice(0, typed)}{cursor && <span className="cursor" />}</>;
  }
  return <>{line.branch && <span className="t-mut">{line.branch}</span>}<span className={line.className}>{line.text}</span></>;
}

export default function Terminal() {
  // null shows the finished terminal: before JavaScript loads, and with reduced motion
  const [step, setStep] = useState(null);
  const last = LINES.length - 1;

  useEffect(() => {
    if (!reducedMotion()) setStep({ line: -1, typed: 0 });
  }, []);

  useEffect(() => {
    if (!step || step.line === last) return;
    const { line, typed } = step;
    const command = LINES[line]?.command;
    const typing = command && typed < command.length;
    const delay = line < 0 ? 700 : typing ? 40 + Math.random() * 50 : command ? 380 : 70;
    const timer = setTimeout(() => setStep(typing ? { line, typed: typed + 1 } : { line: line + 1, typed: 0 }), delay);
    return () => clearTimeout(timer);
  }, [step, last]);

  return (
    <div className="relative overflow-hidden rounded-lg bg-bg p-4 font-mono text-xs sm:p-6 sm:text-sm" aria-hidden="true">
      {/* Always rendered, so the box keeps its full height while the live copy types */}
      <pre className="whitespace-pre" style={{ visibility: step ? 'hidden' : 'visible' }}>
        {LINES.map((line, i) => <div key={i}><Line line={line} cursor={i === last} /></div>)}
      </pre>
      {step && (
        <pre className="absolute inset-0 whitespace-pre p-4 sm:p-6">
          {LINES.slice(0, step.line + 1).map((line, i) => (
            <div key={i} className="t-line"><Line line={line} typed={i === step.line ? step.typed : undefined} cursor={i === step.line} /></div>
          ))}
        </pre>
      )}
    </div>
  );
}
