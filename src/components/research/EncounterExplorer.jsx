import {useLocation, useSearchParams} from "react-router-dom";
import { useEffect, useMemo, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { axes, grid } from "@/lib/research/encounter";

const AXIS_NAMES = ["Heading", "Altitude", "Speed", "Lateral offset"];
const AXIS_UNITS = ["°", " ft", " nm/step", " nm"];
const LEVEL = [
  { name: "Ordinary", cls: "tone-neutral", fill: "hsl(var(--muted))" },
  { name: "Near miss only", cls: "tone-warn", fill: "hsl(var(--warn) / 0.75)" },
  { name: "Separation loss", cls: "tone-alert", fill: "hsl(var(--alert) / 0.9)" },
];

// Index layout used by encounter.js: bits [heading:2][altitude:2][speed:2][offset:2].
const indexOf = (h, a, s, o) => (h << 6) | (a << 4) | (s << 2) | o;
const partsOf = (n) => [(n >> 6) & 3, (n >> 4) & 3, (n >> 2) & 3, n & 3];
// 16 × 16 mapping: row = heading × 4 + altitude, column = speed × 4 + offset.
const cellOf = (n) => {
  const [h, a, s, o] = partsOf(n);
  return { row: h * 4 + a, col: s * 4 + o };
};
const fromCell = (row, col) => indexOf(row >> 2, row & 3, col >> 2, col & 3);

const fmt = (n) => n.toLocaleString("en-US");
const PRESETS = [0, 1, 2].map((lvl) => grid.findIndex((g) => g.level === lvl));

export const COUNTS = [0, 1, 2].map((k) => grid.filter((g) => g.level === k).length);

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(m.matches);
    const f = () => setReduced(m.matches);
    m.addEventListener?.("change", f);
    return () => m.removeEventListener?.("change", f);
  }, []);
  return reduced;
}

export default function EncounterExplorer() {
  const {key}=useLocation()
  const [params]=useSearchParams()
  const selected=Number(params.get("state"))-1
  const [n, setN] = useState(grid[selected]?selected:PRESETS[2]);
  useEffect(()=>{
    if(!grid[selected])return
    setN(selected)
    const token=requestAnimationFrame(()=>document.getElementById('encounter')?.scrollIntoView({behavior:'instant'}))
    return ()=>cancelAnimationFrame(token)
  },[selected,key])
  const state = grid[n];
  const parts = partsOf(n);
  const [t, setT] = useState(state.closest.t);
  const [playing, setPlaying] = useState(false);
  const reduced = usePrefersReducedMotion();
  const cells = useRef([]);
  const raf = useRef(0);

  useEffect(() => { setPlaying(false);setT(grid[n].closest.t) }, [n]);

  // Play scrubs time forward; stops at t = 60, on hidden tabs and on unmount.
  useEffect(() => {
    if (!playing) return undefined;
    let last = performance.now();
    const step = (now) => {
      if (document.hidden) { setPlaying(false); return; }
      if (now - last > (reduced ? 180 : 95)) {
        last = now;
        setT((v) => {
          if (v >= 60) { setPlaying(false); return 60; }
          return v + 1;
        });
      }
      raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf.current);
  }, [playing,reduced]);

  const path = useMemo(() => Array.from({ length: 60 }, (_, i) => state.frame(i + 1)), [state]);
  const now = state.frame(t);
  const c = state.closest;
  const level = LEVEL[state.level];

  const setAxis = (axis, value) => {
    const p = [...parts];
    p[axis] = value;
    setN(indexOf(...p));
  };

  const onGridKey = (e) => {
    const { row, col } = cellOf(n);
    let r = row, k = col;
    if (e.key === "ArrowRight") k = Math.min(15, col + 1);
    else if (e.key === "ArrowLeft") k = Math.max(0, col - 1);
    else if (e.key === "ArrowDown") r = Math.min(15, row + 1);
    else if (e.key === "ArrowUp") r = Math.max(0, row - 1);
    else if (e.key === "Home") k = 0;
    else if (e.key === "End") k = 15;
    else return;
    e.preventDefault();
    const m = fromCell(r, k);
    setN(m);
    cells.current[m]?.focus();
  };

  // Plot frame: x 0–300 nm, y 0–380 nm (invert y so north is up).
  const pts = (key1, key2) => path.map((f) => `${f[key1].toFixed(1)},${(370-f[key2]).toFixed(1)}`).join(" ");

  return (
    <div className="sheet p-4 sm:p-6">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        {/* Plan view */}
        <figure className="min-w-0">
          <svg viewBox="-10 -10 320 400" className="encounterMap h-auto w-full max-h-[34rem] rounded-sm bg-[hsl(var(--background))]" role="img" aria-labelledby="enc-title enc-desc">
            <title id="enc-title">Plan view of the encounter</title>
            <desc id="enc-desc">
              {`Own aircraft flies east along a fixed line. The intruder starts at heading ${axes[0][parts[0]]} degrees, speed ${axes[2][parts[2]]} nautical miles per step. Closest sampled approach: ${c.d.toFixed(2)} nautical miles at step ${c.t}, vertical separation ${fmt(state.vertical)} feet. Classification: ${level.name}.`}
            </desc>
            <defs>
              <pattern id="enc-grid" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M20 0H0V20" fill="none" stroke="hsl(var(--border))" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect x="-10" y="-10" width="320" height="400" fill="url(#enc-grid)" />
            {/* threshold rings around the ego position at closest approach */}
            <circle cx={c.x} cy={370-c.y} r="7.5" fill="none" stroke="hsl(var(--warn))" strokeDasharray="2 2" strokeWidth="0.8" />
            <circle cx={c.x} cy={370-c.y} r="5" fill="none" stroke="hsl(var(--alert))" strokeWidth="0.8" />
            <line x1={now.x} y1={370-now.y} x2={now.u} y2={370-now.v} stroke="hsl(var(--gold))" strokeWidth="1" strokeDasharray="3 2" />
            {["own","intruder"].map((name,i)=>{
              const route = i ? pts("u","v") : pts("x","y");
              const angle = i ? Math.atan2(path[0].v-path[1].v,path[1].u-path[0].u)*180/Math.PI : 0;
              return <g key={name} color={i?"hsl(var(--saffron))":"hsl(var(--foreground))"}>
                <polyline points={route} fill="none" stroke="currentColor" opacity=".5" strokeDasharray="3 3"/>
                <polyline points={route} fill="none" stroke="currentColor" strokeWidth="1.6" pathLength="1" strokeDasharray={(t-1)/59+" 1"}/>
                <path transform={`translate(${i?now.u:now.x} ${370-(i?now.v:now.y)}) rotate(${angle})`} d="M8 0Q7 -1.2 2 -1.2L-1 -7H-2L-1 -1.2L-5 -1L-6 -3H-7L-6 0L-7 3H-6L-5 1L-1 1.2L-2 7H-1L2 1.2Q7 1.2 8 0" fill="currentColor" stroke="hsl(var(--background))" strokeWidth=".4"/>
              </g>
            })}
            <text x={now.x + 5} y={370-now.y - 7} fontSize="9" fill="hsl(var(--foreground))">own</text>
            <text x={Math.min(269,now.u + 5)} y={370-now.v + 14} fontSize="9" fill="hsl(var(--saffron-ink))">intruder</text>
            <g transform={state.values[0] < 90 ? "translate(64 78)" : "translate(222 78)"}>
              <rect x="-72" y="-76" width="153" height="149" rx="5" fill="hsl(var(--card))" stroke="hsl(var(--border))" />
              <text x="4" y="-57" textAnchor="middle" fontSize="9" fill="currentColor">Closest approach</text>
              <g transform={'translate(4 2) scale('+Math.min(5,42/Math.max(.01,c.d))+')'}>
               <circle r="7.5" fill="none" stroke="hsl(var(--warn))" strokeDasharray="3 3" vectorEffect="non-scaling-stroke"/>
               <circle r="5" fill="none" stroke="hsl(var(--alert))" vectorEffect="non-scaling-stroke"/>
               <line x2={c.u-c.x} y2={c.y-c.v} stroke="currentColor" vectorEffect="non-scaling-stroke"/>
               <circle r={Math.max(.7,c.d/14)} fill="currentColor"/>
               <circle cx={c.u-c.x} cy={c.y-c.v} r={Math.max(.7,c.d/14)} fill="hsl(var(--saffron))"/>
              </g>
              <text x="4" y="60" textAnchor="middle" fontSize="11" fill="currentColor">{c.d.toFixed(2)} nm</text>
            </g>
            <text x="0" y="388" fontSize="8" fill="hsl(var(--muted-foreground))">grid = 20 nm · rings: 5 nm and 7.5 nm at closest approach</text>
          </svg>
          <p className="mt-2 text-center text-sm tabular-nums">Horizontal separation at step {t} · {Math.hypot(now.x-now.u,now.y-now.v).toFixed(2)} nm</p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => { if (t >= 60 || (!playing && t===c.t)) setT(1); setPlaying((p) => !p); }}
              className="btn btn-line"
              aria-pressed={playing}
            >
              {playing ? <Pause aria-hidden="true" className="h-4 w-4" /> : <Play aria-hidden="true" className="h-4 w-4" />}
              {playing ? "Pause" : "Play"}
            </button>
            <label className="flex min-w-[12rem] flex-1 items-center gap-3 text-sm">
              <span className="whitespace-nowrap">Step {t} / 60</span>
              <input
                type="range"
                min="1"
                max="60"
                value={t}
                onChange={(e) => { setPlaying(false); setT(Number(e.target.value)); }}
                className="w-full accent-[hsl(var(--saffron))]"
                aria-label="Time step"
              />
            </label>
            <button type="button" className="text-sm font-semibold text-saffron underline underline-offset-4" onClick={() => { setPlaying(false); setT(c.t); }}>
              Jump to closest
            </button>
          </div>
          <figcaption className="mt-3 text-sm text-muted-foreground">
            Separation at step {t}: <strong className="text-foreground">{now.d.toFixed(2)} nm</strong> horizontal,{" "}
            <strong className="text-foreground">{fmt(state.vertical)} ft</strong> vertical (constant in this model). Closest sampled
            approach: {c.d.toFixed(2)} nm at step {c.t}.
          </figcaption>
        </figure>

        {/* Controls + grid */}
        <div className="min-w-0">
          <fieldset>
            <legend className="eyebrow mb-3">Intruder initial conditions</legend>
            <div className="grid grid-cols-2 gap-3">
              {AXIS_NAMES.map((name, i) => (
                <label key={name} className="text-sm">
                  <span className="mb-1 block font-semibold">{name}</span>
                  <select
                    value={parts[i]}
                    onChange={(e) => setAxis(i, Number(e.target.value))}
                    className="h-10 w-full rounded-md border hairline bg-[hsl(var(--card))] px-2"
                  >
                    {axes[i].map((v, k) => (
                      <option key={v} value={k}>{fmt(v)}{AXIS_UNITS[i]}</option>
                    ))}
                  </select>
                </label>
              ))}
            </div>
          </fieldset>

          <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Preset examples">
            {LEVEL.map((l, k) => (
              <button key={l.name} type="button" onClick={() => setN(PRESETS[k])} className={`chip ${l.cls} min-h-[36px]`} aria-pressed={state.level === k && n === PRESETS[k]}>
                {l.name}
              </button>
            ))}
          </div>

          <p className={`mt-5 text-lg font-semibold ${level.cls}`} aria-live="polite">
            State {n + 1} of 256: {level.name}
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            {state.level === 2 && "Horizontal < 5.0 nm and vertical < 1,000 ft. Every separation loss is also a near miss."}
            {state.level === 1 && "Horizontal < 7.5 nm and vertical < 1,500 ft, but not a separation loss."}
            {state.level === 0 && "Neither threshold is crossed at any sampled step."}
          </p>

          <div className="mt-6">
            <p id="grid-label" className="eyebrow mb-2">All 256 states</p>
            <p className="mb-2 text-xs text-muted-foreground">
              Rows: heading, then altitude (4 × 4). Columns: speed, then offset (4 × 4). Arrow keys move the selection.
            </p>
            <div role="grid" aria-labelledby="grid-label" onKeyDown={onGridKey} className="grid w-full max-w-[22rem] grid-cols-16 gap-[2px]" style={{ gridTemplateColumns: "repeat(16, minmax(0, 1fr))" }}>
              {Array.from({ length: 16 }, (_, row) => (
                <div role="row" key={row} className="contents">
                  {Array.from({ length: 16 }, (_, col) => {
                    const m = fromCell(row, col);
                    const g = grid[m];
                    const [h, a, s, o] = partsOf(m);
                    const sel = m === n;
                    return (
                      <button
                        role="gridcell"
                        key={m}
                        ref={(el) => (cells.current[m] = el)}
                        type="button"
                        tabIndex={sel ? 0 : -1}
                        aria-selected={sel}
                        aria-label={`Heading ${axes[0][h]}°, altitude ${fmt(axes[1][a])} ft, speed ${axes[2][s]}, offset ${axes[3][o]} nm: ${LEVEL[g.level].name}`}
                        onClick={() => setN(m)}
                        className={`aspect-square w-full rounded-[2px] ${sel ? "ring-2 ring-[hsl(var(--foreground))] ring-offset-1 ring-offset-[hsl(var(--card))]" : ""}`}
                        style={{ background: LEVEL[g.level].fill }}
                      />
                    );
                  })}
                </div>
              ))}
            </div>
            <ul className="mt-3 flex flex-wrap gap-4 text-xs">
              {LEVEL.map((l, k) => (
                <li key={l.name} className="flex items-center gap-1.5">
                  <span aria-hidden="true" className="inline-block h-3 w-3 rounded-[2px]" style={{ background: l.fill }} />
                  {l.name}: <strong>{COUNTS[k]}</strong>
                </li>
              ))}
            </ul>
            <p className="mt-2 text-xs text-muted-foreground">
              Failures = near-miss-only + separation loss = {COUNTS[1]} + {COUNTS[2]} = {COUNTS[1] + COUNTS[2]} of 256. Thresholds are strict
              (“less than”), and the categories are nested, so no state is counted twice.
            </p>
          </div>
        </div>
      </div>
      <p className="mt-6 border-t hairline pt-4 text-xs text-muted-foreground">
        A simplified, deterministic geometry from the study's benchmark, evaluated at 60 discrete steps. It is not a flight-dynamics model,
        an accident-probability estimate or a certified safety simulation.
      </p>
    </div>
  );
}
