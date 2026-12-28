import { Question } from '../components/ui.jsx';

export default function Faq() {
  return (
    <section id="faq" className="scroll-mt-24 border-t border-line">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 md:px-8 md:py-24 lg:grid-cols-[1fr_2fr]">
        <div data-reveal>
          <p className="eyebrow text-subtle"><span className="text-ruby">05</span> / <span data-scramble>FAQ</span></p>
          <h2 className="mt-3 heading-3">Questions recruiters usually ask</h2>
        </div>
        <div data-reveal className="divide-y divide-line border-y border-line">
          <Question q="When can you start a placement?">
            I'm looking for a 12 month placement starting in summer 2027.
          </Question>
          <Question q="Which areas are you interested in?">
            Software engineering, AI and cyber security. I'm especially interested in security operations and identity and access management, and I'm building my software and machine learning experience through projects like NetValor and The Archive.
          </Question>
          <Question q="Where are you based?">
            London. I'm happy to commute or relocate for the right placement.
          </Question>
          <Question q="Which languages are you strongest in?">
            Python and Java, and I'm familiar with C++, SQL and JavaScript. Python is the one I reach for first, and Java is where I've done the most structured testing. I'm learning TypeScript, React and Next.js, which I've used on Rotara's front end.
          </Question>
          <Question q="Do you write tests?">
            Yes. Spybot had JUnit tests and a hardware test plan, the UK Tick Tracker backend has 56 tests written with PyTest, NetValor's back end runs its tests in GitHub Actions whenever back end code changes, and HookLine measures its own detection accuracy with automated batch tests.
          </Question>
          <Question q="Have you worked in a professional team?">
            Yes. I was an Information Security Intern at SCS Railways from June to August 2026. I supported a passwordless rollout to about 1,000 staff, configured conditional access in Microsoft Entra ID and investigated suspicious sign ins with Defender. I then completed a virtual AI/ML programme (simulation) with ArithMatrix in September and October 2026.
          </Question>
          <Question q="What do you do outside your degree?">
            I co-founded Brunel's Cyber Security Society and I'm its Treasurer, I designed the society's website in Figma and built it in HTML, CSS and JavaScript with support from two committee members, I lead and co-lead weekly sessions for first year students as a PAL Leader, and I've been appointed as a Widening Access Student Ambassador.
          </Question>
          <Question q="What is your degree result so far?">
            I finished Year 1 of BSc (Hons) Computer Science at Brunel University of London with an average equivalent to a 2:1 (provisional), including an A* in Software Implementation and an A+ in Software Design. I'm aiming for a First.
          </Question>
          <Question q="Can I see your code?">
            Most of my projects are public on <a href="https://github.com/Valorz1" target="_blank" rel="noopener" className="rounded text-fg underline decoration-ruby underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ruby">GitHub</a>.
          </Question>
          <Question q="Are you open to hackathons and side projects?">
            Yes. I led a team of six at NASA Space Apps 2026 to build Rotara, which was named a Global Nominee, and I led the UI/UX design for a team of four at the Hillingdon x Brunel Hackathon 2026, where we presented our project, ReportHub, to judges from Hillingdon Council, Microsoft, Brunel and ICS.AI. I'm always up for the next one. Send me a message.
          </Question>
        </div>
      </div>
    </section>
  );
}
