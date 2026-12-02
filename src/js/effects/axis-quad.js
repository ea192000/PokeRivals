function e(e, t) {
  return Number.isFinite(e) ? e : t
}

function t(t, n, r, i, a = .5) {
  let o = Math.hypot(t.axisX, t.axisY),
    s = o > 1e-6 ? t.axisX / o : 1,
    c = o > 1e-6 ? t.axisY / o : 0,
    l = -c,
    u = s,
    d = Math.max(a, Math.min(1, e(t.foreshorten, 1))),
    f = e(t.unit, 1),
    p = (e, n) => [t.cx + s * e * f * d + l * n * f, t.cy + c * e * f * d + u * n * f];
  return {
    positions: new Float32Array([...p(n, -i), ...p(r, -i), ...p(r, i), ...p(n, i)]),
    uvs: new Float32Array([n, -i, r, -i, r, i, n, i])
  }
}

function n(e, t) {
  let n = Math.hypot(e, t);
  return n < 1e-6 ? 0 : -e / n
}
export {
  n,
  t
};
