import Section from "../shell/Section";

const FLOW = [
  { t: "Observe", d: "Count trays, queue length and bag positions at a security checkpoint.", s: "Proposed" },
  { t: "Model", d: "Estimate tray density and passenger density per lane from those counts.", s: "Proposed" },
  { t: "Decide", d: "Suggest redirecting passengers to under-used bays; give travellers a luggage ETA.", s: "Proposed" },
  { t: "Field test", d: "Test with the airport before any operational use.", s: "Planned" },
];

export default function AviationCaseStudy() {
  return (
    <>
      <Section id="org" eyebrow="The organization" title="A student team working on airport operations" width="max-w-5xl">
        <div className="prose-editorial">
          <p>
            I founded and serve as President of AviationAI, a Penn State student organization affiliated with State College Regional
            Airport. We develop AI- and IoT-driven concepts for airport operations and security, and structure the club as a set of small
            research-oriented engineering teams.
          </p>
          <p>
            The project PDF lays out four month-long tracks: tray handling, passenger density, luggage tracking and field testing. These
            are a plan. No system has been deployed at the airport.
          </p>
        </div>
      </Section>
      <Section id="flow" eyebrow="From data to a decision" title="How a checkpoint problem could move through the pipeline" edge width="max-w-5xl">
        <ol className="grid gap-3 sm:grid-cols-4" aria-label="Proposed pipeline">
          {FLOW.map((f, i) => (
            <li key={f.t} className="relative border-t-2 border-dashed border-foreground/40 pt-3">
              <p className="flex items-center justify-between">
                <span className="font-serif text-xl text-saffron">{i + 1}. {f.t}</span>
                <span className="chip tone-neutral">{f.s}</span>
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.d}</p>
            </li>
          ))}
        </ol>
        <p className="mt-6 max-w-3xl text-sm text-muted-foreground">
          The recruiting PDF also quotes context figures (around 450 passengers per checkpoint per hour, roughly 20 idle minutes per lane
          per hour, an 18% throughput target). They describe the problem and the goal; they are not measured AviationAI results.
        </p>
      </Section>
    </>
  );
}
