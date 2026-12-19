import Section from "../shell/Section";
import VideoEmbed from "../shell/VideoEmbed";
import ExternalLink from "../shell/ExternalLink";
import { AROGI, BIRTHDAYS_CELEBRATED, IMPACT_METRICS } from "@/data/site";
import { PUBLICATIONS } from "@/data/projects";

const PROGRAMS = [
  ["Birthday celebrations", `Birthday events for children in orphanages, run by volunteer teams. This is where the foundation began, and it has now celebrated ${BIRTHDAYS_CELEBRATED} birthdays.`],
  ["Career guidance", "GuideBot, an AI chatbot I built, gives children personalized career guidance. It grew into a 150+ student study of AI-driven counseling."],
  ["Skill-building", "Workshops in digital literacy, coding and life skills, run with partner organizations."],
  ["Volunteer network", "60+ volunteers across 4+ locations, coordinated by the foundation's team, plus partnerships with schools and NGOs."],
];

export default function ArogiCaseStudy() {
  return (
    <>
      <Section id="why" eyebrow="Why it exists" title="A birthday is a small thing until no one remembers it" width="max-w-5xl">
        <div className="prose-editorial">
          <p>
            I founded The Arogí Foundation, based in Bengaluru, in {AROGI.founded} to support children growing up in orphanages. Birthday celebrations were
            the starting point: a concrete, personal way to tell a child they matter. To date, the foundation has celebrated{" "}
            <strong>{BIRTHDAYS_CELEBRATED} birthdays</strong>.
          </p>
          <p>
            From there the work grew into capacity building and career guidance, with partners including InspireIndia, PawsHope and
            GirlUp. The foundation is affiliated with the United Nations SDG initiatives and is an official member of Football for the Goals.
          </p>
        </div>
      </Section>

      <Section id="celebration" eyebrow="How the programs connect" title="From one birthday to a wider set of programs" edge width="max-w-5xl">
        <ol className="grid gap-6 sm:grid-cols-2">
          {PROGRAMS.map(([t, d], i) => (
            <li key={t} className="border-t hairline pt-4">
              <p className="font-serif text-2xl text-saffron" aria-hidden="true">{String(i + 1).padStart(2, "0")}</p>
              <p className="mt-1 font-semibold">{t}</p>
              <p className="mt-1 text-[15px] leading-relaxed text-muted-foreground">{d}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="numbers" eyebrow="By the numbers" title="Each figure in its own unit" width="max-w-5xl"
        intro="Birthdays, events, people and money are different things, so they are reported separately.">
        <dl className="grid grid-cols-2 gap-6 sm:grid-cols-3">
          {IMPACT_METRICS.map((m) => (
            <div key={m.id} className="border-t-2 border-[hsl(var(--gold))] pt-3">
              <dt className="text-sm text-muted-foreground">{m.label}</dt>
              <dd className="mt-1 font-serif text-4xl">{m.prefix}{m.raw.toLocaleString("en-US")}{m.suffix}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 text-sm text-muted-foreground">Also: 150+ projects and initiatives across education, capacity building and community support.</p>
      </Section>

      <Section id="recognition" eyebrow="Recognition and press" title="Rashtrapati Bhavan, and the story in print" edge width="max-w-5xl">
        <div className="grid gap-10 lg:grid-cols-2">
          <figure>
            <img src="/assets/base44/db78ec032_image.png" alt="Bhargav meeting the Hon'ble President of India, Smt. Droupadi Murmu" className="w-full rounded-md object-cover" loading="lazy" width="1200" height="800" />
            <figcaption className="mt-2 text-sm text-muted-foreground">Meeting the Hon'ble President of India, Smt. Droupadi Murmu, January 2024.</figcaption>
          </figure>
          <div>
            <ul className="space-y-5">
              {PUBLICATIONS.map((p) => (
                <li key={p.link} className="border-t hairline pt-4">
                  <p className="eyebrow">{p.source}</p>
                  <a href={p.link} target="_blank" rel="noopener noreferrer" className="mt-1 block font-serif text-xl leading-snug underline-offset-4 hover:underline">
                    {p.title}<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                  <p className="mt-1 text-sm text-muted-foreground">{p.description}</p>
                </li>
              ))}
            </ul>
            <div className="mt-8"><ExternalLink href={AROGI.url} variant="solid">arogifoundation.com</ExternalLink></div>
          </div>
        </div>
      </Section>

      <Section id="film" eyebrow="Documentary" title="The foundation on film" width="max-w-4xl">
        <VideoEmbed id="pCtQrJdey8w" title="The Arogí Foundation" />
      </Section>
    </>
  );
}
