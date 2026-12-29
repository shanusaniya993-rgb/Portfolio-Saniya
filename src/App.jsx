import { useEffect, useState } from "react";
import {
  ArrowDownRight,
  ArrowUp,
  ArrowUpRight,
  Award,
  BarChart3,
  BookOpen,
  BriefcaseBusiness,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronRight,
  Compass,
  Copy,
  Database,
  Download,
  Eye,
  FileSpreadsheet,
  GraduationCap,
  LineChart,
  Mail,
  MapPin,
  Menu,
  Moon,
  Phone,
  Send,
  Sparkles,
  Sun,
  Target,
  Terminal,
  Users,
  X,
} from "lucide-react";
import {
  certifications,
  education,
  experience,
  highlights,
  processSteps,
  profile,
  skillCategories,
} from "./data/profile";
import { BrandLogo, LinkedInIcon } from "./components/Icons";
import HeroConsole from "./components/HeroConsole";
import AnalyticsLab from "./components/AnalyticsLab";
import ResumeModal from "./components/ResumeModal";

const ICON_MAP = {
  spreadsheet: FileSpreadsheet,
  database: Database,
  chart: BarChart3,
  users: Users,
  award: Award,
  terminal: Terminal,
  sparkles: Sparkles,
};

const NAV_ITEMS = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "work", label: "Analytics Lab" },
  { id: "credentials", label: "Credentials" },
  { id: "contact", label: "Contact" },
];

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="section-heading reveal">
      <p className="eyebrow">{eyebrow}</p>
      <div className="section-heading-grid">
        <h2>{title}</h2>
        {description && <p>{description}</p>}
      </div>
    </div>
  );
}

function handleSpotlight(e) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
}

function getInitialTheme() {
  try {
    const saved = window.localStorage.getItem("sk-theme");
    if (saved === "light" || saved === "dark") return saved;
  } catch {
    // ignore storage access issues
  }
  return "dark";
}

function App() {
  const [theme, setTheme] = useState(getInitialTheme);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeNav, setActiveNav] = useState("");
  const [resumeOpen, setResumeOpen] = useState(false);
  const [toast, setToast] = useState("");
  const [msgName, setMsgName] = useState("");
  const [msgSubject, setMsgSubject] = useState("Data Analyst Opportunity");
  const [msgBody, setMsgBody] = useState("");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", theme === "dark" ? "#060b14" : "#f6f7f9");
    }
    try {
      window.localStorage.setItem("sk-theme", theme);
    } catch {
      // ignore
    }
  }, [theme]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const scrollPos = window.scrollY + 180;
      let current = "";
      for (const item of NAV_ITEMS) {
        const section = document.getElementById(item.id);
        if (section && section.offsetTop <= scrollPos) {
          current = item.id;
        }
      }
      setActiveNav(window.scrollY < 260 ? "" : current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -24px 0px" },
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const showToast = (text) => {
    setToast(text);
    window.setTimeout(() => {
      setToast((prev) => (prev === text ? "" : prev));
    }, 2400);
  };

  const copyValue = async (text, label) => {
    try {
      await navigator.clipboard.writeText(text);
      showToast(`${label} copied`);
    } catch {
      showToast(text);
    }
  };

  const handleComposeSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(msgSubject.trim() || "Portfolio Inquiry");
    const greeting = msgName.trim() ? `Hi Saniya,\n\nMy name is ${msgName.trim()}.\n\n` : "Hi Saniya,\n\n";
    const body = encodeURIComponent(
      `${greeting}${msgBody.trim() || "I came across your portfolio and would love to connect."}\n`,
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    showToast("Opening email client");
  };

  const closeMenu = () => setMenuOpen(false);
  const toggleTheme = () => setTheme((prev) => (prev === "dark" ? "light" : "dark"));

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />
      <div className="ambient ambient-three" aria-hidden="true" />

      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <a
          className="brand"
          href="#top"
          aria-label="Saniya Khan — Back to top"
          onClick={closeMenu}
        >
          <span className="brand-mark">
            <BrandLogo />
          </span>
          <span className="brand-copy">
            <strong>{profile.name}</strong>
            <small>{profile.roleShort}</small>
          </span>
        </a>

        <nav
          className={`main-nav ${menuOpen ? "is-open" : ""}`}
          aria-label="Main navigation"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={activeNav === item.id ? "is-active" : ""}
              onClick={closeMenu}
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            className="nav-resume"
            onClick={() => {
              closeMenu();
              setResumeOpen(true);
            }}
          >
            <Eye size={15} /> Resume
          </button>
        </nav>

        <div className="header-tools">
          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <button
            className="menu-button"
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </header>

      <main>
        <section className="hero" id="top">
          <div className="hero-copy reveal">
            <div className="availability-pill">
              <span className="pulse-dot" />
              {profile.availability}
            </div>
            <p className="hero-kicker">
              Excel · SQL · Power BI · Data Visualization
            </p>
            <h1>
              Turning raw data into{" "}
              <span className="serif-accent">clear, actionable</span>{" "}
              <span className="muted-headline">decisions.</span>
            </h1>
            <p className="hero-description">{profile.summaryShort}</p>

            <div className="hero-actions">
              <a className="button button-primary" href="#work">
                Explore Analytics Lab <ArrowDownRight size={17} />
              </a>
              <a
                className="button button-secondary"
                href={profile.resumePdf}
                download="Saniya_Khan_Resume.pdf"
              >
                <Download size={17} /> Download Resume
              </a>
              <button
                type="button"
                className="button button-ghost"
                onClick={() => setResumeOpen(true)}
              >
                Preview CV <ArrowUpRight size={16} />
              </button>
            </div>

            <div className="hero-links" aria-label="Direct contact links">
              <a href={profile.linkedinUrl} target="_blank" rel="noreferrer">
                <LinkedInIcon size={17} /> LinkedIn
              </a>
              <a href={`mailto:${profile.email}`}>
                <Mail size={17} /> {profile.email}
              </a>
              <a href={`tel:${profile.phoneHref}`}>
                <Phone size={16} /> {profile.phoneDisplay}
              </a>
            </div>
          </div>

          <HeroConsole />
        </section>

        <section className="metrics" aria-label="Profile highlights">
          {highlights.map((item) => (
            <article className="metric reveal" key={item.value}>
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </article>
          ))}
        </section>

        <section className="section about-section" id="about">
          <SectionHeading
            eyebrow="01 / About"
            title="Curiosity backed by structured analytical thinking."
            description="Focused on building a strong foundation as a Data Analyst and IT Business Analyst—bridging clean spreadsheets, queries, visuals, and clear communication."
          />

          <div className="about-grid">
            <article className="about-main reveal" onMouseMove={handleSpotlight}>
              <p className="large-copy">
                I enjoy working with data to{" "}
                <strong>identify meaningful patterns</strong>, craft{" "}
                <strong>clear dashboards</strong>, and support smarter{" "}
                <strong>data-driven decisions</strong>.
              </p>
              {profile.summaryParagraphs.map((para) => (
                <p key={para}>{para}</p>
              ))}

              <div className="about-details">
                <div>
                  <MapPin size={18} />
                  <span>
                    <small>Based in</small>
                    {profile.location}
                  </span>
                </div>
                <div>
                  <GraduationCap size={18} />
                  <span>
                    <small>Education</small>
                    Univ. of Rajasthan · 2024
                  </span>
                </div>
                <div>
                  <Target size={18} />
                  <span>
                    <small>Career Target</small>
                    Data &amp; Business Analytics
                  </span>
                </div>
              </div>
            </article>

            <aside className="about-side-stack">
              <div className="about-card reveal" onMouseMove={handleSpotlight}>
                <p className="card-eyebrow">
                  <BookOpen size={14} /> Currently Learning
                </p>
                <div className="learning-pills">
                  {profile.currentlyLearning.map((item) => (
                    <div className="learning-item" key={item}>
                      <span className="learning-dot" />
                      <strong>{item}</strong>
                      <small>Active focus</small>
                    </div>
                  ))}
                </div>
              </div>

              <div className="about-card reveal" onMouseMove={handleSpotlight}>
                <p className="card-eyebrow">
                  <Compass size={14} /> Top Skills &amp; Strengths
                </p>
                {profile.topSkills.map((skill) => (
                  <div className="value-item" key={skill}>
                    <span>
                      <Check size={14} />
                    </span>
                    <p>{skill}</p>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </section>

        <section className="section skills-section" id="skills">
          <SectionHeading
            eyebrow="02 / Capabilities"
            title="A practical toolkit for turning numbers into clarity."
            description="Built around core analytics tools, business context, statistical foundations, and continuous hands-on practice."
          />

          <div className="skills-grid">
            {skillCategories.map(({ id, title, iconKey, accent, description, items }) => {
              const Icon = ICON_MAP[iconKey] || LineChart;
              return (
                <article
                  className={`skill-card accent-${accent} reveal`}
                  key={id}
                  onMouseMove={handleSpotlight}
                >
                  <div className="skill-card-head">
                    <div className="skill-icon">
                      <Icon size={21} />
                    </div>
                    <span className="skill-count">{items.length} skills</span>
                  </div>
                  <h3>{title}</h3>
                  <p className="skill-desc">{description}</p>
                  <div className="skill-tags">
                    {items.map((item) => (
                      <span
                        key={item.name}
                        className={
                          item.status === "Learning"
                            ? "is-learning"
                            : item.status === "Top Skill"
                              ? "is-top"
                              : ""
                        }
                      >
                        {item.name}
                        {item.status === "Learning" && <i>· learning</i>}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="section experience-section" id="experience">
          <SectionHeading
            eyebrow="03 / Experience"
            title="Hands-on roles in analytics & data science."
            description="Practical experience building analytical habits, reporting workflows, and structured problem-solving across two organizations."
          />

          <div className="timeline">
            {experience.map((item) => (
              <article className="timeline-item reveal" key={item.company}>
                <div className="timeline-marker">
                  <span>{item.index}</span>
                </div>
                <div className="timeline-content" onMouseMove={handleSpotlight}>
                  <div className="timeline-topline">
                    <div>
                      <p className="company">{item.company}</p>
                      <h3>{item.role}</h3>
                    </div>
                    <div className="timeline-meta">
                      <span>
                        <CalendarDays size={14} />
                        {item.period}
                      </span>
                      <span className="meta-row">
                        <em className="duration-pill">{item.duration}</em>
                        {item.location && (
                          <>
                            <MapPin size={14} />
                            {item.location}
                          </>
                        )}
                      </span>
                    </div>
                  </div>
                  <p className="timeline-summary">{item.summary}</p>
                  <div className="achievement-grid">
                    {item.focusAreas.map((area) => (
                      <div key={area}>
                        <ChevronRight size={15} />
                        <span>{area}</span>
                      </div>
                    ))}
                  </div>
                  <div className="role-tags">
                    {item.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section work-section" id="work">
          <SectionHeading
            eyebrow="04 / Analytics Lab"
            title="Interactive dashboards, SQL & Excel workflows."
            description="Explore live, interactive demonstrations built with clearly labeled illustrative sample data to reflect how I approach analysis, querying, and visual reporting."
          />

          <AnalyticsLab />

          <div className="process-strip reveal" aria-label="Analytical workflow">
            {processSteps.map((step) => (
              <article key={step.step} className="process-card">
                <span>{step.step}</span>
                <h4>{step.title}</h4>
                <p>{step.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section credentials-section" id="credentials">
          <SectionHeading
            eyebrow="05 / Certifications"
            title="Credentials shaping my analytical foundation."
            description="Focused certifications spanning core data analysis, spreadsheet workflows, Python programming, applied simulations, and AI fundamentals."
          />

          <div className="cert-grid">
            {certifications.map((cert) => {
              const Icon = ICON_MAP[cert.iconKey] || Award;
              return (
                <article
                  key={cert.title}
                  className={`cert-card ${cert.featured ? "is-featured" : ""} reveal`}
                  onMouseMove={handleSpotlight}
                >
                  <div className="cert-top">
                    <span className="cert-icon">
                      <Icon size={21} />
                    </span>
                    <span className="cert-category">{cert.category}</span>
                  </div>
                  <h3>{cert.title}</h3>
                  <p>{cert.description}</p>
                  <div className="cert-footer">
                    <div className="cert-tags">
                      {cert.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                    <span className="cert-verified">
                      <CheckCircle2 size={14} /> Completed
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="section education-section" id="education">
          <SectionHeading
            eyebrow="06 / Education"
            title="Academic background rooted in computer science."
            description="Combining structured technical coursework with analytical thinking developed across undergraduate and senior secondary studies."
          />

          <div className="education-grid">
            {education.map((edu) => (
              <article
                className="education-card reveal"
                key={edu.institution}
                onMouseMove={handleSpotlight}
              >
                <div className="education-top">
                  <div className="education-icon">
                    <GraduationCap size={26} />
                  </div>
                  <div className="edu-badges">
                    <span className="edu-type">{edu.badge}</span>
                    <span className="edu-year">{edu.period}</span>
                  </div>
                </div>
                <h3>{edu.institution}</h3>
                <p className="edu-degree">{edu.degree}</p>
                <p className="edu-detail">{edu.detail}</p>
                <ul className="edu-list">
                  {edu.highlights.map((h) => (
                    <li key={h}>
                      <ChevronRight size={14} />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-copy reveal">
            <p className="eyebrow">07 / Contact</p>
            <h2>
              Let’s turn data into{" "}
              <span className="serif-accent">clearer decisions</span> together.
            </h2>
            <p>
              I’m open to Data Analyst, Business Analytics, and entry-level BI
              opportunities where curiosity, structured thinking, and continuous
              learning create real impact.
            </p>

            <div className="contact-methods">
              <div className="contact-row">
                <a href={`mailto:${profile.email}`} className="contact-row-main">
                  <span>
                    <Mail size={18} />
                  </span>
                  <div>
                    <small>Email</small>
                    <strong>{profile.email}</strong>
                  </div>
                </a>
                <button
                  type="button"
                  className="copy-btn"
                  onClick={() => copyValue(profile.email, "Email")}
                  aria-label="Copy email address"
                  title="Copy email"
                >
                  <Copy size={15} />
                </button>
              </div>

              <div className="contact-row">
                <a href={`tel:${profile.phoneHref}`} className="contact-row-main">
                  <span>
                    <Phone size={18} />
                  </span>
                  <div>
                    <small>Phone</small>
                    <strong>{profile.phoneDisplay}</strong>
                  </div>
                </a>
                <button
                  type="button"
                  className="copy-btn"
                  onClick={() => copyValue(profile.phoneDisplay, "Phone number")}
                  aria-label="Copy phone number"
                  title="Copy phone number"
                >
                  <Copy size={15} />
                </button>
              </div>

              <div className="contact-row">
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-row-main"
                >
                  <span>
                    <LinkedInIcon size={18} />
                  </span>
                  <div>
                    <small>LinkedIn</small>
                    <strong>{profile.linkedinLabel}</strong>
                  </div>
                </a>
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="copy-btn"
                  aria-label="Open LinkedIn profile"
                >
                  <ArrowUpRight size={16} />
                </a>
              </div>

              <div className="contact-row is-static">
                <div className="contact-row-main">
                  <span>
                    <MapPin size={18} />
                  </span>
                  <div>
                    <small>Location</small>
                    <strong>{profile.locationFull}</strong>
                  </div>
                </div>
                <BriefcaseBusiness size={15} className="muted-icon" />
              </div>
            </div>
          </div>

          <form className="contact-form reveal" onSubmit={handleComposeSubmit}>
            <div className="form-head">
              <h3>Send a quick message</h3>
              <p>Opens your default email client pre-addressed to Saniya.</p>
            </div>
            <label>
              <span>Your name</span>
              <input
                type="text"
                placeholder="Recruiter or hiring manager name"
                value={msgName}
                onChange={(e) => setMsgName(e.target.value)}
              />
            </label>
            <label>
              <span>Subject</span>
              <input
                type="text"
                placeholder="Data Analyst Opportunity"
                value={msgSubject}
                onChange={(e) => setMsgSubject(e.target.value)}
              />
            </label>
            <label>
              <span>Message</span>
              <textarea
                rows={4}
                placeholder="Share a quick note about the role, team, or project..."
                value={msgBody}
                onChange={(e) => setMsgBody(e.target.value)}
              />
            </label>
            <button type="submit" className="button button-primary button-full">
              Compose in Email App <Send size={16} />
            </button>
          </form>
        </section>
      </main>

      <footer>
        <a className="brand footer-brand" href="#top">
          <span className="brand-mark">
            <BrandLogo />
          </span>
          <span className="brand-copy">
            <strong>{profile.name}</strong>
            <small>{profile.roleShort}</small>
          </span>
        </a>
        <p>© {new Date().getFullYear()} {profile.name} · Built with React &amp; Vite.</p>
        <div className="footer-actions">
          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <LinkedInIcon size={17} />
          </a>
          <a href={`mailto:${profile.email}`} aria-label="Email">
            <Mail size={17} />
          </a>
          <a href={`tel:${profile.phoneHref}`} aria-label="Call">
            <Phone size={16} />
          </a>
          <a href="#top" aria-label="Back to top" title="Back to top">
            <ArrowUp size={17} />
          </a>
        </div>
      </footer>

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />

      {toast && (
        <div className="toast" role="status" aria-live="polite">
          <CheckCircle2 size={15} /> {toast}
        </div>
      )}
    </div>
  );
}

export default App;
