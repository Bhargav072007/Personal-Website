import { useState } from "react";
import { Quote } from "lucide-react";

const RECOMMENDATIONS = [
  {
    name: "Dr. Rishi S. Kapal, Ph.D",
    title:
      "5x Author | Educationist | Former CXO @ Sony, Qualcomm, Ericsson, Castrol",
    quote:
      "Bhargav is young of years and full of wisdom. At this age he is empathetic, compassionate and seeks purposeful outcome of his actions. As Bhargav develops his functional and behavioural competencies further, I wish him luck to be a very successful person.",
  },
  {
    name: "Sagnik Dutta",
    title:
      "CTO at Shiksha Gram | VP, Think Tank Scientific Community | Author of STARDUST",
    quote:
      "Working with Bhargav Malluvajhula has been an inspiring experience. As the Founder of The Arogí Foundation, his leadership is marked by strategic decision-making and a talent for turning innovative ideas into actionable solutions.",
  },
  {
    name: "Manggala Alif Prasetia",
    title:
      "Project Support Intern @ IATMI KSA | Passionate Learner & Energy Enthusiast",
    quote:
      "Bhargav is very exceptional at his performance in MUN. He is a person that understands and loves the world of diplomacy and international relations. During the time we debated he showed eagerness and determination to make the best out of each situation.",
  },
];

export default function RecommendationsSection() {
  const [active, select] = useState(0);
  const rec = RECOMMENDATIONS[active];
  return (
    <section id="recommendations" className="folio voices">
      <h2>
        Selected <em>recommendations</em>
      </h2>
      <div className="voicesGrid">
        <div>
          {RECOMMENDATIONS.map((r, i) => (
            <button
              key={r.name}
              aria-pressed={i === active}
              onClick={() => select(i)}
            >
              {r.name}
            </button>
          ))}
        </div>
        <figure key={active} aria-live="polite">
          <Quote aria-hidden="true" />
          <blockquote>{rec.quote}</blockquote>
          <figcaption>
            {rec.name}
            <br />
            {rec.title.replaceAll(" | ", ", ")}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
