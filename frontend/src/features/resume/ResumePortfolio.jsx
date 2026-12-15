import { Link } from "react-router-dom";

export default function ResumePortfolio() {
  return (
    <div className="resume-root">
      <style>{`
        @import url("https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap");

        .resume-root {
          --ink: #1a1c20;
          --muted: #515862;
          --accent: #1d3a63;
          --rule: #c3cbd8;
          --paper: #ffffff;
          --page: #eef1f5;
          min-height: 100vh;
          background: var(--page);
          color: var(--ink);
          font-family: "Inter", system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif;
          font-size: 14px;
          line-height: 1.5;
          font-feature-settings: "liga" 0, "calt" 0;
          padding: 20px 0 32px;
          box-sizing: border-box;
        }

        @media (prefers-color-scheme: dark) {
          .resume-root:not([data-theme="light"]) {
            --ink: #e8ebf0;
            --muted: #a3abb8;
            --accent: #8fb2e8;
            --rule: #3a4252;
            --paper: #171a20;
            --page: #0e1014;
          }
        }

        .resume-root *,
        .resume-root *::before,
        .resume-root *::after {
          box-sizing: border-box;
        }

        .resume-toolbar {
          max-width: 820px;
          margin: 0 auto 14px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding: 0 4px;
        }

        .resume-tool-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 7px 14px;
          border-radius: 9999px;
          font-size: 13px;
          font-weight: 500;
          font-family: inherit;
          border: 1px solid var(--rule);
          background: var(--paper);
          color: var(--ink);
          text-decoration: none;
          cursor: pointer;
          transition: opacity 0.15s ease, transform 0.15s ease;
        }

        .resume-tool-btn:hover {
          opacity: 0.9;
          transform: translateY(-1px);
          text-decoration: none;
        }

        .resume-tool-btn-primary {
          background: var(--accent);
          color: #ffffff;
          border-color: var(--accent);
        }

        .resume-sheet {
          max-width: 820px;
          margin: 0 auto;
          padding: 40px 48px 36px;
          background: var(--paper);
          color: var(--ink);
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.12);
        }

        .resume-sheet a {
          color: var(--accent);
          text-decoration: none;
        }

        .resume-sheet a:hover {
          text-decoration: underline;
        }

        .resume-sheet a:focus-visible {
          outline: 2px solid var(--accent);
          outline-offset: 2px;
        }

        .resume-sheet h1 {
          margin: 0;
          font-size: 32px;
          line-height: 1.15;
          font-weight: 700;
          letter-spacing: -0.01em;
          color: var(--ink);
        }

        .resume-sheet .headline {
          margin: 4px 0 6px;
          font-size: 15px;
          font-weight: 500;
          color: var(--accent);
        }

        .resume-sheet .contact {
          margin: 0;
          font-size: 13px;
          color: var(--muted);
        }

        .resume-sheet .contact span + span::before,
        .resume-sheet .meta span + span::before {
          content: "|";
          margin: 0 8px;
          color: var(--rule);
        }

        .resume-sheet h2 {
          margin: 20px 0 8px;
          padding-bottom: 3px;
          border-bottom: 1px solid var(--rule);
          font-size: 14px;
          font-weight: 700;
          color: var(--accent);
        }

        .resume-sheet p {
          margin: 0;
        }

        .resume-sheet .skills {
          margin: 0;
          display: grid;
          gap: 2px;
        }

        .resume-sheet .skills div {
          display: block;
        }

        .resume-sheet .skills dt {
          display: inline;
          font-weight: 600;
        }

        .resume-sheet .skills dt::after {
          content: ": ";
        }

        .resume-sheet .skills dd {
          display: inline;
          margin: 0;
        }

        .resume-sheet .entry {
          margin-top: 10px;
        }

        .resume-sheet .entry:first-of-type {
          margin-top: 0;
        }

        .resume-sheet .row {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          gap: 16px;
        }

        .resume-sheet .row .title {
          font-weight: 600;
          font-size: 14.5px;
        }

        .resume-sheet .row .when {
          color: var(--muted);
          font-size: 13px;
          white-space: nowrap;
        }

        .resume-sheet .meta {
          color: var(--muted);
          font-size: 13px;
        }

        .resume-sheet .row.sub {
          margin-top: 0;
        }

        .resume-sheet ul {
          margin: 4px 0 0;
          padding-left: 18px;
          list-style-type: disc;
        }

        .resume-sheet li {
          margin: 2px 0;
          padding-left: 2px;
        }

        .resume-sheet li::marker {
          color: var(--muted);
        }

        .resume-sheet li strong {
          font-weight: 600;
        }

        .resume-sheet .edu .entry {
          margin-top: 8px;
        }

        @media (max-width: 640px) {
          .resume-root {
            padding: 0;
          }

          .resume-toolbar {
            padding: 12px 16px 4px;
            margin-bottom: 8px;
          }

          .resume-sheet {
            margin: 0;
            padding: 24px 18px;
            box-shadow: none;
          }

          .resume-sheet .row {
            flex-direction: column;
            gap: 0;
          }

          .resume-sheet h1 {
            font-size: 26px;
          }
        }

        @page {
          size: A4;
          margin: 10mm 12mm;
        }

        @media print {
          .resume-root {
            --ink: #141414;
            --muted: #4a4f57;
            --accent: #1d3a63;
            --rule: #b9c2d0;
            --paper: #fff;
            --page: #fff;
            background: #fff;
            padding: 0;
            font-size: 9.6pt;
            line-height: 1.42;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }

          .no-print {
            display: none !important;
          }

          .resume-sheet {
            max-width: none;
            margin: 0;
            padding: 0;
            box-shadow: none;
          }

          .resume-sheet h1 {
            font-size: 22pt;
          }

          .resume-sheet .headline {
            font-size: 10.5pt;
          }

          .resume-sheet .contact,
          .resume-sheet .meta,
          .resume-sheet .row .when {
            font-size: 9pt;
          }

          .resume-sheet h2 {
            font-size: 10pt;
            margin-top: 11px;
          }

          .resume-sheet .row .title {
            font-size: 10pt;
          }

          .resume-sheet li {
            break-inside: avoid;
          }

          .resume-sheet a {
            color: var(--accent);
          }
        }
      `}</style>

      <div className="resume-toolbar no-print">
        <Link to="/" className="resume-tool-btn">
          ← Back to Portfolio
        </Link>
        <a
          href="/Vivek_Kumar_Full_Stack_Developer.pdf"
          download="Vivek_Kumar_Full_Stack_Developer.pdf"
          className="resume-tool-btn resume-tool-btn-primary"
        >
          Download PDF
        </a>
      </div>

      <main className="sheet resume-sheet">
        <header>
          <h1>Vivek Kumar</h1>
          <p className="headline">
            Full Stack Developer | React.js, Next.js, Node.js, TypeScript, MongoDB
          </p>
          <p className="contact">
            <span>+91 72096 40726</span>
            <span>
              <a href="mailto:iamvivek.verma@icloud.com">iamvivek.verma@icloud.com</a>
            </span>
            <span>Jaipur, India</span>
          </p>
          <p className="contact">
            <span>
              <a href="https://linkedin.com/in/whovivekverma" target="_blank" rel="noreferrer">
                linkedin.com/in/whovivekverma
              </a>
            </span>
            <span>
              <a href="https://github.com/iamvivekverma" target="_blank" rel="noreferrer">
                github.com/iamvivekverma
              </a>
            </span>
            <span>
              <a href="https://whovivekverma.vercel.app/" target="_blank" rel="noreferrer">
                whovivekverma.vercel.app
              </a>
            </span>
          </p>
        </header>

        <section aria-labelledby="summary">
          <h2 id="summary">Summary</h2>
          <p>
            Final-year B.Tech Computer Science student who builds and deploys full stack web
            applications with the MERN stack, Next.js and TypeScript. Built a learning management
            system for a chess academy (client work) and Un&nbsp;BookStep, a live learning platform
            with LLM-powered study tools.
          </p>
        </section>

        <section aria-labelledby="skills">
          <h2 id="skills">Technical skills</h2>
          <dl className="skills">
            <div>
              <dt>Languages</dt>
              <dd>JavaScript (ES6+), TypeScript, HTML5, CSS3; Python and C++ (basics)</dd>
            </div>
            <div>
              <dt>Frontend</dt>
              <dd>
                React.js, Next.js, Tailwind CSS, Redux Toolkit, Framer Motion, DnD Kit, Vite,
                responsive design
              </dd>
            </div>
            <div>
              <dt>Backend</dt>
              <dd>
                Node.js, Express.js, REST APIs, Zod validation, Redis caching, rate limiting, NDJSON
                streaming
              </dd>
            </div>
            <div>
              <dt>Database</dt>
              <dd>MongoDB, Mongoose (schema design, indexing, aggregation, transactions), Redis</dd>
            </div>
            <div>
              <dt>Security &amp; Auth</dt>
              <dd>
                JWT (access/refresh rotation), RBAC, Argon2, bcrypt, CSRF protection, CSP, Google
                OAuth, OTP
              </dd>
            </div>
            <div>
              <dt>AI</dt>
              <dd>LLM API integration (OpenAI, Groq, OpenRouter, Gemini), prompt engineering</dd>
            </div>
            <div>
              <dt>DevOps &amp; Tools</dt>
              <dd>
                Git, GitHub Actions (CI/CD), Docker, Linux VPS (Nginx, PM2), Vercel, Render,
                Railway, Jest, Node Test Runner, Postman, Electron
              </dd>
            </div>
          </dl>
        </section>

        <section aria-labelledby="experience">
          <h2 id="experience">Experience</h2>

          <article className="entry">
            <div className="row">
              <span className="title">EmberKids Chess Academy: Learning Management System</span>
              <span className="when">2026</span>
            </div>
            <div className="row sub">
              <span className="meta">
                <span>Freelance Full Stack Developer</span>
                <span>
                  <a href="https://emberkidschess.com/" target="_blank" rel="noreferrer">
                    emberkidschess.com
                  </a>
                </span>
              </span>
              <span className="when">Client project</span>
            </div>
            <ul>
              <li>
                Built the LMS (Next.js, TypeScript, Node.js, MongoDB) for an academy that earned ₹8
                lakh in its first 3 months.
              </li>
              <li>
                Delivered admin, staff and student portals, class scheduling, and phone and currency
                handling for 9 countries.
              </li>
              <li>
                Integrated Wise API and manual payments; fixed a TTL index that would have
                auto-deleted paid payment records.
              </li>
              <li>
                Secured the backend with RBAC, access/refresh JWTs and Helmet CSP; fixed
                mass-assignment vulnerabilities.
              </li>
              <li>
                Added Redis caching, Node-cron attendance jobs, and email (Nodemailer) and WhatsApp
                (Twilio) reminders.
              </li>
            </ul>
          </article>

          <article className="entry">
            <div className="row">
              <span className="title">Savrig: Independent Web Development Practice</span>
              <span className="when">2026 – Present</span>
            </div>
            <div className="row sub">
              <span className="meta">
                <span>Freelance Full Stack Developer</span>
                <span>
                  <a href="https://savrig.vercel.app/" target="_blank" rel="noreferrer">
                    savrig.vercel.app
                  </a>
                </span>
              </span>
              <span className="when">Jaipur, India</span>
            </div>
            <ul>
              <li>
                Build websites, web apps and SaaS tools for small businesses, and handle their
                deployment and support.
              </li>
              <li>
                Shipped client-facing Next.js sites with SEO, lead-capture forms and server-side
                data sync.
              </li>
            </ul>
          </article>
        </section>

        <section aria-labelledby="projects">
          <h2 id="projects">Projects</h2>
          <article className="entry">
            <div className="row">
              <span className="title">Un BookStep: Tech Learning Platform</span>
              <span className="when">2026 – Present</span>
            </div>
            <div className="row sub">
              <span className="meta">
                <span>Creator and Developer</span>
                <span>
                  <a href="https://unbookstep.space/" target="_blank" rel="noreferrer">
                    unbookstep.space
                  </a>
                </span>
              </span>
              <span className="when">Live product</span>
            </div>
            <ul>
              <li>
                Built video-course, tutorial and Q&amp;A features with Next.js 15, React 19,
                TypeScript, Express, MongoDB and Redis.
              </li>
              <li>
                Added AI study and authoring assistants (Groq, OpenRouter, Gemini) with NDJSON
                streaming and quizzes.
              </li>
              <li>
                Designed a mentor and admin course studio with OTP onboarding, draft-to-live review
                and audit trails.
              </li>
              <li>
                Secured auth with rotating HttpOnly JWTs, Argon2, CSRF tokens and CSP nonces; added
                SSR SEO and JSON-LD.
              </li>
              <li>
                Tested sign-up, token-rotation, tutorial and mentor-application flows against
                temporary MongoDB databases.
              </li>
            </ul>
          </article>
        </section>

        <section aria-labelledby="education" className="edu">
          <h2 id="education">Education</h2>
          <article className="entry">
            <div className="row">
              <span className="title">
                B.Tech, Computer Science &amp; Engineering{" "}
                <span style={{ fontWeight: 400 }}>(Lateral Entry)</span>
              </span>
              <span className="when">2024 – 2027 (expected)</span>
            </div>
            <p className="meta">Arya College of Engineering, Jaipur (RTU)</p>
          </article>
          <article className="entry">
            <div className="row">
              <span className="title">Diploma, Mechanical Engineering</span>
              <span className="when">2020 – 2023</span>
            </div>
            <p className="meta">
              <span>Government Polytechnic Saharsa, Bihar</span>
              <span>CGPA 8.2/10</span>
            </p>
          </article>
        </section>

        <section aria-labelledby="certs">
          <h2 id="certs">Certifications and achievements</h2>
          <ul>
            <li>
              <strong>MERN Stack Web Development</strong> (6 months), Grade A+, WsCube Tech, 2026
              (Reg. WS/2026/WSJP/54249)
            </li>
            <li>
              <strong>1st place</strong> in two frontend competitions, Responsive Magic and Cascading
              Creativity, WsCube, 2025
            </li>
            <li>
              <strong>Hack Nexus 2.0</strong> (24-hour hackathon): built and presented a working
              product, Arya College, 2025
            </li>
            <li>
              <strong>Artificial Intelligence Certification</strong> (Basic and Advanced), Grade AB,
              IIT Patna and SBTE Bihar, 2023
            </li>
          </ul>
        </section>
      </main>
    </div>
  );
}
