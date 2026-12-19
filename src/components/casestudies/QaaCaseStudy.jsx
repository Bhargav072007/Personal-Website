import { Link } from "react-router-dom";
import Section from "../shell/Section";
import ExternalLink from "../shell/ExternalLink";
import { QAA, RESULTS } from "@/data/research";

export default function QaaCaseStudy() {
  return (
    <>
      <Section id="story" eyebrow="From concept to study" title="A broad aviation question, narrowed until it could be tested" width="max-w-5xl">
        <div className="prose-editorial">
          <p>{QAA.summary}</p>
          <p>
            Autonomous aircraft increasingly behave like distributed systems, and their failures tend to come from chains of decisions
            rather than one bad action. Classical simulation spends most of its effort on ordinary cases. The poster and research pitch
            proposed quantum-assisted search as a way to steer testing toward the rare, dangerous ones, with Penn State's ICDS computing
            infrastructure supporting the simulations.
          </p>
          <p>{QAA.narrowing}</p>
          <p>
            On the controlled benchmark, the supervised ranker found {RESULTS.supervised.rows[0].mean} of 18
            failures in-sample, but the quantum-free version found {RESULTS.supervised.rows[1].mean}, and non-quantum controls reproduced
            the circuit's ordering lift. I now treat that methodology, explicit budgets and mechanism controls, as the main contribution.
          </p>
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/research/rare-event-ranking" className="btn btn-solid">Read the controlled study</Link>
          <Link to="/research/quantum-assisted-assurance" className="btn btn-line">Concept page</Link>
          <ExternalLink href="/assets/base44/c3b410bc5_QAA-research-poster-48x36-print.pdf" pdf>Poster (48 × 36 in)</ExternalLink>
        </div>
      </Section>
      <Section id="status" eyebrow="Status" title="What the study tested" edge width="max-w-5xl">
        <div className="grid gap-8 sm:grid-cols-2">
          <div className="border-t-2 border-[hsl(var(--gold))] pt-4">
            <h3 className="font-semibold">Completed</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Controlled 256-state benchmark, QAOA search, teacher–refiner–student ranker, mechanism, held-out and cold-start controls. Code and per-seed outputs are public.</p>
          </div>
          <div className="border-t-2 border-dashed border-foreground/40 pt-4">
            <h3 className="font-semibold">Future work</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Verification of real autonomous-aircraft software, quantum hardware runs, larger and stochastic encounter models, and certification use. The website linked from this project describes the broader concept.</p>
          </div>
        </div>
      </Section>
    </>
  );
}
