import Circuit from "./Circuit";
import { lazy, Suspense, useState, useEffect, useRef } from "react";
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
const Viewer = lazy(() => import("./Viewer"));
function Stage({ project }) {
  const ref = useRef(null),
    [show, set] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          set(true);
          io.disconnect();
        }
      },
      { rootMargin: "250px" },
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return (
    <div className="stageShell" ref={ref}>
      <Suspense
        fallback={<img className="fallback" src={project.gallery[0]} alt="" />}
      >
        {show &&
          (["arogi", "mun"].includes(project.id) ? (
            <img
              className="documentary"
              key={project.id}
              src={project.gallery[project.id === "arogi" ? 1 : 0]}
              alt={project.title}
            />
          ) : (
            <Viewer key={project.id} project={project} />
          ))}
      </Suspense>
    </div>
  );
}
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
          See the experiment <ArrowUpRight />
        </Link>
      </div>
    </section>
  );
}
export function Showcase({ all = false }) {
  const list = all ? work : work.slice(1);
  const [index, select] = useState(0);
  const p = list[index],
    Tag = all ? "h1" : "h2";
  return (
    <section className="showcase">
      <Tag>{all ? "Work" : "Selected work"}</Tag>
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
        <Stage project={p} />
      </div>
      <div className="caption" aria-live="polite">
        <p>{p.question}</p>
        <Link className="inkLink" to={p.path}>
          Explore {p.title} <ArrowUpRight />
        </Link>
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
          (42–51). Figure 11 of the study.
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
      <div className="studyIntro">
        <div>
          <h2>{p.question}</h2>
          <p>{p.story}</p>
          {p.id === "research" && (
            <p>
              Research lead at Penn State, supervised by Prof. Mahfuza Farooque.
              The quantum calculations run during testing. Flight software stays
              classical.
            </p>
          )}
        </div>
        <Stage project={p} />
      </div>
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
