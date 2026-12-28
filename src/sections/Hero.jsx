import { Icon } from '../components/ui.jsx';
import Field from '../components/Field.jsx';
import Terminal from '../components/Terminal.jsx';

export default function Hero({ dark }) {
  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden">
      <Field dark={dark} />
      <div className="relative mx-auto grid w-full max-w-6xl grid-cols-[minmax(0,1fr)] items-center gap-12 px-4 pb-16 pt-24 md:px-8 lg:grid-cols-[minmax(0,1fr)_440px] lg:gap-16">
        <div>
          <h1 className="rise max-w-[680px] heading-1" style={{ '--d': 1 }}>
            <span className="hero-gradient">I build software<br />you can </span><span className="text-ruby">trust.</span>
          </h1>
          <p className="rise mt-6 max-w-[680px] body-7 text-muted" style={{ '--d': 2 }}>I'm Parmbir Singh Nandha, a second year Computer Science student at Brunel University of London. I spent last summer on identity and access security for HS2's London tunnels. In my own time I build across software, AI and security, from HookLine, a phishing analyser that caught 48 of 50 real phishing emails, to a RAG chatbot that runs on my own machine.</p>
          <div className="rise mt-8 flex flex-wrap items-center gap-3" style={{ '--d': 3 }}>
            <a href="assets/Parmbir-Nandha-CV.pdf" download data-magnetic className="btn btn-primary inline-flex items-center gap-2 rounded-xl px-3 py-2 button-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ruby focus-visible:ring-offset-2 focus-visible:ring-offset-bg"><Icon name="download-simple" className="bounce text-lg" />Download my CV</a>
            <a href="#work" data-magnetic className="btn btn-fill inline-flex items-center gap-2 rounded-xl border border-line bg-[var(--nav)] px-3 py-2 button-md backdrop-blur focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ruby focus-visible:ring-offset-2 focus-visible:ring-offset-bg">See my work<Icon name="arrow-down" className="nudge-down text-lg" /></a>
          </div>
          <p className="rise mt-8 flex items-center gap-2 caption-1 text-muted" style={{ '--d': 4 }}><Icon name="shield-check" className="text-lg text-ruby" />Information Security Intern at SCS Railways, summer 2026</p>
        </div>
        <div className="rise rounded-2xl border border-line bg-surface p-2 shadow-2xl shadow-black/20" style={{ '--d': 3 }}>
          <div className="flex items-center justify-between px-3 py-2">
            <div className="flex gap-2" aria-hidden="true">
              <span className="h-3 w-3 rounded-full bg-ruby" />
              <span className="h-3 w-3 rounded-full bg-wine" />
              <span className="h-3 w-3 rounded-full bg-silver" />
            </div>
            <span className="font-mono caption-5 text-subtle">parmbir@brunel: ~</span>
          </div>
          <p className="sr-only">Terminal showing Parmbir Singh Nandha, a Computer Science student at Brunel University of London, and the files in HookLine's analyser package: checks, domains, jobs, observables, parser, pipeline, verdict and virustotal.</p>
          <Terminal />
        </div>
      </div>
      <a href="#highlights" className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 rounded-lg p-2 font-mono caption-5 text-subtle transition duration-300 ease-base hover:text-ruby focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ruby lg:flex" aria-label="Scroll to highlights">scroll<Icon name="arrow-down" className="cue text-lg" /></a>
    </section>
  );
}
