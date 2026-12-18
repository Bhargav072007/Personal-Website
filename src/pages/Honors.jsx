import { birthdaysCelebrated } from "../studio/arogi";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const CERTIFICATIONS = [
  {
    title: "AI Scholars Program",
    issuer: "Inspirit AI",
    description:
      "Completed the AI Scholars Program and earned recognition as an AI Scholar.",
    image: "/assets/honors/ai-scholars-certificate.jpg",
    pdf: "/assets/honors/ai-scholars-certificate.pdf",
  },
  {
    title: "Trinity College London Grade 5",
    issuer: "Trinity College London",
    description:
      "Earned Grade 5 Communication Skills, Level 2 Certificate, with Distinction.",
    image: "/assets/honors/trinity-college-london-certificate.jpg",
    pdf: "/assets/honors/trinity-college-london-certificate.pdf",
  },
  {
    title: "Web Development",
    issuer: "YouVah",
    description:
      "Completed Web Development coursework and earned a Certificate of Completion.",
    image: "/assets/honors/web-development-image-1.jpg",
    pdf: "/assets/honors/web-development-certificate.pdf",
  },
  {
    title: "Football for the Goals Membership",
    issuer: "United Nations",
    description:
      "The Arogí Foundation was accepted as an official member of Football for the Goals, a United Nations initiative advancing the Sustainable Development Goals through sport.",
    image: "/assets/honors/football-for-goals-certificate.png",
  },
  {
    title: "Internship Completion Letter",
    issuer: "Professional Internship",
    description:
      "Successfully completed a professional internship, recognized with an official letter of completion.",
    image: "/assets/honors/internship-completion-letter.jpg",
    pdf: "/assets/honors/internship-completion-letter.pdf",
  },
];

const AWARDS = [
  {
    title: "Recognition from the Hon'ble President of India",
    issuer: "Rashtrapati Bhavan",
    description:
      `I received recognition for my work with The Arogí Foundation. Through Arogí, we’ve celebrated ${birthdaysCelebrated} birthdays and run programs with InspireIndia, PawsHope and GirlUp.`,
    image: "/assets/honors/award-pdf-image-1.jpg",
  },
  {
    title: "Most Outstanding Delegate",
    issuer: "Asia Youth International Model United Nations",
    description:
      "Represented Angola on the UNESCO committee in Kuala Lumpur and led a bloc of 70 delegates working on digital education reform.",
    image: "/assets/honors/award-pdf-image-3.jpg",
    pdf: "/assets/honors/delegate-angola-unesco.pdf",
  },
  {
    title: "Best Presenter Award",
    issuer: "Inspirit AI",
    description:
      "Earned Best Presentation recognition for the 'Build Your Own ChatGPT Assistant' project through the Inspirit AI Scholars Program.",
    image: "/assets/honors/best-presenter-award.png",
  },
  {
    title: "Dean's List",
    issuer: "Penn State University",
    description:
      "Named to the Dean's List for academic achievement at Penn State.",
    image:
      "/assets/base44/b0e3ee36b_Penn-State-University-Logo-2015-present.png",
    imageDark: "/assets/base44/PennState-DarkMode.png",
  },
  {
    title: "SETMIND — Hackathon Winner",
    issuer: "Hoobit Hacks 2026",
    description:
      "Won Hoobit Hacks for a browser-based DJ workstation with live transition planning.",
    image: "/assets/base44/setmind-1.jpg",
    isWinner: true,
  },
  {
    title: "CriShirt — Hackathon Winner",
    issuer: "Summer Hackathon 2026",
    description:
      "Won recognition for CriShirt, an AI-curated custom apparel studio that turns a prompt into personalized clothing designs.",
    image: "/assets/base44/crishirt-1.jpg",
    isWinner: true,
  },
];

export default function Honors() {
  return (
    <>
      <Navbar />
      <main className="wrap study">
        <h1>Honors</h1>
        {[AWARDS, CERTIFICATIONS].map((list, i) => (
          <section className="recognition woven" key={i}>
            <h2>
              {i ? "Certificates and memberships" : "Awards and recognition"}
            </h2>
            {list.map((item) => (
              <details key={item.title}>
                <summary>
                  <span>{item.issuer}</span>
                  <strong>{item.title}</strong>
                </summary>
                <div>
                  <img loading="lazy" src={item.image} alt={item.title} />
                  <div>
                    <p>{item.description}</p>
                    <a className="inkLink" href={item.pdf || item.image}>
                      Open {item.pdf ? "document" : "image"} ↗
                    </a>
                  </div>
                </div>
              </details>
            ))}
          </section>
        ))}
      </main>
      <Footer />
    </>
  );
}
