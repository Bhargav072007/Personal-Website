import { useState } from "react";

import { ArrowUpRight, ArrowLeft, ArrowRight } from "lucide-react";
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
        {heading ? <Jump to="/creations">All creations</Jump> : null}
      </header>
      <div className="showcase">
        <ObjectView name={project.slug} title={project.title} />
        <div className="notes">
          <div key={project.slug} aria-live="polite">
            <p className="eyebrow">{project.tag.split("|")[0]}</p>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="caseLinks">
              <Jump to={"/creations/" + project.slug}>Open case study</Jump>
              {project.links.map((l) => (
                <a href={l.href} key={l.href} target="_blank" rel="noreferrer">
                  {l.label}
                  <ArrowUpRight size={15} />
                </a>
              ))}
            </div>
          </div>
          <div className="cycle">
            <select
              aria-label="Choose project"
              value={index}
              onChange={(e) => choose(Number(e.target.value))}
            >
              {PROJECTS.map((p, i) => (
                <option value={i} key={p.slug}>
                  {p.title}
                </option>
              ))}
            </select>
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
