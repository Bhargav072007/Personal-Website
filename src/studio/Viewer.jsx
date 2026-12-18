import { useState, useEffect, useRef } from "react";
import * as T from "three";
import { createModel } from "./models";
import { Pause, Play } from "lucide-react";
const captions = {
  research:
    "Two flight paths at different altitudes. Illustrative geometry, with vertical separation exaggerated.",
  setmind: "Two audio signals moving in and out of phase.",
  crishirt: "A woven border following a moving fabric surface.",
  aviationai:
    "Illustration of three passenger streams narrowing at a checkpoint.",
};
export default function Viewer({ project }) {
  const ref = useRef(null),
    api = useRef(null);
  const [failed, fail] = useState(false);
  const [paused, set] = useState(
    () => matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  useEffect(() => {
    let renderer;
    const canvas = ref.current;
    try {
      renderer = new T.WebGLRenderer({ canvas, alpha: true, antialias: true });
    } catch {
      fail(true);
      return;
    }
    const scene = new T.Scene(),
      cam = new T.PerspectiveCamera(38, 1, 0.1, 60);
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
    const { root, update } = createModel(project.id);
    scene.add(root);
    let time = 0,
      last = 0,
      frame,
      visible = false,
      stop = paused;
    function render() {
      const rect = canvas.getBoundingClientRect();
      const offset = stop
        ? 0
        : Math.max(
            -1,
            Math.min(
              1,
              (rect.top + rect.height / 2 - innerHeight / 2) / innerHeight,
            ),
          );
      update(time);
      cam.position.set(offset * 1.5, 0.18 + offset, 5.6);
      cam.lookAt(0, 0, 0);
      renderer.render(scene, cam);
    }
    function loop(now) {
      if (now - last > 32) {
        time += Math.min(now - last, 60) * 0.001;
        last = now;
        render();
      }
      frame = requestAnimationFrame(loop);
    }
    function schedule() {
      cancelAnimationFrame(frame);
      if (visible) {
        render();
        if (!stop) frame = requestAnimationFrame(loop);
      }
    }
    api.current = (v) => {
      stop = v;
      schedule();
    };
    const size = new ResizeObserver(() => {
      const w = canvas.clientWidth,
        h = canvas.clientHeight;
      if (!w || !h) return;
      cam.aspect = w / h;
      cam.updateProjectionMatrix();
      renderer.setSize(w, h, false);
      render();
    });
    const observer = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      schedule();
    });
    size.observe(canvas);
    observer.observe(canvas);
    return () => {
      observer.disconnect();
      size.disconnect();
      cancelAnimationFrame(frame);
      scene.traverse((o) => {
        if (o instanceof T.Mesh || o instanceof T.Line) {
          o.geometry.dispose();
          o.material.dispose();
        }
      });
      renderer.dispose();
      api.current = null;
    };
  }, [project]);
  useEffect(() => api.current?.(paused), [paused]);
  if (failed)
    return (
      <img className="fallback" src={project.gallery[0]} alt={project.title} />
    );
  return (
    <figure className="stage">
      <canvas ref={ref} aria-label={captions[project.id]} />
      <button
        className="tools"
        onClick={() => set(!paused)}
        aria-label={paused ? "Play animation" : "Pause animation"}
      >
        {paused ? <Play /> : <Pause />}
      </button>
      <figcaption>{captions[project.id]}</figcaption>
    </figure>
  );
}
