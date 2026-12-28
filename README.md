<div align="center">

<img src="assets/og-image.png" alt="Parmbir Singh Nandha — personal portfolio" width="100%" />

# Parmbir Nandha — Portfolio

**Cybersecurity · Software Engineering · Applied AI**

A personal portfolio showcasing projects, technical skills, industry experience and the things I'm building next.

[![HTML5](https://img.shields.io/badge/HTML5-181818?style=flat-square&logo=html5&logoColor=E34F26)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![React](https://img.shields.io/badge/React-181818?style=flat-square&logo=react&logoColor=61DAFB)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-181818?style=flat-square&logo=tailwindcss&logoColor=06B6D4)](https://tailwindcss.com/)
[![JavaScript](https://img.shields.io/badge/JavaScript-181818?style=flat-square&logo=javascript&logoColor=F7DF1E)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![License: MIT](https://img.shields.io/badge/License-MIT-D91B24?style=flat-square)](LICENSE)

[Projects](#featured-work) · [How to run](#run-locally) · [Get in touch](#contact)

</div>

---

## About

I'm **Parmbir Singh Nandha**, a second-year **BSc Computer Science** student at **Brunel University of London**. I build practical software with a particular interest in cybersecurity, backend development and local-first AI.

This website brings my work into one place, including security tools, retrieval-augmented generation (RAG) applications, hackathon projects, robotics and community work. It also highlights my information security experience on the **HS2 London Tunnels** project.

I'm seeking a **12-month placement starting in summer 2027**, with interests spanning cybersecurity, software engineering and AI/data roles.

## Website features

- **Responsive, single-page layout** with a full-screen mobile menu.
- **Dark and light modes** with a saved theme preference (dark by default).
- **Eleven filterable project cards** covering AI, security, backend, Java and design, with live result counts for screen readers.
- **Skills, experience timeline, leadership, education and certifications** sections, plus a recruiter FAQ.
- **One-click CV download** and a copy-email button in the contact section.
- **Interactive details** including a terminal-style hero, scroll progress, count-up highlights, animations and hover effects.
- **Accessibility considerations** including semantic markup, visible keyboard focus, a skip link and reduced-motion handling.
- **Search and social metadata**: description, canonical URL, Open Graph image, and Person and FAQ structured data (JSON-LD).
- A custom **`404.html`** page.

The design uses a **ruby, charcoal and silver** palette with Geist and Geist Mono typography.

## Featured work

These projects are **showcased by this website**; they are not all implemented inside this repository.

| Project | Focus | Link |
| --- | --- | --- |
| **Rotara** | NASA Space Apps 2026 (team lead): crop-rotation decision support from 25 years of NASA climate data | [Source](https://github.com/Valorz1/field-shift) |
| **HookLine** | Python phishing email analysis, authentication checks and suspicious-link investigation | [Source](https://github.com/Valorz1/hookline) |
| **Home Security Lab** | Nessus vulnerability assessment of two Linux VMs, an audit report and Ansible hardening verified by rescan | [Source](https://github.com/Valorz1/home-security-lab) |
| **NetValor** | UK financial education with a cited RAG co-pilot; FastAPI back end built, Next.js front end planned | [Source](https://github.com/Valorz1/NetValor) |
| **The Archive** | Local-first document Q&A with citations using LlamaIndex, ChromaDB and Ollama | [Source](https://github.com/Valorz1/rag-chatbot) |
| **UK Tick Tracker** | FastAPI backend for cleaned tick-sighting data, filtering and reporting, with 56 tests | [Source](https://github.com/Valorz1/uk-tick-tracker-backend) |
| **ReportHub** | Hillingdon x Brunel Hackathon 2026 council reporting system (I led the UI/UX design). Presented to judges from Hillingdon Council, Microsoft, Brunel and ICS.AI. | [Source](https://github.com/Valorz1/Hillingdon-ReportHub) |
| **Spybot** | Java-based Raspberry Pi SwiftBot project with Morse-code messaging | Featured on the website |
| **Brunel Cyber Security Society** | Designed the society's website in Figma and built it in HTML, CSS and JavaScript, with support from two committee members. | [Visit site](https://brunelcs.org) |

There are more projects and details in the **Work** section of the portfolio.

## Built with

This portfolio is a **React app rendered to a static page**. The build writes the full HTML into `index.html`, so the content is there before JavaScript loads, and it doesn't require a backend.

| Technology | Purpose |
| --- | --- |
| **React 19** | Page sections, theme toggle, mobile menu, project filters and terminal |
| **esbuild** | Bundles the React code into `assets/app.js` |
| **Tailwind CSS v3** | Utility styling, compiled to `assets/tailwind.css` |
| **Custom CSS** | Theme tokens, transitions and visual details |
| **Vanilla JavaScript** | Scroll effects, canvas animation and hover motion |
| **Geist / Geist Mono** | Typography via Google Fonts |
| **Phosphor Icons** | Interface icons via CDN |

## Run locally

Clone the repository:

```bash
git clone https://github.com/Valorz1/my-portfolio.git
cd my-portfolio
```

The built page, script and stylesheet are already included, so **no build step is required just to view the site**. Open `index.html` in a browser, or serve it locally:

```bash
python -m http.server 8000
```

Then visit **http://localhost:8000**.

### Making changes

Edit the files in `src/`, not the root `index.html`, which every build overwrites. Then rebuild using Node.js and npm:

```bash
npm install   # first time only
npm run build
```

This writes `index.html`, `assets/app.js` and `assets/tailwind.css`. Commit them with your source changes, because GitHub Pages serves the built files.

## Project structure

```text
my-portfolio/
├── index.html             # Built page (generated, don't edit)
├── 404.html               # Custom not-found page
├── .nojekyll              # Tells GitHub Pages to serve files as-is
├── assets/
│   ├── Parmbir-Nandha-CV.pdf  # CV linked from the site
│   ├── og-image.png       # Social sharing / preview image
│   ├── projects/          # Project screenshots
│   ├── app.js             # Built React bundle (generated)
│   └── tailwind.css       # Compiled Tailwind styles (generated)
├── src/
│   ├── template.html      # Page template: metadata, FAQ data for search engines, theme styles
│   ├── App.jsx            # Page layout and theme
│   ├── main.jsx           # Starts React in the browser
│   ├── sections/          # One component per page section
│   ├── components/        # Shared parts: icons, tags, terminal, hero background
│   ├── projects.js        # Project card content
│   ├── effects.js         # Scroll and hover motion
│   └── input.css          # Tailwind CSS entry point
├── build.mjs              # Bundles React and renders index.html
├── tailwind.config.js     # Theme extensions and content paths
├── package.json           # Dependencies and build scripts
└── LICENSE               # MIT License
```

## Deployment

Because this is a static site, it can be hosted on **GitHub Pages**, Netlify, Vercel or another static-file host. Publish the repository root so `index.html` and the `assets/` directory are served together.

The site is published with GitHub Pages at **https://valorz1.github.io/my-portfolio/**. The canonical, `og:url` and `og:image` tags in `src/template.html`, and the `/my-portfolio/` paths in `404.html`, use that address, so update them if the site moves.

## Contact

- **GitHub:** [@Valorz1](https://github.com/Valorz1)
- **LinkedIn:** [Parmbir Nandha](https://www.linkedin.com/in/parmbir-nandha-940987315/)
- **Email:** [nparmbir1@gmail.com](mailto:nparmbir1@gmail.com)

---

<div align="center">
  <sub>Designed and developed by Parmbir Singh Nandha · Licensed under the <a href="LICENSE">MIT License</a></sub>
</div>
