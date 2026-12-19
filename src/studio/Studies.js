import * as T from "three";
import { grid } from "@/lib/research/encounter";

function lines(parent, points, color, opacity = 1) {
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(points, 3));
  const object = new T.LineSegments(
    g,
    new T.LineBasicMaterial({
      color,
      transparent: true,
      opacity,
      depthWrite: false,
    }),
  );
  parent.add(object);
  return object;
}

// One intersection per sampled state. The axes follow the encounter explorer.
export function drafting(root) {
  const guide = [],
    major = [],
    ticks = [],
    dots = [],
    base = -0.49,
    step = 0.201,
    edge = step * 8;
  for (let i = -8; i <= 8; i++) {
    const a = i * step;
    const group = i % 4 === 0 ? major : guide;
    group.push(-edge, base, a, edge, base, a, a, base, -edge, a, base, edge);
    for (const side of [-1, 1]) {
      const b = side * (edge + 0.095),
        d = b + side * (i % 4 ? 0.038 : 0.094);
      ticks.push(a, base, b, a, base, d, b, base, a, d, base, a);
    }
  }
  for (const x of [-1, 1])
    for (const z of [-1, 1]) {
      const a = x * edge,
        b = z * edge;
      ticks.push(
        a,
        base - 0.1,
        b,
        a,
        1.04,
        b,
        a,
        1,
        b,
        -a,
        1,
        b,
        a,
        1,
        b,
        a,
        1,
        -b,
      );
      major.push(
        a - 0.08,
        base,
        b,
        a + 0.08,
        base,
        b,
        a,
        base,
        b - 0.08,
        a,
        base,
        b + 0.08,
      );
    }
  const fine = lines(root, guide, 0x6faab5, 0.44);
  lines(root, major, 0x79c8cd, 0.86);
  lines(root, ticks, 0x739ba7, 0.43);
  const groups = [null, new T.Group(), new T.Group()];
  const strokes = [[], [], []];
  const fill = [[], [], []];
  const colors = [0, 0x36d5c8, 0xff795e];
  grid.forEach(({ level }, i) => {
    const x = ((i % 16) - 7.5) * step,
      z = ((i >> 4) - 7.5) * step;
    if (!level) {
      dots.push(x, base, z);
      return;
    }
    const h = level === 1 ? 0.75 : 1.49;
    const p = strokes[level],
      f = fill[level],
      r = 0.078;
    const corners = [
      [x - r, z - r],
      [x + r, z - r],
      [x + r, z + r],
      [x - r, z + r],
    ];
    for (let j = 0; j < 4; j++) {
      const [a, b] = corners[j],
        [u, v] = corners[(j + 1) % 4];
      p.push(a, 0, b, a, h, b, a, h, b, u, h, v);
      f.push(a, 0, b, u, 0, v, u, h, v, a, 0, b, u, h, v, a, h, b);
      for (let k = 0.06; k < h - 0.05; k += 0.09)
        p.push(a, k, b, u, k + 0.05, v);
    }
    f.push(
      x - r,
      h,
      z - r,
      x + r,
      h,
      z - r,
      x + r,
      h,
      z + r,
      x - r,
      h,
      z - r,
      x + r,
      h,
      z + r,
      x - r,
      h,
      z + r,
    );
    p.push(x - r, h, z - r, x + r, h, z + r, x + r, h, z - r, x - r, h, z + r);
  });
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(dots, 3));
  const field = new T.Points(
    g,
    new T.PointsMaterial({ size: 0.022, color: 0x77b4c5, transparent: true }),
  );
  root.add(field);
  for (const i of [1, 2]) {
    const layer = groups[i];
    layer.position.y = base;
    root.add(layer);
    const geo = new T.BufferGeometry();
    geo.setAttribute("position", new T.Float32BufferAttribute(fill[i], 3));
    layer.add(
      new T.Mesh(
        geo,
        new T.MeshBasicMaterial({
          color: colors[i],
          side: T.DoubleSide,
          transparent: true,
          opacity: 0.21,
          depthWrite: false,
        }),
      ),
    );
    lines(layer, strokes[i], colors[i], 0.92);
  }
  return {
    root,
    update(t, offset, focus, sweep = 0) {
      root.rotation.set(
        0.56 + 0.045 * Math.sin(0.36 * t) + 0.32 * focus,
        -0.71 + 0.14 * Math.sin(0.32 * t),
        0,
      );
      fine.material.opacity = 0.46 - 0.39 * focus;
      field.material.opacity = 1 - focus;
      for (const i of [1, 2])
        groups[i].scale.y = Math.max(0.002, 1 - Math.abs(sweep) ** (i + 0.3));
    },
  };
}

export function paperPlane(root) {
  const tip = [1.95, 0.44, -0.38],
    fold = [-0.81, -0.34, 0.19],
    keel = [-1.12, -0.89, 0.2];
  const edges = [];
  function face(a, b, c, color) {
    const geo = new T.BufferGeometry();
    geo.setAttribute(
      "position",
      new T.Float32BufferAttribute([...a, ...b, ...c], 3),
    );
    geo.computeVertexNormals();
    root.add(
      new T.Mesh(
        geo,
        new T.MeshStandardMaterial({
          side: T.DoubleSide,
          color,
          roughness: 0.83,
        }),
      ),
    );
    edges.push(...a, ...b, ...b, ...c, ...c, ...a);
  }
  for (const side of [-1, 1]) {
    const ridge = [-1.06, -0.27, 0.2 + side * 0.18];
    face(
      tip,
      [-1.59, 0.07, 0.2 + side * 1.38],
      ridge,
      side === 1 ? 0xffb385 : 0xffebc7,
    );
    face(tip, ridge, keel, side === 1 ? 0xb74443 : 0xf87c6a);
  }
  face(tip, fold, keel, 0xd34d59);
  lines(root, edges, 0xffead0, 0.6);
  return {
    root,
    update(t, offset) {
      root.rotation.set(
        0.85 + 0.15 * Math.cos(0.7 * t),
        0.51 + 0.17 * Math.sin(t * 0.42),
        0.29 + 0.06 * Math.sin(0.87 * t) + 0.25 * offset,
      );
      root.position.y = 0.12 * Math.sin(t * 0.96);
    },
  };
}
