import { Link } from "react-router-dom";
import Section from "./shell/Section";
import { BIRTHDAYS_CELEBRATED } from "@/data/site";

const THREADS = [
  {
    theme: "AI for decision support",
    example: "GuideBot gives children supported by Arogí personalized career guidance, and became a 150+ student study of AI-driven counseling. VerRes supports a different decision: whether a paper's citations are ready for submission.",
    to: "/creations/verres",
    cta: "VerRes",
  },
  {
    theme: "Quantum systems and assurance",
    example: "My research tests whether hybrid quantum components help find rare failures. The honest answer on our benchmark was no, and the controls that showed it are the contribution.",
    to: "/research/rare-event-ranking",
    cta: "The controlled study",
  },
  {
    theme: "Operational intelligence",
    example: "AviationAI is planning tools for airport security lanes: tray density, passenger density and luggage tracking, starting from data and ending in a decision a person can act on.",
    to: "/creations/aviationai",
    cta: "AviationAI",
  },
  {
    theme: "Community-driven technology",
    example: "Arogí's programs pair people with tools: volunteers run celebrations and workshops, and software like GuideBot extends what a small team can offer.",
    to: "/creations/arogi-foundation",
    cta: "The Arogí Foundation",
  },
  {
    theme: "Scale",
    example: `From the first celebration to ${BIRTHDAYS_CELEBRATED} birthdays, and from one Model UN to a recurring conference: I care about building things that keep working after the launch.`,
    to: "/creations/arogi-mun-26",
    cta: "Arogí MUN",
  },
];

export default function AboutStory() {
  return (
    <Section id="threads" eyebrow="How the work connects" title="Five threads, with the work behind each" edge width="max-w-5xl"
      intro="The projects look different from the outside. Underneath, they come from the same habit: find where a decision is being made with too little evidence, and build something that helps.">
      <ol className="space-y-8">
        {THREADS.map((t, i) => (
          <li key={t.theme} className="grid gap-3 border-t hairline pt-5 md:grid-cols-[3rem_14rem_1fr]">
            <span className="font-serif text-3xl text-saffron" aria-hidden="true">{i + 1}</span>
            <h3 className="font-serif text-2xl leading-tight">{t.theme}</h3>
            <div>
              <p className="text-[15px] leading-relaxed text-foreground/85">{t.example}</p>
              <Link to={t.to} className="mt-2 inline-block text-sm font-semibold text-saffron underline underline-offset-4">{t.cta}</Link>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
