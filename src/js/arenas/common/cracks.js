// Crack lines drawn on a floor, and a colour made lighter
import { lienzo as T, azarConSemilla as m, punto as y } from "/js/arenas/common/pixels.js";

var $a = {
    nucleo: 232,
    claro: 235,
    brasa: 185
  };

var eo = 4;

var to = 90;

var no = {
    desde: .1,
    hasta: .9
  };

var ro = {
    desde: .3,
    hasta: .7
  };

var io = [5, 12];

var ao = .35;

function oo(e, t = .65) {
  let n = e => Math.min(255, Math.round(e + (255 - e) * t));
  return n(e >> 16 & 255) << 16 | n(e >> 8 & 255) << 8 | n(e & 255)
}

function so(e, t, n, r) {
  let i = Math.floor(e.x),
    a = Math.floor(e.z),
    o = Math.floor(t.x),
    s = Math.floor(t.z),
    c = Math.abs(o - i),
    l = Math.abs(s - a),
    u = i < o ? 1 : -1,
    d = a < s ? 1 : -1,
    f = Math.hypot(t.x - e.x, t.z - e.z) || 1,
    p = (t.x - e.x) / f,
    m = -(t.z - e.z) / f,
    h = c - l,
    g = !0;
  for (; g && r || n.push({
      c: i,
      r: -a,
      dc: p,
      dr: m
    }), g = !1, i !== o || a !== s;) {
    let e = 2 * h;
    e > -l && (h -= l, i += u), e < c && (h += c, a += d)
  }
}

function co(e, t) {
  let n = [],
    r = [],
    i = 0;
  for (let t = 1; t < e.length; t++) {
    let a = e[t - 1],
      o = e[t];
    i += Math.hypot(o.x - a.x, o.z - a.z), so(a, o, n, t > 1), t < e.length - 1 && r.push(n.length - 1)
  }
  return {
    pasos: n,
    ancha: !t && i >= to,
    quiebres: r
  }
}

function lo(e, t) {
  let n = -t,
    r = e;
  n + r < 0 && (n = -n, r = -r);
  let i = .6 + .4 * Math.max(0, (n + r) / Math.SQRT2);
  return {
    oc: Math.round(n),
    or: Math.round(r),
    fuerza: i
  }
}

var Q = (e, t) => (t + 32768) * 65536 + (e + 32768);

var uo = e => e % 65536 - 32768;

var fo = e => Math.floor(e / 65536) - 32768;

function po(e, t, n, r, i, a) {
  let o = e.pasos.length,
    s = 0,
    c = 1;
  for (let l = 0; l < o; l++) {
    let u = e.pasos[l],
      d = o > 1 ? l / (o - 1) : 0,
      f = u.c - t,
      p = u.r - n;
    if (a.nucleo.add(Q(f, p)), s === 0 && (s = io[0] + Math.floor(r() * (io[1] - io[0] + 1)), c = r() < .5 ? -1 : 1), s--, e.ancha && d > no.desde && d < no.hasta) {
      let t = Math.abs(u.dr) > Math.abs(u.dc);
      a.nucleo.add(Q(t ? f + c : f, t ? p : p + c)), e.quiebres.includes(l) && (a.nucleo.add(Q(f + c, p)), a.nucleo.add(Q(f, p + c)), a.nucleo.add(Q(f + c, p + c))), i && d > ro.desde && d < ro.hasta && a.brasas.push(Q(f, p))
    }
    let {
      oc: m,
      or: h,
      fuerza: g
    } = lo(u.dc, u.dr), _ = Q(f + m, p + h);
    a.claros.set(_, Math.max(a.claros.get(_) ?? 0, Math.round($a.claro * g)))
  }
  let l = e.pasos[o - 1];
  o >= 4 && r() < .5 && a.nucleo.add(Q(l.c - t + Math.round(l.dc * 2.5), l.r - n + Math.round(l.dr * 2.5)));
  for (let i of e.quiebres) {
    if (r() >= ao) continue;
    let o = e.pasos[i],
      {
        oc: s,
        or: c
      } = lo(o.dc, o.dr),
      l = 2 + Math.floor(r() * 2),
      u = c === 0 ? 0 : Math.round((r() - .5) * 2);
    a.piedritas.push({
      c: o.c - t + s * l + u,
      r: o.r - n + c * l,
      grande: r() < .6
    })
  }
}

function mo(e, t, n) {
  t.grande ? (y(e, t.c, t.r, n.claro), y(e, t.c + 1, t.r, n.claro), y(e, t.c, t.r + 1, n.oscuro), y(e, t.c + 1, t.r + 1, n.oscuro)) : y(e, t.c, t.r, n.oscuro)
}

function ho(e, t, n) {
  let r = e.filter(e => e.length >= 2).map(e => co(e, n.finas === !0));
  if (r.length === 0) return null;
  let i = r.flatMap(e => e.pasos),
    a = Math.min(...i.map(e => e.c)),
    o = Math.min(...i.map(e => e.r)),
    s = a - eo,
    c = o - eo,
    l = T(Math.max(...i.map(e => e.c)) - a + 1 + 8, Math.max(...i.map(e => e.r)) - o + 1 + 8),
    u = m(t ^ 40503),
    d = {
      nucleo: new Set,
      claros: new Map,
      brasas: [],
      piedritas: []
    };
  for (let e of r) po(e, s, c, u, n.brasa !== void 0, d);
  for (let [e, t] of d.claros) d.nucleo.has(e) || y(l, uo(e), fo(e), n.claro, t);
  for (let e of d.nucleo) y(l, uo(e), fo(e), n.oscuro, $a.nucleo);
  if (n.brasa !== void 0)
    for (let e of d.brasas) y(l, uo(e), fo(e), go(n.oscuro, n.brasa, $a.brasa / 255), $a.nucleo);
  for (let e of d.piedritas) d.nucleo.has(Q(e.c, e.r)) || d.nucleo.has(Q(e.c + 1, e.r + 1)) || mo(l, e, n);
  // late: the whole line again in the ember colour, on its own canvas (the floor lights it up now and then)
  let PRbrillo = null;
  if (n.late && n.brasa !== void 0) {
    PRbrillo = T(l.ancho, l.alto);
    for (let e of d.nucleo) y(PRbrillo, uo(e), fo(e), n.brasa, 255)
  }
  return {
    lienzo: l,
    brillo: PRbrillo,
    x0: s,
    zMax: 1 - c
  }
}

function go(e, t, n) {
  let r = r => Math.round((e >> r & 255) + ((t >> r & 255) - (e >> r & 255)) * n);
  return r(16) << 16 | r(8) << 8 | r(0)
}

export { oo, ho };
