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
export function aircraft(mount, template) {
  const plane = template.clone(true);
  plane.traverse((o) => {
    if (!(o instanceof T.Mesh)) return;
    o.geometry = o.geometry.clone();
    o.material = o.material.clone();
    o.material.map = o.material.map.clone();
    o.material.map.needsUpdate = true;
    o.material.map.anisotropy = 4;
    o.material.metalness = 0.36;
    o.material.roughness = 0.44;
  });
  mount.add(plane);
}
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
        opacity: 0.58,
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
  return (t, offset) => {
    const phase = sin(t * 0.32);
    world.rotation.x = 0.48 + 0.16 * phase + offset * 0.38;
    mount.rotation.y = -0.77 + 0.23 * cos(t * 0.32) + offset * 0.64;
    mount.rotation.z = 0.12 + 0.14 * sin(t * 0.38);
    mount.position.y = 0.08 * cos(t * 0.49);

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
    plate = metal(0x153039, 0.63),
    copper = metal(0xff9b4e, 0.64);
  attach(chip, new T.BoxGeometry(5.6, 0.085, 3.2), plate, 0, -0.17, 0);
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
    attach(chip, new T.TubeGeometry(curve, 180, 0.054, 12, false), copper);
    for (let i = 0; i < 4; i++) {
      const flash = bulb(
        chip,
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
  for (const z of [-0.94, 0]) {
    attach(
      chip,
      new T.BoxGeometry(0.52, 0.13, 0.23),
      metal(0x49c9da),
      0,
      0.035,
      z,
    );
  }
  for (let i = 0; i < couplers.length; i++) {
    const x = couplers[i],
      z = i % 3 === 1 ? 0.47 : -0.47;
    attach(
      chip,
      new T.BoxGeometry(0.47, 0.17, 0.42),
      metal(0xa7bdba),
      x,
      -0.035,
      z,
    );
    for (let j = 0; j < 5; j++)
      attach(
        chip,
        new T.BoxGeometry(0.019, 0.014, 0.34),
        copper,
        x + 0.075 * (j - 2),
        0.062,
        z,
      );
  }
  for (let i = 0; i < 54; i++)
    for (const s of [-1, 1])
      attach(
        chip,
        new T.BoxGeometry(0.038, 0.02, 0.21),
        copper,
        i * 0.1 - 2.65,
        -0.118,
        1.43 * s,
      );
  return (t, off) => {
    chip.rotation.set(
      0.92 + 0.11 * sin(t * 0.38) + off * 0.3,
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
