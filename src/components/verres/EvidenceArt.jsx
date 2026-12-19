import { VERRES_FINDINGS } from "@/data/verres";
export default function EvidenceArt() {
  const sample = VERRES_FINDINGS[2];
  return (
    <div className="evidenceArt" aria-hidden="true">
      <div className="paper claim">
        <small>Manuscript &nbsp; / &nbsp; {sample.marker}</small>
        <p>
          BERT demonstrated that pre-trained Transformers achieve{" "}
          <mark>human-level language understanding.</mark>
        </p>
      </div>
      <div className="paper source">
        <small>Source &nbsp; / &nbsp; Devlin et al.</small>
        <p>
          “It obtains <mark>new state-of-the-art results</mark> on eleven
          natural language processing tasks…”
        </p>
      </div>
      <span>Partially supported</span>
    </div>
  );
}
