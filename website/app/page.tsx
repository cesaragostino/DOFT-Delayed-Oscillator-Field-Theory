import { Fragment } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  criteria,
  evidenceMap,
  evidenceMapDate,
  evidenceMapGroups,
  evidenceMapTotals,
} from "@/lib/evidence-map";
import {
  rivals,
  rivalsMap,
  rivalsMapDate,
  rivalsTotals,
  type Direction,
  type RivalState,
} from "@/lib/rivals-map";
import { assetPath } from "@/lib/site";

const studies = [
  {
    id: "01",
    title: "Material fingerprints",
    status: "Exploratory",
    summary:
      "A constrained prime-space grammar compressed selected superconducting and superfluid scale ratios. The patterns are descriptive; they do not establish a fundamental mechanism.",
    href: "https://github.com/cesaragostino/DOFT-Delayed-Oscillator-Field-Theory/tree/main/docs/studies/study-01",
  },
  {
    id: "02",
    title: "Structural oscillators",
    status: "Exploratory",
    summary:
      "A layered cluster pipeline turned fingerprint mismatch into structural noise. It remains useful as a model-building record, while its strongest physical interpretations stay unresolved.",
    href: "https://github.com/cesaragostino/DOFT-Delayed-Oscillator-Field-Theory/tree/main/docs/studies/study-02",
  },
  {
    id: "03–04",
    title: "Course corrections",
    status: "No claims retained",
    summary:
      "These studies did not produce conclusions that survived review. Their role in the program is methodological: an explicit gap is more useful than inherited certainty.",
  },
  {
    id: "05",
    title: "Recursive networks",
    status: "Audited negative result",
    summary:
      "The published aggregate remains reproducible, but coupling and metric defects invalidate its main physical interpretations. The failure directly shaped the controls now used in Study 06.",
    href: "https://github.com/cesaragostino/DOFT-Delayed-Oscillator-Field-Theory/tree/main/docs/studies/study-05",
  },
  {
    id: "06",
    title: "Fundamental lock dynamics",
    status: "Sealed oracle",
    summary:
      "A deterministic laboratory for formation, aging, interaction, and failure. It contains the program’s strongest causal results so far—and its most disciplined record of retractions. Sealed 29 July 2026; Study 07 builds on it. Repository private since August 2026 (see access note).",
    href: null,
  },
  {
    id: "07",
    title: "Worldline — the delay-first caldo",
    status: "Active",
    summary:
      "The current laboratory removes space as an input: every distance is a delay, and geometry has to be earned by measurement. A sealed library of 373 onions, a measured causal cone, and small-network campaigns on what sustains a coherent state—two of them held from this page pending an intellectual-property review—with same-day public corrections. Repository private since August 2026 (see access note).",
    href: null,
  },
];

const study07Findings = [
  {
    number: "01",
    label: "Instrument",
    title: "τ-Lab: a relational map of delays, not a map of space.",
    text: (
      <>
        Every point in the <a href="/lab/caldo3d/">explorer</a> is an
        oscillator; the only relational datum is the <em>delay</em> between
        each pair. The 3D scene is a projection (MDS over the delay matrix,
        with fidelity gauges on screen)—there is no space in the model, only
        timing. An audit of this instrument (20 August 2026) found that the
        picture is largely a map of nodal impedance: slow is drawn as far. It
        reads as arrival order from an origin, not as distances, routes or
        closeness. The physics does not depend on the picture: the headline
        correlation survives with the embedding removed, computed directly on
        the raw delay profiles. Seventeen experimental runs load live,
        including the complete species run.
      </>
    ),
  },
  {
    number: "02",
    label: "Census",
    title: "84 species became a sealed library of 373.",
    text: (
      <>
        The first census (three batches) collapsed to{" "}
        <strong>84 unique genotypes</strong>, each with a bench card: its
        stability exponent (σ<sub>max</sub>, the real part of the dominant
        pole) and its resonant response; 57 self-oscillate, 27 decay.
        Deduplicated, that first library holds 128 genotypes. A second
        generation campaign, run without the temporal-sampling censorship of
        the first, added 245 new ones; the resulting{" "}
        <strong>373-onion population</strong> is the sealed base of every
        campaign since, and each onion now carries its constitutional
        clock—the leading eigenvalue at rest, bit-exact against the earlier
        bench cards. Evolved together, the 373 percolate into one giant
        component (368 of 373); no segregation by origin was detected, with
        the caveat that only five onions sit outside the giant component. The
        bench card is measured in isolation—in the soup, the deviation from
        the bench <em>is</em> the interaction. Being closed now: the same
        population is being re-read over a longer life, with the instruments
        built since, before any larger population is grown.
      </>
    ),
  },
  {
    number: "03",
    label: "Sealed prediction",
    title: "Constitution decides what; the cohort decides when.",
    text: (
      <>
        Before running a species-only soup (one copy per genotype), we
        committed a prediction: constitutional instability drives outward
        drift. After an adversarial re-analysis the verdict is precise rather
        than simple. The signal is real but partitioned: it lives among the
        self-oscillators (ρ = +0.34, p = 0.009 at t = 60), survives removal of the
        visualization, but is concentrated in one batch and carries a wide
        confidence interval. An earlier claim that clone families
        “double” the correlation was a sample-size confound: with cohort size
        equalized, the correlations are statistically indistinguishable
        (p = 0.58). What the cohort does change is <strong>timing</strong>—it
        advances onset and ignition without changing slope, ceiling,
        destination, or correlation.
      </>
    ),
  },
  {
    number: "04",
    label: "Sealed + extended",
    title: "The delay map is an ordinal atlas, not a chronometer.",
    text: (
      <>
        We kicked one oscillator and timed first arrivals at the other 149
        (paired surgery: identical twin runs, kick minus control). Arrival{" "}
        <em>order</em> follows the delay map (ρ = 0.91, reproduced by an
        independent method)—but arrival <em>times</em> don’t wait for the
        direct link: the medium is a dense web where signals travel
        multi-hop. No arrival-speed number survived re-analysis, so none is
        quoted. The pre-registered multi-source test then ran: eight origins
        from different blocks, 28 shared source pairs where the perspectives
        could contradict each other. They admit{" "}
        <strong>one common relational structure</strong> (ordinal
        consistency 0.9992; the best of 1,000 null draws reached 0.98), and
        the order is perspectival—it is not dictated by the destination’s
        impedance. What the atlas is not: a metric. Reciprocity is
        asymmetric and 11.9% of triangles violate the triangle inequality.
        Order, yes; clean geometry, no. Not closed: whether a geometry can be
        earned from measured response rather than from the delay map. That
        instrument is specified and paused.
      </>
    ),
  },
  {
    number: "05",
    label: "Reproduced",
    title: "Same blocks, different history.",
    text: (
      <>
        Two frontier runs with different random seeds—and different
        lifespans—partition into exactly the same six blocks: identical sizes
        [68, 32, 30, 6, 6, 4] and identical membership,{" "}
        <strong>Jaccard 1.0 in all six</strong>. Earlier cross-seed
        comparisons scored 0.9–1.0; here the match is exact. The partition of
        this population is not a statistical tendency: membership is
        deterministic across the realizations tested.
      </>
    ),
  },
  {
    number: "06",
    label: "Measured",
    title: "Ignition is a schedule, not a switch.",
    text: (
      <>
        Between two run lifespans the set of ignited units grows from 9 to
        25—and the later set contains the earlier one. The wave advances
        mostly in constitutional order, with measurable exceptions in both
        directions: one unit ignites with a negative stability exponent
        (recruited by the network, not by its constitution), and the five
        most unstable genotypes never ignite in any run. An ordered process
        with exceptions we can point to—not a binary threshold.
      </>
    ),
  },
  {
    number: "07",
    label: "Sealed + replicated",
    title: "The past is a state variable.",
    text: (
      <>
        Two realizations sharing a bit-identical present but different
        retained delay-line content evolve differently—and the difference is
        causal, measured, and replicated across seeds. Draining the present
        energy of the dominant subnetwork leaves the collective rate
        unchanged (0.994×); erasing that subnetwork&apos;s <em>history</em>
        —present verified intact—collapses it (0.171×), with recovery
        staggered link-by-link at times predicted blind, pre-registered, from
        each link&apos;s own measured delay (exact 6/6 order in the
        replication, p&nbsp;=&nbsp;1/720). <strong>Patent pending.</strong>
      </>
    ),
  },
  {
    number: "08",
    label: "Sealed + replicated",
    title: "Beyond the spectrum.",
    text: (
      <>
        A synthetic past that preserves the full cross-spectral matrix and
        variance of the original (phases randomized) accelerates the
        transient ×1.16–1.23—replicated on an independent second realization
        at matched magnitude. The information the system reads from its past
        is not contained in its spectral summary. Declared honestly: the
        surrogate also de-stationarizes the past; the operator family
        disclosed with the filing (band-selective, time-reversal,
        block-shuffle) is the tomography that separates those readings.{" "}
        <strong>Patent pending.</strong>
      </>
    ),
  },
  {
    number: "09",
    label: "Sealed",
    title: "The arrow carries physics.",
    text: (
      <>
        Reversing the retained past in time—power spectrum and
        autocorrelation preserved exactly—does not reproduce that
        acceleration: it suppresses the dynamics (0.52–0.56× in the mid
        window), and per-link growth tracks the epoch content re-read under
        the time mirror (6/6 links). Which epoch is read <em>when</em>{" "}
        carries causal effect beyond the spectral summary. Single-instance so
        far (n&nbsp;=&nbsp;1 seed, declared). <strong>Patent pending.</strong>
      </>
    ),
  },
  {
    number: "10",
    label: "Sealed",
    title: "What a kick propagates: a linear cone, ordered by delay.",
    text: (
      <>
        One kick at one of five sources in the 373-onion population, first
        arrivals timed at all 372 targets against a twin that received no
        kick. The cone measured at the working dose <em>is</em> the linear
        cone: at a hundredth and a fiftieth of the dose the arrival times
        agree to within one tick for 98% of targets (ρ = 1 ± 3.5·10
        <sup>−4</sup>), the non-linearity scales as second order (confirmed
        with the sign of the kick reversed), and the numerical floor was
        measured with its own clock rather than assumed. The “bursts” that
        once looked like responses are events of the population itself—
        present, tick for tick, in twins that were never kicked. Scope: one
        population, five sources, one time of kick. Not closed: a second
        population, and a dispersion relation read on this linear cone—the
        first observable on the road to “mass”—are defined and not yet run.
      </>
    ),
  },
];

const evidence = [
  {
    number: "01",
    label: "Reproduced",
    title: "Failure can announce itself.",
    text: (
      <>
        In one configured failure mode, a fluctuation in edge-flow variability
        preceded <strong>45 of 46</strong> observed breakdowns. It is a
        promising precursor, not yet a universal failure law.
      </>
    ),
  },
  {
    number: "02",
    label: "Falsification",
    title: "Instantaneous energy is not the state.",
    text: (
      <>
        Fold-back and intervention tests found trajectories with comparable
        energy but very different growth rates. The relevant state is
        history-dependent: epoch, phase organization, and accumulated
        dissipation matter.
      </>
    ),
  },
  {
    number: "03",
    label: "Measured",
    title: "Internal age leaves a spectral trace.",
    text: (
      <>
        In the controlled S2 sector, the effective frequency follows{" "}
        <span className="inline-equation">
          ω<sub>eff</sub> = ω<sub>0</sub>√(1 + 0.1b)
        </span>
        , where <em>b</em> is accumulated model age. External readout tracks
        that age in near-homogeneous pairs and breaks when sustained age
        asymmetry becomes large.
      </>
    ),
  },
  {
    number: "04",
    label: "Causal",
    title: "A link changes the clock.",
    text: (
      <>
        Paired branches share a bit-identical trajectory until the connection
        is switched on. The same-sign differential clock splitting appears
        across four independent draws, while the controlled paired branches
        identify the link as its cause. Paired runs also expose an earlier
        death through boundary drain.
      </>
    ),
  },
];

const lifetimePairs = [
  { label: "A · draw 3", connected: 93.6, sham: 125.5 },
  { label: "B · draw 3", connected: 117.0, sham: 125.6 },
  { label: "A · draw 4", connected: 113.0, sham: 131.1 },
  { label: "B · draw 4", connected: 125.3, sham: 131.1 },
];

const methodSteps = [
  ["01", "Pre-register", "State the observable, gate, and possible verdicts."],
  ["02", "Attack the design", "Review for leakage, confounds, and circular tests."],
  ["03", "Seal the instrument", "Commit the driver before opening the result."],
  ["04", "Run paired branches", "Change one cause and preserve shared history."],
  ["05", "Judge independently", "Recompute the claimed number from the artifact."],
  ["06", "Keep the correction", "Retractions remain attached to the evidence trail."],
];

const repositories = [
  {
    name: "Central index",
    detail: "Theory, audited findings, references, and this website",
    href: "https://github.com/cesaragostino/DOFT-Delayed-Oscillator-Field-Theory",
  },
  {
    name: "Study 01",
    detail: "Superconductors and superfluid helium",
    href: "https://github.com/cesaragostino/doft-study01-superconductors",
  },
  {
    name: "Study 02",
    detail: "Structural oscillator model",
    href: "https://github.com/cesaragostino/doft-study02-structural-oscillator",
  },
  {
    name: "Study 05",
    detail: "Recursive oscillator networks",
    href: "https://github.com/cesaragostino/doft-study05-internal-string-layers-below-quark",
  },
  {
    name: "Study 06",
    detail: "Fundamental lock dynamics · sealed oracle · repo private (see note)",
    href: "#repo-access",
  },
  {
    name: "Study 07",
    detail: "Worldline · τ-fundamental caldo · active · repo private (see note)",
    href: "#repo-access",
  },
];

const papers = [
  {
    title: "Prime-space fingerprints of superconductors and superfluid helium",
    detail: "Study 01 preprint · November 2025 · doi:10.5281/zenodo.17620713",
    href: "https://zenodo.org/records/17620713",
  },
  {
    title: "Integer participation and structural noise in superconducting clusters",
    detail: "Study 02 preprint · December 2025 · doi:10.5281/zenodo.17784477",
    href: "https://zenodo.org/records/17784477",
  },
  {
    title: "Coherence scaling in hierarchical oscillator networks",
    detail:
      "Study 05 preprint, v1.1 · January 2026 · doi:10.5281/zenodo.18214459",
    href: "https://zenodo.org/records/18214459",
  },
  {
    title: "DOFT central repository, archived release",
    detail: "Software record v0.1.4 · September 2025 · doi:10.5281/zenodo.17014532",
    href: "https://zenodo.org/records/17014532",
  },
];

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

function EvidenceMap() {
  const cellLabel = (value: 0 | 1 | null) =>
    value === 1 ? "evidence" : value === null ? "not applicable yet" : "not yet";
  return (
    <figure className="north-map" aria-labelledby="north-map-caption">
      <div className="map-heading">
        <div>
          <p className="mini-label">Evidence map · reviewed {evidenceMapDate}</p>
          <h3>Sixteen stations on the road, scored on seven criteria.</h3>
        </div>
        <div className="map-legend" aria-label="Legend">
          <span>
            <i className="map-cell yes" /> evidence with a notebook citation
          </span>
          <span>
            <i className="map-cell" /> not yet
          </span>
          <span>
            <i className="map-cell na" /> criterion not applicable yet
          </span>
        </div>
      </div>
      <div
        className="map-grid"
        role="table"
        aria-label="DOFT evidence map: sixteen stations scored on seven criteria"
      >
        <div className="map-head" role="row">
          <span role="columnheader" aria-label="Station id" />
          <span role="columnheader">Station</span>
          <span className="map-head-cells" role="columnheader">
            {criteria.map((criterion) => (
              <abbr key={criterion.key} title={criterion.label}>
                {criterion.short}
              </abbr>
            ))}
          </span>
          <span role="columnheader">Returned</span>
        </div>
        {evidenceMapGroups.map((group) => (
          <Fragment key={group.key}>
            <div className="map-group" role="row">
              <span role="cell">{group.label}</span>
              <span role="cell">
                {group.yes} of {group.applicable} cells · {group.sealed} of{" "}
                {group.stations} stations sealed
              </span>
            </div>
            {evidenceMap
              .filter((station) => station.group === group.key)
              .map((station) => (
                <div className="map-row" role="row" key={station.id}>
                  <span className="map-id" role="cell">
                    {station.id}
                  </span>
                  <span className="map-name" role="cell">
                    {station.name}
                  </span>
                  <span
                    className="map-cells"
                    role="cell"
                    aria-label={`${station.yes} of ${station.applicable} criteria: ${
                      station.met.length ? station.met.join(", ") : "none"
                    }`}
                  >
                    {criteria.map((criterion) => {
                      const value = station.cells[criterion.key];
                      return (
                        <i
                          key={criterion.key}
                          className={`map-cell${value === 1 ? " yes" : value === null ? " na" : ""}`}
                          title={`${criterion.label}: ${cellLabel(value)}`}
                        />
                      );
                    })}
                  </span>
                  <span className={`map-result tone-${station.tone}`} role="cell">
                    {station.result}
                  </span>
                </div>
              ))}
          </Fragment>
        ))}
      </div>
      <div className="map-totals">
        <div>
          <strong>
            {evidenceMapTotals.yes} / {evidenceMapTotals.applicable}
          </strong>
          <span>cells with evidence</span>
        </div>
        {evidenceMapGroups.map((group) => (
          <div key={group.key}>
            <strong>
              {group.yes} / {group.applicable}
            </strong>
            <span>
              {group.label.toLowerCase()} · {group.sealed} of {group.stations}{" "}
              stations sealed
            </span>
          </div>
        ))}
      </div>
      <figcaption id="north-map-caption">
        A filled cell is one piece of evidence with a notebook citation, not a
        confirmation of the phenomenon named; the label on the right says what
        the station actually returned. Criteria: defined with a tested script,
        measured, sealed with its scope, replicated across seeds, topologies,
        genomes and network sizes. The map changes only by measurement and is
        exported from the notebook’s sealed record.
      </figcaption>
    </figure>
  );
}

function RivalsMap() {
  const stateLabel: Record<RivalState, string> = {
    open: "not attacked yet",
    testing: "under test",
    excluded: "rival excluded by measurement",
    partial: "rival explains part",
    wins: "rival wins",
    na: "not applicable",
  };
  const directionLabel: Record<Direction, string> = {
    toward: "toward",
    away: "away",
    mixed: "both ways",
    open: "not adjudicated",
    unmeasured: "not measured",
  };
  const directionTone: Record<Direction, string> = {
    toward: "confirmed",
    away: "negative",
    mixed: "mixed",
    open: "recorded",
    unmeasured: "none",
  };
  return (
    <figure className="north-map" aria-labelledby="rivals-map-caption">
      <div className="map-heading">
        <div>
          <p className="mini-label">Rivals table · reviewed {rivalsMapDate}</p>
          <h3>The same sixteen stations, against seven cheaper explanations.</h3>
        </div>
        <div className="map-legend" aria-label="Legend">
          <span>
            <i className="map-cell excluded" /> rival excluded by measurement
          </span>
          <span>
            <i className="map-cell partial" /> rival explains part
          </span>
          <span>
            <i className="map-cell wins" /> rival wins
          </span>
          <span>
            <i className="map-cell testing" /> under test
          </span>
          <span>
            <i className="map-cell" /> not attacked yet
          </span>
          <span>
            <i className="map-cell na" /> not applicable
          </span>
        </div>
      </div>
      <div
        className="map-grid"
        role="table"
        aria-label="DOFT rivals table: sixteen stations against seven cheaper explanations"
      >
        <div className="map-head" role="row">
          <span role="columnheader" aria-label="Station id" />
          <span role="columnheader">Station</span>
          <span className="map-head-cells" role="columnheader">
            {rivals.map((rival) => (
              <abbr key={rival.key} title={`${rival.label}. ${rival.question}`}>
                {rival.short}
              </abbr>
            ))}
          </span>
          <span role="columnheader">Points</span>
        </div>
        {evidenceMapGroups.map((group) => {
          const stations = rivalsMap.filter(
            (station) => station.group === group.key,
          );
          const cells = stations.flatMap((station) =>
            Object.values(station.cells),
          );
          const applicable = cells.filter((value) => value !== "na").length;
          const attacked = cells.filter(
            (value) =>
              value === "excluded" || value === "partial" || value === "wins",
          ).length;
          return (
            <Fragment key={group.key}>
              <div className="map-group" role="row">
                <span role="cell">{group.label}</span>
                <span role="cell">
                  {applicable === 0
                    ? "no observable to attack yet"
                    : `${attacked} of ${applicable} rival cells attacked`}
                </span>
              </div>
              {stations.map((station) => (
                <div className="map-row rivals-row" role="row" key={station.id}>
                  <span className="map-id" role="cell">
                    {station.id}
                  </span>
                  <span className="map-name" role="cell">
                    {station.name}
                  </span>
                  <span className="map-cells" role="cell">
                    {rivals.map((rival) => {
                      const value = station.cells[rival.key];
                      return (
                        <i
                          key={rival.key}
                          className={`map-cell${value === "open" ? "" : ` ${value}`}`}
                          title={`${rival.label}: ${stateLabel[value]}`}
                        />
                      );
                    })}
                  </span>
                  <span
                    className={`map-result tone-${directionTone[station.direction]}`}
                    role="cell"
                  >
                    {directionLabel[station.direction]}
                  </span>
                </div>
              ))}
            </Fragment>
          );
        })}
      </div>
      <div className="map-totals">
        <div>
          <strong>
            {rivalsTotals.attacked} / {rivalsTotals.applicable}
          </strong>
          <span>rival cells attacked by a measurement</span>
        </div>
        <div>
          <strong>{rivalsTotals.wins}</strong>
          <span>where the rival wins</span>
        </div>
        <div>
          <strong>{rivalsTotals.partial}</strong>
          <span>where it explains part</span>
        </div>
        <div>
          <strong>{rivalsTotals.excluded}</strong>
          <span>where it is excluded</span>
        </div>
        <div>
          <strong>{rivalsTotals.open}</strong>
          <span>not attacked yet</span>
        </div>
      </div>
      <figcaption id="rivals-map-caption">
        The evidence map says how firmly each station has been measured, not
        which way its result points: a well-measured negative fills cells
        exactly as a positive does. This table is its counterpart. For the
        same stations it lists seven cheaper explanations that would make the
        physical reading unnecessary, and what the measurements say about
        each: ins, the instrument (is it the detector?); knb, our own knob
        (did we put it there?); con, constitution (is it the signature of the
        component, the onion’s genome, rather than something collective?);
        end, endpoints (do the properties of each node alone explain it?);
        net, a conventional network (would fixed delays and relays do?); reg,
        regime (does it hold only at this size, coupling and age of the
        run?); acc, accounting (is it sustained by something not counted?).
        An empty cell is ignorance, not support. The rivals were fixed before
        the table was filled, they apply to bad news as well as to good, and
        a cell changes only by measurement. The two tables are read together,
        station by station; they are not added into one score.
      </figcaption>
    </figure>
  );
}

export default function Home() {
  return (
    <main>
      <div className="status-strip">
        <div className="page-shell status-strip-inner">
          <span>Independent research program</span>
          <span className="status-strip-divider" aria-hidden="true" />
          <span>Current through Study 07</span>
          <span className="status-strip-divider" aria-hidden="true" />
          <span>First patent filing 2026</span>
          <span className="status-strip-date">Reviewed 10 November 2026</span>
        </div>
      </div>

      <header className="site-header page-shell landing-header">
        <a className="wordmark" href="#top" aria-label="DOFT home">
          <span className="wordmark-mark" aria-hidden="true">
            D
          </span>
          <span>
            <strong>DOFT</strong>
            <small>Delayed Oscillator Field Theory</small>
          </span>
        </a>
        <nav aria-label="Primary navigation">
          <a href="#proposition">Theory</a>
          <a href="#evidence">Evidence</a>
          <Link href="/dynamics">Dynamics</Link>
          <Link href="/arrival-map-test">Geometry?</Link>
          <a href="/lab/caldo3d/">τ-Lab</a>
          <a href="#program">Program</a>
          <a href="#method">Method</a>
          <a href="#north">North</a>
        </nav>
        <div className="landing-actions">
          <a className="header-link" href="#study07">
            Study 07
          </a>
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

      <section className="hero page-shell" id="top">
        <div className="hero-copy">
          <p className="eyebrow">A constructive research hypothesis</p>
          <h1>
            What if persistence is a{" "}
            <em>dynamical achievement?</em>
          </h1>
          <p className="hero-lede">
            DOFT studies deterministic oscillator networks in which delay and
            memory make the present depend on the path taken to reach it. The
            aim is to understand how coherent structures form, acquire an
            internal history, interact, and fail.
          </p>
          <div
            className="generative-rule"
            aria-label="DOFT iterative generative protocol"
          >
            <strong>Randomness proposes. Dynamics selects.</strong>
            <p>
              Initial onions are drawn from a declared ensemble and evolved
              deterministically—not selected for matching a target number.
              Survivors are connected and become the next initial condition.
            </p>
            <span>
              Wave 1 · onions → dynamical selection → waves 2–N · connected
              structures
            </span>
          </div>
          <div className="hero-actions">
            <a className="button button-primary" href="#evidence">
              See the current evidence <span aria-hidden="true">↓</span>
            </a>
            <Link className="text-link" href="/dynamics">
              See the dynamics in depth <Arrow />
            </Link>
          </div>
        </div>

        <figure className="hero-system" aria-labelledby="hero-system-caption">
          <div className="system-stage">
            <Image
              src={assetPath("/doft-social-card.jpg")}
              width={1200}
              height={630}
              sizes="(max-width: 820px) calc(100vw - 32px), 50vw"
              priority
              unoptimized
              alt="Abstract delayed oscillator traces resolving into two coupled memory-bearing structures"
            />
          </div>
          <figcaption id="hero-system-caption">
            <span>DOFT conceptual field</span>
            Delay, memory, and retained relation. Visual identity—not measured
            data.
          </figcaption>
          <p className="scope-note">
            Working theory, not established fundamental physics. The website
            distinguishes measurements, model-dependent interpretation, and
            open conjecture.
          </p>
        </figure>
      </section>

      <section className="proposition section page-shell" id="proposition">
        <div className="section-heading split-heading">
          <div>
            <p className="eyebrow">The proposition</p>
            <h2>Structure is a relationship that keeps a history.</h2>
          </div>
          <p>
            The basic object is not an isolated particle analogue. It is a
            layered oscillator—informally, an <em>onion</em>—whose present
            dynamics retain information about prior phase relations and
            exchanges.
          </p>
        </div>

        <div className="constructive-line" aria-label="DOFT constructive logic">
          <div>
            <span>01</span>
            <strong>Oscillation</strong>
            <p>Supplies phase, frequency, and modes.</p>
          </div>
          <i aria-hidden="true">+</i>
          <div>
            <span>02</span>
            <strong>Delay</strong>
            <p>Makes interaction depend on a finite past.</p>
          </div>
          <i aria-hidden="true">+</i>
          <div>
            <span>03</span>
            <strong>Memory</strong>
            <p>Lets repeated relations alter future response.</p>
          </div>
          <i aria-hidden="true">→</i>
          <div className="constructive-result">
            <span>?</span>
            <strong>Persistent structure</strong>
            <p>A hypothesis to test, not an assumption.</p>
          </div>
        </div>

        <div className="use-grid">
          <article>
            <p className="mini-label">Scientific use</p>
            <h3>A causal test bench for emergence</h3>
            <p>
              Deterministic twin runs can share their entire past and differ
              by one intervention. That makes formation, interaction, and
              failure accessible to controlled counterfactual tests.
            </p>
          </article>
          <article>
            <p className="mini-label">Practical use</p>
            <h3>Hidden-state sensing and early warning</h3>
            <p>
              The program develops observables for internal age, phase-sector
              organization, boundary drain, and precursors that appear before
              a coherent state is lost.
            </p>
          </article>
          <article>
            <p className="mini-label">Long horizon</p>
            <h3>From analogies to discriminants</h3>
            <p>
              DOFT is compared with delayed resonators, synchronization,
              bright/dark modes, and dissipative symmetry breaking only when
              a measurable test can tell the descriptions apart.
            </p>
          </article>
        </div>
      </section>

      <section className="evidence-section section" id="evidence">
        <div className="page-shell">
          <div className="section-heading split-heading evidence-heading">
            <div>
              <p className="eyebrow">Current evidence</p>
              <h2>What the program can defend today.</h2>
            </div>
            <p>
              Study 06 has moved the program from pattern finding toward
              event-resolved, paired causal experiments. These statements are
              intentionally narrower than the theory’s ambition.
            </p>
          </div>

          <div className="evidence-list">
            {evidence.map((item) => (
              <article className="evidence-item" key={item.number}>
                <div className="evidence-number">{item.number}</div>
                <div>
                  <span className="evidence-label">{item.label}</span>
                  <h3>{item.title}</h3>
                </div>
                <p>{item.text}</p>
              </article>
            ))}
          </div>

          <div className="result-grid">
            <figure className="lifetime-figure">
              <div className="figure-heading">
                <div>
                  <p className="mini-label">Paired counterfactuals</p>
                  <h3>The link is not neutral.</h3>
                </div>
                <div className="legend" aria-label="Chart legend">
                  <span>
                    <i className="legend-connected" /> connected
                  </span>
                  <span>
                    <i className="legend-sham" /> no link
                  </span>
                </div>
              </div>
              <p className="figure-intro">
                Lifetime of otherwise paired branches. In each pair, the
                connected branch fails first.
              </p>
              <div className="lifetime-axis" aria-hidden="true">
                <span>90</span>
                <span>110</span>
                <span>130</span>
              </div>
              <div className="lifetime-chart">
                {lifetimePairs.map((pair) => {
                  const connectedPosition =
                    ((pair.connected - 90) / 42) * 100;
                  const shamPosition = ((pair.sham - 90) / 42) * 100;
                  return (
                    <div className="lifetime-row" key={pair.label}>
                      <span className="lifetime-label">{pair.label}</span>
                      <div
                        className="lifetime-track"
                        role="img"
                        aria-label={`${pair.label}: connected lifetime ${pair.connected.toFixed(1)}, no-link lifetime ${pair.sham.toFixed(1)} model time units`}
                      >
                        <div
                          className="lifetime-span"
                          style={{
                            left: `${connectedPosition}%`,
                            width: `${shamPosition - connectedPosition}%`,
                          }}
                        />
                        <span
                          className="lifetime-dot connected-dot"
                          style={{ left: `${connectedPosition}%` }}
                        >
                          <b>{pair.connected.toFixed(1)}</b>
                        </span>
                        <span
                          className="lifetime-dot sham-dot"
                          style={{ left: `${shamPosition}%` }}
                        >
                          <b>{pair.sham.toFixed(1)}</b>
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
              <figcaption>
                Study 06, paired draws 3–4. Time is in model units. This result
                establishes a causal effect inside the current model and
                parameter family; it is not yet a general law.
              </figcaption>
            </figure>

            <aside className="evidence-ledger">
              <p className="mini-label">Evidence ledger</p>
              <div>
                <strong>45/46</strong>
                <span>failures preceded by the registered precursor</span>
              </div>
              <div>
                <strong>4/4</strong>
                <span>draws with same-sign differential clock splitting</span>
              </div>
              <div>
                <strong>0.0</strong>
                <span>maximum paired difference before intervention</span>
              </div>
              <div>
                <strong>−0.093</strong>
                <span>
                  measured decay, matching the exact quadratic-eigenvalue mode
                </span>
              </div>
              <p className="ledger-note">
                Independent unit: one draw (an independently seeded
                realization)—not thousands of autocorrelated samples inside a
                trajectory.
              </p>
            </aside>
          </div>
        </div>
      </section>

      <section className="evidence-section section" id="study07">
        <div className="page-shell">
          <div className="section-heading split-heading evidence-heading">
            <div>
              <p className="eyebrow">Study 07 · the delay-first campaign</p>
              <h2>A universe with no space, measured.</h2>
            </div>
            <p>
              Study 07 removes space as an input and keeps only delays. These
              are the campaign’s defensible statements—including the ones that
              had to be corrected. The search for composite structure
              (bound “things” made of things) is so far negative, and the
              notebook says so. Status, November 2026: the 373-onion
              population is being read over a longer life before any larger
              population is grown; two campaigns on small networks are sealed
              in the notebook and held from this page while an
              intellectual-property review is completed.
            </p>
          </div>

          <div className="open-test-note">
            <div>
              <p className="mini-label">Open test · status page</p>
              <h3>Does the arrival map carry geometry?</h3>
            </div>
            <p>
              A prediction test for the step from arrival order to geometry.
              Both results so far went against us. At a single age of the
              network, our readings predict arrival order no better than
              conventional controls. The second test, opened on 10 and 11
              December 2026, showed no advantage in forecasting how the
              arrival map changes, and a limit of our instrument: it loses
              the arrival time in many of the pairs that slowed the most. The
              page says where it stands and is updated as measurements come
              in.
            </p>
            <Link className="text-link" href="/arrival-map-test">
              Read the current state <Arrow />
            </Link>
          </div>

          <div className="evidence-list">
            {study07Findings.map((item) => (
              <article className="evidence-item" key={item.number}>
                <div className="evidence-number">{item.number}</div>
                <div>
                  <span className="evidence-label">{item.label}</span>
                  <h3>{item.title}</h3>
                </div>
                <p>{item.text}</p>
              </article>
            ))}
          </div>

          <div className="retraction-note">
            <span className="retraction-mark" aria-hidden="true">
              ×
            </span>
            <div>
              <p className="mini-label">A correction, on the record</p>
              <h3>The error was in the tooling, not the physics.</h3>
            </div>
            <p>
              We reported a run as dead at t = 63 and drew conclusions from
              that snapshot. The run was alive—a shell-scripting bug in a
              monitoring script had produced a false “terminated.” The run
              actually lived to t = 104.5, and its full life reversed one
              conclusion (three units ignite entirely alone, late: “ignition
              never happens alone” is retracted) and reinforced another (the
              inter-species blocks persist 44 more time units, with 92.8%
              pair agreement). Both the error and the reversal are sealed in
              the notebook.
            </p>
          </div>
        </div>
      </section>

      <section className="boundary-section">
        <div className="page-shell boundary-grid">
          <div>
            <p className="eyebrow">Claim boundary</p>
            <h2>A model can be interesting before it is fundamental.</h2>
          </div>
          <div className="boundary-copy">
            <p>
              DOFT currently demonstrates nontrivial dynamics in a constructed
              deterministic system. It has not established a new particle
              ontology, reproduced the Standard Model, or received
              experimental confirmation in matter. The first probe for
              something that travels across the network (complete graphs, one
              genome) found nothing that moves, and the notebook says so.
            </p>
            <p>
              The near-term standard is therefore sharper and more useful:
              find causal invariants, map failure conditions, and test whether
              the same discriminants survive new seeds, topologies, and
              dynamical regimes.
            </p>
          </div>
        </div>
      </section>

      <section className="program section page-shell" id="program">
        <div className="section-heading split-heading">
          <div>
            <p className="eyebrow">The research program</p>
            <h2>Progress includes the results that did not survive.</h2>
          </div>
          <p>
            Each study changed the question. The central repository keeps the
            useful findings, the invalidated claims, and the evidence needed
            to tell them apart.
          </p>
        </div>

        <div className="study-list">
          {studies.map((study) => {
            const content = (
              <>
                <span className="study-id">{study.id}</span>
                <div className="study-title">
                  <h3>{study.title}</h3>
                  <span>{study.status}</span>
                </div>
                <p>{study.summary}</p>
                <span className="study-arrow" aria-hidden="true">
                  {study.href ? "↗" : "—"}
                </span>
              </>
            );

            return study.href ? (
              <a className="study-row" href={study.href} key={study.id}>
                {content}
              </a>
            ) : (
              <div className="study-row" key={study.id}>
                {content}
              </div>
            );
          })}
        </div>
      </section>

      <section className="method-section section" id="method">
        <div className="page-shell">
          <div className="section-heading split-heading">
            <div>
              <p className="eyebrow">How claims are made</p>
              <h2>The method is part of the result.</h2>
            </div>
            <p>
              Studies 06–07 use a deliberately adversarial workflow: every
              campaign is pre-registered before it runs, verdict-bearing
              analyses are performed blind, and an adversarial critic reviews
              each design before data exists. A failed prediction, a broken
              instrument, and a surviving causal claim must all remain equally
              inspectable.
            </p>
          </div>

          <ol className="method-grid">
            {methodSteps.map(([number, title, description]) => (
              <li key={number}>
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ol>

          <div className="retraction-note">
            <span className="retraction-mark" aria-hidden="true">
              ×
            </span>
            <div>
              <p className="mini-label">A live correction record</p>
              <h3>Claims are allowed to die in public.</h3>
            </div>
            <p>
              “Same mathematical form” was withdrawn as “same law.”
              Instantaneous energy failed as a coordinate of instability.
              A proposed one-age rule broke under sustained asymmetry. Large
              within-run sigma counts were rejected as independent evidence.
              In Study 07, a “×2 cohort amplification” and “ignition never
              happens alone” were both retracted within a day—one by an
              adversarial re-analysis, one by a full-life census. Later in
              2026 the τ-Lab picture was re-read as impedance rather than
              space, a launch error that cost fourteen hours of computation
              was declared before its result was opened, and three bugs in a
              reading script were caught on re-reading the raw comparisons
              before anything was adjudicated. Retractions keep the section
              numbers of the claims they replace.
            </p>
          </div>
        </div>
      </section>

      <section className="north section page-shell" id="north">
        <div className="north-title">
          <p className="eyebrow">North of the work</p>
          <h2>From a working laboratory to a portable physics claim.</h2>
          <p className="north-lede">
            The north, in one line: understand the link—what connects what,
            and what it reads from the past—then what a population of linked
            onions makes of itself, and only then ask whether anything in it
            behaves like a particle: something that travels, keeps an
            identity, carries a mass-like dispersion and collides. Mapping any
            of it to known physics comes last. The two tables below are the
            program’s own ledger, updated only by measurement: one counts what
            has been established, the other which cheaper explanation still
            stands. Neither is read without the other.
          </p>
        </div>
        <div className="north-columns">
          <div>
            <span>Now</span>
            <h3>Close the base before growing it</h3>
            <p>
              Study 07, November 2026: the 373-onion population is being read
              over a longer life with instruments built on small networks,
              before any larger population is grown. Two of those
              small-network campaigns are sealed in the notebook and held
              from this page while an intellectual-property review is
              completed. The map stands at 54 of 96 cells: two thirds of the
              stretch before particles is measured and sealed; the particle
              stretch has no sealed station yet.
            </p>
          </div>
          <div>
            <span>Next</span>
            <h3>Ask what travels</h3>
            <p>
              The particle checklist, in order: mobility (does an organization
              change carriers while keeping its identity?), internal identity,
              a dispersion relation read on the linear cone, and
              collisions—on sparse topologies with distance, with the
              library’s genomes, and with populations of thousands.
            </p>
          </div>
          <div>
            <span>Then</span>
            <h3>Earn the physical analogy</h3>
            <p>
              Compare against known delayed resonators and dissipative
              systems using discriminating experiments—before attaching
              fundamental interpretation.
            </p>
          </div>
        </div>
        <EvidenceMap />
        <RivalsMap />
      </section>

      <section className="repository-section" id="repositories">
        <div className="page-shell repository-grid">
          <div>
            <p className="eyebrow">Research record</p>
            <h2>Follow the evidence to its source.</h2>
            <p>
              The central index summarizes the program. Study repositories
              retain their code, data, logs, and exact historical context. The
              papers of Studies 01, 02 and 05 are archived on Zenodo with DOIs,
              as is a release of the central repository.
            </p>
          </div>
          <div>
            <p className="mini-label record-label">Repositories</p>
            <div className="repository-list">
              {repositories.map((repository) => (
                <a href={repository.href} key={repository.name}>
                  <span>
                    <strong>{repository.name}</strong>
                    <small>{repository.detail}</small>
                  </span>
                  <Arrow />
                </a>
              ))}
            </div>
            <p className="mini-label record-label" id="papers">
              Papers · archived on Zenodo
            </p>
            <div className="repository-list">
              {papers.map((paper) => (
                <a href={paper.href} key={paper.href}>
                  <span>
                    <strong>{paper.title}</strong>
                    <small>{paper.detail}</small>
                  </span>
                  <Arrow />
                </a>
              ))}
            </div>
          </div>

          <p className="ledger-note" id="repo-access">
            Access note — the Study 06 and Study 07 development repositories
            are private as of August 2026 while an intellectual-property
            review is completed. Every measured result summarized on this
            site remains public, the written summaries of both studies stay
            on this page, and the sealed records keep their integrity hashes.
            Reasonable access requests are considered by mail.
          </p>
        </div>
      </section>

      <footer>
        <div className="page-shell footer-grid">
          <div className="footer-brand">
            <strong>DOFT</strong>
            <p>
              Delayed Oscillator Field Theory
              <br />
              An independent, open research program.
            </p>
          </div>
          <div>
            <span>Read</span>
            <a href="https://github.com/cesaragostino/DOFT-Delayed-Oscillator-Field-Theory/tree/main/docs">
              Documentation
            </a>
            <a href="https://github.com/cesaragostino/DOFT-Delayed-Oscillator-Field-Theory/tree/main/references">
              References
            </a>
            <a href="https://doi.org/10.5281/zenodo.16965707">
              Citation record
            </a>
            <a href="#papers">
              Papers on Zenodo
            </a>
          </div>
          <div>
            <span>Source</span>
            <a href="https://github.com/cesaragostino/DOFT-Delayed-Oscillator-Field-Theory">
              GitHub
            </a>
            <a href="#study07">
              Active study (07)
            </a>
            <Link href="/arrival-map-test">
              Open test: the arrival map
            </Link>
            <a href="/lab/caldo3d/">
              τ-Lab relational map
            </a>
            <Link href="/doft-lab">DOFT Lab · Collaborate</Link>
            <a href="https://github.com/cesaragostino/DOFT-Delayed-Oscillator-Field-Theory/blob/main/LICENSE">
              MIT License
            </a>
          </div>
          <div className="footer-meta">
            <p>
              Research status: active
              <br />
              Last evidence review: 10 November 2026
              <br />
              Evidence tables: 7 December 2026
            </p>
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
