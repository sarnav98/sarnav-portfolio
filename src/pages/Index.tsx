import { useState } from "react";
import { ArrowDown, ArrowUpRight, Download, Github, Linkedin, Mail, MapPin, Menu, X } from "lucide-react";
import { calculateExperienceYears } from "@/lib/experience";

const nav = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Toolkit", href: "#toolkit" },
  { label: "Contact", href: "#contact" },
];

const roles = [
  {
    company: "Deloitte",
    role: "Automation QA",
    period: "Apr 2026 — Present",
    place: "Hyderabad, India",
    detail: "Building and maintaining automated quality workflows for enterprise applications.",
    tags: ["Selenium", "Java", "Cucumber", "Serenity", "Salesforce FSC", "Jira"],
    current: true,
  },
  {
    company: "Tata Consultancy Services",
    role: "Automation Test Engineer",
    period: "Feb 2023 — Apr 2026",
    place: "India",
    detail: "Worked on UI and API automation, regression coverage, and reusable test framework components.",
    tags: ["Selenium", "TestNG", "Cucumber", "Postman", "Allure"],
  },
  {
    company: "RS Software",
    role: "Software Engineer",
    period: "Aug 2022 — Jan 2023",
    place: "Kolkata, India",
    detail: "Worked on payment-domain software quality and automated test coverage.",
    tags: ["WebDriver", "TestNG", "Cucumber", "Jenkins", "SQL"],
  },
  {
    company: "Infogain",
    role: "Software Engineer",
    period: "Jul 2021 — Aug 2022",
    place: "India",
    detail: "Developed test automation and API validation for enterprise applications.",
    tags: ["Selenium", "RestAssured", "Azure DevOps", "Apache POI"],
  },
];

const groups = [
  { name: "Languages", skills: ["Java", "Python", "SQL", "Shell", "PowerShell"] },
  { name: "Automation", skills: ["Selenium", "Playwright", "TestNG", "Cucumber", "JUnit", "Serenity", "RestAssured"] },
  { name: "Platforms & tools", skills: ["Jenkins", "GitHub", "Jira", "Postman", "Azure DevOps", "Maven"] },
  { name: "Data & cloud", skills: ["Oracle", "MySQL", "DB2", "Azure", "GCP", "Terraform"] },
];

const links = [
  { label: "GitHub", value: "github.com/sarnav98", href: "https://github.com/sarnav98", icon: Github },
  { label: "LinkedIn", value: "linkedin.com/in/sarnav-dutta", href: "https://www.linkedin.com/in/sarnav-dutta/", icon: Linkedin },
  { label: "Email", value: "sarnavdutta2011@gmail.com", href: "mailto:sarnavdutta2011@gmail.com", icon: Mail },
];

function SectionHeading({ index, eyebrow, title, note }: { index: string; eyebrow: string; title: string; note?: string }) {
  return (
    <div className="section-heading">
      <div className="section-index">{index}</div>
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
      </div>
      {note && <p className="section-note">{note}</p>}
    </div>
  );
}

export default function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const experience = calculateExperienceYears();

  return (
    <div className="portfolio-shell">
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Sarnav Dutta home">SD<span>.</span></a>
        <button className="mobile-menu-toggle" aria-label={menuOpen ? "Close menu" : "Open menu"} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
        <nav className={menuOpen ? "nav-links nav-open" : "nav-links"} aria-label="Main navigation">
          {nav.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>{item.label}</a>
          ))}
          <a className="nav-contact" href="mailto:sarnavdutta2011@gmail.com" onClick={() => setMenuOpen(false)}>Let’s talk <ArrowUpRight size={15} /></a>
        </nav>
      </header>

      <main id="top">
        <section className="hero-section" id="about">
          <div className="hero-copy">
            <p className="eyebrow hero-kicker"><span className="availability-dot" /> Automation QA · Hyderabad, India</p>
            <h1>Building confidence<br />in every <span>release.</span></h1>
            <p className="hero-description">
              I’m Sarnav, a test automation engineer focused on reliable systems, thoughtful frameworks, and software that works the way people expect.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="mailto:sarnavdutta2011@gmail.com">Get in touch <ArrowUpRight size={16} /></a>
              <a className="button button-secondary" href="https://drive.google.com/file/d/1-gFqIqdxnzU0paJl-Z2xmqDEyv52EsCh/view?usp=sharing" target="_blank" rel="noreferrer">View résumé <Download size={15} /></a>
            </div>
            <div className="social-links">
              {links.slice(0, 2).map(({label, href, icon: Icon}) => (
                <a key={label} href={href} target="_blank" rel="noreferrer"><Icon size={16} /> {label}</a>
              ))}
              <a href="mailto:sarnavdutta2011@gmail.com"><Mail size={16} /> Email</a>
            </div>
          </div>

          <div className="hero-aside" aria-label="Professional summary">
            <div className="monogram-card">
              <div className="monogram-top"><span>PROFILE / 001</span><span>IND · 2026</span></div>
              <div className="monogram">S<span>.</span></div>
              <div className="monogram-caption">Sarnav Dutta<br /><span>Quality engineering</span></div>
              <div className="monogram-rule" />
              <div className="monogram-bottom"><span>MAKE IT WORK.</span><span>MAKE IT TRUSTED.</span></div>
            </div>
            <div className="metric-row">
              <div><strong>{experience}+</strong><span>Years in testing</span></div>
              <div><strong>4</strong><span>Teams & companies</span></div>
              <div><strong>QA</strong><span>Primary discipline</span></div>
            </div>
          </div>
          <a className="scroll-cue" href="#experience"><span>Scroll to explore</span><ArrowDown size={15} /></a>
        </section>

        <section className="intro-strip">
          <p>THE WORK</p>
          <p>Quality engineering for products where reliability matters.</p>
          <span>01 / 04</span>
        </section>

        <section className="content-section experience-section" id="experience">
          <SectionHeading index="01" eyebrow="The path so far" title="Experience" note="A practical mix of enterprise delivery, test design, and automation engineering." />
          <div className="experience-list">
            {roles.map((role, i) => (
              <article className="experience-item" key={role.company}>
                <div className="experience-number">{String(i + 1).padStart(2, "0")}</div>
                <div className="experience-main">
                  <div className="experience-title-row">
                    <div>
                      <h3>{role.company}</h3>
                      <p className="role-name">{role.role}</p>
                    </div>
                    {role.current && <span className="current-label"><span /> Current</span>}
                  </div>
                  <p className="role-detail">{role.detail}</p>
                  <div className="tag-list">{role.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                </div>
                <div className="experience-meta"><span>{role.period}</span><span>{role.place}</span></div>
              </article>
            ))}
          </div>
        </section>

        <section className="toolkit-section" id="toolkit">
          <div className="toolkit-inner">
            <SectionHeading index="02" eyebrow="Tools of the trade" title="My toolkit" note="The technologies I use to build, test, and ship dependable software." />
            <div className="toolkit-grid">
              {groups.map((group, i) => (
                <article className="toolkit-group" key={group.name}>
                  <span className="toolkit-number">0{i + 1}</span>
                  <h3>{group.name}</h3>
                  <div className="tag-list">{group.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="education-section content-section">
          <div className="education-card">
            <div>
              <p className="eyebrow">Education</p>
              <h2>Information Technology</h2>
              <p className="education-school">Techno India Saltlake · MAKAUT</p>
            </div>
            <span className="education-years">2017 — 2021</span>
          </div>
          <div className="education-card certification-card">
            <div>
              <p className="eyebrow">Selected learning</p>
              <h2>CS50x · Harvard University</h2>
              <p className="education-school">Course completed under David J. Malan</p>
            </div>
            <span className="education-years">Computer science</span>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-inner">
            <div>
              <p className="eyebrow">03 / Contact</p>
              <h2>Let’s make<br />quality <span>matter.</span></h2>
              <p className="contact-copy">Interested in engineering, automation, or an opportunity to work together? Drop me a note.</p>
            </div>
            <div className="contact-links">
              {links.map(({label, value, href, icon: Icon}) => (
                <a key={label} href={href} target={label === "Email" ? undefined : "_blank"} rel={label === "Email" ? undefined : "noreferrer"}>
                  <span className="contact-icon"><Icon size={18} /></span>
                  <span><small>{label}</small><strong>{value}</strong></span>
                  <ArrowUpRight size={17} />
                </a>
              ))}
            </div>
          </div>
          <div className="contact-footer"><span>HYDERABAD, INDIA</span><span>DESIGNED WITH INTENTION</span><a href="#top">Back to top ↑</a></div>
        </section>
      </main>
    </div>
  );
}
