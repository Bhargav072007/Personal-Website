// Single source of truth for repeated facts, links and impact metrics.
// Each metric keeps its own unit. Do not merge events, birthdays, students or funds.

/** Owner-confirmed (Dec 2026). The only birthday figure used anywhere on the site. */
export const BIRTHDAYS_CELEBRATED = 430;
export const BIRTHDAYS_LABEL = `${BIRTHDAYS_CELEBRATED} birthdays celebrated through The Arogí Foundation`;

export const PERSON = {
  name: "Bhargav Malluvajhula",
  fullName: "Sri Bhargav Malluvajhula",
  first: "Bhargav",
  last: "Malluvajhula",
  email: "m.sribhargav2007@gmail.com",
  linkedin: "https://www.linkedin.com/in/bhargav-malluvajhula/",
  github: "https://github.com/Bhargav072007",
  resume: "/assets/resume/updated-resume.pdf",
  portrait: "/assets/base44/51fc701c8_1775783839100.png",
  aboutPortrait: "/assets/base44/bhargav-about-image.jpeg",
  school: "Penn State University",
  program: "B.S. Computer Science, School of EECS",
  intro:
    "I study how to find rare failures in simulated flight. I also build tools for researchers and lead The Arogí Foundation.",
};

/**
 * Published homepage counters (source: MetricsSection.jsx at 0b3136c) plus the
 * owner-confirmed birthday count. Units differ on purpose.
 */
export const IMPACT_METRICS = [
  { id: "birthdays", raw: BIRTHDAYS_CELEBRATED, prefix: "", suffix: "", label: "Birthdays celebrated through Arogí", unit: "birthdays" },
  { id: "events", raw: 312, prefix: "", suffix: "+", label: "Events executed through Arogí", unit: "events" },
  { id: "volunteers", raw: 60, prefix: "", suffix: "+", label: "Volunteers led", unit: "people" },
  { id: "raised", raw: 5000, prefix: "$", suffix: "+", label: "Raised", unit: "USD" },
  { id: "students", raw: 60, prefix: "", suffix: "+", label: "Students mentored", unit: "students" },
  { id: "initiatives", raw: 4, prefix: "", suffix: "+", label: "Impact initiatives", unit: "initiatives" },
];

export const AROGI = {
  url: "https://www.arogifoundation.com",
  founded: "April 2023",
  projects: "150+ projects and initiatives (résumé and published Creations page)",
  volunteers: "60+",
  raised: "$5,000+",
  munVolunteers: "50+",
  mun25: { delegates: "100+", schools: "8+", volunteers: "50+", raised: "$2,000+", venue: "BGS, Bengaluru", year: 2025 },
};

export const LINKS = {
  verresApp: "https://www.verres.app/",
  verresSample: "https://www.verres.app/report/sample-paper3",
  verresRepo: "https://github.com/Bhargav072007/VerRes-HackPSU",
  verresDevpost: "https://devpost.com/software/verres",
  verresVideo: "https://www.youtube.com/watch?v=q8G0PFyWCZo",
  verresVideoId: "q8G0PFyWCZo",
  qtdRepo: "https://github.com/Bhargav072007/QTD-ICTAI",
  floodRepo: "https://github.com/Bhargav072007/Flood-Prediction-Model---CloudAngles",
  setmindRepo: "https://github.com/Bhargav072007/SETMIND",
  meghyanai: "https://meghyanai.com",
  aviationDiscover: "https://discover.psu.edu/organization/aviationai",
};

export const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Research", to: "/research" },
  { label: "Creations", to: "/creations" },
  { label: "Honors", to: "/honors" },
  { label: "Experience", to: "/experience" },
  { label: "Contact", to: "/contact" },
];
