"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { portfolio } from "@/data/portfolio";
import { projects } from "@/data/projects";
import { themes, workspaces } from "./config";
import { goTo, setTheme } from "./store";

type Line = { input?: string; output: string[] };

const HELP = [
  "help        list commands",
  "whoami      who is this",
  "ls          list workspaces",
  "cd <name>   open a workspace",
  "projects    list projects",
  "skills      list skills",
  "contact     how to reach me",
  "resume      download my resume",
  "theme <n>   " + themes.join(" | "),
  "clear       clear the screen",
];

const COMMANDS = ["help", "whoami", "ls", "cd", "projects", "skills", "contact", "resume", "theme", "clear"];
const SHORTCUTS = ["help", "whoami", "projects", "skills", "resume"];

function run(command: string): string[] {
  const [name, arg = ""] = command.trim().toLowerCase().split(/\s+/);

  switch (name) {
    case "":
      return [];
    case "help":
      return HELP;
    case "whoami":
      return [
        `${portfolio.name}, ${portfolio.subtitle.toLowerCase()}`,
        `${portfolio.year}, ${portfolio.degree}`,
        portfolio.college,
      ];
    case "ls":
      return [workspaces.map((w) => w.id).join("  ")];
    case "cd": {
      const target = arg.replace(/\/$/, "");
      if (target === "" || target === "~" || target === "..") {
        goTo("home");
        return [];
      }
      const workspace = workspaces.find((w) => w.id === target);
      if (!workspace) return [`cd: no such workspace: ${arg}`, "Type ls to see them."];
      goTo(workspace.id);
      return [`opening ${workspace.id}`];
    }
    case "projects":
      return [...projects.map((p) => `${p.title}  ${p.link}`), "Type cd projects for details."];
    case "skills":
      return [
        `languages: ${portfolio.languages.join(", ")}`,
        `core: ${portfolio.concepts.join(", ")}`,
        `interests: ${portfolio.interests.join(", ")}`,
      ];
    case "contact":
      return [portfolio.email, portfolio.social.github, portfolio.social.linkedin];
    case "resume":
      window.location.assign("/api/resume");
      return ["downloading Aman-Negi-Resume.pdf"];
    case "theme": {
      const theme = themes.find((t) => t === arg);
      if (!theme) return [`usage: theme <${themes.join("|")}>`];
      setTheme(theme);
      return [`theme set to ${theme}`];
    }
    case "sudo":
      return arg === "hire" ? ["Permission granted. Email " + portfolio.email] : ["Nice try."];
    default:
      return [`command not found: ${name}`, "Type help for the list."];
  }
}

export default function Terminal() {
  const [lines, setLines] = useState<Line[]>([{ output: ["Type help, or press a button below."] }]);
  const [value, setValue] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [cursor, setCursor] = useState(0);
  const log = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = log.current;
    if (box) box.scrollTop = box.scrollHeight;
  }, [lines]);

  function submit(command: string) {
    if (command.trim()) {
      const next = [...history, command];
      setHistory(next);
      setCursor(next.length);
    }
    if (command.trim().toLowerCase() === "clear") setLines([]);
    else {
      const output = run(command);
      setLines((all) => [...all, { input: command, output }]);
    }
    setValue("");
  }

  function onKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowUp" || e.key === "ArrowDown") {
      e.preventDefault();
      const next = Math.min(history.length, Math.max(0, cursor + (e.key === "ArrowUp" ? -1 : 1)));
      setCursor(next);
      setValue(history[next] ?? "");
    } else if (e.key === "Tab" && value && !e.shiftKey) {
      const match = COMMANDS.find((c) => c.startsWith(value) && c !== value);
      if (match) {
        e.preventDefault();
        setValue(match);
      }
    }
  }

  return (
    <div className="term">
      <div className="term-log" ref={log} role="log" aria-live="polite">
        {lines.map((line, i) => (
          <div key={i}>
            {line.input !== undefined && (
              <p>
                <span className="prompt">aman@arch ~ $</span> {line.input}
              </p>
            )}
            {line.output.map((text, j) => (
              <p key={j} className="term-out">{text}</p>
            ))}
          </div>
        ))}
      </div>

      <form
        className="term-form"
        onSubmit={(e) => {
          e.preventDefault();
          submit(value);
        }}
      >
        <span className="prompt" aria-hidden="true">$</span>
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={onKeyDown}
          aria-label="Terminal command"
          placeholder="help"
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
        />
      </form>

      <div className="chips">
        {SHORTCUTS.map((c) => (
          <button key={c} type="button" className="chip" onClick={() => submit(c)}>
            {c}
          </button>
        ))}
      </div>
    </div>
  );
}
