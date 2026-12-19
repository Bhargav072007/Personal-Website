import Circuit from "@/studio/Circuit";
import { useState } from "react";

function Box({ title, sub, note, accent = false, muted = false, labels = false }) {
  return (
    <div className={`relative min-w-0 rounded-md border p-4 transition-opacity ${accent ? "border-[hsl(var(--saffron))]" : "hairline"} ${muted ? "opacity-35" : ""} bg-[hsl(var(--card))]`}>
      {labels && (
        <span className="absolute -top-2.5 right-3 bg-[hsl(var(--card))] px-1.5 text-[11px] font-bold uppercase tracking-wider text-gold">uses labels</span>
      )}
      <p className="font-semibold">{title}</p>
      <p className="mt-1 text-sm text-muted-foreground">{sub}</p>
      {note && <p className="mt-2 text-xs leading-relaxed text-foreground/75">{note}</p>}
    </div>
  );
}

const Arrow = ({ label }) => (
  <div className="flex items-center justify-center py-1 text-muted-foreground lg:py-0" aria-hidden="true">
    <span className="text-xs lg:hidden">↓ {label}</span>
    <span className="hidden text-xs lg:inline">{label} →</span>
  </div>
);

export default function MethodDiagram() {
  const [bypass, setBypass] = useState(false);
  return (
    <figure>
      <div className="mb-4 flex flex-wrap items-center gap-4">
        <label className="inline-flex cursor-pointer items-center gap-3 text-sm font-semibold">
          <input type="checkbox" checked={bypass} onChange={(e) => setBypass(e.target.checked)} className="h-5 w-5 accent-[hsl(var(--saffron))]" />
          Bypass quantum refinement (the quantum-free control)
        </label>
      </div>
      <div className="grid items-stretch gap-2 lg:grid-cols-[1fr_auto_1.1fr_auto_1.1fr_auto_1.1fr]">
        <Box title="4 inputs" sub="heading · altitude · speed · offset" note="One of 256 encounter states." />
        <Arrow label="state" />
        <Box title="Teacher" sub="Neural net 4 → 8 (tanh) → 1 (sigmoid)" note="Trained on simulation outcomes. Outputs failure probability pT and an 8-unit hidden vector h." labels />
        <Arrow label="pT, h" />
        <Box
          title="Quantum refinement"
          sub="3 qubits: RY(θ) · CZ(0,1) · CZ(1,2) · RY(pT·π)"
          note="Fixed, untrained circuit. Runs only on the top 25% of states by pT (64 of 256); 1,024 shots → score qs. Not QAOA."
          accent={!bypass}
          muted={bypass}
        />
        <Arrow label={bypass ? "qs = 0" : "qs"} />
        <Box
          title="Student"
          sub="Logistic regression 4 → 1"
          note={bypass ? "Trained on target ỹ = pT. Predicts a failure score used to rank candidates." : "Trained on blended target ỹ = λ·pT + (1 − λ)·qs. Predicts a failure score used to rank candidates."}
          labels
        />
      </div>
      <Circuit bypass={bypass} />
      <p className="mt-3 text-sm" aria-live="polite">
        {bypass
          ? "Bypassed: the student learns from the teacher alone. This is the “teacher-only” arm. It found 16.6 ± 1.2 failures in-sample versus 17.9 ± 0.3 with the circuit, a comparison that alone cannot isolate a quantum effect."
          : "Full pipeline: the circuit score is mixed into the student's training target. The student ranks the candidates for evaluation."}
      </p>

      <div className="mt-8 rounded-md border border-dashed hairline p-4">
        <p className="eyebrow mb-1">Separate experiment</p>
        <p className="font-semibold">QAOA direct search · 8 qubits, p = 2, COBYLA</p>
        <p className="mt-1 text-sm text-muted-foreground">
          Each state is encoded in 8 bits (2 per parameter) as a QUBO built from failures observed in a trained policy's rollouts. QAOA
          samples bitstrings and the most frequent ones are evaluated. It shares no components with the pipeline above and is compared
          only against Monte Carlo.
        </p>
      </div>
      <figcaption className="mt-4 text-sm text-muted-foreground">
        Method summary from Secs. III-B and IV and Figs. 2–3 of the paper. “Uses labels” marks stages trained on simulation outcomes.
      </figcaption>
    </figure>
  );
}
