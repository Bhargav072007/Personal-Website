import { Cover } from "@/studio/Edition";
import FlightMap from "@/studio/FlightMap";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import PageShell from "../components/shell/PageShell";
import Section from "../components/shell/Section";
import { STUDIES } from "@/data/studies";
import { RESULTS } from "@/data/research";
import { setPageMeta } from "@/lib/meta";

export default function Research() {
  useEffect(
    () =>
      setPageMeta(
        "Research · Bhargav Malluvajhula",
        "Research on rare-failure discovery, quantum attribution controls and photonic flood prediction.",
      ),
    [],
  );
  const [lead, ...rest] = STUDIES;
  return (
    <PageShell>
      <Cover
        name="research"
        label="Research"
        title={
          <>
            When aircraft come <em>too close</em>
          </>
        }
      >
        <p>
          Of 256 simulated aircraft encounters, 18 failed the separation checks.
          I tested whether a quantum circuit could help find them sooner.
        </p>
        <nav
          aria-label="Studies on this page"
          className="mt-8 flex flex-wrap gap-3"
        >
          {STUDIES.map((s) => (
            <Link
              key={s.slug}
              to={`/research/${s.slug}`}
              className="btn btn-line"
            >
              {
                {
                  "rare-event-ranking": "Failure ranking",
                  "photonic-flood-prediction": "Photonic flood prediction",
                  "quantum-assisted-assurance": "Aviation assurance",
                }[s.slug]
              }
            </Link>
          ))}
        </nav>
      </Cover>
      <section className="folio spread mapSpread">
        <div>
          <p className="eyebrow">Encounter explorer</p>
          <h2>
            Five losses of <em>separation</em>
          </h2>
          <p>
            Choose a flight path to inspect the closest approach. Open that
            state to replay the encounter and change its starting conditions.
          </p>
        </div>
        <FlightMap />
      </section>

      <Section
        id="lead"
        eyebrow={lead.status}
        title={lead.title}
        edge
        width="max-w-6xl"
      >
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="prose-editorial">
            <p>
              <strong>Question.</strong> {lead.question}
            </p>
            <p>{lead.summary}</p>
            <p className="text-sm text-muted-foreground">{lead.contributors}</p>
            <p>
              <Link
                to={`/research/${lead.slug}`}
                className="btn btn-solid !no-underline"
              >
                Read the study, with interactive exhibits{" "}
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </p>
          </div>
          <dl className="grid content-start gap-5">
            {[RESULTS.supervised, RESULTS.heldout, RESULTS.coldstart].map(
              (b) => (
                <div key={b.id} className="border-t hairline pt-4">
                  <dt className="text-sm font-semibold">{b.title}</dt>
                  <dd className="mt-1 text-sm text-muted-foreground">
                    {b.rows
                      .slice(0, 2)
                      .map((r) => `${r.label}: ${r.mean} ± ${r.sd}`)
                      .join(" · ")}
                    {b.paired
                      ? ` · circuit increment ${b.paired.mean > 0 ? "+" : "−"}${Math.abs(b.paired.mean)} ± ${b.paired.sd}`
                      : ""}
                  </dd>
                </div>
              ),
            )}
            <p className="text-xs text-muted-foreground">
              Separate protocols with separate budgets; see the study for
              definitions.
            </p>
          </dl>
        </div>
      </Section>

      <Section
        id="more"
        eyebrow="Other work"
        title="Related studies"
        width="max-w-6xl"
      >
        <div className="grid gap-6 md:grid-cols-2">
          {rest.map((s) => (
            <article key={s.slug} className="sheet flex flex-col p-6">
              <p className="eyebrow">{s.status}</p>
              <h3 className="mt-2 font-serif text-2xl leading-snug">
                {s.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                <strong className="text-foreground">Question.</strong>{" "}
                {s.question}
              </p>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                {s.summary}
              </p>
              <Link
                to={`/research/${s.slug}`}
                className="mt-5 inline-flex items-center gap-2 font-semibold text-saffron underline underline-offset-4"
              >
                Read more<span className="sr-only">: {s.title}</span>{" "}
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </article>
          ))}
        </div>
        <p className="mt-10 text-sm text-muted-foreground">
          Research tooling:{" "}
          <Link
            to="/creations/verres"
            className="text-saffron underline underline-offset-4"
          >
            VerRes
          </Link>{" "}
          checks whether cited sources support the sentences that cite them.
        </p>
      </Section>
    </PageShell>
  );
}
