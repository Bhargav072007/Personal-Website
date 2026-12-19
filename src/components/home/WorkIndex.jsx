import BenchmarkArt from "@/studio/BenchmarkArt";
import EvidenceArt from "@/components/verres/EvidenceArt";
import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { DISPLAY_SLUGS } from "../ProjectsSection";

/**
 * A quiet index of the seven projects. Hovering or focusing a row crossfades
 * the preview to that project's real image. Every row is a plain link.
 */
export default function WorkIndex() {
  const list = DISPLAY_SLUGS.map((s) => PROJECTS.find((p) => p.slug === s));
  const [active, setActive] = useState(0);

  return (
    <section id="work" aria-labelledby="work-title" className="py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <header className="mb-12 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow mb-3">Selected work</p>
            <h2 id="work-title" className="font-serif text-4xl tracking-tight lg:text-5xl">Inside the <span className="italic text-saffron">projects</span></h2>
          </div>
          <Link to="/creations" className="text-sm font-semibold underline underline-offset-4">All creations, videos and press</Link>
        </header>
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <ol className="border-t hairline">
            {list.map((p, i) => (
              <li key={p.slug} className="border-b hairline">
                <Link
                  to={`/creations/${p.slug}`}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className="group grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-3 py-5"
                >
                  <span className={`font-serif text-lg tabular-nums transition-colors ${i === active ? "text-saffron" : "text-muted-foreground"}`}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="min-w-0">
                    <span className="block font-serif text-2xl leading-tight transition-transform duration-300 group-hover:translate-x-1 sm:text-3xl">{p.title}</span>
                    <span className="mt-1 block text-sm text-muted-foreground">{p.kicker || p.description.split(/[.—]/)[0]}</span>
                  </span>
                  <span className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span className="hidden sm:inline">{p.year}</span>
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </li>
            ))}
          </ol>
          <div className="hidden lg:block" aria-hidden="true">
            <div className="sticky top-28">
              <div className="relative aspect-[4/3] overflow-hidden rounded-md bg-[hsl(var(--muted))]">
                {list.map((p, i) => ["verres","quantum-assisted-assurance"].includes(p.slug)? <div key={p.slug} className={"absolute inset-0 transition-opacity duration-500 "+(active===i?"opacity-100":"opacity-0")}>{p.slug==="verres"?<EvidenceArt/>:<BenchmarkArt/>}</div>:(
                  <img
                    key={p.slug}
                    src={p.image}
                    alt=""
                    loading="lazy"
                    className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-out ${i === active ? "scale-100 opacity-100" : "scale-[1.04] opacity-0"}`}
                  />
                ))}
              </div>
              <p className="mt-2 text-xs text-muted-foreground">
                {list[active].title}{list[active].award ? ` · ${list[active].award}` : ""}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
