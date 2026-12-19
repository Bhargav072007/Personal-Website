// Portfolio regression checks: inventory, counts, removed items, leaks.
// Run: npm test   (no dependencies beyond Node 18+)
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const walk = (dir) =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
const srcFiles = walk(join(root, "src")).filter((f) => /\.(jsx?|tsx?|css)$/.test(f));
const src = Object.fromEntries(srcFiles.map((f) => [relative(root, f), readFileSync(f, "utf8")]));
const allSrc = Object.values(src).join("\n") + readFileSync(join(root, "index.html"), "utf8");
const publicFiles = walk(join(root, "public")).map((f) => relative(join(root, "public"), f));
let passed = 0;
const check = (name, fn) => { fn(); passed++; console.log(`ok  ${name}`); };

const site = await import("../src/data/site.js");
const { PROJECTS, VIDEOS, PUBLICATIONS } = await import("../src/data/projects.js");
const { grid } = await import("../src/lib/research/encounter.js");
const { RESULTS } = await import("../src/data/research.js");
const { VERRES_FINDINGS } = await import("../src/data/verres.js");

check("430 birthdays is the single shared birthday figure", () => {
  assert.equal(site.BIRTHDAYS_CELEBRATED, 430);
  assert.equal(site.IMPACT_METRICS.find((m) => m.id === "birthdays").raw, 430);
  assert.doesNotMatch(allSrc, /430\+/, "never report 430+");
  assert.doesNotMatch(allSrc, /312\+?\s*(orphan\s+)?birthdays/i, "old birthday figure removed");
  assert.doesNotMatch(allSrc, /430\s+events/i, "birthdays are not events");
});

check("published metrics keep their own units", () => {
  const by = Object.fromEntries(site.IMPACT_METRICS.map((m) => [m.id, m]));
  assert.equal(by.events.raw, 312);
  assert.match(by.events.label, /events/i);
  assert.equal(by.volunteers.raw, 60);
  assert.equal(by.raised.raw, 5000);
  assert.equal(by.students.raw, 60);
  assert.equal(by.initiatives.raw, 4);
});

check("six published projects plus VerRes, each with a unique slug", () => {
  const titles = PROJECTS.map((p) => p.title);
  for (const t of ["Quantum-Assisted Assurance", "The Arogí Foundation", "AviationAI", "Arogí MUN'26", "SETMIND", "CriShirt", "VerRes"]) {
    assert(titles.includes(t), `missing ${t}`);
  }
  assert.equal(PROJECTS.length, 7);
  assert.equal(new Set(PROJECTS.map((p) => p.slug)).size, 7);
});

check("hackathon awards are attributed correctly", () => {
  const p = Object.fromEntries(PROJECTS.map((x) => [x.slug, x]));
  assert.match(p.setmind.award, /Hoobit Hacks 2026/);
  assert.match(p.crishirt.award, /Summer Hackathon 2026/);
  assert.equal(p.verres.award, null, "no VerRes prize is claimed");
});

check("four videos and two publications preserved", () => {
  assert.deepEqual(VIDEOS.map((v) => v.youtubeId), ["pCtQrJdey8w", "J3lEXCghZIk", "v4fAETmxMKs", "aKtH_DBFaYA"]);
  assert.equal(PUBLICATIONS.length, 2);
  assert(PUBLICATIONS.some((p) => p.source === "Great Companies"));
  assert(PUBLICATIONS.some((p) => p.source === "LinkedIn Pulse"));
});

check("three recommendations kept verbatim", () => {
  const r = src["src/components/RecommendationsSection.jsx"];
  for (const n of ["Dr. Rishi S. Kapal", "Sagnik Dutta", "Manggala Alif Prasetia"]) assert(r.includes(n), n);
  assert(r.includes("Bhargav is young of years and full of wisdom."));
});

check("all routes registered, including Research and deep links", () => {
  const app = src["src/App.jsx"];
  for (const r of ["/", "/about", "/research", "/research/rare-event-ranking", "/creations", "/creations/:slug", "/honors", "/experience", "/contact"]) {
    assert(app.includes(`path="${r}"`), r);
  }
  assert(app.includes("HashRouter"));
  assert(app.includes('path="/research/rare-event-ranking" element={<LegacyStudyLink />}'));
  assert(src["src/pages/Research.jsx"].includes("<RareEventStudy>"));
  assert(!app.includes("pages/ResearchStudy"));
  assert(app.includes('replace to="/research#photonics"'));
  assert(app.includes('replace to="/research#proposal"'));
});

check("Smart Venue / SmartEvent removed from code and public assets", () => {
  assert.doesNotMatch(allSrc, /smart\s*-?(venue|event)/i);
  assert(!publicFiles.some((f) => /smart\s*-?(venue|event)/i.test(f)));
  assert(!publicFiles.some((f) => /WhatsAppImage2026-03-30/.test(f)), "SmartVenue screenshots removed");
});

check("no private manuscript or brief in the public build", () => {
  assert(!publicFiles.some((f) => /ICTAI|paper_540|START-HERE|REQUEST|flight\.mjs/i.test(f)));
});

check("encounter benchmark: 256 states, 238 / 13 / 5", () => {
  assert.equal(new Set(grid.map((g) => g.values.join())).size, 256);
  assert.deepEqual([0, 1, 2].map((k) => grid.filter((g) => g.level === k).length), [238, 13, 5]);
  for (const s of grid) {
    assert.equal(s.closest.d, Math.min(...Array.from({ length: 60 }, (_, i) => s.frame(i + 1).d)));
  }
});

check("research results match the camera-ready record", () => {
  assert.deepEqual(RESULTS.qaoa.rows.map((r) => [r.mean, r.sd]), [[3.5, 0.7], [4.2, 1.1]]);
  assert.deepEqual(RESULTS.supervised.rows.slice(0, 2).map((r) => [r.mean, r.sd]), [[17.9, 0.3], [16.6, 1.2]]);
  assert.deepEqual(RESULTS.heldout.rows.map((r) => [r.mean, r.sd]), [[302, 24], [73, 53]]);
  assert.deepEqual([RESULTS.heldout.paired.mean, RESULTS.heldout.paired.sd], [7.4, 14.4]);
  assert.deepEqual([RESULTS.coldstart.paired.mean, RESULTS.coldstart.paired.sd], [-2.4, 2.7]);
  const cold = Object.fromEntries(RESULTS.coldstart.rows.map((r) => [r.label, r.mean]));
  assert.equal(cold["Cold-start full pipeline"], 3.7);
  assert.equal(cold["Cross-entropy method (label-free, adaptive)"], 6.5);
});

check("VerRes walkthrough uses the public sample's findings", () => {
  assert.equal(VERRES_FINDINGS.length, 7);
  assert(VERRES_FINDINGS.some((f) => f.existence?.status === "DOI_MISMATCH"));
  assert(VERRES_FINDINGS.some((f) => f.existence?.status === "NOT_FOUND"));
  assert(VERRES_FINDINGS.some((f) => f.verdict === "HIDDEN_TEXT"));
});

check("every local asset referenced in src exists in public/", () => {
  const refs = [...allSrc.matchAll(/["'`](\/assets\/[^"'`\s)]+)["'`]/g)].map((m) => m[1]);
  const missing = [...new Set(refs)].filter((r) => !publicFiles.includes(decodeURI(r.slice(1))));
  assert.deepEqual(missing, []);
});

console.log(`\n${passed} checks passed`);
