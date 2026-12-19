import { FLOOD, PAPER, QAA } from "./research.js";

export const STUDIES = [
  {
    slug: PAPER.slug,
    title: PAPER.title,
    short: "Do hybrid quantum components improve rare-event failure ranking?",
    status: `${PAPER.status} · IEEE ICTAI 2026`,
    summary: PAPER.summary,
    question: PAPER.question,
    contributors: "Bhargav Malluvajhula (first author), Prof. Mahfuza Farooque",
  },
  {
    slug: FLOOD.slug,
    title: FLOOD.title,
    short: FLOOD.title,
    status: "Internship project · CloudAngles · Summer 2026",
    summary: "A photonic layer inside a flood-risk model for eight stations in India, evaluated on a chronological hold-out against a capacity-matched classical network.",
    question: "Does a simulated photonic layer improve station-level flood classification over a matched classical model?",
    contributors: "Bhargav Malluvajhula, CloudAngles quantum team",
  },
  {
    slug: "quantum-assisted-assurance",
    title: QAA.title,
    short: "Quantum-Assisted Assurance: the concept",
    status: QAA.status,
    summary: "The original proposal for using quantum methods to help verify classical autonomous aircraft, and how it became the controlled study.",
    question: "Could quantum search help find rare, dangerous decision chains in autonomous aviation?",
    contributors: "Bhargav Malluvajhula",
  },
];

export const getStudy = (slug) => STUDIES.find((s) => s.slug === slug);
