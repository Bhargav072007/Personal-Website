import { motion } from "framer-motion";
import { Link } from "react-router-dom";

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
    date: "Present",
    role: "EECS Learning Assistant",
    org: "CMPSC 360 — Penn State University",
    description:
      "Supporting students in CMPSC 360 (Discrete Mathematics) through office hours, guided problem-solving, and grading, helping reinforce core computer science and discrete math concepts.",
    color: "bg-blue-500",
    dot: "bg-blue-500",
    logo: LOGOS.pennState,
  },
  {
    date: "Feb 2026 - Present",
    role: "Vice President",
    org: "Omega Chi Sigma (STEM Business Frat)",
    description:
      "Advanced Omega Chi Sigma's engagement with the Smeal Business Council and secured Happy Valley LaunchBox as a collaborator, while coordinating speakers from AWS and BNY. Conceptualized a fundraising dinner for THON by developing partnerships with local businesses.",
    color: "bg-rose-500",
    dot: "bg-rose-500",
    logo: LOGOS.omega,
  },
  {
    date: "Jan 2026 - Present",
    role: "Research Lead",
    org: "Supervised by Prof. Mahfuza Farooque",
    description:
      "Developed the Quantum Target Distillation architecture, combining a 4–8–1 neural teacher, a 3-qubit RY/CZ quantum refinement circuit, and a logistic-regression student to rank rare aviation failures across 256 simulated encounter states. The resulting controlled study, co-authored with Prof. Farooque, was accepted as a full paper at IEEE ICTAI 2026.",
    links: [{ label: "Read the study", to: "/research/rare-event-ranking" }],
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
    links: [
      { label: "AviationAI case study", to: "/creations/aviationai" },
      {
        label: "Discover PSU",
        href: "https://discover.psu.edu/organization/aviationai",
      },
    ],
    color: "bg-sky-500",
    dot: "bg-sky-500",
    logo: LOGOS.aviation,
  },
  {
    date: "Summer 2026 (May – July)",
    role: "Quantum Intern",
    org: "CloudAngles",
    description:
      "Worked on the quantum team by developing a flood prediction system using Quandela's MerLin QML framework and designing an optimized photonic circuit with phase shifters and beam splitters.",
    links: [
      {
        label: "Flood-prediction case study",
        to: "/research/photonic-flood-prediction",
      },
    ],
    color: "bg-cyan-500",
    dot: "bg-cyan-500",
    logo: LOGOS.cloudangles,
  },
  {
    date: "Apr 2023 - Present",
    role: "Founder & Director",
    org: "The Arogí Foundation",
    description:
      "Established and expanded an NGO dedicated to improving the lives of orphans through birthday celebrations, capacity building, and career guidance. Led 60+ volunteers and executed 150+ projects, raising over $5,000. Recognized by the Hon'ble President of India and affiliated with the United Nations SDGs and Football for the Goals initiatives. Led a large-scale MUN (Arogí MUN'25) at BGS, Bengaluru, managing 100+ delegates, 8+ schools, and 50+ volunteers — raising $2,000+, securing partnerships, and assembling a distinguished Executive Board.",
    links: [
      { label: "Arogí case study", to: "/creations/arogi-foundation" },
      { label: "Arogí MUN case study", to: "/creations/arogi-mun-26" },
      { label: "arogifoundation.com", href: "https://www.arogifoundation.com" },
    ],
    color: "bg-emerald-500",
    dot: "bg-emerald-500",
    logo: LOGOS.arogiNew,
  },
];

function CompanyLogo({ logo, alt }) {
  if (!logo) return null;
  if (logo.srcDark) {
    return (
      <>
        <img
          src={logo.src}
          alt={alt}
          className="shrink-0 h-12 w-12 object-contain dark:hidden lg:h-14 lg:w-14"
        />
        <img
          src={logo.srcDark}
          alt={alt}
          className="hidden h-12 w-12 shrink-0 object-contain dark:block lg:h-14 lg:w-14"
        />
      </>
    );
  }

  return (
    <img
      src={logo.src}
      alt={alt}
      className="h-12 w-12 shrink-0 object-contain lg:h-14 lg:w-14"
    />
  );
}

export default function TimelineSection() {
  return (
    <section id="experience" className="folio career">
      <h2>
        Roles <em>over time</em>
      </h2>
      <div>
        {TIMELINE.map((entry, i) => (
          <motion.div
            key={`${entry.role}-${entry.org}`}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="role"
          >
            <div className="flex items-start gap-4">
              <CompanyLogo logo={entry.logo} alt={entry.org} />
              <div className="min-w-0">
                <p className="text-xs font-medium text-muted-foreground tracking-wide mb-1">
                  {entry.date}
                </p>
                <h3 className="text-lg font-bold text-foreground">
                  {entry.role}
                </h3>
                <p className="text-sm font-medium text-muted-foreground">
                  {entry.org}
                </p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-3xl mt-3">
              {entry.description}
            </p>
            {entry.links && (
              <p className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
                {entry.links.map((l) =>
                  l.to ? (
                    <Link
                      key={l.label}
                      to={l.to}
                      className="text-saffron underline underline-offset-4"
                    >
                      {l.label}
                    </Link>
                  ) : (
                    <a
                      key={l.label}
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-saffron underline underline-offset-4"
                    >
                      {l.label}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ),
                )}
              </p>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
