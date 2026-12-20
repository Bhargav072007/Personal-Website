import { strokes } from "./monogram";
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
  const fine = lines(root, guide, 0xb9dff8, 0.74);
  lines(root, major, 0xc6f9ff, 1);
  lines(root, ticks, 0xa5c7df, 0.78);
  const groups = [null, new T.Group(), new T.Group()];
  const strokes = [[], [], []];
  const fill = [[], [], []];
  const colors = [0, 0x81fff2, 0xffbd74];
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
    new T.PointsMaterial({ size: 0.022, color: 0xf1f6ff, transparent: true }),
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
          color: i === 1 ? 0x007786 : 0xcc411b,
          side: T.DoubleSide,
          transparent: true,
          opacity: 0.83,
          depthWrite: false,
        }),
      ),
    );
    lines(layer, strokes[i], colors[i], 1);
  }
  return {
    root,
    update(t, offset, focus, sweep = 0) {
      root.rotation.set(
        0.56 + 0.045 * Math.sin(0.36 * t) + 0.32 * focus,
        -0.71 + 0.14 * Math.sin(0.32 * t),
        0,
      );
      fine.material.opacity = 0.73 - 0.64 * focus;
      field.material.opacity = 1 - focus;
      for (const i of [1, 2])
        groups[i].scale.y = Math.max(0.002, 1 - Math.abs(sweep) ** (i + 0.3));
    },
  };
}

// Fine construction lines extend past the two elevation axes.
function dimensions(root, w, h, z) {
  const guides = [],
    ticks = [];
  for (const side of [-1, 1]) {
    guides.push(
      -w - 0.21,
      side * h,
      z,
      w + 0.21,
      side * h,
      z,
      side * w,
      -h - 0.18,
      z,
      side * w,
      h + 0.18,
      z,
    );
    for (let i = -10; i <= 10; i++) {
      const len = i % 5 ? 0.03 : 0.09;
      ticks.push(
        (w * i) / 10,
        side * h,
        z,
        (w * i) / 10,
        side * (h + len),
        z,
        side * w,
        (i * h) / 10,
        z,
        side * (w + len),
        (i * h) / 10,
        z,
      );
    }
    for (const x of [-w, w])
      ticks.push(x - 0.06, side * h - 0.06, z, x + 0.06, side * h + 0.06, z);
  }
  lines(root, guides, 0x60abb3, 0.56);
  lines(root, ticks, 0xe39463, 0.92);
}
function sheet(group, points, z, color, depth = 0.022) {
  const shape = new T.Shape(points.map(([x, y]) => new T.Vector2(x, y)));
  const geo = new T.ExtrudeGeometry(shape, { depth, bevelEnabled: false });
  const part = new T.Mesh(
    geo,
    new T.MeshStandardMaterial({ color, roughness: 0.81 }),
  );
  part.position.z = z;
  const edge = new T.LineSegments(
    new T.EdgesGeometry(geo),
    new T.LineBasicMaterial({
      color: 0x76492e,
      transparent: true,
      opacity: 0.75,
    }),
  );
  part.add(edge);
  group.add(part);
  return part;
}
export function correspondence(root) {
  dimensions(root, 1.72, 1.44, -0.33);
  const back = [
    [-1.46, -1.15],
    [1.46, -1.15],
    [1.46, 0.48],
    [0, 1.37],
    [-1.46, 0.48],
  ];
  sheet(root, back, -0.15, 0xc97d44);
  sheet(root, back, -0.12, 0x16424a);
  const hatch = [];
  for (let i = 0; i < 80; i++) {
    const x = i * 0.035 - 1.4;
    hatch.push(x, 0.45, -0.09, x, 1.32 - Math.abs(x) * 0.61, -0.09);
  }
  lines(root, hatch, 0x73caca, 0.5);
  const card = new T.Group();
  root.add(card);
  sheet(
    card,
    [
      [-1.26, -0.76],
      [1.26, -0.76],
      [1.26, 0.78],
      [-1.26, 0.78],
    ],
    0,
    0xffedd0,
  );
  const frame = [];
  for (const s of [-1, 1])
    frame.push(
      -1.18,
      0.7 * s,
      0.025,
      1.18,
      0.7 * s,
      0.025,
      1.18 * s,
      -0.7,
      0.025,
      1.18 * s,
      0.7,
      0.025,
    );
  lines(card, frame, 0x915941, 0.95);
  const ink = document.createElement("canvas");
  ink.width = 928;
  ink.height = 496;
  const pen = ink.getContext("2d");
  pen.scale(8, 8);
  pen.lineCap = "round";
  pen.lineJoin = "round";
  strokes.forEach((stroke, i) => {
    pen.lineWidth = i ? 1.8 : 3.2;
    pen.strokeStyle = i ? "#cc5623" : "#092d39";
    pen.stroke(new Path2D(stroke));
  });
  const texture = new T.CanvasTexture(ink);
  texture.colorSpace = T.SRGBColorSpace;
  const signature = new T.Mesh(
    new T.PlaneGeometry(1.15, 0.615),
    new T.MeshBasicMaterial({
      map: texture,
      color: 0xffffff,
      transparent: true,
    }),
  );
  signature.position.set(0, 0.28, 0.03);
  card.add(signature);
  for (const s of [-1, 1]) {
    sheet(
      root,
      [
        [s * 1.46, -1.15],
        [s * 1.46, 0.48],
        [0, -0.43],
      ],
      0.126,
      0xe4ae74,
    );
  }
  sheet(
    root,
    [
      [-1.46, -1.15],
      [-1.46, -1.05],
      [-0.14, -0.22],
      [0.14, -0.22],
      [1.46, -1.05],
      [1.46, -1.15],
    ],
    0.166,
    0xf4c68f,
  );
  const engravings = [];
  for (let i = 0; i < 36; i++) {
    const x = 1.43 - i * 0.034;
    const y = 0.48 - (1.46 - x) * 0.62;
    for (const side of [-1, 1]) {
      engravings.push(side * x, y - 0.03, 0.151, side * x, y - 0.14, 0.151);
      engravings.push(
        side * x,
        -1.12,
        0.196,
        side * x,
        -1.12 + 0.058 * (1 + Math.cos(i * 0.7)),
        0.196,
      );
    }
  }
  lines(root, engravings, 0x905331, 0.68);
  const seam = [];
  for (let i = 0; i < 30; i++)
    for (const s of [-1, 1]) {
      const x = 0.17 + 0.042 * i;
      seam.push(
        s * x,
        -0.16 - 0.63 * x,
        0.192,
        s * (x + 0.024),
        -0.175 - 0.63 * x,
        0.192,
      );
    }
  lines(root, seam, 0x814724, 0.93);
  for (const [r, z, c] of [
    [0.23, 0.21, 0xaa3414],
    [0.19, 0.237, 0xee7031],
    [0.166, 0.25, 0x93290e],
  ]) {
    const seal = new T.Mesh(
      new T.CylinderGeometry(r, r, 0.04, 60),
      new T.MeshStandardMaterial({ color: c, roughness: 0.44 }),
    );
    seal.rotation.x = Math.PI / 2;
    seal.position.set(0, -0.36, z);
    root.add(seal);
  }
  const rosette = [];
  for (let i = 0; i < 96; i++) {
    const a = (i * Math.PI) / 48,
      r = 0.105 + 0.034 * Math.cos(a * 12);
    rosette.push(
      new T.Vector3(r * Math.cos(a), -0.36 + r * Math.sin(a), 0.274),
    );
  }
  root.add(
    new T.LineLoop(
      new T.BufferGeometry().setFromPoints(rosette),
      new T.LineBasicMaterial({ color: 0xffce71 }),
    ),
  );
  return {
    root,
    update(t, offset) {
      root.rotation.set(
        0.13 + 0.055 * Math.sin(0.48 * t),
        -0.36 + 0.22 * Math.sin(0.57 * t),
        0.15 + 0.11 * offset,
      );
      card.position.y =
        0.49 + 0.13 * Math.sin(t * 0.88) - 0.37 * Math.abs(offset);
    },
  };
}
export function trophy(root) {
  const gold = new T.MeshStandardMaterial({
    color: 0xffbf54,
    metalness: 0.91,
    roughness: 0.22,
  });
  const edge = new T.MeshStandardMaterial({
    color: 0xffde96,
    metalness: 0.86,
    roughness: 0.27,
  });
  const stone = new T.MeshStandardMaterial({
    color: 0x102634,
    metalness: 0.54,
    roughness: 0.31,
  });
  function part(g, m, x, y, z) {
    const mesh = new T.Mesh(g, m);
    mesh.position.set(x, y, z);
    root.add(mesh);
    return mesh;
  }
  dimensions(root, 1.16, 1.63, -0.45);
  /** @type {Array<[number,number,number,T.MeshStandardMaterial]>} */
  const tiers = [
    [-1.42, 0.73, 0.27, stone],
    [-1.55, 0.745, 0.036, gold],
    [-1.26, 0.68, 0.06, edge],
    [-1.18, 0.56, 0.11, gold],
    [-1.09, 0.48, 0.075, edge],
  ];
  for (const [y, r, h, mat] of tiers) {
    part(new T.CylinderGeometry(r * 0.97, r, h, 84), mat, 0, y, 0);
  }
  const orbit = [];
  for (let i = 0; i < 132; i++) {
    const a = (i * Math.PI) / 66;
    orbit.push(new T.Vector3(0.98 * Math.cos(a), -1.56, 0.98 * Math.sin(a)));
  }
  root.add(
    new T.LineLoop(
      new T.BufferGeometry().setFromPoints(orbit),
      new T.LineBasicMaterial({ color: 0x589aa4 }),
    ),
  );
  for (const side of [-1, 0, 1]) {
    const x = 0.65 * side,
      y = side ? 0.55 : 1.09,
      r = side ? 0.357 : 0.538,
      z = side ? 0.11 : -0.08;
    const curve = new T.CubicBezierCurve3(
      new T.Vector3(0.31 * side, -1.07, 0),
      new T.Vector3(0.32 + 0.3 * side, -0.62, 0.06),
      new T.Vector3(0.27 + x, y - 0.6, z),
      new T.Vector3(x, y - 0.36 * r, z),
    );
    const points = curve.getPoints(42);
    const path = new T.Shape();
    const strip = points.map(
      (p, i) => new T.Vector2(p.x - 0.077 - i * 0.0004, p.y),
    );
    path.setFromPoints([
      ...strip,
      ...points
        .map((p, i) => new T.Vector2(p.x + 0.077 + i * 0.0004, p.y))
        .reverse(),
    ]);
    part(
      new T.ExtrudeGeometry(path, {
        depth: 0.104,
        bevelThickness: 0.018,
        bevelSize: 0.018,
        bevelSegments: 3,
      }),
      gold,
      0,
      0,
      z - 0.055,
    );
    for (const shift of [-0.05, 0.05]) {
      root.add(
        new T.Line(
          new T.BufferGeometry().setFromPoints(
            points.map((p) => new T.Vector3(p.x + shift, p.y, z + 0.07)),
          ),
          new T.LineBasicMaterial({ color: 0xffdb8c }),
        ),
      );
    }
    function star(radius) {
      return Array.from({ length: 10 }, (_, i) => {
        const a = (i * 0.2 + 0.5) * Math.PI + side * 0.19 + 0.1;
        const d = radius * (i % 2 ? 0.49 : 1);
        return new T.Vector2(d * Math.cos(a), d * Math.sin(a));
      });
    }
    const shape = new T.Shape(star(r));
    shape.holes.push(new T.Path(star(r * 0.62).reverse()));
    part(
      new T.ExtrudeGeometry(shape, {
        depth: 0.124,
        bevelSegments: 3,
        bevelThickness: 0.024,
        bevelSize: 0.021,
      }),
      edge,
      x,
      y,
      z - 0.035,
    );
  }
  return {
    root,
    update(t, offset) {
      root.rotation.set(
        0.145 + 0.045 * Math.cos(t * 0.57),
        -0.34 + 0.32 * Math.sin(t * 0.5) + offset * 0.24,
        0,
      );
    },
  };
}
