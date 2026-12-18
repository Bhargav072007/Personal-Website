import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Featured, Showcase } from "../studio/Work";
import { ArrowDown } from "lucide-react";
export default function Home() {
  return (
    <>
      <Navbar />
      <main className="wrap">
        <section className="intro">
          <div className="portrait">
            <img
              src="/assets/base44/51fc701c8_1775783839100.png"
              fetchPriority="high"
              alt="Bhargav Malluvajhula on campus"
            />
          </div>
          <h1>
            <svg
              viewBox="0 0 960 370"
              role="img"
              aria-label="Bhargav Malluvajhula"
            >
              {[0, 1].map((i) => (
                <g key={i} className={i ? "over" : ""}>
                  <text
                    x="0"
                    y="161"
                    textLength="584"
                    lengthAdjust="spacingAndGlyphs"
                  >
                    BHARGAV
                  </text>
                  <text
                    x="0"
                    y="330"
                    textLength="900"
                    lengthAdjust="spacingAndGlyphs"
                  >
                    MALLUVAJHULA
                  </text>
                </g>
              ))}
            </svg>
          </h1>
          <p>
            I study rare failures in autonomous flight at Penn State.
            <br />I also founded The Arogí Foundation.
          </p>
          <button
            className="inkLink"
            onClick={() =>
              document
                .getElementById("featured")
                .scrollIntoView({
                  behavior: matchMedia("(prefers-reduced-motion:reduce)")
                    .matches
                    ? "instant"
                    : "smooth",
                })
            }
          >
            Explore my work <ArrowDown />
          </button>
        </section>
        <Featured />
        <Showcase />
      </main>
      <Footer />
    </>
  );
}
