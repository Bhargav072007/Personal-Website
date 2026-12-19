import { useState } from "react";
import { Link } from "react-router-dom";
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
        {heading ? (
          <Jump to="/creations">All creations</Jump>
        ) : (
          <p>From the lab to the dance floor.</p>
        )}
      </header>
      <div className="showcase">
        <ObjectView name={project.slug} title={project.title} />
        <div className="notes">
          <div key={project.slug} aria-live="polite">
            <p className="eyebrow">{project.tag.split("|")[0]}</p>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <Jump to={"/creations/" + project.slug}>Open case study</Jump>
          </div>
          <div className="cycle">
            <button aria-label="Previous project" onClick={() => cycle(-1)}>
              <ArrowLeft />
            </button>
            <button aria-label="Next project" onClick={() => cycle(1)}>
              <ArrowRight />
            </button>
          </div>
        </div>
      </div>
      <div className="archive">
        {PROJECTS.map((p, i) => (
          <div key={p.slug} className={i === index ? "active" : ""}>
            <button
              aria-pressed={index === i}
              onClick={() => {
                choose(i);
                document.querySelector("#projects .showcase").scrollIntoView({
                  block: window.innerWidth <= 930 ? "start" : "center",
                  behavior: matchMedia("(prefers-reduced-motion:reduce)")
                    .matches
                    ? "instant"
                    : "smooth",
                });
              }}
            >
              <span>{p.title}</span>
              <small>{p.tag.split("|")[0]}</small>
            </button>
            <Link
              aria-label={"Read about " + p.title}
              to={"/creations/" + p.slug}
            >
              <ArrowUpRight />
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
