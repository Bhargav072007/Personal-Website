import { ObjectView } from "@/studio/Edition";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import PageShell from "../components/shell/PageShell";
import { study } from "@/data/studies";
import { setPageMeta } from "@/lib/meta";

import RareEventStudy from "../components/research/studies/RareEventStudy";

export default function ResearchStudy() {
  useEffect(
    () =>
      setPageMeta(
        `${study.short} · Research · Bhargav Malluvajhula`,
        study.summary,
      ),
    [],
  );

  return (
    <PageShell>
      <article>
        <header className="folio caseHead studyHead">
          <Link
            to="/research"
            className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft aria-hidden="true" className="h-4 w-4" /> Research
            overview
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
            <ObjectView name={study.slug} title={study.title} />
          </div>
        </header>
        <RareEventStudy />
      </article>
    </PageShell>
  );
}
