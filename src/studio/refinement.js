// Real amplitudes suffice for RY and CZ. Display order is q0 q1 q2.
export function refine(step, teacher) {
  const a = [1, 0, 0, 0, 0, 0, 0, 0];
  function rotate(bit, theta) {
    const c = Math.cos(theta / 2),
      s = Math.sin(theta / 2);
    for (let i = 0; i < 8; i++)
      if (!(i & bit)) {
        const x = a[i],
          y = a[i | bit];
        a[i] = c * x - s * y;
        a[i | bit] = s * x + c * y;
      }
  }
  if (step >= 1)
    [4, 2, 1].forEach((bit, i) => rotate(bit, [0.35, 0.42, 0.67][i] * Math.PI));
  for (let i = 0; i < 8; i++) {
    if (step >= 2 && (i & 6) === 6) a[i] *= -1;
    if (step >= 3 && (i & 3) === 3) a[i] *= -1;
  }
  if (step >= 4) rotate(4, teacher * Math.PI);
  return a;
}
