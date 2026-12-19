// Research content. Primary source for the controlled study: the camera-ready
// artifact README and docs/CAMERA_READY_CHANGES.md in
// github.com/Bhargav072007/QTD-ICTAI, cross-checked against the anonymized
// submission PDF (kept private, never shipped). Where the camera-ready record
// corrected a submission value, the corrected value is shown and the original
// is kept in `submitted` for audit.

export const PAPER = {
  slug: "rare-event-ranking",
  title:
    "Do Hybrid Quantum Components Improve Rare-Event Failure Ranking? A Controlled Evaluation with Mechanism and Budget Controls",
  shortTitle: "Rare-event failure ranking",
  authors: "S. B. Malluvajhula and M. Farooque",
  venue: "IEEE ICTAI 2026 (38th International Conference on Tools with Artificial Intelligence)",
  status: "Accepted as a full paper",
  statusSource:
    "Résumé (Dec 2026) and the public artifact README, which cites the paper as IEEE ICTAI 2026. Proceedings DOI not yet available, so none is listed.",
  year: 2026,
  repo: "https://github.com/Bhargav072007/QTD-ICTAI",
  summary:
    "A controlled test of whether a quantum circuit adds anything to a pipeline that ranks rare failures in a small simulated aviation benchmark. Supervised ranking found most failures. The controls did not show a reliable extra benefit from the quantum circuit.",
  question:
    "When a hybrid quantum–classical pipeline beats Monte Carlo at finding rare failures, is the quantum part responsible?",
};

export const BENCHMARK = {
  states: 256,
  failures: 18,
  sepLoss: 5,
  nearMissOnly: 13,
  ordinary: 238,
  density: "7.0%",
  steps: 60,
  axes: [
    { name: "Heading", unit: "°", values: [75, 90, 105, 120] },
    { name: "Altitude", unit: "ft", values: [28000, 30000, 31000, 32000] },
    { name: "Speed", unit: "nm/step", values: [3, 4, 5, 6] },
    { name: "Lateral offset", unit: "nm", values: [-20, -10, 0, 10] },
  ],
  thresholds: {
    sepLoss: "horizontal < 5.0 nm and vertical < 1,000 ft",
    nearMiss: "horizontal < 7.5 nm and vertical < 1,500 ft",
  },
};

/**
 * Each block is its own protocol with its own budget. Never place these on one
 * leaderboard. sd = population standard deviation over seeds or splits.
 */
export const RESULTS = {
  qaoa: {
    id: "qaoa",
    title: "Direct search: QAOA vs. uniform Monte Carlo",
    section: "Sec. VI-A; artifact docs/CAMERA_READY_CHANGES.md",
    metric: "Failures found (of 18)",
    seeds: "seeds 42–51",
    rows: [
      { label: "QAOA, 8 qubits, p = 2", mean: 3.5, sd: 0.7, submitted: "3.5 ± 0.8" },
      { label: "Uniform Monte Carlo", mean: 4.2, sd: 1.1 },
    ],
    budget:
      "QAOA: 400 simulator calls per seed (37.8 ± 5.1 unique states) and 1,843,200 measured circuit shots. Monte Carlo: 50 unique states, no circuit.",
    takeaway:
      "QAOA found slightly fewer failures than random sampling while using far more simulator calls. The ranges overlap, so this is one tested configuration, not a general limit on QAOA.",
  },
  supervised: {
    id: "supervised",
    title: "In-sample ranking: full pipeline vs. quantum-free teacher",
    section: "Sec. VI-B, Table II",
    metric: "Failures in the top 50 (of 18)",
    seeds: "seeds 42–51",
    rows: [
      { label: "Full pipeline (circuit on)", mean: 17.9, sd: 0.3 },
      { label: "Teacher only (no circuit)", mean: 16.6, sd: 1.2 },
      { label: "Uniform Monte Carlo", mean: 4.2, sd: 1.1 },
    ],
    budget:
      "Both learned rankers see all 256 labels during training and a warm start of known failures. Monte Carlo sees no labels. This is a ranking-quality comparison, not a fair sample-efficiency test.",
    takeaway:
      "Supervision explains the large gap over Monte Carlo. The 1.3-failure difference between circuit on and off is within seed noise.",
  },
  controls: {
    id: "controls",
    title: "Mechanism controls: what reproduces the ordering lift?",
    section: "Sec. VI-B1, Fig. 5; camera-ready correction record",
    metric: "Discovery-AUC lift vs. teacher only",
    seeds: "paired, seeds 42–51",
    rows: [
      { label: "Full circuit", mean: 26.5, sd: 12.2 },
      { label: "No CZ gates", mean: 28.0, sd: 15.1 },
      { label: "Exact, shot-free", mean: 26.5, sd: 12.3 },
      { label: "Matched classical", mean: 28.9, sd: 15.1 },
      { label: "Shuffled scores", mean: 26.7, sd: 14.4, submitted: "+27.6 ± 11.8" },
      { label: "Uniform random score", mean: 14.1, sd: 3.6, submitted: "+15.1 ± 8.5" },
    ],
    budget: "Same 50-evaluation ranking budget in every arm. Only the refinement score changes.",
    takeaway:
      "Removing entanglement, removing shot noise, swapping in a classical transform or shuffling the scores all reproduce the lift. It comes from perturbing the student's targets, not from anything quantum.",
  },
  heldout: {
    id: "heldout",
    title: "Label-disjoint test splits",
    section: "Sec. VI-C, Figs. 9–10",
    metric: "Discovery AUC (higher = failures surfaced earlier)",
    seeds: "10 stratified 50/50 splits, 9 test failures each",
    rows: [
      { label: "Learned ranker", mean: 302, sd: 24 },
      { label: "Uniform Monte Carlo", mean: 73, sd: 53 },
    ],
    paired: { label: "Circuit increment (full − teacher only)", mean: 7.4, sd: 14.4, positive: "6 of 10 splits", p: "sign test p ≈ 0.75" },
    budget: "Teacher trained on the training half only. Ranking and Monte Carlo both draw from the 128-state test pool, k = 50.",
    takeaway:
      "The learned ranker still generalizes within the benchmark. The circuit's contribution shrinks to an unreliable +7.4 ± 14.4 AUC.",
  },
  coldstart: {
    id: "coldstart",
    title: "Budget-matched cold start",
    section: "Sec. VI-C1–C2, Fig. 11",
    metric: "Failures found (of 18)",
    seeds: "seeds 42–51",
    rows: [
      { label: "Cross-entropy method (label-free, adaptive)", mean: 6.5, sd: 2.2 },
      { label: "Cold-start teacher only", mean: 6.1, sd: 2.5 },
      { label: "Uniform Monte Carlo", mean: 4.2, sd: 1.1 },
      { label: "Cold-start full pipeline", mean: 3.7, sd: 4.3 },
    ],
    paired: { label: "Circuit increment (full − teacher only)", mean: -2.4, sd: 2.7, positive: "2 of 10 seeds", p: "" },
    budget:
      "Every method gets exactly 50 unique evaluations, including 5 random starting points. No full-grid labels and no warm start.",
    takeaway:
      "Without a strong classical model to lean on, the pipeline is no better than random sampling and the circuit makes it worse.",
  },
};

export const CONTROLS_EXPLAINED = [
  { name: "No CZ", tests: "Removes both entangling gates. If the lift needs entanglement, it should disappear." },
  { name: "Exact, shot-free", tests: "Replaces 1,024 measured shots with the exact expectation. Tests whether sampling noise is doing the work." },
  { name: "Matched classical", tests: "A classical function with the same inputs and output range as the circuit. Tests whether any similar transform suffices." },
  { name: "Shuffled scores", tests: "Permutes the circuit scores across candidates. Destroys any candidate-specific signal while keeping the distribution." },
  { name: "Uniform random", tests: "A random score in the same slot. A floor for how much any perturbation helps." },
];

export const LIMITATIONS = [
  "256 states and 18 failures: exhaustive evaluation is cheap, and a 3-qubit circuit is easy to simulate classically. Nothing here extrapolates to larger scales.",
  "The comparison is deliberately label-rich versus label-free. The learned ranker's effective budget is far larger than 50 evaluations.",
  "Fixed-ego, deterministic encounter geometry. It is not a closed-loop test of a reactive avoidance controller.",
  "All circuits are noiseless statevector simulations. No quantum hardware was used.",
  "The 7% failure density is orders of magnitude higher than in operational encounter-model studies. Nothing here is certification evidence.",
];

export const FLOOD = {
  slug: "photonic-flood-prediction",
  title: "Photonic machine learning for station-level flood risk",
  org: "CloudAngles, quantum team",
  period: "Summer 2026 internship",
  repo: "https://github.com/Bhargav072007/Flood-Prediction-Model---CloudAngles",
  target: "Daily flood probability at eight monitored stations in Telangana and Odisha, India.",
  data:
    "15,584 station-days (1 June 2018 – 30 September 2023) of ERA5-Land-derived features from the Open-Meteo Archive API. Labels combine a station-specific rainfall threshold with documented flood dates.",
  features: [
    "Rainfall",
    "Temperature extrema",
    "Evapotranspiration",
    "Wind",
    "Solar radiation",
    "Precipitation duration",
    "Antecedent rainfall windows",
    "Moisture deficit",
    "Diurnal temperature range",
  ],
  split:
    "Chronological, split at whole-date boundaries: training 1 Jun 2018 – 28 Oct 2021 (9,968 rows), validation 29 Oct 2021 – 5 Sep 2022 (2,496 rows), untouched test 6 Sep 2022 – 30 Sep 2023 (3,120 rows). The scaler is fit on training data only; architecture, epochs and thresholds are chosen on validation.",
  pipeline: [
    "11 scaled features",
    "Linear 11→16 · GELU · Linear 16→8 · GELU · Linear 8→2",
    "Angle encoding (tanh(z) + 1)·π/2",
    "MerLin QuantumLayer.simple: 2 photons, 3 modes",
    "Linear 2→8 · GELU · Linear 8→1 → flood probability",
  ],
  paramCounts: "391 parameters (photonic model) vs. 385 (classical comparator, same encoder and head with a 2×2 classical mixer in place of the photonic layer).",
  circuit: {
    photons: 2,
    modes: 3,
    input: "|1,0,1⟩",
    params: 12,
    framework: "Quandela MerLin QuantumLayer.simple, Perceval SLOS strong simulator",
    note: "Photonic linear optics, not a qubit circuit.",
  },
  results: [
    { model: "MerLin photonic model", f1: "0.820 ± 0.017", precision: "0.831 ± 0.081", auc: "0.982 ± 0.002" },
    { model: "Capacity-matched classical MLP", f1: "0.786 ± 0.032", precision: "0.739 ± 0.082", auc: "0.977 ± 0.004" },
  ],
  resultsScope:
    "Five seeds on the untouched chronological test period, after a leakage-safe architecture search selected the configuration on validation data (repository README, architecture-search report).",
  earlierRun:
    "An earlier five-seed run of a smaller photonic model was unstable: mean F1 0.527 ± 0.260 versus 0.736 ± 0.019 for the classical MLP, with two seeds collapsing to an all-positive prediction. That result is kept in the repository and is why the architecture search was run.",
};

export const QAA = {
  title: "Quantum-Assisted Assurance for Autonomous Aviation Systems",
  status: "Research concept and proposal (2026)",
  summary:
    "The broad question: can quantum methods help verify classical autonomous aircraft by finding rare, dangerous decision chains that simulation misses? The concept proposed using quantum search to steer testing. It is not a claim that aircraft run on quantum hardware.",
  narrowing:
    "Testing that idea honestly required a benchmark small enough to audit every state, so the controlled ICTAI study narrowed it to one question: does a quantum component improve rare-failure ranking once labels, budgets and classical substitutes are controlled? In that setting, it did not.",
};
