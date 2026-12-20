import { drawAirframe } from "./Pencil";
import * as T from "three";
const { sin, cos } = Math;
function metal(color, metalness = 0.48, roughness = 0.33) {
  return new T.MeshStandardMaterial({
    color,
    roughness,
    metalness,
    side: T.DoubleSide,
  });
}
function attach(g, geometry, m, x = 0, y = 0, z = 0) {
  const mesh = new T.Mesh(geometry, m);
  mesh.position.set(x, y, z);
  g.add(mesh);
  return mesh;
}
function group(parent, x = 0, y = 0, z = 0) {
  const child = new T.Group();
  child.position.set(x, y, z);
  parent.add(child);
  return child;
}
const bulb = (g, m, x, y, z, a, b, c) => {
  const mesh = attach(g, new T.SphereGeometry(1, 24, 14), m, x, y, z);
  mesh.scale.set(a, b, c);
  return mesh;
};
function wire(g, points, color, opacity = 1) {
  const obj = new T.Line(
    new T.BufferGeometry().setFromPoints(points),
    new T.LineBasicMaterial({
      color,
      transparent: true,
      opacity,
      depthWrite: false,
    }),
  );
  g.add(obj);
  return obj;
}
// Airbus A350 by amvlab (CC BY 4.0). See public/assets/aircraft-credit.txt.
let source;
export function loadAircraft() {
  source ??= import("three/addons/loaders/GLTFLoader.js")
    .then(({ GLTFLoader }) => new GLTFLoader().loadAsync("/assets/A350.glb"))
    .then(({ scene }) => {
      // Preserve the glTF axis transforms, then align the aircraft nose with +Z.
      scene.rotation.y = -Math.PI / 2;
      const bounds = new T.Box3().setFromObject(scene);
      const center = bounds.getCenter(new T.Vector3());
      const scale = 4.74 / (bounds.max.z - bounds.min.z);
      scene.scale.setScalar(scale);
      scene.position.copy(center).multiplyScalar(-scale);
      scene.position.y += 0.2;
      return scene;
    })
    .catch((error) => {
      source = undefined;
      throw error;
    });
  return source;
}
export const aircraft = drawAirframe;
export function landscape(parent) {
  const land = group(parent, 0, -1.32, 0);
  // Combine topographic threads in one draw call.
  const positions = [],
    colors = [],
    sand = new T.Color(0xc66a31);
  for (let i = 0; i < 110; i++) {
    const z = (i - 55) * 0.105;
    for (let j = 0; j < 150; j++)
      for (let k = 0; k < 2; k++) {
        const x = (j + k - 75) * 0.11;
        const h =
          0.18 * sin(x * 1.72 + sin(z * 2.7)) +
          0.08 * cos(3 * x - z * 2.4) +
          0.04 * sin(6 * x + 2 * z) +
          0.09 * cos(3 * z + x);
        positions.push(x, h, z);
        colors.push(
          ...sand
            .clone()
            .multiplyScalar(0.19 + h * 0.46)
            .toArray(),
        );
      }
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute("position", new T.Float32BufferAttribute(positions, 3));
  geo.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
  land.add(
    new T.LineSegments(
      geo,
      new T.LineBasicMaterial({
        vertexColors: true,
        opacity: 0.26,
        transparent: true,
      }),
    ),
  );
  return land;
}
export function flightFilm(root, template) {
  const world = group(root),
    land = landscape(world),
    mount = group(world, 0, 0.08, 0);
  aircraft(mount, template);
  const trails = [];
  for (const side of [-1, 1]) {
    const pts = Array.from(
      { length: 100 },
      (_, i) => new T.Vector3(side * 0.81, -0.21, -0.22 - i * 0.09),
    );
    const trace = wire(mount, pts, 0xffad5f, 0.85);
    trails.push(trace);
    for (let k = 1; k < 6; k++)
      trails.push(wire(mount, pts, 0xff6622, 0.47 - k * 0.06));
  }
  return (t, offset, plan = 0) => {
    const phase = sin(t * 0.32);
    world.rotation.x = T.MathUtils.lerp(
      0.37 + 0.14 * phase + offset * 0.38,
      Math.PI / 2,
      plan,
    );
    mount.rotation.y =
      (-0.84 + 0.17 * cos(t * 0.32) + offset * 0.64) * (1 - plan);
    mount.rotation.z = (0.12 + 0.14 * sin(t * 0.38)) * (1 - plan);
    mount.position.y = 0.08 * cos(t * 0.49) * (1 - plan);

    land.position.z = 1.6 * sin(t * 0.22);
    land.rotation.y = 0.1 * phase;

    trails.forEach((line, i) => {
      const p = line.geometry.attributes.position;
      for (let k = 0; k < p.count; k++) {
        const u = k / 100,
          w = i % 6,
          side = i < 6 ? -1 : 1;
        p.setXYZ(
          k,
          side * (0.81 + u * 0.23 * sin(t + u * 6 + w * 0.21)) +
            u * u * 0.92 * sin(0.32 * t),
          -0.21 + u * (w - 2.5) * 0.044 + 0.25 * u * sin(u * 6 - t),
          -0.22 - k * 0.09,
        );
      }
      p.needsUpdate = true;
    });
  };
}
export function optics(root) {
  const chip = group(root),
    base = group(chip),
    mesh = group(chip),
    cover = group(chip);
  chip.scale.setScalar(0.74);
  const fine = new T.LineBasicMaterial({
    color: 0xb2e6ff,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
  });
  const ink = new T.LineBasicMaterial({
    color: 0xffecda,
    transparent: true,
    opacity: 0.92,
  });
  const glass = new T.MeshBasicMaterial({
    color: 0x141436,
    transparent: true,
    opacity: 0.67,
    depthWrite: false,
  });
  const copper = new T.MeshBasicMaterial({ color: 0xff915f });
  const phase = new T.MeshBasicMaterial({ color: 0x126481 });
  root.userData.setLighting = (light) => {
    fine.color.set(light ? 0x362454 : 0xb2e6ff);
    ink.color.set(light ? 0x783151 : 0xffecda);
    glass.opacity = light ? 0.45 : 0.67;
    copper.color.set(light ? 0xb63219 : 0xff915f);
  };
  function lines(parent, points, material) {
    const geometry = new T.BufferGeometry();
    geometry.setAttribute("position", new T.Float32BufferAttribute(points, 3));
    parent.add(new T.LineSegments(geometry, material));
  }
  function slab(parent, x, y, z, w, h, d, material) {
    const shape = new T.BoxGeometry(w, h, d);
    const part = attach(parent, shape, material, x, y, z);
    part.add(new T.LineSegments(new T.EdgesGeometry(shape), ink));
  }
  // Datum plane and registration lines. Batch the hatching into one draw per plane.
  slab(base, 0, 0, 0, 5.6, 0.09, 3.2, glass);
  const grid = [],
    ruler = [],
    guides = [];
  for (let i = -14; i <= 14; i++)
    grid.push(i * 0.2, 0.05, -1.6, i * 0.2, 0.05, 1.6);
  for (let i = -8; i <= 8; i++)
    grid.push(-2.8, 0.05, i * 0.2, 2.8, 0.05, i * 0.2);
  for (const s of [-1, 1]) {
    ruler.push(
      -3.1,
      0,
      s * 1.6,
      3.1,
      0,
      s * 1.6,
      s * 2.8,
      0,
      -1.95,
      s * 2.8,
      0,
      1.95,
    );
    for (let i = -27; i <= 27; i++) {
      ruler.push(i * 0.1, 0, s * 1.6, i * 0.1, 0, s * (i % 5 ? 1.67 : 1.77));
      grid.push(i * 0.1 - 0.04, 0.06, 1.34 * s, i * 0.1 + 0.04, 0.06, 1.55 * s);
    }
    for (const z of [-1.6, 1.6])
      for (let j = -12; j <= 12; j++)
        guides.push(2.8 * s, j * 0.065, z, 2.8 * s, j * 0.065 + 0.032, z);
  }
  lines(base, grid, fine);
  lines(cover, ruler, fine);
  lines(chip, guides, ink);
  // Two trained 01/12/01 meshes, separated by the input phases.
  const couplers = [-2.33, -1.58, -0.83, 0.83, 1.58, 2.33];
  const pulses = [];
  for (let lane = 0; lane < 3; lane++) {
    const pts = [];
    for (let i = 0; i <= 180; i++) {
      const u = i / 180,
        x = u * 5.6 - 2.8;
      let z = (lane - 1) * 0.94;
      for (let j = 0; j < couplers.length; j++) {
        const pair = j % 3 === 1 ? 1 : 0;
        if (lane === pair || lane === pair + 1)
          z +=
            (lane === pair ? 1 : -1) *
            0.4 *
            Math.exp(-((x - couplers[j]) ** 4) / 0.005);
      }
      pts.push(new T.Vector3(x, 0.04, z));
    }
    const curve = new T.CatmullRomCurve3(pts);
    attach(
      mesh,
      new T.TubeGeometry(curve, 240, 0.035, 8, false),
      lane === 1 ? new T.MeshBasicMaterial({ color: 0x38d6df }) : copper,
    );
    const trace = [];
    for (let i = 1; i < pts.length; i++)
      trace.push(pts[i - 1].x, 0, pts[i - 1].z, pts[i].x, 0, pts[i].z);
    lines(cover, trace, ink);
    for (let i = 0; i < 4; i++) {
      const flash = bulb(
        mesh,
        new T.MeshBasicMaterial({ color: lane === 1 ? 0x8aeaff : 0xfff5c6 }),
        0,
        0,
        0,
        0.107,
        0.049,
        0.043,
      );
      pulses.push([flash, curve, i / 4 + lane * 0.028]);
    }
  }
  for (const z of [-0.94, 0]) slab(mesh, 0, -0.015, z, 0.52, 0.09, 0.23, phase);
  const hatching = [];
  couplers.forEach((x, i) => {
    const z = i % 3 === 1 ? 0.47 : -0.47;
    slab(mesh, x, -0.075, z, 0.47, 0.15, 0.42, glass);
    for (let j = -3; j <= 3; j++)
      hatching.push(
        x + j * 0.059 - 0.04,
        0.005,
        z - 0.2,
        x + j * 0.059 + 0.04,
        0.005,
        z + 0.2,
      );
  });
  lines(mesh, hatching, ink);
  return (t, off) => {
    const gap = 0.36 + 0.19 * Math.sin(t * 0.66) + 0.18 * Math.abs(off);
    base.position.y = -gap;
    cover.position.y = gap + 0.12;
    chip.rotation.set(
      0.71 + 0.08 * sin(t * 0.38) + off * 0.3,
      -0.28 + 0.24 * sin(t * 0.25),
      0.17,
    );
    for (const [flash, path, shift] of pulses) {
      const p = path.getPointAt((t * 0.16 + shift) % 1);
      flash.position.copy(p);
      flash.position.y += 0.054;
    }
  };
}
