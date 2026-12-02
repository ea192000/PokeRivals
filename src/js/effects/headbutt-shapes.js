function e(e, t, n, r, i, a, o) {
  let s = Math.hypot(n, r) || 1,
    c = n / s,
    l = r / s,
    u = -l,
    d = c,
    f = (n, r) => [e + c * n * i + u * r * a, t + l * n * i + d * r * a];
  return {
    positions: new Float32Array([...f(-1, -1), ...f(1, -1), ...f(1, 1), ...f(-1, 1)]),
    uvs: new Float32Array([-o, -o, o, -o, o, o, -o, o])
  }
}

function t(e) {
  return .32 + .68 * (1 - (Number.isFinite(e) ? Math.max(0, Math.min(1, e)) : 1))
}

function n(e) {
  return .25 + .75 * (Number.isFinite(e) ? Math.max(0, Math.min(1, e)) : 1)
}
export {
  n,
  e as r,
  t
};
