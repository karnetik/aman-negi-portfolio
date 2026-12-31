"use client";

import { useState, type ReactNode } from "react";

type Props = {
  title: string;
  area?: string;
  children: ReactNode;
};

export default function Window({ title, area, children }: Props) {
  const [full, setFull] = useState(false);

  return (
    <article
      className={full ? "win win-full" : "win"}
      data-area={area}
      onKeyDown={(e) => {
        if (full && e.key === "Escape") setFull(false);
      }}
    >
      <div className="win-inner">
        <header className="win-bar" onDoubleClick={() => setFull(!full)}>
          <span className="win-title">{title}</span>
          <button
            type="button"
            className="win-btn"
            onClick={() => setFull(!full)}
            aria-label={full ? `Restore ${title}` : `Maximize ${title}`}
          >
            {full ? "restore" : "max"}
          </button>
        </header>
        <div className="win-body" tabIndex={0}>{children}</div>
      </div>
    </article>
  );
}
