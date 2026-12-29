import assert from "node:assert/strict";
import { access } from "node:fs/promises";
import test from "node:test";

async function render(pathname = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: handler } = await import(workerUrl.href);
  const request = new Request(`http://localhost${pathname}`, {
    headers: { accept: "text/html" },
  });

  if (typeof handler === "function") {
    return handler(request);
  }

  return handler.fetch(request);
}

test("server-renders the DOFT research overview", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(
    html,
    /<title>DOFT — Delayed Oscillator Field Theory<\/title>/i,
  );
  assert.match(html, /What if persistence is a/);
  assert.match(html, /Randomness proposes\. Dynamics selects\./);
  assert.match(html, /not selected for matching a target number/);
  assert.match(html, /Wave 1 · onions/);
  assert.match(html, /waves 2–N · connected/);
  assert.match(html, /What the program can defend today/);
  assert.match(html, /The link is not neutral/);
  assert.match(html, /Progress includes the results that did not survive/);
  assert.match(html, /The method is part of the result/);
  assert.match(html, /id="repo-access"/);
  assert.match(html, /Reviewed 10 November 2026/);
  assert.match(html, /Last evidence review: 10 November 2026/);
  assert.match(html, /Evidence tables: 7 December 2026/);
  assert.match(html, /doft-social-card\.jpg/);
  assert.match(html, /DOFT conceptual field/);
  assert.match(html, /href="\/dynamics"/);
  assert.match(html, /mailto:cesar\.agostino@gmail\.com/);
  assert.match(html, /AI collaborators/);
  assert.match(html, /OpenAI/);
  assert.match(html, /Anthropic/);
  assert.doesNotMatch(html, /codex-preview|Building your site|SkeletonPreview/i);
});

test("keeps the public viewer separate from private Lab sign-in", async () => {
  const overview = await (await render()).text();
  assert.match(overview, /href="\/lab\/caldo3d\/"/);
  assert.match(overview, /href="\/doft-lab\/?"/);

  const response = await render("/doft-lab");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /Private research workspace/);
  assert.match(html, /href="https:\/\/lab\.doft\.space\/"/);
  assert.match(html, /href="mailto:cesar\.agostino@gmail\.com\?subject=DOFT/);
  assert.doesNotMatch(html, /<(?:form|input|iframe)\b/i);
});

test("keeps the Lab entry and public research links on every research page", async () => {
  for (const path of ["/", "/dynamics", "/arrival-map-test"]) {
    const html = await (await render(path)).text();
    const header = html.match(/<header\b.*?<\/header>/s)?.[0] ?? "";
    const footer = html.match(/<footer\b.*?<\/footer>/s)?.[0] ?? "";
    const lab = header.match(/<a\b[^>]*class="lab-link"[^>]*>/g) ?? [];
    assert.equal(lab.length, 1, path);
    assert.match(lab[0], /href="\/doft-lab\/?"/, path);
    assert.match(lab[0], /DOFT Lab · Private research workspace/, path);
    assert.match(footer, /href="\/doft-lab\/?"/, path);
    assert.doesNotMatch(html, /github\.com\/cesaragostino\/doft-study0[67]-/i, path);
    assert.doesNotMatch(html, /href="https:\/\/lab\.doft\.space/, path);
  }
});

test("server-renders the Study 06 dynamics page", async () => {
  const response = await render("/dynamics");
  assert.equal(response.status, 200);

  const html = await response.text();
  assert.match(html, /Dynamics in Depth — DOFT/);
  assert.match(html, /begin to look/);
  assert.match(html, /particle-like/);
  assert.match(html, /hold-vs-energy\.png/);
  assert.match(html, /escape-law\.png/);
  assert.match(html, /instability-pulse\.png/);
  assert.match(html, /spectroscopic-age\.png/);
  assert.match(html, /causal-splitting\.png/);
  assert.match(html, /Interesting dynamics are not yet a particle theory/);
  assert.match(html, /5e2889b/);
  assert.match(html, /href="#source-record"/);
  assert.match(html, /id="source-record"/);
  assert.match(html, /The full Study 06 repository is private/);
  assert.match(html, /href="\/#repo-access"/);
  assert.match(html, /DOFT-Delayed-Oscillator-Field-Theory\/blob\/[0-9a-f]{40}\/website\/scripts\/generate_dynamics_figures\.py"/);
  assert.match(html, /mailto:cesar\.agostino@gmail\.com/);
  assert.match(html, /AI collaborators/);
});

test("publishes the November 2026 evidence review without retired claims", async () => {
  const response = await render();
  const html = await response.text();
  assert.match(html, /relational map of delays, not a map of space/);
  assert.match(html, /became a sealed library of 373/);
  assert.match(html, /one common relational structure/);
  assert.match(html, /What a kick propagates: a linear cone, ordered by delay\./);
  assert.match(html, /found nothing that moves/);
  assert.match(html, /54 of 96 cells/);
  assert.match(html, /held from this page while an\s+intellectual-property review is completed/);
  assert.match(html, /November 2026 review/);
  assert.match(html, /Arrival test · 14 December 2026/);
  assert.match(html, /46 of 70 criteria have evidence and 8 of 10 stations/);
  assert.match(html, /Operational clocks \(E7\).*?global energy balance \(E10\).*?remain unsealed/);
  assert.match(html, /proposed test for P3/);
  assert.doesNotMatch(html, /Being closed now:|two thirds of the stretch/);
  // held pending the intellectual-property review (owner decision, 5 November 2026)
  assert.doesNotMatch(html, /The vacuum is a regime/);
  assert.doesNotMatch(html, /The loop must be live/);
  assert.doesNotMatch(html, /LAZO|τ̇|clamp the epoch/i);
  // evidence map rendered from the exported notebook record
  assert.match(html, /Evidence map · reviewed (<!-- -->)?7 December 2026/);
  assert.match(html, /Sixteen stations on the road, scored on seven criteria\./);
  assert.match(html, /href="#north"/);
  assert.match(html, /Before particles/);
  assert.match(html, /Mobility: an organization that travels across the network/);
  assert.equal((html.match(/class="map-row"/g) ?? []).length, 16);
  assert.equal((html.match(/class="map-cell yes"/g) ?? []).length, 54 + 1);
  // the rivals table shares the "not applicable" cell: 42 cells + its own legend entry
  assert.equal((html.match(/class="map-cell na"/g) ?? []).length, 16 + 1 + 42 + 1);
  // rivals table (the negative ledger), rendered from the exported notebook record (7 December 2026:
  // three cells changed since 10 November, all three against the physical reading)
  assert.match(html, /Rivals table · reviewed (<!-- -->)?7 December 2026/);
  assert.match(html, /The same sixteen stations, against seven cheaper explanations\./);
  assert.match(html, /Neither is read without the other\./);
  assert.match(html, /they are not added into one score\./);
  assert.equal((html.match(/class="map-row rivals-row"/g) ?? []).length, 16);
  assert.equal((html.match(/class="map-cell wins"/g) ?? []).length, 6 + 1);
  assert.equal((html.match(/class="map-cell partial"/g) ?? []).length, 18 + 1);
  assert.equal((html.match(/class="map-cell excluded"/g) ?? []).length, 6 + 1);
  assert.equal((html.match(/class="map-cell testing"/g) ?? []).length, 0 + 1);
  // the notebook's section numbers and notes do not travel to the page
  assert.doesNotMatch(html, /§\s?2[0-9]{2}/);
  assert.doesNotMatch(html, /a universe with no space\./);
  assert.doesNotMatch(html, /multi-source tomography is the\s+pre-registered next test/);
  assert.doesNotMatch(html, /href="\/lab\/emergent\/"/);

  const { readFile } = await import("node:fs/promises");
  const tauLab = await readFile(new URL("../public/lab/caldo3d/index.html", import.meta.url), "utf8");
  assert.doesNotMatch(tauLab, /el espacio emergió|space <b>emerged<\/b>/);
  assert.match(tauLab, /It is not a map of space/);
  assert.match(tauLab, /No es un mapa espacial/);
  assert.doesNotMatch(tauLab, /lab\/emergent/);

  // a literal backslash-n appended by a patch script once folded into the next
  // selector ("n .north-lede") and left the North lede unstyled (5 November 2026)
  const stylesheet = await readFile(new URL("../app/globals.css", import.meta.url), "utf8");
  assert.doesNotMatch(stylesheet, /\\[nrt]/);

  // papers archived on Zenodo (added 5 November 2026)
  for (const record of ["17620713", "17784477", "18214459", "17014532"]) {
    assert.match(html, new RegExp(`href="https://zenodo\\.org/records/${record}"`));
  }
  assert.match(html, /Papers · archived on Zenodo/);
  assert.match(html, /href="#papers"/);
  assert.match(stylesheet, /^\.north-lede \{/m);
});

test("server-renders the Study 07 arrival-map test page", async () => {
  const response = await render("/arrival-map-test");
  assert.equal(response.status, 200);

  const html = await response.text();
  // the heading, the tab title and the description do not name the author
  // of the framework or attribute the test to him: he outlined it, the
  // design is ours (7 December 2026). The body names him, with his permission
  assert.match(html, /<title>Does the arrival map carry geometry\? — DOFT<\/title>/);
  assert.doesNotMatch(html, /proposed by Marco Gericke|He proposed a test/);
  assert.match(html, /An open test, from arrival order to geometry/);
  assert.match(html, /He did not design the test on this page\. We built it from that outline/);
  assert.match(html, /a methodological framework by Marco Gericke/);
  // published with the permission of the author it names (7 December 2026):
  // it no longer asks not to be indexed. It says that the permission is not
  // a validation of the results
  assert.doesNotMatch(html, /<meta name="robots"[^>]*noindex/);
  // version 6 (14 December 2026): the second test has been opened and is
  // reported as Result 2; the page no longer says there is no verdict
  assert.match(html, /Version 6 · 14 December 2026/);
  assert.match(html, /Page reviewed 28 December 2026/);
  assert.match(html, /610 readings.*192 cases.*one more case.*417 cases/);
  assert.match(html, /href="#how-well-we-read-an-arrival-time"/);
  assert.match(html, /id="how-well-we-read-an-arrival-time"/);
  assert.match(html, /How well we read an arrival time/);
  assert.doesNotMatch(html, /there is no verdict yet|have not been opened/);
  assert.match(html, /Result 2, on record: no advantage in time/);
  assert.match(html, /We do not claim that our rule forecasts how the arrival map changes/);
  assert.match(html, /We do not yet know how to measure, from outside/);
  assert.match(html, /The files themselves are not published yet/);
  assert.match(html, /Who did what/);
  assert.match(html, /does not imply any independent validation of DOFT/);
  assert.doesNotMatch(html, /link pending|awaiting Marco|Draft for review/i);
  assert.match(html, /Does the arrival map carry/);
  assert.match(html, /Where things stand/);
  assert.match(html, /no predictive advantage/i);
  // exported from the notebook: 20 questions, 11 signed files, 5 figures
  assert.equal((html.match(/<td class="k">/g) ?? []).length, 20);
  assert.equal((html.match(/<td class="hash">/g) ?? []).length, 11);
  for (const figure of [
    "fig1_single_age_test",
    "fig2_same_pulse_two_ages",
    "fig3_arrival_map_models",
    "fig4_bench",
    "fig5_change_read_and_forecast",
  ]) {
    assert.match(html, new RegExp(`/arrival-map-test/figs/${figure}\\.png`));
  }
  // nothing unfilled, no notebook section numbers, no internal variables
  // (unfilled marks of the source template look like {{NAME}})
  assert.doesNotMatch(html, /__BASE__|\{\{[A-Z_]+\}\}/);
  assert.doesNotMatch(html, /§|τ|LAZO/);
  assert.match(html, /mailto:cesar\.agostino@gmail\.com/);
});

test("links the arrival-map test page from the overview", async () => {
  const html = await (await render("/")).text();
  // in the top menu, in the Study 07 section and in the footer; the overview does not name
  // the author of the test: the page it links to does, with his own wording
  assert.equal((html.match(/href="\/arrival-map-test\/?"/g) ?? []).length, 3);
  assert.match(html, />Geometry\?</);
  assert.match(html, /Does the arrival map carry geometry\?/);
  assert.match(html, /Read the current state/);
  assert.doesNotMatch(html, /Gericke/);
});

test("ships the project social preview and no disposable starter assets", async () => {
  const assets = [
    "../public/doft-social-card.jpg",
    "../public/figures/hold-vs-energy.png",
    "../public/figures/escape-law.png",
    "../public/figures/instability-pulse.png",
    "../public/figures/spectroscopic-age.png",
    "../public/figures/causal-splitting.png",
  ];
  await Promise.all(assets.map((asset) => access(new URL(asset, import.meta.url))));
  await assert.rejects(
    access(new URL("../app/_sites-preview/SkeletonPreview.tsx", import.meta.url)),
  );
  await assert.rejects(
    access(new URL("../public/favicon.svg", import.meta.url)),
  );
});
