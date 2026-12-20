import { ObjectView } from "@/studio/Edition";
import { Suspense, lazy, useEffect } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import PageShell from "../components/shell/PageShell";
import Gallery from "../components/shell/Gallery";
import ExternalLink from "../components/shell/ExternalLink";
import { PROJECTS, getProject } from "@/data/projects";
import { setPageMeta } from "@/lib/meta";

const CASE_STUDIES = {
  verres: lazy(() => import("../components/casestudies/VerresCaseStudy")),
  "quantum-assisted-assurance": lazy(
    () => import("../components/casestudies/QaaCaseStudy"),
  ),
  setmind: lazy(() => import("../components/casestudies/SetmindCaseStudy")),
  crishirt: lazy(() => import("../components/casestudies/CrishirtCaseStudy")),
  "arogi-foundation": lazy(
    () => import("../components/casestudies/ArogiCaseStudy"),
  ),
  aviationai: lazy(() => import("../components/casestudies/AviationCaseStudy")),
  "arogi-mun-26": lazy(() => import("../components/casestudies/MunCaseStudy")),
};

export default function ProjectDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const project = getProject(slug);
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  const prev = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(index + 1) % PROJECTS.length];

  useEffect(() => {
    if (project)
      setPageMeta(
        `${project.title} · Bhargav Malluvajhula`,
        project.description,
      );
  }, [project]);

  if (!project) {
    return (
      <PageShell>
        <div className="mx-auto max-w-3xl px-6 py-32 text-center">
          <h1 className="font-serif text-4xl">Project not found</h1>
          <p className="mt-4 text-muted-foreground">
            There is no project at this address.
          </p>
          <Link to="/creations" className="btn btn-solid mt-8">
            All creations
          </Link>
        </div>
      </PageShell>
    );
  }

  const CaseStudy = CASE_STUDIES[slug];
  const fromList = location.state && location.state.from;
  const goBack = (e) => {
    if (fromList) {
      e.preventDefault();
      navigate(-1);
    }
  };

  return (
    <PageShell>
      <article>
        <header className="folio caseHead">
          <Link
            to="/creations"
            onClick={goBack}
            className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft aria-hidden="true" className="h-4 w-4" />{" "}
            {fromList ? "Back" : "All creations"}
          </Link>
          <div className="mt-8 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div className="min-w-0">
              <p className="eyebrow">
                {project.tag.split("|")[0]} · {project.year}
              </p>
              <h1 className="mt-3 font-serif text-5xl leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl break-anywhere">
                {project.title}
              </h1>
              {project.kicker && (
                <p className="mt-5 font-serif text-2xl italic leading-snug text-saffron">
                  {project.kicker}
                </p>
              )}
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
                {project.description}
              </p>
              {project.award && (
                <p className="mt-5 inline-flex items-center gap-2 border-y border-[hsl(var(--gold))] py-1.5 text-sm font-semibold text-gold">
                  {project.award}
                </p>
              )}
              {project.team && (
                <p className="mt-4 text-sm text-muted-foreground">
                  <span className="font-semibold text-foreground">Team:</span>{" "}
                  {project.team}
                </p>
              )}
              {project.context && (
                <p className="mt-1 text-sm text-muted-foreground">
                  {project.context}
                </p>
              )}
              <div className="mt-7 flex flex-wrap gap-3">
                {project.links.map((l) => (
                  <ExternalLink
                    key={l.href}
                    href={l.href}
                    variant={l.primary ? "solid" : "line"}
                    pdf={l.pdf}
                    video={l.video}
                  >
                    {l.label}
                  </ExternalLink>
                ))}
                {project.researchLink && (
                  <Link to={project.researchLink} className="btn btn-line">
                    Read the research{" "}
                    <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </Link>
                )}
              </div>
            </div>
            <div className="min-w-0">
              <ObjectView
                name={slug}

                title={project.title}
              />
            </div>
          </div>
          {project.bullets && (
            <section
              aria-labelledby="highlights"
              className="mt-14 border-t hairline pt-8"
            >
              <h2 id="highlights" className="eyebrow mb-4">
                Key highlights
              </h2>
              <ul className="grid gap-x-10 gap-y-3 md:grid-cols-2">
                {project.bullets.map((b) => (
                  <li
                    key={b}
                    className="flex gap-3 text-[15px] leading-relaxed"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-px w-4 shrink-0 bg-[hsl(var(--thread))]"
                    />
                    {b}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </header>

        {project.gallery?.length > 0 && (
          <section className="max-w-5xl mx-auto px-6 pt-12" id="gallery">
            <h2 className="font-serif text-3xl mb-6">Project gallery</h2>
            <Gallery key={slug} images={project.gallery} title={project.title} />
          </section>
        )}
        {CaseStudy && (
          <Suspense
            fallback={
              <p className="mx-auto max-w-5xl px-6 py-16 text-muted-foreground">
                Loading case study…
              </p>
            }
          >
            <CaseStudy />
          </Suspense>
        )}

        <nav aria-label="More projects" className="zari-edge mt-8">
          <div className="mx-auto grid max-w-6xl gap-4 px-5 py-10 sm:grid-cols-2 sm:px-6 lg:px-8">
            <Link to={`/creations/${prev.slug}`} className="group sheet p-5">
              <span className="eyebrow">Previous</span>
              <span className="mt-1 flex items-center gap-2 font-serif text-2xl">
                <ArrowLeft aria-hidden="true" className="h-5 w-5" />{" "}
                {prev.title}
              </span>
            </Link>
            <Link
              to={`/creations/${next.slug}`}
              className="group sheet p-5 sm:text-right"
            >
              <span className="eyebrow">Next</span>
              <span className="mt-1 flex items-center gap-2 font-serif text-2xl sm:justify-end">
                {next.title}{" "}
                <ArrowRight aria-hidden="true" className="h-5 w-5" />
              </span>
            </Link>
          </div>
        </nav>
      </article>
    </PageShell>
  );
}
