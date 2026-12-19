import { ObjectView } from "@/studio/Edition";
import { Suspense, lazy, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import PageShell from "../components/shell/PageShell";
import { getStudy } from "@/data/studies";
import { setPageMeta } from "@/lib/meta";

const BODIES = {
  "rare-event-ranking": lazy(
    () => import("../components/research/studies/RareEventStudy"),
  ),
  "photonic-flood-prediction": lazy(
    () => import("../components/research/studies/FloodStudy"),
  ),
  "quantum-assisted-assurance": lazy(
    () => import("../components/research/studies/QaaConcept"),
  ),
};

export default function ResearchStudy() {
  const { slug } = useParams();
  const study = getStudy(slug);
  useEffect(() => {
    if (study)
      setPageMeta(
        `${study.short} · Research · Bhargav Malluvajhula`,
        study.summary,
      );
  }, [study]);
  const Body = BODIES[slug];

  if (!study || !Body) {
    return (
      <PageShell>
        <div className="mx-auto max-w-3xl px-6 py-32 text-center">
          <h1 className="font-serif text-4xl">Study not found</h1>
          <Link to="/research" className="btn btn-solid mt-8">
            All research
          </Link>
        </div>
      </PageShell>
    );
  }

  return (
    <PageShell>
      <article>
        <header className="folio caseHead studyHead">
          <Link
            to="/research"
            className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft aria-hidden="true" className="h-4 w-4" /> All research
          </Link>
          <div className="mt-8 grid items-center gap-8 lg:grid-cols-2">
            <div className="min-w-0">
              <p className="eyebrow">{study.status}</p>
              <h1 className="mt-3 font-serif text-4xl leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl break-anywhere">
                {study.title}
              </h1>
              <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">
                <strong className="text-foreground">Question.</strong>{" "}
                {study.question}
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                {study.contributors}
              </p>
            </div>
            <ObjectView name={slug} title={study.title} />
          </div>
        </header>
        <Suspense
          fallback={
            <p className="mx-auto max-w-5xl px-6 py-16 text-muted-foreground">
              Loading study…
            </p>
          }
        >
          <Body />
        </Suspense>
      </article>
    </PageShell>
  );
}
