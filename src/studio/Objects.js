import * as T from "three";

import { drafting, correspondence, trophy } from "./Studies";
const { sin, cos } = Math;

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
export function objectModel(id, root) {
  const copper = alloy(0xff7426),
    gold = alloy(0xffd592),
    silver = alloy(0xe8f0ff);
  if (id === "benchmark") return drafting(root);
  if (id === "letter") return correspondence(root);
  if (id === "honors") return trophy(root);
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
  throw new Error("Unknown model: " + id);
}
