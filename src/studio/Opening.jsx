import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowUpRight, Pause, Play } from "lucide-react";
import { Stage } from "./Stage";
import "@fontsource/bodoni-moda/latin-400.css";
import "@fontsource/bodoni-moda/latin-400-italic.css";

const films = [
  {
    id: "research",
    path: "/research/rare-event-ranking",
    label: "Aviation",
    tag: "Featured research",
    title: (
      <>
        Quantum-Assisted
        <br />
        Assurance
      </>
    ),
    copy: "Ranking rare failures across 256 simulated aircraft encounters.",
    action: "Read the study",
  },
  {
    id: "flood",
    path: "/research/photonic-flood-prediction",
    gallery: ["/assets/projects/optics.png"],
    label: "Photonics",
    tag: "Flood intelligence",
    title: (
      <>
        Light and
        <br />
        rainfall
      </>
    ),
    copy: "Testing a photonic model on weather records from eight stations in India.",
    action: "Compare the models",
  },
  {
    id: "setmind",
    path: "/creations/setmind",
    gallery: ["/assets/projects/setmind-1.jpg"],
    label: "Sound",
    tag: "SETMIND",
    title: (
      <>
        The next
        <br />
        downbeat
      </>
    ),
    copy: "How two decks find the same pulse across different tempos and musical keys.",
    action: "Explore the mixer",
  },
];

export default function Opening() {
  const [tab, select] = useState(0);
  const [paused, pause] = useState(
    () => matchMedia("(prefers-reduced-motion:reduce)").matches,
  );
  const [ready, loaded] = useState(false);
  const canvas = useRef(null),
    controller = useRef(null),
    prefs = useRef({ paused, tab });
  const film = films[tab];
  useEffect(() => {
    prefs.current = { paused, tab };
    controller.current?.sync();
  }, [paused, tab]);
  useEffect(() => {
    let disposed = false;
    const node = canvas.current;
    import("./flightSequence")
      .then(async ({ startSequence, loadAircraft }) => {
        const template = await loadAircraft();
        if (disposed) return;
        controller.current = startSequence(
          node,
          prefs,
          template,
          () => loaded(true),
          () => loaded(false),
        );
      })
      .catch(() => loaded(false));
    return () => {
      disposed = true;
      controller.current?.destroy();
      controller.current = null;
    };
  }, []);
  return (
    <div className="opening">
      <div className="paperBackdrop" />
      <div className="nightBackdrop" />
      <div className="selvedge" aria-hidden="true" />
      <canvas
        ref={canvas}
        className={"flightLayer " + (ready ? "online" : "")}
        aria-hidden="true"
      />
      {!ready && (
        <div className={"still " + (tab ? "noJet" : "")} aria-hidden="true" />
      )}

      <section className="cover">
        <img
          alt="Bhargav Malluvajhula"
          src="/assets/bhargav-portrait.png"
          width="800"
          height="800"
          fetchPriority="high"
          className="coverPhoto"
        />
        <div className="identity">
          <h1 aria-label="Bhargav Malluvajhula">
            <svg viewBox="0 0 560 218" aria-hidden="true">
              <text
                x="0"
                y="85"
                textLength="360"
                lengthAdjust="spacingAndGlyphs"
              >
                Bhargav
              </text>
              <text
                x="0"
                y="181"
                textLength="526"
                lengthAdjust="spacingAndGlyphs"
              >
                Malluvajhula
              </text>
            </svg>
          </h1>
          <p>I study rare failures in autonomous flight.</p>
          <button
            onClick={() =>
              document
                .getElementById("featured")
                .scrollIntoView({ behavior: paused ? "instant" : "smooth" })
            }
          >
            Explore my work <ArrowDown />
          </button>
        </div>
      </section>
      <section className="flightDeck" id="featured" aria-label="Selected work">
        {tab !== 0 && (
          <div className="alternateFilm">
            <Stage project={film} />
          </div>
        )}
        <div key={film.id} className="deckCopy" aria-live="polite">
          <span>{film.tag}</span>
          <h2>{film.title}</h2>
          <p>{film.copy}</p>
          <Link to={film.path}>
            {film.action}
            <ArrowUpRight />
          </Link>
        </div>
        <div className="filmNav" role="group" aria-label="Select a project">
          {films.map((f, i) => (
            <button
              key={f.id}
              aria-pressed={tab === i}
              onClick={() => select(i)}
            >
              {f.label}
            </button>
          ))}
        </div>
      </section>
      {ready && tab === 0 && (
        <button
          className="stopFilm"
          aria-label={paused ? "Play animation" : "Pause animation"}
          onClick={() => pause(!paused)}
        >
          {paused ? <Play size={16} /> : <Pause size={16} />}
        </button>
      )}
    </div>
  );
}
