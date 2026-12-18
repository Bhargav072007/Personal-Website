import * as T from "three";
const { sin, cos, PI } = Math;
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
// Cross sections are [axial position, radius]. Local +Z points forward.
function turn(g, sections, m, x = 0, y = 0, z = 0) {
  const geo = new T.LatheGeometry(
    sections.map(([l, r]) => new T.Vector2(r, l)),
    56,
  );
  const mesh = attach(g, geo, m, x, y, z);
  mesh.rotation.x = PI / 2;
  return mesh;
}
const bulb = (g, m, x, y, z, a, b, c) => {
  const mesh = attach(g, new T.SphereGeometry(1, 24, 14), m, x, y, z);
  mesh.scale.set(a, b, c);
  return mesh;
};
function foil(g, points, m, thickness = 0.024) {
  const shape = new T.Shape(points.map(([x, z]) => new T.Vector2(x, z)));
  const geo = new T.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: true,
    bevelSegments: 3,
    bevelSize: 0.01,
    bevelThickness: 0.009,
  });
  geo.rotateX(PI / 2);
  return attach(g, geo, m);
}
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
export function aircraft(mount) {
  const plane = group(mount),
    shell = metal(0xc6c3bd, 0.77, 0.305),
    titanium = metal(0xacaeb4),
    black = metal(0x111a23),
    vermilion = metal(0xe54b16, 0.26);
  turn(
    plane,
    [
      [-2.5, 0.001],
      [-2.3, 0.066],
      [-1.75, 0.16],
      [-1.33, 0.204],
      [1.66, 0.204],
      [1.84, 0.195],
      [1.98, 0.167],
      [2.09, 0.127],
      [2.15, 0.074],
      [2.17, 0.003],
    ],
    shell,
  );
  const fin = foil(
    plane,
    [
      [0, -2.32],
      [0.68, -2.43],
      [0.65, -2.23],
      [0, -1.56],
    ],
    shell,
  );
  fin.rotation.z = PI / 2;
  fin.position.set(-0.012, 0.06, 0);
  plane.scale.set(1.14, 1.15, 1);
  const seams = [];
  const pointOnHull = (a, z) =>
    new T.Vector3(0.205 * cos(a), 0.205 * sin(a), z);
  for (const z of [-1.26, -0.75, -0.11, 0.69, 1.34, 1.64]) {
    for (let i = 0; i < 64; i++)
      seams.push(
        pointOnHull((i * PI) / 32, z),
        pointOnHull(((i + 1) * PI) / 32, z),
      );
  }
  for (const z of [1.493, -1.202])
    for (const angle of [0, PI]) {
      const samples = Array.from({ length: 49 }, (_, i) => {
        const t = (i * PI) / 24;
        const curve = (x) => Math.sign(x) * Math.abs(x) ** 0.3;
        return pointOnHull(
          angle + 0.51 * curve(sin(t)),
          z + 0.061 * curve(cos(t)),
        );
      });
      for (let i = 0; i < 48; i++) seams.push(samples[i], samples[i + 1]);
    }
  plane.add(
    new T.LineSegments(
      new T.BufferGeometry().setFromPoints(seams),
      new T.LineBasicMaterial({
        color: 0x29221c,
        transparent: true,
        opacity: 0.54,
      }),
    ),
  );
  const fans = [];
  for (const s of [1, -1]) {
    const side = group(plane);
    side.scale.x = s;
    const wing = foil(
      side,
      [
        [0.11, 0.47],
        [2.14, -0.72],
        [2.22, -0.88],
        [0.71, -0.39],
        [0.11, -0.44],
      ],
      shell,
      0.045,
    );
    wing.position.y = -0.058;
    wing.rotation.z = 0.06;
    const tip = foil(
      side,
      [
        [2.06, -0.678],
        [2.14, -0.72],
        [2.22, -0.88],
        [2.11, -0.84],
      ],
      vermilion,
    );
    tip.position.y = 0.085;
    foil(
      side,
      [
        [0.02, -1.68],
        [0.83, -2.15],
        [0.84, -2.26],
        [0.04, -2.1],
      ],
      titanium,
    ).position.y = 0.073;
    for (let j = 0; j < 3; j++) {
      const d = 0.65 + 0.41 * j;
      bulb(
        side,
        titanium,
        d,
        -0.095 + 0.06 * d,
        -0.38 - 0.36 * (d - 0.65),
        0.023,
        0.03,
        0.17,
      );
    }
    wire(
      side,
      [new T.Vector3(0.68, -0.005, -0.235), new T.Vector3(2.09, 0.08, -0.795)],
      0x403831,
      0.74,
    );
    const windows = new T.InstancedMesh(
      new T.SphereGeometry(1, 8, 8),
      black,
      32,
    );
    side.add(windows);
    for (let i = 0; i < 32; i++) {
      const matrix = new T.Matrix4().makeScale(0.008, 0.026, 0.016);
      matrix.setPosition(0.197, 0.055, 1.54 - i * 0.093);
      windows.setMatrixAt(i, matrix);
    }
    // Glazing follows the tapered nose.
    for (const [from, to] of [
      [0.045, 0.54],
      [0.565, 1.02],
      [1.045, 1.31],
    ]) {
      const verts = [];
      for (const a of [from, to])
        for (const e of [0, 1]) {
          const z = 1.946 + 0.093 * e - 0.086 * a;
          const radius =
            (z < 1.98 ? 0.195 - 0.2 * (z - 1.84) : 0.167 - 0.36 * (z - 1.98)) +
            0.006;
          const angle = a + 0.19 * e;
          verts.push(radius * sin(angle), radius * cos(angle), z);
        }
      const pane = new T.BufferGeometry();
      pane.setAttribute("position", new T.Float32BufferAttribute(verts, 3));
      pane.setIndex([0, 1, 2, 2, 1, 3]);
      pane.computeVertexNormals();
      attach(side, pane, black);
    }
    const jet = group(side, 1.024, -0.224, 0.102);
    jet.scale.set(1.32, 1.19, 1.2);
    bulb(jet, titanium, 0, 0.145, -0.16, 0.033, 0.09, 0.214);
    turn(
      jet,
      [
        [-0.342, 0.092],
        [-0.255, 0.129],
        [0.024, 0.151],
        [0.16, 0.144],
        [0.18, 0.129],
        [0.177, 0.115],
      ],
      shell,
    );
    turn(
      jet,
      [
        [0.177, 0.122],
        [0.182, 0.13],
        [0.16, 0.144],
        [0.125, 0.148],
      ],
      titanium,
    );
    turn(
      jet,
      [
        [0.1, 0],
        [0.1, 0.129],
        [0.174, 0.121],
      ],
      black,
    );
    const fan = group(jet, 0, 0, 0.119);
    fans.push(fan);
    for (let i = 0; i < 16; i++) {
      const a = (i * PI) / 8;
      const blade = attach(
        fan,
        new T.BoxGeometry(0.014, 0.102, 0.011),
        titanium,
        0.068 * sin(a),
        0.068 * cos(a),
        0,
      );
      blade.rotation.z = -a - 0.27;
      blade.rotation.y = 0.6;
    }
    bulb(jet, titanium, 0, 0, 0.14, 0.03, 0.03, 0.036);
    const point = bulb(
      side,
      new T.MeshBasicMaterial({ color: 0xffbd73 }),
      2.16,
      0.09,
      -0.8,
      0.017,
      0.017,
      0.017,
    );
    point.name = "wing light";
  }
  return (t) => {
    fans.forEach((fan) => (fan.rotation.z = t * 5));
  };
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
export function flightFilm(root) {
  const world = group(root),
    land = landscape(world),
    mount = group(world, 0, 0.08, 0);
  const spin = aircraft(mount);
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
    spin(t);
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
  const pulses = [];
  for (let lane = 0; lane < 3; lane++) {
    const pts = [];
    for (let i = 0; i <= 180; i++) {
      const u = i / 180,
        x = u * 5.6 - 2.8;
      let z = (lane - 1) * 0.94;
      for (let j = 0; j < 4; j++) {
        const pair = j % 2;
        if (lane === pair || lane === pair + 1)
          z +=
            (lane === pair ? 1 : -1) *
            0.4 *
            Math.exp(-((x - (j - 1.5) * 1.18) ** 4) / 0.024);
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
  for (let i = 0; i < 4; i++) {
    const x = (i - 1.5) * 1.18,
      z = i % 2 ? 0.47 : -0.47;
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
