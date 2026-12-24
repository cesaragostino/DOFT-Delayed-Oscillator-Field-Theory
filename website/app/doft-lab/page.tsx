import type { Metadata } from "next";
import Link from "next/link";
import styles from "./access.module.css";

export const metadata: Metadata = {
  title: "DOFT Lab — Research collaboration",
  description:
    "Sign in to the private DOFT research workspace or propose a collaboration on delayed oscillator networks.",
};

export default function LabAccess() {
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <Link className="wordmark" href="/" aria-label="DOFT home">
          <span className="wordmark-mark" aria-hidden="true">
            D
          </span>
          <span>
            <strong>DOFT</strong>
            <small>Delayed Oscillator Field Theory</small>
          </span>
        </Link>
        <Link className="text-link" href="/">
          <span aria-hidden="true">← </span>Research overview
        </Link>
      </header>

      <div className={styles.content}>
        <section aria-labelledby="lab-title">
          <p className="eyebrow">Private research workspace</p>
          <h1 id="lab-title">
            DOFT <em>Lab</em>
          </h1>
          <p className={styles.intro}>
            DOFT Lab is where collaborators plan experiments, compare
            measurements and review findings before publication.
          </p>
          <a
            className="button button-primary"
            href="https://lab.doft.space/"
            rel="noreferrer"
          >
            Sign in to DOFT Lab <span aria-hidden="true">→</span>
          </a>
        </section>

        <section className={styles.invitation} aria-labelledby="collaboration">
          <svg
            viewBox="0 0 44 44"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            width="44"
            height="44"
            aria-hidden="true"
          >
            <g transform="translate(22 22) rotate(-43)">
              <ellipse rx="20" ry="10" />
              <ellipse rx="20" ry="10" transform="rotate(60)" />
              <ellipse rx="20" ry="10" transform="rotate(120)" />
            </g>
            <circle cx="22" cy="22" r="3.5" fill="currentColor" stroke="none" />
          </svg>
          <h2 id="collaboration">Interested in working together?</h2>
          <p>
            We welcome proposals for joint research. To request access, please
            tell us about the question you would like to explore and how our
            work might complement yours.
          </p>
          <p>
            We review each proposal individually and agree on the scope of
            access with our collaborators.
          </p>
          <a
            className="text-link"
            href="mailto:cesar.agostino@gmail.com?subject=DOFT%20Lab%20research%20collaboration"
          >
            cesar.agostino@gmail.com <span aria-hidden="true">↗</span>
          </a>
        </section>
      </div>
    </main>
  );
}
