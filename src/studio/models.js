import * as T from "three";
const { sin, cos, PI, exp } = Math;
// Each strand is one curve sampled in 3D. Reuse a single GPU buffer per scene.
function strands(root, count, samples, curve) {
  const length = count * samples;
  const positions = new Float32Array(length * 3),
    colors = new Float32Array(length * 3);
  const geo = new T.BufferGeometry(),
    indices = [];
  for (let i = 0; i < length; i++) if (i % samples) indices.push(i - 1, i);
  geo.setIndex(indices);
  geo.setAttribute(
    "position",
    new T.BufferAttribute(positions, 3).setUsage(T.DynamicDrawUsage),
  );
  geo.setAttribute(
    "color",
    new T.BufferAttribute(colors, 3).setUsage(T.DynamicDrawUsage),
  );
  const mat = new T.LineBasicMaterial({
    vertexColors: true,
    transparent: true,
    opacity: 0.64,
    blending: T.AdditiveBlending,
    depthWrite: false,
  });
  const mesh = new T.LineSegments(geo, mat);
  mesh.frustumCulled = false;
  root.add(mesh);
  const amber = new T.Color(0xff661c),
    ivory = new T.Color(0xffe4b7),
    blue = new T.Color(0x8fbfe8),
    color = new T.Color();
  const plot = (index, x, y, z, light, palette = 0) => {
    positions[index] = x;
    positions[index + 1] = y;
    positions[index + 2] = z;
    color
      .copy(palette === 1 ? ivory : palette === 2 ? blue : amber)
      .multiplyScalar(light)
      .toArray(colors, index);
  };
  return (t) => {
    for (let row = 0; row < count; row++)
      for (let j = 0; j < samples; j++)
        curve(plot, 3 * (row * samples + j), j / (samples - 1), row, t);
    geo.attributes.position.needsUpdate = true;
    geo.attributes.color.needsUpdate = true;
  };
}
function encounter(root) {
  // Stylized level flight with a constant horizontal velocity. Vertical distances are exaggerated.
  const scene = new T.Group();
  root.add(scene);
  scene.rotation.set(0.71, -0.36, 0.02);
  const grid = new T.GridHelper(12, 24, 0xa36946, 0x976855);
  grid.position.y = -0.8;
  grid.material.transparent = true;
  grid.material.opacity = 0.19;
  scene.add(grid);
  const paths = [
    new T.Vector3(1, 0, 0.12).normalize(),
    new T.Vector3(-0.22, 0, 1).normalize(),
  ];
  const heads = paths.map((dir, k) => {
    const group = new T.Group();
    scene.add(group);
    const m = new T.MeshBasicMaterial({ color: k ? 0xff8b37 : 0xfff1da });
    const arrow = new T.Mesh(new T.ConeGeometry(0.085, 0.26, 4), m);
    arrow.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), dir);
    group.add(arrow);
    for (const scale of [0.35, 0.7, 1.05]) {
      const ring = new T.Mesh(
        new T.TorusGeometry(scale, 0.004, 5, 100),
        new T.MeshBasicMaterial({
          color: m.color,
          transparent: true,
          opacity: 0.46 - scale * 0.3,
        }),
      );
      ring.rotation.x = PI / 2;
      group.add(ring);
    }
    return group;
  });
  const sep = new T.BufferGeometry().setFromPoints([
    new T.Vector3(),
    new T.Vector3(),
  ]);
  scene.add(new T.Line(sep, new T.LineBasicMaterial({ color: 0xffaf5b })));
  let distance = 0;
  const trail = strands(scene, 48, 160, (plot, i, u, row) => {
    const k = row % 2,
      d = paths[k],
      v = row / 48 - 0.5,
      s = u * 12 - 6;
    const behind = distance - s;
    const spread = 0.025 + Math.abs(behind) ** 1.45 * 0.024;
    const light = behind < 0 ? 0.008 : exp(-behind * 0.9) * 0.66 + 0.012;
    plot(
      i,
      d.x * s + d.z * v * spread,
      0.24 - k * 0.48 + sin(row * 4) * spread * 0.26,
      d.z * s - d.x * v * spread,
      light,
      k ? 0 : 2,
    );
  });
  return (t) => {
    distance = 3.8 * (((t * 0.13 + 0.44) % 1) - 0.5) * 2;
    heads.forEach((head, k) => {
      head.position.copy(paths[k]).multiplyScalar(distance);
      head.position.y = 0.24 - k * 0.48;
      sep.attributes.position.setXYZ(k, ...head.position.toArray());
    });
    sep.attributes.position.needsUpdate = true;
    sep.computeBoundingSphere();
    trail(t);
  };
}
export function createModel(id) {
  const root = new T.Group();
  if (id === "research") return { root, update: encounter(root) };
  if (id === "setmind") {
    // Two traveling waves with slightly different frequencies and slowly varying envelopes.
    return {
      root,
      update: strands(root, 108, 180, (plot, i, u, row, t) => {
        const k = row % 2,
          x = 8 * (u - 0.5),
          v = row / 108 - 0.5;
        const phase = x * (k ? 4.1 : 3.7) - t * 1.28 + v * 4 + k * 1.8;
        const env = exp(
          -0.35 * (x + (k ? -0.76 : 0.76) + 0.37 * sin(t * 0.65)) ** 2,
        );
        const y =
          0.84 * env * (sin(phase) + 0.23 * sin(phase * 2.02)) + 0.42 * v;
        plot(
          i,
          x,
          y + 0.32 * (k ? 1 : -1),
          v * 2.6,
          0.14 + 0.66 * env,
          k ? 0 : 2,
        );
      }),
    };
  }
  if (id === "crishirt") {
    // Orthogonal warp and weft follow the same displacement field.
    root.rotation.set(0.52, -0.36, -0.22);
    return {
      root,
      update: strands(root, 196, 130, (plot, i, u, row, t) => {
        const v = (row % 98) / 97,
          a = row < 98 ? u : v,
          b = row < 98 ? v : u;
        const x = (a - 0.5) * 8,
          y = (b - 0.5) * 5;
        const z =
          0.44 * sin(x * 1.7 + y * 0.8 - t * 0.63) +
          0.18 * cos(y * 2.75 - x + t * 0.6) +
          0.07 * sin(x * 3 + y * 2 - t);
        const edge = Math.abs(b - 0.5),
          diamond = Math.abs(((a * 16) % 1) - 0.5) + Math.abs(edge - 0.28) * 10;
        const zari =
          Math.abs(diamond - 0.47) < 0.08 ||
          Math.abs(edge - 0.35) < 0.008 ||
          Math.abs(edge - 0.21) < 0.006;
        plot(
          i,
          x,
          y,
          z,
          (z + 0.78) * 0.55 + (zari ? 0.44 : 0.02),
          zari ? 1 : 0,
        );
      }),
    };
  }
  root.rotation.set(0.55, -0.26, 0.18);
  return {
    root,
    update: strands(root, 96, 130, (plot, i, u, row, t) => {
      const v = row / 95 - 0.5,
        x = u * 10 - 5,
        gate = exp(-x * x * 0.55),
        lane = Math.floor(row / 32) - 1;
      const pulse = (1 + cos(5 * x - 2.3 * t + row * 0.042)) ** 5 / 32;
      plot(
        i,
        x,
        1.6 * v * (1 - 0.85 * gate) + lane * (0.7 - 0.47 * gate),
        sin(row * 3.2) * (0.45 - 0.37 * gate),
        0.05 + 0.74 * pulse,
        lane === 0 ? 1 : 0,
      );
    }),
  };
}
