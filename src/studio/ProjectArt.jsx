import { VERRES_FINDINGS, VERRES_SAMPLE } from "@/data/verres";
export default function ProjectArt({ id }) {
  if (id === "verres") {
    const item = VERRES_FINDINGS[0];
    return (
      <div className="objectView proofStack">
        <svg aria-hidden="true" viewBox="0 0 600 488" className="elevation">
          <path d="M20 26H470 M20 462H585 M39 9V478 M447 8V483 M570 229V477 M8 253H592" />
          <path d="M32 33l14 -14 M32 469l14 -14 M440 33l14 -14 M440 469l14 -14 M563 260l14 -14 M563 469l14 -14" />
          {Array.from({ length: 35 }, (_, i) => (
            <path key={i} d={`M39 ${39 + i * 12}h${i % 5 ? -4 : -10}`} />
          ))}
        </svg>
        <article className="paper">
          <header>
            <img src="/assets/projects/verres-name.svg" alt="VerRes" />
            <span>Sample report</span>
          </header>
          <strong>{VERRES_SAMPLE.title}</strong>
          <p>
            <mark>{item.claim}</mark>
          </p>
          <blockquote>{item.reference}</blockquote>
        </article>
        <aside className="reviewSlip">
          <svg className="evidenceLink" viewBox="0 0 100 40" aria-hidden="true">
            <path d="M0 1H90L99 10V40" />
          </svg>
          <span>Supported {item.marker}</span>
          <p>“{item.quote}”</p>
        </aside>
      </div>
    );
  }
  const record = {
    setmind: ["projects/setmind.png", "SETMIND"],
    crishirt: ["projects/crishirt.png", "CriShirt"],
  }[id];
  return (
    <figure className={"objectView projectPhoto " + id}>
      <img src={"/assets/" + record[0]} alt={record[1]} />
    </figure>
  );
}
