import { strokes } from "@/studio/monogram";
export default function Signature() {
  return (
    <svg
      aria-hidden="true"
      className="signature"
      viewBox="0 0 116 62"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path pathLength="1" strokeWidth="2.6" d={strokes[0]} />
      <path
        pathLength="1"
        strokeWidth="1.8"
        stroke="var(--fire)"
        d={strokes[1]}
      />
    </svg>
  );
}
