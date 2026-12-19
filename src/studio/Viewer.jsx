import { loadAircraft } from "./Cinema";
import { useState, useEffect, useRef } from "react";
import * as T from "three";
import { createModel } from "./models";
import { Pause, Play } from "lucide-react";
const captions = {
  research: "Airbus A350 in flight",
  flood: "Three optical modes and two sets of three couplers. Light pulses illustrate the paths.",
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
  const [template, loaded] = useState(null);
  useEffect(() => {
    if (project.id !== "research") return;
    let active = true;
    loadAircraft()
      .then((model) => {
        if (active) loaded(model);
      })
      .catch(() => {
        if (active) fail(true);
      });
    return () => {
      active = false;
    };
  }, [project]);
  useEffect(() => {
    if (project.id === "research" && !template) return;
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
    const { root, update } = createModel(project.id, template);
    scene.add(root);
    const key = new T.DirectionalLight(0xfff5dd, 3.4),
      rim = new T.DirectionalLight(0xff812f, 5.2),
      edge = new T.DirectionalLight(0x91cbff, 3);
    key.position.set(-3, 5, 4);
    rim.position.set(0, 1, -4);
    edge.position.set(4, 2, 0);
    scene.add(key, rim, edge, new T.HemisphereLight(0xfff5e8, 0x94492c, 1.44));
    scene.fog = new T.FogExp2(0x101010, 0.043);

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
      update(time, offset);
      cam.position.set(
        offset * 0.85,
        0.18 + offset,
        ["research", "flood"].includes(project.id)
          ? Math.max(5.75, 8.95 / cam.aspect)
          : 5.6,
      );
      cam.lookAt(0, 0, 0);
      renderer.render(scene, cam);
    }
    function loop(now) {
      if (now - last > 0) {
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
          if (o instanceof T.InstancedMesh) o.dispose();
          o.geometry.dispose();
          o.material.map?.dispose();
          o.material.dispose();
        }
      });
      renderer.dispose();
      api.current = null;
    };
  }, [project, template]);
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
