import { useMemo } from "react";
import ProjectArt from "./ProjectArt";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Stage } from "./Stage";
import { PERSON } from "@/data/site";

const posters = {
  waves: "/assets/stills/setmind.png",
  lotus: "/assets/stills/lotus.png",
  armillary: "/assets/stills/armillary.png",
  aviationai: "/assets/stills/aviationai.png",
  benchmark: "/assets/stills/benchmark.png",
  flood: "/assets/stills/flood.png",
  letter: "/assets/stills/letter.png",
  honors: "/assets/stills/honors.png",
  research: "/assets/stills/research.png",
};
const aliases = {
  "quantum-assisted-assurance": "research",
  "rare-event-ranking": "benchmark",
  "photonic-flood-prediction": "flood",
  "arogi-foundation": "lotus",
  "arogi-mun-26": "armillary",
};
export function ObjectView({ name, title = "" }) {
  const id = aliases[name] || name;
  const project = useMemo(
    () => ({
      id,
      title: title || name,
      gallery: [posters[id]],
    }),
    [name, id, title],
  );
  if (["verres", "setmind", "crishirt"].includes(id))
    return <ProjectArt key={id} id={id} />;
  return (
    <div className={"objectView art-" + id} key={id}>
      <Stage project={project} />
      {id === "benchmark" && (
        <div className="plotKey">
          <span>13 near misses</span>
          <span>5 losses of separation</span>
        </div>
      )}
    </div>
  );
}
export function Cover({ name, label, title, children }) {
  return (
    <header className="folio spread">
      <div>
        <p className="eyebrow">{label}</p>
        <h1>{title}</h1>
        {children}
      </div>
      <ObjectView name={name} />
    </header>
  );
}
export function Jump({ to, children }) {
  return (
    <Link className="jump" to={to}>
      {children}
      <ArrowUpRight />
    </Link>
  );
}
export function ContactLinks() {
  return (
    <div className="direct">
      <a className="jump" href={"mailto:" + PERSON.email}>
        {PERSON.email}
        <ArrowUpRight />
      </a>
      <div>
        <a href={PERSON.linkedin}>LinkedIn ↗</a>
        <a href={PERSON.github}>GitHub ↗</a>
        <a href={PERSON.resume} target="_blank" rel="noopener">
          Résumé ↗
        </a>
        <a href={PERSON.resume} download="Bhargav-Malluvajhula-Resume.pdf">
          Download PDF ↓
        </a>
      </div>
    </div>
  );
}
