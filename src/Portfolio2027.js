import React, { useEffect, useState } from "react";
import "./Portfolio2027.css";

const projects = [
  {
    number: "01",
    name: "SentinelAI",
    type: "FLAGSHIP · SYSTEMS ENGINEERING",
    description:
      "A deterministic telemetry-anomaly detection platform built around immutable data models, explicit failure handling and a thoroughly tested processing pipeline.",
    details: ["Python 3.12", "Pydantic", "pytest", "Data pipelines"],
    outcome: "Automated validation",
    outcomeDetail:
      "Testing and deterministic data models are core to the pipeline.",
    href: "https://github.com/abinashbordoloi/SentinelAI",
    link: "Explore repository",
  },
  {
    number: "02",
    name: "Cross-platform hardware diagnostics",
    type: "INDUSTRY · HP CDX",
    description:
      "Engineering diagnostic tests and investigations across CPU, storage, networking and emerging NPU capabilities, with attention to reliability, platform constraints and actionable results.",
    details: ["C++", "C#", "Windows", "Hardware integration"],
    outcome: "Reliability focus",
    outcomeDetail:
      "Diagnostics target repeatable results across platform configurations.",
    href: "https://github.com/abinashbordoloi",
    link: "View engineering work",
  },
  {
    number: "03",
    name: "AI PC, inference & NPU research",
    type: "TECHNICAL WRITING · RESEARCH",
    description:
      "Exploring how on-device AI moves from models to real systems: inference runtimes, hardware acceleration and the software layers connecting them.",
    details: ["OpenVINO", "ONNX Runtime", "NPU", "AI systems"],
    outcome: "Concept to clarity",
    outcomeDetail:
      "Explains the model-to-device stack for technical audiences.",
    href:
      "https://dev.to/abinashbordoloi/ai-pc-explained-is-it-really-ai-or-just-marketing-understanding-the-npu-behind-the-ai-revolution-hm5",
    link: "Read technical notes",
  },
];

const experience = [
  {
    date: "SEP 2024 — PRESENT",
    role: "Software Developer",
    company: "BoldTek India · Onsite at HP",
    copy:
      "Working with the CDX hardware diagnostics team on software tests, diagnostics and system-level investigations. Focus areas include test reliability, legacy issue resolution, platform compatibility and hardware/software integration.",
    tags: ["C++", "C#", "Windows diagnostics", "Unit testing"],
  },
  {
    date: "2022 — 2023",
    role: "AI / ML Lead",
    company: "Google Developer Student Clubs · Gauhati University",
    copy:
      "Supported the campus developer community through AI/ML learning, peer collaboration and technical sessions.",
    tags: ["Community", "AI/ML", "Technical learning"],
  },
];

const skills = [
  [
    "Systems & software",
    "C++",
    "C#",
    "Python",
    ".NET",
    "OOP",
    "Data structures",
    "Testing",
  ],
  [
    "AI & inference",
    "Machine learning",
    "LLM foundations",
    "Computer vision",
    "NLP",
    "OpenVINO",
    "ONNX Runtime",
  ],
  [
    "Engineering tools",
    "Git",
    "Azure Pipelines",
    "YAML",
    "pytest",
    "Docker",
    "Visual Studio",
  ],
  [
    "Platforms",
    "Windows",
    "ARM64",
    "UWP",
    "Hardware diagnostics",
    "NPU ecosystems",
  ],
];

const articles = [
  {
    date: "2026",
    title: "AI PC explained: the NPU behind the AI revolution",
    copy:
      "A practical look at on-device AI, inference runtimes and what NPUs change for everyday computing.",
    href:
      "https://dev.to/abinashbordoloi/ai-pc-explained-is-it-really-ai-or-just-marketing-understanding-the-npu-behind-the-ai-revolution-hm5",
    label: "Read article",
  },
  {
    date: "ENGINEERING NOTES",
    title: "Building resilient systems at the software–hardware boundary",
    copy:
      "What deterministic tests and careful diagnostics teach us about reliability, platform constraints and failure.",
    href: "#contact",
    label: "Get the next article",
  },
  {
    date: "FIELD GUIDE",
    title: "A clearer way to learn the modern AI systems stack",
    copy:
      "A grounded path through models, runtimes, accelerators and the infrastructure that connects them.",
    href: "https://www.youtube.com/@TechInsightswithAbinash",
    label: "Watch and learn",
  },
];

function Arrow() {
  return (
    <span aria-hidden="true" className="p27-arrow">
      ↗
    </span>
  );
}

function SectionHeading({ eyebrow, title, note }) {
  return (
    <div className="p27-section-heading">
      <div>
        <span className="p27-eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
      </div>
      {note && <p>{note}</p>}
    </div>
  );
}

export default function Portfolio2027() {
  const [theme, setTheme] = useState(() => {
    const savedTheme = window.localStorage.getItem("p27-theme");
    if (savedTheme) return savedTheme;
    return "dark";
  });
  const [formStatus, setFormStatus] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    window.localStorage.setItem("p27-theme", theme);
  }, [theme]);

  function handleContactSubmit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = form.get("name");
    const email = form.get("email");
    const subject = form.get("subject") || "Portfolio enquiry";
    const message = form.get("message");
    const mailto = `mailto:abinashbordoloi07@gmail.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(`From: ${name} <${email}>\n\n${message}`)}`;
    setFormStatus("Opening your email app...");
    window.location.href = mailto;
  }

  return (
    <div className={`p27 p27-${theme}`}>
      <header className="p27-nav">
        <a
          className="p27-wordmark"
          href="#top"
          aria-label="Abinash Bordoloi home"
        >
          AB<span>.</span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#work">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#expertise">Expertise</a>
          <a href="#writing">Writing</a>
          <a href="#contact">Contact</a>
        </nav>
        <div className="p27-nav-actions">
          <button
            className="p27-menu-toggle"
            type="button"
            aria-label={mobileMenuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={mobileMenuOpen}
            aria-controls="p27-mobile-navigation"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <span aria-hidden="true" />
            <span aria-hidden="true" />
          </button>
          <button
            className="p27-theme-toggle"
            type="button"
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            aria-pressed={theme === "dark"}
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          >
            <span aria-hidden="true">{theme === "dark" ? "☀" : "◐"}</span>
          </button>
          <a className="p27-nav-cta" href="mailto:abinashbordoloi07@gmail.com">
            Let’s talk <Arrow />
          </a>
        </div>
        <nav
          className={`p27-mobile-nav${
            mobileMenuOpen ? " p27-mobile-nav-open" : ""
          }`}
          id="p27-mobile-navigation"
          aria-label="Mobile navigation"
        >
          <a href="#about" onClick={() => setMobileMenuOpen(false)}>
            About
          </a>
          <a href="#work" onClick={() => setMobileMenuOpen(false)}>
            Experience
          </a>
          <a href="#projects" onClick={() => setMobileMenuOpen(false)}>
            Projects
          </a>
          <a href="#expertise" onClick={() => setMobileMenuOpen(false)}>
            Expertise
          </a>
          <a href="#writing" onClick={() => setMobileMenuOpen(false)}>
            Writing
          </a>
          <a href="#contact" onClick={() => setMobileMenuOpen(false)}>
            Contact
          </a>
        </nav>
      </header>

      <main id="top">
        <section className="p27-hero p27-wrap">
          <div className="p27-hero-copy">
            <div className="p27-status">
              <i /> SOFTWARE DEVELOPER · AI SYSTEMS
            </div>
            <p className="p27-kicker">
              BUILDING SOFTWARE THAT MEETS THE REAL WORLD.
            </p>
            <h1>
              Engineering at the intersection of <em>software,</em> systems
              &amp; intelligent computing.
            </h1>
            <p className="p27-lede">
              I’m Abinash Bordoloi — a software developer working on hardware
              diagnostics and system-level engineering, while building deeper
              expertise in AI inference and intelligent systems.
            </p>
            <div className="p27-actions">
              <a className="p27-button p27-button-dark" href="#projects">
                Explore selected work <Arrow />
              </a>
              <a
                className="p27-text-link"
                href="https://github.com/abinashbordoloi"
                target="_blank"
                rel="noreferrer"
              >
                GitHub profile <Arrow />
              </a>
            </div>
          </div>
          <div
            className="p27-hero-art"
            aria-label="Abstract illustration of connected software systems"
          >
            <div className="p27-art-grid" />
            <div className="p27-orbit p27-orbit-one" />
            <div className="p27-orbit p27-orbit-two" />
            <div className="p27-core">
              <span>AB</span>
              <small>
                ENGINEERING
                <br />
                MINDSET
              </small>
            </div>
            <div className="p27-node p27-node-a">CODE</div>
            <div className="p27-node p27-node-b">SYSTEMS</div>
            <div className="p27-node p27-node-c">AI</div>
            <div className="p27-art-caption">
              FROM LOW-LEVEL DETAILS
              <br />
              TO INTELLIGENT SYSTEMS
            </div>
          </div>
          <div className="p27-hero-foot">
            <span>BASED IN INDIA</span>
            <span>SOFTWARE · HARDWARE · AI</span>
            <a href="#about">SCROLL TO EXPLORE ↓</a>
          </div>
        </section>

        <section className="p27-intro p27-wrap" id="about">
          <div className="p27-index">01 / ABOUT</div>
          <div className="p27-intro-body">
            <h2>
              Good engineering is more than making things work. It’s
              understanding <em>why</em> they work — and what happens when they
              don’t.
            </h2>
            <p>
              My work sits close to the boundary between software and the
              machines it runs on. In my current role, I contribute to
              diagnostic software and platform investigations. Outside work, I’m
              building SentinelAI and strengthening the foundations needed to
              design dependable AI-powered systems.
            </p>
            <p>
              I value clear abstractions, reproducible behaviour, meaningful
              tests and engineering decisions that can be explained.
            </p>
          </div>
          <div className="p27-intro-aside">
            <span className="p27-aside-label">CURRENT DIRECTION</span>
            <strong>AI Systems Engineering</strong>
            <span>
              Software engineering
              <br />+ inference
              <br />+ systems integration
            </span>
          </div>
        </section>

        <section className="p27-work p27-wrap" id="work">
          <SectionHeading
            eyebrow="02 / EXPERIENCE"
            title="Where I work"
            note="Building dependable software, investigating edge cases and connecting code to real hardware."
          />
          <div className="p27-timeline">
            {experience.map((item) => (
              <article className="p27-role" key={item.role}>
                <div className="p27-role-date">{item.date}</div>
                <div className="p27-role-content">
                  <h3>{item.role}</h3>
                  <div className="p27-company">{item.company}</div>
                  <p>{item.copy}</p>
                  <div className="p27-tags">
                    {item.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
                <span className="p27-role-mark">↗</span>
              </article>
            ))}
          </div>
        </section>

        <section className="p27-projects p27-wrap" id="projects">
          <SectionHeading
            eyebrow="03 / SELECTED WORK"
            title="Work in progress. Built with intent."
            note="A selection of engineering work and technical exploration. Each project reflects a different part of how I think about software."
          />
          <div className="p27-project-grid">
            {projects.map((project) => (
              <article className="p27-project" key={project.number}>
                <div className="p27-project-top">
                  <span>{project.number} / 03</span>
                  <span>{project.type}</span>
                </div>
                <div className="p27-project-visual">
                  {project.number === "01" ? (
                    <div className="p27-visual-pipeline">
                      <b>TELEMETRY</b>
                      <i>→</i>
                      <b>DETECT</b>
                      <i>→</i>
                      <b>INSIGHT</b>
                    </div>
                  ) : project.number === "02" ? (
                    <div className="p27-visual-chip">
                      <div className="p27-chip-core">
                        HW
                        <br />
                        TEST
                      </div>
                      <span>CPU</span>
                      <span>SSD</span>
                      <span>NIC</span>
                      <span>NPU</span>
                    </div>
                  ) : (
                    <div className="p27-visual-ai">
                      <span>MODEL</span>
                      <b>↔</b>
                      <span>RUNTIME</span>
                      <b>↔</b>
                      <span>DEVICE</span>
                    </div>
                  )}
                </div>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <div className="p27-tags">
                  {project.details.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                {project.outcome && (
                  <div className="p27-project-outcome">
                    <span>ENGINEERING OUTCOME</span>
                    <strong>{project.outcome}</strong>
                    <p>{project.outcomeDetail}</p>
                  </div>
                )}
                <a
                  className="p27-project-link"
                  href={project.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  {project.link} <Arrow />
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="p27-expertise p27-wrap" id="expertise">
          <SectionHeading
            eyebrow="04 / TECHNICAL EXPERTISE"
            title="The tools are only part of the craft."
            note="A practical foundation across software development, diagnostics and the growing AI systems stack."
          />
          <div className="p27-skill-grid">
            {skills.map((group, index) => (
              <div className="p27-skill" key={group[0]}>
                <span>0{index + 1}</span>
                <h3>{group[0]}</h3>
                <div className="p27-skill-items">
                  {group.slice(1).map((item) => (
                    <b key={item}>{item}</b>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="p27-education p27-wrap">
          <div className="p27-index">05 / EDUCATION</div>
          <div className="p27-education-list">
            <article>
              <span>2021 — 2025</span>
              <div>
                <h3>B.Sc. · Data Science and Applications</h3>
                <p>Indian Institute of Technology Madras</p>
              </div>
            </article>
            <article>
              <span>2020 — 2024</span>
              <div>
                <h3>B.Tech. · Computer Engineering</h3>
                <p>Gauhati University</p>
              </div>
            </article>
          </div>
        </section>

        <section className="p27-recognition p27-wrap">
          <div className="p27-index">06 / RECOGNITION</div>
          <div className="p27-recognition-content">
            <h2>Learning, contributing &amp; sharing.</h2>
            <div className="p27-recognition-grid">
              <article>
                <span>01</span>
                <h3>AWS + Intel AI/ML Scholarship</h3>
                <p>Selected twice · 2022 &amp; 2023</p>
              </article>
              <article>
                <span>02</span>
                <h3>Azure AI Fundamentals</h3>
                <p>Microsoft foundational certification</p>
              </article>
              <article>
                <span>03</span>
                <h3>Open-source participation</h3>
                <p>GirlScript Summer of Code &amp; GitHub Octernship · 2023</p>
              </article>
              <article>
                <span>04</span>
                <h3>Community leadership</h3>
                <p>AI/ML Lead · GDSC Gauhati University</p>
              </article>
            </div>
          </div>
        </section>

        <section className="p27-writing p27-wrap" id="writing">
          <SectionHeading
            eyebrow="07 / WRITING"
            title="Notes from the systems stack."
            note="Technical ideas, learning notes and explanations for curious builders."
          />
          <div className="p27-article-grid">
            {articles.map((article, index) => (
              <article className="p27-article" key={article.title}>
                <div className="p27-article-meta">
                  <span>0{index + 1}</span>
                  <span>{article.date}</span>
                </div>
                <h3>{article.title}</h3>
                <p>{article.copy}</p>
                <a
                  href={article.href}
                  target={
                    article.href.startsWith("http") ? "_blank" : undefined
                  }
                  rel={
                    article.href.startsWith("http") ? "noreferrer" : undefined
                  }
                >
                  {article.label} <Arrow />
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="p27-contact p27-wrap" id="contact">
          <div className="p27-contact-copy">
            <span className="p27-eyebrow">08 / CONTACT</span>
            <h2>Have a thoughtful problem to solve?</h2>
            <p>
              I’m interested in software engineering, hardware systems and
              applied AI conversations.
            </p>
            <div className="p27-contact-links">
              <a href="mailto:abinashbordoloi07@gmail.com">
                abinashbordoloi07@gmail.com <Arrow />
              </a>
              <a
                href="https://www.linkedin.com/in/abinash-bordoloi/"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn <Arrow />
              </a>
              <a
                href="https://github.com/abinashbordoloi"
                target="_blank"
                rel="noreferrer"
              >
                GitHub <Arrow />
              </a>
            </div>
          </div>
          <form className="p27-contact-form" onSubmit={handleContactSubmit}>
            <label>
              <span>Name</span>
              <input name="name" type="text" autoComplete="name" required />
            </label>
            <label>
              <span>Email</span>
              <input name="email" type="email" autoComplete="email" required />
            </label>
            <label>
              <span>Subject</span>
              <input name="subject" type="text" required />
            </label>
            <label>
              <span>Message</span>
              <textarea name="message" rows="5" required />
            </label>
            <button className="p27-button p27-button-light" type="submit">
              Send message <Arrow />
            </button>
            <p className="p27-form-status" role="status" aria-live="polite">
              {formStatus}
            </p>
          </form>
        </section>
      </main>

      <footer className="p27-footer p27-wrap">
        <a className="p27-wordmark" href="#top">
          AB<span>.</span>
        </a>
        <span>Designed with clarity. Built with curiosity.</span>
        <span>© {new Date().getFullYear()} Abinash Bordoloi</span>
      </footer>
    </div>
  );
}
