import BenchmarkArt from "@/studio/BenchmarkArt";
import EvidenceArt from "@/components/verres/EvidenceArt";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/data/projects";

// Display order: VerRes leads, then the published order
// (QAA, SETMIND, CriShirt, Arogí, AviationAI, Arogí MUN'26).
export const DISPLAY_SLUGS = [
  "verres",
  "quantum-assisted-assurance",
  "setmind",
  "crishirt",
  "arogi-foundation",
  "aviationai",
  "arogi-mun-26",
];

function Card({ project, large = false }) {
  return (
    <Link
      to={`/creations/${project.slug}`}
      state={{ from: "/creations" }}
      className={`group flex min-w-0 flex-col overflow-hidden rounded-md border hairline bg-[hsl(var(--card))] transition-colors hover:border-[hsl(var(--saffron)/0.6)] ${large ? "lg:col-span-2 lg:flex-row" : ""}`}
    >
      <div className={`relative overflow-hidden bg-[hsl(var(--muted))] ${large ? "aspect-video lg:aspect-auto lg:w-3/5" : "aspect-[16/10]"}`}>
        {project.slug==="verres"?<EvidenceArt/>:project.slug==="quantum-assisted-assurance"?<BenchmarkArt/>:<img
          src={project.image}
          alt=""
          loading="lazy"
          width="640"
          height="400"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />}
        {project.isWinner && (
          <span className="absolute left-3 top-3 rounded-sm bg-[hsl(var(--gold))] px-2 py-1 text-[11px] font-bold uppercase tracking-wider text-black">
            Winner
          </span>
        )}
      </div>
      <div className={`flex flex-1 flex-col p-5 ${large ? "lg:p-8" : ""}`}>
        <p className="eyebrow">{project.tag.split("|").map((s) => s.trim()).join(" · ")}</p>
        <h3 className={`mt-2 font-serif leading-tight ${large ? "text-3xl lg:text-4xl" : "text-2xl"}`}>{project.title}</h3>
        {project.kicker && <p className="mt-2 font-serif italic text-saffron">{project.kicker}</p>}
        <p className={`mt-3 flex-1 text-sm leading-relaxed text-muted-foreground ${large ? "" : "line-clamp-3"}`}>{project.description}</p>
        {project.award && <p className="mt-3 text-xs font-semibold text-gold">{project.award}</p>}
        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold">
          Read the case study <ArrowUpRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}

export default function ProjectsSection({ limit = 0, heading = true }) {
  const list = DISPLAY_SLUGS.map((s) => PROJECTS.find((p) => p.slug === s)).filter(Boolean);
  const shown = limit ? list.slice(0, limit) : list;
  return (
    <section id="projects" aria-labelledby={heading ? "projects-title" : undefined} aria-label={heading ? undefined : "Projects"} className="py-12 lg:py-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        {heading && (
          <header className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow mb-3">Portfolio</p>
              <h2 id="projects-title" className="font-serif text-4xl tracking-tight lg:text-5xl">
                Featured ventures &amp; <span className="italic text-saffron">projects</span>
              </h2>
              <p className="mt-3 text-sm text-muted-foreground">Every project has its own page and shareable link.</p>
            </div>
            <Link to="/research" className="inline-flex items-center gap-2 text-sm font-semibold underline underline-offset-4">
              Research studies <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </header>
        )}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((p, i) => (
            <Card key={p.slug} project={p} large={i === 0} />
          ))}
        </div>
      </div>
    </section>
  );
}
