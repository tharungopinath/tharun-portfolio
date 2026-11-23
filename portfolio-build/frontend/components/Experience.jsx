const EXPERIENCE = [
  {
    role: 'IT Analyst Co-op · Software Engineering',
    badge: true,
    org: 'Entegrus · Chatham, Ontario',
    bullets: [
      'Engineered and deployed an unattended Python telecom expense pipeline integrating Microsoft Graph, Entra ID, Exchange RBAC, and SMTP; automated ZIP/CSV ingestion, billing-cycle validation, financial reconciliation, and report delivery, saving 2-3 hours monthly',
      'Helped architect an on-premises AI platform across dual NVIDIA DGX Spark nodes, running distributed LLM inference with vLLM and integrating LiteLLM, Open WebUI, containerized agent tooling, and Entra ID for a 15-user enterprise pilot',
      'Extended a Python/SQL Server ETL platform supporting ~70,000 utility meters and 4.5B+ historical readings by adding Honeywell meter-reading ingestion with source-data mapping, schema normalization, filtering, and validation',
      'Enhanced the customer-facing AI search by tuning crawler and content-ingestion configurations and evaluating retrieval relevance and generated answers',
      'Built a Genesys Cloud conversational AI outage-reporting workflow with NLU intents, AI-powered slots, speech-recognition tuning, OAuth 2.0, and Microsoft Graph email notifications',
      'Resolved 200+ enterprise IT tickets across system issues, network troubleshooting, and phishing investigations; supported organization-wide workshops on AI-assisted workflows',
    ],
    period: ['Sep 2026', 'Dec 2026'],
  },
  {
    role: 'Teaching Assistant',
    org: 'University of Windsor · COMP-2650, COMP-1000',
    bullets: [
      'Led digital logic and computer architecture labs for 100+ students on Boolean algebra, sequential circuits, finite-state machines, and register-transfer logic',
      'Evaluated circuit designs and assignments, guiding students through logic optimization, state-transition analysis, and debugging',
    ],
    period: ['Sep 2025', 'Apr 2026'],
  },
  {
    role: 'First-Year Representative & Board Member',
    org: 'University of Windsor CS Society',
    bullets: [
      'Represented 700+ students and gathered departmental feedback',
      'Co-organized WinHacks Hackathon and Git & LeetCode workshops',
    ],
    period: ['Oct 2024', 'Oct 2025'],
  },
  {
    role: 'B.Sc. Computer Science, Honours Co-op · Minor in Mathematics',
    org: 'University of Windsor',
    bullets: [
      '89% Major Average · Dean\'s Honor Roll',
      'Presidential Level Entrance Scholarship',
      'AWS Certified Cloud Practitioner (Aug 2025)',
    ],
    period: ['Sep 2024', 'Sep 2028'],
  },
];

export default function Experience() {
  return (
    <section id="experience">
      <div className="sec-head">
        <span className="sec-num">04</span>
        <span className="sec-title">Experience &amp; Education</span>
        <span className="sec-line" />
      </div>

      {EXPERIENCE.map((e, i) => (
        <div key={i} className="exp-item reveal">
          <div>
            <div className="exp-role">
              {e.role}
              {e.badge && <span className="badge-green">● current</span>}
            </div>
            <div className="exp-org">{e.org}</div>
            <ul className="exp-bullets">
              {e.bullets.map((b, j) => <li key={j}>{b}</li>)}
            </ul>
          </div>
          <div className="exp-period">
            {e.period[0]}<br />{e.period[1]}
          </div>
        </div>
      ))}
    </section>
  );
}
