import { useRef, useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";
export default function Ribbon() {
  const ref = useRef(null);
  const [paused, set] = useState(
    () => matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const phase = useRef(0);
  useEffect(() => {
    const group = ref.current,
      { sin, cos, PI } = Math;
    function path(c, w, o) {
      let p = document.createElementNS("http://www.w3.org/2000/svg", "path");
      for (let [k, v] of Object.entries({
        fill: "none",
        stroke: c,
        "stroke-width": w,
        opacity: o,
      }))
        p.setAttribute(k, v);
      group.append(p);
      return p;
    }
    const threads = Array.from({ length: 101 }, (_, i) => {
      let a = i * 0.01,
        l = 0.5 + 0.5 * sin(a * PI * 3);
      return path(
        "rgb(" +
          (97 + 157 * l) +
          "," +
          (22 + 87 * l) +
          "," +
          (4 + 30 * l) +
          ")",
        2.4,
        1,
      );
    });
    const trim = [
      path("#ffd486", 1, 0.75),
      path("#ffd486", 1, 0.75),
      path("#ffdaa3", 1, 0.63),
      path("#ffdaa3", 1, 0.63),
    ];
    let time = phase.current,
      last = 0;
    function paint(t) {
      let points = [];
      for (let i = 0; i <= 180; i++) {
        let x = 670 + i * 4,
          u = (x - 1220) / 240,
          theta = 1.58 * u + 0.21 * sin(t);
        let y = 866 - 64 * u + 13 * sin(u * 2.7) + 9 * sin(t + u);
        let width = 66 + 13 * u;
        points.push([x, y, width * sin(theta), width * cos(theta)]);
      }
      function project(i, v) {
        let [x, y, h, z] = points[i],
          s = 1750 / (1750 - z * v);
        return (
          (1100 + (x - 1100) * s).toFixed(1) +
          " " +
          (865 + (y - 865 + h * v) * s).toFixed(1)
        );
      }
      threads.forEach((p, j) => {
        let d = "";
        for (let i = 0; i <= 180; i += 3)
          d += (i ? "L" : "M") + project(i, j / 50 - 1);
        p.setAttribute("d", d);
      });
      trim.forEach((p, j) => {
        let d = "";
        for (let i = 0; i <= 180; i++) {
          let v =
            j === 0
              ? -0.94
              : j === 1
                ? -0.62
                : -0.78 +
                  (j === 2 ? 1 : -1) * 0.135 * (1 - Math.abs((i % 12) - 6) / 3);
          d += (i ? "L" : "M") + project(i, v);
        }
        p.setAttribute("d", d);
      });
    }
    let frame,
      offset = 0,
      target = 0;
    const move = (e) => {
      const rect = group.getBoundingClientRect();
      target = ((e.clientX - rect.left) / rect.width - 0.5) * 3;
    };
    const leave = () => {
      target = 0;
    };
    function step(now) {
      if (now - last > 34) {
        time += Math.min(now - last, 60) * 0.00088;
        offset += (target - offset) * 0.09;
        paint(time + offset);
        last = now;
      }
      frame = requestAnimationFrame(step);
    }
    paint(time);
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting && !paused) frame = requestAnimationFrame(step);
    });
    observer.observe(group);
    group.onpointermove = move;
    group.onpointerleave = leave;
    return () => {
      phase.current = time;
      observer.disconnect();
      cancelAnimationFrame(frame);
      group.replaceChildren();
      group.onpointermove = null;
      group.onpointerleave = null;
    };
  }, [paused]);
  return (
    <>
      <svg
        className="silk"
        ref={ref}
        viewBox="700 750 680 360"
        aria-hidden="true"
      />
      <button
        className="ribbonToggle"
        aria-label={paused ? "Animate ribbon" : "Pause ribbon"}
        onClick={() => set(!paused)}
      >
        {paused ? <Play size={17} /> : <Pause size={17} />}
      </button>
    </>
  );
}
