import { Link } from "react-router-dom";
import { useState } from "react";
import { grid } from "@/lib/research/encounter";
const lost = grid.filter((g) => g.level === 2);
const cases = [
  ...new Map(
    grid.map((g) => [g.values.filter((_, i) => i !== 1).join(), g]),
  ).values(),
];
function path(g) {
  const a = g.frame(1),
    b = g.frame(60);
  return "M" + a.u + " " + a.v + " L" + b.u + " " + b.v;
}
export default function FlightMap() {
  const [selected, choose] = useState(0);
  const g = lost[selected],
    c = g.closest;
  return (
    <figure className="flight-map">
      <svg
        viewBox="0 0 480 330"
        role="img"
        aria-label="Plan view of all 64 distinct horizontal intruder trajectories. Five encounters lose separation at 31,000 feet."
      >
        <defs>
          <radialGradient id="airspace">
            <stop stopColor="#54351c" />
            <stop offset="1" stopColor="#14120f" />
          </radialGradient>
          <pattern
            id="air-grid"
            width="25"
            height="25"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M25 0 H0 V25"
              fill="none"
              stroke="#a08d70"
              strokeWidth=".45"
              opacity=".55"
            />
          </pattern>
        </defs>
        <rect width="480" height="330" fill="url(#airspace)" />
        <g transform="translate(45 322) scale(1.6 -1.6)">
          <rect x="-35" y="-5" width="320" height="210" fill="url(#air-grid)" />
          {cases.map((state, i) => (
            <path
              key={i}
              d={path(state)}
              stroke="#edbe79"
              strokeOpacity=".28"
              strokeWidth=".45"
            />
          ))}
          <path
            d="M24.5 100H290"
            stroke="#e5e6e7"
            strokeDasharray="2 3"
            strokeWidth=".9"
          />
          <g key={selected}>
            <path
              d={path(g)}
              stroke="#ffbe5f"
              strokeDasharray="2 3"
              strokeWidth="1"
            />
            <path
              className="approach"
              pathLength="1"
              d={"M24.5 100H" + c.x}
              stroke="#fff"
              strokeWidth="1.4"
            />
            <path
              className="approach"
              pathLength="1"
              d={
                "M" + g.frame(1).u + " " + g.frame(1).v + "L" + c.u + " " + c.v
              }
              stroke="#ff9927"
              strokeWidth="1.6"
            />
            <circle
              cx={c.x}
              cy={c.y}
              r="5"
              fill="#ff891c33"
              stroke="#ffbf64"
              strokeWidth=".7"
            />
            <circle cx={c.x} cy={c.y} r="1.7" fill="#fff" />
            <circle cx={c.u} cy={c.v} r="1.7" fill="#ff9324" />
            <path
              d={"M" + (c.x + 4) + " 104l27 32h42"}
              stroke="#f9cc83"
              fill="none"
              strokeWidth=".6"
            />
          </g>
        </g>
        <g fill="#fff5e5" fontFamily="Helvetica Neue, Arial" fontSize="14">
          <text x={45 + (c.x + 31) * 1.6} y="94" fontSize="21">
            {c.d.toFixed(2)} nm
          </text>
          <text x="22" y="29">
            31,000 ft
          </text>
          <text x="458" y="29" textAnchor="end" fill="#f5ba68">
            Step {c.t} / 60
          </text>
          <text x="458" y="313" textAnchor="end">
            {g.values[0]}° heading
          </text>
        </g>
      </svg>
      <figcaption>
        <p>
          Five encounters lost separation. Select one to see the closest
          horizontal distance.
        </p>
        <div>
          {lost.map((item, i) => (
            <button
              key={i}
              aria-label={
                "Encounter " +
                (i + 1) +
                ", " +
                item.closest.d.toFixed(2) +
                " nautical miles"
              }
              aria-pressed={i === selected}
              onClick={() => choose(i)}
            >
              0{i + 1}
            </button>
          ))}
        </div>
        <Link
          className="runLink"
          to={"/research/rare-event-ranking?state=" + (grid.indexOf(g) + 1)}
        >
          Open state {grid.indexOf(g) + 1} in the simulator ↗
        </Link>
      </figcaption>
    </figure>
  );
}
