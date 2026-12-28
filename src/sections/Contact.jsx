import { useState } from 'react';
import { Icon } from '../components/ui.jsx';

const EMAIL = 'nparmbir1@gmail.com';

export default function Contact() {
  const [status, setStatus] = useState('');
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setStatus(`Email copied: ${EMAIL}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setStatus(`Couldn't copy automatically. My email is ${EMAIL}.`);
    }
  }

  return (
    <section id="contact" className="scroll-mt-24 border-t border-line">
      <div className="mx-auto max-w-6xl px-4 py-16 md:px-8 md:py-24">
        <div data-reveal className="relative overflow-hidden rounded-3xl bg-wine p-8 text-white md:p-16">
          <pre className="ascii pointer-events-none absolute right-8 top-1/2 hidden -translate-y-1/2 font-mono text-sm leading-5 text-silver opacity-40 lg:block" aria-hidden="true" data-ambient>{String.raw` +----------------------+
 |\                    /|
 | \                  / |
 |  \      ____      /  |
 |   \____/    \____/   |
 |                      |
 +----------------------+`}</pre>
          <p className="eyebrow text-silver"><span className="text-white">06</span> / <span data-scramble>Contact</span></p>
          <h2 className="relative mt-3 max-w-[680px] heading-3">Hiring placement students for summer 2027?</h2>
          <p className="relative mt-4 max-w-[560px] body-3 text-silver">My CV has the full picture. If you'd rather talk first, email me and I'll send whatever else you need.</p>
          <div className="relative mt-8 flex flex-wrap items-center gap-3">
            <a href="assets/Parmbir-Nandha-CV.pdf" download data-magnetic className="btn inline-flex items-center gap-2 rounded-xl bg-white px-3 py-2 text-wine button-md hover:bg-silver focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-wine"><Icon name="download-simple" className="bounce text-lg" />Download my CV</a>
            <button type="button" onClick={copyEmail} data-magnetic className="btn btn-fill inline-flex items-center gap-2 rounded-xl border border-silver px-3 py-2 text-white button-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-wine">
              <Icon name="copy" className="text-lg" />
              <span>{copied ? 'Copied' : 'Copy my email'}</span>
            </button>
          </div>
          <p className="relative mt-4 min-h-5 body-6 text-silver" role="status" aria-live="polite">{status}</p>
          <ul className="relative mt-4 flex flex-wrap gap-x-6 gap-y-3 body-5">
            <li>
              <a href={`mailto:${EMAIL}`} className="inline-flex items-center gap-2 rounded transition duration-300 ease-base hover:text-silver focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"><Icon name="envelope-simple" className="text-lg" />{EMAIL}</a>
            </li>
            <li>
              <a href="https://www.linkedin.com/in/parmbir-nandha" target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded transition duration-300 ease-base hover:text-silver focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"><Icon name="linkedin-logo" className="text-lg" />LinkedIn</a>
            </li>
            <li>
              <a href="https://github.com/Valorz1" target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded transition duration-300 ease-base hover:text-silver focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"><Icon name="github-logo" className="text-lg" />GitHub</a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
