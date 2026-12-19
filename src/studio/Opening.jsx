import MetricsSection from "../components/MetricsSection";
import AffiliationsStrip from "../components/AffiliationsStrip";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ArrowDown } from "lucide-react";
import { ObjectView } from "./Edition";
import { PERSON } from "@/data/site";
import "./interlace.css";
import "@fontsource/anton/latin-400.css";
import "@fontsource/bodoni-moda/latin-400.css";
import "@fontsource/bodoni-moda/latin-400-italic.css";

const films = [
  {
    id: "research",
    label: "Aviation",
    path: "/research#study",
    title: (
      <>
        Too close
        <br />
        <em>to fly?</em>
      </>
    ),
    copy: "In 256 simulated aircraft encounters, 18 failed the separation checks. Could a quantum circuit find them sooner?",
    action: "Read the study",
  },
  {
    id: "flood",
    label: "Photonics",
    path: "/research#photonics",
    title: (
      <>
        Light and
        <br />
        <em>rainfall</em>
      </>
    ),
    copy: "Testing a photonic model on weather records from eight stations in India.",
    action: "Compare the models",
  },
  {
    id: "setmind",
    label: "Sound",
    path: "/creations/setmind",
    title: (
      <>
        The next
        <br />
        <em>downbeat</em>
      </>
    ),
    copy: "How two decks find the same pulse across different tempos and musical keys.",
    action: "Explore the mixer",
  },
];

export default function Opening() {
  const [tab, select] = useState(0),
    film = films[tab];
  const story = useRef(null);
  const [count, startCount] = useState(false);
  useEffect(() => {
    const el = story.current,
      hero = el.querySelector(".duskHero"),
      impact = el.querySelector(".impactRoll"),
      flight = el.nextElementSibling.querySelector("#featured");
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0,
      started = false;
    const ease = (a, b, t) => {
      const x = Math.min(1, Math.max(0, (t - a) / (b - a)));
      return x * x * (3 - 2 * x);
    };
    function update() {
      frame = 0;
      const rect = el.getBoundingClientRect(),
        w = rect.width,
        h = hero.offsetHeight;
      const p = reduce.matches
        ? 0
        : Math.max(0, Math.min(1, -rect.top / Math.max(1, rect.height - h)));
      const m = ease(0.08, 0.56, p);
      const size = w * (w < h ? 0.96 : 0.64) * Math.pow(110, 1 - m);
      // Scale around a point inside the downstroke of the M.
      hero.style.setProperty("--visible", p >= 0.7 ? "hidden" : "visible");
      hero.style.maskImage =
        p > 0.2 && p < 0.71 ? 'url("/assets/bm-window.svg")' : "none";
      hero.style.maskSize = p > 0.2 && p < 0.71 ? size + "px auto" : "auto";
      hero.style.maskPosition =
        w / 2 -
        size * (0.483 + 0.017 * m) +
        "px " +
        (h / 2 - size * (0.198 + 0.069 * m)) +
        "px";
      hero.style.opacity = 1 - ease(0.545, 0.7, p);
      hero.style.setProperty("--portrait", 1 - ease(0.18, 0.405, p));
      hero.style.setProperty("--copy", 1 - ease(0.035, 0.23, p));
      hero.style.setProperty("--glow", ease(0.25, 0.51, p) * 0.69);
      hero.style.setProperty("--drift", m * 6 + "%");
      if (!started && (reduce.matches || p > 0.65)) {
        started = true;
        startCount(true);
      }
      impact.style.opacity = reduce.matches ? 1 : ease(0.62, 0.92, p);
      flight.style.setProperty(
        "--arrival",
        reduce.matches
          ? 0
          : Math.min(
              1,
              Math.max(0, flight.getBoundingClientRect().top / innerHeight),
            ),
      );

      hero.inert = p > 0.23;
      impact.inert = !reduce.matches && p < 0.72;
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const size = new ResizeObserver(schedule);
    size.observe(el);
    update();
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule);
    reduce.addEventListener("change", schedule);
    return () => {
      size.disconnect();
      removeEventListener("scroll", schedule);
      removeEventListener("resize", schedule);
      reduce.removeEventListener("change", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);
  function explore() {
    const el = story.current,
      reduce = matchMedia("(prefers-reduced-motion:reduce)").matches;
    const target = el.querySelector(".impactRoll");
    window.scrollTo({
      top: scrollY + el.getBoundingClientRect().bottom - target.offsetHeight,
      behavior: reduce ? "instant" : "smooth",
    });
  }
  return (
    <>
      <div className="duskStory" ref={story}>
        <div className="duskPin">
          <section className="duskHero" aria-label="Bhargav Malluvajhula">
            <div className="duskCampus" />
            <img
              className="duskPortrait"
              src="/assets/bhargav-portrait.png"
              fetchPriority="high"
              alt="Bhargav Malluvajhula"
            />
            <div className="duskShade" />
            <div className="duskIntro">
              <h1>
                Bhargav <span>Malluvajhula</span>
              </h1>
              <p>
                I study rare failures in autonomous flight at Penn&nbsp;State
                and lead{" "}
                <Link to="/creations/arogi-foundation">
                  The Arogí Foundation.
                </Link>
              </p>
            </div>
            <div className="duskActions">
              <button onClick={explore}>
                <ArrowDown /> Explore my work
              </button>
              <a href={"mailto:" + PERSON.email}>
                Get in touch <ArrowUpRight />
              </a>
            </div>
          </section>
          <div className="impactRoll">
            {count && <MetricsSection />}
            <AffiliationsStrip />
          </div>
        </div>
      </div>
      <div className="duskPin projectReel">
        <section
          id="featured"
          className="flightDeck"
          aria-label="Featured work"
        >
          <div className="filmCopy" key={film.id} aria-live="polite">
            <h2>{film.title}</h2>
            <p>{film.copy}</p>
            <Link className="jump" to={film.path}>
              {film.action}
              <ArrowUpRight />
            </Link>
          </div>
          <ObjectView name={film.id} title={film.label} />
          <div
            className="filmSwitch"
            role="group"
            aria-label="Select a project"
          >
            {films.map((f, i) => (
              <button
                key={f.id}
                aria-pressed={i === tab}
                onClick={() => select(i)}
              >
                {f.label}
              </button>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
