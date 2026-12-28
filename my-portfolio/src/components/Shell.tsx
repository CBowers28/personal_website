import Link from "next/link";
import type { ReactNode } from "react";
import { GITHUB, LINKEDIN, RESUME } from "@/lib/content";

/** Header, main and footer: the same on every page. */
export default function Shell({ current, children }: { current?: "home" | "about"; children: ReactNode }) {
  return (
    <>
      <a className="fw-skip" href="#main">Skip to content</a>
      <header className="fw-head">
        <Link href="/" className="fw-name">Christopher Bowers</Link>
        <nav aria-label="Site">
          {/* A plain anchor on the home page: the router ignores a second click on the same #hash. */}
          {current === "home" ? <a href="#work">Work</a> : <Link href="/#work">Work</Link>}
          <Link href="/about" aria-current={current === "about" ? "page" : undefined}>About</Link>
        </nav>
      </header>
      <main id="main" tabIndex={-1}>{children}</main>
      <footer className="fw-foot">
        <nav aria-label="Elsewhere">
          <a href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={GITHUB} target="_blank" rel="noreferrer">GitHub</a>
          <a href={RESUME} target="_blank" rel="noreferrer">Résumé</a>
        </nav>
      </footer>
    </>
  );
}
