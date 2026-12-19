import { useState } from "react";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { ObjectView, Jump } from "@/studio/Edition";

export const DISPLAY_SLUGS = PROJECTS.map((p) => p.slug);
export default function ProjectsSection({ heading = true }) {
  const [index, choose] = useState(0);
  const project = PROJECTS[index];
  const Heading = heading ? "h2" : "h1";
  function cycle(delta) {
    choose((index + PROJECTS.length + delta) % PROJECTS.length);
  }
  return (
    <section id="projects" className="folio collection">
      <header>
        <Heading>
          Selected <em>work</em>
        </Heading>
      </header>
      <div className="showcase">
        <ObjectView name={project.slug} title={project.title} />
        <div className="notes">
          <div key={project.slug} aria-live="polite">
            <p className="eyebrow">{project.tag.split("|")[0]}</p>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
          </div>
          <div className="cycle">
            <Jump to={"/creations/" + project.slug}>View case study</Jump>
            <button aria-label="Previous project" onClick={() => cycle(-1)}>
              <ArrowLeft />
            </button>
            <button aria-label="Next project" onClick={() => cycle(1)}>
              <ArrowRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
