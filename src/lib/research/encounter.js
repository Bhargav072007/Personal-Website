// Fixed-ego benchmark in phase2_qaoa/qaoa_runner.py, evaluated at discrete steps.
export const axes = [
  [75, 90, 105, 120],
  [28000, 30000, 31000, 32000],
  [3, 4, 5, 6],
  [-20, -10, 0, 10],
];
export function encounter(values) {
  const [heading, altitude, speed, offset] = values;
  const rad = (heading * Math.PI) / 180,
    vertical = Math.abs(31000 - altitude);
  const frame = (t) => {
    const x = 20 + t * 4.5,
      y = 100,
      u = 88 + offset + t * speed * Math.cos(rad),
      v = 10 + t * speed * Math.sin(rad);
    return { x, y, u, v, t, d: Math.hypot(x - u, y - v) };
  };
  const closest = Array.from({ length: 60 }, (_, i) => frame(i + 1)).reduce(
    (a, b) => (a.d < b.d ? a : b),
  );
  const level =
    closest.d < 5 && vertical < 1000
      ? 2
      : closest.d < 7.5 && vertical < 1500
        ? 1
        : 0;
  return { values, vertical, frame, closest, level };
}
export const grid = Array.from({ length: 256 }, (_, n) =>
  encounter(axes.map((a, i) => a[(n >> (6 - i * 2)) & 3])),
);
