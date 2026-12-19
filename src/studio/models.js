import { arogi } from "./Arogi";
import { objectModel } from "./Objects";
import { flightFilm, optics } from "./Cinema";
import * as T from "three";
const { sin, cos, exp } = Math;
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
export function createModel(id, template) {
  const root = new T.Group();
  if (id === "lotus") return arogi(root);
  if (["benchmark", "honors", "letter", "armillary"].includes(id))
    return objectModel(id, root);
  if (id === "research") return { root, update: flightFilm(root, template) };
  if (id === "flood") return { root, update: optics(root) };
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
