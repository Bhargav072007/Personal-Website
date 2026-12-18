import { useState } from "react";
const data = [
  {
    seed: 42,
    states: 38,
    curve: [
      1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2,
      2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 3, 3, 3,
    ],
  },
  {
    seed: 43,
    states: 37,
    curve: [
      0, 2, 2, 2, 3, 3, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4,
      4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4,
    ],
  },
  {
    seed: 44,
    states: 35,
    curve: [
      0, 0, 1, 2, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3,
      3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3,
    ],
  },
  {
    seed: 45,
    states: 37,
    curve: [
      1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1,
      1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2, 2,
    ],
  },
  {
    seed: 46,
    states: 33,
    curve: [
      0, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3,
      3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3,
    ],
  },
  {
    seed: 47,
    states: 34,
    curve: [
      1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3,
      4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4,
    ],
  },
  {
    seed: 48,
    states: 52,
    curve: [
      0, 1, 1, 1, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3,
      3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 4, 4, 4, 4, 4, 4, 4, 4, 4,
    ],
  },
  {
    seed: 49,
    states: 35,
    curve: [
      1, 2, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 4, 4, 4, 4, 4, 4, 4,
      4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4,
    ],
  },
  {
    seed: 50,
    states: 38,
    curve: [
      1, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2,
      2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 3, 3, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4,
    ],
  },
  {
    seed: 51,
    states: 39,
    curve: [
      0, 0, 0, 0, 0, 0, 1, 2, 2, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3,
      3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4,
    ],
  },
];
export default function Trace() {
  const [selected, select] = useState(0),
    run = data[selected];
  return (
    <figure className="trace">
      <h3>When did the search find each failure?</h3>
      <p>
        Every line shows one run of the eight-qubit search. A step up marks a
        new failure. A flat stretch means the search made more attempts without
        adding one.
      </p>
      <svg
        viewBox="0 0 600 240"
        aria-label={
          "Seed " +
          run.seed +
          " found " +
          run.curve.at(-1) +
          " failures in 50 iterations"
        }
        role="img"
      >
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i}>
            <text x="8" y={213 - i * 45}>
              {i}
            </text>
            <path
              d={"M35 " + (208 - i * 45) + "H575"}
              stroke="currentColor"
              opacity=".22"
            />
          </g>
        ))}
        {[0, 10, 20, 30, 40, 50].map((i) => (
          <text key={i} x={35 + i * 10.8} textAnchor="middle" y="234">
            {i}
          </text>
        ))}
        {[...data.filter((r) => r !== run), run].map((r) => (
          <path
            key={r.seed + (r === run ? "active" : "")}
            d={
              "M35 208" +
              r.curve
                .map(
                  (v, i) => "H" + (35 + 10.8 * (i + 1)) + "V" + (208 - 45 * v),
                )
                .join("")
            }
            stroke={r === run ? "#ff762d" : "#b9ada1"}
            opacity={r === run ? 1 : 0.27}
            strokeWidth={r === run ? 3 : 1.2}
            pathLength={1}
            className={r === run ? "activeLine" : ""}
            fill="none"
          />
        ))}
      </svg>
      <div className="traceInfo">
        <label>
          Run{" "}
          <select value={selected} onChange={(e) => select(+e.target.value)}>
            {data.map((r, i) => (
              <option value={i} key={r.seed}>
                Seed {r.seed}
              </option>
            ))}
          </select>
        </label>
        <span aria-live="polite">
          {run.curve.at(-1)} of 18 failures found across {run.states} distinct
          states
        </span>
      </div>
      <figcaption>
        Cumulative failures over 50 search iterations. Each run used 400
        simulator calls.{" "}
        <a href="https://github.com/Bhargav072007/QTD-ICTAI/blob/main/outputs/reproduction/qaoa_corrected/qaoa_multiseed.json">
          View the ten original traces ↗
        </a>
      </figcaption>
    </figure>
  );
}
