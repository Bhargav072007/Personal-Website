import Trace from "@/studio/Trace";
import Section from "../../shell/Section";
import EncounterExplorer, { COUNTS } from "../EncounterExplorer";
import MethodDiagram from "../MethodDiagram";
import ResultChart from "../ResultChart";
import { BENCHMARK, CONTROLS_EXPLAINED, LIMITATIONS, PAPER, RESULTS } from "@/data/research";

export default function RareEventStudy({ children }) {
  return (
    <>
      <Section id="overview" eyebrow="In plain English" title="What actually improved the ranking?" width="max-w-5xl">
        <div className="prose-editorial">
          <p>
            Before an autonomous system flies, engineers want to find the rare situations where it fails. Random simulation wastes most of
            its budget on safe cases, so people have proposed letting quantum computers steer the search. This study asks a narrower,
            checkable question: in a pipeline that contains a quantum circuit, is the circuit actually the part that helps?
          </p>
          <p>
            On a small benchmark with {BENCHMARK.states} encounter states and {BENCHMARK.failures} failures, a supervised ranker found
            nearly all failures within 50 evaluations, about four times as many as random sampling. But that gain came from training on
            labelled outcomes. When the quantum circuit was removed, replaced with a classical function, run without entanglement or fed
            shuffled scores, the apparent improvement stayed. When the ranker had to start cold with the same budget as everyone else,
            the circuit made it worse.
          </p>
          <p>
            The useful result is the method: quantum claims in hybrid AI systems should be tested with explicit accounting of labels,
            simulator calls and circuit shots, plus classical and permutation controls. The controls did not establish an independent advantage for the quantum circuit.
          </p>
        </div>
        <dl className="mt-10 grid gap-6 border-t hairline pt-6 text-sm sm:grid-cols-3">
          <div><dt className="eyebrow">Status</dt><dd className="mt-1">{PAPER.status}, {PAPER.venue}</dd></div>
          <div><dt className="eyebrow">Authors</dt><dd className="mt-1">{PAPER.authors}</dd></div>
          <div><dt className="eyebrow">Reproduce</dt><dd className="mt-1"><a className="text-saffron underline underline-offset-4 break-anywhere" href={PAPER.repo} target="_blank" rel="noopener noreferrer">Code, scripts and per-seed outputs<span className="sr-only"> (opens in a new tab)</span></a></dd></div>
        </dl>
      </Section>

      {children}
      <Section id="encounter" eyebrow="Exhibit 1 · Sec. III-A, Fig. 1" title="The encounter benchmark" edge width="max-w-6xl"
        intro={`Four intruder settings, four values each: 4 × 4 × 4 × 4 = 256 states. Own aircraft holds 31,000 ft and flies a fixed line. Each state is simulated for 60 steps and classified by its closest approach. ${COUNTS[0]} are ordinary, ${COUNTS[1]} are near misses only, and ${COUNTS[2]} lose separation.`}>
        <EncounterExplorer />
      </Section>

      <Section id="method" eyebrow="Exhibit 2 · Secs. III-B, IV" title="Two quantum roles, tested separately" width="max-w-6xl"
        intro="The teacher–refiner–student ranker puts a small circuit inside a classical learning pipeline. QAOA uses a quantum optimizer to search directly. They are different experiments with different budgets.">
        <MethodDiagram />
      </Section>

      <Section id="results" eyebrow="Exhibit 3 · Sec. VI" title="Results, one protocol at a time" edge width="max-w-6xl"
        intro="Each panel has its own budget and scale. Counts, discovery AUC and paired differences are never placed on one axis, and the protocols are not a leaderboard. Error bars are ± one population standard deviation.">
        <div className="grid gap-6 lg:grid-cols-2">
          <ResultChart block={RESULTS.qaoa} max={8} />
          <ResultChart block={RESULTS.supervised} max={18.5} />
          <ResultChart block={RESULTS.heldout} max={400} decimals={0} />
          <ResultChart block={RESULTS.coldstart} max={18} />
        </div>
        <p className="mt-6 max-w-3xl text-sm text-muted-foreground">
          Discovery AUC is the area under the cumulative-failures-versus-evaluation curve: higher means failures surfaced earlier. QAOA
          values follow the camera-ready correction record in the public artifact, which fixed a measurement bit-order error in the first
          code export; submitted values are shown where they differ.
        </p>
        <Trace/>
      </Section>

      <Section id="controls" eyebrow="Exhibit 4 · Sec. VI-B1, Fig. 5" title="Why a high score is not evidence of quantum benefit" width="max-w-6xl">
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
          <ResultChart block={RESULTS.controls} max={50} zeroLine />
          <div>
            <dl className="space-y-4">
              {CONTROLS_EXPLAINED.map((c) => (
                <div key={c.name} className="border-t hairline pt-3">
                  <dt className="font-semibold">{c.name}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-muted-foreground">{c.tests}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-sm leading-relaxed">
              The full pipeline beat its teacher-only version on all ten seeds in-sample. That looks like a clean win until every
              substitute that removes the quantum ingredient produces the same lift. A high in-sample score and weak evidence for quantum
              advantage can be true at the same time.
            </p>
          </div>
        </div>
      </Section>

      <Section id="limits" eyebrow="Limitations" title="What this does not show" width="max-w-5xl">
        <ul className="space-y-4">
          {LIMITATIONS.map((l) => (
            <li key={l} className="flex gap-4 border-t hairline pt-4 text-[15px] leading-relaxed">
              <span aria-hidden="true" className="mt-2.5 h-px w-5 shrink-0 bg-[hsl(var(--thread))]" />
              {l}
            </li>
          ))}
        </ul>
        <p className="mt-8 max-w-3xl text-sm text-muted-foreground">
          These findings do not show that quantum methods cannot help at larger scales or on different problem structures. They show that
          attribution controls are needed before such a benefit is claimed.
        </p>
      </Section>
    </>
  );
}
