import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

import { drafting, paperPlane } from "./Studies";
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
export function objectModel(id, root, onReady) {
  const copper = alloy(0xff7426),
    gold = alloy(0xffd592),
    silver = alloy(0xe8f0ff);
  if (id === "benchmark") return drafting(root);
  if (id === "letter") return paperPlane(root);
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
  // Interlace two sets of twelve petals around the actual Arogí mark.
  for (let k = 0; k < 2; k++) {
    wind(
      root,
      k ? gold : copper,
      13,
      (a, u) => {
        const b = a + (k * PI) / 12 + 0.042 * u;
        const r = 1.24 + 0.32 * cos(12 * a) + 0.115 * u;
        return [
          r * cos(b),
          r * sin(b),
          0.155 * sin(12 * a) + 0.11 * u + k * 0.028,
        ];
      },
      0.0075,
    );
  }
  for (const radius of [0.76, 0.79, 0.825])
    add(root, new T.TorusGeometry(radius, 0.012, 8, 160), gold);
  const mark = new T.TextureLoader().load(
    "/assets/base44/arogi-new-logo.png",
    onReady,
  );
  mark.colorSpace = T.SRGBColorSpace;
  const seal = add(
    root,
    new T.PlaneGeometry(1.36, 1.36),
    new T.MeshBasicMaterial({
      map: mark,
      transparent: true,
      side: T.DoubleSide,
    }),
  );
  return {
    root,
    update(t) {
      root.rotation.set(
        0.21 + 0.16 * sin(0.46 * t),
        -0.25 + 0.23 * cos(0.34 * t),
        0.12 * t,
      );
      seal.rotation.z = -root.rotation.z;
      root.children[1].rotation.z = 0.08 * sin(t * 0.59);
    },
  };
}
