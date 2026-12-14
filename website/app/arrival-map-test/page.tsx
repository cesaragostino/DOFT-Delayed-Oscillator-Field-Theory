import type { Metadata } from "next";
import Link from "next/link";
import { assetPath } from "@/lib/site";
import {
  assetBasePlaceholder,
  bodyHtml,
  footerNote,
  hero,
  nav,
} from "./content.generated";
import styles from "./arrival-map-test.module.css";

// This page cites the work of Marco Gericke and names him in its body, with
// his permission (2 December 2026). He outlined the test; its design is
// ours, so the heading, the tab title and the description do not carry his
// name (the author of DOFT, 7 December 2026). It is published: the overview
// links to it and it may be indexed. It is the status of an open test and is
// updated as measurements come in (version 6, 14 December 2026: the second
// test has been opened). Its text, tables and figures are exported
// from the Study 07 notebook (content.generated.ts); this file only gives
// them the site's layout.

export const metadata: Metadata = {
  title: "Does the arrival map carry geometry? — DOFT",
  description:
    "DOFT Study 07: an open prediction test for the step from arrival order to geometry. Two results so far, both against us: no predictive advantage at a single age, and none for how the arrival map changes in time. Updated as measurements come in.",
};

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

function splitQuestion(question: string): [string, string] {
  const sentence = question.charAt(0).toUpperCase() + question.slice(1);
  const cut = sentence.lastIndexOf(" ");
  return cut < 0
    ? ["", sentence]
    : [sentence.slice(0, cut + 1), sentence.slice(cut + 1)];
}

export default function ArrivalMapTestPage() {
  const [lead, last] = splitQuestion(hero.question);
  const [draftLabel, ...otherPills] = hero.pills;
  const html = bodyHtml.replaceAll(
    assetBasePlaceholder,
    assetPath("/arrival-map-test"),
  );

  return (
    <main className={styles.page}>
      <div className="status-strip">
        <div className="page-shell status-strip-inner">
          <span>Study 07 · open test</span>
          <span className="status-strip-divider" aria-hidden="true" />
          <span>Status of an open test, updated as results come in</span>
          <span className="status-strip-date">{draftLabel}</span>
        </div>
      </div>

      <header className="site-header page-shell">
        <Link className="wordmark" href="/" aria-label="DOFT home">
          <span className="wordmark-mark" aria-hidden="true">
            D
          </span>
          <span>
            <strong>DOFT</strong>
            <small>Delayed Oscillator Field Theory</small>
          </span>
        </Link>
        <nav aria-label="Sections of this page">
          {nav.map((item) => (
            <a key={item.id} href={`#${item.id}`}>
              {item.label}
            </a>
          ))}
        </nav>
        <Link className="header-link" href="/">
          Overview <Arrow />
        </Link>
      </header>

      <section className={`page-shell ${styles.hero}`}>
        <div>
          <p className="eyebrow">{hero.kicker}</p>
          <h1>
            {lead}
            <em>{last}</em>
          </h1>
          <p
            className={styles.heroLead}
            dangerouslySetInnerHTML={{ __html: hero.ledeHtml }}
          />
        </div>

        <aside className={styles.provenance}>
          <p>Status of this page</p>
          <strong>{draftLabel}</strong>
          <ul>
            {otherPills.map((pill) => (
              <li key={pill}>{pill}</li>
            ))}
          </ul>
          <span>
            Only what can be observed from outside a node is used for any
            claim here. Both results so far went against us, and they are
            reported first.
          </span>
        </aside>
      </section>

      <article className={styles.article}>
        <div
          className={`page-shell ${styles.prose}`}
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </article>

      <footer>
        <div className={`page-shell ${styles.footer}`}>
          <div>
            <strong>DOFT</strong>
            <p>{footerNote}</p>
          </div>
          <Link href="/">Return to the overview</Link>
          <div className={styles.footerMeta}>
            <p>{draftLabel}</p>
            <p>
              <span>Contact</span>
              <a href="mailto:cesar.agostino@gmail.com">
                cesar.agostino@gmail.com
              </a>
            </p>
            <p>
              <span>AI collaborators</span>
              <a href="https://openai.com">OpenAI</a>
              {" · "}
              <a href="https://www.anthropic.com">Anthropic</a>
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
