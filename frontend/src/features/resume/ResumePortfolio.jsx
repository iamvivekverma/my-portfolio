import React from "react";
import { Link } from "react-router-dom";

const RuleThick = () => <hr style={{ border: "none", borderTop: "2px solid #111", margin: "8px 0 0" }} />;
const RuleThin = () => <hr style={{ border: "none", borderTop: "1px solid #bbb", margin: "3.5px 0 7px" }} />;

function SectionTitle({ children }) {
  return (
    <div
      style={{
        fontFamily: "'EB Garamond', Georgia, serif",
        fontSize: "10.8pt",
        fontWeight: 700,
        letterSpacing: "0.18em",
        textTransform: "uppercase",
        color: "#0a0a0a",
        marginBottom: "1px",
      }}
    >
      {children}
    </div>
  );
}

function EntryHead({ org, href, location }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "8px" }}>
      <span style={{ fontWeight: 700, fontSize: "10.3pt", color: "#0a0a0a" }}>
        {href ? (
          <a href={href} target="_blank" rel="noreferrer" className="resume-org-link">
            {org}
          </a>
        ) : (
          org
        )}
      </span>
      <span style={{ fontSize: "9pt", color: "#444", whiteSpace: "nowrap", flexShrink: 0 }}>{location}</span>
    </div>
  );
}

function EntryMeta({ role, date }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: "1px", gap: "8px" }}>
      <span style={{ fontStyle: "italic", fontSize: "9.8pt", color: "#2a2a2a" }}>{role}</span>
      <span style={{ fontSize: "9.2pt", color: "#444", whiteSpace: "nowrap", flexShrink: 0 }}>{date}</span>
    </div>
  );
}

function Bullets({ items }) {
  return (
    <ul style={{ listStyle: "none", padding: 0, marginTop: "3.5px" }}>
      {items.map((text) => (
        <li
          key={text}
          style={{
            position: "relative",
            paddingLeft: "13px",
            fontSize: "9.9pt",
            lineHeight: "1.46",
            marginBottom: "2.5px",
            color: "#151515",
          }}
        >
          <span style={{ position: "absolute", left: "1px", top: 0, fontSize: "10pt", color: "#111", lineHeight: "1.46" }}>
            •
          </span>
          <span dangerouslySetInnerHTML={{ __html: text }} />
        </li>
      ))}
    </ul>
  );
}

const contactRowOne = [
  { label: "+91 72096 40726" },
  { label: "iamvivek.verma@icloud.com", href: "mailto:iamvivek.verma@icloud.com" },
  { label: "Jaipur, India" },
];

const contactRowTwo = [
  { label: "linkedin.com/in/whovivekverma", href: "https://linkedin.com/in/whovivekverma" },
  { label: "github.com/iamvivekverma", href: "https://github.com/iamvivekverma" },
  { label: "whovivekverma.vercel.app", href: "https://whovivekverma.vercel.app" },
];

const professionalExperience = [
  {
    org: "EmberKids Chess Academy: Learning Management System",
    href: "https://emberkidschess.com",
    location: "Client project",
    role: "Freelance Full Stack Developer | emberkidschess.com",
    date: "2026",
    bullets: [
      "Built the LMS (Next.js, TypeScript, Node.js, MongoDB) for an academy that earned ₹8 lakh in its first 3 months.",
      "Delivered admin, staff and student portals, class scheduling, and phone and currency handling for 9 countries.",
      "Integrated Wise API and manual payments; fixed a TTL index that would have auto-deleted paid payment records.",
      "Secured the backend with RBAC, access/refresh JWTs and Helmet CSP; fixed mass-assignment vulnerabilities.",
      "Added Redis caching, Node-cron attendance jobs, and email (Nodemailer) and WhatsApp (Twilio) reminders.",
    ],
  },
  {
    org: "Savrig: Independent Web Development Practice",
    href: "https://savrig.vercel.app",
    location: "Jaipur, India",
    role: "Freelance Full Stack Developer | savrig.vercel.app",
    date: "2026 – Present",
    bullets: [
      "Build websites, web apps and SaaS tools for small businesses, and handle their deployment and support.",
      "Shipped client-facing Next.js sites with SEO, lead-capture forms and server-side data sync.",
    ],
  },
];

const technicalProjects = [
  {
    org: "Un BookStep: Tech Learning Platform",
    href: "https://unbookstep.space",
    location: "Live product",
    role: "Creator and Developer | unbookstep.space",
    date: "2026 – Present",
    bullets: [
      "Built video-course, tutorial and Q&amp;A features with Next.js 15, React 19, TypeScript, Express, MongoDB and Redis.",
      "Added AI study and authoring assistants (Groq, OpenRouter, Gemini) with NDJSON streaming and quizzes.",
      "Designed a mentor and admin course studio with OTP onboarding, draft-to-live review and audit trails.",
      "Secured auth with rotating HttpOnly JWTs, Argon2, CSRF tokens and CSP nonces; added SSR SEO and JSON-LD.",
      "Tested sign-up, token-rotation, tutorial and mentor-application flows against temporary MongoDB databases.",
    ],
  },
];

const skills = [
  { label: "Languages", value: "JavaScript (ES6+), TypeScript, HTML5, CSS3; Python and C++ (basics)" },
  { label: "Frontend", value: "React.js, Next.js, Tailwind CSS, Redux Toolkit, Framer Motion, DnD Kit, Vite, responsive design" },
  { label: "Backend", value: "Node.js, Express.js, REST APIs, Zod validation, Redis caching, rate limiting, NDJSON streaming" },
  { label: "Database", value: "MongoDB, Mongoose (schema design, indexing, aggregation, transactions), Redis" },
  { label: "Security & Auth", value: "JWT (access/refresh rotation), RBAC, Argon2, bcrypt, CSRF protection, CSP, Google OAuth, OTP" },
  { label: "AI", value: "LLM API integration (OpenAI, Groq, OpenRouter, Gemini), prompt engineering" },
  { label: "DevOps & Tools", value: "Git, GitHub Actions (CI/CD), Docker, Linux VPS (Nginx, PM2), Vercel, Render, Railway, Jest, Node Test Runner, Postman, Electron" },
];

const achievements = [
  "MERN Stack Web Development (6 months), Grade A+, WsCube Tech, 2026 (Reg. WS/2026/WSJP/54249)",
  "1st place in two frontend competitions, Responsive Magic and Cascading Creativity, WsCube, 2025",
  "Hack Nexus 2.0 (24-hour hackathon): built and presented a working product, Arya College, 2025",
  "Artificial Intelligence Certification (Basic and Advanced), Grade AB, IIT Patna and SBTE Bihar, 2023",
];

const sectionStyle = { marginBottom: "9px" };
const entryStyle = { marginBottom: "8px" };

export default function ResumePortfolio() {
  return (
    <div
      className="resume-print-shell"
      style={{
        background: "#c8c3bc",
        padding: "28px 0 36px",
        minHeight: "100vh",
        fontFamily: "'Source Sans 3', 'Helvetica Neue', Arial, sans-serif",
      }}
    >
      <style>{`
        @import url("https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400;0,600;0,700;1,400&family=Source+Sans+3:wght@400;600;700&display=swap");

        .resume-org-link {
          color: #0a0a0a;
          text-decoration: none;
        }

        .resume-org-link:hover {
          text-decoration: underline;
          text-underline-offset: 2px;
        }

        .resume-toolbar {
          width: min(210mm, calc(100% - 24px));
          margin: 0 auto 14px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
        }

        .resume-tool-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 7px 14px;
          border-radius: 9999px;
          font-size: 13px;
          font-weight: 600;
          border: 1px solid rgba(10, 10, 10, 0.16);
          background: #fff;
          color: #111;
          text-decoration: none;
          cursor: pointer;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
          transition: transform 0.15s ease, background 0.15s ease;
        }

        .resume-tool-btn:hover {
          background: #f5f5f5;
          transform: translateY(-1px);
        }

        .resume-tool-btn-primary {
          background: #111;
          color: #fff;
          border-color: #111;
        }

        .resume-tool-btn-primary:hover {
          background: #27272a;
        }

        @page {
          size: A4;
          margin: 0;
        }

        @media print {
          body {
            margin: 0;
            background: #fff !important;
          }

          .no-print {
            display: none !important;
          }

          .resume-print-shell {
            padding: 0 !important;
            background: #fff !important;
          }

          .resume-sheet {
            box-shadow: none !important;
          }

          .resume-org-link:hover {
            text-decoration: none;
          }
        }
      `}</style>

      <div className="resume-toolbar no-print">
        <Link to="/" className="resume-tool-btn">
          ← Back to Portfolio
        </Link>
        <button
          type="button"
          onClick={() => window.print()}
          className="resume-tool-btn resume-tool-btn-primary"
        >
          Print / Save PDF
        </button>
      </div>

      <div
        className="resume-sheet"
        style={{
          width: "210mm",
          minHeight: "297mm",
          margin: "0 auto",
          background: "#fff",
          padding: "36px 46px 42px",
          boxShadow: "0 10px 60px rgba(0,0,0,0.22)",
          fontSize: "9.8pt",
          color: "#111",
          lineHeight: "1.42",
          WebkitFontSmoothing: "antialiased",
        }}
      >
        <header style={{ textAlign: "center", marginBottom: "9px" }}>
          <h1
            style={{
              fontFamily: "'EB Garamond', Georgia, serif",
              fontSize: "28pt",
              fontWeight: 700,
              letterSpacing: "0.02em",
              lineHeight: 1,
              color: "#0a0a0a",
            }}
          >
            Vivek Kumar
          </h1>
          <div
            style={{
              marginTop: "5px",
              fontSize: "9.8pt",
              fontWeight: 600,
              letterSpacing: "0.02em",
              color: "#3a3a3a",
            }}
          >
            Full Stack Developer | React.js, Next.js, Node.js, TypeScript, MongoDB
          </div>
          <div
            className="resume-contact"
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "3px",
              marginTop: "6px",
              fontSize: "9.2pt",
              color: "#333",
            }}
          >
            {[contactRowOne, contactRowTwo].map((row, rowIndex) => (
              <div key={rowIndex} style={{ display: "flex", justifyContent: "center", flexWrap: "wrap" }}>
                {row.map((item, index) => (
                  <span
                    key={item.label}
                    style={{
                      padding: "0 8px",
                      lineHeight: 1.15,
                      borderRight: index < row.length - 1 ? "1px solid #999" : "none",
                    }}
                  >
                    {item.href ? (
                      <a
                        href={item.href}
                        target={item.href.startsWith("http") ? "_blank" : undefined}
                        rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                        style={{ color: "#111", textDecoration: "none" }}
                      >
                        {item.label}
                      </a>
                    ) : (
                      item.label
                    )}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </header>

        <RuleThick />
        <RuleThin />

        <section style={sectionStyle}>
          <SectionTitle>Summary</SectionTitle>
          <RuleThin />
          <p style={{ fontSize: "9.8pt", color: "#1a1a1a", lineHeight: "1.48", margin: "4px 0" }}>
            Final-year B.Tech Computer Science student who builds and deploys full stack web applications with the MERN
            stack, Next.js and TypeScript. Built a learning management system for a chess academy (client work) and
            Un BookStep, a live learning platform with LLM-powered study tools.
          </p>
        </section>

        <section style={sectionStyle}>
          <SectionTitle>Technical Skills</SectionTitle>
          <RuleThin />
          <div style={{ display: "flex", flexDirection: "column", gap: "2.5px", fontSize: "9.8pt", lineHeight: "1.42" }}>
            {skills.map((skill) => (
              <div key={skill.label}>
                <span style={{ fontWeight: 700, color: "#0a0a0a" }}>{skill.label}: </span>
                <span style={{ color: "#1a1a1a" }}>{skill.value}</span>
              </div>
            ))}
          </div>
        </section>

        <section style={sectionStyle}>
          <SectionTitle>Experience</SectionTitle>
          <RuleThin />
          {professionalExperience.map((experience) => (
            <div key={experience.org} style={entryStyle}>
              <EntryHead org={experience.org} href={experience.href} location={experience.date} />
              <EntryMeta role={experience.role} date={experience.location} />
              <Bullets items={experience.bullets} />
            </div>
          ))}
        </section>

        <section style={sectionStyle}>
          <SectionTitle>Projects</SectionTitle>
          <RuleThin />
          {technicalProjects.map((project) => (
            <div key={project.org} style={entryStyle}>
              <EntryHead org={project.org} href={project.href} location={project.date} />
              <EntryMeta role={project.role} date={project.location} />
              <Bullets items={project.bullets} />
            </div>
          ))}
        </section>

        <section style={sectionStyle}>
          <SectionTitle>Education</SectionTitle>
          <RuleThin />
          <div style={{ marginBottom: "6px" }}>
            <EntryHead org="B.Tech, Computer Science & Engineering (Lateral Entry)" location="2024 – 2027 (expected)" />
            <div style={{ fontSize: "9.6pt", color: "#2a2a2a", marginTop: "1px" }}>
              Arya College of Engineering, Jaipur (RTU)
            </div>
          </div>
          <div>
            <EntryHead org="Diploma, Mechanical Engineering" location="2020 – 2023" />
            <div style={{ fontSize: "9.6pt", color: "#2a2a2a", marginTop: "1px" }}>
              Government Polytechnic Saharsa, Bihar | CGPA 8.2/10
            </div>
          </div>
        </section>

        <section style={sectionStyle}>
          <SectionTitle>Certifications and Achievements</SectionTitle>
          <RuleThin />
          <Bullets items={achievements} />
        </section>
      </div>
    </div>
  );
}