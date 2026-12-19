import { useState } from "react";
import { refine } from "./refinement";
const steps = [
  [
    "Prepare",
    "All three qubits start in |000⟩. Each bar shows one possible outcome.",
  ],
  [
    "Encode",
    "Three rotations encode hidden values. These example angles are 0.35π, 0.42π and 0.67π.",
  ],
  [
    "CZ 0–1",
    "The first controlled-Z flips the sign of 110 and 111. Their probabilities stay the same.",
  ],
  [
    "CZ 1–2",
    "The second flips 011 and 111. The sign of 111 returns to positive.",
  ],
  [
    "Read out",
    "The teacher probability sets a final rotation on q₀. Adjust it to see how interference redistributes probability.",
  ],
];
export default function Circuit({ bypass }) {
  const [step, select] = useState(4),
    [p, set] = useState(0.72);
  const a = refine(step, p);
  const score = a.reduce(
    (sum, v, i) => sum + (v * v * (i.toString(2).split("1").length - 1)) / 3,
    0,
  );
  if (bypass)
    return (
      <div className="lab bypass">
        <h3>Teacher → Student</h3>
        <p>
          The target is the teacher’s probability alone. No circuit runs in this
          control.
        </p>
      </div>
    );
  return (
    <div className="lab">
      <div className="lab-top">
        <h3>Inside the three-qubit circuit</h3>
        <span>Illustrative inputs</span>
      </div>
      <div className="lab-grid">
        <div>
          <svg
            viewBox="0 0 510 200"
            role="img"
            aria-label="Three encoding rotations, two controlled-Z gates, then a teacher-controlled rotation on qubit zero"
          >
            {[0, 1, 2].map((i) => (
              <g key={i} transform={"translate(0," + (38 + i * 62) + ")"}>
                <text x="5" y="6">
                  q{["₀", "₁", "₂"][i]}
                </text>
                <path d="M44 0 H502" stroke="#928270" />
                <g className={step === 1 ? "lit" : ""}>
                  <rect x="64" y="-20" width="92" height="40" rx="6" />
                  <text x="110" y="6" textAnchor="middle">
                    Rᵧ(θ{["₀", "₁", "₂"][i]})
                  </text>
                </g>
              </g>
            ))}
            {[0, 1].map((i) => (
              <g
                key={i}
                className={step === 2 + i ? "lit" : ""}
                transform={
                  "translate(" + (214 + 88 * i) + "," + (38 + 62 * i) + ")"
                }
              >
                <path d="M0 0 V62" stroke="currentColor" strokeWidth="2" />
                <circle r="6" />
                <circle cy="62" r="6" />
                <text x="11" y="36">
                  CZ
                </text>
              </g>
            ))}
            <g className={step === 4 ? "lit" : ""}>
              <rect x="353" y="18" width="112" height="40" rx="6" />
              <text x="409" y="44" textAnchor="middle">
                Rᵧ(πpₜ)
              </text>
            </g>
          </svg>
          <div className="gateButtons">
            {steps.map(([name], i) => (
              <button
                type="button"
                aria-pressed={step === i}
                key={name}
                onClick={() => select(i)}
              >
                {name}
              </button>
            ))}
          </div>
          <p key={step} aria-live="polite">
            {steps[step][1]}
          </p>
        </div>
        <div>
          <div className="lab-top">
            <span>Outcome probability</span>
            <span>Amplitude sign</span>
          </div>
          {a.map((amp, i) => (
            <div className="stateRow" key={i}>
              <span>{i.toString(2).padStart(3, "0")}</span>
              <i>
                <b style={{ transform: "scaleX(" + amp ** 2 + ")" }} />
              </i>
              <span>{(100 * amp ** 2).toFixed(1)}%</span>
              <em>{Math.abs(amp) < 1e-8 ? "" : amp < 0 ? "−" : "+"}</em>
            </div>
          ))}
          <label>
            Teacher probability <output>{p.toFixed(2)}</output>
            <input
              type="range"
              min="0"
              max="1"
              step=".01"
              value={p}
              onChange={(e) => {
                set(+e.target.value);
                select(4);
              }}
            />
          </label>
        </div>
      </div>
      <p className="lab-note">
        {step === 4
          ? "Expected fraction of ones: " + score.toFixed(3) + ". "
          : ""}
        This example computes exact probabilities. In the study, the circuit
        used 1,024 shots on the 64 highest-ranked states from the teacher.
      </p>
    </div>
  );
}
