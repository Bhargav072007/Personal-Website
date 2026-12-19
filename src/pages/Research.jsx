import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowDown, Plus } from "lucide-react";
import { Cover, ObjectView } from "@/studio/Edition";
import RareEventStudy from "../components/research/studies/RareEventStudy";
import FlightMap from "@/studio/FlightMap";
import PageShell from "../components/shell/PageShell";
import FloodStudy from "../components/research/studies/FloodStudy";
import QaaConcept from "../components/research/studies/QaaConcept";
import { study, photonics, proposal } from "@/data/studies";
import { setPageMeta } from "@/lib/meta";

function Notes({ id, topic, title, children }) {
  return (
    <details id={id} name="research-notes" className="researchNotes">
      <summary>
        <span>
          <span className="eyebrow">{topic.status}</span>
          <span className="noteTitle">{title}</span>
        </span>
        <Plus aria-hidden="true" />
      </summary>
      {children}
    </details>
  );
}

export default function Research() {
  const { hash, key } = useLocation();
  useEffect(
    () => setPageMeta("Research · Bhargav Malluvajhula", study.summary),
    [],
  );
  useEffect(() => {
    if (!["#study", "#photonics", "#proposal"].includes(hash)) return;
    const panel = document.getElementById(hash.slice(1));
    if (!panel) return;
    if (panel instanceof HTMLDetailsElement) panel.open = true;
    const frame = requestAnimationFrame(() =>
      panel.scrollIntoView({ block: "start", behavior: "instant" }),
    );
    return () => cancelAnimationFrame(frame);
  }, [hash, key]);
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
        <Link to="/research#study" className="btn btn-solid mt-8">
          Read the study <ArrowDown size={18} aria-hidden="true" />
        </Link>
        <p className="mt-4 text-sm text-muted-foreground">
          Replay encounters, change the circuit and compare the results.
        </p>
      </Cover>
      <article aria-labelledby="paper-title">
        <section id="study" className="folio spread border-t border-border">
          <div>
            <p className="eyebrow">{study.status}</p>
            <h2 id="paper-title" className="!text-3xl md:!text-5xl">
              {study.title}
            </h2>
            <p>{study.question}</p>
            <p className="mt-5 text-muted-foreground">{study.contributors}</p>
          </div>
          <ObjectView name={study.slug} title={study.title} />
        </section>
        <RareEventStudy>
          <section className="folio spread mapSpread">
            <div>
              <p className="eyebrow">Encounter explorer</p>
              <h2>
                Five losses of <em>separation</em>
              </h2>
              <p>
                Choose a flight path to inspect the closest approach. Replay it
                below and change its starting conditions.
              </p>
            </div>
            <FlightMap />
          </section>
        </RareEventStudy>
      </article>
      <section aria-label="Research background" className="folio !pt-0">
        <Notes
          id="proposal"
          title="The original aviation proposal"
          topic={proposal}
        >
          <QaaConcept />
        </Notes>
        <Notes
          id="photonics"
          title="Photonic flood prediction"
          topic={photonics}
        >
          <div className="mx-auto max-w-3xl">
            <ObjectView name={photonics.slug} title={photonics.title} />
          </div>
          <FloodStudy />
        </Notes>
        <p className="mt-10 text-muted-foreground">
          <Link
            to="/creations/verres"
            className="text-saffron underline underline-offset-4"
          >
            VerRes
          </Link>{" "}
          checks whether cited sources support the sentences that cite them.
        </p>
      </section>
    </PageShell>
  );
}
