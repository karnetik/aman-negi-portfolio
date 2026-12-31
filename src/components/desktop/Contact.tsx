"use client";

import { useState } from "react";
import { portfolio } from "@/data/portfolio";

export function Compose() {
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  return (
    <form
      className="compose"
      onSubmit={(e) => {
        e.preventDefault();
        window.location.href = `mailto:${portfolio.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
      }}
    >
      <p className="muted">To: {portfolio.email}</p>
      <label>
        Subject
        <input value={subject} onChange={(e) => setSubject(e.target.value)} />
      </label>
      <label className="grow">
        Message
        <textarea value={message} onChange={(e) => setMessage(e.target.value)} />
      </label>
      <button type="submit" className="btn btn-primary">Open in your email app</button>
    </form>
  );
}

export function CopyEmail() {
  const [status, setStatus] = useState("Copy email address");

  return (
    <button
      type="button"
      className="btn"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(portfolio.email);
          setStatus("Email address copied");
        } catch {
          setStatus("Copy failed: select the address above");
        }
      }}
    >
      {status}
    </button>
  );
}
