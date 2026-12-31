"use client";

import { useState, type RefObject } from "react";
import { portfolio } from "@/data/portfolio";
import { projects } from "@/data/projects";
import { themes, workspaces } from "./config";
import { goTo, setTheme } from "./store";

const openTab = (url: string) => window.open(url, "_blank", "noopener,noreferrer");

const actions = [
  ...workspaces.map((w) => ({ label: `Go to ${w.label}`, run: () => goTo(w.id) })),
  { label: "Download resume", run: () => window.location.assign("/api/resume") },
  { label: "Open GitHub profile", run: () => openTab(portfolio.social.github) },
  { label: "Open LinkedIn profile", run: () => openTab(portfolio.social.linkedin) },
  ...projects.map((p) => ({ label: `Repository: ${p.title}`, run: () => openTab(p.link) })),
  ...themes.map((t) => ({ label: `Theme: ${t}`, run: () => setTheme(t) })),
];

export default function Launcher({ dialog }: { dialog: RefObject<HTMLDialogElement | null> }) {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const matches = actions.filter((a) => a.label.toLowerCase().includes(query.trim().toLowerCase()));

  function choose(index: number) {
    const action = matches[index];
    if (!action) return;
    dialog.current?.close();
    action.run();
  }

  return (
    <dialog
      ref={dialog}
      className="launcher"
      aria-label="App launcher"
      onClose={() => {
        setQuery("");
        setSelected(0);
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) e.currentTarget.close();
      }}
    >
      <div className="launcher-box">
        <input
          autoFocus
          value={query}
          placeholder="Search pages, projects, themes"
          aria-label="Search"
          onChange={(e) => {
            setQuery(e.target.value);
            setSelected(0);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown" || e.key === "ArrowUp") {
              e.preventDefault();
              const step = e.key === "ArrowDown" ? 1 : -1;
              const next = (selected + step + matches.length) % Math.max(matches.length, 1);
              setSelected(next || 0);
              e.currentTarget.parentElement
                ?.querySelectorAll("li")
                [next]?.scrollIntoView({ block: "nearest" });
            } else if (e.key === "Enter") {
              e.preventDefault();
              choose(selected);
            }
          }}
        />
        <ul>
          {matches.map((action, i) => (
            <li key={action.label}>
              <button
                type="button"
                className={i === selected ? "selected" : undefined}
                onMouseMove={() => setSelected(i)}
                onClick={() => choose(i)}
              >
                {action.label}
              </button>
            </li>
          ))}
          {matches.length === 0 && <li className="empty">No matches. Try “resume” or “projects”.</li>}
        </ul>
      </div>
    </dialog>
  );
}
