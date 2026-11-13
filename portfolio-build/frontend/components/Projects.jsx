import { useState, useEffect, useRef } from 'react';

const PROJECTS = [
  {
    num: '01',
    name: 'DocuBridge',
    desc: 'Collaborative desktop word processor with live six-language translation, real-time multi-user editing over WebSockets, and Azure SQL persistence. Built in JavaFX with an embedded Quill.js rich text editor.',
    highlights: [
      'Embedded Quill.js in a JavaFX WebView, bridging Java and JavaScript for rich-text editing, clipboard integration, and .docx export via Apache POI',
      'Engineered real-time multi-user editing over WebSockets with delta-based synchronization (~80ms latency), live cursors, user presence, and cross-network collaboration',
      'Integrated Azure Translator for translating six languages live, preserving formatting through delta-aware text batching and source restoration',
      'Secured document storage with Azure SQL-backed authentication, BCrypt password hashing, and JDBC prepared statements, so each user\'s documents persist across sessions, stay private to their account, and save automatically',
    ],
    tags: [
      { label: 'Java', accent: true },
      { label: 'JavaFX' },
      { label: 'Quill.js' },
      { label: 'WebSockets' },
      { label: 'Apache POI' },
      { label: 'Azure SQL' },
      { label: 'Azure Translator' },
      { label: 'team project', dim: true },
    ],
    github: 'https://github.com/KoleoshoNifemi/DocuBridge-',
  },
  {
    num: '02',
    name: 'AI Model Router',
    desc: 'Real-time LLM routing dashboard with SSE streaming. Visualizes prompt complexity, model selection, confidence, latency, and escalation decisions across a three-tier, heuristic-based routing system.',
    highlights: [
      'Built an interactive LLM orchestration dashboard for a three-tier, heuristic-based routing system that scores prompts 0-100 and escalates to a stronger model when confidence falls below 0.75, surfacing each routing decision',
      'Implemented token-by-token response streaming via Server-Sent Events (SSE), rendering live routing metadata and latency metrics alongside model outputs',
      'Derived routing-efficiency metrics and model-tier distributions from structured FastAPI responses to quantify cost-quality tradeoffs in model selection',
      'Integrated three REST endpoints (standard, streaming, and analysis-only) with responsive loading, error, and retry states for asynchronous model execution',
    ],
    tags: [
      { label: 'Python', accent: true },
      { label: 'FastAPI' },
      { label: 'React' },
      { label: 'JavaScript' },
      { label: 'SSE' },
      { label: 'team project', dim: true },
    ],
    github: 'https://github.com/nandth/model-router-ai',
    live: 'https://model-router-ai-five.vercel.app/',
  },
  {
    num: '03',
    name: 'Emplates Chrome Extension',
    desc: 'Chrome extension with 50+ installs and 5-star rating - injects reusable email templates into Gmail and Outlook using MutationObserver for SPA compatibility.',
    highlights: [
      'MutationObserver for dynamic DOM updates in SPA environments',
      'Local persistence via Chrome Storage API with async CRUD operations',
      'Modular content script separating DOM injection from state management',
    ],
    tags: [
      { label: 'JavaScript', accent: true },
      { label: 'Chrome API' },
      { label: 'HTML5' },
      { label: 'CSS3' },
    ],
    github: 'https://github.com/tharungopinath/emplates_chrome_extension',
    live: 'https://chromewebstore.google.com/detail/ffjcgkbendaloplpegdielmjhanlcleh?utm_source=item-share-cb',
  },
  {
    num: '04',
    name: 'WrdGuess',
    desc: 'Graphical Wordle recreation built in Python - six attempts to guess a five-letter word with color-coded tile and keyboard feedback.',
    highlights: [
      'Full Tkinter GUI with centered window, letter input, and on-screen keyboard tracker',
      'Real-time tile updates with green/yellow/gray feedback validated against a 5-letter dictionary',
      'Win/loss screens with custom icon assets, Pillow image rendering, and Play Again flow',
    ],
    tags: [
      { label: 'Python', accent: true },
      { label: 'Tkinter' },
      { label: 'Pillow' },
      { label: 'Docker' },
    ],
    github: 'https://github.com/tharungopinath/WrdGuess',
  },
];

export default function Projects() {
  const [openIndex, setOpenIndex] = useState(null);
  const [revealed, setRevealed] = useState(new Set());
  const rowRefs = useRef([]);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          const idx = +e.target.dataset.revealIdx;
          if (e.isIntersecting) {
            setRevealed((prev) => {
              if (prev.has(idx)) return prev;
              const next = new Set(prev);
              next.add(idx);
              return next;
            });
          } else {
            const rect = e.boundingClientRect;
            const root = e.rootBounds;
            if (!root || rect.bottom < root.top || rect.top > root.bottom) {
              setRevealed((prev) => {
                if (!prev.has(idx)) return prev;
                const next = new Set(prev);
                next.delete(idx);
                return next;
              });
            }
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -60px 0px' }
    );
    rowRefs.current.forEach((r) => r && obs.observe(r));
    return () => obs.disconnect();
  }, []);

  const toggle = (i) => setOpenIndex(openIndex === i ? null : i);

  return (
    <section id="projects">
      <div className="sec-head">
        <span className="sec-num">02</span>
        <span className="sec-title">Projects</span>
        <span className="sec-line" />
      </div>

      {PROJECTS.map((p, i) => (
        <div
          key={p.num}
          ref={(el) => (rowRefs.current[i] = el)}
          data-reveal-idx={i}
          className={`project-row reveal${revealed.has(i) ? ' in' : ''}${openIndex === i ? ' open' : ''}`}
          onClick={() => toggle(i)}
        >
          <div className="project-summary">
            <span className="proj-num">{p.num}</span>
            <span className="proj-name">{p.name}</span>
            <span className="proj-arrow">›</span>
          </div>
          <div className="project-detail">
            <p className="proj-desc">{p.desc}</p>
            <ul className="proj-highlights">
              {p.highlights.map((h, j) => <li key={j}>{h}</li>)}
            </ul>
            <div className="proj-tags">
              {p.tags.map((t, j) => (
                <span
                  key={j}
                  className={`tag${t.accent ? ' a' : ''}`}
                  style={t.dim ? { borderColor: 'var(--muted)', opacity: 0.6 } : {}}
                >
                  {t.label}
                </span>
              ))}
            </div>
            <div className="proj-links" onClick={(e) => e.stopPropagation()}>
              <a className="proj-link" href={p.github} target="_blank" rel="noopener noreferrer">github ↗</a>
              {p.live && <a className="proj-link" href={p.live} target="_blank" rel="noopener noreferrer">live ↗</a>}
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}
