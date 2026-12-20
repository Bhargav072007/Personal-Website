import { lazy, Suspense, useRef, useEffect } from "react";
import { dusk, switchEdition } from "./edition";
import "./welcome.css";
const Edition = lazy(() =>
  dusk ? import("./DuskApp") : import("./classic/ClassicApp"),
);
function Welcome() {
  const dialog = useRef(null);
  useEffect(() => {
    if (dusk || new URLSearchParams(location.search).has("mode")) return;
    try {
      if (sessionStorage.getItem("bm-welcome")) return;
    } catch {
      /* storage disabled */
    }
    dialog.current.showModal();
  }, []);
  function remember() {
    try {
      sessionStorage.setItem("bm-welcome", "seen");
    } catch {
      /* storage disabled */
    }
  }
  function dismiss() {
    remember();
    dialog.current.close();
  }
  return (
    <dialog
      className="welcome"
      ref={dialog}
      aria-labelledby="try-title"
      onCancel={remember}
      onClick={(e) => {
        if (e.target === dialog.current) dismiss();
      }}
    >
      <div>
        <div className="invitation">
          <button aria-label="Close" onClick={dismiss}>
            ×
          </button>
        </div>
        <div className="inviteCopy">
          <h2 id="try-title">Try GTA VI mode</h2>
          <p>
            Explore Penn State at dusk, take the controls of an A350 and replay
            my flight research.
          </p>
          <div>
            <a href={switchEdition()} onClick={remember}>
              Try the new design ↗
            </a>
            <button onClick={dismiss}>
              Stay with Classic
            </button>
          </div>
        </div>
      </div>
    </dialog>
  );
}
export default function Portfolio() {
  return (
    <Suspense fallback={null}>
      <svg
        width="0"
        height="0"
        style={{ position: "absolute" }}
        aria-hidden="true"
      >
        <defs>
          <filter id="logo-ink" colorInterpolationFilters="sRGB">
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  -4 -4 -4 0 3.1"
            />
            <feComposite in2="SourceGraphic" operator="atop" />
          </filter>
        </defs>
      </svg>
      <Edition />
      {!dusk && <Welcome />}
    </Suspense>
  );
}
