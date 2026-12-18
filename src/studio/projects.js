import { birthdaysCelebrated } from "./arogi.js";
export const program =
  "https://ictai.computer.org/2026/wp-content/uploads/sites/7/2026/10/ICTAI-Conference-Program.pdf#page=1";
export const interview =
  "https://www.greatcompanies.in/post/bhargav-malluvajhula-founder-of-the-arog%C3%AD-foundation";
export const work = [
  {
    id: "research",
    title: "Quantum-Assisted Assurance",
    question: "Can a quantum circuit help find rare failures?",
    story:
      "If a simulator can test only 50 encounters, which should it try first? I studied that question on a small grid where every failure could be counted. That made it possible to test whether the quantum circuit added anything beyond what a classical model had already learned.",
    steps: [
      "256 states",
      "Neural teacher",
      "3-qubit circuit",
      "Student ranking",
    ],
    notes: [
      "Four headings, four altitudes, four speeds and four lateral offsets produce 256 encounters. Over 60 time steps, five cases lose separation and another thirteen qualify only as near misses.",
      "A 4–8–1 neural network estimates failure risk. In the label-rich experiment it learns from every state, giving it a substantial head start.",
      "The highest-scoring quarter of candidates goes to a three-qubit circuit using RY rotations and CZ gates. Shuffling its scores or substituting a classical score reproduced the apparent improvement in ordering.",
      "A logistic regression model learns from the refined targets and orders candidates for evaluation. The experiment runs off the aircraft. Its results describe this small, simulated benchmark.",
    ],
    path: "/research",
    gallery: [
      "/assets/base44/qaa-1.png",
      "/assets/base44/qaa-2.png",
      "/assets/base44/qaa-3.png",
    ],
    link: "https://github.com/Bhargav072007/QTD-ICTAI",
    linkLabel: "Code and datasets",
    pdfLink: "/assets/base44/c3b410bc5_QAA-research-poster-48x36-print.pdf",
    pdfLabel: "Download Research Poster",
    pdfLink2: "/assets/base44/dfc544faf_QAA-ProjectPitch.pdf",
  },
  {
    id: "setmind",
    title: "SETMIND",
    question: "How do you plan the next transition while a set is playing?",
    story:
      "A DJ might know the room needs a darker sound without knowing which track should follow. SETMIND turns a request like “build to peak” into a plan the DJ can inspect on two decks. The project won Hoobit Hacks 2026.",
    steps: ["Read the room", "Plan the set", "Line up the mix"],
    notes: [
      "The DJ describes the floor. Crowd AI returns a momentum score, a direction for the set, three track suggestions and a transition cue.",
      "Before the event, Set Plan sketches five phases with tempo ranges, energy targets and backup options. During the performance, a React interface connects to Node.js and Gemini. The Web Audio API handles playback.",
      "The mixer checks the tempo gap, Camelot key relationship and phrase boundary. Once armed it chooses a cue point, adjusts pitch and fades between decks. A local planner handles interruptions to the AI service.",
    ],
    path: "/work/setmind",
    gallery: [
      "/assets/base44/setmind-1.jpg",
      "/assets/base44/setmind-2.jpg",
      "/assets/base44/setmind-3.jpg",
      "/assets/base44/setmind-4.jpg",
      "/assets/base44/setmind-5.jpg",
      "/assets/base44/setmind-6.jpg",
    ],
    link: "https://setmind-l2sq.onrender.com",
    linkLabel: "Visit SETMIND",
    youtubeLink: "https://youtu.be/v4fAETmxMKs",
    youtubeLinkLabel: "Watch Demo",
  },
  {
    id: "crishirt",
    title: "CriShirt",
    question: "Will this design work on the garment?",
    story:
      "An illustration can look good on a blank canvas and disappear against a dark hoodie. CriShirt puts design generation, garment selection and print contrast in one workflow. It won Summer Hackathon 2026.",
    steps: ["Describe", "Prepare", "Preview", "Order"],
    notes: [
      "Start with a text prompt describing the graphic you want to wear.",
      "Automatic background removal isolates the artwork so the fabric can show through.",
      "YouCam APIs support virtual try-ons and personalized styling. Compare print contrast and garment colors on tees, hoodies, sweatshirts and crop tops before choosing the final combination.",
      "Carry the chosen garment and design into the cart.",
    ],
    path: "/work/crishirt",
    gallery: ["/assets/base44/crishirt-1.jpg"],
    link: "https://crishirtpc.vercel.app",
    linkLabel: "Visit CriShirt",
    youtubeLink: "https://youtu.be/aKtH_DBFaYA",
    youtubeLinkLabel: "Watch Demo",
  },
  {
    id: "arogi",
    title: "The Arogí Foundation",
    question: "What can happen after a birthday celebration?",
    story:
      `I founded The Arogí Foundation to support children growing up without parental care. Together, we’ve celebrated ${birthdaysCelebrated} birthdays. Those visits grew into workshops and career counseling.`,
    steps: ["Celebrate", "Teach", "Mentor"],
    notes: [
      "Our volunteers organize birthday celebrations with children in care. Planning each event starts with local coordination and fundraising.",
      "The team brings digital literacy into outreach sessions so children can practice skills they can use in school.",
      "Career guidance connects those skills with possible paths after school. Across the foundation I have led more than 60 volunteers and raised over $5,000.",
    ],
    path: "/work/arogi",
    gallery: [
      "/assets/base44/75321dee1_Header.jpg",
      "/assets/base44/db78ec032_image.png",
      "/assets/base44/839ca5cb0_image.png",
    ],
    link: "https://www.arogifoundation.com",
    linkLabel: "Visit Arogí Foundation",
  },
  {
    id: "aviationai",
    title: "AviationAI",
    question: "Where does the airport queue begin?",
    story:
      "As president of AviationAI at Penn State, I lead a student team studying passenger flow and security operations in collaboration with State College Regional Airport.",
    steps: ["Observe", "Model", "Compare"],
    notes: [
      "A busy security area can still have an idle bay. The team’s first concept uses tray density to see where capacity is available.",
      "Passenger density supplies a second signal. Together those estimates could help direct people to a bay before the line builds up.",
      "A separate concept would show a bag’s location and estimated arrival. Both ideas need field testing with airport staff before any claim about faster throughput.",
    ],
    path: "/work/aviationai",
    gallery: [
      "/assets/base44/f18327ab3_1775143393281.jpeg",
      "/assets/base44/b0b992cdd_d41dadde-9a32-48a6-97d3-efeeac931b0a3a83aa94-0e53-4b10-a265-1a7eb04a578d1.jpg",
      "/assets/base44/e8828f2f2_1.png",
      "/assets/base44/a9f9c4025_2.png",
      "/assets/base44/83145c13e_3.png",
    ],
    link: "https://discover.psu.edu/organization/aviationai",
    linkLabel: "View on Discover PSU",
    pdfLink: "/assets/base44/66abf0d1c_AviationAIPDF.pdf",
    pdfLabel: "Download AviationAI PDF",
  },
  {
    id: "mun",
    title: "Arogí MUN ’25",
    question: "What does it take to run a Model UN?",
    story:
      "More than 100 delegates from at least eight schools came to Bengaluru for Arogí MUN in 2025. I helped assemble the executive board, secure partnerships and lead a team of over 50 volunteers. We raised more than $2,000 for the conference.",
    steps: ["Reach schools", "Build committees", "Run the floor"],
    notes: [
      "We worked to make a youth diplomacy conference accessible to students across schools.",
      "Coordinating venues, seating, placards and materials gave each committee a place to work.",
      "Volunteers moved between rooms carrying notes, handling timing changes and keeping awards on schedule while delegates debated.",
    ],
    path: "/work/mun",
    gallery: [
      "/assets/projects/arogi-mun-linkedin-1.jpg",
      "/assets/projects/arogi-mun-linkedin-4.jpg",
      "/assets/projects/arogi-mun-linkedin-8.jpg",
      "/assets/projects/arogi-mun-linkedin-7.jpg",
    ],
    link: "https://www.linkedin.com/posts/bhargav-malluvajhula_arogaedmun25-wemadeit-gratitude-activity-7346055938178498560-bK-W",
    linkLabel: "Read LinkedIn Post",
  },
  {
    id: "flood",
    title: "Flood Intelligence",
    question:
      "Can a photonic model detect flood risk at eight stations in India?",
    story:
      "At CloudAngles I worked on flood prediction for stations in Telangana and Odisha. The project combines rainfall history and weather observations with a simulated optical circuit. The most important design choice came before the circuit. We had to test on dates the model had never seen.",
    steps: [
      "Weather records",
      "Angle encoding",
      "Interference",
      "Risk estimate",
    ],
    notes: [
      "The dataset covers 15,584 station-days from June 2018 through September 2023. Rainfall windows, temperature, wind and moisture deficit supply context for each observation. Labels combine local rainfall thresholds with documented flood dates.",
      "The selected architecture scales 11 inputs using training data. A neural encoder reduces them to two values, then maps those values to phase angles between zero and π.",
      "MerLin simulates two photons in three optical modes, beginning in the state |1,0,1⟩. Twelve trainable optical parameters shape the interference pattern. A classical simulator computes the measurement probabilities.",
      "A small neural readout converts two measured probabilities into a flood score. Each run uses a decision threshold chosen on validation data. The final test spans September 6, 2022 through September 30, 2023.",
    ],
    path: "/work/flood",
    gallery: ["/assets/projects/optics.png"],
    link: "https://github.com/Bhargav072007/Flood-Prediction-Model---CloudAngles",
    linkLabel: "Source and evaluation",
  },
  {
    id: "nocap",
    title: "NoCap",
    question: "Can a reviewer trace a claim back to the original evidence?",
    story:
      "A valid citation can still fail to support the sentence beside it. NoCap gives a research team one place to compare manuscript claims, reference records and original captures, then document what still needs human review.",
    steps: ["Capture", "Verify", "Review", "Record"],
    notes: [
      "The optional prototype pairs a Raspberry Pi 5 with a Camera Module 3. Researchers can also upload originals directly, preserving lab notes alongside the files.",
      "A hash identifies a file. Signed records can establish its origin and reveal changes. A signature cannot establish that a scientific claim is correct.",
      "The workspace checks publication identity separately from evidence for a claim. Missing evidence stays open for review. The default publication check covers up to 12 DOI references.",
      "Reviewers assign open questions, discuss evidence and save decisions with a downloadable audit trail. The goal is a record another researcher can follow.",
    ],
    path: "/work/nocap",
    gallery: ["/assets/projects/nocap.webp"],
    link: "https://github.com/Bhargav072007/NOCAP-c0mpiled15",
    linkLabel: "Explore the prototype",
  },
  {
    id: "venue",
    title: "SmartVenue",
    question: "Which gate gets a fan to their seat sooner?",
    story:
      "A short walk can end in a long line. This Beaver Stadium entry prototype brings live gate congestion into the same mobile view as a fan’s ticket and recommended entrance.",
    steps: ["Observe", "Recommend", "Enter"],
    notes: [
      "The camera engine supplies congestion updates to a routing backend. The app shows current gate conditions alongside the recommendation.",
      "The entry screen presents the suggested gate, the reason for recommending it and a route. The iOS wrapper carries the web experience onto an iPhone.",
      "A kiosk handles optional Face Pass verification. QR ticket entry remains available. The screenshots show the working demonstration, not an operational stadium deployment.",
    ],
    path: "/work/venue",
    gallery: ["/assets/projects/venue.png"],
    link: "https://github.com/Bhargav072007/SmartEvent",
    linkLabel: "See the demo architecture",
  },
  {
    id: "guidebot",
    title: "GuideBot",
    question: "Who has access to a career counselor?",
    story:
      "Through Arogí, I saw how difficult it could be for a student to get individual career guidance. I built GuideBot to offer a starting point for that conversation, then expanded the pilot into a study involving more than 150 students.",
    steps: ["Student question", "Language model", "Pilot study"],
    notes: [
      "The starting point was a student’s interests and questions about future work. The chatbot offered individual guidance for students with limited access to counseling.",
      "The project used natural language processing to interpret questions and prepare suggestions. It developed under mentorship from researchers at Stanford and Brown.",
      "Pilot testing led to a wider study of access and effectiveness. The participant count describes the study’s reach. Its outcomes are still being prepared for publication.",
    ],
    path: "/work/guidebot",
    gallery: ["/assets/base44/f9a33e994_GuideBot.png"],
    link: "https://www.greatcompanies.in/post/bhargav-malluvajhula-founder-of-the-arog%C3%AD-foundation",
    linkLabel: "Read the founder interview",
  },
];
export const byId = Object.fromEntries(work.map((p) => [p.id, p]));
