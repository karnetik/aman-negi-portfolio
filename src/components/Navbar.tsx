
import Link from "next/link";
import {
  CodeXml,
  BriefcaseBusiness,
  Mail,
} from "lucide-react";

import { portfolio } from "@/data/portfolio";

const links = [
  { label: "Academic Records", href: "#records" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="nav-container">
        <Link href="/" className="logo">
          aman<span>.</span>
        </Link>

        <nav className="nav-links">
          {links.map((link) => (
            <a key={link.label} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="nav-socials">
          <a
            href={portfolio.social.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <CodeXml size={18} />
          </a>

          <a
            href={portfolio.social.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <BriefcaseBusiness size={18} />
          </a>

          <a
            href={`mailto:${portfolio.email}`}
            aria-label="Email"
          >
            <Mail size={18} />
          </a>
        </div>
      </div>
    </header>
  );
}

