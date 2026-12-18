import Trace from "./Trace";
import { Stage } from "./Stage";
import Experiment from "./Experiment";
import { Notes } from "./Chapters";
import Circuit from "./Circuit";
import { useState, useEffect } from "react";
import { Link, useParams, Navigate } from "react-router-dom";
import {
  ArrowUpRight,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { work } from "./projects";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Ribbon from "./Ribbon";
export function Featured() {
  return (
    <section id="featured">
      <Ribbon />
      <div>
        <span>Featured research</span>
        <h2>
          Quantum-Assisted
          <br />
          Assurance
        </h2>
        <p>
          A supervised model found nearly every failure in a simulated
          benchmark. Did the quantum circuit help?
        </p>
        <Link to="/research">
          Explore the paper <ArrowUpRight />
        </Link>
      </div>
    </section>
  );
}
export function Showcase({ all = false }) {
  const [filter, filterBy] = useState("All");
  const sets = {
    All: work.map((p) => p.id),
    Research: ["research", "flood", "guidebot"],
    Software: ["nocap", "setmind", "venue", "crishirt", "aviationai"],
    Community: ["arogi", "mun"],
  };
  const list = work.filter((p) => sets[filter].includes(p.id));
  const [index, select] = useState(0);
  const p = list[index],
    Tag = all ? "h1" : "h2";
  return (
    <section className="showcase">
      <Tag>{all ? "Work" : "Selected work"}</Tag>
      <div className="categories">
        {Object.keys(sets).map((k) => (
          <button
            aria-pressed={filter === k}
            onClick={() => {
              select(0);
              filterBy(k);
            }}
            key={k}
          >
            {k}
          </button>
        ))}
      </div>
      <div className="showGrid">
        <div>
          {list.map((item, i) => (
            <button
              key={item.id}
              aria-pressed={i === index}
              onClick={() => select(i)}
            >
              {item.title}
              <ArrowRight />
            </button>
          ))}
        </div>
        <div className="previewPane">
          <Stage project={p} />
          <div className="caption" aria-live="polite">
            <p>{p.question}</p>
            <Link className="inkLink" to={p.path}>
              Explore {p.title} <ArrowUpRight />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
function Results() {
  const [cold, set] = useState(false);
  /** @type {Array<[string,number,number]>} */
  const data = cold
    ? [
        ["Hybrid ranker", 3.7, 4.3],
        ["Teacher only", 6.1, 2.5],
        ["Adaptive search", 6.5, 2.2],
        ["Uniform sampling", 4.2, 1.1],
      ]
    : [
        ["Hybrid ranker", 17.9, 0.3],
        ["Teacher only", 16.6, 1.2],
      ];
  return (
    <section className="results woven">
      <h2>What changes without prior labels?</h2>
      <p>
        There are 18 failures to find. Switch the training conditions to see how
        many fall within the first 50 evaluations.
      </p>
      <div className="switches">
        <button aria-pressed={!cold} onClick={() => set(false)}>
          Prior labels
        </button>
        <button aria-pressed={cold} onClick={() => set(true)}>
          Cold start
        </button>
      </div>
      <div aria-live="polite">
        {data.map(([label, n, sd]) => (
          <div className="bar" key={label}>
            <span>{label}</span>
            <i>
              <b style={{ width: (n / 18) * 100 + "%" }} />
            </i>
            <strong>
              {n} ± {sd}
            </strong>
          </div>
        ))}
        <small>
          Failures found out of 18, mean ± standard deviation over ten seeds
          (42–51). The chart separates full-grid training from cold-start runs.
        </small>
        <p>
          {cold
            ? "Starting with five random evaluations and charging them to the same budget reversed the comparison. The hybrid ranker found 2.4 fewer failures on average than its quantum-free counterpart."
            : "The teacher had seen all 256 labels. The student also started with known failures. These are ranking results, and the cost of obtaining those labels sits outside the 50 evaluations."}
        </p>
      </div>
      <h3>Where the gains came from</h3>
      <p>
        With prior labels, the hybrid model found 17.9 failures on average. With
        the same 50 evaluations and no prior labels, it found 3.7. The teacher
        alone found 6.1 under that constraint.
      </p>
      <p>
        Supervision explained the strongest results. On held-out labels the
        learned model still beat random sampling, but the circuit improved
        discovery area on only six of ten splits. A separate eight-qubit search
        averaged 3.5 failures with 400 simulator calls. Uniform sampling found
        4.2 with 50 distinct evaluations.
      </p>
      <p>
        This experiment found no unique quantum advantage. Its small, structured
        grid cannot establish how these methods would scale to real flights.
      </p>
    </section>
  );
}
function Details({ p }) {
  const [step, choose] = useState(0),
    [image, go] = useState(0);
  const next = work[(work.indexOf(p) + 1) % work.length];
  useEffect(() => {
    document.title = p.title + " — Bhargav Malluvajhula";
    return () => {
      document.title = "Bhargav Malluvajhula";
    };
  }, [p]);
  return (
    <main className="wrap study">
      <Link to="/creations">← All work</Link>
      <h1>{p.title}</h1>
      {p.id === "research" && (
        <aside className="citation">
          <strong>IEEE ICTAI 2026</strong>
          <div>
            <h3>
              Do Hybrid Quantum Components Improve Rare-Event Failure Ranking? A
              Controlled Evaluation with Mechanism and Budget Controls
            </h3>
            <span>Sri Bhargav Malluvajhula and Mahfuza Farooque</span>
          </div>
        </aside>
      )}
      <div className="studyIntro">
        <div>
          <h2>{p.question}</h2>
          <p>{p.story}</p>
          {p.id === "research" && (
            <p>
              I led this project at Penn State with Prof. Mahfuza Farooque. Our
              paper was accepted at IEEE ICTAI 2026. The quantum calculations
              run during testing. Flight software stays classical.
            </p>
          )}
        </div>
        <Stage project={p} />
      </div>
      {p.id === "research" && <Experiment />}
      <section className="process woven">
        <h2>
          {p.id === "research"
            ? "How the ranking works"
            : p.id === "arogi"
              ? "Inside the foundation"
              : p.id === "mun"
                ? "Behind the conference"
                : "How it works"}
        </h2>
        <div className="flow">
          {p.steps.map((s, i) => (
            <button key={s} onClick={() => choose(i)} aria-pressed={step === i}>
              {s}
              {i < p.steps.length - 1 && <ArrowRight />}
            </button>
          ))}
        </div>
        <p aria-live="polite">{p.notes[step]}</p>
        {p.id === "research" && <Circuit />}
      </section>
      {p.id === "research" && <Results />}
      <Notes id={p.id} />
      {p.id === "research" && <Trace />}
      <div className="sources">
        {[
          [p.linkLabel, p.link],
          [p.youtubeLinkLabel, p.youtubeLink],
          [p.pdfLabel, p.pdfLink],
          ["Project pitch", p.pdfLink2],
        ].map(
          ([label, url]) =>
            url && (
              <a
                key={url}
                className="inkLink"
                href={url}
                target="_blank"
                rel="noreferrer"
              >
                {label} ↗
              </a>
            ),
        )}
      </div>
      {(p.gallery.length > 1 ||
        !["venue", "nocap", "guidebot"].includes(p.id)) && (
        <div className="gallery">
          <img
            loading="lazy"
            src={p.gallery[image]}
            alt={p.title + " project image " + (image + 1)}
          />
          {p.gallery.length > 1 && (
            <div>
              <button
                aria-label="Previous image"
                onClick={() =>
                  go((image + p.gallery.length - 1) % p.gallery.length)
                }
              >
                <ChevronLeft />
              </button>
              {image + 1} / {p.gallery.length}
              <button
                aria-label="Next image"
                onClick={() => go((image + 1) % p.gallery.length)}
              >
                <ChevronRight />
              </button>
            </div>
          )}
        </div>
      )}
      <Link className="next" to={next.path}>
        Next project <span>{next.title} ↗</span>
      </Link>
    </main>
  );
}
export function Study({ research }) {
  const { id } = useParams(),
    p = research ? work[0] : work.find((item) => item.id === id);
  if (!p) return <Navigate to="/creations" replace />;
  return (
    <>
      <Navbar />
      <Details key={p.id} p={p} />
      <Footer />
    </>
  );
}
