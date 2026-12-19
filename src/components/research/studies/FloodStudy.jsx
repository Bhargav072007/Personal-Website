import Section from "../../shell/Section";
import PhotonicPath from "../PhotonicPath";
import { FLOOD } from "@/data/research";

export default function FloodStudy() {
  return (
    <>
      <Section id="photonics-overview" eyebrow="Summary" title="Can a photonic layer earn its place in a flood model?" width="max-w-5xl">
        <div className="prose-editorial">
          <p>
            During my internship on the CloudAngles quantum team I built a flood-risk workflow around Quandela's MerLin framework, which
            puts a simulated photonic circuit inside a PyTorch model. The target is {FLOOD.target.toLowerCase()}
          </p>
          <p>{FLOOD.data}</p>
        </div>
        <dl className="mt-10 grid gap-6 border-t hairline pt-6 text-sm sm:grid-cols-3">
          <div><dt className="eyebrow">Status</dt><dd className="mt-1">Internship work, {FLOOD.period}. Not peer reviewed.</dd></div>
          <div><dt className="eyebrow">Organization</dt><dd className="mt-1">{FLOOD.org}</dd></div>
          <div><dt className="eyebrow">Resources</dt><dd className="mt-1"><a className="text-saffron underline underline-offset-4" href={FLOOD.repo} target="_blank" rel="noopener noreferrer">Repository and reports<span className="sr-only"> (opens in a new tab)</span></a></dd></div>
        </dl>
      </Section>

      <Section id="data" eyebrow="Method" title="Features, split and model" edge width="max-w-5xl">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <h3 className="eyebrow mb-3">Eleven daily features</h3>
            <ul className="grid grid-cols-2 gap-2 text-sm">
              {FLOOD.features.map((f) => <li key={f} className="border-t hairline pt-2">{f}</li>)}
            </ul>
            <h3 className="eyebrow mb-2 mt-8">Split</h3>
            <p className="text-sm leading-relaxed">{FLOOD.split}</p>
          </div>
          <div>
            <h3 className="eyebrow mb-3">Model, in order</h3>
            <ol className="space-y-2 text-sm">
              {FLOOD.pipeline.map((p, i) => (
                <li key={p} className="flex gap-3 border-t hairline pt-2"><span className="font-serif text-saffron">{i + 1}</span>{p}</li>
              ))}
            </ol>
            <p className="mt-4 text-sm text-muted-foreground">{FLOOD.paramCounts}</p>
          </div>
        </div>
      </Section>

      <Section id="circuit" eyebrow="The optical path" title="Two photons, three modes, twelve trained phases" width="max-w-5xl"
        intro={`${FLOOD.circuit.note} ${FLOOD.circuit.framework}.`}>
        <PhotonicPath />
      </Section>

      <Section id="photonics-results" eyebrow="Evaluation" title="Against a capacity-matched baseline" edge width="max-w-5xl">
        <table className="data-table flood-table">
          <caption>Untouched chronological test period, five seeds, mean ± SD</caption>
          <thead><tr><th scope="col">Model</th><th scope="col" className="num">F1</th><th scope="col" className="num">Precision</th><th scope="col" className="num">ROC-AUC</th></tr></thead>
          <tbody>
            {FLOOD.results.map((r) => (
              <tr key={r.model}><th scope="row" className="!normal-case !tracking-normal !text-sm !font-normal !text-foreground">{r.model}</th><td className="num" data-label="F1">{r.f1}</td><td className="num" data-label="Precision">{r.precision}</td><td className="num" data-label="ROC-AUC">{r.auc}</td></tr>
            ))}
          </tbody>
        </table>
        <div className="prose-editorial mt-8">
          <p>{FLOOD.resultsScope}</p>
          <p>{FLOOD.earlierRun}</p>
          <h3>What this cannot establish</h3>
          <p>
            These are scores on historical reanalysis data with labels derived partly from rainfall thresholds. They say the model
            separates past flood days from other days at these stations. They do not show that it would forecast floods reliably in
            operation, where inputs arrive late or noisy, labels come from observed inundation, and the cost of a missed flood differs from
            a false alarm. The photonic layer is also simulated; its small F1 margin over one classical comparator is not evidence of a
            quantum advantage.
          </p>
        </div>
      </Section>
    </>
  );
}
