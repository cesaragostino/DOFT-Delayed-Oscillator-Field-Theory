import type { Metadata } from "next";
import { ResearchHeader, StudyFooterLinks } from "@/app/research-navigation";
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
// updated as measurements come in. The notebook supplies the report text,
// tables and figures (content.generated.ts). The site adds navigation and
// a dated reading guide outside that report.

export const metadata: Metadata = {
  title: "Does the arrival map carry geometry? — DOFT",
  description:
    "DOFT Study 07: an open prediction test for the step from arrival order to geometry. Neither test established a predictive advantage. See the results, the limits of the arrival detector and the public data.",
};

function splitQuestion(question: string): [string, string] {
  const sentence = question.charAt(0).toUpperCase() + question.slice(1);
  const cut = sentence.lastIndexOf(" ");
  return cut < 0
    ? ["", sentence]
    : [sentence.slice(0, cut + 1), sentence.slice(cut + 1)];
}

export default function ArrivalMapTestPage() {
  const [lead, last] = splitQuestion(hero.question);
  const [reportLabel, ...otherPills] = hero.pills;
  // Keep the editorial check attached to the report it reviews. A new
  // notebook export must not inherit this date or this reading of the table.
  const reviewed = reportLabel === "Version 6 · 14 December 2026";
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
          <span>{reportLabel}</span>
          {reviewed && (
            <span className="status-strip-date">Page reviewed 28 December 2026</span>
          )}
        </div>
      </div>

      <ResearchHeader label="Sections of this page">
        {nav.map((item) => (
          <a key={item.id} href={`#${item.id}`}>
            {item.label}
          </a>
        ))}
      </ResearchHeader>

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
          <p>Published test report</p>
          <strong>{reportLabel}</strong>
          <ul>
            {otherPills.map((pill) => (
              <li key={pill}>{pill}</li>
            ))}
          </ul>
          <span>
            We judge the predictions using only observations from outside
            each node. The internal reference helps us check the detector.
          </span>
          {reviewed && (
            <div className={styles.readerNote}>
              <p>Why a time can be missing</p>
              At t = 901, the detector could not assign a time to 610 readings.
              The internal reference shows that the pulse mark arrived during
              the interval analyzed in 192 cases. In one more case it arrived
              after that interval ended. In the remaining 417 cases it did
              not arrive within the five recorded time units.
              <a href="#how-well-we-read-an-arrival-time">
                See the detector check <span aria-hidden="true">↓</span>
              </a>
            </div>
          )}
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
          <StudyFooterLinks />
          <div className={styles.footerMeta}>
            <p>{reportLabel}</p>
            {reviewed && <p>Page reviewed 28 December 2026</p>}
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
