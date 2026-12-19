import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { BIRTHDAYS_CELEBRATED } from "../data/site";
import "./interlace.css";

// One gold or saffron filament for every birthday. Group by colour so the
// browser draws only two paths even as the foundation's count grows.
const threads = ["", ""];
for (let i = 0; i < BIRTHDAYS_CELEBRATED; i++) {
  const angle = (2 * Math.PI * i) / BIRTHDAYS_CELEBRATED;
  const r = 600 + 92 * Math.cos(12 * angle);
  const point = (l, b = 0) =>
    [720 + l * Math.cos(angle + b), 365 + l * Math.sin(angle + b)]
      .map((n) => n.toFixed(2))
      .join(" ");
  threads[Number(i % 5 === 0)] +=
    "M" + point(402) + "Q" + point(r) + " " + point(r + 180, 0.22);
}

export default function Interlace({ paused }) {
  const hero = useRef(null);
  useEffect(() => {
    if (paused) return;
    const el = hero.current;
    let frame = 0,
      x = 0,
      y = 0,
      tx = 0,
      ty = 0;
    function paint() {
      frame = 0;
      x += (tx - x) * 0.1;
      y += (ty - y) * 0.1;
      const rect = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -rect.top / rect.height));
      el.style.setProperty("--rise", String(p));
      el.style.setProperty("--turn", String(x));
      el.style.setProperty("--tilt", String(y));
      if (Math.abs(tx - x) + Math.abs(ty - y) > 0.002) schedule();
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(paint);
    }
    function move(e) {
      if (e.pointerType !== "mouse") return;
      tx = e.clientX / window.innerWidth - 0.5;
      ty = e.clientY / window.innerHeight - 0.5;
      schedule();
    }
    function reset() {
      tx = ty = 0;
      schedule();
    }
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", reset);
    window.addEventListener("scroll", schedule, { passive: true });
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", reset);
      window.removeEventListener("scroll", schedule);
    };
  }, [paused]);
  return (
    <section
      ref={hero}
      className="interlace"
      data-motion={paused ? "off" : "on"}
      aria-labelledby="signature-title"
    >
      <div className="portraitStage">
        <div className="silkFlight" aria-hidden="true">
          <img src="/assets/flight-silk.webp" fetchPriority="high" alt="" />
          <svg
            viewBox="0 0 1440 720"
            preserveAspectRatio="none"
            fill="none"
            stroke="#ffd999"
          >
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <path
                className="lightPass"
                key={i}
                opacity="0"
                pathLength="1"
                strokeWidth={i === 0 ? 2 : 0.85}
                d={`M570 ${320 + i * 7} C740 ${218 + i * 10} 798 ${423 + i * 13} 961 ${358 + i * 7} S1250 ${184 + i * 9} 1405 111`}
              />
            ))}
          </svg>
        </div>
        <div className="silkLotus" aria-hidden="true">
          <img src="/assets/lotus-silk.webp" fetchPriority="high" alt="" />
          <svg viewBox="0 0 1440 720" fill="none" strokeWidth=".7">
            <path d={threads[0]} stroke="#ff7712" opacity=".23" />
            <path d={threads[1]} stroke="#ffc367" opacity=".31" />
          </svg>
        </div>
        <div className="veil" />
        <img
          className="portrait"
          src="/assets/bhargav-portrait.png"
          alt="Bhargav Malluvajhula"
          width="800"
          height="800"
          fetchPriority="high"
        />
        <div className="portraitShade" />
        <h1 id="signature-title" aria-label="Bhargav Malluvajhula">
          <svg className="wideName" viewBox="0 0 1440 214" aria-hidden="true">
            <text
              x="60"
              y="153"
              textLength="515"
              lengthAdjust="spacingAndGlyphs"
            >
              Bhargav
            </text>
            <text
              x="604"
              y="153"
              textLength="768"
              lengthAdjust="spacingAndGlyphs"
            >
              Malluvajhula
            </text>
          </svg>
          <svg className="narrowName" viewBox="0 0 400 143" aria-hidden="true">
            <text
              x="71"
              y="57"
              textLength="258"
              lengthAdjust="spacingAndGlyphs"
            >
              Bhargav
            </text>
            <text
              x="20"
              y="121"
              textLength="357"
              lengthAdjust="spacingAndGlyphs"
            >
              Malluvajhula
            </text>
          </svg>
        </h1>
      </div>
      <div className="introLine">
        <p>
          I study rare failures in flight and lead{" "}
          <Link to="/creations/arogi-foundation">The Arogí Foundation.</Link>
        </p>
        <Link to="/research">
          Research <ArrowUpRight />
        </Link>
        <button
          onClick={() =>
            document
              .getElementById("featured")
              ?.scrollIntoView({ behavior: paused ? "instant" : "smooth" })
          }
        >
          Explore my work <ArrowDown />
        </button>
      </div>
    </section>
  );
}
