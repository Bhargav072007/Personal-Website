import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

// One viewport-sized drawing surface. Each curve begins and ends at an
// actual element, so the weave follows reflow, font loading and zoom.
export default function Flow() {
  const ref = useRef(null);
  const { pathname } = useLocation();
  useEffect(() => {
    const canvas = ref.current,
      main = canvas.parentElement;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const home = pathname === "/";
    const find = (selector) => main.querySelector(selector);
    const plane = find("#featured"),
      grid = find(".insight .objectView"),
      work = find(".showcase"),
      community = find("#community"),
      directory = find(".directory");
    const getModel = () => find(".objectView") || find(".bio .glass-media");
    if (!getModel()) return;
    let frame = 0,
      w = 0,
      h = 0,
      ratio = 1,
      ink;
    function resize() {
      w = document.documentElement.clientWidth;
      h = innerHeight;
      ratio = Math.min(1.5, devicePixelRatio);
      canvas.width = w * ratio;
      canvas.height = h * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      schedule();
    }
    function color() {
      ink = getComputedStyle(canvas).color;
      schedule();
    }
    function draw() {
      frame = 0;
      ctx.clearRect(0, 0, w, h);
      const small = w <= 930;
      const { sin, cos } = Math;
      // Two cubic curves meet at a narrow waist. Opposite control offsets
      // reverse the order of the strands at the crossing.
      function weave(start, end, from, to, side, strength = 1) {
        const span = end - start;
        if (start >= h || end <= 0 || span < 1) return;
        const p = reduce.matches
          ? 0.5
          : Math.min(1, Math.max(0, (h * 0.6 - start) / span));
        const phase = (p - 0.5) * 2.6;
        const bend = side * (small ? 0.1 : 0.075) * w;
        const waist =
          (from + to) * 0.5 + side * (small ? 0.08 : 0.06) + sin(phase) * 0.05;
        const mid = start + span * (0.51 + 0.065 * sin(phase));
        const dye = ctx.createLinearGradient(0, start, 0, end);
        dye.addColorStop(0, "transparent");
        dye.addColorStop(0.24, ink);
        dye.addColorStop(
          0.76,
          getComputedStyle(canvas).getPropertyValue("--sun").trim() || ink,
        );
        dye.addColorStop(1, "transparent");
        ctx.strokeStyle = dye;
        const count = small ? 26 : 44;
        for (let i = 0; i < count; i++) {
          const v = (i / (count - 1) - 0.5) * 2;
          const twist = sin(v * 1.2 + phase);
          const spread = v * Math.min(w * 0.13, span * 0.17);
          const cx = waist * w + twist * bend * 0.26;
          const cy = mid + v * span * 0.022;
          ctx.beginPath();
          ctx.moveTo(w * from + spread * 0.4, start);
          ctx.bezierCurveTo(
            w * from + bend * 2 + spread,
            start + span * 0.24,
            cx + bend * 1.6 - spread * 0.58,
            cy - span * 0.18,
            cx,
            cy,
          );
          ctx.bezierCurveTo(
            cx - bend * 1.6 + spread * 0.58,
            cy + span * 0.18,
            w * to - bend * 2 + spread,
            end - span * 0.22,
            w * to + spread * 0.42,
            end,
          );
          ctx.globalAlpha =
            strength *
            (0.13 +
              0.24 * Math.pow(0.5 + 0.5 * cos(phase * 2.5 + i * 0.27), 3));
          ctx.lineWidth = i % 7 === 0 ? 1.12 : 0.66;
          ctx.stroke();
        }
      }
      const at = (node, fraction) => {
        const r = node.getBoundingClientRect();
        return r.top + r.height * fraction;
      };
      if (home) {
        const m = at(grid, 0.5),
          a = at(work.querySelector(".objectView"), 0.5);
        weave(at(plane, 0.48), m, 0.85, small ? 0.54 : 0.71, 1);
        weave(m, a, small ? 0.6 : 0.72, small ? 0.52 : 0.32, 1, 0.82);
        weave(a, at(community, 0.25), small ? 0.14 : 0.25, 0.08, -1, 0.55);
        weave(at(community, 0.6), at(directory, 0.73), 0.88, 0.9, 1, 0.68);
      } else if (pathname === "/research") {
        const targets = [
          ...main.querySelectorAll(
            ".objectView,.mapSpread> :last-child,#encounter,.lab,#results",
          ),
        ].filter((el) => el.offsetHeight);
        for (let i = 1; i < targets.length; i++) {
          const side = i % 2 ? 1 : -1;
          const x = side === 1 ? 0.93 : 0.06;
          weave(
            at(targets[i - 1], 0.54),
            at(targets[i], 0.48),
            x,
            x,
            side,
            small ? 0.21 : 0.5,
          );
        }
      } else {
        const r = getModel().getBoundingClientRect(),
          center = (r.left + r.width / 2) / w;
        const left = center < 0.45;
        weave(
          r.top - r.height * 0.32,
          r.bottom + r.height * 0.35,
          left ? -0.08 : 1.05,
          left ? 0.19 : 0.9,
          left ? 1 : -1,
          0.76,
        );
      }
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(draw);
    }
    const size = new ResizeObserver(schedule);
    size.observe(main);
    const theme = new MutationObserver(color);
    theme.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-palette", "data-brand-theme"],
    });
    color();
    resize();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", resize);
    reduce.addEventListener("change", schedule);
    return () => {
      cancelAnimationFrame(frame);
      size.disconnect();
      theme.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", resize);
      reduce.removeEventListener("change", schedule);
    };
  }, [pathname]);
  return <canvas ref={ref} aria-hidden="true" className="flowWeave" />;
}
