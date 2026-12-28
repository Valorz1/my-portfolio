import { Icon, SkillCard, Tags } from '../components/ui.jsx';

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 border-t border-line">
      <div className="mx-auto max-w-6xl px-4 py-16 md:px-8 md:py-24">
        <div data-reveal className="max-w-[680px]">
          <p className="eyebrow text-subtle"><span className="text-ruby">02</span> / <span data-scramble>Skills</span></p>
          <h2 className="mt-3 heading-3">What I work with, and where I've used it</h2>
        </div>
        <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <SkillCard icon="shield-check" title="Security and identity">
            Conditional Access and sign in investigations in Microsoft Entra ID and Defender, a passwordless rollout to about 1,000 staff and supplier risk workflows at SCS Railways, plus phishing detection in HookLine and vulnerability scanning and Linux hardening in my home security lab.
          </SkillCard>
          <SkillCard icon="file-py" title="Python">
            HookLine, The Archive, NetValor, the UK Tick Tracker backend and Rotara's NASA data pipeline, plus three AI/ML tasks at ArithMatrix.
          </SkillCard>
          <SkillCard icon="lightning" title="FastAPI">
            The back ends for NetValor, The Archive and the UK Tick Tracker, the last one covered by 56 tests, and Rotara's climate API.
          </SkillCard>
          <SkillCard icon="coffee" title="Java">
            Spybot, graded A* and tested with JUnit, and a real time colour tracker built with OpenCV.
          </SkillCard>
          <SkillCard icon="database" title="RAG with ChromaDB and Ollama">
            The Archive: LlamaIndex retrieval over a ChromaDB vector store with BGE embeddings. NetValor: my own retrieval and grounding code over ChromaDB, with cited answers. Both run local models through Ollama.
          </SkillCard>
          <SkillCard icon="file-ts" title="Learning: TypeScript, React and Next.js">
            Still learning these. I've used them on Rotara's front end, and they're next for NetValor's front end.
          </SkillCard>
          <li data-reveal className="skill rounded-2xl border border-line bg-surface p-6 md:col-span-2 lg:col-span-3">
            <span className="icon-box grid h-12 w-12 place-items-center rounded-xl bg-surface-2 text-ruby"><Icon name="toolbox" className="text-2xl" /></span>
            <h3 className="mt-4 title-2">Also in my toolkit</h3>
            <Tags label="Other tools" className="mt-4" items={[
              "Flask",
              "SQL",
              "SQLite",
              "Git and GitHub",
              "GitHub Actions (CI/CD)",
              "SSH and command line",
              "Nessus",
              "Ansible",
              "VirtualBox",
              "NumPy",
              "JavaScript",
              "C++",
              "JUnit",
              "PyTest",
              "Figma",
              "Microsoft Entra ID",
              "Microsoft Defender",
              "Azure",
              "Azure DevOps",
              "Power Automate",
              "Maven",
              "Raspberry Pi",
              "Claude Code",
              "Agile and Scrum",
            ]} />
          </li>
        </ul>
      </div>
    </section>
  );
}
