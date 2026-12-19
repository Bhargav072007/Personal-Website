import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Section from "../shell/Section";
import EvidenceWalkthrough from "../verres/EvidenceWalkthrough";
import { RESULTS, PAPER } from "@/data/research";
import { BIRTHDAYS_CELEBRATED, AROGI } from "@/data/site";

const More = ({ to, children }) => (
  <Link to={to} className="inline-flex items-center gap-2 font-semibold text-saffron underline underline-offset-4">
    {children} <ArrowRight aria-hidden="true" className="h-4 w-4" />
  </Link>
);

export function ResearchPreview() {
  const rows = [
    ["Supervised ranking, in-sample", `${RESULTS.supervised.rows[0].mean} ± ${RESULTS.supervised.rows[0].sd}`, "failures of 18 in the top 50", `vs. ${RESULTS.supervised.rows[1].mean} ± ${RESULTS.supervised.rows[1].sd} with the circuit removed`],
    ["Label-disjoint test splits", `+${RESULTS.heldout.paired.mean} ± ${RESULTS.heldout.paired.sd}`, "discovery-AUC change from the circuit", `positive on ${RESULTS.heldout.paired.positive}`],
    ["Budget-matched cold start", `${RESULTS.coldstart.paired.mean} ± ${RESULTS.coldstart.paired.sd}`, "failures, circuit vs. no circuit", "the circuit made it worse"],
  ];
  return (
    <Section id="research" eyebrow={`Research · ${PAPER.status} at IEEE ICTAI 2026`} title={<>Does the quantum part <span className="italic text-saffron">actually help?</span></>} edge
      intro="I built a hybrid quantum–classical pipeline to rank rare failures in simulated aircraft encounters, then removed the circuit and repeated the experiment. Supervised learning found the failures. The controls showed no reliable extra benefit from the circuit.">
      <dl className="grid gap-8 md:grid-cols-3">
        {rows.map(([k, v, unit, note]) => (
          <div key={k} className="border-t-2 border-[hsl(var(--gold))] pt-4">
            <dt className="text-sm font-semibold">{k}</dt>
            <dd className="mt-2 font-serif text-4xl tabular-nums">{v}</dd>
            <dd className="mt-1 text-sm text-muted-foreground">{unit}</dd>
            <dd className="mt-1 text-sm text-muted-foreground">{note}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-4 text-xs text-muted-foreground">Three separate protocols, each with its own budget. Mean ± population SD over 10 seeds or splits.</p>
      <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
        <More to="/research/rare-event-ranking">Read the study and explore the benchmark</More>
        <More to="/research/photonic-flood-prediction">Photonic flood prediction</More>
        <More to="/research">All research</More>
      </div>
    </Section>
  );
}

export function VerresPreview() {
  return (
    <Section id="verres" eyebrow="VerRes · HackPSU Fall 2026" title={<>Does the source support <span className="italic text-saffron">the sentence?</span></>}
      intro="VerRes checks a paper's references before submission and links every finding to its evidence. Try the findings from its public sample report below.">
      <EvidenceWalkthrough />
      <div className="mt-6"><More to="/creations/verres">Read the VerRes case study</More></div>
    </Section>
  );
}

export function CommunityPreview() {
  return (
    <Section id="community" eyebrow="Community" title="The Arogí Foundation" edge>
      <div className="grid gap-10 lg:grid-cols-[1fr_1fr]">
        <div>
          <p className="font-serif text-6xl leading-none tabular-nums sm:text-7xl">{BIRTHDAYS_CELEBRATED}</p>
          <p className="mt-2 text-lg">birthdays celebrated for children in orphanages</p>
          <div className="prose-editorial mt-6">
            <p>
              Arogí began in {AROGI.founded} with birthday celebrations for children in orphanages, a gap I saw in their lives. It grew
              into career guidance, skill-building workshops and a youth Model UN, run with {AROGI.volunteers} volunteers, and earned
              recognition from the Hon&apos;ble President of India.
            </p>
          </div>
          <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
            <More to="/creations/arogi-foundation">The foundation&apos;s story</More>
            <More to="/creations/arogi-mun-26">Arogí MUN</More>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <figure className="col-span-2">
            <img src="/assets/base44/db78ec032_image.png" alt="Bhargav meeting the Hon'ble President of India, Smt. Droupadi Murmu" loading="lazy" width="1200" height="800" className="aspect-[16/9] w-full rounded-md object-cover" />
            <figcaption className="mt-1 text-xs text-muted-foreground">Rashtrapati Bhavan, January 2024.</figcaption>
          </figure>
          <figure>
            <img src="/assets/base44/839ca5cb0_image.png" alt="Bhargav speaking at a podium in front of a screen reading Founder" loading="lazy" width="600" height="400" className="aspect-[4/3] w-full rounded-md object-cover" />
            <figcaption className="mt-1 text-xs text-muted-foreground">Speaking as founder, Arogí MUN&apos;25.</figcaption>
          </figure>
          <figure>
            <img src="/assets/projects/arogi-mun-linkedin-4.jpg" alt="The Arogí MUN'25 team and delegates" loading="lazy" width="600" height="400" className="aspect-[4/3] w-full rounded-md object-cover" />
            <figcaption className="mt-1 text-xs text-muted-foreground">Arogí MUN&apos;25.</figcaption>
          </figure>
        </div>
      </div>
    </Section>
  );
}

const ROLES = [
  ["Learning Assistant, CMPSC 360", "Penn State EECS", "Aug 2026 – present"],
  ["Research Lead", "Supervised by Prof. Mahfuza Farooque", "Jan 2026 – present"],
  ["Quantum Intern", "CloudAngles", "Summer 2026"],
  ["Vice President", "Omega Chi Sigma", "Feb 2026 – present"],
  ["President", "AviationAI", "Dec 2025 – present"],
  ["Founder & Director", "The Arogí Foundation", "Apr 2023 – present"],
];

export function ExperiencePreview() {
  return (
    <Section id="experience" eyebrow="Experience" title="Where I spend my time">
      <ul className="divide-y divide-[hsl(var(--border))] border-y hairline">
        {ROLES.map(([r, o, d]) => (
          <li key={r} className="grid gap-1 py-4 sm:grid-cols-[1fr_1fr_auto] sm:items-baseline sm:gap-6">
            <span className="font-semibold">{r}</span>
            <span className="text-muted-foreground">{o}</span>
            <span className="text-sm tabular-nums text-muted-foreground">{d}</span>
          </li>
        ))}
      </ul>
      <div className="mt-6"><More to="/experience">Full timeline</More></div>
    </Section>
  );
}

export function RecognitionPreview() {
  const items = [
    ["Recognition from the Hon'ble President of India", "Rashtrapati Bhavan, for The Arogí Foundation"],
    ["Accepted full paper", "IEEE ICTAI 2026"],
    ["Hackathon winner: SETMIND", "Hoobit Hacks 2026"],
    ["Hackathon winner: CriShirt", "Summer Hackathon 2026"],
    ["Most Outstanding Delegate", "Asia Youth International MUN"],
    ["Dean's List", "Penn State"],
  ];
  return (
    <Section id="recognition" eyebrow="Recognition" title="Honors and awards" edge>
      <ul className="grid gap-x-10 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map(([t, s]) => (
          <li key={t} className="border-t hairline pt-3">
            <p className="font-semibold">{t}</p>
            <p className="text-sm text-muted-foreground">{s}</p>
          </li>
        ))}
      </ul>
      <div className="mt-6"><More to="/honors">Certificates and evidence</More></div>
    </Section>
  );
}
