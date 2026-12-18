import { birthdaysCelebrated } from "../studio/arogi";
import { Link } from "react-router-dom";

const AROGI_IMG = "/assets/base44/b57349fbd_F004_AYIMUN-XIV_IMGL02751.jpg";

const LOGOS = {
  omega: { src: "/assets/base44/f15f981d2_OmegaChiSigma.png" },
  aviation: { src: "/assets/base44/5d8e8a4ad_AviationAI.png" },
  cloudangles: { src: "/assets/base44/cloudangles-logo-experience.png" },
  arogiNew: { src: "/assets/base44/arogi-new-logo.png" },
  pennState: {
    src: "/assets/base44/b0e3ee36b_Penn-State-University-Logo-2015-present.png",
    srcDark: "/assets/base44/pennstate-logo-experience-dark.png",
  },
};

const TIMELINE = [
  {
    date: "Aug 2026 – Present",
    role: "EECS Learning Assistant",
    org: "CMPSC 360 — Penn State University",
    description:
      "Supporting a 170-student course in CMPSC 360 (Discrete Mathematics) through office hours, guided problem-solving, and grading, helping reinforce core computer science and discrete math concepts.",
    color: "bg-blue-500",
    dot: "bg-blue-500",
    logo: LOGOS.pennState,
  },
  {
    date: "Feb 2026 - Present",
    role: "Vice President",
    org: "Omega Chi Sigma (STEM Business Frat)",
    description:
      "Brought Happy Valley LaunchBox into a collaboration, coordinated speakers from AWS and BNY, and worked with local businesses on a THON fundraising dinner.",
    color: "bg-rose-500",
    dot: "bg-rose-500",
    logo: LOGOS.omega,
  },
  {
    date: "Jan 2026 - Present",
    role: "Research Lead",
    org: "Supervised by Prof. Mahfuza Farooque",
    description:
      "Developed the Quantum Target Distillation architecture, combining a 4–8–1 neural teacher, a 3-qubit RY/CZ quantum refinement circuit, and a logistic-regression student to rank rare aviation failures across 256 simulated encounter states; co-authored a full paper accepted at IEEE ICTAI 2026.",
    color: "bg-violet-500",
    dot: "bg-violet-500",
    logo: LOGOS.pennState,
  },
  {
    date: "Dec 2025 - Present",
    role: "President",
    org: "AviationAI (Penn State Student Organization)",
    description:
      "Leading a student-run AI initiative affiliated with State College Regional Airport, developing AI- and IoT-driven solutions for airport operations and security systems.",
    color: "bg-sky-500",
    dot: "bg-sky-500",
    logo: LOGOS.aviation,
  },
  {
    date: "May 2026 – July 2026",
    role: "Quantum Intern",
    org: "CloudAngles",
    description:
      "Worked on the quantum team by developing a flood prediction system using Quandela's MerLin QML framework and designing an optimized photonic circuit with phase shifters and beam splitters.",
    color: "bg-cyan-500",
    dot: "bg-cyan-500",
    logo: LOGOS.cloudangles,
  },
  {
    date: "Apr 2023 - Present",
    role: "Founder & Director",
    org: "The Arogí Foundation",
    description:
      `Founded Arogí to support children growing up without parental care. Together we’ve celebrated ${birthdaysCelebrated} birthdays and offered skills workshops and career guidance. Led 60+ volunteers and executed 150+ projects, raising over $5,000. Recognized by the Hon'ble President of India and affiliated with the United Nations SDGs and Football for the Goals initiatives. Led a large-scale MUN (Arogí MUN'25) at BGS, Bengaluru, managing 100+ delegates, 8+ schools, and 50+ volunteers — raising $2,000+, securing partnerships, and assembling a distinguished Executive Board.`,
    color: "bg-emerald-500",
    dot: "bg-emerald-500",
    logo: LOGOS.arogiNew,
  },
];

const links = [
  "",
  "",
  "/research",
  "/work/aviationai",
  "/work/flood",
  "/work/arogi",
];
export default function TimelineSection() {
  return (
    <main className="wrap study">
      <h1>Experience</h1>
      <section className="ledger">
        {TIMELINE.map((item, i) => (
          <article key={item.role}>
            <small>{item.date}</small>
            <div>
              <h2>{item.role}</h2>
              <h3>{item.org}</h3>
              <p>{item.description}</p>
              {links[i] && (
                <Link to={links[i]} className="inkLink">
                  Related work ↗
                </Link>
              )}
            </div>
          </article>
        ))}
      </section>
      <img
        className="journalPhoto"
        src={AROGI_IMG}
        alt="Speaking at Asia Youth International Model United Nations"
      />
    </main>
  );
}
