import { Icon } from '../components/ui.jsx';

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-6xl px-4 pt-16 md:px-8">
        <p className="sr-only">Parmbir Singh Nandha</p>
        <div id="banner-wrap" className="overflow-hidden" aria-hidden="true">
          <pre id="banner" className="inline-block origin-top-left font-mono text-sm leading-5 text-ruby">{String.raw`██████╗  █████╗ ██████╗ ███╗   ███╗██████╗ ██╗██████╗
██╔══██╗██╔══██╗██╔══██╗████╗ ████║██╔══██╗██║██╔══██╗
██████╔╝███████║██████╔╝██╔████╔██║██████╔╝██║██████╔╝
██╔═══╝ ██╔══██║██╔══██╗██║╚██╔╝██║██╔══██╗██║██╔══██╗
██║     ██║  ██║██║  ██║██║ ╚═╝ ██║██████╔╝██║██║  ██║
╚═╝     ╚═╝  ╚═╝╚═╝  ╚═╝╚═╝     ╚═╝╚═════╝ ╚═╝╚═╝  ╚═╝`}</pre>
        </div>
      </div>
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 md:flex-row md:items-center md:justify-between md:px-8">
        <p className="caption-5 text-subtle">© 2026 Parmbir Singh Nandha · London</p>
        <p id="privacy" className="caption-5 text-subtle">Privacy: this site sets no cookies and runs no tracking. Your theme choice is saved only in your browser.</p>
        <a href="#top" className="inline-flex items-center gap-1 self-start rounded caption-4 text-muted transition duration-300 ease-base hover:text-ruby focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ruby md:self-auto">Back to top<Icon name="arrow-up" /></a>
      </div>
    </footer>
  );
}
