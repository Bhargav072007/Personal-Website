import assert from "node:assert/strict";
import { grid } from "../src/studio/flight.js";
assert.equal(new Set(grid.map((r) => r.values.join())).size, 256);
assert.deepEqual(
  [0, 1, 2].map((k) => grid.filter((r) => r.level === k).length),
  [238, 13, 5],
);
for (const s of grid) {
  assert.equal(
    s.closest.d,
    Math.min(...Array.from({ length: 60 }, (_, i) => s.frame(i + 1).d)),
  );
  assert(s.closest.t > 0 && s.closest.t <= 60);
}
console.log("All 256 states validated");
import { work } from "../src/studio/projects.js";
import { existsSync } from "node:fs";
assert.equal(new Set(work.map((p) => p.id)).size, work.length);
for (const p of work) {
  assert.equal(p.steps.length, p.notes.length);
  for (const path of [...p.gallery, p.pdfLink, p.pdfLink2].filter(Boolean))
    assert(existsSync(new URL("../public" + path, import.meta.url)), path);
}
console.log(work.length + " case studies checked");
