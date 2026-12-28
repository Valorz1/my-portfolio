import { Certificate, Icon, Tags } from '../components/ui.jsx';

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 border-t border-line">
      <div className="mx-auto max-w-6xl px-4 py-16 md:px-8 md:py-24">
        <div data-reveal className="max-w-[680px]">
          <p className="eyebrow text-subtle"><span className="text-ruby">04</span> / <span data-scramble>Experience and leadership</span></p>
          <h2 className="mt-3 heading-3">Where I've put this into practice</h2>
        </div>
        <div id="timeline" className="relative mt-12 pl-8 md:pl-12">
          <div className="absolute bottom-0 left-2 top-0 w-0.5 rounded-full bg-line md:left-4" aria-hidden="true">
            <div id="timeline-fill" className="h-full w-full origin-top rounded-full bg-ruby" style={{ transform: 'scaleY(0)' }} />
          </div>
          <ol className="grid gap-6">
            <li data-reveal className="relative">
              <span className="tl-dot absolute top-8 h-3 w-3 rounded-full border-2 border-line bg-bg" aria-hidden="true" />
              <article className="grid gap-4 rounded-2xl border border-line bg-surface p-6 md:grid-cols-[200px_1fr] md:gap-8">
                <p className="font-mono caption-4 text-ruby">Sep to Oct 2026</p>
                <div>
                  <h3 className="heading-6">AI/ML virtual programme (simulation)</h3>
                  <p className="mt-1 title-4 text-muted">ArithMatrix Technologies</p>
                  <p className="mt-3 body-3 text-muted">Built three Python projects covering supervised, unsupervised and reinforcement learning.</p>
                  <ul className="mt-4 grid gap-3 body-3 text-muted">
                    <li className="flex gap-2">
                      <Icon name="check-circle" className="mt-1 shrink-0 text-ruby" />
                      <span><a href="https://github.com/Valorz1/AIML_3_CustomerSegmentation_byte" target="_blank" rel="noopener" className="rounded text-fg underline decoration-ruby underline-offset-4 transition duration-300 ease-base hover:text-ruby focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ruby">Customer segmentation</a> of 4,325 customers from 540,000+ transactions using RFM and K Means (k=4), which found 15.9% of customers generate 63.9% of revenue (£5.4M)</span>
                    </li>
                    <li className="flex gap-2">
                      <Icon name="check-circle" className="mt-1 shrink-0 text-ruby" />
                      <span><a href="https://github.com/Valorz1/AIML_2_SpamClassifier_byte" target="_blank" rel="noopener" className="rounded text-fg underline decoration-ruby underline-offset-4 transition duration-300 ease-base hover:text-ruby focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ruby">Spam classifier</a> using TF IDF and logistic regression: 98.84% accuracy and 93.89% recall, catching 123 of 131 spam messages with 4 false positives in 903</span>
                    </li>
                    <li className="flex gap-2">
                      <Icon name="check-circle" className="mt-1 shrink-0 text-ruby" />
                      <span><a href="https://github.com/Valorz1/AIML_9_GladiatorGridWorld_byte" target="_blank" rel="noopener" className="rounded text-fg underline decoration-ruby underline-offset-4 transition duration-300 ease-base hover:text-ruby focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ruby">Q learning agent</a> trained from scratch in a 10x10 NumPy grid world, with a win rate that rose from 0.4% to 99.2% and a path verified optimal with BFS</span>
                    </li>
                  </ul>
                </div>
              </article>
            </li>
            <li data-reveal className="relative">
              <span className="tl-dot absolute top-8 h-3 w-3 rounded-full border-2 border-line bg-bg" aria-hidden="true" />
              <article className="grid gap-4 rounded-2xl border border-line bg-surface p-6 md:grid-cols-[200px_1fr] md:gap-8">
                <p className="font-mono caption-4 text-ruby">Jun to Aug 2026</p>
                <div>
                  <h3 className="heading-6">Information Security Intern</h3>
                  <p className="mt-1 title-4 text-muted">SCS Railways · HS2 London Tunnels · Euston, London</p>
                  <p className="mt-3 body-3 text-muted">Supporting the security team on the HS2 London Tunnels project, mostly on identity and access management.</p>
                  <ul className="mt-4 grid gap-3 body-3 text-muted">
                    <li className="flex gap-2">
                      <Icon name="check-circle" className="mt-1 shrink-0 text-ruby" />
                      <span><span className="font-medium text-fg">Passwordless rollout.</span> Supported the passwordless rollout to about 1,000 staff: wrote the passkey setup guide and the rollout communications.</span>
                    </li>
                    <li className="flex gap-2">
                      <Icon name="check-circle" className="mt-1 shrink-0 text-ruby" />
                      <span><span className="font-medium text-fg">Conditional Access.</span> Configured Named and Trusted Locations for Conditional Access in Microsoft Entra ID.</span>
                    </li>
                    <li className="flex gap-2">
                      <Icon name="check-circle" className="mt-1 shrink-0 text-ruby" />
                      <span><span className="font-medium text-fg">Sign in investigations.</span> Investigated suspicious sign ins with Microsoft Entra ID and Defender.</span>
                    </li>
                    <li className="flex gap-2">
                      <Icon name="check-circle" className="mt-1 shrink-0 text-ruby" />
                      <span><span className="font-medium text-fg">Supplier risk.</span> Helped build a Power Automate supplier risk workflow that checks suppliers against certifications such as ISO 27001 and Cyber Essentials, with Azure DevOps tickets.</span>
                    </li>
                    <li className="flex gap-2">
                      <Icon name="check-circle" className="mt-1 shrink-0 text-ruby" />
                      <span><span className="font-medium text-fg">Access reviews.</span> Reviewed contractor access so people only had what they needed.</span>
                    </li>
                    <li className="flex gap-2">
                      <Icon name="check-circle" className="mt-1 shrink-0 text-ruby" />
                      <span><span className="font-medium text-fg">Risk and threat modelling.</span> Contributed to security risk assessments, took part in third party threat modelling workshops, and documented and presented the case for stopping personal VPN use on the company network.</span>
                    </li>
                  </ul>
                  <figure className="mt-6 flex gap-3 rounded-xl bg-surface-2 p-4">
                    <Icon name="quotes" fill className="mt-0.5 shrink-0 text-xl text-ruby" />
                    <blockquote className="body-2 text-fg">The technical configuration is often the straightforward part. Getting a thousand people to actually adopt a change is the hard part.</blockquote>
                  </figure>
                </div>
              </article>
            </li>
            <li data-reveal className="relative">
              <span className="tl-dot absolute top-8 h-3 w-3 rounded-full border-2 border-line bg-bg" aria-hidden="true" />
              <article className="grid gap-4 rounded-2xl border border-line bg-surface p-6 md:grid-cols-[200px_1fr] md:gap-8">
                <p className="font-mono caption-4 text-ruby">Sep 2024 to Jan 2025</p>
                <div>
                  <h3 className="heading-6">Showroom Sales Assistant (part time)</h3>
                  <p className="mt-1 title-4 text-muted">EGI Interiors</p>
                  <p className="mt-3 body-3 text-muted">Advised customers on product choices, kept product and customer records accurate, and balanced the role with full time study.</p>
                </div>
              </article>
            </li>
          </ol>
        </div>
        <h3 data-reveal className="mt-16 heading-6">Leadership and community</h3>
        <ul className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <li data-reveal className="skill rounded-2xl border border-line bg-surface p-6">
            <span className="icon-box grid h-12 w-12 place-items-center rounded-xl bg-surface-2 text-ruby"><Icon name="shield-star" className="text-2xl" /></span>
            <p className="mt-4 font-mono caption-4 text-ruby">Jun 2026 to now</p>
            <h4 className="mt-2 title-2">Co-founder and Treasurer</h4>
            <p className="mt-1 title-4 text-muted">Brunel Cyber Security Society</p>
            <p className="mt-3 body-6 text-muted">Run the society's budget, Students' Union funding and sponsor funds. Designed the society's website in Figma and built it in HTML, CSS and JavaScript, with support from two committee members.</p>
          </li>
          <li data-reveal className="skill rounded-2xl border border-line bg-surface p-6">
            <span className="icon-box grid h-12 w-12 place-items-center rounded-xl bg-surface-2 text-ruby"><Icon name="chalkboard-teacher" className="text-2xl" /></span>
            <p className="mt-4 font-mono caption-4 text-ruby">Sep 2026 to now</p>
            <h4 className="mt-2 title-2">PAL Leader</h4>
            <p className="mt-1 title-4 text-muted">Brunel University of London</p>
            <p className="mt-3 body-6 text-muted">Lead and co-lead weekly one-hour sessions for first-year students on courses including Computer Science and Chemical Engineering, covering study skills and difficult module topics. Have helped over 15 students so far. Named PAL of the Week twice.</p>
          </li>
          <li data-reveal className="skill rounded-2xl border border-line bg-surface p-6">
            <span className="icon-box grid h-12 w-12 place-items-center rounded-xl bg-surface-2 text-ruby"><Icon name="hand-heart" className="text-2xl" /></span>
            <p className="mt-4 font-mono caption-4 text-ruby">Appointed Oct 2026</p>
            <h4 className="mt-2 title-2">Widening Access Student Ambassador (part time)</h4>
            <p className="mt-1 title-4 text-muted">Brunel University of London</p>
            <p className="mt-3 body-6 text-muted">Appointed to help underrepresented and disadvantaged young people access, understand and transition into higher education.</p>
          </li>
          <li data-reveal className="skill rounded-2xl border border-line bg-surface p-6">
            <span className="icon-box grid h-12 w-12 place-items-center rounded-xl bg-surface-2 text-ruby"><Icon name="bowl-food" className="text-2xl" /></span>
            <p className="mt-4 font-mono caption-4 text-ruby">Nov 2025</p>
            <h4 className="mt-2 title-2">Volunteer</h4>
            <p className="mt-1 title-4 text-muted">Guru Nanak Nagar Kirtan</p>
            <p className="mt-3 body-6 text-muted">Served free food (langar) to the public, including people experiencing homelessness.</p>
          </li>
        </ul>
        <p data-reveal className="mt-6 flex items-center gap-2 body-6 text-muted"><Icon name="sneaker-move" className="text-lg text-ruby" />Outside tech: football, running with the Brunel Running Society, gaming, and Brunel's Punjab Society.</p>
        <div className="mt-16 grid items-start gap-6 lg:grid-cols-[3fr_2fr]">
          <article data-reveal className="rounded-2xl border border-line bg-surface p-6">
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-surface-2 text-ruby"><Icon name="graduation-cap" className="text-2xl" /></span>
            <p className="mt-4 font-mono caption-4 text-ruby">2025 to 2029, with a placement year</p>
            <h3 className="mt-2 heading-6">BSc (Hons) Computer Science</h3>
            <p className="mt-1 title-4 text-muted">Brunel University of London</p>
            <p className="mt-3 body-3 text-muted">Year 1: average equivalent to a 2:1 (provisional), including Software Implementation (A*), Software Design (A+) and Introductory Programming (A). Aiming for a First.</p>
            <h4 className="mt-6 title-4">Year 2 modules, 2026/27</h4>
            <Tags label="Year 2 modules" className="mt-3" items={[
              "Software Development and Management",
              "Usability Engineering",
              "Fundamentals of Algorithms",
              "Algorithms and their Applications",
              "Networks and Operating Systems",
              "Level 5 Group Project",
              "Individual Project Report",
              "Project Proposal and Individual Contribution Plan",
              "Graduate Development",
            ]} />
            <details className="mt-6">
              <summary className="inline-flex cursor-pointer items-center gap-2 rounded-lg title-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ruby">Year 1 modules<Icon name="plus" className="faq-icon text-muted" /></summary>
              <Tags label="Year 1 modules" className="mt-3" items={[
                "Information Systems and Organisations",
                "Logic and Computation",
                "Introductory Programming (A)",
                "Programming Applications",
                "Data and Information",
                "Group Project",
                "Professional Reflection",
                "Software Design (A+)",
                "Software Implementation (A*)",
              ]} />
            </details>
          </article>
          <article data-reveal className="rounded-2xl border border-line bg-surface p-6">
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-surface-2 text-ruby"><Icon name="books" className="text-2xl" /></span>
            <p className="mt-4 font-mono caption-4 text-ruby">2023 to 2025</p>
            <h3 className="mt-2 heading-6">BTEC Level 3 Extended Diploma in IT</h3>
            <p className="mt-1 title-4 text-muted">West London College</p>
            <p className="mt-3 body-3 text-muted">Distinction, Distinction, Merit.</p>
            <h4 className="mt-6 title-4">Units included</h4>
            <Tags label="BTEC units" className="mt-3" items={[
              "Programming",
              "Software Testing",
              "Data Modelling",
              "Cyber Security and Incident Management",
              "Mobile Apps Development",
            ]} />
          </article>
        </div>
        <article data-reveal className="mt-6 rounded-2xl border border-line bg-surface p-6 md:p-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-surface-2 text-ruby"><Icon name="seal-check" className="text-2xl" /></span>
              <h3 className="mt-4 heading-6">Certifications and courses</h3>
              <p className="mt-1 body-6 text-muted">Including Anthropic's Claude Code in Action, LinkedIn Learning's CI/CD course and IBM's Artificial Intelligence Fundamentals.</p>
            </div>
            <a href="https://www.linkedin.com/in/parmbir-nandha" target="_blank" rel="noopener" className="btn inline-flex items-center gap-2 rounded-lg button-sm hover:text-ruby focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ruby">Verify on LinkedIn<span className="sr-only">(opens in a new tab)</span><Icon name="arrow-right" className="nudge-right" /></a>
          </div>
          <details className="mt-6">
            <summary className="inline-flex cursor-pointer items-center gap-2 rounded-lg title-4 text-muted transition duration-300 ease-base hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ruby">Show all 9<Icon name="plus" className="faq-icon" /></summary>
            <div className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              <div>
                <h4 className="eyebrow text-subtle">AI and LLMs <span className="text-ruby">4</span></h4>
                <ul className="mt-2 divide-y divide-line">
                  <Certificate name="Claude Code in Action" issuer="Anthropic · Jul 2026" />
                  <Certificate name="Claude Code 101" issuer="Anthropic · Aug 2026" />
                  <Certificate name="Introduction to NLP and LLMs: Principles and Practical Applications" issuer="LinkedIn Learning · Sep 2026" />
                  <Certificate name="Build Real World AI Applications with Gemini and Imagen" issuer="Google skill badge · Apr 2026" />
                </ul>
              </div>
              <div>
                <h4 className="eyebrow text-subtle">Data and ML <span className="text-ruby">2</span></h4>
                <ul className="mt-2 divide-y divide-line">
                  <Certificate name="Level Up: Python Data Modeling and Model Evaluation Metrics" issuer="LinkedIn Learning · Jul 2026" />
                  <Certificate name="Artificial Intelligence Fundamentals" issuer="IBM · Nov 2025" />
                </ul>
              </div>
              <div>
                <h4 className="eyebrow text-subtle">Software engineering <span className="text-ruby">3</span></h4>
                <ul className="mt-2 divide-y divide-line">
                  <Certificate name="DevOps Foundations: Continuous Delivery/Continuous Integration" issuer="LinkedIn Learning · Nov 2026" />
                  <Certificate name="Intro to Java" issuer="Codecademy · Sep 2026" />
                  <Certificate name="Learn C++" issuer="Codecademy · Sep 2026" />
                </ul>
              </div>
            </div>
          </details>
        </article>
      </div>
    </section>
  );
}
