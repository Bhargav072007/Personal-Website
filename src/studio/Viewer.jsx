import { studio } from "./flightSequence";
import { loadAircraft } from "./Cinema";
import { useState, useEffect, useRef } from "react";
import * as T from "three";
import { createModel } from "./models";
import { Pause, Play } from "lucide-react";
const captions = {
  benchmark:
    "256 encounters. Short columns mark 13 near misses, tall columns mark 5 losses of separation.",
  verres: "How VerRes traces a claim through a citation to the source passage.",
  lotus: "A woven study of the Arogí flower.",
  medal: "A radial weave around a chakra.",
  armillary: "A kinetic study of intersecting orbits.",
  knot: "A trefoil drawn with continuous filaments.",
  research: "Airbus A350 · Pencil study",
  flood:
    "Three optical modes and two sets of three couplers. Light pulses illustrate the paths.",
  setmind: "Two audio signals moving in and out of phase.",
  crishirt: "A woven border following a moving fabric surface.",
  aviationai:
    "Illustration of three passenger streams narrowing at a checkpoint.",
};
export default function Viewer({ project }) {
  const ref = useRef(null),
    api = useRef(null);
  const [focused, focus] = useState(false);
  const detail = useRef(false);
  const action =
    project.id === "benchmark"
      ? "Isolate failures"
      : project.id === "verres"
        ? "Stack pages"
        : project.id === "research"
          ? "Plan view"
          : null;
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
    if (failed || (project.id === "research" && !template)) return;
    let renderer;
    const canvas = ref.current;
    try {
      renderer = new T.WebGLRenderer({ canvas, alpha: true, antialias: true });
    } catch {
      fail(true);
      return;
    }
    const onLoss = () => fail(true);
    canvas.addEventListener("webglcontextlost", onLoss);
    const scene = new T.Scene(),
      cam = new T.PerspectiveCamera(38, 1, 0.1, 60);
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
    const { root, update } = createModel(project.id, template);
    const pivot = new T.Group();
    scene.add(pivot);
    pivot.add(root);
    if (
      [
        "verres",
        "benchmark",
        "lotus",
        "knot",
        "medal",
        "armillary",
        "research",
      ].includes(project.id)
    )
      scene.environment = studio();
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
    let level = 0;
    let yaw = 0,
      pitch = 0,
      tx = 0,
      ty = 0,
      drag;
    function rotate(x, y) {
      tx += x;
      ty = Math.min(1.35, Math.max(-1.35, ty + y));
      if (stop) render();
    }
    function down(e) {
      canvas.setPointerCapture(e.pointerId);
      drag = [e.clientX, e.clientY];
    }
    function move(e) {
      if (!drag) return;
      rotate((e.clientX - drag[0]) * 0.012, (e.clientY - drag[1]) * 0.009);
      drag = [e.clientX, e.clientY];
    }
    function up() {
      drag = null;
    }
    function keydown(e) {
      if (
        !["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home"].includes(
          e.key,
        )
      )
        return;
      e.preventDefault();
      if (e.key === "Home") {
        tx = ty = 0;
      }
      rotate(
        e.key === "ArrowLeft" ? -0.25 : e.key === "ArrowRight" ? 0.25 : 0,
        e.key === "ArrowUp" ? -0.2 : e.key === "ArrowDown" ? 0.2 : 0,
      );
    }
    const events = {
      pointerdown: down,
      pointermove: move,
      lostpointercapture: up,
      keydown,
    };
    for (const [k, f] of Object.entries(events)) canvas.addEventListener(k, f);
    const deck = canvas.closest("#featured");
    const embedded = !!canvas.closest(".objectView");
    let sweep = 0;
    function render() {
      yaw += (tx - yaw) * (stop ? 1 : 0.15);
      pitch += (ty - pitch) * (stop ? 1 : 0.15);

      const rect = canvas.getBoundingClientRect();
      const offset =
        stop || (deck && rect.top >= 0)
          ? 0
          : Math.max(
              -1,
              Math.min(
                1,
                (rect.top + rect.height / 2 - innerHeight / 2) / innerHeight,
              ),
            );
      level += ((detail.current ? 1 : 0) - level) * (stop ? 1 : 0.115);
      // Both directions use the same camera path. Stay still near the reading position.
      const travel = embedded
        ? Math.sign(offset) *
          T.MathUtils.smoothstep(Math.abs(offset), 0.105, 0.67)
        : 0;
      sweep += (travel - sweep) * (stop ? 1 : 0.16);
      const turn = project.id === "research" ? -0.5 : 0.95;
      pivot.rotation.set(
        pitch + 0.24 * sweep,
        yaw + turn * sweep,
        -0.24 * sweep,
        "YXZ",
      );
      pivot.scale.setScalar(1 - 0.33 * Math.abs(sweep));
      pivot.position.set(0.51 * sweep, 0.18 * sweep, 0);
      if (deck && !stop) {
        const arrival = Number(deck.style.getPropertyValue("--arrival"));
        pivot.rotation.y += arrival * 0.81;
        pivot.rotation.z += arrival * 0.62;
        pivot.scale.multiplyScalar(1 - 0.5 * arrival);
      }
      update(
        time,
        offset,
        level,
        detail.current && project.id === "benchmark" ? 0 : sweep,
      );
      cam.position.set(
        offset * 0.85,
        0.18 + offset,
        ["research", "flood"].includes(project.id)
          ? Math.max(
              5.75 + (project.id === "research" ? level * 3.8 : 0),
              8.95 / cam.aspect,
            )
          : project.id === "benchmark"
            ? Math.max(5.9, 7.2 / cam.aspect)
            : Math.max(5.6, 5.6 / cam.aspect),
      );
      cam.lookAt(0, 0, 0);
      renderer.render(scene, cam);
    }
    // Additive line work needs a dark ink when the page is light.
    const inks = [];
    root.traverse((o) => {
      if (o.material?.blending === T.AdditiveBlending) inks.push(o.material);
    });
    function recolor() {
      const light = !document.documentElement.classList.contains("dark");
      for (const ink of inks)
        ink.blending = light ? T.NormalBlending : T.AdditiveBlending;
      if (visible) render();
    }
    const themeObserver = new MutationObserver(recolor);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-brand-theme"],
    });
    recolor();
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
      if (visible && !deck?.hasAttribute("data-resting")) {
        render();
        if (!stop) frame = requestAnimationFrame(loop);
      }
    }
    api.current = (v) => {
      if (project.id === "research" && detail.current) tx = ty = 0;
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
    const playback = new MutationObserver(schedule);
    if (deck)
      playback.observe(deck, {
        attributes: true,
        attributeFilter: ["data-resting"],
      });
    size.observe(canvas);
    observer.observe(canvas);
    return () => {
      themeObserver.disconnect();
      playback.disconnect();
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
      for (const [k, f] of Object.entries(events))
        canvas.removeEventListener(k, f);
      scene.environment?.dispose();
      canvas.removeEventListener("webglcontextlost", onLoss);
      renderer.dispose();
      api.current = null;
    };
  }, [project, template, failed]);
  useEffect(() => {
    detail.current = focused;
    api.current?.(paused);
  }, [paused, focused, template]);
  if (failed)
    return (
      <img
        className="fallback"
        src={project.gallery[0]}
        alt={captions[project.id]}
      />
    );
  return (
    <figure className="stage">
      <canvas
        ref={ref}
        tabIndex={0}
        aria-label={
          captions[project.id] +
          " Drag or use arrow keys to rotate. Home resets the view."
        }
      />
      {action && (
        <button
          className="inspect"
          aria-pressed={focused}
          onClick={() => focus(!focused)}
        >
          {focused
            ? project.id === "benchmark"
              ? "All encounters"
              : project.id === "research"
                ? "Perspective"
                : "Separate pages"
            : action}
        </button>
      )}
      <button
        className="tools"
        onClick={() => set(!paused)}
        aria-label={paused ? "Play animation" : "Pause animation"}
      >
        {paused ? <Play /> : <Pause />}
      </button>
      <figcaption>
        {project.id === "benchmark" && focused
          ? "18 failures isolated. 13 near misses and 5 losses of separation."
          : captions[project.id]}
      </figcaption>
    </figure>
  );
}
