import { VERRES_FINDINGS, VERRES_SAMPLE } from "@/data/verres";
export default function ProjectArt({ id }) {
  if (id === "verres") {
    const item = VERRES_FINDINGS[0];
    return (
      <div className="objectView proofStack">
        <article className="paper">
          <header>
            <img src="/assets/projects/verres.png" alt="VerRes" />
            <span>Sample report</span>
          </header>
          <strong>{VERRES_SAMPLE.title}</strong>
          <p>
            <mark>{item.claim}</mark>
          </p>
          <blockquote>{item.reference}</blockquote>
        </article>
        <a
          href={VERRES_SAMPLE.reportUrl}
          className="reviewSlip"
          target="_blank"
          rel="noreferrer"
        >
          <img src="/assets/projects/verres-mark.png" alt="" />
          <span>Supported {item.marker} ↗</span>
          <p>“{item.quote}”</p>
        </a>
      </div>
    );
  }
  const record = {
    setmind: ["projects/setmind.png", "SETMIND"],
    crishirt: ["projects/crishirt.png", "CriShirt"],
    honors: [
      "base44/db78ec032_image.png",
      "Bhargav meeting President Droupadi Murmu",
    ],
  }[id];
  return (
    <figure className={"objectView projectPhoto " + id}>
      <img src={"/assets/" + record[0]} alt={record[1]} />
    </figure>
  );
}
