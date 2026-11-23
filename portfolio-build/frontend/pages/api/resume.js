// This Next.js API route proxies to the Express backend.
// Falls back to embedded data if backend is unreachable.

const BACKEND_URL = process.env.BACKEND_URL || "http://localhost:5000";

// Fallback static data (mirrors backend/data/resumeData.js)
const fallbackData = {
  name: "Tharunkaarthik Gopinath",
  tagline: "CS Student · Full-Stack Developer · Competitive Programmer",
  about:
    "I'm a Computer Science Honours Co-op student with a Minor in Mathematics at the University of Windsor, with an 89% major average, currently working as an IT Analyst Co-op at Entegrus. I enjoy building clean, performant software, from data pipelines and real-time AI dashboards to Chrome extensions. I'm passionate about algorithms, open-source tooling, and writing code that actually ships.",
  contact: {
    phone: "226-739-6523",
    email: "gopinatt@uwindsor.ca",
    linkedin: "https://linkedin.com/in/tharunkaarthik",
    github: "https://github.com/tharunkaarthik",
  },
  skills: {
    Languages: ["Python", "Java", "JavaScript (ES6+)", "C", "SQL"],
    Frameworks: ["FastAPI", "React", "Next.js", "JavaFX", "Quill.js", "WebSockets", "Apache POI", "pandas", "NumPy", "HTML/CSS", "Swing"],
    Databases: ["PostgreSQL", "SQL Server", "Azure SQL", "SQLite"],
    Tools: ["Git", "Linux", "Azure", "AWS", "Microsoft Graph", "OAuth 2.0", "Maven", "Jira", "Windows Server", "Docker"],
    Concepts: ["Data Structures & Algorithms", "REST APIs", "SSE", "OOP"],
  },
  education: [
    {
      degree: "Bachelor of Computer Science, Honours Co-op",
      minor: "Mathematics",
      institution: "University of Windsor",
      location: "Windsor, Ontario",
      period: "Sep 2024 – Sep 2028",
      gpa: "89% Major Average",
      awards: ["Dean's Honor Roll", "Presidential Level Entrance Scholarship", "First-Year CS Representative"],
    },
  ],
  projects: [
    {
      name: "DocuBridge",
      tech: ["Java", "JavaFX", "Quill.js", "WebSockets", "Apache POI", "Azure SQL", "Azure Translator"],
      date: "Mar 2026",
      github: "https://github.com/KoleoshoNifemi/DocuBridge-",
      description:
        "Collaborative desktop word processor with live six-language translation, real-time multi-user editing over WebSockets, and Azure SQL persistence. Built in JavaFX with an embedded Quill.js rich text editor.",
      highlights: [
        "Embedded Quill.js in a JavaFX WebView, bridging Java and JavaScript for rich-text editing, clipboard integration, and .docx export via Apache POI",
        "Engineered real-time multi-user editing over WebSockets with delta-based synchronization (~80ms latency), live cursors, user presence, and cross-network collaboration",
        "Integrated Azure Translator for translating six languages live, preserving formatting through delta-aware text batching and source restoration",
        "Secured document storage with Azure SQL-backed authentication, BCrypt password hashing, and JDBC prepared statements, so each user's documents persist across sessions, stay private to their account, and save automatically",
      ],
      group: true,
    },
    {
      name: "AI Model Router",
      tech: ["Python", "FastAPI", "React", "JavaScript", "SSE"],
      date: "Feb 2026",
      github: "https://github.com/nandth/model-router-ai",
      live: "https://model-router-ai-five.vercel.app/",
      description:
        "Real-time LLM routing dashboard with SSE streaming, visualizing prompt complexity, model selection, confidence, latency, and escalation decisions across a three-tier, heuristic-based routing system.",
      highlights: [
        "Built an interactive LLM orchestration dashboard for a three-tier, heuristic-based routing system that scores prompts 0-100 and escalates to a stronger model when confidence falls below 0.75, surfacing each routing decision",
        "Implemented token-by-token response streaming via Server-Sent Events (SSE), rendering live routing metadata and latency metrics alongside model outputs",
        "Derived routing-efficiency metrics and model-tier distributions from structured FastAPI responses to quantify cost-quality tradeoffs in model selection",
        "Integrated three REST endpoints (standard, streaming, and analysis-only) with responsive loading, error, and retry states for asynchronous model execution",
      ],
      group: true,
    },
    {
      name: "Emplates Chrome Extension",
      tech: ["JavaScript", "HTML5", "CSS3", "Chrome API"],
      date: "Dec 2025",
      github: "https://github.com/tharunkaarthik/emplates",
      description:
        "Chrome extension with 50+ installs and 5-star rating that injects reusable email templates directly into Gmail and Outlook.",
      highlights: [
        "Used MutationObserver to handle dynamic DOM updates in SPA environments",
        "Implemented local template persistence using Chrome Storage API with async CRUD operations",
        "Designed modular content script architecture separating DOM injection from state management",
      ],
    },
    {
      name: "WrdGuess",
      tech: ["Python", "Tkinter", "Pillow", "Docker"],
      date: "Nov 2024",
      github: "https://github.com/tharungopinath/WrdGuess",
      description:
        "Graphical Wordle recreation built in Python — six attempts to guess a five-letter word with color-coded tile and keyboard feedback.",
      highlights: [
        "Full Tkinter GUI with centered window, letter input, and on-screen keyboard tracker",
        "Real-time tile updates with green/yellow/gray feedback validated against a 5-letter dictionary",
        "Win/loss screens with custom icon assets, Pillow image rendering, and Play Again flow",
      ],
    },
  ],
  experience: [
    {
      role: "IT Analyst Co-op, Software Engineering",
      organization: "Entegrus",
      location: "Chatham, Ontario",
      period: "Sep 2026 – Dec 2026",
      current: true,
      highlights: [
        "Engineered and deployed an unattended Python telecom expense pipeline integrating Microsoft Graph, Entra ID, Exchange RBAC, and SMTP; automated ZIP/CSV ingestion, billing-cycle validation, financial reconciliation, and report delivery, saving 2-3 hours monthly",
        "Helped architect an on-premises AI platform across dual NVIDIA DGX Spark nodes, running distributed LLM inference with vLLM and integrating LiteLLM, Open WebUI, containerized agent tooling, and Entra ID for a 15-user enterprise pilot",
        "Extended a Python/SQL Server ETL platform supporting ~70,000 utility meters and over 4.5 billion historical readings by adding Honeywell meter-reading ingestion through source-data mapping, schema normalization, filtering, and validation",
        "Enhanced Entegrus's customer-facing AI search by tuning crawler and content-ingestion configurations, testing new pages and document extraction, and evaluating retrieval relevance and generated answers",
        "Built a Genesys Cloud conversational AI outage-reporting workflow using NLU intents, AI-powered slots, speech-recognition tuning, and structured address extraction; integrated OAuth 2.0 and Microsoft Graph email notifications",
        "Resolved 200+ enterprise IT tickets spanning system issues, network troubleshooting, and phishing and suspicious-activity investigations; supported organization-wide workshops on AI-assisted workflows",
      ],
    },
    {
      role: "Teaching Assistant",
      organization: "University of Windsor CS Department (COMP-2650, COMP-1000)",
      location: "Windsor, Ontario",
      period: "Sep 2025 – Apr 2026",
      current: false,
      highlights: [
        "Led digital logic and computer architecture labs for 100+ students, teaching Boolean algebra, sequential circuits, finite-state machines, register-transfer logic, and CPU fundamentals",
        "Evaluated circuit designs and technical assignments, guiding students through logic optimization, state-transition analysis, and debugging of combinational and sequential systems",
      ],
    },
    {
      role: "First-Year Representative & Board Member",
      organization: "University of Windsor Computer Science Society",
      location: "Windsor, Ontario",
      period: "Oct 2024 – Oct 2025",
      current: false,
      highlights: [
        "Represented 700+ students, gathering feedback to improve department initiatives",
        "Co-organized WinHacks Hackathon and workshops on Git & LeetCode",
      ],
    },
  ],
  competitions: [
    {
      name: "ICPC East Central NA — Regional Competitor",
      result: "2nd Place at University of Windsor",
      date: "Nov 2024",
      description:
        "Led a 3-member team solving complex algorithmic challenges in Python. Secured 2nd Place among 27 UWindsor teams in the 2024 ICPC East Central NA qualifiers and advanced to Regionals.",
    },
    {
      name: "American Computer Science League",
      result: "National Finalist — Top 20%",
      date: "Aug 2022 – May 2024",
      description:
        "Competed in 4 national-level contests covering number systems, logic circuits, and data structures. Qualified for the National All-Stars round as a finalist by ranking in the top 20% on the ACSL CS Programming contest nationwide.",
    },
  ],
  certifications: [
    {
      name: "AWS Certified Cloud Practitioner",
      issuer: "Amazon Web Services",
      date: "Aug 2025",
      description:
        "Earned the AWS Certified Cloud Practitioner certification, covering cloud concepts, security and compliance, core AWS services, and pricing.",
    },
  ],
};

export default async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const response = await fetch(`${BACKEND_URL}/api/resume`, {
      signal: AbortSignal.timeout(3000),
    });
    if (!response.ok) throw new Error("Backend error");
    const data = await response.json();
    return res.status(200).json(data);
  } catch {
    // Backend unreachable — return embedded fallback data
    return res.status(200).json(fallbackData);
  }
}
