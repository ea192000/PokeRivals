// Distance from a point to an obstacle shape (negative inside)


function G(e, t, n, r, i, a) {
  let o = i - n,
    s = a - r,
    c = Math.max(0, Math.min(1, ((e - n) * o + (t - r) * s) / Math.max(1e-9, o * o + s * s)));
  return Math.hypot(e - (n + o * c), t - (r + s * c))
}

function $(e, t) {
  if (e.forma === `circulo`) return Math.hypot(t.x - e.x, t.z - e.z) - e.radio;
  if (e.forma === `capsula`) return G(t.x, t.z, e.x1, e.z1, e.x2, e.z2) - e.radio;
  if (e.forma === `afuera`) return Math.max(...e.circulos.map(e => e.radio - Math.hypot(t.x - e.x, t.z - e.z)));
  let n = Math.max(e.xMin - t.x, t.x - e.xMax),
    r = Math.max(e.zMin - t.z, t.z - e.zMax);
  return n > 0 || r > 0 ? Math.hypot(Math.max(n, 0), Math.max(r, 0)) : Math.max(n, r)
}

export { G, $ };
