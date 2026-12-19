import ProjectsSection from "../components/ProjectsSection";
import VideosSection from "../components/VideosSection";
import PublicationsSection from "../components/PublicationsSection";
import PageShell from "../components/shell/PageShell";
import { useEffect } from "react";
import { setPageMeta } from "@/lib/meta";

export default function Projects() {
  useEffect(() => setPageMeta('Creations · Bhargav Malluvajhula', 'Seven projects with full case studies: VerRes, Quantum-Assisted Assurance, SETMIND, CriShirt, The Arogí Foundation, AviationAI and Arogí MUN.'), []);
  return (
    <PageShell className="!pt-0">
      <div className="pt-20">
        <header className="mx-auto max-w-6xl px-5 pt-10 sm:px-6 lg:px-8 lg:pt-14">
          <p className="eyebrow">Creations</p>
          <h1 className="mt-3 max-w-4xl font-serif text-5xl leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            Things I&apos;ve built, and <span className="italic text-saffron">who they&apos;re for</span>
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">
            I’ve built tools for researchers, DJs and designers, and led student teams in aviation and community work. Here’s how those projects came together.
          </p>
        </header>
        <ProjectsSection heading={false} />
        <VideosSection />
        <PublicationsSection />
      </div>
    </PageShell>
  );
}
