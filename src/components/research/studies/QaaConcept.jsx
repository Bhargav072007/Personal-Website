import { Link } from "react-router-dom";
import Section from "../../shell/Section";
import ExternalLink from "../../shell/ExternalLink";
import { QAA } from "@/data/research";

export default function QaaConcept() {
  return (
    <>
      <Section id="proposal-overview" eyebrow={QAA.status} title="Where the research started" width="max-w-5xl">
        <div className="prose-editorial">
          <p>{QAA.summary}</p>
          <p>
            The proposal argued that autonomous aircraft fail through chains of decisions rather than single actions, that classical
            simulation struggles to reach rare dangerous cases, and that verification is becoming the bottleneck for certification. It
            set out research questions, a simple system architecture and how Penn State's ICDS computing infrastructure could support the
            work.
          </p>
          <p>{QAA.narrowing}</p>
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/research/rare-event-ranking" className="btn btn-solid">Read the controlled study</Link>
          <Link to="/creations/quantum-assisted-assurance" className="btn btn-line">Poster, pitch and gallery</Link>
          <ExternalLink href="/assets/base44/dfc544faf_QAA-ProjectPitch.pdf" pdf>Research abstract</ExternalLink>
        </div>
      </Section>
      <Section id="separate" eyebrow="Proposed vs. done" title="Keeping the two apart" edge width="max-w-5xl">
        <div className="grid gap-8 sm:grid-cols-2">
          <div className="border-t-2 border-[hsl(var(--gold))] pt-4">
            <h3 className="font-semibold">Completed</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">A controlled, fully reproducible evaluation on a 256-state benchmark with mechanism and budget controls (accepted at IEEE ICTAI 2026).</p>
          </div>
          <div className="border-t-2 border-dashed border-foreground/40 pt-4">
            <h3 className="font-semibold">Still proposed</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Real quantum hardware, larger qubit counts, stochastic and closed-loop encounter models, and any use in an actual assurance process.</p>
          </div>
        </div>
      </Section>
    </>
  );
}
