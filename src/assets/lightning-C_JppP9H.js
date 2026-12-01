function e(e, t, n, r, i = Math.random) {
  let a = [e, t],
    o = n;
  for (let e = 0; e < r; e++) {
    let e = [];
    for (let t = 0; t < a.length - 1; t++) {
      let n = a[t],
        r = a[t + 1],
        s = r.x - n.x,
        c = r.y - n.y,
        l = Math.hypot(s, c) || 1,
        u = (i() * 2 - 1) * o;
      e.push(n, {
        x: (n.x + r.x) / 2 + -c / l * u,
        y: (n.y + r.y) / 2 + s / l * u
      })
    }
    e.push(a[a.length - 1]), a = e, o *= .5
  }
  return a
}

function t(t, n, i, a) {
  let o = e(n, i, a.displace, a.depth);
  if (r(t, o, a.style), a.branchChance > 0 && a.depth > 1) {
    let s = Math.atan2(i.y - n.y, i.x - n.x);
    for (let n = 2; n < o.length - 2; n++) {
      if (Math.random() >= a.branchChance) continue;
      let c = o[n],
        l = Math.hypot(i.x - c.x, i.y - c.y) * a.branchScale,
        u = s + (Math.random() < .5 ? -1 : 1) * (.35 + Math.random() * .5),
        d = {
          x: c.x + Math.cos(u) * l,
          y: c.y + Math.sin(u) * l
        },
        f = {
          ...a.style,
          coreWidth: a.style.coreWidth * .6,
          glowWidth: a.style.glowWidth * .6,
          alpha: a.style.alpha * .8
        };
      r(t, e(c, d, a.displace * .5, Math.max(1, a.depth - 2)), f)
    }
  }
  return o
}

function n(e, t) {
  let n = e.length;
  if (n < 2) return [];
  let r = [],
    i = [];
  for (let a = 0; a < n; a++) {
    let o = e[Math.max(0, a - 1)],
      s = e[Math.min(n - 1, a + 1)],
      c = s.x - o.x,
      l = s.y - o.y,
      u = Math.hypot(c, l) || 1,
      d = a / (n - 1),
      f = t / 2 * (1 - d) ** .7,
      p = -l / u * f,
      m = c / u * f,
      h = e[a];
    r.push(h.x + p, h.y + m), i.push(h.x - p, h.y - m)
  }
  let a = [...r];
  for (let e = i.length - 2; e >= 0; e -= 2) a.push(i[e], i[e + 1]);
  return a
}

function r(e, t, r) {
  t.length < 2 || (e.poly(n(t, r.glowWidth), !0).fill({
    color: r.glow,
    alpha: r.alpha * .45
  }), e.poly(n(t, r.coreWidth), !0).fill({
    color: r.core,
    alpha: r.alpha
  }))
}
export {
  n,
  t
};
