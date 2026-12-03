import { ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";

const experience = [
  {
    company: "Deloitte USI",
    role: "Consultant · Automation QA",
    period: "Apr 2026 — Present",
    location: "Hyderabad, India",
    description: "Working on automation for a Salesforce Financial Services Cloud platform in the wealth management domain. Building and maintaining UI automation with Java, Selenium, Cucumber BDD and Serenity BDD.",
    skills: ["Java", "Selenium", "Cucumber BDD", "Serenity BDD", "Salesforce FSC", "Jira"],
  },
  {
    company: "Tata Consultancy Services",
    role: "Automation Test Engineer / QA Lead",
    period: "Feb 2023 — Apr 2026",
    location: "India",
    description: "Automated regression scenarios, improved parallel execution, validated REST APIs and supported release sign-offs. Mentored team members on automation framework practices.",
    skills: ["Selenium", "TestNG", "Cucumber", "Postman", "RestAssured"],
  },
  {
    company: "RS Software",
    role: "Automation Test Engineer",
    period: "Aug 2022 — Jan 2023",
    location: "Kolkata, India",
    description: "Built and maintained Selenium, Cucumber and TestNG automation, improved Gherkin scenario coverage and integrated test execution with Jenkins.",
    skills: ["Selenium", "Cucumber", "TestNG", "Jenkins", "SQL"],
  },
  {
    company: "Infogain",
    role: "Test Analyst",
    period: "Jul 2021 — Aug 2022",
    location: "India",
    description: "Developed data-driven Selenium automation, API validation and regression coverage for enterprise applications.",
    skills: ["Selenium WebDriver", "Apache POI", "RestAssured", "Azure DevOps"],
  },
];

const tools = [
  { title: "Languages", items: "Java, Python, SQL, Gherkin, Shell scripting" },
  { title: "Automation", items: "Selenium WebDriver, Playwright, TestNG, Cucumber, Serenity BDD, JUnit" },
  { title: "API & data", items: "Postman, RestAssured, Oracle, MySQL, DB2" },
  { title: "Delivery", items: "Jenkins, Git, GitHub, Maven, Jira, qTest, Azure DevOps" },
  { title: "Platforms", items: "Salesforce Financial Services Cloud, Azure, GCP, Terraform" },
];

const certifications = [
  "Java Programming Masterclass · Udemy",
  "Big Data 101 · IBM",
  "Big Data Foundations · IBM",
  "Blockchain Essentials · IBM",
  "Developing Dynamic Web Applications · Oracle",
  "Web Designing with HTML5, CSS3 & JavaScript · Oracle",
];

const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/sarnav-dutta/", icon: Linkedin },
  { label: "GitHub", href: "https://github.com/sarnav98", icon: Github },
  { label: "Email", href: "mailto:sarnavdutta2011@gmail.com", icon: Mail },
];

function SectionTitle({ number, title, subtitle }: { number: string; title: string; subtitle?: string }) {
  return (
    <div className="section-title">
      <span className="section-number">{number}</span>
      <div>
        <h2>{title}</h2>
        {subtitle && <p>{subtitle}</p>}
      </div>
    </div>
  );
}

export default function Index() {
  return (
    <main className="portfolio" id="top">
      <header className="header">
        <a className="logo" href="#top">Sarnav<span>.</span></a>
        <nav aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#experience">Experience</a>
          <a href="#tools">Tools</a>
          <a href="#about">About</a>
        </nav>
        <a className="header-contact" href="mailto:sarnavdutta2011@gmail.com">Let’s talk <ArrowUpRight size={15} /></a>
      </header>

      <section className="hero">
        <div className="hero-topline"><span>PORTFOLIO · 2026</span><span>HYDERABAD, INDIA</span></div>
        <p className="hero-label">HELLO, I’M SARNAV DUTTA</p>
        <h1>Automation QA<br /><span>Engineer.</span></h1>
        <div className="hero-bottom">
          <p className="hero-intro">I build reliable test automation for complex software. Focused on scalable frameworks, quality engineering and making releases more dependable.</p>
          <div className="hero-meta">
            <div><strong>5+</strong><span>Years of experience</span></div>
            <div><strong>04</strong><span>Organisations</span></div>
            <div><strong>QA</strong><span>Area of focus</span></div>
          </div>
        </div>
        <a href="#work" className="scroll-link">EXPLORE MY WORK <ArrowDownRight size={16} /></a>
      </section>

      <section className="work-section" id="work">
        <SectionTitle number="01" title="Selected work" subtitle="A project and the kind of engineering problems I enjoy working on." />
        <a className="project-row" href="https://github.com/sarnav98" target="_blank" rel="noreferrer">
          <div className="project-index">01 / PROJECT</div>
          <div className="project-copy">
            <h3>Web-based Medical Chatbot</h3>
            <p>A web chatbot built with HTML, CSS and JavaScript, backed by Google Cloud Dialogflow. Developed as an academic project.</p>
            <span>HTML · CSS · JavaScript · Dialogflow</span>
          </div>
          <ArrowUpRight className="project-arrow" size={22} />
        </a>
        <a className="project-row" href="https://github.com/sarnav98" target="_blank" rel="noreferrer">
          <div className="project-index">02 / CODE</div>
          <div className="project-copy">
            <h3>Automation & engineering projects</h3>
            <p>Explore code, experiments and repositories covering software testing, automation and development.</p>
            <span>GITHUB · OPEN SOURCE · EXPERIMENTS</span>
          </div>
          <ArrowUpRight className="project-arrow" size={22} />
        </a>
      </section>

      <section className="experience-section" id="experience">
        <SectionTitle number="02" title="Experience" subtitle="Five years working across software quality, test automation and enterprise delivery." />
        <div className="experience-list">
          {experience.map((item, index) => (
            <article className="experience-row" key={item.company}>
              <div className="experience-date"><span>0{index + 1}</span><small>{item.period}</small></div>
              <div className="experience-content">
                <div className="experience-heading"><h3>{item.company}</h3><span>{item.location}</span></div>
                <h4>{item.role}</h4>
                <p>{item.description}</p>
                <div className="skill-tags">{item.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="tools-section" id="tools">
        <SectionTitle number="03" title="Tools & technologies" subtitle="A practical toolkit for building and validating software." />
        <div className="tools-list">
          {tools.map((group) => (
            <div className="tool-row" key={group.title}>
              <h3>{group.title}</h3><p>{group.items}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="about-section" id="about">
        <SectionTitle number="04" title="A little about me" />
        <div className="about-grid">
          <div>
            <p className="about-lead">Curious about how software works, and even more interested in making sure it works well.</p>
            <p className="about-copy">I’m an Automation QA Engineer with 5+ years of experience across financial services and enterprise platforms. My work spans UI and API automation, framework development, regression testing and Agile delivery.</p>
          </div>
          <div className="education">
            <p className="eyebrow">EDUCATION</p>
            <h3>Bachelor’s in Information Technology</h3>
            <p>Techno Main Saltlake · Maulana Abul Kalam Azad University of Technology</p>
            <span>2017 — 2021 · 7.57 CGPA</span>
          </div>
        </div>
      </section>

      <section className="certification-section">
        <div className="certification-heading"><p className="eyebrow">CONTINUOUS LEARNING</p><h2>Certifications & learning</h2></div>
        <div className="certification-list">{certifications.map((item) => <p key={item}>{item}</p>)}</div>
      </section>

      <footer className="footer" id="contact">
        <p className="eyebrow">HAVE A PROJECT OR OPPORTUNITY?</p>
        <h2>Let’s work<br /><span>together.</span></h2>
        <a className="footer-email" href="mailto:sarnavdutta2011@gmail.com">sarnavdutta2011@gmail.com <ArrowUpRight size={19} /></a>
        <div className="footer-bottom">
          <span>© 2026 SARNAV DUTTA</span>
          <div>{socials.map(({ label, href, icon: Icon }) => <a key={label} href={href} target={label === "Email" ? undefined : "_blank"} rel={label === "Email" ? undefined : "noreferrer"}><Icon size={15} /> {label}</a>)}</div>
          <a href="#top">BACK TO TOP ↑</a>
        </div>
      </footer>
    </main>
  );
}
