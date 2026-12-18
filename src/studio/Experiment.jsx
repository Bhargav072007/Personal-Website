import { useEffect, useState } from "react";
import { grid, axes } from "./flight";
import { Play, Pause, RotateCcw } from "lucide-react";
const levels = ["Clear", "Near miss only", "Separation loss"];
const color = ["#e9e2d0", "#ffc556", "#ff5b26"];
const names = [
  "Heading (°)",
  "Altitude (ft)",
  "Speed (nm/step)",
  "Offset (nm)",
];
export default function Experiment() {
  const [index, set] = useState(grid.findIndex((g) => g.level === 2)),
    [tick, seek] = useState(23),
    [run, play] = useState(false);
  const g = grid[index],
    { closest, frame, values, level, vertical } = g;
  const { x, y, u, v, d } = frame(tick);
  const select = (i) => {
    set(i);
    seek(grid[i].closest.t);
    play(false);
  };
  useEffect(() => {
    if (!run) return;
    if (tick >= 60) {
      play(false);
      return;
    }
    const timer = setTimeout(
      () => seek(tick + 1),
      tick === closest.t ? 1500 : 125,
    );
    return () => clearTimeout(timer);
  }, [run, tick, closest]);
  const a = frame(0),
    b = frame(60),
    zoom = Math.min(3, 400 / (Math.max(d, 70) + 75));
  const centerX = (x + u) / 2,
    centerY = (y + v) / 2;
  return (
    <section className="experiment woven">
      <h2>Inside one encounter</h2>
      <p>
        One aircraft holds its course at 31,000 feet. Change the other
        aircraft’s starting conditions, then replay the crossing. Each square
        represents one of the 256 combinations from the study.
      </p>
      <div className="bench">
        <div className="scope">
          <svg
            viewBox="0 0 540 374"
            role="img"
            aria-label={
              "Top-down view at step " +
              tick +
              ", horizontal separation " +
              d.toFixed(2) +
              " nautical miles"
            }
          >
            <defs>
              <pattern
                id="nmGrid"
                width="10"
                height="10"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M10 0H0V10"
                  fill="none"
                  stroke="#adb6aa"
                  strokeWidth=".22"
                  opacity=".42"
                />
              </pattern>
            </defs>
            <g
              transform={
                "translate(270 187) scale(" +
                zoom +
                " " +
                -zoom +
                ") translate(" +
                -centerX +
                " " +
                -centerY +
                ")"
              }
            >
              <rect
                x="-500"
                y="-500"
                width="1200"
                height="1200"
                fill="url(#nmGrid)"
              />
              <path
                d={"M20 100H290 M" + a.u + " " + a.v + "L" + b.u + " " + b.v}
                stroke="#cfccc1"
                strokeWidth=".55"
                strokeDasharray="2 2"
                opacity=".7"
              />
              <path d={"M20 100H" + x} stroke="#9cd6ff" strokeWidth=".9" />
              <path
                d={"M" + a.u + " " + a.v + "L" + u + " " + v}
                stroke="#ff7532"
                strokeWidth=".9"
              />
              {[5, 7.5].map((r) => (
                <circle
                  key={r}
                  cx={x}
                  cy={y}
                  r={r}
                  stroke="#ffead2"
                  fill="#ff8b3225"
                  strokeWidth=".35"
                />
              ))}
              <path
                d={"M" + x + " " + y + "L" + u + " " + v}
                stroke="#fff"
                strokeWidth=".45"
              />
              {[
                [x, y, 0],
                [u, v, values[0]],
              ].map(([cx, cy, angle], i) => (
                <path
                  key={i}
                  transform={
                    "translate(" +
                    cx +
                    " " +
                    cy +
                    ") rotate(" +
                    angle +
                    ") scale(" +
                    9 / zoom +
                    ")"
                  }
                  d="M1.6 0L-1 1 -0.5 0 -1 -1Z"
                  stroke="#131313"
                  strokeWidth=".15"
                  fill={i ? "#ff762e" : "#a7dbff"}
                />
              ))}
            </g>
          </svg>
          <div className="scrub">
            <button
              aria-label={run ? "Pause encounter" : "Replay encounter"}
              onClick={() => {
                if (!run && tick >= closest.t) seek(1);
                play(!run);
              }}
            >
              {run ? <Pause /> : <Play />}
            </button>
            <input
              aria-label="Simulation step"
              type="range"
              min="1"
              max="60"
              value={tick}
              onChange={(e) => {
                play(false);
                seek(+e.target.value);
              }}
            />
            <output>{tick} / 60</output>
          </div>
          <div className="readout">
            <div>
              Horizontal<strong>{d.toFixed(2)} nm</strong>
            </div>
            <div>
              Vertical<strong>{vertical.toLocaleString("en-US")} ft</strong>
            </div>
            <button
              onClick={() => {
                seek(closest.t);
                play(false);
              }}
            >
              <RotateCcw size={15} /> Closest approach
            </button>
          </div>
        </div>
        <div className="params">
          <div className="picks">
            {axes.map((axis, i) => (
              <label key={i}>
                {names[i]}
                <select
                  value={values[i]}
                  onChange={(e) =>
                    select(
                      index +
                        (axis.indexOf(+e.target.value) -
                          axis.indexOf(values[i])) *
                          4 ** (3 - i),
                    )
                  }
                >
                  {axis.map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
              </label>
            ))}
          </div>
          <div className="matrix" aria-label="All 256 encounters">
            {grid.map((row, i) => (
              <button
                title={row.values.join(", ") + " — " + levels[row.level]}
                key={i}
                aria-label={"Encounter " + (i + 1) + ", " + levels[row.level]}
                aria-pressed={index === i}
                tabIndex={index === i ? 0 : -1}
                onKeyDown={(e) => {
                  const inc = {
                    ArrowLeft: -1,
                    ArrowRight: 1,
                    ArrowDown: 16,
                    ArrowUp: -16,
                  }[e.key];
                  if (!inc) return;
                  e.preventDefault();
                  const n = (i + inc + 256) % 256;
                  select(n);
                  e.currentTarget.parentElement
                    .querySelectorAll("button")
                    [n].focus();
                }}
                onClick={() => select(i)}
                style={{ background: row.level ? color[row.level] : "#57534e" }}
              />
            ))}
          </div>
          <div className="legend">
            {[0, 1, 2].map((k) => (
              <span key={k} style={{ color: color[k] }}>
                {grid.filter((g) => g.level === k).length}{" "}
                {levels[k].toLowerCase()}
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="outcome" aria-live="polite">
        <h3>{levels[level]}</h3>
        <p>
          At step {closest.t}, the aircraft come within {closest.d.toFixed(2)}{" "}
          nautical miles horizontally. Their altitude difference stays at{" "}
          {vertical.toLocaleString("en-US")} feet.
        </p>
      </div>
      <details>
        <summary>How the simulation classifies a crossing</summary>
        <p>
          At each of 60 discrete steps, the model checks both distances. Below
          7.5 nautical miles and 1,500 feet is a near miss. Below 5 nautical
          miles and 1,000 feet counts as separation loss. The chart assigns each
          encounter its most severe outcome. Both aircraft fly straight without
          evasive maneuvers. These are the study’s simulation rules.
        </p>
        <a href="https://github.com/Bhargav072007/QTD-ICTAI/blob/main/phase2_qaoa/qaoa_runner.py">
          Inspect the reference model ↗
        </a>
      </details>
    </section>
  );
}
