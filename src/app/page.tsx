
import {
  ArrowUpRight,
  CodeXml,
  BriefcaseBusiness,
  Mail,
  Code2,
  Database,
  Terminal,
  GraduationCap,
  Cpu,
  Network,
} from "lucide-react";

import Navbar from "@/components/Navbar";
import { portfolio } from "@/data/portfolio";
import { projects } from "@/data/projects";

const skillGroups = [
  {
    title: "Programming Languages",
    icon: Code2,
    items: portfolio.languages,
  },
  {
    title: "Core Computer Science",
    icon: Database,
    items: portfolio.concepts,
  },
  {
    title: "Areas of Interest",
    icon: Cpu,
    items: portfolio.interests,
  },
];

const academicRecords = [
  {
    title: "Class 10",
    subtitle: "Secondary School Certificate",
    link: "https://drive.proton.me/urls/DZMYD9Y1SM#TGuDxxaOb7Ya",
  },
  {
    title: "Class 12",
    subtitle: "Senior Secondary Certificate",
    link: "https://drive.proton.me/urls/8YPZ13400G#XQBEw66I79FI",
  },
  {
    title: "Semester 1",
    subtitle: "B.Tech · Computer Science",
    link: "https://drive.proton.me/urls/V2YRWP35G0#Y4vp7bHa57fy",
  },
  {
    title: "Semester 2",
    subtitle: "B.Tech · Computer Science",
    link: "https://drive.proton.me/urls/R92NAH4CKG#rfJXGoVwj1gn",
  },
  {
    title: "Semester 3",
    subtitle: "B.Tech · Computer Science",
    link: "https://drive.proton.me/urls/E9KKKMFT4C#fIMzddsxIvjL",
  },
  {
    title: "Semester 4",
    subtitle: "B.Tech · Computer Science",
    link: "https://drive.proton.me/urls/FRVKBPQ8J8#Oh7rsd9Upyes",
  },
];

export default function Home() {
  return (
    <>
      <Navbar />

      <main id="top">
        {/* HERO */}
        <section className="hero section-container">
          <div className="hero-content">
            <div className="availability">
              <span className="status-dot" />
              Computer Science Student · Class of 2028
            </div>

            <p className="eyebrow">HELLO, I'M</p>

            <h1>
              {portfolio.name}
              <span className="accent">.</span>
            </h1>

            <h2>
              {portfolio.title}
              <br />
              <span>{portfolio.subtitle}</span>
            </h2>

            <p className="hero-description">
              I am a third-year Computer Science Engineering
              student at {portfolio.college}, interested in
              software development, problem solving and
              building technology through code.
            </p>

            <div className="hero-actions">
              <a href="#projects" className="button-primary">
                Explore my work
                <ArrowUpRight size={17} />
              </a>

              <a href="#contact" className="button-secondary">
                Get in touch
              </a>

              <a href="/api/resume"
                className="button-primary"
              >
                Download Resume
              <ArrowUpRight size={17} />
              </a>

            </div>

            <div className="hero-socials">
              <a
                href={portfolio.social.github}
                target="_blank"
                rel="noreferrer"
              >
                <CodeXml size={18} />
                GitHub
              </a>

              <a
                href={portfolio.social.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                <BriefcaseBusiness size={18} />
                LinkedIn
              </a>

              <a href={`mailto:${portfolio.email}`}>
                <Mail size={18} />
                Email
              </a>
            </div>
          </div>

          <div className="hero-card">
            <div className="terminal-header">
              <div className="terminal-dots">
                <span />
                <span />
                <span />
              </div>
              <span>aman.ts</span>
            </div>

            <div className="terminal-body">
              <p className="code-muted">// A little about me</p>

              <p>
                <span className="code-purple">const</span>{" "}
                <span className="code-blue">developer</span> = {"{"}
              </p>

              <p className="code-indent">
                name: <span className="code-green">"Aman Negi"</span>,
              </p>

              <p className="code-indent">
                degree: <span className="code-green">"B.Tech CSE"</span>,
              </p>

              <p className="code-indent">
                year: <span className="code-orange">3</span>,
              </p>

              <p className="code-indent">
                graduation: <span className="code-green">2028</span>,
              </p>

              <p className="code-indent">
                languages: [
              </p>

              {portfolio.languages.map((language) => (
                <p key={language} className="code-indent-more">
                  <span className="code-green">"{language}"</span>,
                </p>
              ))}

              <p className="code-indent">],</p>

              <p className="code-indent">
                focused: <span className="code-green">"Building"</span>
              </p>

              <p>{"};"}</p>

              <div className="terminal-footer">
                <span className="status-dot" />
                <span>Always learning, always building.</span>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="content-section section-container">
          <div className="section-heading">
            <span>01 / ABOUT</span>
            <h2>A little about me.</h2>
          </div>

          <div className="about-content">
            <div>
              <p>
                I'm {portfolio.name}, a {portfolio.year}
                {" "}B.Tech Computer Science student at
                {" "}{portfolio.college}.
              </p>

              <p>
                My academic journey has helped me build
                a foundation in computer science, from
                data structures and algorithms to operating
                systems, databases and computer networks.
              </p>

              <p>
                I'm interested in developing my problem-solving
                abilities and translating concepts into
                practical software projects.
              </p>
            </div>

            <div className="about-facts">
              <div>
                <GraduationCap />
                <span>Education</span>
                <strong>B.Tech CSE</strong>
              </div>

              <div>
                <Terminal />
                <span>Primary language</span>
                <strong>C++</strong>
              </div>

              <div>
                <Network />
                <span>Career interest</span>
                <strong>Software Engineering</strong>
              </div>

              <div>
                <Cpu />
                <span>Graduation</span>
                <strong>2028</strong>
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="content-section section-container">
          <div className="section-heading">
            <span>02 / SKILLS</span>
            <h2>What I work with.</h2>
            <p>
              Technologies and computer science concepts
              I'm currently learning and working with.
            </p>
          </div>

          <div className="skills-grid">
            {skillGroups.map((group) => {
              const Icon = group.icon;

              return (
                <article className="skill-card" key={group.title}>
                  <Icon size={23} />
                  <h3>{group.title}</h3>

                  <div className="skill-tags">
                    {group.items.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

{/* PROJECTS */}
<section id="projects" className="content-section section-container">
  <div className="section-heading">
    <span>03 / PROJECTS</span>
    <h2>Things I've worked on.</h2>
    <p>
      Academic and personal projects exploring software
      development, algorithms and computer science.
    </p>
  </div>

  <div className="projects-grid">
    {projects.map((project) => (
      <article className="project-card" key={project.title}>
        <div className="project-top">
          <Code2 size={25} />
          <span className="project-status">
            {project.category}
          </span>
        </div>

        <h3>{project.title}</h3>

        <p>{project.description}</p>

        <div className="skill-tags">
          {project.technologies.map((technology) => (
            <span key={technology}>{technology}</span>
          ))}
        </div>

        <a
          href={project.link}
          target="_blank"
          rel="noreferrer"
          className="project-link"
        >
          View repository
          <ArrowUpRight size={17} />
        </a>
      </article>
    ))}
  </div>
</section>


        {/* EDUCATION */}
        <section id="education" className="content-section section-container">
          <div className="section-heading">
            <span>04 / EDUCATION</span>
            <h2>Academic background.</h2>
          </div>

          <div className="education-card">
            <div className="education-marker" />

            <div>
              <span className="education-date">
                2024 — 2028
              </span>

              <h3>
                Bachelor of Technology
              </h3>

              <p>
                Computer Science and Engineering
              </p>

              <strong>{portfolio.college}</strong>

              <span className="education-note">
                Currently pursuing · Third Year
              </span>
            </div>
          </div>
        </section>

      
{/* ACADEMIC RECORDS */}
<section
  id="records"
  className="content-section section-container"
>
  <div className="section-heading">
    <span>05 / ACADEMIC RECORDS</span>
    <h2>My academic journey.</h2>
    <p>
      Academic transcripts and marksheets from my school
      and university education.
    </p>
  </div>

  <div className="records-grid">
    {academicRecords.map((record, index) => (
      <article className="record-card" key={record.title}>
        <div className="record-icon">
          <GraduationCap size={23} />
        </div>

        <div className="record-info">
          <h3>{record.title}</h3>
          <p>{record.subtitle}</p>
        </div>

        <a
          href={record.link}
          target="_blank"
          rel="noreferrer"
          className="record-link"
          aria-label={`Preview ${record.title} marksheet`}
        >
          <ArrowUpRight size={19} />
        </a>
      </article>
    ))}
  </div>

  <p className="records-note">
    Documents are hosted securely on Proton Drive.
    Select a record to view its PDF.
  </p>
</section>


        {/* CONTACT */}
        <section id="contact" className="contact-section section-container">
          <span>05 / CONTACT</span>

          <h2>
            Let's build something
            <span className="accent"> together.</span>
          </h2>

          <p>
            I'm interested in software development
            opportunities, internships and connecting
            with people who enjoy building technology.
          </p>

          <a
            href={`mailto:${portfolio.email}`}
            className="button-primary"
          >
            Say hello
            <ArrowUpRight size={17} />
          </a>

          <div className="contact-email">
            {portfolio.email}
          </div>
        </section>
      </main>

      <footer className="footer section-container">
        <span>© 2026 Aman Negi</span>
        <span>Designed & built with code.</span>

        <a href="#top">Back to top ↑</a>
      </footer>
    </>
  );
}

