"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { portfolio } from "@/data/portfolio";
import { projects } from "@/data/projects";
import { academicRecords } from "@/data/records";
import { workspaces, type WorkspaceId } from "./config";
import { Compose, CopyEmail } from "./Contact";
import Launcher from "./Launcher";
import { goTo, nextTheme, useClock, useTheme, useWorkspace } from "./store";
import Terminal from "./Terminal";
import Wallpaper from "./Wallpaper";
import Window from "./Window";

const external = { target: "_blank", rel: "noreferrer" } as const;

const monogram = String.raw`
    ___     _   __
   /   |   / | / /
  / /| |  /  |/ /
 / ___ | / /|  /
/_/  |_|/_/ |_/
`.slice(1);

const info = [
  ["role", portfolio.subtitle],
  ["degree", "B.Tech CSE"],
  ["college", portfolio.college],
  ["class of", portfolio.graduation],
  ["primary", "C++"],
  ["location", portfolio.location],
];

export default function Desktop() {
  const active = useWorkspace();
  const theme = useTheme();
  const clock = useClock();
  const launcher = useRef<HTMLDialogElement>(null);

  const openLauncher = () => {
    if (!launcher.current?.open) launcher.current?.showModal();
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [active]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        openLauncher();
        return;
      }
      const target = e.target as HTMLElement;
      if (e.ctrlKey || e.metaKey || e.altKey || launcher.current?.open) return;
      if (target.closest("input, textarea")) return;
      if (e.key === "/") {
        e.preventDefault();
        openLauncher();
        return;
      }
      const workspace = workspaces[Number(e.key) - 1];
      if (workspace) goTo(workspace.id);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const space = (id: WorkspaceId, children: ReactNode) => (
    <section
      id={`ws-${id}`}
      className={`workspace ws-${id}`}
      data-active={active === id}
      aria-label={id}
    >
      {id !== "home" && <h2 className="sr-only">{id}</h2>}
      {children}
    </section>
  );

  return (
    <div className="desktop" data-theme={theme}>
      <Wallpaper />

      <header className="bar">
        <div className="pill">
          <button type="button" className="launch" onClick={openLauncher} aria-label="Open app launcher">
            menu
          </button>
        </div>

        <nav className="pill spaces" aria-label="Workspaces">
          {workspaces.map((w, i) => (
            <a key={w.id} href={`#${w.id}`} aria-current={active === w.id ? "page" : undefined}>
              <span className="num">{i + 1}</span> {w.label}
            </a>
          ))}
        </nav>

        <div className="pill clock" suppressHydrationWarning>{clock}</div>

        <div className="pill tray">
          <button type="button" onClick={nextTheme} aria-label={`Change theme, current theme ${theme}`}>
            {theme}
          </button>
          <a href={portfolio.social.github} {...external}>GitHub</a>
          <a href={portfolio.social.linkedin} {...external}>LinkedIn</a>
          <a href="/api/resume" className="resume">Resume</a>
        </div>
      </header>

      <main className="screen">
        {space("home", <>
          <Window title="welcome" area="hero">
            <div className="hero">
              <h1>{portfolio.name}</h1>
              <p className="role">{portfolio.subtitle}</p>
              <p>
                I am a third-year Computer Science Engineering student at {portfolio.college},
                interested in software development, problem solving and building technology
                through code.
              </p>
              <p className="muted">Open to internships and software development opportunities.</p>
              <div className="actions">
                <a href="#projects" className="btn btn-primary">See my projects</a>
                <a href="/api/resume" className="btn">Download resume</a>
                <a href="#contact" className="btn">Contact me</a>
              </div>
              <p className="hint">
                Press <kbd>1</kbd> to <kbd>6</kbd> to switch workspaces, or <kbd>/</kbd> to search.
              </p>
            </div>
          </Window>
          <Window title="fetch" area="fetch">
            <div className="fetch">
              <pre aria-hidden="true">{monogram}</pre>
              <dl>
                {info.map(([key, value]) => (
                  <div key={key}><dt>{key}</dt><dd>{value}</dd></div>
                ))}
              </dl>
            </div>
          </Window>
          <Window title="terminal" area="term">
            <Terminal />
          </Window>
        </>)}

        {space("about", <>
          <Window title="about.md" area="about">
            <div className="prose">
              <h3>About me</h3>
              <p>
                I&apos;m {portfolio.name}, a {portfolio.year} B.Tech Computer Science student
                at {portfolio.college}.
              </p>
              <p>
                My academic journey has helped me build a foundation in computer science, from
                data structures and algorithms to operating systems, databases and computer
                networks.
              </p>
              <p>
                I&apos;m interested in developing my problem-solving abilities and translating
                concepts into practical software projects.
              </p>
            </div>
          </Window>
          <Window title="education.log" area="edu">
            <div className="prose">
              <h3>Bachelor of Technology</h3>
              <p>Computer Science and Engineering</p>
              <p>{portfolio.college}</p>
              <p className="muted">2024 to 2028, currently in third year</p>
              <ol className="years" aria-label="Degree progress: year 3 of 4">
                <li className="done">year 1</li>
                <li className="done">year 2</li>
                <li className="now">year 3</li>
                <li>year 4</li>
              </ol>
            </div>
          </Window>
        </>)}

        {space("projects", <>
          {projects.map((project, i) => (
            <Window key={project.title} title={`~/projects/${project.link.split("/").pop()}`} area={`p${i}`}>
              <div className="prose project">
                <h3>{project.title}</h3>
                <p className="muted">{project.category}</p>
                <p>{project.description}</p>
                {project.technologies.length > 0 && (
                  <ul className="tags">
                    {project.technologies.map((t) => <li key={t}>{t}</li>)}
                  </ul>
                )}
                <a href={project.link} {...external} className="btn">View repository</a>
              </div>
            </Window>
          ))}
        </>)}

        {space("skills", <>
          {[
            { title: "languages", heading: "Programming languages", items: portfolio.languages },
            { title: "core-cs", heading: "Core computer science", items: portfolio.concepts },
            { title: "interests", heading: "Areas of interest", items: portfolio.interests },
          ].map((group) => (
            <Window key={group.title} title={group.title}>
              <div className="prose">
                <h3>{group.heading}</h3>
                <ul className="tree">
                  {group.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
            </Window>
          ))}
        </>)}

        {space("records", <>
          <Window title="~/records">
            <div className="files-wrap">
              <h3>Academic records</h3>
              <p className="muted">
                Marksheets from school and university, hosted on Proton Drive. Select a file
                to view the PDF.
              </p>
              <ul className="files">
                {academicRecords.map((r) => (
                  <li key={r.title}>
                    <a href={r.link} {...external}>
                      <strong>{r.file}</strong>
                      <span>{r.title}: {r.subtitle}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </Window>
        </>)}

        {space("contact", <>
          <Window title="contact" area="info">
            <div className="prose">
              <h3>Let&apos;s build something together</h3>
              <p>
                I&apos;m interested in software development opportunities, internships and
                connecting with people who enjoy building technology.
              </p>
              <p className="email">{portfolio.email}</p>
              <CopyEmail />
              <p><a href={portfolio.social.github} {...external}>github.com/karnetik</a></p>
              <p><a href={portfolio.social.linkedin} {...external}>LinkedIn profile</a></p>
              <p className="muted">© 2026 {portfolio.name}</p>
            </div>
          </Window>
          <Window title="new message" area="mail">
            <Compose />
          </Window>
        </>)}
      </main>

      <Launcher dialog={launcher} />
      <noscript>
        <style>{`.workspace{display:grid!important}.desktop{height:auto!important;overflow:visible!important}`}</style>
      </noscript>
    </div>
  );
}
