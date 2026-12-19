import ProjectsSection from "../components/ProjectsSection";
import VideosSection from "../components/VideosSection";
import PublicationsSection from "../components/PublicationsSection";
import PageShell from "../components/shell/PageShell";
import { useEffect } from "react";
import { setPageMeta } from "@/lib/meta";

export default function Projects() {
  useEffect(
    () =>
      setPageMeta(
        "Creations · Bhargav Malluvajhula",
        "Seven projects with full case studies: VerRes, Quantum-Assisted Assurance, SETMIND, CriShirt, The Arogí Foundation, AviationAI and Arogí MUN.",
      ),
    [],
  );
  return (
    <PageShell className="!pt-0">
      <div className="pt-20">
        <ProjectsSection heading={false} />
        <VideosSection />
        <PublicationsSection />
      </div>
    </PageShell>
  );
}
