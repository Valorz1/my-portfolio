const HIGHLIGHTS = [
  { value: <span data-count="1000" data-prefix="~">~1,000</span>, text: 'Staff in the passwordless rollout I supported, including writing the passkey setup guide' },
  { value: <span data-count="96" data-suffix="%">96%</span>, text: 'Of 50 real phishing emails caught by HookLine, and all 30 safe test emails passed' },
  { value: <span data-count="56">56</span>, text: 'Automated tests on the UK Tick Tracker backend' },
  { value: <span data-scramble>A*</span>, text: 'Spybot grade, with all 35 requirements from my spec built' },
];

export default function Highlights() {
  return (
    <section id="highlights" aria-label="Highlights" className="scroll-mt-24">
      <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-4 py-12 md:grid-cols-4 md:px-8">
        {HIGHLIGHTS.map(({ value, text }) => (
          <div key={text} data-reveal className="flex flex-col-reverse border-l-2 border-ruby pl-4">
            <dt className="mt-2 body-6 text-muted">{text}</dt>
            <dd className="heading-3 tabular-nums">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
