export const projects = [
  {
    title: 'Rotara: NASA Space Apps 2026 Global Nominee (Team Lead)',
    tags: ['backend'],
    span: 'lg:col-span-3',
    label: 'Nov 2026',
    art: String.raw`        .     [==]     .
           *  -|  |-  *
                \/
  ~~~~~~~~~~~~~~~~~~~~~~~~~~
  |||||||  :::::::  ////////
  year 1   year 2   year 3`,
    text: "A decision support tool that compares three crop rotation plans for a farmer's field using 25 years of NASA climate data. I led a team of six: I managed the GitHub repo and pull requests, kept the team on schedule and wrote the Python data pipeline for NASA POWER, SMAP and IMERG data.",
    tech: ['Python', 'FastAPI', 'NASA APIs'],
    href: 'https://github.com/Valorz1/field-shift',
    name: 'Rotara',
  },
  {
    title: 'HookLine',
    tags: ['security', 'backend'],
    span: 'lg:col-span-2',
    label: '96% caught',
    art: String.raw` ______________________
|\                    /|
| \    ><(((('>      / |
|  \________________/  |
|______________________|`,
    text: 'A phishing email analyser that runs 18 red flag checks, from SPF, DKIM and DMARC failures to brand names disguised with invisible characters, then checks attachments, links and domains on VirusTotal and explains its Safe, Suspicious or Malicious verdict. It runs from the terminal, a Flask web interface or a reporting inbox over IMAP. Tested on real phishing emails from a public honeypot dataset, it caught 48 of 50 (96%), and all 30 safe test emails passed.',
    quote: 'I built HookLine to understand how phishing emails get past people, and to check each email by its evidence, not by gut feeling.',
    tech: ['Python', 'Flask', 'VirusTotal API', 'IMAP and OAuth 2.0'],
    href: 'https://github.com/Valorz1/hookline',
  },
  {
    title: 'NetValor',
    tags: ['ai', 'backend'],
    label: 'Back end built',
    art: String.raw` £ |                  /
   |            /\   /
   |      /\   /  \_/
   |  /\_/  \_/
   |_/
   +--------------------`,
    text: 'An open source personal finance learning app for the UK. The back end is built: a FastAPI API whose RAG co-pilot answers from the lessons with cited sources, using ChromaDB and local models through Ollama, while a Python calculation engine works out the numbers. The Next.js front end is in progress from my Figma designs, starting with the sign up and log in pages.',
    tech: ['Python', 'FastAPI', 'ChromaDB', 'Ollama', 'GitHub Actions', 'Figma'],
    href: 'https://github.com/Valorz1/NetValor',
  },
  {
    title: 'Home Security Lab: scan, report, harden',
    tags: ['security'],
    span: 'lg:col-span-3',
    label: 'Dec 2026',
    art: String.raw`  [ scan ] ---> [ report ] ---> [ harden ]
   nessus         3 pages         ansible

  ubuntu  medium: 1  ------------>  0
  ssh     password ------------>  key only`,
    text: 'An isolated VirtualBox lab where I scanned Metasploitable 2 and Ubuntu Server with Nessus, ranked the findings by how easily an attacker could use them and wrote a three page vulnerability report for an IT manager. I then hardened Ubuntu with an idempotent Ansible playbook (UFW default deny, key only SSH, no root login, automatic updates) and checked every change with a rescan and direct connection tests.',
    quote: 'I kept running commands in the wrong terminal, so I learned to check which machine I was on and take a snapshot before changing anything risky like SSH or the firewall.',
    tech: ['Nessus', 'Ansible', 'Ubuntu Server', 'VirtualBox', 'UFW and OpenSSH'],
    href: 'https://github.com/Valorz1/home-security-lab',
    name: 'Home Security Lab',
  },
  {
    title: 'Chess Engine and Coach',
    tags: ['java'],
    label: 'C++17',
    image: {
      src: 'assets/projects/chess-engine.jpg',
      alt: 'A pixel art chess game in progress, with the coach grading the last move as best beside the board',
      position: 'object-top',
    },
    text: 'A pixel art chess game for Windows with a computer opponent, a coach that explains your moves and a review of each game. The computer uses alpha-beta search with a hash table, and automated tests check the rules against published move counts for seven positions. I studied Stockfish to learn how engines work, then wrote my own simpler version, with AI tools to help me debug. Piece art by Telepastelic (CC BY-NC-SA 4.0).',
    tech: ['C++17', 'raylib', 'Alpha-beta search'],
    href: 'https://github.com/Valorz1/Chess-Engine',
  },
  {
    title: 'Spybot',
    tags: ['java'],
    label: 'Graded A*',
    art: String.raw`     _||_
  .-'----'-.
  |  o  o  |
  |  ====  |
  '-.____.-'
   (O)  (O)`,
    text: 'A Java app for a Raspberry Pi SwiftBot that delivers secret messages in Morse code, with QR code sign in at both ends and playback on the LEDs. I wrote the 35 requirement spec, the OO design, JUnit tests and a hardware test plan.',
    quote: 'The hardest part was getting the robot to drive to the right place. It kept heading the wrong way, so I tested with one fixed target location and set the exact position in my code until it worked.',
    tech: ['Java', 'JUnit', 'Maven', 'Raspberry Pi'],
  },
  {
    title: 'UK Tick Tracker',
    tags: ['backend'],
    label: '56 tests',
    art: String.raw`      \     /
     ( o   o )     search
    //(     )\\    filter
     /   ^   \     report
                   56 tests`,
    text: 'The backend for a UK tick sighting tracker. It ingests and cleans sighting data, then serves search, filtering and reporting endpoints.',
    tech: ['Python', 'FastAPI', 'SQLite', 'PyTest'],
    href: 'https://github.com/Valorz1/uk-tick-tracker-backend',
  },
  {
    title: 'ReportHub',
    tags: ['design'],
    image: {
      src: 'assets/projects/reporthub-dashboard.jpg',
      alt: 'ReportHub staff triage dashboard with a fly tipping report, a map of Uxbridge and an automatic classification',
      position: 'object-left-top',
    },
    text: 'A council reporting system for road hazards and fly tipping, built at the Hillingdon x Brunel Hackathon 2026. I led the UI/UX design in a team of four. Presented to judges from Hillingdon Council, Microsoft, Brunel and ICS.AI.',
    tech: ['FastAPI', 'Python', 'PostgreSQL', 'Docker', 'Preact'],
    href: 'https://github.com/Valorz1/Hillingdon-ReportHub',
  },
  {
    title: 'Brunel Cyber Security Society website',
    tags: ['design'],
    span: 'lg:col-span-2',
    label: 'Live site',
    image: {
      src: 'assets/projects/brunelcs.jpg',
      alt: 'The brunelcs.org homepage: a dark page with a wireframe wave background and the title Cyber Security Society',
      position: 'object-[center_38%]',
    },
    text: "Designed the society's website in Figma and built it in HTML, CSS and JavaScript, with support from two committee members. It works on desktop and mobile, with a terminal inspired look, a typing hero and an animated wave background.",
    tech: ['Figma', 'HTML', 'CSS', 'JavaScript', 'UI design', 'Responsive web'],
    href: 'https://brunelcs.org',
  },
  {
    title: 'The Archive',
    tags: ['ai'],
    label: 'Runs locally',
    art: String.raw`  ______  ______  ______
 |      ||      ||      |
 | docs || vecs || cite |
 |______||______||______|
 ========================
   > answer  [1] [2]`,
    text: "A local first RAG chatbot that answers from your own documents with cited sources and similarity scores. It rewrites follow up questions using the conversation, streams its replies, and falls back to Wikipedia when your documents don't have the answer.",
    quote: 'I ran it locally so it needs no cloud account or API costs, and so I could learn how retrieval and local models work end to end.',
    tech: ['FastAPI', 'LlamaIndex', 'ChromaDB', 'Ollama', 'Python'],
    href: 'https://github.com/Valorz1/rag-chatbot',
  },
  {
    title: 'Simon Says for SwiftBot',
    tags: ['java'],
    label: 'Team of 10',
    art: String.raw`   .-----.   .-----.
   |  A  |   |  B  |
   '-----'   '-----'
   .-----.   .-----.
   |  X  |   |  Y  |
   '-----'   '-----'`,
    text: 'A Java memory game for the SwiftBot, built by a team of ten in code sessions at least twice a week, using Waterfall and Git. When a teammate was unavailable, I stepped in and completed the requirements specification.',
    tech: ['Java', 'SwiftBot API', 'Git', 'Notion'],
  },
  {
    title: 'CertCheck: staff certificate tracker',
    tags: ['design'],
    label: 'In progress',
    art: String.raw` +--------------------------+
 | cert            expires  |
 |--------------------------|
 | first aid       [  ok  ] |
 | fire safety     [  14d ] |
 | gdpr            [  !!  ] |
 +--------------------------+`,
    text: "A CS2701 group project: a web app that helps small businesses track staff training and certificate expiry dates, supporting UN SDG 8. In a team of four, I researched the problem, wrote user personas and an empathy map, produced the Lean Canvas and project plan, and I'm planning our three week front end sprint, including the product and sprint backlogs.",
    tech: ['Agile', 'Scrum', 'User research'],
  },
];
