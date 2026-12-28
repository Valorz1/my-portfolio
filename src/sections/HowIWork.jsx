export default function HowIWork() {
  return (
    <section aria-labelledby="how-heading" className="border-t border-line">
      <div className="mx-auto max-w-6xl px-4 py-16 md:px-8 md:py-24">
        <div data-reveal className="max-w-[680px]">
          <p className="eyebrow text-subtle"><span className="text-ruby">03</span> / <span data-scramble>How I work</span></p>
          <h2 id="how-heading" className="mt-3 heading-3">Three habits I bring to every project</h2>
        </div>
        <ol className="mt-12 grid gap-6 md:grid-cols-3">
          <li data-reveal className="rounded-2xl border border-line p-6">
            <span className="font-mono heading-3 text-ruby">[01]</span>
            <h3 className="mt-4 heading-6">Spec it first</h3>
            <p className="mt-2 body-3 text-muted">I wrote a 35 requirement spec for Spybot and built every one. Knowing what "done" means keeps a project honest.</p>
          </li>
          <li data-reveal className="rounded-2xl border border-line p-6">
            <span className="font-mono heading-3 text-ruby">[02]</span>
            <h3 className="mt-4 heading-6">Test as I build</h3>
            <p className="mt-2 body-3 text-muted">JUnit for Java, PyTest for Python. The UK Tick Tracker backend has 56 automated tests, and NetValor's back end runs its tests in GitHub Actions whenever its code changes, so changes don't quietly break things.</p>
          </li>
          <li data-reveal className="rounded-2xl border border-line p-6">
            <span className="font-mono heading-3 text-ruby">[03]</span>
            <h3 className="mt-4 heading-6">Make it easy to check</h3>
            <p className="mt-2 body-3 text-muted">The Archive cites the documents behind every answer, and HookLine lists the reasons behind every verdict. People should be able to see why.</p>
          </li>
        </ol>
      </div>
    </section>
  );
}
