import { useEffect, useState } from "react";

// Labeled optical path for MerLin QuantumLayer.simple as exported in
// qml_pipeline/results/architecture_search/winning_circuit.txt:
// LI_simple (BS + PS on modes 0–1, 1–2, 0–1) → PS(input1) on mode 0,
// PS(input2) on mode 1 → RI_simple (same pattern) → photon-counting
// measurement grouped to two outputs.

const STAGES = [
  { id: "in", title: "Input state |1,0,1⟩", text: "One photon enters mode 0 and one enters mode 2. Mode 1 starts empty." },
  { id: "li", title: "Left interferometer (6 trained phases)", text: "Beam splitters mix neighbouring modes; phase shifters set how the photons' amplitudes interfere. These phases are learned." },
  { id: "enc", title: "Data encoding", text: "The classical encoder's two outputs become phases on modes 0 and 1: (tanh(z) + 1)·π/2, so every input maps to a phase between 0 and π." },
  { id: "ri", title: "Right interferometer (6 trained phases)", text: "A second trained mesh mixes the encoded state again before measurement." },
  { id: "out", title: "Measure and group", text: "Detectors count photons per mode. Output probabilities are grouped into two numbers that feed the classical head, which outputs a flood probability." },
];

const Y = [40, 90, 140];
const BS = ({ x, a, b, on }) => (
  <g stroke={on ? "hsl(var(--saffron))" : "hsl(var(--foreground) / .6)"} strokeWidth="1.6" fill="none">
    <line x1={x - 9} y1={Y[a]} x2={x + 9} y2={Y[b]} />
    <line x1={x - 9} y1={Y[b]} x2={x + 9} y2={Y[a]} />
  </g>
);
const PS = ({ x, m, on, label = "" }) => (
  <g>
    <rect x={x - 9} y={Y[m] - 9} width="18" height="18" rx="2" fill="hsl(var(--card))" stroke={on ? "hsl(var(--saffron))" : "hsl(var(--foreground) / .6)"} strokeWidth="1.4" />
    <text x={x} y={Y[m] + 4} textAnchor="middle" fontSize="9" fill="hsl(var(--foreground))">{label || "φ"}</text>
  </g>
);

export default function PhotonicPath() {
  const [k, setK] = useState(0);
  const [playing,play]=useState(false)
  useEffect(()=>{
    if(!playing)return
    const timer=setTimeout(()=>{if(k===4)play(false);else setK(k+1)},2550)
    return ()=>clearTimeout(timer)
  },[k,playing])
  const at = (id) => STAGES[k].id === id;
  const mesh = (x0, on) => (
    <>
      <BS x={x0} a={0} b={1} on={on} /><PS x={x0 + 24} m={0} on={on} />
      <BS x={x0 + 50} a={1} b={2} on={on} /><PS x={x0 + 74} m={1} on={on} />
      <BS x={x0 + 100} a={0} b={1} on={on} /><PS x={x0 + 124} m={0} on={on} />
    </>
  );
  return (
    <figure className="sheet p-4 sm:p-6">
      <svg viewBox="0 0 640 180" className="h-auto w-full" role="img" aria-labelledby="ph-t ph-d">
        <title id="ph-t">Photonic circuit: three optical modes, two photons</title>
        <desc id="ph-d">Input state one-zero-one, a trained interferometer, two data-encoding phase shifters, a second trained interferometer, then photon detection grouped into two outputs. Currently highlighted: {STAGES[k].title}.</desc>
        <rect className="phaseWindow" x="0" y="12" width={[45,162,56,162,56][k]} height="142" rx="7" fill="hsl(var(--saffron) / .1)" style={{transform:'translateX('+[30,72,240,300,540][k]+'px)'}}/>
        {Y.map((y, m) => (
          <g key={y}>
            <line x1="40" x2="610" y1={y} y2={y} stroke="hsl(var(--border))" strokeWidth="2" />
            <text x="8" y={y + 4} fontSize="11" fill="hsl(var(--muted-foreground))">m{m}</text>
          </g>
        ))}
        {[0, 2].map((m) => (
          <circle key={m} cx="52" cy={Y[m]} r="6" fill={at("in") ? "hsl(var(--saffron))" : "hsl(var(--gold))"} />
        ))}
        <text x="44" y="170" fontSize="10" fill="hsl(var(--muted-foreground))">|1,0,1⟩</text>
        {mesh(90, at("li"))}
        <text x="150" y="170" fontSize="10" fill="hsl(var(--muted-foreground))">LI_simple</text>
        <PS x={268} m={0} on={at("enc")} label="x₁" />
        <PS x={268} m={1} on={at("enc")} label="x₂" />
        <text x="250" y="170" fontSize="10" fill="hsl(var(--muted-foreground))">encode</text>
        {mesh(320, at("ri"))}
        <text x="380" y="170" fontSize="10" fill="hsl(var(--muted-foreground))">RI_simple</text>
        {Y.map((y) => (
          <path key={y} d={`M 560 ${y - 9} h 8 a 9 9 0 0 1 0 18 h -8 z`} fill={at("out") ? "hsl(var(--saffron))" : "hsl(var(--foreground) / .7)"} />
        ))}
        <text x="545" y="170" fontSize="10" fill="hsl(var(--muted-foreground))">detect → 2 outputs</text>
      </svg>
      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Signal path stages">
        {STAGES.map((s, i) => (
          <button key={s.id} type="button" onClick={() => {play(false);setK(i)}} aria-pressed={i === k} className={`chip min-h-[36px] ${i === k ? "tone-warn" : "tone-neutral"}`}>
            {i + 1}. {s.title.split(" (")[0]}
          </button>
        ))}
      </div>
      <button className="btn btn-line mt-4" onClick={()=>{if(k===4)setK(0);play(!playing)}}>{playing?"Pause walkthrough":k===4?"Replay optical path":"Play optical path"}</button>
      <figcaption key={k} className="optical-copy mt-3" aria-live="polite">
        <p className="font-semibold">{STAGES[k].title}</p>
        <p className="mt-1 text-sm text-muted-foreground">{STAGES[k].text}</p>
        <p className="mt-3 text-xs text-muted-foreground">
          Schematic of the exported circuit (Perceval SLOS strong simulator). Beam splitters are drawn as crossings, phase shifters as boxes.
          Simulated on a CPU; no photonic hardware was used.
        </p>
      </figcaption>
    </figure>
  );
}
