const TEXT = 'Software is only useful if people can *trust* it. So I write the *spec* first, *test* what I build, and show where the *answers* come from.';

// Words light up as they scroll into view (see effects.js); *starred* words are ruby
export default function Tagline() {
  return (
    <section aria-label="What I care about" className="mx-auto max-w-6xl px-4 py-24 md:px-8">
      <p className="max-w-[680px] heading-2">
        {TEXT.split(' ').flatMap((word, i) => [
          i > 0 && ' ',
          <span key={i} className={word.startsWith('*') ? 'word key' : 'word'}>{word.replaceAll('*', '')}</span>,
        ])}
      </p>
    </section>
  );
}
