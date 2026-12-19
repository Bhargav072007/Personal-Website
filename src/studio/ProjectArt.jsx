import { VERRES_FINDINGS, VERRES_SAMPLE } from "@/data/verres";
export default function ProjectArt({ id }) {
  if (id === "verres") {
    const item = VERRES_FINDINGS[0];
    return (
      <div className="objectView proofStack">
        <article className="paper">
          <header>
            <img src="/assets/projects/verres.svg" alt="VerRes" />
            <span>Sample report</span>
          </header>
          <strong>{VERRES_SAMPLE.title}</strong>
          <p>
            <mark>{item.claim}</mark>
          </p>
          <blockquote>{item.reference}</blockquote>
        </article>
        <aside className="reviewSlip">
          <img src="/assets/projects/verres.svg" alt="" />
          <span>Supported {item.marker}</span>
          <p>“{item.quote}”</p>
        </aside>
      </div>
    );
  }
  const record = {
    setmind: ["projects/setmind.png", "SETMIND"],
    crishirt: ["projects/crishirt.png", "CriShirt"],
    lotus: [
      "projects/arogi-silk.png",
      "The Arogí Foundation emblem woven in saffron silk and gold",
    ],
  }[id];
  return (
    <figure className={"objectView projectPhoto " + id}>
      <img src={"/assets/" + record[0]} alt={record[1]} />
    </figure>
  );
}
