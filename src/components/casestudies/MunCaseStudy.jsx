import Section from "../shell/Section";
import { AROGI } from "@/data/site";

export default function MunCaseStudy() {
  const m = AROGI.mun25;
  return (
    <>
      <Section id="2025" eyebrow="Arogí MUN'25 · results from 2025" title="How the first conference came together" width="max-w-5xl">
        <div className="prose-editorial">
          <p>
            Arogí MUN'25 took place at {m.venue}. Finding a venue alone took more than 100 calls, and reaching schools took another 100-plus
            conversations. On the day, a sleep-deprived volunteer team ran awards, placards, chits, rooms and last-minute extensions while
            delegates debated questions such as secularism with real urgency.
          </p>
        </div>
        <dl className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-4">
          {[["Delegates", m.delegates], ["Schools", m.schools], ["Volunteers", m.volunteers], ["Raised", m.raised]].map(([k, v]) => (
            <div key={k} className="border-t-2 border-[hsl(var(--gold))] pt-3">
              <dt className="text-sm text-muted-foreground">{k} (2025)</dt>
              <dd className="mt-1 font-serif text-4xl">{v}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-sm text-muted-foreground">We also secured partnerships and assembled the conference's Executive Board.</p>
      </Section>
      <Section id="2026" eyebrow="Arogí MUN'26" title="Carrying it forward" edge width="max-w-5xl">
        <div className="prose-editorial">
          <p>
            Arogí MUN'26 continues the same mission: youth voice, leadership and impact, in a Model UN that students can feel and own
            beyond a classroom simulation. Attendance and outcomes for 2026 will be reported separately; the figures above belong to the
            2025 event only.
          </p>
        </div>
      </Section>
    </>
  );
}
