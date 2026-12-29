import type { ReactNode } from "react";
import Link from "next/link";

export function ResearchHeader({
  label,
  home = false,
  children,
}: {
  label: string;
  home?: boolean;
  children: ReactNode;
}) {
  return (
    <header className="site-header page-shell landing-header">
      <Link className="wordmark" href={home ? "#top" : "/"} aria-label="DOFT home">
        <span className="wordmark-mark" aria-hidden="true">
          D
        </span>
        <span>
          <strong>DOFT</strong>
          <small>Delayed Oscillator Field Theory</small>
        </span>
      </Link>
      <nav aria-label={label}>{children}</nav>
      <div className="landing-actions">
        {home ? (
          <a className="header-link" href="#study07">Study 07</a>
        ) : (
          <Link className="header-link" href="/">
            Overview <span aria-hidden="true">↗</span>
          </Link>
        )}
        <Link
          className="lab-link"
          href="/doft-lab"
          aria-label="DOFT Lab · Private research workspace"
        >
          <svg
            aria-hidden="true"
            width="14"
            height="14"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
          >
            <rect x="3.5" y="8.5" width="13" height="9" rx="2" />
            <path d="M6 8.5V6a4 4 0 0 1 8 0v2.5M10 12v2.5" />
          </svg>
          DOFT Lab
        </Link>
      </div>
    </header>
  );
}

export function StudyFooterLinks() {
  return (
    <nav className="study-footer-links" aria-label="Research links">
      <Link href="/">Return to the overview</Link>
      <Link href="/doft-lab">DOFT Lab · Collaborate</Link>
    </nav>
  );
}
