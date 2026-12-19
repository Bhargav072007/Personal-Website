import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { grid } from "@/lib/research/encounter";
const { sin, cos, PI } = Math,
  tau = 2 * PI;

function add(parent, geometry, material, x = 0, y = 0, z = 0) {
  const mesh = new T.Mesh(geometry, material);
  mesh.position.set(x, y, z);
  parent.add(mesh);
  return mesh;
}
function alloy(color, metalness = 0.78, roughness = 0.26) {
  return new T.MeshStandardMaterial({
    color,
    metalness,
    roughness,
    side: T.DoubleSide,
  });
}
// Wind tubes along periodic paths. Batch all filaments of one finish in one draw.
function wind(parent, material, count, path, width = 0.012) {
  const tubes = Array.from({ length: count }, (_, i) => {
    const points = Array.from(
      { length: 144 },
      (_, j) => new T.Vector3(...path((j * tau) / 144, i / count)),
    );
    return new T.TubeGeometry(
      new T.CatmullRomCurve3(points, true),
      240,
      width,
      6,
      true,
    );
  });
  const geometry = mergeGeometries(tubes);
  tubes.forEach((t) => t.dispose());
  return add(parent, geometry, material);
}
export function objectModel(id, root) {
  const copper = alloy(0xff7426),
    gold = alloy(0xffd592),
    silver = alloy(0xe8f0ff),
    ink = alloy(0x393336, 0.48, 0.32);
  const glow = new T.MeshBasicMaterial({ color: 0xffb549 });
  if (id === "benchmark") {
    const cells = new T.InstancedMesh(
      new T.BoxGeometry(0.166, 1, 0.166),
      alloy(0xffffff, 0.38, 0.32),
      256,
    );
    root.add(cells);
    const m = new T.Matrix4();
    grid.forEach(({ level }, i) =>
      cells.setColorAt(i, new T.Color([0x756762, 0xffac38, 0xff4112][level])),
    );
    add(
      root,
      new RoundedBoxGeometry(3.16, 0.095, 3.16, 2, 0.04),
      ink,
      0,
      -0.47,
    );
    let last = -1,
      previous = 0;
    return {
      root,
      update(t, offset, levelMix, sweep = 0) {
        root.rotation.set(
          0.53 + 0.045 * sin(0.4 * t),
          -0.72 + 0.22 * sin(0.27 * t),
          0,
        );
        if (
          Math.abs(last - levelMix) < 0.0001 &&
          Math.abs(previous - sweep) < 0.0001
        )
          return;
        previous = sweep;
        last = levelMix;
        grid.forEach(({ level }, i) => {
          const x = i % 16,
            z = i >> 4;
          const reveal = T.MathUtils.smoothstep(
            1 - Math.abs(sweep),
            (sweep > 0 ? x + z : 30 - x - z) / 55,
            0.98,
          );
          const h = [0.115 * (1 - levelMix), 0.59, 1.15][level] * reveal;
          cells.setMatrixAt(
            i,
            m
              .makeScale(1, Math.max(0.001, h), 1)
              .setPosition(
                (x - 7.5) * 0.188,
                h / 2 - 0.42 - (level ? 0 : 0.06 * levelMix),
                (z - 7.5) * 0.188,
              ),
          );
        });
        cells.instanceMatrix.needsUpdate = true;
      },
    };
  }
  if (id === "verres") {
    // A claim, a citation and its source. The moving frame follows one passage.
    const pages = [];
    for (let j = 0; j < 3; j++) {
      const page = new T.Group();
      root.add(page);
      pages.push(page);
      const glass = alloy([0x241511, 0x684025, 0x45271e][j], 0.43, 0.2);
      glass.transparent = true;
      glass.opacity = 0.84;
      add(page, new RoundedBoxGeometry(2.06, 0.072, 2.64, 3, 0.035), glass);
      const rim = new T.LineSegments(
        new T.EdgesGeometry(new T.BoxGeometry(2.04, 0.06, 2.62)),
        new T.LineBasicMaterial({ color: 0xffc67a }),
      );
      page.add(rim);
      for (let i = 0; i < 14; i++) {
        const len = i === 0 ? 0.66 : i % 5 === 4 ? 0.94 : 1.62;
        add(
          page,
          new T.BoxGeometry(len, 0.014, i === 0 ? 0.078 : 0.023),
          i === 7 ? glow : i === 0 ? gold : silver,
          -0.81 + len / 2,
          0.05,
          -1.07 + i * 0.151,
        );
      }
    }
    const scanner = new T.Group();
    root.add(scanner);
    for (const x of [-0.92, 0.92])
      add(scanner, new T.BoxGeometry(0.024, 0.055, 0.28), gold, x);
    for (const z of [-0.14, 0.14])
      add(scanner, new T.BoxGeometry(1.86, 0.055, 0.025), glow, 0, 0, z);
    return {
      root,
      update(t, offset, stack, sweep = 0) {
        root.rotation.set(
          0.56 + 0.08 * sin(t * 0.45),
          -0.63 + 0.15 * cos(0.42 * t),
          -0.09,
        );
        stack = Math.max(stack, Math.abs(sweep));
        pages.forEach((p, i) => {
          p.position.x = (i - 1) * sweep * 0.34;
          p.position.y =
            (i - 1) * (0.11 + (1 - stack) * (0.72 + 0.135 * sin(t * 0.86)));
          p.rotation.y = (i - 1) * 0.064 * cos(0.86 * t);
        });
        scanner.position.set(
          0,
          pages[2].position.y + 0.1,
          0.89 * Math.pow(sin(t * 0.85), 5),
        );
        scanner.rotation.copy(pages[2].rotation);
      },
    };
  }
  if (id === "armillary") {
    for (let i = 0; i < 5; i++) {
      const ring = new T.Group();
      root.add(ring);
      const r = 1.56 - i * 0.252;
      add(
        ring,
        new T.TorusGeometry(r, 0.044, 12, 144),
        i % 2 ? silver : copper,
      );
      add(ring, new T.TorusGeometry(r - 0.081, 0.008, 6, 144), gold);
      add(ring, new T.SphereGeometry(0.095, 24, 16), gold, r);
    }
    add(root, new T.IcosahedronGeometry(0.32, 2), gold);
    return {
      root,
      update(t) {
        root.rotation.z = 0.32;
        root.children
          .slice(0, 5)
          .forEach((o, i) =>
            o.rotation.set(
              0.54 * sin(t * 0.4 + i),
              0.38 + 0.96 * sin(0.38 * t + i * 0.85),
              t * 0.18 + i,
            ),
          );
      },
    };
  }
  if (id === "knot") {
    for (let k = 0; k < 3; k++)
      wind(
        root,
        [copper, gold, silver][k],
        14,
        (a, u) => {
          const b = (tau * (u + k)) / 3 + 4 * a,
            r = 1.06 + 0.45 * cos(3 * a) + 0.15 * cos(b);
          return [
            r * cos(2 * a),
            r * sin(2 * a),
            0.56 * sin(3 * a) + 0.15 * sin(b),
          ];
        },
        0.009,
      );
    return {
      root,
      update(t) {
        root.rotation.set(0.38 * sin(0.35 * t), 0.28 * cos(0.49 * t), t * 0.12);
      },
    };
  }
  const medal = id === "medal";
  for (let k = 0; k < 2; k++)
    wind(
      root,
      k ? gold : copper,
      21,
      (a, u) => {
        const b = a + 0.31 * u + k * 0.29;
        const r =
          (medal ? 1.26 : 1.04) +
          (medal ? 0.24 : 0.51) * cos((medal ? 12 : 8) * a) +
          0.085 * u;
        return [
          r * cos(b),
          r * sin(b),
          0.32 * sin(8 * a) + 0.18 * u + k * 0.05,
        ];
      },
      0.009,
    );
  for (const r of medal ? [0.68, 0.73, 1.67] : [0.31, 0.36])
    add(root, new T.TorusGeometry(r, 0.015, 8, 160), gold);
  if (medal)
    for (let i = 0; i < 12; i++)
      add(
        root,
        new T.CylinderGeometry(0.009, 0.009, 1.36, 6),
        silver,
      ).rotation.z = (i * PI) / 12;
  return {
    root,
    update(t) {
      root.rotation.set(
        0.22 + 0.23 * sin(t * 0.35),
        -0.38 + 0.29 * cos(0.46 * t),
        0.1 * t,
      );
      root.children[1].rotation.z = 0.15 * sin(t * 0.6);
    },
  };
}
