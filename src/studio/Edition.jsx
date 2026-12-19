import { useMemo } from "react";
import { MoveHorizontal, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Stage } from "./Stage";
import { PERSON } from "@/data/site";

const posters = {
  armillary: "/assets/stills/armillary.png",
  aviationai: "/assets/stills/aviationai.png",
  benchmark: "/assets/stills/benchmark.png",
  crishirt: "/assets/stills/crishirt.png",
  flood: "/assets/stills/flood.png",
  knot: "/assets/stills/knot.png",
  lotus: "/assets/stills/lotus.png",
  medal: "/assets/stills/medal.png",
  research: "/assets/stills/research.png",
  setmind: "/assets/stills/setmind.png",
  verres: "/assets/stills/verres.png",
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
  return (
    <div className="objectView" key={id}>
      <Stage project={project} />
      <span className="dragCue">
        <MoveHorizontal size={17} /> Drag to rotate
      </span>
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
