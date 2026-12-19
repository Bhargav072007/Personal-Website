import assert from "node:assert/strict";
import { refine } from "../src/studio/refinement.js";
for (let k = 0; k <= 100; k++) {
  const teacher = k / 100;
  for (let step = 0; step <= 4; step++) {
    const a = refine(step, teacher);
    assert(Math.abs(a.reduce((sum, v) => sum + v * v, 0) - 1) < 1e-12);
  }
}
for (const step of [2, 3]) {
  const before = refine(step - 1, 0.7),
    after = refine(step, 0.7);
  const affected = step === 2 ? [6, 7] : [3, 7];
  before.forEach((v, i) =>
    assert.equal(after[i], affected.includes(i) ? -v : v),
  );
}
assert.deepEqual(refine(3, 0), refine(4, 0));
console.log("Circuit sign changes and normalization validated");
